import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 9: Government and Policy: First Pass
 *
 * LESSONS WRITTEN: 9.1 The Budget Ledger, 9.2 Deficit Honesty, 9.3 Direct and Indirect, 9.4 The Fairness Register, 9.5 ASK THE EXPERTS: The Laffer Curve
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-budget-ledger',
  number: '9.1',
  title: 'The Budget Ledger',
  concepts: [
    'government budget as a two-sided ledger',
    'tax revenue and non-tax revenue',
    'borrowing is not income',
    'current expenditure',
    'capital expenditure',
    'transfer payments',
    'the Union Budget and Article 112',
  ],
  objectives: [
    'Draw the government budget as a two-sided ledger and place any receipt or expenditure head on the correct side',
    'Compute total revenue receipts and total expenditure from itemised entries, and read off the gap between the panes',
    'Distinguish a transfer payment from a purchase of a good or service',
    'Explain why borrowing is kept out of income and what that honesty protects',
    'State the constitutional name of India\'s Union Budget and describe how it reaches Parliament',
  ],
  prerequisites: ['fecon-the-agent-register', 'fecon-the-expenditure-map'],
  blocks: [
    {
      kind: 'para',
      text: 'Governments are everywhere in an economy. In the register of agents you met the government as the third great player; on the expenditure map you watched it buy final goods and services; in the money and banking lessons you watched it borrow from banks and bond-holders. One question was left open the whole time: where does the government\'s money come from, and where does it all go? The answer lives in a single annual document — the budget — and the budget is, before it is anything else, a ledger.',
    },
    {
      kind: 'para',
      text: 'A ledger is the oldest bookkeeping device there is: a page ruled into two sides, money in recorded on one side, money out on the other. A shopkeeper\'s day-book and a household\'s cash notebook are ledgers; so is a cricket scoreboard, with its two innings. The government\'s budget is the same device at national scale — one pane for receipts, one pane for expenditure, every rupee given a row. Learn to read these two panes and the public debate about taxes, subsidies and deficits stops being noise and becomes arithmetic.',
    },
    { kind: 'heading', text: 'A Ledger With Two Sides' },
    {
      kind: 'para',
      text: 'The government budget is said to be the statement of the estimated receipts and the estimated expenditure of a government for a coming financial year. Thus, $\\text{Budget} = (\\text{receipts pane}, \\text{expenditure pane})$: one document, two lists, one for each direction in which money moves. Two words in the definition deserve a pause. Annual, because a budget speaks of one year and one year only. Estimated, because it is written before the year begins, so every figure in it is a plan rather than a fact.',
    },
    {
      kind: 'para',
      text: 'Because a budget is a plan written in advance, it is checked against reality as the year runs. Actual collections and actual spending are recorded month by month; at year-end the accounts are closed and audited, and the final numbers rarely match the estimates exactly. When the press reports that a deficit came in above or below the budgeted level, the comparison is precisely this: outcome against plan. For learning to read a ledger, plan and outcome are the same arithmetic — add up each pane and set the totals against each other.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Government Budget',
      text: 'The government budget is said to be a statement of the estimated receipts and estimated expenditure of the government for a financial year. Thus, the budget is a pair of lists, $\\text{Budget} = (\\text{receipts}, \\text{expenditure})$, both estimated in advance. The word itself descends from an old French word for a small leather bag — the pouch in which a nation\'s accounts were once carried.',
    },
    {
      kind: 'para',
      text: 'The discipline of the two panes is simple and strict. Every rupee the government expects to receive sits in exactly one row of the receipts pane, and every rupee it expects to spend sits in exactly one row of the expenditure pane. Nothing is counted twice and nothing is left out, so the two pane totals can honestly be set side by side. When they do not match — when expenditure outruns income — a gap opens, and that gap is the beginning of the next lesson on deficits. First, the panes themselves.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'government budget', def: 'The annual statement of a government\'s estimated receipts and estimated expenditure for the coming financial year.' },
        { term: 'revenue receipts', def: 'The income of the government for the year — taxes and non-tax revenue — which creates no obligation to repay.' },
        { term: 'tax revenue', def: 'Compulsory payments to the government for which no specific good or service is received in return; the largest family of receipts.' },
        { term: 'non-tax revenue', def: 'Government income that is not a tax: fees for services, fines and penalties, and interest received on sums the government has lent.' },
        { term: 'borrowings', def: 'Money raised by selling bonds and taking loans — a receipt that must be repaid with interest, and therefore not income.' },
      ],
    },
    { kind: 'heading', text: 'The Receipts Side: Where the Money Comes From' },
    {
      kind: 'para',
      text: 'Open the receipts pane of any national budget and one family dwarfs the rest: taxes. A tax is a compulsory payment to the government for which the payer receives no specific good or service in return — a salaried engineer pays income tax not to buy something from the government but because the law requires it. The family has two great branches. Direct taxes, such as income tax and corporation tax, fall on the person or firm on whom they are levied. Indirect taxes, such as the goods and services tax, are collected at the point of sale and passed on to the final buyer. Lesson 9.3 gives this family its full treatment — who finally bears each tax and why the branches differ; here we need only the shape of the family.',
    },
    {
      kind: 'para',
      text: 'The second row is non-tax revenue: income the government earns without taxing anyone. The entries are homely. Fees, such as the charge for a passport or a driving licence, pay for a service actually rendered. Fines and penalties, collected through courts and regulators, are income too. Interest receipts arrive because the government is a lender as well as a borrower: it lends to states and to public enterprises, and the interest on those loans flows back as income. None of these is a tax, because each rupee is tied to a service, a penalty or a loan rather than to a legal obligation.',
    },
    {
      kind: 'para',
      text: 'The third row looks like income but is not, and the honesty of the whole ledger hangs on keeping it apart. Borrowings — the money raised by selling government bonds, at home or abroad — arrive as cash and leave later as repayment plus interest, because a bond is a promise, not a gift. Income is money the government keeps: nobody returns a tax. A clerk who records borrowing as income makes every deficit vanish on paper, since any gap could then be filled and called a receipt. The reader of the accounts would never learn how much of the year\'s spending was actually paid for, and how much was merely put on the card.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Borrowing Is Not Income',
      text: 'A rupee of tax is income: the government keeps it. A rupee of borrowing is a liability: the government must hand it back with interest. So the ledger gives borrowing a place of its own — receipts excluding borrowing are the government\'s income, and borrowing is only the bridge across a gap. Keep the two apart and the accounts stay honest.',
    },
    {
      kind: 'example',
      title: 'Sort five entries on the receipts side',
      steps: [
        'Take the five entries: income tax collected from a salaried engineer, GST on a restaurant bill, a court fine, interest received on a loan the government once made, and the proceeds of a ten-year government bond sold to a bank.',
        'Income tax: compulsory, with no direct return — a tax, and since it falls on the earner herself, a direct tax.',
        'GST: collected from the customer at the point of sale and passed on — an indirect tax.',
        'Court fine and interest received: neither is a tax, and neither must be repaid — both are non-tax revenue.',
        'Bond proceeds: cash in, but a debt to be repaid with interest — borrowing, not income.',
        'Hence only the first four entries are revenue receipts; the bond sale sits outside income, in the borrowing row.',
      ],
      answer: 'Revenue receipts: the income tax, the GST, the fine and the interest received. The bond sale is borrowing — not income.',
    },
    {
      kind: 'para',
      text: 'That is the receipts pane in outline: income in two rows, with borrowing kept visibly apart. How much a government collects of each, and from whom, is a rich question with an economics of its own — the full treatment of taxes is the business of lesson 9.3. The ledger itself needs only the totals.',
    },
    { kind: 'heading', text: 'The Expenditure Side: Where the Money Goes' },
    {
      kind: 'para',
      text: 'The expenditure pane sorts every planned rupee into three families, and the sorting is not bookkeeping decoration: each family means something different for the economy. The first family is current expenditure — the cost of running the government for the year. Salaries of teachers and civil servants. Subsidies that hold down the price of food or fertiliser. Interest payments on past borrowing. Maintenance of the roads and buildings already built. Current expenditure is consumed within the year it is spent, like a household\'s grocery and electricity bills: necessary every single year, and gone by the year\'s end.',
    },
    {
      kind: 'para',
      text: 'The second family is capital expenditure — money spent on assets that outlast the year. New highways, school buildings, hospital wards, metro coaches, machines for a public utility: this is investment by the state, the government\'s counterpart of a firm buying machinery. A road built this year carries traffic for decades; the rupees poured into it become concrete and steel that keep serving future years. Where current expenditure keeps the economy doing what it already does, capital expenditure changes what the economy can do.',
    },
    {
      kind: 'para',
      text: 'The third family is the quietest and the most misunderstood: transfer payments. A transfer payment is said to be made when the government pays money to a household or a firm and receives no good or service in return. Thus, a transfer is a movement of purchasing power, not a purchase of output. When a pension is credited to a retiree or a welfare payment to a small farmer, the government buys nothing and nothing is produced by the payment itself — money is simply moved from taxpayers to the recipient. That is exactly why, when you built the expenditure map of GDP, transfer payments were left out of government purchases: nothing was bought, so counting the rupee as output would be counting air. For example, each of the following is a transfer:',
    },
    {
      kind: 'list',
      items: [
        'an old-age pension credited to a retiree each month — purchasing power moved, nothing bought in return;',
        'a welfare payment made to a poor household under a relief scheme — the government receives nothing for it;',
        'a scholarship paid to a student — aid to a person, not a fee for any service rendered.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Transfer Buys Nothing',
      text: 'The classic error is to treat every rupee of government spending as a purchase. Test each head with one question: did the government receive a good or a service? Teacher salaries buy a service; a new school building buys an asset; a pension buys nothing at all — it moves money. This is why the GDP map counts only the first two as government purchases, and why the budget flags transfers on a named line of their own.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'current expenditure', def: 'Spending that runs the government for the year — salaries, subsidies, interest payments, maintenance — and is consumed within it.' },
        { term: 'capital expenditure', def: 'Spending that creates an asset outlasting the year — roads, buildings, equipment; the investment of the state.' },
        { term: 'transfer payment', def: 'A payment by the government for which it receives no good or service in return; purchasing power is moved, nothing is bought.' },
      ],
    },
    {
      kind: 'para',
      text: 'The figure below arranges the three families side by side, on the numbers of the small-state ledger we meet in the next section. Notice the layout choice: current spending dominates the pane, capital spending is the investment slice, and transfers — which the Indian budget records inside the current side — are given a line of their own, so the reader can see how much of the pane is pure movement of money rather than spending on anything.',
    },
    {
      kind: 'figure',
      caption: 'The expenditure pane in three families (₹ lakh). Current spending of 190 runs the government for the year; capital spending of 60 builds assets that outlast it; transfers of 30 move purchasing power without buying anything — and are recorded inside the current side, named separately. Test every rupee before calling it spending: is it consumed, built, or moved?',
      svg: '<svg viewBox="0 0 780 300" width="100%" role="img" aria-label="Expenditure classified into current, capital and transfer families with one example each"><rect x="0" y="0" width="780" height="300" fill="#ffffff"/><text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#059669">Where the money goes: three families of expenditure</text><rect x="290" y="42" width="200" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="390" y="62" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">Government expenditure</text><text x="390" y="80" text-anchor="middle" font-size="11" fill="#64748b">250 in the Jalpur ledger (₹ lakh)</text><path d="M 390 90 V 105" stroke="#d97706" stroke-width="1.6" fill="none"/><path d="M 140 105 H 640" stroke="#d97706" stroke-width="1.6" fill="none"/><path d="M 140 105 V 126" stroke="#d97706" stroke-width="1.6" fill="none"/><path d="M 390 105 V 126" stroke="#d97706" stroke-width="1.6" fill="none"/><path d="M 640 105 V 126" stroke="#d97706" stroke-width="1.6" fill="none"/><rect x="27" y="126" width="226" height="124" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="140" y="150" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">CURRENT — 190</text><text x="140" y="172" text-anchor="middle" font-size="10.5" fill="#64748b">running costs, consumed</text><text x="140" y="186" text-anchor="middle" font-size="10.5" fill="#64748b">within the year itself</text><text x="140" y="210" text-anchor="middle" font-size="11" fill="#334155">example: salaries of</text><text x="140" y="224" text-anchor="middle" font-size="11" fill="#334155">government teachers</text><rect x="277" y="126" width="226" height="124" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="390" y="150" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">CAPITAL — 60</text><text x="390" y="172" text-anchor="middle" font-size="10.5" fill="#64748b">builds an asset that</text><text x="390" y="186" text-anchor="middle" font-size="10.5" fill="#64748b">outlasts the year</text><text x="390" y="210" text-anchor="middle" font-size="11" fill="#334155">example: constructing</text><text x="390" y="224" text-anchor="middle" font-size="11" fill="#334155">a new highway</text><rect x="527" y="126" width="226" height="124" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="640" y="150" text-anchor="middle" font-size="13" font-weight="bold" fill="#7c3aed">TRANSFERS — 30</text><text x="640" y="172" text-anchor="middle" font-size="10.5" fill="#64748b">money moved to people,</text><text x="640" y="186" text-anchor="middle" font-size="10.5" fill="#64748b">nothing bought in return</text><text x="640" y="210" text-anchor="middle" font-size="11" fill="#334155">example: an old-age</text><text x="640" y="224" text-anchor="middle" font-size="11" fill="#334155">pension</text><text x="140" y="272" text-anchor="middle" font-size="10.5" fill="#64748b">salaries · subsidies · interest · maintenance</text><text x="390" y="272" text-anchor="middle" font-size="10.5" fill="#64748b">investment by the state</text><text x="640" y="272" text-anchor="middle" font-size="10.5" fill="#d97706">recorded inside the current side (30 of 190)</text></svg>',
    },
    {
      kind: 'example',
      title: 'Sort six entries on the expenditure side',
      steps: [
        'Take the six entries: salaries of government schoolteachers, construction of a new school building, an old-age pension, the interest due on last year\'s bonds, diesel for government vehicles, and a new X-ray machine for a district hospital.',
        'Teacher salaries: a service bought for the year — current expenditure.',
        'School building and X-ray machine: assets that outlast the year — capital expenditure.',
        'The pension: nothing is bought in return — a transfer, shown inside the current side.',
        'Interest on past bonds and diesel for vehicles: both are used up within the year — current expenditure.',
        'Hence two entries build for the future, three run the present, and one moves money to a person.',
      ],
      answer: 'Current: salaries, interest, diesel. Capital: school building, X-ray machine. Transfer: the pension.',
    },
    { kind: 'heading', text: 'A Worked Ledger, in Lakh' },
    {
      kind: 'para',
      text: 'Now fill both panes with numbers and watch the ledger close. Suppose the government of a small state — call it Jalpur — plans its year in rupees lakh, so every figure stays readable; take all numbers as assumed values, for the arithmetic is what matters. The receipts pane holds taxes of 170 and non-tax revenue of 30. The expenditure pane holds current expenditure of 190 — salaries 70, subsidies 40, interest payments 30, maintenance 20 and transfers 30 — and capital expenditure of 60. In the Indian budget vocabulary the current side is called revenue expenditure; here we keep the plainer word current.',
    },
    {
      kind: 'derivation',
      title: 'Sum the Receipts Pane',
      statement: 'On the Jalpur numbers, derive the total revenue receipts.',
      steps: [
        { label: 'Add the two income rows', formula: '170 + 30 = 200', explanation: 'Taxes of 170 and non-tax revenue of 30 are the only income rows of the pane.' },
        { label: 'Keep borrowing out', formula: '\\text{revenue receipts} = 200', explanation: 'Borrowing would add cash but not income, so the pane\'s total counts income only.' },
      ],
      result: 'Total revenue receipts are $170 + 30 = 200$ lakh — the income of Jalpur for the year.',
    },
    {
      kind: 'derivation',
      title: 'Close the Ledger',
      statement: 'On the same numbers, derive total expenditure and the gap between the panes.',
      steps: [
        { label: 'Add the current items', formula: '70 + 40 + 30 + 20 + 30 = 190', explanation: 'Salaries, subsidies, interest, maintenance and transfers together run the government for the year; transfers sit inside this side and are named separately.' },
        { label: 'Add the capital head', formula: '190 + 60 = 250', explanation: 'Current plus capital gives everything the government plans to spend.' },
        { label: 'Set the panes against each other', formula: '250 - 200 = 50', explanation: 'Expenditure exceeds income by 50 lakh: the panes do not meet, and the shortfall is the gap.' },
      ],
      result: 'Total expenditure is $250$ lakh against income of $200$ lakh, so the gap $250 - 200 = 50$ lakh must be bridged — in an honest ledger, by borrowing.',
    },
    {
      kind: 'equation',
      latex: '\\text{Gap} = \\text{Total Expenditure} - \\text{Revenue Receipts} = 250 - 200 = 50',
      note: 'All figures in ₹ lakh. The gap is bridged by borrowing 50 — a loan, never income.',
    },
    {
      kind: 'table',
      caption: 'The Jalpur ledger, pane by pane (₹ lakh)',
      head: ['Pane', 'Head', 'Amount (₹ lakh)'],
      rows: [
        ['Receipts', 'Taxes', '170'],
        ['Receipts', 'Non-tax revenue — fees, fines, interest receipts', '30'],
        ['Receipts', 'Borrowing — a loan to be repaid, never income', '50'],
        ['Expenditure', 'Current — salaries', '70'],
        ['Expenditure', 'Current — subsidies', '40'],
        ['Expenditure', 'Current — interest payments on past borrowing', '30'],
        ['Expenditure', 'Current — maintenance of roads and buildings', '20'],
        ['Expenditure', 'Current — transfers: pensions and welfare payments', '30'],
        ['Expenditure', 'Capital — roads, buildings, equipment', '60'],
        ['Bridge', 'Expenditure 250 less revenue receipts 200 = gap met by borrowing 50', '50'],
      ],
    },
    {
      kind: 'para',
      text: 'The two-pane figure below closes the same ledger visually. The left pane earns 200; the right pane plans to spend 250; the bridge in the middle shows the 50 of borrowing — drawn in warning red, deliberately apart from the income rows — that must be laid across the gap for the year to add up. Follow the heights: the borrowing block stacked on income reaches exactly the height of the spending column, and that is what closing a ledger means.',
    },
    {
      kind: 'figure',
      caption: 'The budget ledger in two panes (₹ lakh). The receipts pane earns 200 (taxes 170, non-tax 30) and the expenditure pane plans 250 (current 190 — salaries 70, subsidies 40, interest 30, maintenance 20, transfers 30 — plus capital 60). The bridge between them is the deficit of 50, filled by borrowing: a loan to be repaid, kept apart from income. With the loan laid on, both sides reach 250.',
      svg: '<svg viewBox="0 0 820 470" width="100%" role="img" aria-label="Two-pane budget ledger with a bridge showing a deficit of 50 filled by borrowing"><rect x="0" y="0" width="820" height="470" fill="#ffffff"/><text x="410" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="#059669">The budget ledger in two panes (₹ lakh)</text><rect x="28" y="58" width="236" height="190" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="146" y="82" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">RECEIPTS — money in</text><text x="44" y="114" font-size="11.5" fill="#1e293b">Taxes</text><text x="248" y="114" text-anchor="end" font-size="11.5" fill="#1e293b">170</text><text x="44" y="140" font-size="11.5" fill="#1e293b">Non-tax revenue</text><text x="248" y="140" text-anchor="end" font-size="11.5" fill="#1e293b">30</text><line x1="40" y1="154" x2="252" y2="154" stroke="#64748b" stroke-width="1.4"/><text x="44" y="180" font-size="12" font-weight="bold" fill="#1e293b">Total revenue receipts</text><text x="248" y="180" text-anchor="end" font-size="12" font-weight="bold" fill="#1e293b">200</text><text x="146" y="206" text-anchor="middle" font-size="10.5" fill="#64748b">earned this year — nothing to repay</text><rect x="28" y="270" width="236" height="74" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="146" y="294" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#7c3aed">BORROWING 50</text><text x="146" y="314" text-anchor="middle" font-size="10.5" fill="#1e293b">a loan, to be repaid with interest —</text><text x="146" y="328" text-anchor="middle" font-size="10.5" fill="#1e293b">kept apart from income in the ledger</text><rect x="560" y="58" width="236" height="246" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="678" y="82" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">EXPENDITURE — money out</text><text x="576" y="112" font-size="11.5" font-weight="bold" fill="#1e293b">Current expenditure</text><text x="780" y="112" text-anchor="end" font-size="11.5" font-weight="bold" fill="#1e293b">190</text><text x="590" y="132" font-size="10.5" fill="#64748b">salaries</text><text x="780" y="132" text-anchor="end" font-size="10.5" fill="#64748b">70</text><text x="590" y="150" font-size="10.5" fill="#64748b">subsidies</text><text x="780" y="150" text-anchor="end" font-size="10.5" fill="#64748b">40</text><text x="590" y="168" font-size="10.5" fill="#64748b">interest payments</text><text x="780" y="168" text-anchor="end" font-size="10.5" fill="#64748b">30</text><text x="590" y="186" font-size="10.5" fill="#64748b">maintenance</text><text x="780" y="186" text-anchor="end" font-size="10.5" fill="#64748b">20</text><text x="590" y="204" font-size="10.5" fill="#64748b">transfers — pensions, welfare</text><text x="780" y="204" text-anchor="end" font-size="10.5" fill="#64748b">30</text><text x="576" y="230" font-size="11.5" font-weight="bold" fill="#1e293b">Capital expenditure</text><text x="780" y="230" text-anchor="end" font-size="11.5" font-weight="bold" fill="#1e293b">60</text><line x1="572" y1="244" x2="784" y2="244" stroke="#64748b" stroke-width="1.4"/><text x="576" y="268" font-size="12" font-weight="bold" fill="#1e293b">Total expenditure</text><text x="780" y="268" text-anchor="end" font-size="12" font-weight="bold" fill="#1e293b">250</text><text x="678" y="290" text-anchor="middle" font-size="10.5" fill="#64748b">the spending plan for the year</text><line x1="284" y1="372" x2="508" y2="372" stroke="#2563eb" stroke-width="1.6"/><rect x="312" y="172" width="56" height="200" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="340" y="190" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">200</text><rect x="312" y="122" width="56" height="50" fill="#dc2626" stroke="#dc2626" stroke-width="1.4"/><text x="340" y="145" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ffffff">+50</text><text x="340" y="161" text-anchor="middle" font-size="10.5" fill="#ffffff">borrowing</text><rect x="452" y="122" width="56" height="250" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="480" y="142" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">250</text><line x1="368" y1="122" x2="452" y2="122" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><text x="410" y="138" text-anchor="middle" font-size="10.5" fill="#dc2626">deficit</text><text x="410" y="152" text-anchor="middle" font-size="10.5" fill="#dc2626">= 250 − 200</text><text x="410" y="166" text-anchor="middle" font-size="10.5" fill="#dc2626">= 50</text><path d="M 266 300 C 290 266, 302 206, 311 156" fill="none" stroke="#d97706" stroke-width="1.8"/><path d="M 315 148 L 303 151 L 309 163 Z" fill="#d97706"/><text x="340" y="394" text-anchor="middle" font-size="11" fill="#1e293b">income 200</text><text x="480" y="394" text-anchor="middle" font-size="11" fill="#1e293b">spending 250</text><text x="410" y="418" text-anchor="middle" font-size="10.5" fill="#64748b">bars drawn to scale: 1 unit = ₹1 lakh; with borrowing, both sides reach 250</text></svg>',
    },
    {
      kind: 'example',
      title: 'Express each head as a share of its pane',
      steps: [
        'Take the receipts side first: taxes 170 and non-tax 30 out of revenue receipts of 200.',
        'Taxes: $170/200 = 0.85$, that is $85\\%$ of income; non-tax: $30/200 = 0.15$, that is $15\\%$.',
        'Check the shares: $85 + 15 = 100$, as shares of one pane must.',
        'Now the expenditure side: current 190 and capital 60 out of 250.',
        'Current: $190/250 = 0.76 = 76\\%$; capital: $60/250 = 0.24 = 24\\%$, and again $76 + 24 = 100$.',
        'Hence three rupees in every four run the machine for the year, and one in four builds for the future.',
      ],
      answer: 'Taxes 85% and non-tax 15% of income; current 76% and capital 24% of spending.',
    },
    {
      kind: 'para',
      text: 'One bookkeeping choice deserves a last word: the transfers of 30 were shown inside the current side. That is the Indian classification — pensions and welfare payments are current heads in the budget documents — but they are named on their own line, because a reader is entitled to see how much of the pane is money moved rather than money spent on anything. The named line is the ledger\'s way of being honest without redrawing the panes.',
    },
    { kind: 'heading', text: 'The Indian Register: The Union Budget' },
    {
      kind: 'para',
      text: 'Everything in this lesson has a named, constitutional counterpart in India. Each year the Union government lays before Parliament a statement of its estimated receipts and expenditure for the coming financial year. Article 112 of the Constitution requires this statement and calls it the Annual Financial Statement; the word budget is the everyday name, not the constitutional one. The statement is presented in the Lok Sabha by the finance minister, and it arrives with companion documents that carry the full numbers behind the speech.',
    },
    {
      kind: 'para',
      text: 'The occasion is one of the set-piece dates of the Indian political year. The finance minister\'s speech announces the shape of the coming year — tax proposals, spending priorities, the deficit the government expects — and it is the speech the evening news quotes, not the thousand pages beneath it. But the honest ledger lives in those pages: the Annual Financial Statement itself, the demands for grants on which Parliament votes, and the estimates of receipts. Parliament\'s approval is what legally lets the Union government collect and spend; until the demands are voted, the money cannot move.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'When the Railways Had a Budget of Their Own',
      text: 'For most of the last century the railways were the one arm of government with a budget of their own: a separate Railway Budget was presented to Parliament days before the general budget, a practice that began in 1924. From 2017 the two were merged, and the nation\'s accounts returned to a single two-sided ledger — one receipts pane, one expenditure pane, railways included.',
    },
    {
      kind: 'para',
      text: 'The Union Budget is the grandest example but not the only one. Every state government presents its own budget to its own legislature, on the same two-sided grammar; so do municipal corporations and panchayats, at whatever scale their accounts run. The names of the rows change — a village panchayat collects no customs duty — but the panes never do: receipts on one side, expenditure on the other, borrowing kept apart from income, and the two totals set against each other at the end of the year.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style: Classify the Head',
      text: 'A favourite exam-style task hands you a list of heads — a pension, a tax, a bridge, a bond issue — and asks which pane and which row each belongs to. Work as this lesson did. First ask: money in or money out? Then ask: on the receipts side, income or loan? On the expenditure side, current, capital or transfer? Finally check any totals the question supplies.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Union Budget', def: 'The annual budget of the Union government, presented to Parliament each year; in the Constitution, the Annual Financial Statement of Article 112.' },
        { term: 'Annual Financial Statement', def: 'The constitutional name, under Article 112, of the yearly statement of estimated receipts and expenditure laid before Parliament.' },
        { term: 'budget gap', def: 'The excess of total expenditure over revenue receipts, borrowing excluded; the amount that must be bridged by borrowing. Lesson 9.2 gives the gap its proper names.' },
      ],
    },
    {
      kind: 'formula',
      name: 'Total revenue receipts',
      latex: '\\text{Revenue receipts} = \\text{Tax revenue} + \\text{Non-tax revenue}',
      note: 'The income of the government for the year; borrowing is deliberately excluded.',
    },
    {
      kind: 'formula',
      name: 'Total expenditure',
      latex: '\\text{Total expenditure} = \\text{Current expenditure} + \\text{Capital expenditure}',
      note: 'The two families of spending, with transfers named inside the current side.',
    },
    {
      kind: 'formula',
      name: 'The budget gap',
      latex: '\\text{Gap} = \\text{Total expenditure} - \\text{Revenue receipts}',
      note: 'Positive when spending outruns income; the gap is bridged by borrowing.',
    },
    {
      kind: 'para',
      text: 'The ledger is now complete. Receipts: income in two rows — taxes and non-tax revenue — with borrowing kept apart because it must be repaid. Expenditure: three families — current to run the year, capital to build for it, transfers to move money to people. When the panes do not balance, the difference is the gap, and the gap has three proper names — revenue deficit, fiscal deficit, primary deficit — each answering a different question. Those names, and the honesty they demand of a government, are the business of the next lesson.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of the following is a revenue receipt of the government?',
          options: [
            'Interest the government pays on last year\'s bonds',
            'Proceeds of a ten-year government bond sold to a bank',
            'Income tax collected from a salaried engineer',
            'The fertiliser subsidy bill',
          ],
          answer: 2,
          explain: 'Income tax is compulsory and unrequited — a tax, and a revenue receipt. Bond proceeds are borrowing: cash arrives, but a liability to repay it is created, so it is never income. Interest on old bonds and the subsidy bill are expenditure heads, not receipts at all.',
        },
        {
          q: 'Jalpur plans current expenditure of 190 and capital expenditure of 60; its taxes are 170 and non-tax revenue 30 (₹ lakh). The gap between its panes is:',
          options: ['10', '30', '50', '110'],
          answer: 2,
          explain: 'Revenue receipts are 170 + 30 = 200 and total expenditure is 190 + 60 = 250, so the gap is 250 − 200 = 50, to be met by borrowing. The 10 is income minus current spending — a number the next lesson names; 30 is only the interest head; 110 subtracts the capital head from the taxes alone.',
        },
        {
          q: 'A new district hospital building is best classified as:',
          options: [
            'Capital expenditure, because the building outlasts the year',
            'Current expenditure, because hospitals need staff every year',
            'A transfer payment, because patients receive care free of charge',
            'A receipt, because it raises the value of government assets',
          ],
          answer: 0,
          explain: 'The building is an asset that will serve for decades, so constructing it is capital expenditure — investment by the state. The salaries of its staff would be current, free care for patients does not make the construction a transfer, and a receipt is money in, not money spent.',
        },
        {
          q: 'Which of these payments is a transfer — money moved, with nothing bought in return?',
          options: [
            'The salary of a government schoolteacher',
            'The old-age pension credited to a retiree',
            'The diesel bought for government vehicles',
            'The fee collected for a passport',
          ],
          answer: 1,
          explain: 'The pension moves purchasing power to the retiree while the government receives no good or service — a pure transfer, left out of government purchases in GDP for exactly that reason. The salary buys a service, the diesel buys a good, and the passport fee is a receipt, not a payment.',
        },
        {
          q: 'Article 112 of the Constitution of India gives the Union Budget which formal name?',
          options: [
            'The Finance Bill',
            'The Annual Financial Statement',
            'The Demands for Grants',
            'The Finance Commission Report',
          ],
          answer: 1,
          explain: 'Article 112 requires the annual statement of estimated receipts and expenditure and names it the Annual Financial Statement; budget is the everyday word. The Finance Bill is the tax legislation that accompanies it, the Demands for Grants are the spending votes, and the Finance Commission is a different body altogether.',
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
              q: 'Sort the receipts of a district authority (₹ lakh) and find its income: income tax collections 80, GST collections 60, court fines 5, interest received on a loan it once made 10, and proceeds of a bond issue 25.',
              solution: [
                'Take the entries one at a time and keep borrowing apart from income.',
                'Split the income rows: taxes give $80 + 60 = 140$, and non-tax revenue gives $5 + 10 = 15$.',
                'Add the two: revenue receipts $= 140 + 15 = 155$ lakh.',
                'So the bond proceeds of 25 are recorded separately, as borrowing — the authority\'s income is not 180.',
              ],
              answer: 'Revenue receipts are ₹155 lakh; the ₹25 lakh bond sale is borrowing, not income.',
            },
            {
              q: 'Classify each expenditure head of a municipality (₹ lakh) and total each family: teacher salaries 40, construction of a school block 25, old-age pensions 15, interest payments on past bonds 20, road repair 10.',
              solution: [
                'Ask of each head: does it buy a service, build an asset, or move money to a person?',
                'Take the running heads: salaries 40, interest 20 and road repair 10 are current; pensions 15 move money and buy nothing — a transfer, shown inside the current side.',
                'Split the current side: $40 + 20 + 10 + 15 = 85$ lakh.',
                'Take the school block 25 alone as capital expenditure, an asset outlasting the year.',
                'Hence total expenditure $= 85 + 25 = 110$ lakh.',
              ],
              answer: 'Current ₹85 lakh (including transfers of ₹15 lakh), capital ₹25 lakh, total ₹110 lakh.',
            },
            {
              q: 'The district of the two questions above is one and the same authority. Compare its income with its spending and say what the difference means.',
              solution: [
                'Take income from the first part: revenue receipts $155$ lakh.',
                'Take spending from the second: total expenditure $110$ lakh.',
                'Subtract: $155 - 110 = 45$ lakh — income exceeds spending.',
                'So there is no gap to be borrowed at all, but a surplus of 45 lakh.',
                'Hence the surplus can repay old debt or build reserves; nothing needs to be borrowed this year.',
              ],
              answer: 'A surplus of ₹45 lakh; borrowing is unnecessary and old debt can be repaid instead.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A province reports taxes 240, non-tax revenue 60, current expenditure 280 and capital expenditure 70 (₹ lakh). Find the gap between the panes and each head\'s share of its pane.',
              solution: [
                'Add the receipts pane: $240 + 60 = 300$.',
                'Add the expenditure pane: $280 + 70 = 350$.',
                'Subtract: gap $= 350 - 300 = 50$ lakh, to be met by borrowing.',
                'Check the receipts shares: taxes $240/300 = 80\\%$ and non-tax $60/300 = 20\\%$, and $80 + 20 = 100$.',
                'Check the expenditure shares: current $280/350 = 80\\%$ and capital $70/350 = 20\\%$, and $80 + 20 = 100$.',
                'Hence the gap is 50 lakh, with taxes and current spending each four-fifths of their panes.',
              ],
              answer: 'Gap ₹50 lakh; taxes 80% and non-tax 20% of receipts; current 80% and capital 20% of expenditure.',
            },
            {
              q: 'A clerk, meaning well, books ₹40 lakh of bond proceeds as non-tax revenue, so the accounts show receipts of 240 against expenditure of 250. Recompute the honest gap and state by how much the clerk understated it.',
              solution: [
                'Take the honest panes first: revenue receipts 200, expenditure 250, so the true gap is $250 - 200 = 50$ lakh.',
                'Now take the clerk\'s version: receipts inflated to $200 + 40 = 240$.',
                'Subtract as the clerk did: $250 - 240 = 10$ lakh, apparently the gap.',
                'Compare the two gaps: $50 - 10 = 40$ lakh — exactly the borrowed amount that was dressed up as income.',
                'Hence the honest gap is 50 lakh; booking borrowing as income understates it by the full 40 lakh borrowed.',
              ],
              answer: 'The honest gap is ₹50 lakh; the clerk\'s ledger understates it by ₹40 lakh.',
              figures: [
                {
                  caption: 'Honest gap 50 against the reported gap of 10 — the missing 40 is exactly the borrowing that was booked as income.',
                  svg: '<svg viewBox="0 0 380 210" width="100%" role="img" aria-label="Bar chart comparing the honest deficit of 50 with the reported deficit of 10"><rect x="0" y="0" width="380" height="210" fill="#ffffff"/><line x1="30" y1="160" x2="350" y2="160" stroke="#2563eb" stroke-width="1.4"/><rect x="70" y="60" width="90" height="100" fill="#dc2626" stroke="#dc2626" stroke-width="1.4"/><text x="115" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">50</text><rect x="220" y="140" width="90" height="20" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><text x="265" y="130" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">10</text><text x="115" y="180" text-anchor="middle" font-size="11" fill="#1e293b">honest gap 50</text><text x="265" y="180" text-anchor="middle" font-size="11" fill="#1e293b">clerk: 10</text><text x="190" y="200" text-anchor="middle" font-size="10.5" fill="#64748b">bars to scale; the missing 40 is the borrowing booked as income</text></svg>',
                },
              ],
            },
            {
              q: 'Work a ledger backwards (₹ lakh): a state plans total expenditure of 300 and expects a gap of 60; its taxes and non-tax revenue are expected in the ratio 3 : 1, and current heads are planned at 80% of expenditure. Find the four figures and check them.',
              solution: [
                'Take the gap identity: revenue receipts $= 300 - 60 = 240$.',
                'Split 240 in the ratio 3 : 1: taxes $= \\frac{3}{4} \\times 240 = 180$ and non-tax $= \\frac{1}{4} \\times 240 = 60$.',
                'Check: $180 + 60 = 240$ and $180 : 60 = 3 : 1$.',
                'Take the expenditure split: current $= 0.80 \\times 300 = 240$ and capital $= 0.20 \\times 300 = 60$.',
                'Check again: $240 + 60 = 300$.',
                'Hence taxes 180, non-tax 60, current 240, capital 60, gap 60 — all in ₹ lakh.',
              ],
              answer: 'Taxes ₹180 lakh, non-tax ₹60 lakh, current ₹240 lakh, capital ₹60 lakh; the gap of ₹60 lakh is borrowed.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-deficit-honesty',
  number: '9.2',
  title: 'Deficit Honesty',
  concepts: [
    'revenue deficit',
    'fiscal deficit as the borrowing need',
    'primary deficit',
    'deficit is a flow, debt is a stock',
    'public debt accumulation',
    'spreading the cost of long-lived capital',
    'crowding out by interest',
    'rollover risk and the FRBM Act',
  ],
  objectives: [
    'Compute the revenue deficit, fiscal deficit and primary deficit from an itemised budget ledger',
    'Distinguish a deficit (a flow) from the debt (a stock) and track a debt stock across years of deficits',
    'Make the honest case for financing long-lived capital by borrowing, and say what that case does not justify',
    'Compute an interest bill on a debt stock and express it as a share of the budget',
    'Describe, qualitatively, the FRBM framework and why deficits are scaled by GDP',
  ],
  prerequisites: ['fecon-the-budget-ledger'],
  blocks: [
    {
      kind: 'para',
      text: 'The last lesson ended with a gap. Jalpur, our small state, planned to spend 250 while its income was 200, leaving 50 to be bridged by borrowing — and there the matter rested. But a bare number tells you almost nothing. Fifty borrowed for a highway is one thing; fifty borrowed to pay the interest on old bonds is quite another. This lesson gives the gap its proper names — there are three of them — and then follows the borrowed money to where it accumulates: the debt, the interest bill, and the honest question of when a government should borrow at all.',
    },
    {
      kind: 'para',
      text: 'The names matter because each answers a different question about the same ledger. Are we failing to cover our running costs? That is the revenue deficit. How much must we borrow this year, in total? That is the fiscal deficit. And would we still be borrowing if we owed nothing from the past? That is the primary deficit. Three questions, three subtractions, one ledger — the very ledger of lesson 9.1.',
    },
    { kind: 'heading', text: 'The Deficit Family, Computed' },
    {
      kind: 'para',
      text: 'Begin on the running side of both panes. The revenue deficit is said to be the excess of revenue expenditure over revenue receipts in a year. Thus, $RD = RE - RR$, where both words carry their lesson 9.1 meanings — revenue expenditure is the current side of the spending pane, and revenue receipts are income. A positive revenue deficit says the government\'s income does not even cover the grocery bill: it is borrowing to pay salaries, subsidies and pensions. On the Jalpur ledger, revenue receipts are 200 and revenue expenditure 190, so $RD = 190 - 200 = -10$: no revenue deficit at all, but a revenue surplus of 10 — income covers the running bill with room to spare. Had revenue expenditure been 230 with the same receipts, the revenue deficit would be $230 - 200 = 30$, and the grocery metaphor would bite.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Revenue Deficit',
      text: 'The revenue deficit is said to be the excess of revenue expenditure over revenue receipts in a year: $RD = RE - RR$. A negative revenue deficit is a revenue surplus — income outruns the running bill. It is watched as a warning light, because borrowing to cover running costs charges the future for what the present consumes.',
    },
    {
      kind: 'formula',
      name: 'Revenue deficit',
      latex: '\\text{Revenue deficit} = \\text{Revenue expenditure} - \\text{Revenue receipts}',
      note: 'The running-account gap; negative when income more than covers the running bill.',
    },
    {
      kind: 'para',
      text: 'Now the whole year. The fiscal deficit is said to be the excess of the government\'s total expenditure over its total receipts excluding borrowing. Thus, $FD = E - R$, and because borrowing is the one source of money left once income is counted, the fiscal deficit equals, to the rupee, what the government must borrow during the year. On the Jalpur ledger: $FD = 250 - 200 = 50$. Notice the identity hidden in the panes: fiscal deficit = capital expenditure + revenue deficit $= 60 + (-10) = 50$. The two ways of slicing the year agree exactly.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fiscal Deficit',
      text: 'The fiscal deficit is said to be the excess of total expenditure over total receipts excluding borrowings in a year. Thus, $FD = E - R$, and since borrowing is the only remaining source, $FD$ is precisely the government\'s total borrowing for the year — the number lesson 9.1 called the gap.',
    },
    {
      kind: 'formula',
      name: 'Fiscal deficit',
      latex: '\\text{Fiscal deficit} = \\text{Total expenditure} - \\text{Total receipts excluding borrowing}',
      note: 'The year\'s total borrowing need, to the rupee.',
    },
    {
      kind: 'derivation',
      title: 'Why the Fiscal Deficit Is the Borrowing Need',
      statement: 'Show on the Jalpur ledger that the fiscal deficit of 50 must equal the year\'s borrowing.',
      steps: [
        { label: 'Count what must be paid', formula: 'E = 250', explanation: 'Total expenditure is everything the government is committed to spending in the year.' },
        { label: 'Count what is earned', formula: 'R = 200', explanation: 'Revenue receipts are its only income; borrowing is not money earned.' },
        { label: 'Take the shortfall', formula: '250 - 200 = 50', explanation: 'Spending outruns income by 50 lakh, and 50 must come from somewhere.' },
        { label: 'Ask what remains', formula: '\\text{borrowing} = 50', explanation: 'With income exhausted, the only remaining source is a loan — bonds sold to banks, funds and households.' },
      ],
      result: 'The fiscal deficit $250 - 200 = 50$ is exactly the amount Jalpur must borrow during the year.',
    },
    {
      kind: 'para',
      text: 'Finally, strip out the past. Jalpur\'s ledger contains interest payments of 30 — the bill for borrowings of earlier years, sitting inside current expenditure. Imagine the same government owing nothing: that interest line would vanish. The primary deficit is said to be the fiscal deficit less the interest payments of the same year. Thus, $PD = FD - I = 50 - 30 = 20$. Of the 50 that must be borrowed this year, 30 merely services old debts; only 20 is today\'s own choosing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Primary Deficit',
      text: 'The primary deficit is said to be the fiscal deficit less the interest payments of the same year: $PD = FD - I$. It is zero exactly when the government would borrow nothing but for the cost of its past debts — it isolates today\'s programmes from yesterday\'s borrowing.',
    },
    {
      kind: 'formula',
      name: 'Primary deficit',
      latex: '\\text{Primary deficit} = \\text{Fiscal deficit} - \\text{Interest payments}',
      note: 'The borrowing of today\'s own choosing, with the cost of past debts stripped out.',
    },
    {
      kind: 'example',
      title: 'Compute the family on the Jalpur ledger (₹ lakh)',
      steps: [
        'Take the revenue account first: revenue receipts 200, revenue expenditure 190.',
        'Subtract: revenue deficit $= 190 - 200 = -10$ — a negative revenue deficit, that is, a revenue surplus of 10; income more than covers the running bill.',
        'Now the whole year: total expenditure $= 190 + 60 = 250$, receipts excluding borrowing 200, so fiscal deficit $= 250 - 200 = 50$ — exactly what must be borrowed.',
        'Check the identity: capital expenditure 60 plus the revenue deficit of $-10$ gives $60 - 10 = 50$, the fiscal deficit, as it must.',
        'Strip the past: primary deficit $= 50 - 30 = 20$ — the borrowing of today\'s own choosing.',
      ],
      answer: 'Revenue deficit −10 (a surplus of 10); fiscal deficit 50; primary deficit 20 — all in ₹ lakh.',
    },
    {
      kind: 'para',
      text: 'The figure below walks the same arithmetic as a waterfall. Start from total expenditure of 250. Revenue receipts of 200 step the level down; what remains standing is the fiscal deficit of 50, the whole borrowing need. Mark off the interest slice of 30 and the leftover stump is the primary deficit of 20 — the part of the borrowing that is genuinely this year\'s decision.',
    },
    {
      kind: 'figure',
      caption: 'From expenditure to the primary deficit (₹ lakh). Total expenditure 250, less revenue receipts of 200, leaves the fiscal deficit of 50 — the year\'s entire borrowing need. Marking off the interest slice of 30 leaves the primary deficit of 20: what the government would borrow even if it owed nothing from the past.',
      svg: '<svg viewBox="0 0 780 440" width="100%" role="img" aria-label="Waterfall chart from total expenditure 250 down to fiscal deficit 50 and primary deficit 20"><rect x="0" y="0" width="780" height="440" fill="#ffffff"/><text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#059669">From expenditure to the primary deficit (₹ lakh)</text><line x1="40" y1="374" x2="740" y2="374" stroke="#2563eb" stroke-width="1.6"/><rect x="60" y="49" width="100" height="325" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="110" y="40" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">250</text><rect x="200" y="49" width="100" height="260" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="250" y="40" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">200</text><text x="250" y="300" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">−200</text><line x1="160" y1="49" x2="200" y2="49" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="300" y1="309" x2="340" y2="309" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="340" y="309" width="100" height="65" fill="#dc2626" stroke="#dc2626" stroke-width="1.4"/><text x="390" y="336" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ffffff">50</text><text x="390" y="352" text-anchor="middle" font-size="10.5" fill="#ffffff">borrowing need</text><line x1="440" y1="309" x2="480" y2="309" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="480" y="309" width="100" height="39" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="530" y="334" text-anchor="middle" font-size="11" font-weight="bold" fill="#7c3aed">−30</text><line x1="580" y1="348" x2="620" y2="348" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="620" y="348" width="100" height="26" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.4"/><text x="670" y="366" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">20</text><text x="110" y="396" text-anchor="middle" font-size="11" fill="#1e293b">Total</text><text x="110" y="410" text-anchor="middle" font-size="11" fill="#1e293b">expenditure</text><text x="250" y="396" text-anchor="middle" font-size="11" fill="#1e293b">Revenue</text><text x="250" y="410" text-anchor="middle" font-size="11" fill="#1e293b">receipts</text><text x="390" y="396" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">Fiscal deficit</text><text x="390" y="410" text-anchor="middle" font-size="11" fill="#1e293b">= total borrowing</text><text x="530" y="396" text-anchor="middle" font-size="11" fill="#1e293b">Interest</text><text x="530" y="410" text-anchor="middle" font-size="11" fill="#1e293b">payments</text><text x="670" y="396" text-anchor="middle" font-size="11" font-weight="bold" fill="#7c3aed">Primary deficit</text><text x="670" y="410" text-anchor="middle" font-size="11" fill="#1e293b">= 50 − 30</text><text x="390" y="428" text-anchor="middle" font-size="10.5" fill="#64748b">columns to scale: 1 unit = ₹1 lakh · the interest slice of 30 sits inside the fiscal deficit of 50</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the three together and Jalpur\'s year acquires a character: income covers the running bill, borrowing of 50 stands against capital spending of 60, and only 20 of the borrowing serves today\'s programmes. For example, on the Jalpur numbers:',
    },
    {
      kind: 'list',
      items: [
        'the revenue deficit of $-10$: a revenue surplus — the running bill is covered with 10 to spare;',
        'the fiscal deficit of 50: the year\'s entire borrowing, matched against capital spending of 60 and old interest of 30;',
        'the primary deficit of 20: the borrowing of the present government\'s own choosing, once yesterday\'s interest is set aside.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'terms',
      items: [
        { term: 'revenue deficit', def: 'The excess of revenue expenditure over revenue receipts in a year; negative when there is a revenue surplus.' },
        { term: 'fiscal deficit', def: 'The excess of total expenditure over total receipts excluding borrowing; equals the government\'s total borrowing for the year.' },
        { term: 'primary deficit', def: 'The fiscal deficit minus the interest payments of the same year; the borrowing attributable to today\'s programmes alone.' },
        { term: 'revenue surplus', def: 'A negative revenue deficit: revenue receipts exceed revenue expenditure, so income more than covers the running bill.' },
      ],
    },
    { kind: 'heading', text: 'Deficit Is a Flow, Debt Is a Stock' },
    {
      kind: 'para',
      text: 'A deficit is a flow: so much per year, the way GDP is a flow of production and a salary is a flow of income. The debt is a stock: so much at a moment, the way the money in a fixed deposit is a stock of wealth and the water in a tank is a stock of litres. The deficit belongs to a period — Jalpur borrows 50 this year. The debt belongs to a date — Jalpur owes so much on the thirty-first of March. Public debate blurs the two constantly, and the blur is never harmless.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Flow Versus Stock',
      text: 'The deficit is measured per year: this year\'s shortfall. The debt is measured on a date: everything still owed. A government can cut its deficit and still watch its debt rise — any deficit at all adds to the stock. Only a surplus, income beyond spending, begins to shrink it.',
    },
    {
      kind: 'para',
      text: 'The arithmetic that links them is one line. The government borrows exactly its fiscal deficit each year, and each year\'s borrowing is added to the pile:',
    },
    {
      kind: 'equation',
      latex: 'D_{t} = D_{t-1} + FD_{t}',
      note: 'Debt at year-end = debt at the start + the year\'s fiscal deficit; a fiscal surplus (a negative deficit) lowers the stock.',
    },
    {
      kind: 'derivation',
      title: 'The Debt Equation',
      statement: 'Show that the debt stock grows each year by exactly the fiscal deficit, and check it on Jalpur.',
      steps: [
        { label: 'Count the year\'s borrowing', formula: 'FD_{t} = E_{t} - R_{t}', explanation: 'The fiscal deficit is the excess of spending over income, and borrowing is the only source that fills it.' },
        { label: 'Add the new loan to the pile', formula: 'D_{t} = D_{t-1} + FD_{t}', explanation: 'Nothing else changes the stock in a year of deficit: the new loan is simply added to what is already owed.' },
        { label: 'Check on Jalpur', formula: '350 + 50 = 400', explanation: 'Take an opening debt of 350 as an assumed value; this year\'s deficit of 50 lifts the stock to 400.' },
      ],
      result: 'The stock obeys $D_{t} = D_{t-1} + FD_{t}$: each year\'s flow of deficit feeds the stock of debt.',
    },
    {
      kind: 'formula',
      name: 'Debt accumulation',
      latex: 'D_{t} = D_{t-1} + FD_{t}',
      note: 'The debt grows by each year\'s fiscal deficit; a surplus subtracts from it.',
    },
    {
      kind: 'para',
      text: 'Run the equation for three years on a mini-table. Suppose Jalpur starts owing 350 — an assumed stock inherited from its past — and runs the same fiscal deficit of 50 in each of three years:',
    },
    {
      kind: 'table',
      caption: 'Three years of Jalpur deficits and its debt (₹ lakh)',
      head: ['Year', 'Opening debt', 'Fiscal deficit (flow)', 'Closing debt'],
      rows: [
        ['Start', '—', '—', '350'],
        ['Year 1', '350', '50', '400'],
        ['Year 2', '400', '50', '450'],
        ['Year 3', '450', '50', '500'],
      ],
    },
    {
      kind: 'example',
      title: 'Track the debt across three years',
      steps: [
        'Take the opening stock: 350 lakh owed before Year 1 begins.',
        'Add Year 1: $350 + 50 = 400$ lakh owed by its close.',
        'Add Year 2: $400 + 50 = 450$ lakh.',
        'Add Year 3: $450 + 50 = 500$ lakh.',
        'Hence the same modest deficit of 50, repeated three times, has added 150 to the stock — from 350 to 500 — without any single year looking dramatic.',
      ],
      answer: 'Closing debt: 400, then 450, then 500 lakh — the stock grows by each year\'s deficit.',
    },
    {
      kind: 'para',
      text: 'The figure below stacks the three years as bars: the pale blocks carry the stock forward and each red block is that year\'s deficit of 50 laid on top. Notice what the picture does not say. The deficit is the same 50 every year, but the debt is not 50 — by the third year it is 500. If the deficits stopped, the debt would not vanish; it would merely stop growing. Shrinking it takes surpluses.',
    },
    {
      kind: 'figure',
      caption: 'Debt is a stock: it grows by each year\'s deficit (₹ lakh). The opening stock of 350 carries forward; each year\'s fiscal deficit of 50 is a new block on top, so the stock climbs 400, 450, 500. The deficit is the same 50 every year — the debt is not.',
      svg: '<svg viewBox="0 0 780 414" width="100%" role="img" aria-label="Bar chart of debt stock rising from 350 to 500 as deficits of 50 accumulate each year"><rect x="0" y="0" width="780" height="414" fill="#ffffff"/><text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#059669">Debt is a stock: it grows by each year\'s deficit (₹ lakh)</text><text x="390" y="44" text-anchor="middle" font-size="11.5" fill="#1e293b">closing debt = opening debt + fiscal deficit of the year</text><line x1="60" y1="352" x2="740" y2="352" stroke="#2563eb" stroke-width="1.6"/><rect x="90" y="177" width="100" height="175" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="6 4"/><text x="140" y="168" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">350</text><line x1="190" y1="177" x2="250" y2="177" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="250" y="177" width="100" height="175" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><rect x="250" y="152" width="100" height="25" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.4"/><text x="300" y="169" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#ffffff">+50</text><text x="300" y="143" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">400</text><line x1="350" y1="152" x2="430" y2="152" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="430" y="152" width="100" height="200" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><rect x="430" y="127" width="100" height="25" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.4"/><text x="480" y="144" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#ffffff">+50</text><text x="480" y="118" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">450</text><line x1="530" y1="127" x2="610" y2="127" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="610" y="127" width="100" height="225" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><rect x="610" y="102" width="100" height="25" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.4"/><text x="660" y="119" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#ffffff">+50</text><text x="660" y="93" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">500</text><text x="140" y="374" text-anchor="middle" font-size="11" fill="#1e293b">opening stock</text><text x="300" y="374" text-anchor="middle" font-size="11" fill="#1e293b">Year 1</text><text x="480" y="374" text-anchor="middle" font-size="11" fill="#1e293b">Year 2</text><text x="660" y="374" text-anchor="middle" font-size="11" fill="#1e293b">Year 3</text><text x="390" y="398" text-anchor="middle" font-size="10.5" fill="#64748b">each pale block carries the stock forward; each red block is the deficit of 50 added on top in that year</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Deficit Is Not the Debt',
      text: 'Saying the deficit is 500 when the debt is 500 mistakes a year\'s flow for the accumulated stock. Equally common is the reverse comfort: announcing that a deficit has been eliminated while the debt stands unchanged. Eliminating the deficit stops the debt growing; only a surplus starts repaying it.',
    },
    { kind: 'heading', text: 'Why Borrow at All: The Honest Case' },
    {
      kind: 'para',
      text: 'If deficits pile up so relentlessly, why does any honest government borrow? There is one clean answer, and it is about time. A long-lived asset — a road, a metro line, a dam, a university campus — is used for decades, by taxpayers who were not yet born when it was built. If a single year\'s taxpayers pay the whole cost, they subsidise thirty-nine years of strangers who ride the road for nothing. A loan, repaid steadily over the asset\'s life, matches the payments to the users: each generation of taxpayers services the years of service it actually consumes. Spreading the cost across the generations that benefit is the honest case for the borrowing government.',
    },
    {
      kind: 'example',
      title: 'Spread the cost of a bridge',
      steps: [
        'Take a bridge costing 100 lakh with a working life of 40 years — an assumed round case.',
        'Pay from one year\'s budget: this year\'s taxpayers shoulder the full 100, and forty years of users ride free.',
        'Borrow instead and repay evenly over the life: $100/40 = 2.5$ lakh a year for forty years.',
        'Compare the two: each year\'s users pay 2.5 for the year of service they get, instead of one year paying 100 for everyone.',
        'Hence the loan matches who pays to who benefits — the honest case for borrowing for long-lived capital.',
      ],
      answer: 'One-year payment 100; loan repayment 2.5 a year for 40 years — payments matched to users.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Match the Financing to the Life',
      text: 'The honest case for borrowing is narrow and precise: borrow for long-lived capital, so the generations that use the asset share its cost. Borrowing to cover running costs fails the same test — a salary is consumed this year, but its repayment, with interest, lands on future taxpayers who got nothing from it. That is why the revenue deficit is watched as a warning light, and why a government whose borrowing stays within its capital spending is called prudent in the old sense.',
    },
    {
      kind: 'para',
      text: 'This is also why the ledger separates the panes so carefully. A government whose borrowing is at most its capital spending is, roughly, making future users pay for what they get — Jalpur borrows 50 against 60 of capital spending, inside the honest band. A government that borrows 200 against 60 of capital is charging the future for today\'s groceries, and the number that tells you so is the borrowing that capital spending cannot explain: the revenue deficit.',
    },
    { kind: 'heading', text: 'The Risks, Told Honestly' },
    {
      kind: 'para',
      text: 'The honest case has a dishonest twin: borrowing that felt justified and can no longer be serviced. Two risks do the damage, and both are arithmetic before they are politics. The first is interest. A debt does not sit quietly; it bills its keeper every year. Take the stock at the end of Year 3 — 500 — and suppose an average interest rate of 8% (an assumed value). The yearly interest bill is $0.08 \\times 500 = 40$. Against a budget of 250, that is $40/250 = 0.16 = 16\\%$: about one rupee in every six the government handles goes to holders of old bonds, before a single school is staffed or a kilometre of road built.',
    },
    {
      kind: 'example',
      title: 'The interest bill',
      steps: [
        'Take the debt stock as 500 lakh and the average interest rate as an assumed 8%.',
        'Multiply: $0.08 \\times 500 = 40$ lakh of interest each year.',
        'Scale against the budget of 250: $40/250 = 0.16 = 16\\%$.',
        'Take the remainder: $100 - 16 = 84\\%$ of the budget is left for every other head.',
        'Hence 40 a year — 16% of the budget — is spoken for before the year\'s work begins.',
      ],
      answer: 'Interest 40 lakh a year — 16% of a 250 budget; 84% remains for everything else.',
    },
    {
      kind: 'para',
      text: 'Economists call the squeeze crowding out: every rupee of interest claims budget space that schools, clinics or capital projects would otherwise occupy. As the stock grows, the interest line grows with it, and the space for everything else narrows. Jalpur is already partway down the road: of the 50 it borrows this year, 30 goes straight back out as interest on old debts. A government that borrows mainly to pay interest is no longer spending the loan — it is merely refinancing the past.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'public debt', def: 'The stock of everything the government owes, measured on a date; it grows by each year\'s fiscal deficit.' },
        { term: 'crowding out', def: 'The pressure of interest claims on the budget: spending on old debts crowds out spending on other heads.' },
        { term: 'rollover', def: 'Replacing maturing bonds with new borrowing rather than repaying from surplus; safe while lenders trust they will be paid.' },
        { term: 'rollover risk', def: 'The trap that opens when the debt grows faster than the capacity to service it, forcing borrowing just to pay interest.' },
      ],
    },
    {
      kind: 'para',
      text: 'The second risk is the rollover. A bond is repaid on its maturity date, and governments rarely repay from surplus; they sell new bonds to pay the old ones, rolling the debt over. Rollover is ordinary and safe while lenders believe they will be paid and the economy grows briskly. It becomes a trap when the stock grows faster than the capacity to service it: borrowing to pay the interest on past borrowing, the debt compounding at the pace of the interest rate, an ever-larger slice of the budget going to lenders. Slow growth is what darkens the arithmetic — when income barely grows while the debt grows at interest, the ratio of debt to income climbs on its own, without a single new decision.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Rollover Trap',
      text: 'When a government borrows to pay the interest on what it already owes, the debt begins to feed itself. The escape is growth — fast-rising income makes an old debt look small — and the trap is slow growth with a large stock: the debt then compounds while income creeps. Watch the ratios, debt to GDP and deficit to GDP, not the bare rupees.',
    },
    {
      kind: 'para',
      text: 'Honesty, then, cuts both ways. A deficit is neither a sin nor a free lunch; it is a tool with a narrow proper use — long-lived capital — and a bill that compounds when misused. The questions to ask of any budget are the two this lesson built: what does the borrowed rupee buy, and is the bill growing faster than the income that must pay it?',
    },
    { kind: 'heading', text: 'The Indian Register: Yardsticks and the FRBM Act' },
    {
      kind: 'para',
      text: 'India has written a framework for exactly this honesty into law. The Fiscal Responsibility and Budget Management Act — the FRBM Act — was enacted in 2003 to set a discipline framework for the Union finances: the government of the day commits to targets for its deficits and debt, lays its fiscal policy statements before Parliament, and must explain itself when targets are missed. The Act does not abolish deficits; it makes them a declared, monitored commitment rather than an accident of the year.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The FRBM Act, 2003',
      text: 'The Fiscal Responsibility and Budget Management Act became law in 2003. Its machinery is qualitative discipline: targets stated in advance, regular statements to Parliament, and a duty to explain departures. What changed is what a government must say about its deficits — and therefore what it can quietly leave unsaid.',
    },
    {
      kind: 'para',
      text: 'And how big is a deficit? Only against income. A fiscal deficit of so many thousand crore means nothing to a reader until it is scaled: the standard yardstick is the deficit as a share of GDP, reported each year alongside the debt-to-GDP ratio. These ratios — not the bare rupee totals — are what budget documents, analysts and the press debate; their values change from year to year, and this book will not invent them. What you should carry away is the arithmetic of the yardstick itself: divide the flow by the year\'s income, divide the stock by the same income, and compare like with like.',
    },
    {
      kind: 'para',
      text: 'The ledger, the deficits, the debt — all of it is fed by the receipts pane, and the receipts pane is dominated by one family: taxes. What taxes do to prices, incomes and behaviour, direct and indirect, is the next lesson.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'FRBM Act', def: 'The Fiscal Responsibility and Budget Management Act, 2003 — India\'s framework of fiscal discipline: deficit and debt targets, statements to Parliament, and explanations when targets are missed.' },
        { term: 'deficit-to-GDP ratio', def: 'A year\'s deficit expressed as a share of that year\'s GDP; the standard yardstick for comparing deficits across years and countries.' },
        { term: 'debt-to-GDP ratio', def: 'The stock of government debt expressed as a share of GDP; the standard yardstick for the weight of the debt.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A government has revenue receipts of 300, revenue expenditure of 340 and capital expenditure of 80 (₹ crore). Its fiscal deficit is:',
          options: ['40', '80', '100', '120'],
          answer: 3,
          explain: 'Total expenditure is 340 + 80 = 420, and receipts excluding borrowing are 300, so the fiscal deficit is 420 − 300 = 120 — the year\'s entire borrowing. 40 is only the revenue deficit, 80 is only the capital head, and 100 would need receipts of 320, which no figure here supports.',
        },
        {
          q: 'The fiscal deficit is best described as:',
          options: [
            'the total debt owed by the government on 31 March',
            'the government\'s total borrowing requirement for the year',
            'the excess of revenue expenditure over revenue receipts',
            'the interest bill on the government\'s outstanding debt',
          ],
          answer: 1,
          explain: 'The fiscal deficit is total expenditure minus total receipts excluding borrowing — a flow that equals, to the rupee, what must be borrowed in the year. The total debt is a stock, the third option defines the revenue deficit, and the interest bill is what the primary deficit strips out.',
        },
        {
          q: 'The fiscal deficit is 120 and interest payments are 36 (₹ crore). The primary deficit is:',
          options: ['156', '96', '84', '120'],
          answer: 2,
          explain: 'The primary deficit is the fiscal deficit less interest: 120 − 36 = 84. The 156 adds instead of subtracting, the 96 would come from an interest bill of 24, which is not the given figure, and 120 leaves interest in — that is the fiscal deficit itself, not the primary one.',
        },
        {
          q: 'Which statement about deficits and debt is correct?',
          options: [
            'A deficit is a stock and the debt is a flow',
            'The debt grows each year by that year\'s fiscal deficit',
            'Eliminating the deficit immediately repays the debt',
            'The debt falls whenever the deficit falls',
          ],
          answer: 1,
          explain: 'Each year\'s borrowing is added to the stock owed: debt at year-end equals debt at the start plus the fiscal deficit. The first option reverses flow and stock; eliminating the deficit only stops the debt growing, and a deficit that falls but stays positive still adds to the debt.',
        },
        {
          q: 'A debt of 500 carries an average interest rate of 8%, and the annual budget is 250 (₹ lakh). The interest bill and its share of the budget are:',
          options: ['40 and 16%', '40 and 20%', '45 and 18%', '50 and 20%'],
          answer: 0,
          explain: 'The bill is 8% of 500, that is 0.08 × 500 = 40 a year; against a budget of 250 that is 40/250 = 16%. The 20% figures divide by 200 instead of 250, and 45 or 50 come from rates that were not given.',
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
              q: 'From an itemised ledger (₹ crore): revenue receipts 250, revenue expenditure 310, capital expenditure 90, interest payments 28. Compute all three deficits.',
              solution: [
                'Split the running side first: revenue deficit $= 310 - 250 = 60$ — income fails to cover running costs by 60.',
                'Take total expenditure: $310 + 90 = 400$.',
                'Subtract income from spending: fiscal deficit $= 400 - 250 = 150$, which is exactly what must be borrowed.',
                'Strip out the past: primary deficit $= 150 - 28 = 122$.',
                'Check the identity: capital expenditure 90 plus revenue deficit 60 gives 150, the fiscal deficit, as it must.',
                'Hence the three deficits are $60$, $150$ and $122$ crore.',
              ],
              answer: 'Revenue deficit ₹60 crore; fiscal deficit ₹150 crore; primary deficit ₹122 crore.',
            },
            {
              q: 'A state begins Year 1 owing 200 (₹ crore) and runs fiscal deficits of 30 and 20 in Years 1 and 2, then a surplus of 10 in Year 3. Track the debt.',
              solution: [
                'Take the opening stock: 200 at the start of Year 1.',
                'Add Year 1: $200 + 30 = 230$.',
                'Add Year 2: $230 + 20 = 250$.',
                'Now subtract the Year 3 surplus, since a surplus is a negative deficit: $250 - 10 = 240$.',
                'Hence the debt ends at 240 — two deficits raised it, and one surplus pulled part of it back down.',
              ],
              answer: 'Debt at the end of Years 1, 2 and 3: ₹230, ₹250 and ₹240 respectively.',
              figures: [
                {
                  caption: 'The stock under two deficits and one surplus: it climbs to 230 and 250, then the Year 3 surplus pulls it back to 240.',
                  svg: '<svg viewBox="0 0 420 240" width="100%" role="img" aria-label="Bar chart of debt ending three years at 240 after two deficits and a surplus"><rect x="0" y="0" width="420" height="240" fill="#ffffff"/><line x1="30" y1="180" x2="390" y2="180" stroke="#2563eb" stroke-width="1.4"/><rect x="60" y="65" width="80" height="115" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="100" y="56" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">230</text><rect x="180" y="55" width="80" height="125" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="220" y="46" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">250</text><rect x="300" y="60" width="80" height="120" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="340" y="51" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">240</text><text x="100" y="200" text-anchor="middle" font-size="11" fill="#1e293b">end of Year 1</text><text x="220" y="200" text-anchor="middle" font-size="11" fill="#1e293b">end of Year 2</text><text x="340" y="200" text-anchor="middle" font-size="11" fill="#1e293b">end of Year 3</text><text x="210" y="222" text-anchor="middle" font-size="10.5" fill="#64748b">two deficits raise the stock; the Year 3 surplus pulls it back down</text></svg>',
                },
              ],
            },
            {
              q: 'Flow or stock? Classify each: (a) this year\'s fiscal deficit; (b) the public debt outstanding on 31 March; (c) this year\'s GDP; (d) the interest paid during the year; (e) the kilometres of national highways at year-end.',
              solution: [
                'Ask of each quantity: is it measured for a period, or at a moment?',
                'The fiscal deficit is a year\'s shortfall — a flow.',
                'The debt outstanding on a date is everything still owed — a stock.',
                'GDP is a year\'s production, and the interest paid belongs to the year — both flows.',
                'The kilometres of highway on a date are a stock, like the debt.',
                'Hence (a), (c) and (d) are flows; (b) and (e) are stocks.',
              ],
              answer: 'Flows: fiscal deficit, GDP, interest paid. Stocks: public debt, highway kilometres.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A government reports a fiscal deficit of 90 on total expenditure of 450 (₹ crore); its taxes and non-tax revenue are in the ratio 5 : 1, its interest bill is 45, and its revenue expenditure is 370. Find its receipts, the two revenue heads, the revenue deficit and the primary deficit.',
              solution: [
                'Take receipts excluding borrowing from the fiscal deficit: $450 - 90 = 360$.',
                'Split 360 in the ratio 5 : 1: taxes $= \\frac{5}{6} \\times 360 = 300$ and non-tax $= \\frac{1}{6} \\times 360 = 60$.',
                'Check: $300 + 60 = 360$ and $300 : 60 = 5 : 1$.',
                'Now the running side: revenue deficit $= 370 - 360 = 10$.',
                'Strip the interest: primary deficit $= 90 - 45 = 45$.',
                'Hence receipts 360 (taxes 300, non-tax 60), revenue deficit 10, primary deficit 45 — all in ₹ crore.',
              ],
              answer: 'Receipts ₹360 crore (taxes ₹300, non-tax ₹60); revenue deficit ₹10 crore; primary deficit ₹45 crore.',
            },
            {
              q: 'A city owes 800 and pays an average 7.5% on it; its annual budget is 300 (₹ crore). Compute the interest bill, its share of the budget, and the share left for everything else.',
              solution: [
                'Take the assumed rate on the stock: $0.075 \\times 800 = 60$ a year.',
                'Scale it against the budget: $60/300 = 0.20 = 20\\%$.',
                'Take the remainder: $100 - 20 = 80\\%$ of the budget.',
                'Hence 60 a year — one rupee in five — goes to bond-holders, and four-fifths remain for staff, schools, roads and everything else.',
              ],
              answer: 'Interest ₹60 a year — 20% of the budget; 80% remains for all other heads.',
            },
            {
              q: 'A metro line costs 240 with a working life of 30 years, against a city budget of 250 (₹ crore). Compare financing it wholly from one year\'s budget with spreading it by a loan repaid evenly over its life.',
              solution: [
                'Take the one-year route: $240/250 = 0.96 = 96\\%$ of the year\'s budget — the city would do almost nothing else that year, and future users would ride free.',
                'Take the loan route: $240/30 = 8$ a year over thirty years.',
                'Scale 8 against the budget: $8/250 = 0.032 = 3.2\\%$ a year.',
                'So each year\'s users pay about 3.2% of a budget for the year of service they actually get.',
                'Hence the loan matches payments to users, which is the honest case for borrowing for long-lived capital.',
              ],
              answer: 'One year: 96% of the budget; loan: ₹8 a year, about 3.2% of the budget, for each of 30 years.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-direct-and-indirect',
  number: '9.3',
  title: 'Direct and Indirect',
  concepts: [
    'direct tax',
    'indirect tax',
    'legal and economic incidence',
    'tax wedge',
    'incidence and elasticity',
    'GST and input tax credit',
    'cascading',
    'regressivity',
  ],
  objectives: [
    'Classify any named tax as direct or indirect, stating its base and its burden logic.',
    'Compute the buyer price, the seller price and the burden split for a per-unit tax on linear demand and supply curves.',
    'State the incidence rule linking elasticity to who bears a tax, and verify it with an elasticity check.',
    'Describe the structural design of the GST — destination basis, input tax credits, Council-governed multi-rate bands — without quoting rates.',
    'Argue one merit and one limit of each tax family, using the word regressive correctly.',
  ],
  prerequisites: ['fecon-the-budget-ledger', 'fecon-supply-demand-and-government-policies'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 9.1 built the budget ledger — receipts on one side, expenditures on the other — and Lesson 9.2 named the deficit family that appears when the two sides refuse to match. On the receipts side, the largest source for most governments is taxation, and taxes come in exactly two families. This lesson names the families, classifies their members, and then asks the question every household actually cares about: when a tax is levied, who really ends up paying it?',
    },
    {
      kind: 'para',
      text: 'The answer has two layers. Who hands the money to the government is one question — the shopkeeper writing the GST cheque, the employer deducting income tax from a payslip. Whose purchasing power actually falls once prices have adjusted is a different question. For one family of taxes the two answers are designed to be the same person; for the other they can come apart completely, and the tool that tells them apart is the elasticity you have carried since Chapter 4.',
    },
    { kind: 'heading', text: 'Two Families of Taxes' },
    {
      kind: 'para',
      text: 'Governments tax salaries, profits, factory output, imports, restaurant bills. The classification that organises them all is not about what is taxed but about where the burden is meant to land. That single question splits every tax line in the ledger into two families, and everything else in this lesson — the arithmetic, the GST, the fairness debate — hangs off the split.',
    },
    {
      kind: 'para',
      text: 'The first family is defined by its honesty of address: the law names a person or a firm, and the burden is aimed at that very party.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Direct Tax',
      text: 'A tax is said to be **direct** if it is levied on a person\'s or a firm\'s income or wealth and its burden is intended to rest on that same person or firm. Thus, the party legally charged with payment and the party that finally bears the tax are meant to coincide.',
    },
    {
      kind: 'para',
      text: 'The income tax on a salary is the everyday case: charged on what was earned, deducted before the money arrives, with nobody downstream to hand it to. The corporate tax on a company\'s declared profit works the same way — the company earns, the company pays, and the burden is meant to stay with its owners. What makes these taxes direct is not the paperwork but the aim: the law points the burden at the party it charges.',
    },
    {
      kind: 'para',
      text: 'The second family is larger in membership and murkier in address. Its taxes sit on transactions — a sale, a manufacture, a border crossing — and the seller collects them on the government\'s behalf. What happens after collection is the market\'s business, not the statute\'s.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Indirect Tax',
      text: 'A tax is said to be **indirect** if it is levied on a transaction — a sale, a manufacture, an import — and collected by the seller, while its burden may be shifted forward onto the buyer through a higher price. Thus, the remitter and the bearer of an indirect tax need not be the same party.',
    },
    {
      kind: 'para',
      text: 'The members sit on receipts you have checked a hundred times: the GST line on a restaurant bill, the excise duty paid when goods leave a factory, the customs duty collected at the border. In each case the seller remits — but the seller is also free to build the tax into the shelf price, so whether the buyer truly ends up carrying it is a market question. The next section answers it with curves and arithmetic.',
    },
    {
      kind: 'para',
      text: 'For example, run the classifier over four entries from a single week of news:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'The income tax deducted from a salaried employee\'s monthly pay — a tax on income, meant to be borne by the earner: direct.',
        'The corporate tax on a telecom operator\'s profit — a tax on income again, borne by the company\'s owners: direct.',
        'The GST on a cinema ticket — a tax on the transaction, collected by the theatre from the moviegoer: indirect.',
        'The customs duty on an imported phone — a tax on the import transaction, collected at the border from the importer: indirect.',
      ],
    },
    {
      kind: 'para',
      text: 'The figure below draws the map. Read each family top to bottom: a direct tax runs from an income or wealth base straight to the party named on the notice, while an indirect tax runs through a transaction and a collecting seller before the burden settles somewhere — and where it settles is decided by the market, not by the statute.',
    },
    {
      kind: 'figure',
      caption:
        'The two tax families mapped by base, members and burden logic. The direct family taxes income or wealth — income tax, corporate tax — and aims the burden at the payer. The indirect family taxes transactions — GST, excise duty, customs duty — hands collection to a seller, and lets the market decide who finally bears it. The burden-logic boxes are each definition compressed into one line.',
      svg: '<svg viewBox="0 0 780 436" width="100%" role="img" aria-label="Map of the two tax families with their members and burden logic"><rect x="0" y="0" width="780" height="436" fill="#ffffff"/><rect x="330" y="16" width="120" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="390" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">TAXES</text><path d="M 390 56 L 390 74 L 200 74 L 200 86" fill="none" stroke="#d97706" stroke-width="2"/><path d="M 390 74 L 580 74 L 580 86" fill="none" stroke="#d97706" stroke-width="2"/><polygon points="200,96 195,85 205,85" fill="#d97706"/><polygon points="580,96 575,85 585,85" fill="#d97706"/><rect x="24" y="96" width="352" height="312" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><rect x="404" y="96" width="352" height="312" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="200" y="124" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">DIRECT TAXES</text><text x="200" y="144" text-anchor="middle" font-size="11" fill="#64748b">levied on income or wealth</text><text x="580" y="124" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">INDIRECT TAXES</text><text x="580" y="144" text-anchor="middle" font-size="11" fill="#64748b">levied on transactions</text><rect x="44" y="164" width="150" height="36" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="119" y="187" text-anchor="middle" font-size="11.5" fill="#1e293b">Income tax</text><rect x="206" y="164" width="150" height="36" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="281" y="187" text-anchor="middle" font-size="11.5" fill="#1e293b">Corporate tax</text><rect x="424" y="164" width="100" height="36" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="474" y="187" text-anchor="middle" font-size="11.5" fill="#1e293b">GST</text><rect x="534" y="164" width="100" height="36" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="584" y="187" text-anchor="middle" font-size="11.5" fill="#1e293b">Excise duty</text><rect x="644" y="164" width="100" height="36" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="694" y="187" text-anchor="middle" font-size="11.5" fill="#1e293b">Customs duty</text><rect x="44" y="224" width="312" height="70" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/><text x="200" y="247" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">WHO BEARS IT</text><text x="200" y="266" text-anchor="middle" font-size="11" fill="#1e293b">the person or firm that pays it,</text><text x="200" y="283" text-anchor="middle" font-size="11" fill="#1e293b">by design — not meant to be passed on</text><rect x="424" y="224" width="312" height="70" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/><text x="580" y="247" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">WHO BEARS IT</text><text x="580" y="266" text-anchor="middle" font-size="11" fill="#1e293b">whoever the elasticities leave</text><text x="580" y="283" text-anchor="middle" font-size="11" fill="#1e293b">holding it — the seller collects</text><text x="200" y="330" text-anchor="middle" font-size="11" font-style="italic" fill="#334155">hallmark: tracks ability to pay</text><text x="580" y="330" text-anchor="middle" font-size="11" font-style="italic" fill="#334155">hallmark: broad base, cheap collection</text></svg>',
    },
    {
      kind: 'para',
      text: 'The table files the same contrast row by row; keep the burden-logic row in mind, because the rest of the lesson turns on it.',
    },
    {
      kind: 'table',
      caption: 'The two tax families side by side.',
      head: ['Feature', 'Direct taxes', 'Indirect taxes'],
      rows: [
        ['What it sits on', 'Income or wealth', 'Transactions — sales, manufacture, imports'],
        ['Typical members', 'Income tax, corporate tax', 'GST, excise duty, customs duty'],
        ['Who remits it', 'The earner or the firm itself', 'Usually the seller, at the till or the border'],
        ['Who is meant to bear it', 'The payer — by design', 'Whoever the market leaves holding it'],
        ['What it needs to work', 'Records, filings, disclosure', 'A broad base of collecting sellers'],
        ['Fairness character', 'Tracks ability to pay', 'Flat on the rupee, regressive on income'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Direct tax', def: 'A tax levied on income or wealth whose burden is intended to rest on the person or firm legally charged with paying it — income tax and corporate tax are the members.' },
        { term: 'Indirect tax', def: 'A tax levied on a transaction — a sale, a manufacture or an import — and collected by the seller, whose burden can be passed on to buyers; GST, excise duty and customs duty belong here.' },
        { term: 'Legal incidence', def: 'The party the law requires to hand the tax money to the government; also called statutory incidence.' },
        { term: 'Economic incidence', def: 'The party whose purchasing power actually falls once the market has fully adjusted to the tax.' },
        { term: 'Per-unit tax', def: 'A fixed rupee amount, written $t$, charged on every unit sold — the tax whose wedge Chapter 3 placed between the buyer price and the seller price.' },
        { term: 'Tax wedge', def: 'The exact gap the tax drives between the price buyers pay and the price sellers keep: $P_b - P_s = t$.' },
      ],
    },
    { kind: 'heading', text: 'Who Really Pays? The Wedge Comes Back' },
    {
      kind: 'para',
      text: 'Chapter 3 met this tax before: a per-unit tax of $t$ rupees on every unit sold. Its central geometric fact was the wedge — the buyer\'s price $P_b$ and the seller\'s take-home price $P_s$ are pried apart, and the gap between them is exactly the tax. The identity needs no curves, no slopes, no elasticity:',
    },
    {
      kind: 'equation',
      latex: 'P_b - P_s = t',
      note: 'the wedge identity — whatever buyers pay beyond what sellers keep is the tax itself, rupee for rupee',
    },
    {
      kind: 'para',
      text: 'But the identity is silent on the split. Predicting who bears $t$ needs the shape of the market, and shape is what Chapter 4\'s elasticity measures. The patient who must have a medicine cannot escape a tax on it; the buyer who can walk to the rival shop can. The seller with idle capacity can quietly cut production; the seller sitting on a rare input cannot. The side that finds it harder to walk away carries more of the tax — a rule that deserves a box before any arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Incidence Rule',
      text: 'Who bears a per-unit tax depends on the elasticities of demand and supply, not on whom the law charges. The less elastic side — the one that finds it harder to escape — bears more of the tax. For linear curves the split follows the slopes: the steeper side carries the larger share.',
    },
    {
      kind: 'para',
      text: 'The rule is easiest to believe after watching it happen in numbers. Take a market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, prices in rupees, and levy ₹10 per unit on sellers. The derivation below does the whole job: where the market stood, where it lands, and how the ₹10 is shared on the way.',
    },
    {
      kind: 'derivation',
      title: 'Splitting a Ten-Rupee Tax, Every Step Shown',
      statement: 'A market has demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, with prices in rupees. A tax of ₹10 per unit is levied on sellers. Find the price buyers pay, the price sellers keep, and the split of the burden.',
      steps: [
        { label: 'Find the free equilibrium', formula: '100 - 2Q = 20 + 2Q', explanation: 'With no tax, the market clears where the demand price equals the supply price.' },
        { label: 'Solve for the quantity', formula: '80 = 4Q \\Rightarrow Q^{*} = 20', explanation: 'Collect the $Q$ terms; the untaxed market trades 20 units.' },
        { label: 'Back out the price', formula: 'P^{*} = 100 - 2(20) = 60', explanation: 'Substitute into demand; supply checks with $20 + 2(20) = 60$, as it must at equilibrium.' },
        { label: 'Shift supply up by the tax', formula: 'P = 20 + 2Q + 10 = 30 + 2Q', explanation: 'Sellers now need the buyer\'s price to cover ₹10 of tax on top of the old supply price.' },
        { label: 'Find the new equilibrium', formula: '100 - 2Q = 30 + 2Q \\Rightarrow 70 = 4Q \\Rightarrow Q_t = 17.5', explanation: 'Set the demand price equal to the tax-inclusive supply price and solve again.' },
        { label: 'Read off the buyer price', formula: 'P_b = 100 - 2(17.5) = 65', explanation: 'Buyers pay the demand price at the new, smaller quantity.' },
        { label: 'Back out the seller keep', formula: 'P_s = 65 - 10 = 55', explanation: 'The seller remits ₹10 per unit, so what survives is the supply price at 17.5 units.' },
        { label: 'Split the burden', formula: '\\Delta P_b = 65 - 60 = 5 \\quad\\text{and}\\quad \\Delta P_s = 60 - 55 = 5', explanation: 'Buyers pay ₹5 more per unit and sellers keep ₹5 less; the two halves account for the full ₹10.' },
      ],
      result: 'The ₹10 tax splits evenly: buyers pay $P_b = 65$, sellers keep $P_s = 55$, and quantity falls from 20 to 17.5 units.',
    },
    {
      kind: 'para',
      text: 'The figure below shows the same arithmetic as a picture. The supply curve, as buyers face it, shifts up by the full ₹10; the market slides up the demand curve to the new quantity of 17.5; and the wedge measured there is exactly ₹10 — ₹5 above the old price on the buyer\'s side, ₹5 below it on the seller\'s.',
    },
    {
      kind: 'figure',
      caption:
        'The ₹10 per-unit tax on demand P = 100 − 2Q and supply P = 20 + 2Q. Supply, as buyers face it, shifts up by the full tax (the dashed orange curve), and the market slides up the demand curve from (20, 60) to (17.5, 65). The wedge between the two new prices is exactly ₹10: buyers pay ₹5 more, sellers keep ₹5 less. The even split is a property of these two curves, which the elasticity check below explains.',
      svg: '<svg viewBox="0 0 780 545" width="100%" role="img" aria-label="Tax wedge diagram for a ten-rupee per-unit tax on demand P equals 100 minus 2Q and supply P equals 20 plus 2Q"><rect x="0" y="0" width="780" height="545" fill="#ffffff"/><line x1="110" y1="40" x2="110" y2="475" stroke="#1e293b" stroke-width="1.6"/><line x1="110" y1="475" x2="745" y2="475" stroke="#1e293b" stroke-width="1.6"/><polygon points="110,32 105,44 115,44" fill="#1e293b"/><polygon points="753,475 741,470 741,480" fill="#1e293b"/><line x1="110" y1="75" x2="740" y2="435" stroke="#2563eb" stroke-width="2.6"/><line x1="110" y1="395" x2="740" y2="35" stroke="#334155" stroke-width="2.6"/><line x1="110" y1="355" x2="705" y2="15" stroke="#d97706" stroke-width="2.2" stroke-dasharray="7 5"/><line x1="110" y1="215" x2="355" y2="215" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="110" y1="235" x2="390" y2="235" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="110" y1="255" x2="355" y2="255" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="355" y1="255" x2="355" y2="475" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="390" y1="235" x2="390" y2="475" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="355" y1="222" x2="355" y2="248" stroke="#d97706" stroke-width="2.4"/><polygon points="355,217 351,226 359,226" fill="#d97706"/><polygon points="355,253 351,244 359,244" fill="#d97706"/><circle cx="390" cy="235" r="5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><circle cx="355" cy="215" r="5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><circle cx="355" cy="255" r="5" fill="#334155" stroke="#1e293b" stroke-width="1.4"/><text x="102" y="219" text-anchor="end" font-size="11" fill="#1e293b">65</text><text x="102" y="239" text-anchor="end" font-size="11" fill="#1e293b">60</text><text x="102" y="259" text-anchor="end" font-size="11" fill="#1e293b">55</text><text x="102" y="489" text-anchor="end" font-size="11" fill="#1e293b">0</text><text x="146" y="211" font-size="11" fill="#334155">buyers pay</text><text x="146" y="231" font-size="11" fill="#334155">price before tax</text><text x="146" y="251" font-size="11" fill="#334155">sellers keep</text><text x="384" y="210" font-size="11" font-weight="700" fill="#d97706">₹10 tax</text><text x="355" y="493" text-anchor="middle" font-size="11" fill="#1e293b">17.5</text><text x="390" y="493" text-anchor="middle" font-size="11" fill="#1e293b">20</text><text x="36" y="250" text-anchor="middle" font-size="11" fill="#1e293b" transform="rotate(-90 36 250)">Price (₹ per unit)</text><text x="428" y="523" text-anchor="middle" font-size="11" fill="#1e293b">Quantity (units)</text><text x="200" y="112" font-size="11.5" font-weight="700" fill="#2563eb" transform="rotate(30 200 112)">D (buyers)</text><text x="172" y="373" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-30 172 373)">S (sellers)</text><text x="176" y="335" font-size="11.5" font-weight="700" fill="#d97706" transform="rotate(-30 176 335)">S + ₹10 tax</text></svg>',
    },
    {
      kind: 'para',
      text: 'Why an even split? It is a property of these two curves, not a law of nature, and the check below converts the slope arithmetic into the elasticity language of Chapter 4:',
    },
    {
      kind: 'derivation',
      title: 'An Elasticity Check on the Even Split',
      statement: 'We verify that, at the untaxed equilibrium of the market above, demand and supply are equally elastic — so neither side is better at escaping, and the burden has nowhere to fall but straight down the middle.',
      steps: [
        { label: 'Recall the elasticity formula', formula: 'E = \\frac{dQ}{dP} \\cdot \\frac{P}{Q}', explanation: 'Elasticity is the percentage response of quantity to a percentage change in price — Chapter 4\'s yardstick of escapability.' },
        { label: 'Invert the demand slope', formula: 'Q = 50 - \\frac{P}{2} \\Rightarrow \\frac{dQ}{dP} = -\\frac{1}{2}', explanation: 'Demand rearranged: quantity rises by half a unit for each rupee cut in price.' },
        { label: 'Evaluate demand at the equilibrium', formula: '|E_d| = \\frac{1}{2} \\cdot \\frac{60}{20} = 1.5', explanation: 'At the point $(20, 60)$, the magnitude of demand elasticity is one and a half.' },
        { label: 'Evaluate supply at the equilibrium', formula: 'E_s = \\frac{1}{2} \\cdot \\frac{60}{20} = 1.5', explanation: 'Supply $P = 20 + 2Q$ rearranges to $Q = \\frac{P - 20}{2}$, the same half-unit response, so its elasticity is also 1.5.' },
        { label: 'Conclude', formula: '|E_d| = E_s = 1.5', explanation: 'Equally elastic sides escape equally well, which is exactly why the burden split evenly.' },
      ],
      result: 'Equal elasticities, equal split: the ₹10 tax divides into ₹5 and ₹5 because neither side of this market is better at getting away.',
    },
    {
      kind: 'para',
      text: 'Now tilt the field and watch the rule bite: same buyers, same ₹10 tax, but a steeper supply whose sellers find it harder to walk away.',
    },
    {
      kind: 'example',
      title: 'An exam-style variant: a steeper supply, an uneven split',
      steps: [
        'Set the free equilibrium: $100 - 2Q = 20 + 6Q$ gives $80 = 8Q$, so $Q^{*} = 10$ at $P^{*} = 100 - 2(10) = 80$.',
        'Shift supply up by the tax: $P = 30 + 6Q$.',
        'Set $100 - 2Q = 30 + 6Q$, so $70 = 8Q$ and $Q_t = 8.75$.',
        'Buyers pay $P_b = 100 - 2(8.75) = 82.5$; sellers keep $P_s = 82.5 - 10 = 72.5$.',
        'Split the burden: buyers pay $82.5 - 80 = 2.5$ more; sellers keep $80 - 72.5 = 7.5$ less.',
        'Check the elasticities at the free point $(10, 80)$: demand responds $\\frac{1}{2} \\times \\frac{80}{10} = 4$ in magnitude; supply responds $\\frac{1}{6} \\times \\frac{80}{10} \\approx 1.3$.',
        'Hence supply is the less elastic side of this market, and it bears ₹7.5 of the ₹10.',
      ],
      answer: 'Sellers bear ₹7.5 and buyers ₹2.5 — the steeper, less elastic supply side carries most of the tax.',
    },
    {
      kind: 'para',
      text: 'The pattern in the two cases is no coincidence, and it holds for any linear market. The rule below turns every future incidence question into plug-and-play arithmetic:',
    },
    {
      kind: 'derivation',
      title: 'The Slope-Share Rule for Linear Curves',
      statement: 'For demand $P = a - bQ$ and supply $P = c + sQ$, a per-unit tax $t$ on sellers always raises the buyer\'s price by the same fraction of $t$ — and the fraction is fixed by the slopes alone, not by the government\'s choice of payer.',
      steps: [
        { label: 'Write the free equilibrium', formula: 'a - bQ^{*} = c + sQ^{*} \\Rightarrow Q^{*} = \\frac{a - c}{b + s}', explanation: 'The untaxed market clears where the curves cross.' },
        { label: 'Add the tax to the supply side', formula: 'a - bQ = c + t + sQ', explanation: 'Sellers pass the tax into the price they require from buyers.' },
        { label: 'Solve the new quantity', formula: 'Q_t = \\frac{a - c - t}{b + s}', explanation: 'Only the numerator moves; the denominator $b + s$ is the market\'s combined steepness.' },
        { label: 'Back out the buyer price', formula: 'P_b = a - bQ_t = a - \\frac{b(a - c - t)}{b + s}', explanation: 'Substitute the new quantity into the demand curve.' },
        { label: 'Subtract the old price', formula: '\\Delta P_b = P_b - P^{*} = \\frac{bt}{b + s}', explanation: 'The untaxed price $P^{*} = a - \\frac{b(a - c)}{b + s}$ cancels everything but the tax term.' },
        { label: 'Read the seller share off the wedge', formula: '\\Delta P_s = t - \\Delta P_b = \\frac{st}{b + s}', explanation: 'Whatever the buyer\'s price does not absorb must come out of the seller\'s, because the wedge is exactly $t$.' },
        { label: 'Redo it with the tax on buyers', formula: 'a - t - bQ = c + sQ \\Rightarrow Q_t = \\frac{a - c - t}{b + s}', explanation: 'Shifting demand down by $t$ instead gives the same quantity and both prices — the law cannot move the burden by choosing the payer.' },
      ],
      result: 'The buyer\'s price rises by $\\frac{b}{b+s}\\,t$ and the seller\'s falls by $\\frac{s}{b+s}\\,t$: the split belongs to the slopes, with the steeper side bearing more.',
    },
    {
      kind: 'formula',
      name: 'Tax wedge identity',
      latex: 'P_b - P_s = t',
      note: 'Whatever buyers pay beyond what sellers keep is the per-unit tax itself.',
    },
    {
      kind: 'formula',
      name: 'Buyer share of a per-unit tax',
      latex: '\\Delta P_b = \\frac{b}{b+s}\\,t',
      note: 'Linear demand with slope $b$ and supply with slope $s$: the buyer\'s price rises by this fraction of the tax.',
    },
    {
      kind: 'formula',
      name: 'Seller share of a per-unit tax',
      latex: '\\Delta P_s = \\frac{s}{b+s}\\,t',
      note: 'The rest of the wedge; each side\'s own slope weights its own burden — the steeper side bears more.',
    },
    {
      kind: 'para',
      text: 'The recap figure below states the general law without a single number. In each panel the vertical gap — the tax — has the same size; only the slopes differ. On the left, demand is the steep, less elastic side and the long burden lands on buyers; on the right, supply is the steep side and sellers carry most of the wedge. Steeper simply means less able to walk away, and walking away is what shifts a tax onto the other side.',
    },
    {
      kind: 'figure',
      caption:
        'The incidence rule without numbers. In each panel the vertical gap between the curves at the new quantity is the same tax; only the slopes differ. Left: demand is the steeper, less elastic side, and the burden arrow on buyers is the long one. Right: supply is the steeper side, and sellers carry most of the wedge. The less elastic side — the one that cannot easily walk away — always bears more, whoever the law names as payer.',
      svg: '<svg viewBox="0 0 400 786" width="100%" role="img" aria-label="Two wedge diagrams: demand less elastic so buyers bear most, and supply less elastic so sellers bear most"><rect x="0" y="0" width="400" height="786" fill="#ffffff"/><text x="200" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Demand less elastic — buyers bear most</text><line x1="58" y1="48" x2="58" y2="358" stroke="#1e293b" stroke-width="1.4"/><line x1="58" y1="358" x2="392" y2="358" stroke="#1e293b" stroke-width="1.4"/><polygon points="58,42 54,52 62,52" fill="#1e293b"/><polygon points="398,358 388,354 388,362" fill="#1e293b"/><line x1="100" y1="152" x2="247" y2="358" stroke="#2563eb" stroke-width="2.6"/><line x1="78" y1="286.8" x2="388" y2="162.8" stroke="#334155" stroke-width="2.6"/><line x1="58" y1="196.8" x2="132" y2="196.8" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="58" y1="250" x2="170" y2="250" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="58" y1="265.2" x2="132" y2="265.2" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="132" y1="265.2" x2="132" y2="358" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="170" cy="250" r="5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><circle cx="132" cy="196.8" r="5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><circle cx="132" cy="265.2" r="5" fill="#334155" stroke="#1e293b" stroke-width="1.4"/><line x1="145" y1="205" x2="145" y2="241" stroke="#7c3aed" stroke-width="2.4"/><polygon points="145,200 141,209 149,209" fill="#7c3aed"/><polygon points="145,246 141,237 149,237" fill="#7c3aed"/><line x1="145" y1="253" x2="145" y2="262" stroke="#334155" stroke-width="4"/><text x="88" y="144" font-size="11.5" font-weight="700" fill="#2563eb">D</text><text x="368" y="157" font-size="11.5" font-weight="700" fill="#334155">S</text><text x="52" y="200" text-anchor="end" font-size="10.5" fill="#1e293b">P<tspan dy="2.5" font-size="8">b</tspan></text><text x="52" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">P*</text><text x="52" y="269" text-anchor="end" font-size="10.5" fill="#1e293b">P<tspan dy="2.5" font-size="8">s</tspan></text><text x="132" y="372" text-anchor="middle" font-size="10.5" fill="#1e293b">Q<tspan dy="2.5" font-size="8">t</tspan></text><text x="170" y="372" text-anchor="middle" font-size="10.5" fill="#1e293b">Q*</text><text x="20" y="203" text-anchor="middle" font-size="10.5" fill="#1e293b" transform="rotate(-90 20 203)">Price (₹)</text><text x="225" y="388" text-anchor="middle" font-size="10.5" fill="#1e293b">Quantity (units)</text><rect x="66" y="300" width="12" height="12" fill="#7c3aed"/><text x="84" y="310" font-size="11" fill="#7c3aed">buyers bear most</text><rect x="66" y="324" width="12" height="12" fill="#334155"/><text x="84" y="334" font-size="11" fill="#334155">sellers bear a little</text><text x="200" y="415" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Supply less elastic — sellers bear most</text><line x1="58" y1="433" x2="58" y2="743" stroke="#1e293b" stroke-width="1.4"/><line x1="58" y1="743" x2="392" y2="743" stroke="#1e293b" stroke-width="1.4"/><polygon points="58,427 54,437 62,437" fill="#1e293b"/><polygon points="398,743 388,739 388,747" fill="#1e293b"/><line x1="78" y1="598.8" x2="388" y2="707.2" stroke="#2563eb" stroke-width="2.6"/><line x1="100" y1="729" x2="247" y2="523" stroke="#334155" stroke-width="2.6"/><line x1="58" y1="617.7" x2="132" y2="617.7" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="58" y1="631" x2="170" y2="631" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="58" y1="684.2" x2="132" y2="684.2" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="132" y1="684.2" x2="132" y2="743" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="170" cy="631" r="5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><circle cx="132" cy="617.7" r="5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><circle cx="132" cy="684.2" r="5" fill="#334155" stroke="#1e293b" stroke-width="1.4"/><line x1="145" y1="621" x2="145" y2="628" stroke="#7c3aed" stroke-width="4"/><line x1="145" y1="637" x2="145" y2="678" stroke="#334155" stroke-width="2.4"/><polygon points="145,634 141,643 149,643" fill="#334155"/><polygon points="145,681 141,672 149,672" fill="#334155"/><text x="255" y="516" font-size="11.5" font-weight="700" fill="#334155">S</text><text x="366" y="686" font-size="11.5" font-weight="700" fill="#2563eb">D</text><text x="52" y="621" text-anchor="end" font-size="10.5" fill="#1e293b">P<tspan dy="2.5" font-size="8">b</tspan></text><text x="52" y="635" text-anchor="end" font-size="10.5" fill="#1e293b">P*</text><text x="52" y="688" text-anchor="end" font-size="10.5" fill="#1e293b">P<tspan dy="2.5" font-size="8">s</tspan></text><text x="132" y="759" text-anchor="middle" font-size="10.5" fill="#1e293b">Q<tspan dy="2.5" font-size="8">t</tspan></text><text x="170" y="759" text-anchor="middle" font-size="10.5" fill="#1e293b">Q*</text><text x="20" y="588" text-anchor="middle" font-size="10.5" fill="#1e293b" transform="rotate(-90 20 588)">Price (₹)</text><text x="225" y="775" text-anchor="middle" font-size="10.5" fill="#1e293b">Quantity (units)</text><text x="215" y="613" font-size="11" fill="#7c3aed">buyers bear a little</text><text x="215" y="639" font-size="11" fill="#334155">sellers bear most</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Remitter Fallacy',
      text: 'The commonest error in this subject is to conclude that the shopkeeper pays the GST because the shopkeeper remits it. Remitting is legal incidence; bearing is economic incidence. In a market where buyers are the less elastic side, most of the tax lands on the buyer\'s bill — the shopkeeper is only the postbox.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How Exam-Style Questions Run',
      text: 'An exam-style incidence question almost always hands you two linear curves and a per-unit tax. Write the wedge identity first, shift one curve by the tax, solve for the new quantity, then read both prices off the curves — and close by stating the split in rupees. Naming who remits earns nothing; showing who bears earns everything.',
    },
    { kind: 'heading', text: 'The GST Register: A First Look' },
    {
      kind: 'para',
      text: 'The largest indirect tax in India today is the Goods and Services Tax. It arrived in July 2017 as the biggest overhaul of the country\'s indirect-tax machinery in decades, and its design answers, in one law, three problems this lesson has already named: a clutter of separate taxes, a tax-on-tax cascade down the production chain, and a tangle of tax powers between the Union and the states.',
    },
    {
      kind: 'para',
      text: 'Before the reform, each stage of production could face its own levy, collected by a different authority — central taxes on manufacture, state taxes on sale, local taxes on entry. The register below is deliberately structural — what the tax is and how it is built — because rates are policy that changes with the Council\'s decisions, while the architecture is what a first pass needs.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'July 2017: One Law, Many Rates',
      text: 'The Goods and Services Tax came into force on 1 July 2017, replacing a web of central and state indirect taxes — central excise, service tax, state-level value-added taxes and a string of local levies — with a single credited system. Its rates, exemptions and thresholds are decided by the GST Council, a joint forum of the Union and state governments provided for in the Constitution, so the schedule of rates changes by consensus rather than by either level acting alone.',
    },
    {
      kind: 'para',
      text: 'Why was the old system called cascading? Because tax paid at one stage entered the price at the next stage and was taxed again — a tax on tax. The arithmetic is short, and seeing it once is the whole argument for the reform:',
    },
    {
      kind: 'example',
      title: 'Cascade arithmetic: two stages, no credit',
      steps: [
        'Suppose the tax rate is an assumed 10%, and a manufacturer buys inputs worth ₹100 and sells the finished good at a pre-tax price of ₹200.',
        'The input seller collects 10% of ₹100, which is ₹10, and the manufacturer cannot reclaim it.',
        'The manufacturer collects 10% of ₹200, which is ₹20, on the output.',
        'With no credit, the chain has taken ₹10 + ₹20 = ₹30 on a good whose final pre-tax price is ₹200 — an effective rate of 15% on a statutory 10%.',
        'With an input credit, the manufacturer still charges ₹20 but deducts the ₹10 already paid, remitting ₹10 net.',
        'Hence the credited chain collects exactly ₹20 — a clean 10% of the final price — and the extra ₹10 of tax-on-tax vanishes.',
      ],
      answer: 'Without the credit, ₹30 of tax and an effective 15%; with the credit, ₹20 and a clean 10%.',
    },
    {
      kind: 'para',
      text: 'That deduction is the input tax credit, and it is the heart of the design: every registered firm subtracts the tax already paid on its inputs from the tax it collects on its output, so what accumulates down the chain is tax on value added — never tax on tax. Three structural choices complete the register:',
    },
    {
      kind: 'list',
      marker: 'disc',
      items: [
        'Destination-based: the tax belongs to the place where the good or service is finally consumed, not where it was produced.',
        'Multi-rate: a small number of standard bands, with essentials in lower bands than other goods, set and revised by the GST Council.',
        'Dual levy: a single transaction carries a central component and a state component, so both levels of government collect from the same base.',
      ],
    },
    {
      kind: 'para',
      text: 'That is the entire preview, and it is deliberately rate-free: quoting today\'s bands would date this page, while destination basis, credits and the Council are the ideas that survive every revision. Public Economics will one day take the register apart rate by rate; the first pass needs only the architecture.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Goods and Services Tax (GST)', def: 'India\'s destination-based indirect tax, introduced in July 2017, which replaced a cascading set of central and state indirect taxes with a single credited system.' },
        { term: 'GST Council', def: 'The joint forum of the Union and state governments, provided for in the Constitution, that decides GST rates, exemptions and thresholds.' },
        { term: 'Input tax credit', def: 'A registered firm\'s right to deduct the tax already paid on its inputs from the tax collected on its output, so the tax lands on value added rather than on tax already paid.' },
        { term: 'Cascading', def: 'The tax-on-tax problem that arises when a stage of production is taxed on a price that already includes tax paid at an earlier stage.' },
        { term: 'Destination-based tax', def: 'A tax that accrues to the place where a good or service is finally consumed, not where it is produced.' },
        { term: 'Excise duty', def: 'An indirect tax on manufactured goods, collected from the producer — a member of the pre-GST indirect family.' },
      ],
    },
    { kind: 'heading', text: 'Merits and Limits: A Fair Hearing for Both' },
    {
      kind: 'para',
      text: 'Neither family wins every count, and an honest first pass says so out loud. Direct taxes track ability to pay: they can be structured so that a higher income pays not just more rupees but a larger share of them. The price of that fairness is paperwork — the tax works only if incomes are recorded, filed and disclosed, and where much of economic life is informal, the direct net catches less than the statute on paper suggests.',
    },
    {
      kind: 'para',
      text: 'Indirect taxes are the mirror image. Their base is enormous — every purchase by everyone, every day — and collection is cheap and nearly unavoidable, because one firm remits the tax on thousands of transactions at once. But a flat rate on spending is flat on the rupee: it taxes a poor household\'s last rupee at the same rate as a rich household\'s last rupee, and since the poor spend nearly all they earn, the tax claims a bigger slice of their income. That deserves its precise name, not a euphemism:',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Regressivity, Named Honestly',
      text: 'An indirect tax at a flat rate takes a larger share of a poor household\'s income than of a rich household\'s, even though every rupee spent is taxed at the same rate. **Regressive** is the technical word for exactly this — it is not an insult, and it is not refuted by the poor paying fewer rupees in total.',
    },
    {
      kind: 'para',
      text: 'Two households make the word concrete:',
    },
    {
      kind: 'example',
      title: 'Two households and the same flat rate',
      steps: [
        'Take the average indirect-tax rate on the shopping basket as an assumed 10%.',
        'Household A earns ₹20,000 a month and spends ₹8,000 of it on taxed goods, paying 10% of ₹8,000, which is ₹800 — a share of ₹800 out of ₹20,000, or 4% of income.',
        'Household B earns ₹2,00,000 a month and spends ₹40,000 on taxed goods, paying ₹4,000 — a share of ₹4,000 out of ₹2,00,000, or 2% of income.',
        'So B pays five times as many rupees, yet half as large a share of income.',
        'Hence the flat-rate indirect tax is regressive: the rupee burden rises with income, but the income-share burden falls.',
      ],
      answer: 'A bears 4% of income and B bears 2% — the tax is regressive.',
    },
    {
      kind: 'para',
      text: 'Designers soften this in practice — lower bands for essentials, nil bands where feasible — but every softening costs revenue and complicates the schedule. The trade-off between broad bases and kind rates is a genuine dilemma of tax design, and the table below files the hearing:',
    },
    {
      kind: 'table',
      caption: 'The merits and limits of each family.',
      head: ['Family', 'Merit', 'Limit'],
      rows: [
        ['Direct', 'Tracks ability to pay; shares can rise with income', 'Needs records, filings and disclosure; informal income escapes'],
        ['Indirect', 'Broad base, cheap collection, hard to evade', 'Regressive — flat on the rupee, heavier on the poor income'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Regressive tax', def: 'A tax that takes a larger share of a poor household\'s income than of a rich household\'s, even when every rupee spent is taxed at the same rate.' },
        { term: 'Pass-through', def: 'The fraction of a tax that sellers succeed in adding to the price buyers pay, as decided by the elasticities of demand and supply.' },
      ],
    },
    { kind: 'heading', text: 'The Doorway' },
    {
      kind: 'para',
      text: 'This lesson classified the ledger\'s revenue side and handed you three durable tools: the wedge identity, the slope-share arithmetic, and the honest vocabulary of incidence and regressivity. Where the subject goes next — how high to set a rate, on what base, with which exemptions, and at what cost to fairness and effort — is the discipline of tax design, and its deep treatment belongs to Public Economics, a later book on this shelf. The first pass needed only the classification, the arithmetic of who pays, and a fair hearing for both families.',
    },
    {
      kind: 'para',
      text: 'If you keep one sentence, keep this one. A direct tax is aimed at the payer and designed to land there; an indirect tax is aimed at a transaction and lands wherever the elasticities let it fall. Everything else in this lesson is that sentence worked out with numbers. Close with five one-liners:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Direct: on income or wealth; the payer is meant to bear it.',
        'Indirect: on transactions; the burden shifts with elasticity.',
        'Wedge: $P_b - P_s = t$, always and exactly.',
        'Split: the less elastic side bears more, whoever remits.',
        'GST: destination-based, credited, multi-rate, Council-governed since 2017.',
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of the following is a direct tax?',
          options: [
            'The GST on a restaurant bill',
            'The corporate tax on a company\'s profit',
            'The customs duty on an imported phone',
            'The excise duty on a factory\'s output',
          ],
          answer: 1,
          explain: 'Corporate tax sits on a company\'s profit — income — and is meant to be borne by the company and its owners, so it is direct. GST, customs and excise all sit on transactions and can be passed on, which makes them indirect.',
        },
        {
          q: 'A market has demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$. A ₹10 per-unit tax on sellers makes buyers pay:',
          options: ['₹70', '₹65', '₹60', '₹55'],
          answer: 1,
          explain: 'The new quantity solves $100 - 2Q = 30 + 2Q$, giving $Q = 17.5$ and $P_b = 100 - 2(17.5) = 65$. ₹70 would require full pass-through; ₹60 is the no-tax price, which cannot survive a tax; ₹55 is what sellers keep, not what buyers pay.',
        },
        {
          q: 'A per-unit tax is levied on sellers in a market where demand is far less elastic than supply. Most of the burden falls on:',
          options: ['The sellers', 'The buyers', 'The government that levied it', 'It splits exactly in half'],
          answer: 1,
          explain: 'The less elastic side cannot escape, and here that is the buyers — sellers pass most of the tax into the price. Sellers bearing it reverses the rule; the government collects but does not bear; and an exact half-split needs equally elastic sides, as in the lesson\'s base case.',
        },
        {
          q: 'The input tax credit in the GST removes:',
          options: [
            'The wedge between buyer and seller prices',
            'The tax-on-tax cascade across stages',
            'The regressivity of the tax',
            'The need for a GST Council',
          ],
          answer: 1,
          explain: 'The credit lets a firm deduct tax already paid on inputs, so the chain collects tax on value added, not on tax. The wedge is set by elasticities; regressivity is a fact about income shares; and the Council exists precisely to decide rates, credits or no credits.',
        },
        {
          q: 'A flat-rate indirect tax is called regressive because:',
          options: [
            'It charges the rich higher rates',
            'It takes a larger share of a poor household\'s income',
            'It applies only to luxury goods',
            'It is levied on income directly',
          ],
          answer: 1,
          explain: 'The rate on every rupee spent is the same, but the poor spend nearly all they earn, so the tax claims a bigger share of their income. Higher rates on the rich would describe a progressive tax; luxury-only coverage would change the base; and a tax on income is the direct family, not this one.',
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
              q: 'Classify each tax as direct or indirect, naming its base and its burden logic: (a) income tax on a salary; (b) GST on a cinema ticket; (c) customs duty on an imported laptop; (d) corporate tax on a bank\'s profit.',
              solution: [
                'Income tax sits on a salary — income — and is meant to be borne by the earner, so it is direct.',
                'GST sits on the ticket transaction and is collected by the theatre from the moviegoer, so it is indirect.',
                'Customs sits on the import transaction at the border, so it is indirect.',
                'Corporate tax sits on the bank\'s profit — income — so it is direct.',
              ],
              answer: '(a) direct; (b) indirect; (c) indirect; (d) direct.',
            },
            {
              q: 'A ₹12 per-unit tax is levied on sellers in a market where the price was ₹92; after the tax, buyers pay ₹98. Find what sellers keep and split the burden. In a second market with the same tax, the buyer price does not move from its old value of ₹70 — who bears the tax there, and what do sellers keep?',
              solution: [
                'Split with the wedge identity: sellers keep $P_s = P_b - t = 98 - 12 = 86$.',
                'Take each side\'s burden from the old price of ₹92: buyers pay $98 - 92 = 6$ more, sellers keep $92 - 86 = 6$ less.',
                'So the ₹12 tax splits evenly, ₹6 and ₹6, in the first market.',
                'In the second market, a buyer price stuck at ₹70 means buyers bear nothing: sellers keep $70 - 12 = 58$ and carry the full ₹12.',
              ],
              answer: 'First market: sellers keep ₹86, split ₹6 and ₹6. Second market: sellers keep ₹58 and bear all of the ₹12.',
            },
            {
              q: 'Household C earns ₹15,000 a month and spends ₹9,000 on taxed goods; household D earns ₹75,000 and spends ₹15,000 on taxed goods. With an assumed average tax rate of 10%, find the tax each household pays and its share of income. Is the tax regressive here?',
              solution: [
                'Take household C first: the tax is 10% of ₹9,000, which is ₹900.',
                'As a share of income, ₹900 out of ₹15,000 is 6%.',
                'Now household D: the tax is 10% of ₹15,000, which is ₹1,500.',
                'As a share of income, ₹1,500 out of ₹75,000 is 2%.',
                'So the rupee amount rises with income while the income share falls — regressive.',
              ],
              answer: 'C pays ₹900 (6% of income); D pays ₹1,500 (2%); the tax is regressive.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Demand is $P = 90 - 3Q$ and supply is $P = 30 + Q$. A tax of ₹8 per unit is levied on sellers. Find the free equilibrium, the new buyer and seller prices, and the split of the burden; then check which side is less elastic at the equilibrium.',
              solution: [
                'Find the free equilibrium: $90 - 3Q = 30 + Q$ gives $60 = 4Q$, so $Q^{*} = 15$ and $P^{*} = 90 - 3(15) = 45$.',
                'Shift supply up by the tax: $P = 38 + Q$.',
                'Set $90 - 3Q = 38 + Q$: $52 = 4Q$, so $Q_t = 13$.',
                'Buyers pay $P_b = 90 - 3(13) = 51$; sellers keep $P_s = 51 - 8 = 43$.',
                'Split the burden: buyers pay $51 - 45 = 6$ more; sellers keep $45 - 43 = 2$ less.',
                'Check elasticities at $(15, 45)$: demand responds $\\frac{1}{3} \\times \\frac{45}{15} = 1$ in magnitude; supply responds $1 \\times \\frac{45}{15} = 3$.',
                'Hence demand is the less elastic side, and buyers indeed bear ₹6 of the ₹8.',
              ],
              answer: 'Buyers pay ₹51, sellers keep ₹43, quantity falls from 15 to 13; buyers bear ₹6 and sellers ₹2, because demand is the less elastic side (magnitude 1 against 3).',
              figures: [
                {
                  caption: 'The ₹8 tax on demand P = 90 − 3Q and supply P = 30 + Q: buyers pay 51, sellers keep 43, and the wedge splits ₹6 to buyers against ₹2 to sellers because demand is the less elastic side.',
                  svg: '<svg viewBox="0 0 420 310" width="100%" role="img" aria-label="Wedge diagram for an eight-rupee tax on demand P equals 90 minus 3Q and supply P equals 30 plus Q"><rect x="0" y="0" width="420" height="310" fill="#ffffff"/><line x1="50" y1="30" x2="50" y2="270" stroke="#1e293b" stroke-width="1.4"/><line x1="50" y1="270" x2="410" y2="270" stroke="#1e293b" stroke-width="1.4"/><polygon points="50,24 45,35 55,35" fill="#1e293b"/><polygon points="416,270 405,266 405,274" fill="#1e293b"/><line x1="140" y1="30" x2="348" y2="206.8" stroke="#2563eb" stroke-width="2.4"/><line x1="60" y1="166" x2="348" y2="84.4" stroke="#334155" stroke-width="2.4"/><line x1="60" y1="138.8" x2="348" y2="57.2" stroke="#d97706" stroke-width="2.2" stroke-dasharray="6 4"/><line x1="50" y1="94.6" x2="216" y2="94.6" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="50" y1="115" x2="240" y2="115" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="50" y1="121.8" x2="216" y2="121.8" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="216" y1="121.8" x2="216" y2="270" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="240" cy="115" r="4.5" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><circle cx="216" cy="94.6" r="4.5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.2"/><circle cx="216" cy="121.8" r="4.5" fill="#334155" stroke="#1e293b" stroke-width="1.2"/><line x1="216" y1="99" x2="216" y2="117" stroke="#d97706" stroke-width="2.2"/><polygon points="216,95 212.5,103 219.5,103" fill="#d97706"/><polygon points="216,121 212.5,113 219.5,113" fill="#d97706"/><text x="44" y="97" text-anchor="end" font-size="10.5" fill="#1e293b">51</text><text x="44" y="118" text-anchor="end" font-size="10.5" fill="#1e293b">45</text><text x="44" y="128" text-anchor="end" font-size="10.5" fill="#1e293b">43</text><text x="100" y="88" font-size="10.5" fill="#334155">buyers pay 51</text><text x="100" y="111" font-size="10.5" fill="#334155">was 45</text><text x="100" y="133" font-size="10.5" fill="#334155">sellers 43</text><text x="216" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">₹8 tax</text><text x="216" y="284" text-anchor="middle" font-size="10.5" fill="#1e293b">13</text><text x="240" y="284" text-anchor="middle" font-size="10.5" fill="#1e293b">15</text><text x="156" y="30" font-size="11" font-weight="700" fill="#2563eb">D</text><text x="70" y="178" font-size="11" font-weight="700" fill="#334155">S</text><text x="78" y="120" font-size="10.5" font-weight="700" fill="#d97706">S+8</text><text x="14" y="150" text-anchor="middle" font-size="10.5" fill="#1e293b" transform="rotate(-90 14 150)">Price (₹)</text><text x="230" y="300" text-anchor="middle" font-size="10.5" fill="#1e293b">Quantity (units)</text></svg>',
                },
              ],
            },
            {
              q: 'A two-stage chain runs a 10% tax with no input credit. Stage one sells inputs worth ₹250; stage two sells the finished good for ₹600. Find the total tax, the effective rate on the final price, and what the chain collects once an input credit is allowed.',
              solution: [
                'Stage one collects 10% of ₹250, which is ₹25.',
                'Stage two collects 10% of ₹600, which is ₹60.',
                'With no credit, the chain has collected ₹25 + ₹60 = ₹85 on a final pre-tax price of ₹600 — an effective rate of about 14.2% against a statutory 10%.',
                'With a credit, stage two charges ₹60 but deducts the ₹25 already paid, remitting ₹35 net.',
                'Hence the credited chain collects ₹25 + ₹35 = ₹60 — exactly 10% of the final price.',
              ],
              answer: 'Without the credit, ₹85 and an effective 14.2%; with the credit, ₹60 and a clean 10%.',
            },
            {
              q: 'Take the lesson\'s market — demand $P = 100 - 2Q$, supply $P = 20 + 2Q$ — but levy the ₹10 per-unit tax on buyers instead of sellers. Show that the quantity and both prices come out exactly the same.',
              solution: [
                'Write demand from the seller\'s side: each buyer rupee is worth ₹10 less to a seller, so the curve shifts down to $P = 100 - 2Q - 10 = 90 - 2Q$.',
                'Set $90 - 2Q = 20 + 2Q$: $70 = 4Q$, so $Q_t = 17.5$ — the same quantity as under the seller tax.',
                'Sellers receive $P_s = 20 + 2(17.5) = 55$.',
                'Buyers pay the tax on top: $P_b = 55 + 10 = 65$.',
                'Hence buyers pay ₹65, sellers keep ₹55 and quantity is 17.5 — identical to the seller-tax case, which is the incidence rule at work.',
              ],
              answer: 'Identical outcome: buyers pay ₹65, sellers keep ₹55, quantity 17.5 — choosing the payer cannot move the burden.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-the-fairness-register',
  number: '9.4',
  title: 'The Fairness Register',
  concepts: [
    'Benefits principle',
    'Ability-to-pay principle',
    'Lorenz curve',
    'Gini coefficient',
    'Transfer payment',
    'In-kind provision',
    'Equity–efficiency trade-off',
  ],
  objectives: [
    'State the benefits and ability-to-pay principles with one example of each',
    'Build a Lorenz table and plot the curve for a five-household economy',
    'Compute a Gini coefficient by the trapezoid method, showing every step',
    'Name the three tools of redistribution with an Indian register of each',
    'Separate the positive arithmetic of redistribution from the normative question of fairness',
  ],
  prerequisites: ['fecon-direct-and-indirect', 'fecon-positive-versus-normative'],
  blocks: [
    { kind: 'para', text: 'Lessons 9.1 and 9.2 built the government\'s ledger: receipts, spending, and the deficit family waiting when the two refuse to match. Lesson 9.3 met the direct and the indirect tax. One question was postponed throughout, and this lesson faces it: **should** the state move income from some citizens to others at all — and how much?' },
    { kind: 'para', text: 'Notice what kind of question that is. A budget that taxes one set of households to fund a transfer to another records the move perfectly: who pays, who gains, what it costs. Whether the move **should** happen is a value judgement — exactly the split lesson 1.4 drew between positive and normative statements.' },
    { kind: 'para', text: 'The plan has four moves: the two principles that answer "who should pay?"; the Lorenz curve and the Gini, worked honestly on a five-household economy; the three tools of redistribution with their Indian registers; and the trade-off — generosity can dull incentives at the margin.' },

    { kind: 'heading', text: 'Two Principles of Fair Taxation' },
    { kind: 'para', text: 'Suppose the cabinet must fund a district road programme. Everyone agrees the roads should exist; the argument is over the bills. Two principles organise it, each a claim about fairness — neither a theorem about efficiency.' },
    { kind: 'para', text: 'The first principle watches the benefit side: if the tax buys the road, let the payment track the use of it. The second watches the payer: if the burden must fall, let it fall where the shoulders are broadest. On any single tax the two can point in opposite directions.' },
    { kind: 'callout', tone: 'definition', title: 'Benefits principle', text: 'A tax is said to follow the **benefits principle** if each payer\'s burden is matched to the benefit that payer draws from what the tax funds. Thus, $\\frac{T_i}{B_i}$ is the same for every payer $i$: the bill rises and falls with the benefit received.' },
    { kind: 'para', text: 'For example, each of these charges ties the bill to the use of what it funds:' },
    { kind: 'list', marker: 'roman', items: [
      'A fuel excise that funds highways: drive more, burn more fuel, pay more tax.',
      'A toll on a bridge: only the vehicles that cross it pay for its upkeep.',
      'A charge per kilolitre of city water: heavy users receive the larger bills.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'Ability-to-pay principle', text: 'A tax is said to follow the **ability-to-pay principle** if each payer\'s burden is matched to the payer\'s capacity to bear it, whatever the benefit received. Thus, $T_i$ rises with income $y_i$: the better-off carry the heavier load.' },
    { kind: 'para', text: 'For example, the classic registers of this principle are:' },
    { kind: 'list', marker: 'roman', items: [
      'A progressive income tax: slab rates rise with income, so the last rupee earns a higher rate than the first.',
      'A high-income surcharge for the public health service: everyone benefits, but the bill follows capacity, not use.',
    ] },
    { kind: 'example', title: 'A fuel excise at work: who pays?', steps: [
      'A state funds road repairs with a fuel excise of ₹2 per litre, collected at the pump.',
      'A milk vendor whose round burns 500 litres a year pays $500 \\times 2 = 1000$ rupees.',
      'A shopkeeper who rarely drives, say 50 litres, pays $50 \\times 2 = 100$ rupees.',
      'Each bill tracks road use, the benefit the repairs deliver — the benefits principle.',
      'An ability-to-pay designer would set the bills by incomes, not by litres.',
    ], answer: 'The excise charges road use — 1,000 rupees from the heavy user, 100 from the light one — so benefits, not capacity, set the bills.' },
    { kind: 'para', text: 'Each principle fails somewhere. Benefits cannot price a pure public good such as national defence, and a fuel excise bites regressively (lesson 9.3). Ability-to-pay needs capacity measured, invites avoidance, and severs the link between paying and getting.' },
    { kind: 'para', text: 'Real systems mix the registers, and the figure below maps the pair: fuel excise and tolls close to benefits; the income-tax schedule on ability to pay. The mix itself is a fairness statement.' },
    { kind: 'figure', caption: 'The two fairness principles: benefits ties the bill to the benefit received (fuel excise on road use); ability-to-pay ties the bill to capacity (progressive slabs on income). Real systems mix both, and the mix is a value choice.', svg: '<svg viewBox="0 0 760 440" role="img" aria-label="Map of the two fairness principles with a definition and example of each" width="100%"><defs><marker id="fairArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs><rect x="170" y="18" width="420" height="64" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="380" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e293b">THE FAIRNESS QUESTION</text><text x="380" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">Who should pay for what the state provides?</text><path d="M 320 84 C 290 112, 236 112, 208 142" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#fairArrow)"/><path d="M 440 84 C 470 112, 524 112, 552 142" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#fairArrow)"/><rect x="30" y="150" width="340" height="178" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><text x="200" y="176" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#334155">BENEFITS PRINCIPLE</text><line x1="60" y1="186" x2="340" y2="186" stroke="#94a3b8" stroke-width="1.4"/><text x="200" y="208" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">Pay in proportion to the benefit</text><text x="200" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">received from what the tax funds.</text><text x="58" y="248" font-family="Georgia, serif" font-size="10.5" font-weight="bold" fill="#64748b">EXAMPLE</text><text x="58" y="266" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">A fuel excise funds highways: drive more,</text><text x="58" y="282" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">burn more fuel, pay more tax.</text><text x="58" y="306" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">A bridge toll: only those who cross pay.</text><rect x="390" y="150" width="340" height="178" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><text x="560" y="176" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#334155">ABILITY-TO-PAY PRINCIPLE</text><line x1="420" y1="186" x2="680" y2="186" stroke="#94a3b8" stroke-width="1.4"/><text x="560" y="208" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">Pay according to the capacity to bear</text><text x="560" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">the burden, whatever the benefit received.</text><text x="418" y="248" font-family="Georgia, serif" font-size="10.5" font-weight="bold" fill="#64748b">EXAMPLE</text><text x="418" y="266" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Progressive income tax: the slab rate on</text><text x="418" y="282" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">the last rupee rises as income rises.</text><text x="418" y="306" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Higher incomes carry the heavier load.</text><rect x="30" y="352" width="700" height="62" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="380" y="376" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">Real tax systems mix both registers: the fuel excise follows benefits,</text><text x="380" y="394" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">the income-tax schedule follows ability to pay; the mix is a value choice.</text></svg>' },
    { kind: 'callout', tone: 'warn', title: 'Both Are Value Choices', text: 'Calling a progressive tax "fair" is not a computation; it endorses the ability-to-pay principle. Calling a toll "fair" endorses the benefits principle. Neither endorsement follows from a diagram — the honest analyst names the principle and argues for it.' },

    { kind: 'heading', text: 'The Measurement Register: The Lorenz Curve and the Gini' },
    { kind: 'para', text: 'Arguments about redistribution need a measurement to argue about: how unequal is this economy before the state touches it? The kit has two instruments. The **Lorenz curve** draws the distribution as a picture; the **Gini coefficient** compresses it into one number. Neither says whether it is fair — they say what it is.' },
    { kind: 'para', text: 'A caution from lesson 1.4: everything here is positive. Cumulating shares and computing coefficients can be checked by any two readers. The moment someone says "this number is too high", the register has changed — from measurement to values.' },
    { kind: 'callout', tone: 'definition', title: 'Lorenz curve', text: 'The **Lorenz curve** is said to be the plot of cumulative income share against cumulative population share, households ranked from poorest to richest. Thus, at population share $p$, the height $L(p)$ is the income share held by the poorest $100p\%$ of households.' },
    { kind: 'para', text: 'Take a model economy of five households with incomes 10, 20, 30, 40 and 100 — the unit never enters. Total income is $10 + 20 + 30 + 40 + 100 = 200$. The table ranks households poorest first and cumulates.' },
    { kind: 'table', caption: 'The Lorenz table: incomes sorted poorest first, then cumulated.', head: ['Household (poorest first)', 'Income', 'Cumulative income', 'Cumulative income share (%)', 'Cumulative population share (%)'], rows: [
      ['1 (poorest)', '10', '10', '5', '20'],
      ['2', '20', '30', '15', '40'],
      ['3', '30', '60', '30', '60'],
      ['4', '40', '100', '50', '80'],
      ['5 (richest)', '100', '200', '100', '100'],
    ] },
    { kind: 'para', text: 'Each row is one point of the curve. The poorest household — the poorest 20% — holds $\\frac{10}{200} = 5\%$ of income. The poorest two, 40% of the population, hold $\\frac{30}{200} = 15\%$; the poorest three, 30%; the poorest four, 50%. The last row reaches 100%: five households are the whole economy.' },
    { kind: 'example', title: 'Plot the Lorenz points of the five-household economy', steps: [
      'Total the incomes: $10 + 20 + 30 + 40 + 100 = 200$.',
      'Sort ascending — already in order, poorest first.',
      'Cumulate income down the column: $10,\ 30,\ 60,\ 100,\ 200$.',
      'Divide by 200 for the cumulative income shares: $\\frac{10}{200} = 5\%$, $\\frac{30}{200} = 15\%$, $\\frac{60}{200} = 30\%$, $\\frac{100}{200} = 50\%$, $\\frac{200}{200} = 100\%$.',
      'Population shares follow, one household in five at a time: 20%, 40%, 60%, 80%, 100%.',
      'Hence the points are (20, 5), (40, 15), (60, 30), (80, 50) and (100, 100), joined from the origin (0, 0).',
    ], answer: 'The Lorenz points are (20, 5), (40, 15), (60, 30), (80, 50) and (100, 100) percent, starting from the origin.' },
    { kind: 'para', text: 'The figure below joins the points. The dashed diagonal is the **line of equality** — what a perfectly equal economy traces, every 20% of households holding 20% of income. Our curve bows toward the lower right: the poorest 60% hold only 30% of income, and the bow deepens as the distribution worsens.' },
    { kind: 'figure', caption: 'The Lorenz curve of the five-household economy, bowing away from the dashed line of equality: the poorest 60% hold only 30% of income. Area A between the lines is 0.20, B under the curve is 0.30, their sum is the half-square 0.5, and the Gini is 0.20 over 0.5, which is 0.40.', svg: '<svg viewBox="0 0 620 540" role="img" aria-label="Lorenz curve of the five-household economy with the line of equality and the shaded Gini areas A and B" width="100%"><g stroke="#94a3b8" stroke-width="1.2"><line x1="178" y1="60" x2="178" y2="500"/><line x1="266" y1="60" x2="266" y2="500"/><line x1="354" y1="60" x2="354" y2="500"/><line x1="442" y1="60" x2="442" y2="500"/><line x1="530" y1="60" x2="530" y2="500"/><line x1="90" y1="412" x2="530" y2="412"/><line x1="90" y1="324" x2="530" y2="324"/><line x1="90" y1="236" x2="530" y2="236"/><line x1="90" y1="148" x2="530" y2="148"/><line x1="90" y1="60" x2="530" y2="60"/></g><polygon points="90,500 178,478 266,434 354,368 442,280 530,60 530,500" fill="#e2e8f0" fill-opacity="0.9"/><polygon points="90,500 530,60 442,280 354,368 266,434 178,478" fill="#e2e8f0" fill-opacity="0.85"/><line x1="90" y1="500" x2="530" y2="500" stroke="#1e293b" stroke-width="1.6"/><line x1="90" y1="500" x2="90" y2="60" stroke="#1e293b" stroke-width="1.6"/><line x1="90" y1="500" x2="530" y2="60" stroke="#334155" stroke-width="1.6" stroke-dasharray="7 5"/><polyline points="90,500 178,478 266,434 354,368 442,280 530,60" fill="none" stroke="#2563eb" stroke-width="2.4"/><g fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"><circle cx="90" cy="500" r="3.5"/><circle cx="178" cy="478" r="3.5"/><circle cx="266" cy="434" r="3.5"/><circle cx="354" cy="368" r="3.5"/><circle cx="442" cy="280" r="3.5"/><circle cx="530" cy="60" r="3.5"/></g><text x="90" y="42" font-family="Georgia, serif" font-size="10.5" fill="#64748b">Each step = one household = 20% of population</text><text x="400" y="100" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e293b">G = 0.40</text><text x="398" y="258" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#7c3aed">A = 0.20</text><text x="476" y="342" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e293b">B = 0.30</text><text x="188" y="494" font-family="Georgia, serif" font-size="11" fill="#1e293b">(20, 5)</text><text x="274" y="450" font-family="Georgia, serif" font-size="11" fill="#1e293b">(40, 15)</text><text x="362" y="384" font-family="Georgia, serif" font-size="11" fill="#1e293b">(60, 30)</text><text x="450" y="296" font-family="Georgia, serif" font-size="11" fill="#1e293b">(80, 50)</text><text x="524" y="46" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#1e293b">(100, 100)</text><g font-family="Georgia, serif" font-size="11" fill="#1e293b" text-anchor="middle"><text x="90" y="516">0</text><text x="178" y="516">20</text><text x="266" y="516">40</text><text x="354" y="516">60</text><text x="442" y="516">80</text><text x="530" y="516">100</text></g><g font-family="Georgia, serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="80" y="504">0</text><text x="80" y="416">20</text><text x="80" y="328">40</text><text x="80" y="240">60</text><text x="80" y="152">80</text><text x="80" y="64">100</text></g><text x="310" y="534" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">Cumulative population share (poorest first), %</text><text x="26" y="280" transform="rotate(-90 26 280)" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1e293b">Cumulative income share, %</text></svg>' },
    { kind: 'callout', tone: 'definition', title: 'Gini coefficient', text: 'The **Gini coefficient** is said to be the ratio of the area between the line of equality and the Lorenz curve to the entire area under the line of equality. Thus, $G = \\frac{A}{A+B}$, where $A$ is the bow, $B$ the area under the curve, and $A + B = \\frac{1}{2}$.' },
    { kind: 'equation', latex: 'G = \\frac{A}{A + B} = 1 - 2B', note: 'where $A$ is the bow between the line of equality and the curve, $B$ the area under the curve, and $A + B = \\frac{1}{2}$.' },
    { kind: 'para', text: 'The identity makes hand computation possible: only $B$ needs measuring. The five households are equal population steps, so the curve is straight between points and $B$ is a stack of five trapezoids of width 0.2. The first derivation earns the identity; the second spends it.' },
    { kind: 'derivation', title: 'Why the Gini Needs Only One Area', statement: 'Show that the area ratio collapses to one area: $G = 1 - 2B$.', steps: [
      { label: 'Cut the square', formula: 'A + B = \\frac{1}{2}', explanation: 'The unit square is cut by the diagonal into halves; the lower half is covered by A plus B.' },
      { label: 'Isolate the bow', formula: 'A = \\frac{1}{2} - B', explanation: 'The bow is whatever the curve leaves behind.' },
      { label: 'Form the ratio', formula: 'G = \\frac{A}{A + B} = \\frac{\\frac{1}{2} - B}{\\frac{1}{2}}', explanation: 'Divide numerator and denominator by one half.' },
      { label: 'Simplify', formula: 'G = 1 - 2B', explanation: 'The Gini now needs only the trapezoid area B.' },
    ], result: 'Thus, $G = \\frac{A}{A+B} = 1 - 2B$: measure only B and the coefficient follows.' },
    { kind: 'equation', latex: 'B_k = w_k \\times \\frac{h_k + h_{k+1}}{2}', note: 'the trapezoid for one population step: width $w_k$, with curve heights $h_k$ and $h_{k+1}$ at the ends.' },
    { kind: 'derivation', title: 'The Gini of the Five-Household Economy', statement: 'Compute the Gini of the five-household economy by summing trapezoids.', steps: [
      { label: 'List the Lorenz points', formula: '(0,\ 0),\ (0.2,\ 0.05),\ (0.4,\ 0.15),\ (0.6,\ 0.30),\ (0.8,\ 0.50),\ (1,\ 1)', explanation: 'Each household is 0.2 of the population; cumulative income shares are 5, 15, 30, 50, 100 percent.' },
      { label: 'Fix the widths', formula: 'w = 0.2 \\text{ for every slice}', explanation: 'Equal population steps make every trapezoid 0.2 wide.' },
      { label: 'Slice 1', formula: 'B_1 = 0.2 \\times \\frac{0 + 0.05}{2} = 0.2 \\times 0.025 = 0.005', explanation: 'Mean height 0.025.' },
      { label: 'Slice 2', formula: 'B_2 = 0.2 \\times \\frac{0.05 + 0.15}{2} = 0.2 \\times 0.10 = 0.020', explanation: 'Heights 0.05 and 0.15.' },
      { label: 'Slice 3', formula: 'B_3 = 0.2 \\times \\frac{0.15 + 0.30}{2} = 0.2 \\times 0.225 = 0.045', explanation: 'Heights 0.15 and 0.30.' },
      { label: 'Slice 4', formula: 'B_4 = 0.2 \\times \\frac{0.30 + 0.50}{2} = 0.2 \\times 0.40 = 0.080', explanation: 'Heights 0.30 and 0.50.' },
      { label: 'Slice 5', formula: 'B_5 = 0.2 \\times \\frac{0.50 + 1.00}{2} = 0.2 \\times 0.75 = 0.150', explanation: 'The last slice climbs from 0.50 to 1.00.' },
      { label: 'Add the slices', formula: 'B = 0.005 + 0.020 + 0.045 + 0.080 + 0.150 = 0.300', explanation: 'The area under the whole curve.' },
      { label: 'Apply the identity', formula: 'G = 1 - 2B = 1 - 2 \\times 0.300 = 1 - 0.600 = 0.400', explanation: 'One area in, one coefficient out.' },
    ], result: 'The five-household economy has $G = 0.40$, since $A = 0.2$ and $G = \\frac{0.2}{0.5}$.' },
    { kind: 'formula', name: 'Gini coefficient (area form)', latex: 'G = \\frac{A}{A+B} = 1 - 2B', note: 'Compute the area B under the Lorenz curve by trapezoids; A + B always equals one half.' },
    { kind: 'formula', name: 'Trapezoid slice of area B', latex: 'B_k = w_k \\times \\frac{h_k + h_{k+1}}{2}', note: 'One household step: width times the mean of the end heights.' },
    { kind: 'formula', name: 'Bounds of the Gini', latex: '0 \\le G \\le \\frac{n-1}{n}', note: 'For n households; the upper bound tends to 1 only as n grows.' },
    { kind: 'derivation', title: 'The Maximum Gini for n Households', statement: 'Show that when one household holds everything, the Gini is $\\frac{n-1}{n}$.', steps: [
      { label: 'Draw the extreme curve', formula: 'B = \\frac{1}{n} \\times \\frac{0 + 1}{2} = \\frac{1}{2n}', explanation: 'The curve hugs the bottom, then climbs in the last step from height 0 to 1: only that trapezoid has area.' },
      { label: 'Apply the identity', formula: 'G = 1 - 2B = 1 - \\frac{2}{2n} = 1 - \\frac{1}{n}', explanation: 'Substitute the extreme area into the previous identity.' },
    ], result: 'Thus, $G = \\frac{n-1}{n}$: five households give $G = \\frac{4}{5} = 0.8$, climbing toward 1 only as the population grows.' },
    { kind: 'callout', tone: 'theorem', title: 'The Bounds of the Gini', text: 'For $n$ households, $0 \\le G \\le \\frac{n-1}{n}$. Perfect equality gives $G = 0$; one household holding everything gives $\\frac{n-1}{n}$. A Gini of exactly 1 belongs to the limit, not to the classroom.' },
    { kind: 'para', text: 'What counts as high? Countries land between the extremes, and the revealing comparison is before-and-after. Suppose a country\'s market-income Gini is 0.50 before taxes and transfers and 0.35 after: the fall of 0.15 is the fingerprint of its redistribution. The next section names the instruments.' },
    { kind: 'callout', tone: 'insight', title: 'One Number, Many Economies', text: 'The Gini is a summary, not a portrait. An economy with incomes 10, 10, 10, 10 and 60 has the same coefficient, 0.40, as our 10, 20, 30, 40, 100 — exercise set 1 draws both curves. When someone quotes a Gini, ask what the compression threw away.' },
    { kind: 'callout', tone: 'warn', title: 'Three Reading Errors', text: 'Sort before you cumulate: an unsorted income column produces a meaningless zigzag. Keep the axes straight — population share along the bottom, income share up the side. Do not ask the Gini who is poor: it measures spread, silent on cause and fairness.' },
    { kind: 'callout', tone: 'historical', title: 'The Curve and Its Number', text: 'The curve was published in 1905 by the American statistician Max Otto Lorenz, in a paper on measuring the concentration of wealth; the coefficient came in 1912 from the Italian Corrado Gini. Their instruments became the standard kit for compressing inequality into one number.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style: Show the Trapezoids', text: 'An exam-style task hands you a small income table and asks for the Lorenz points, the curve and the Gini. Set out the trapezoid lines as in the derivation — method marks come line by line — and state the Gini as a pure number between 0 and 1.' },

    { kind: 'heading', text: 'The Tools of Redistribution' },
    { kind: 'para', text: 'Measurement in hand, the instruments. A state that moves income — every modern state does; the argument is only how much — reaches for three tools: one works through the tax schedule, one moves money, one moves goods. Lesson 9.3 owns the tax mechanics.' },
    { kind: 'para', text: 'Why three forms? The form decides what the household receives: a lighter tax bill, a bank credit, or a bag of grain. Each has an Indian register, collected below.' },
    { kind: 'list', items: [
      '**Progressive taxation.** Rising slabs mean higher incomes pay a larger share of income, not merely a larger amount.',
      '**Transfers.** The spending side moves money directly: pensions, scholarships and Direct Benefit Transfers land as cash.',
      '**In-kind provision.** The state delivers the good itself — foodgrain through the public distribution system, a meal in schools — rather than the money to buy it.',
    ] },
    { kind: 'para', text: 'The public distribution system sells subsidised rice and wheat through fair-price shops to ration-card households — the country\'s largest in-kind register. The benefit is grain at a controlled price, not a rupee figure. Defenders point to reach and food security; critics point to storage losses, leakage and the cost of running the queue. This lesson flags the debate; it does not settle it.' },
    { kind: 'para', text: 'The government-school midday meal is the second register. A cooked meal does three jobs at once: it feeds the child directly, it draws attendance, and it is harder to divert than an equal sum of cash — one instrument, several goals.' },
    { kind: 'table', caption: 'The three tools of redistribution and their Indian registers.', head: ['Tool', 'How it moves income', 'Indian register', 'Form of the move'], rows: [
      ['Progressive taxation', 'Higher incomes pay a larger share, not just a larger amount', 'Income-tax slabs rising with income', 'Money, tax side'],
      ['Transfers', 'The budget pays households directly', 'Direct Benefit Transfers and pensions', 'Money, spending side'],
      ['In-kind provision', 'The state delivers the good itself', 'Public distribution system: subsidised rice and wheat', 'Goods at a controlled price'],
      ['In-kind provision', 'The state delivers the service itself', 'Midday meals in government schools', 'A cooked meal, not cash'],
    ] },
    { kind: 'para', text: 'Cash versus kind is a genuine design argument. Cash respects the household\'s judgement and is cheap to move; in-kind ties the benefit to a chosen good and reaches the intended person — the child eats the meal — even when budgets are stretched. Which should dominate is a value question.' },

    { kind: 'heading', text: 'The Trade-Off: Generosity Against Incentives' },
    { kind: 'para', text: 'If redistribution were free of side-effects, the argument would be only about fairness. It is not free, and the cost has a precise address: **at the margin**, redistribution can dull the incentive to earn the next rupee — on the tax side and the transfer side alike.' },
    { kind: 'para', text: 'On the tax side the bite lands on the last rupee, not the average — lesson 9.3\'s distinction. The example isolates that margin.' },
    { kind: 'example', title: 'The margin after a slab rises', steps: [
      'A decorator earns ₹30,000 a month and is offered a weekend contract worth ₹5,000.',
      'The rate on her top slab is 30%, so the extra tax is $5000 \\times 0.30 = 1500$ rupees and she keeps $5000 - 1500 = 3500$.',
      'Now suppose the rate on that slab rises to 50%: she keeps $5000 \\times 0.50 = 2500$ of the same ₹5,000.',
      'Her tax on the first ₹30,000 is untouched — the rise bites only at the margin.',
      'Hence the weekend work pays ₹1,000 less, and she may decline it: generosity and the reward of the margin pull in opposite directions.',
    ], answer: 'She keeps 3,500 rupees of the extra ₹5,000 at a 30% slab rate, only 2,500 at 50%; the margin, not the average, moves the decision.' },
    { kind: 'para', text: 'On the transfer side the dulling comes from **withdrawal**. If a benefit shrinks as earned income rises, the household keeps only part of each extra rupee. Take a transfer of ₹40 withdrawn at 50 paise per rupee: between ₹60 and ₹80 of earnings, total income rises ₹10 while earnings rise ₹20 — half of each extra rupee (exercise set 2). No tax was filed, yet the margin behaves as though one had.' },
    { kind: 'para', text: 'This is the **equity–efficiency trade-off**. A gentler withdrawal preserves the incentive but costs more; a steeper one saves money but taxes the margin harder. Designers tune this dial; they cannot wish it away. The serious argument is not "redistribute or not" — every budget already does — but where to set it, with both ledger columns in view.' },
    { kind: 'para', text: 'And that is where this lesson lands, as lesson 1.4 promised. The positive arithmetic — who pays, who gains, what it costs, what it does to the Gini — can be computed and agreed. The normative question — how much inequality is too much — no computation can settle. The honest analyst keeps the jobs separate: numbers for what is, argument for what ought to be.' },

    { kind: 'terms', items: [
      { term: 'Benefits principle', def: 'A tax is fair when each payer\'s bill matches the benefit the payer draws from what the tax funds.' },
      { term: 'Ability-to-pay principle', def: 'A tax is fair when the burden follows each payer\'s capacity to bear it; progressive income tax is the register.' },
      { term: 'Lorenz curve', def: 'The plot of cumulative income share against cumulative population share, poorest first.' },
      { term: 'Line of equality', def: 'The diagonal on a Lorenz diagram: every population share holds the same income share.' },
      { term: 'Gini coefficient', def: 'The area between the line of equality and the Lorenz curve, divided by the half-square under the diagonal.' },
      { term: 'Cumulative income share', def: 'The income share held by the poorest $p$ per cent: sort ascending, add down.' },
      { term: 'Transfer payment', def: 'A budget payment for which nothing is supplied in return: pensions, Direct Benefit Transfers.' },
      { term: 'In-kind transfer', def: 'Redistribution as a good or service, not money; the ration and the school meal are registers.' },
      { term: 'Public distribution system', def: 'India\'s largest in-kind register: subsidised rice and wheat via fair-price shops to ration-card households.' },
      { term: 'Midday meal', def: 'The cooked meal in government schools: feeds the child and draws attendance at once.' },
      { term: 'Equity–efficiency trade-off', def: 'The tension in which generous redistribution dulls the incentive to earn at the margin.' },
      { term: 'Withdrawal rate', def: 'The pace at which a transfer falls per rupee earned; at 50 paise, half of each extra rupee is kept.' },
    ] },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'A state repairs district roads with a fuel excise, so heavier road users pay more. Which principle is at work?', options: ['Ability-to-pay', 'Benefits principle', 'Progressivity', 'Redistribution'], answer: 1, explain: 'The excise ties each bill to road use — the benefits principle. Ability-to-pay would set bills by income; progressivity is a property of rate schedules; a user charge is not redistribution.' },
      { q: 'In the five-household economy of incomes 10, 20, 30, 40 and 100, the poorest 40% hold what share of total income?', options: ['5%', '15%', '30%', '40%'], answer: 1, explain: 'The two poorest earn 10 + 20 = 30 of 200, and 30 over 200 is 15%. 5% is the poorest alone; 30% the poorest three; 40% a population share.' },
      { q: 'An economy\'s Lorenz curve coincides exactly with the line of equality. Its Gini is:', options: ['Exactly 0', 'Exactly 0.5', 'Exactly 1', 'Undefined without the income list'], answer: 0, explain: 'On the diagonal the area under the curve is the half-square, so G = 1 − 2 × 0.5 = 0. A Gini of 1 needs one household holding everything.' },
      { q: 'Which of the following is an in-kind transfer?', options: ['A cash pension credited to a bank account', 'A subsidised ration of rice from the fair-price shop', 'An income-tax rebate', 'A fuel excise'], answer: 1, explain: 'The ration is a good at a controlled price — in-kind. The pension and the rebate arrive as money; the excise is a tax, not a benefit.' },
      { q: 'Which statement is positive rather than normative?', options: ['The state should transfer more to the poorest households', 'A ₹30 transfer from the richest household cuts the Gini from 0.40 to 0.22', 'Fairness demands that the rich pay more', 'Midday meals are the best use of any school budget'], answer: 1, explain: 'The Gini claim is arithmetic that can be recomputed right or wrong. The others are value judgements no calculation can settle.' },
    ] },

    { kind: 'exercises', title: 'Practice: The Register in Your Hands', sets: [
      { level: 'L1', questions: [
        { q: 'An economy of five households has incomes 10, 10, 10, 10 and 60. Build the cumulative shares and compute the Gini. Compare with the lesson economy of 10, 20, 30, 40, 100.', solution: [
          'Sort ascending — already in order — and total: $10 + 10 + 10 + 10 + 60 = 100$.',
          'Cumulative income is 10, 20, 30, 40, 100, so the shares are 10%, 20%, 30%, 40%, 100%.',
          'Population shares run 20% to 100%, so every trapezoid has width 0.2.',
          'Slice: $B_1 = 0.2 \\times \\frac{0 + 0.10}{2} = 0.010$, $B_2 = 0.2 \\times \\frac{0.10 + 0.20}{2} = 0.030$, $B_3 = 0.2 \\times \\frac{0.20 + 0.30}{2} = 0.050$.',
          'Then $B_4 = 0.2 \\times \\frac{0.30 + 0.40}{2} = 0.070$ and $B_5 = 0.2 \\times \\frac{0.40 + 1.00}{2} = 0.140$.',
          'So, $B = 0.010 + 0.030 + 0.050 + 0.070 + 0.140 = 0.300$ and $G = 1 - 0.600 = 0.400$.',
          'Check: the lesson economy also gave $G = 0.40$, though the lists differ — the figure draws both curves.',
        ], answer: 'G = 0.40 for both economies: two different distributions, one coefficient.', figures: [
          { caption: 'Two economies, one Gini: the curve for 10, 10, 10, 10, 60 lies above the lesson curve for the poorest 60% and below it after, yet the area under each is B = 0.30 — both give G = 0.40.', svg: '<svg viewBox="0 0 320 322" role="img" aria-label="Two Lorenz curves with equal area under them" width="100%"><line x1="58" y1="16" x2="80" y2="16" stroke="#7c3aed" stroke-width="2.2"/><text x="86" y="20" font-family="Georgia, serif" font-size="10.5" fill="#1e293b">incomes 10, 10, 10, 10, 60 — Gini 0.40</text><line x1="58" y1="34" x2="80" y2="34" stroke="#2563eb" stroke-width="2.2"/><text x="86" y="38" font-family="Georgia, serif" font-size="10.5" fill="#1e293b">lesson 10, 20, 30, 40, 100 — Gini 0.40</text><line x1="55" y1="268" x2="275" y2="268" stroke="#1e293b" stroke-width="1.4"/><line x1="55" y1="268" x2="55" y2="48" stroke="#1e293b" stroke-width="1.4"/><line x1="55" y1="268" x2="275" y2="48" stroke="#334155" stroke-width="1.4" stroke-dasharray="6 4"/><polyline points="55,268 99,246 143,224 187,202 231,180 275,48" fill="none" stroke="#7c3aed" stroke-width="2"/><polyline points="55,268 99,257 143,235 187,202 231,158 275,48" fill="none" stroke="#2563eb" stroke-width="2"/><g font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="55" y="284">0</text><text x="99" y="284">20</text><text x="143" y="284">40</text><text x="187" y="284">60</text><text x="231" y="284">80</text><text x="275" y="284">100</text></g><g font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="end"><text x="47" y="272">0</text><text x="47" y="228">20</text><text x="47" y="184">40</text><text x="47" y="140">60</text><text x="47" y="96">80</text><text x="47" y="52">100</text></g><text x="165" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#1e293b">Cumulative population share, %</text><text x="15" y="158" transform="rotate(-90 15 158)" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#1e293b">Cumulative income share, %</text></svg>' },
        ] },
        { q: 'Five households each earn 40. Compute the Gini and describe the Lorenz curve.', solution: [
          'Total income is $5 \\times 40 = 200$, and each household holds $\\frac{40}{200} = 20\%$.',
          'So the cumulative income shares are 20%, 40%, 60%, 80%, 100% — exactly the population shares.',
          'Every Lorenz point sits on the diagonal: (20, 20), (40, 40), (60, 60), (80, 80), (100, 100).',
          'Slice by slice, with mean heights 0.1, 0.3, 0.5, 0.7, 0.9: $B_1 = 0.02$, $B_2 = 0.06$, $B_3 = 0.10$, $B_4 = 0.14$, $B_5 = 0.18$.',
          'Hence $B = 0.02 + 0.06 + 0.10 + 0.14 + 0.18 = 0.50$ and $G = 1 - 2 \\times 0.50 = 0$.',
        ], answer: 'G = 0; the Lorenz curve is the line of equality itself.' },
        { q: 'Now one household holds all 200 and the rest hold nothing. Compute the Gini and compare with the ceiling of 1.', solution: [
          'The points are (20, 0), (40, 0), (60, 0), (80, 0), (100, 100): the curve hugs the bottom, then climbs in the last step.',
          'Only the final trapezoid has height: $B = 0.2 \\times \\frac{0 + 1}{2} = 0.100$.',
          'So, $G = 1 - 2 \\times 0.100 = 0.800$.',
          'Hence with five households the ceiling is 0.8: the bound $\\frac{n-1}{n} = \\frac{4}{5}$, approached only as the population grows.',
        ], answer: 'G = 0.8; the coefficient can approach 1 only in a large population.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The state taxes the richest household of the lesson economy (income 100) by 30 and transfers 10 to each of the three poorest; the fourth is untouched. Administration is free. Compute the new Gini.', solution: [
          'New incomes: 20, 30, 40, 40 and $100 - 30 = 70$; the total is still $20 + 30 + 40 + 40 + 70 = 200$.',
          'Sorted: 20, 30, 40, 40, 70; cumulative: 20, 50, 90, 130, 200.',
          'Cumulative shares: $\\frac{20}{200} = 10\%$, $\\frac{50}{200} = 25\%$, $\\frac{90}{200} = 45\%$, $\\frac{130}{200} = 65\%$, then 100%.',
          'Slice: $B_1 = 0.010$, $B_2 = 0.2 \\times \\frac{0.10 + 0.25}{2} = 0.035$, $B_3 = 0.2 \\times \\frac{0.25 + 0.45}{2} = 0.070$.',
          'Then $B_4 = 0.2 \\times \\frac{0.45 + 0.65}{2} = 0.110$ and $B_5 = 0.2 \\times \\frac{0.65 + 1.00}{2} = 0.165$.',
          'So, $B = 0.010 + 0.035 + 0.070 + 0.110 + 0.165 = 0.390$ and $G = 1 - 0.780 = 0.220$.',
          'The top household pays, the bottom three gain — the arithmetic; whether 0.22 is fair is a value question.',
        ], answer: 'The Gini falls from 0.40 to 0.22.' },
        { q: 'Classify each under benefits or ability-to-pay, justifying in one sentence: (a) a toll on a new expressway; (b) a high-income surcharge for the public health service; (c) a flat monthly water charge on every household.', solution: [
          'Take (a): the toll spares those who never use the expressway — payment tracks benefit, the benefits principle.',
          'Now (b): the health service protects everyone, but the bill follows capacity to bear it — ability-to-pay.',
          'Check (c): the flat charge is benefits in form, but the same rupee is a larger share of a poor household\'s budget — regressive in bite.',
        ], answer: '(a) benefits; (b) ability-to-pay; (c) benefits in form, regressive in bite.' },
        { q: 'A state pays a household ₹40 when earned income is zero and withdraws 50 paise per rupee earned. Compute total income at ₹0, ₹40, ₹60 and ₹80 of earned income, and how much of each extra rupee between ₹60 and ₹80 is kept.', solution: [
          'At ₹0: transfer 40, so total $0 + 40 = 40$.',
          'At ₹40: transfer $40 - 0.5 \\times 40 = 20$, so total $40 + 20 = 60$.',
          'At ₹60: transfer $40 - 0.5 \\times 60 = 10$, so total $60 + 10 = 70$.',
          'At ₹80: transfer $40 - 0.5 \\times 80 = 0$, so total $80$.',
          'So between ₹60 and ₹80, earnings rose 20 while total income rose $80 - 70 = 10$.',
          'Hence the household keeps $\\frac{10}{20} = \\frac{1}{2}$ of each extra rupee — the withdrawal acts like a 50% tax on the margin.',
        ], answer: 'Totals ₹40, ₹60, ₹70, ₹80; only 50 paise of each extra rupee is kept.' },
      ] },
    ] },
  ],
}

const lesson5: Lesson = {
  id: 'fecon-ask-the-experts-the-laffer-curve',
  number: '9.5',
  title: 'ASK THE EXPERTS: The Laffer Curve',
  concepts: [
    'Laffer curve',
    'Taxable base',
    'Revenue-maximizing rate',
    'Rate effect and base effect',
    'Elasticity of taxable activity',
    'Self-financing tax cut',
    'Prohibitive range',
    'Existence versus location',
  ],
  objectives: [
    'State the two-endpoint argument — revenue is zero at a 0% rate and, by the standard telling, at a 100% rate — and explain why it forces a peak in between.',
    'Compute revenue at each of five assumed rates from a ₹1,000 untaxed base, tabulate and plot the curve, and identify the assumed peak.',
    'Restate the Lesson 4.6 revenue-effect arithmetic for a tax and use the base elasticity to tell the rising side of the curve from the falling side.',
    'Present both readings of the evidence on the peak\'s location fairly, and explain why the lesson does not decide between them.',
    'Structure an exam-style answer covering the curve\'s logic and its limits.',
  ],
  prerequisites: ['fecon-direct-and-indirect', 'fecon-elasticity-and-its-applications'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 9 has assembled the government\'s side of the economy: the budget ledger of 9.1, the deficit family of 9.2, the tax map of 9.3, the fairness register of 9.4. One quiet assumption ran through all four — that a government wanting more revenue can simply raise a tax rate. This closing lesson interrogates it.',
    },
    {
      kind: 'para',
      text: 'This is an ask-the-experts lesson, and it runs differently. First comes an idea no economist disputes — close to pure arithmetic. Then come numbers you can check line by line. Only then do we reach what experts genuinely argue about, hear both sides fairly, and refuse to pick a winner. Telling a settled logical claim apart from an open empirical one is the skill on display.',
    },
    { kind: 'heading', text: 'The Idea Stated Plainly' },
    {
      kind: 'para',
      text: 'Consider one tax — an income tax, say — with everything else fixed. Write $t$ for its rate and $R$ for the revenue it raises in a year. At a 0% rate the answer is trivial: nothing is collected, however enormous the base. Charging nothing collects nothing.',
    },
    {
      kind: 'para',
      text: 'At a 100% rate, the standard telling goes, revenue is zero again, for a behavioural reason. If every rupee of a wage is taxed away, people stop offering the work: nobody labours all year for a pay slip reading zero. The base collapses, and 100% of almost nothing is almost nothing. Treat it as an assumption about behaviour, not a fact of logic.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Laffer Curve',
      text: 'A tax\'s revenue curve is said to be a Laffer curve if revenue is zero at 0% and at 100%, and positive in between, so some intermediate rate collects the most. Thus, $R(0) = R(1) = 0$ while $R(t) > 0$ between them, and a revenue-maximizing rate $t^*$ exists.',
    },
    {
      kind: 'para',
      text: 'Now join the two zeros. At everyday rates people plainly still work and still pay, so revenue is positive in between. A curve that starts at zero, climbs and returns to zero must somewhere reach a highest point. Revenue rises, peaks, falls; the top rate is the revenue-maximizing rate.',
    },
    {
      kind: 'para',
      text: 'For example, watch the base shrink as the rate climbs — activity drains away through at least four channels:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Leisure: at a lower take-home wage some people work fewer hours or retire earlier.',
        'Avoidance: taxpayers legally rearrange affairs — re-timing income or shifting it to lightly taxed forms — until less is owed.',
        'Evasion: activity is illegally concealed from the authority, and grows harder to police as rates rise.',
        'Informality: transactions slide off the books into cash dealing the tax never touches.',
      ],
    },
    {
      kind: 'para',
      text: 'Notice what has not been claimed. Nothing says where the peak lies — 30%? 50%? 85%? Nothing says a tax cut always raises revenue or always lowers it: the curve permits both, depending on which side of the peak a country starts. And nothing yet describes any real economy — those are the contested parts below.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Napkin, Told Carefully',
      text: 'In 1974 the economist Arthur Laffer dined at a Washington restaurant with Ford administration officials and Jude Wanniski, a Wall Street Journal journalist. By the standard telling, someone pressed him on why a tax cut must lose revenue, and Laffer sketched the answer on a napkin: a curve rising from zero to a peak and back. The meeting is documented; the napkin is the participants\' own story, retold by Wanniski, who named the curve in 1978. Laffer himself notes the idea is far older — he cites the fourteenth-century scholar Ibn Khaldun — so treat the napkin as the popular origin of the name, not settled scholarship.',
    },
    {
      kind: 'derivation',
      title: 'Why A Peak Must Exist',
      statement: 'We show that a tax collecting nothing at 0% and at 100%, yet something at moderate rates, must have an in-between rate collecting the most.',
      steps: [
        {
          label: 'Start from the identity',
          formula: 'R = t \\times B(t)',
          explanation: 'Revenue is the rate $t$ applied to $B(t)$, the rupee value of activity the tax still reaches.',
        },
        {
          label: 'Evaluate the left endpoint',
          formula: 'R(0) = 0 \\times B(0) = 0',
          explanation: 'At a zero rate nothing is collected, however large the base.',
        },
        {
          label: 'Evaluate the right endpoint',
          formula: 'R(1) = 1 \\times B(1) = 0',
          explanation: 'The base collapses at a 100% rate by the standard telling — no one works for a fully taxed wage.',
        },
        {
          label: 'Check an interior rate',
          formula: 'R(0.5) = 0.5 \\times B(0.5) > 0',
          explanation: 'At a moderate rate activity is still taxed, so revenue is positive in between.',
        },
        {
          label: 'Conclude',
          formula: '\\max_{0 \\le t \\le 1} R(t) = R(t^*)',
          explanation: 'Zero at both ends, positive in the middle: the largest value must come at an interior rate $t^*$.',
        },
      ],
      result: 'Revenue is zero at $t = 0$ and $t = 1$ and positive in between, so a maximizing rate $t^*$ exists — proved to exist, silent on where.',
    },
    { kind: 'heading', text: 'The Mechanism, Worked With Numbers' },
    {
      kind: 'para',
      text: 'The curve turns concrete once we build a small economy. Take a village whose taxable income — the base an income tax could reach — is ₹1,000 a year if untaxed. Impose a gentle 10%: a little activity drifts off, and the base slips to an assumed ₹950. At 30% the drift is real: an assumed ₹800. At 50% take-home pay has halved: an assumed ₹600. At 70% the exodus dominates: an assumed ₹350. At 90% nearly everything taxable has fled: an assumed ₹80. Every base figure is invented for this lesson.',
    },
    {
      kind: 'formula',
      name: 'Tax revenue identity',
      latex: 'R = t \\times B(t)',
      note: 'Revenue is the rate times the base that survives the rate — the identity behind every number here.',
    },
    {
      kind: 'para',
      text: 'Revenue is now one multiplication per row: apply the identity to each assumed base, and the table falls out. The final column tells the story.',
    },
    {
      kind: 'table',
      caption: 'The assumed revenue schedule: every base figure is invented; only the multiplication is real.',
      head: ['Tax rate', 'Assumed base', 'Revenue = rate × base', 'Change from previous rate'],
      rows: [
        ['0%', '₹1,000', '₹0', '—'],
        ['10%', '₹950', '₹95', '+₹95'],
        ['30%', '₹800', '₹240', '+₹145'],
        ['50%', '₹600', '₹300', '+₹60'],
        ['70%', '₹350', '₹245', '−₹55'],
        ['90%', '₹80', '₹72', '−₹173'],
        ['100%', '₹0 (standard telling)', '₹0', '−₹72'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the revenue column downward: it climbs from ₹95 to ₹240 to ₹300, then slides to ₹245 and ₹72 back to zero. On these assumed numbers the peak sits at 50% with revenue of ₹300. The figure below plots these points, both zero endpoints marked.',
    },
    {
      kind: 'figure',
      caption: 'The assumed Laffer curve: ₹0 at 0%, rising through (10%, ₹95), (30%, ₹240) and the assumed peak (50%, ₹300), then falling through (70%, ₹245) and (90%, ₹72) to ₹0 at 100%. Every point rests on an invented base; only the multiplication is real.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 414" width="100%" style="height:auto" role="img" aria-label="The Laffer curve: tax revenue against the tax rate, rising from zero at a 0 percent rate to an assumed peak of 300 rupees at a 50 percent rate, then falling back to zero at a 100 percent rate"><line x1="70" y1="70" x2="610" y2="70" stroke="#94a3b8" stroke-width="1.2" opacity="0.55"/><line x1="70" y1="160" x2="610" y2="160" stroke="#94a3b8" stroke-width="1.2" opacity="0.55"/><line x1="70" y1="250" x2="610" y2="250" stroke="#94a3b8" stroke-width="1.2" opacity="0.55"/><line x1="70" y1="40" x2="70" y2="344" stroke="#1e293b" stroke-width="1.6"/><line x1="66" y1="340" x2="614" y2="340" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="340" x2="70" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="124" y1="340" x2="124" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="232" y1="340" x2="232" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="340" y1="340" x2="340" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="448" y1="340" x2="448" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="556" y1="340" x2="556" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="610" y1="340" x2="610" y2="346" stroke="#1e293b" stroke-width="1.2"/><path d="M 70 340 C 85 320, 105 285, 124 254.5 C 143 224, 195 150, 232 124 C 270 100, 300 70, 340 70 C 380 70, 410 95, 448 119.5 C 486 144, 520 215, 556 275.2 C 574 300, 592 325, 610 340" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/><line x1="340" y1="76" x2="340" y2="338" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 5"/><circle cx="70" cy="340" r="4.5" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><circle cx="610" cy="340" r="4.5" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><circle cx="124" cy="254.5" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="232" cy="124" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="340" cy="70" r="5.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="448" cy="119.5" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="556" cy="275.2" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><g font-family="sans-serif" fill="#1e293b"><text x="70" y="26" font-size="12.5" font-weight="600">The Laffer curve on the assumed numbers of this lesson</text><text x="62" y="344" font-size="11" text-anchor="end">0</text><text x="62" y="254" font-size="11" text-anchor="end">100</text><text x="62" y="164" font-size="11" text-anchor="end">200</text><text x="62" y="74" font-size="11" text-anchor="end">300</text><text x="70" y="360" font-size="11" text-anchor="middle">0</text><text x="124" y="360" font-size="11" text-anchor="middle">10</text><text x="232" y="360" font-size="11" text-anchor="middle">30</text><text x="340" y="360" font-size="11" text-anchor="middle">50</text><text x="448" y="360" font-size="11" text-anchor="middle">70</text><text x="556" y="360" font-size="11" text-anchor="middle">90</text><text x="610" y="360" font-size="11" text-anchor="middle">100</text><text x="114" y="242" font-size="11.5" text-anchor="end">₹95</text><text x="216" y="120" font-size="11.5" text-anchor="end">₹240</text><text x="340" y="56" font-size="12" text-anchor="middle" font-weight="600">₹300 — assumed peak</text><text x="458" y="116" font-size="11.5">₹245</text><text x="566" y="272" font-size="11.5">₹72</text><text x="340" y="400" font-size="12" text-anchor="middle">Tax rate (%)</text><text x="24" y="190" font-size="12" text-anchor="middle" transform="rotate(-90 24 190)">Tax revenue (₹)</text></g><g font-family="sans-serif" fill="#059669" font-size="11"><text x="70" y="378">0% → ₹0: nothing is collected</text><text x="610" y="378" text-anchor="end">100% → ₹0: nothing left to tax (standard telling)</text></g></svg>',
    },
    {
      kind: 'example',
      title: 'Compute revenue at each assumed rate and locate the peak',
      steps: [
        'Take each assumed base and multiply it by its rate.',
        'At 10%: $0.10 \\times 950 = 95$, so revenue is ₹95.',
        'At 30%: $0.30 \\times 800 = 240$, so revenue is ₹240.',
        'At 50%: $0.50 \\times 600 = 300$, so revenue is ₹300.',
        'At 70%: $0.70 \\times 350 = 245$, so revenue is ₹245.',
        'At 90%: $0.90 \\times 80 = 72$, so revenue is ₹72.',
        'Hence revenue climbs to ₹300 at 50% and falls after.',
      ],
      answer: 'On the assumed schedule, revenue peaks at ₹300 at a 50% rate.',
    },
    {
      kind: 'para',
      text: 'Why should revenue fall while the rate still rises? Because every step up sets off two opposing forces. The rate effect pushes revenue up: whatever base survives is taxed more heavily. The base effect pulls revenue down: the base shrinks as activity leaks into leisure, avoidance, evasion and informality. At low rates the rate effect wins easily; near the peak the two roughly cancel; at high rates the base effect swamps everything. The figure below shows the tug of war at three points.',
    },
    {
      kind: 'figure',
      caption: 'The two opposing forces at three points of the assumed curve. The green arrow is the rate effect — a higher rate takes more from each surviving rupee; the red is the base effect — the base shrinks as activity escapes. At 10% the rate effect dominates; at 50% the forces balance; at 90% the base effect dominates.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 450" width="100%" style="height:auto" role="img" aria-label="The mechanism of the Laffer curve: at rates of 10, 50 and 90 percent a green arrow shows the rate effect pushing revenue up and a red arrow shows the base effect pulling it down; the two balance at the 50 percent peak"><line x1="70" y1="40" x2="70" y2="244" stroke="#1e293b" stroke-width="1.6"/><line x1="66" y1="240" x2="614" y2="240" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="240" x2="70" y2="246" stroke="#1e293b" stroke-width="1.2"/><line x1="340" y1="240" x2="340" y2="246" stroke="#1e293b" stroke-width="1.2"/><line x1="610" y1="240" x2="610" y2="246" stroke="#1e293b" stroke-width="1.2"/><path d="M 70 240 C 85 227, 105 203, 124 183 C 143 163, 195 113, 232 96 C 270 80, 300 60, 340 60 C 380 60, 410 77, 448 93 C 486 109, 520 157, 556 197 C 575 214, 592 230, 610 240" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><line x1="124" y1="188" x2="145" y2="270" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 5"/><line x1="340" y1="66" x2="340" y2="270" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 5"/><line x1="556" y1="202" x2="520" y2="270" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 5"/><circle cx="124" cy="183" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="340" cy="60" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="556" cy="197" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><g font-family="sans-serif" fill="#1e293b"><text x="112" y="178" font-size="12" font-weight="600" text-anchor="end">A</text><text x="354" y="54" font-size="12" font-weight="600">B</text><text x="566" y="191" font-size="12" font-weight="600">C</text><text x="70" y="258" font-size="11" text-anchor="middle">0%</text><text x="330" y="258" font-size="11" text-anchor="end">50%</text><text x="612" y="258" font-size="11" text-anchor="end">100%</text><text x="240" y="264" font-size="11" text-anchor="middle">tax rate (%)</text><text x="24" y="142" font-size="11" text-anchor="middle" transform="rotate(-90 24 142)">revenue (₹)</text></g><rect x="70" y="272" width="150" height="160" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><rect x="265" y="272" width="150" height="160" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><rect x="445" y="272" width="150" height="160" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><g font-family="sans-serif"><text x="145" y="292" font-size="11.5" font-weight="600" fill="#1e293b" text-anchor="middle">A · 10% — rising side</text><text x="145" y="306" font-size="10.5" fill="#334155" text-anchor="middle">base ₹1,000 → ₹950</text><line x1="110" y1="398" x2="110" y2="336" stroke="#2563eb" stroke-width="3"/><polygon points="103,338 117,338 110,324" fill="#2563eb"/><line x1="180" y1="334" x2="180" y2="346" stroke="#dc2626" stroke-width="3"/><polygon points="173,344 187,344 180,358" fill="#dc2626"/><text x="110" y="410" font-size="10.5" fill="#1e293b" text-anchor="middle">rate effect</text><text x="180" y="410" font-size="10.5" fill="#1e293b" text-anchor="middle">base effect</text><text x="145" y="425" font-size="11.5" font-weight="600" fill="#1e293b" text-anchor="middle">revenue rises</text><text x="340" y="292" font-size="11.5" font-weight="600" fill="#1e293b" text-anchor="middle">B · 50% — the peak</text><text x="340" y="306" font-size="10.5" fill="#334155" text-anchor="middle">base ₹600 at the peak</text><line x1="305" y1="388" x2="305" y2="360" stroke="#2563eb" stroke-width="3"/><polygon points="298,362 312,362 305,348" fill="#2563eb"/><line x1="375" y1="348" x2="375" y2="376" stroke="#dc2626" stroke-width="3"/><polygon points="368,374 382,374 375,388" fill="#dc2626"/><text x="305" y="410" font-size="10.5" fill="#1e293b" text-anchor="middle">rate effect</text><text x="375" y="410" font-size="10.5" fill="#1e293b" text-anchor="middle">base effect</text><text x="340" y="425" font-size="11.5" font-weight="600" fill="#d97706" text-anchor="middle">effects balance</text><text x="520" y="292" font-size="11.5" font-weight="600" fill="#1e293b" text-anchor="middle">C · 90% — falling side</text><text x="520" y="306" font-size="10.5" fill="#334155" text-anchor="middle">base ₹350 → ₹80</text><line x1="485" y1="392" x2="485" y2="382" stroke="#2563eb" stroke-width="3"/><polygon points="478,384 492,384 485,370" fill="#2563eb"/><line x1="555" y1="326" x2="555" y2="382" stroke="#dc2626" stroke-width="3"/><polygon points="548,380 562,380 555,396" fill="#dc2626"/><text x="485" y="410" font-size="10.5" fill="#1e293b" text-anchor="middle">rate effect</text><text x="555" y="410" font-size="10.5" fill="#1e293b" text-anchor="middle">base effect</text><text x="520" y="425" font-size="11.5" font-weight="600" fill="#dc2626" text-anchor="middle">revenue falls</text></g></svg>',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Every Number Here Is Assumed',
      text: 'The bases ₹950, ₹800, ₹600, ₹350 and ₹80 were invented to draw a clean curve; the 50% peak belongs to those inventions, not to any real tax. Swap in ₹1,000, ₹900, ₹800, ₹700, ₹600 and the revenue column climbs through 90%. Where a real peak sits is an empirical question.',
    },
    { kind: 'heading', text: 'The Elasticity Link Back To Chapter 4' },
    {
      kind: 'para',
      text: 'If the tug of war feels familiar, it should: Lesson 4.6 met this fight when a seller raised a price. The price effect (more per unit) stood against the quantity effect (fewer sold), and the price elasticity of demand picked the winner. A tax rate is like a price, the base like a quantity, and the Laffer curve is that arithmetic in fiscal clothes: its shape is the elasticity of taxable activity with respect to the rate.',
    },
    {
      kind: 'para',
      text: 'Chapter 4 compressed the fight into one line: revenue\'s percentage change is the price\'s plus the quantity\'s. For a tax, it prices every step of our table.',
    },
    {
      kind: 'derivation',
      title: 'The Revenue Effect Of A Rate Change',
      statement: 'We restate the Lesson 4.6 small-change rule for a tax: how revenue moves when the rate rises a little.',
      steps: [
        {
          label: 'Start from the identity',
          formula: 'R = t \\times B',
          explanation: 'Revenue is rate times base, as revenue in Lesson 4.6 was price times quantity.',
        },
        {
          label: 'Move the rate',
          formula: 't \\to t + \\Delta t, \\qquad B \\to B + \\Delta B',
          explanation: 'A small rise $\\Delta t > 0$ shrinks the base, so $\\Delta B < 0$.',
        },
        {
          label: 'Multiply out',
          formula: '(t + \\Delta t)(B + \\Delta B) = tB + t\\,\\Delta B + B\\,\\Delta t + \\Delta t\\,\\Delta B',
          explanation: 'New revenue has four pieces: old revenue, base effect, rate effect, cross term.',
        },
        {
          label: 'Drop the cross term',
          formula: '\\frac{\\Delta R}{R} \\approx \\frac{\\Delta t}{t} + \\frac{\\Delta B}{B}',
          explanation: 'A product of two small terms is negligible, leaving: revenue\'s percentage change is the rate\'s plus the base\'s.',
        },
        {
          label: 'Read off the winner',
          formula: '\\frac{\\Delta R}{R} > 0 \\iff \\left| \\frac{\\Delta B}{B} \\right| < \\left| \\frac{\\Delta t}{t} \\right|',
          explanation: 'A rate rise gains revenue only while the base shrinks proportionally less than the rate rises.',
        },
      ],
      result: 'Revenue rises with the rate while $|E_{B,t}| < 1$, flattens where $|E_{B,t}| = 1$ — the peak — and falls where $|E_{B,t}| > 1$; $E_{B,t}$ is the base\'s elasticity with respect to the rate.',
    },
    {
      kind: 'formula',
      name: 'Revenue effect of a rate change',
      latex: '\\frac{\\Delta R}{R} \\approx \\frac{\\Delta t}{t} + \\frac{\\Delta B}{B}',
      note: 'The Lesson 4.6 rule in fiscal dress: a rate change moves revenue through a rate effect and an opposite base effect.',
    },
    {
      kind: 'formula',
      name: 'Self-financing cut condition',
      latex: '\\left| \\frac{\\Delta B}{B} \\right| > \\left| \\frac{\\Delta t}{t} \\right|',
      note: 'A cut loses no revenue only if the base grows by a larger percentage than the rate fell — only possible above the peak.',
    },
    {
      kind: 'example',
      title: 'Find where the assumed curve turns, using elasticities',
      steps: [
        'Take 30% to 50%: on the midpoint rate of 40%, the rate rises by $20/40$, i.e. 50%.',
        'The base falls by ₹200 on a midpoint of ₹700, i.e. $200/700$, about 28.6%.',
        'So the arc elasticity is $-28.6/50 \\approx -0.57$: inelastic, and revenue indeed rises from ₹240 to ₹300.',
        'Now take 50% to 70%: the rate rises about 33.3% while the base falls ₹250 on a midpoint of ₹475, about 52.6%.',
        'So the elasticity is $-52.6/33.3 \\approx -1.58$: elastic, and revenue falls from ₹300 to ₹245.',
        'Hence the curve turns where the base elasticity passes −1 in magnitude.',
      ],
      answer: 'The assumed peak sits where the base elasticity reaches −1 in magnitude.',
    },
    {
      kind: 'para',
      text: 'The self-financing cut of Lesson 4.6 now has an address. On the falling side the elasticity\'s magnitude exceeds one, so cutting the rate raises revenue: the base grows by a larger percentage than the rate falls. On the rising side the magnitude is below one, and a cut loses revenue. Whether a real cut pays for itself is a question of which side of the peak a country stands on. That is why the peak\'s location, never its existence, is where the experts fight.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Number Carries The Whole Debate',
      text: 'If the elasticity of taxable activity were known and fixed, the peak would sit wherever it reaches one in magnitude, and policy would be arithmetic. It is neither: it varies with the tax, the country, the horizon and the avoidance technology of the day. Everything contested about the curve is contested about that one number.',
    },
    { kind: 'heading', text: 'Where The Experts Disagree' },
    {
      kind: 'para',
      text: 'Sort the claims. Claim one: for any tax whose base responds to its rate, a revenue-maximizing rate exists — the two-endpoint argument, which no side disputes. Claim two: where that rate sits for a given tax, country and moment. That is empirical, and on it the profession splits. The quarrel is never about whether the curve exists; it is about the x-coordinate of its peak.',
    },
    {
      kind: 'para',
      text: 'One camp reads history as showing that some prevailing rates — for some taxes, in some places — already sit at or beyond the peak. They point to episodes in which very high rates on mobile bases were cut and revenue held up better than projected, and they stress how strongly avoidance, evasion and flight respond at extreme rates. In their reading, parts of some tax systems live in the prohibitive range.',
    },
    {
      kind: 'para',
      text: 'The other camp reads the evidence as showing revenue-maximizing rates far above prevailing ones for most taxes. They point to studies of whole tax systems in which revenue moved broadly as projected when rates changed, and stress that for broad, hard-to-escape taxes the measured response of the base is modest. Most real rates sit below the peak, and the curve, while true, is a curiosity at current rates.',
    },
    {
      kind: 'para',
      text: 'A fair hearing needs three qualifiers both camps accept. The peak differs by tax: mobile capital responds nothing like immovable land. It differs by country: administrative capacity and the informal sector vary enormously. It differs by horizon: people rearrange affairs slowly, so this year\'s elasticity understates the decade\'s — a rate can sit below the peak now and above it later.',
    },
    {
      kind: 'para',
      text: 'This lesson takes no side, and not from timidity. Where the peak sits is a statement about measurable elasticities in specific economies — settled by data, not logic — and capable specialists read the same data differently. The honest first-pass position: existence, settled; location, open.',
    },
    { kind: 'heading', text: 'The Exam Angle' },
    {
      kind: 'para',
      text: 'Exam-style questions on the Laffer curve follow one pattern: explain the curve\'s logic, then discuss its limits. Marks go first to a correctly drawn diagram — rate on one axis, revenue on the other, zero endpoints and peak marked — then to the mechanism in words, then to separating the proved from the open. A candidate who writes that the curve proves tax cuts pay for themselves has misunderstood it; one who writes that it proves a peak exists while leaving its location to evidence has understood it.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Exam-Safe Sentence',
      text: 'A typical exam-style question reads: "Explain the logic of the Laffer curve and discuss its limitations." Build the answer in four moves: define and draw; give the two opposing forces; link the shape to elasticity; close by separating existence from location. Never quote a number for the real peak — it is an empirical question, differing by tax, country and horizon.',
    },
    {
      kind: 'para',
      text: 'That closes our first pass through government. You can now read a budget ledger, name the deficit family, map direct against indirect taxes, judge a tax system\'s fairness — and say how far logic carries the rate-raiser, and where the still-argued evidence takes over.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Laffer curve',
          def: 'The relationship between a tax rate and the total revenue the tax raises: zero at 0% and, by the standard telling, at 100%, rising to a peak in between.',
        },
        {
          term: 'Taxable base',
          def: 'The rupee value of the activity a tax actually reaches at a given rate; revenue is rate times base.',
        },
        {
          term: 'Revenue-maximizing rate',
          def: 'The tax rate at the top of the Laffer curve; beyond it, raising the rate collects less, not more.',
        },
        {
          term: 'Elasticity of taxable activity',
          def: 'The percentage change in the taxable base caused by a one percent change in the tax rate; the curve is this elasticity drawn out.',
        },
        {
          term: 'Rate effect',
          def: 'The upward push on revenue when the rate rises: each surviving rupee of base is taxed more heavily.',
        },
        {
          term: 'Base effect',
          def: 'The downward pull on revenue when the rate rises: the base shrinks as activity leaks into leisure, avoidance, evasion or informality.',
        },
        {
          term: 'Self-financing tax cut',
          def: 'A rate cut that loses no revenue because the base grows proportionally more than the rate falls; possible only above the peak.',
        },
        {
          term: 'Prohibitive range',
          def: 'The stretch of rates above the peak of the curve, where raising the rate lowers revenue.',
        },
        {
          term: 'Empirical question',
          def: 'A question settled by data rather than by logic; the location of the revenue-maximizing rate is one.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'What does a Laffer curve plot?',
          options: [
            'Government spending against government revenue',
            'The tax rate against the total revenue the tax raises',
            'The tax base against the tax rate',
            'The budget deficit against total debt',
          ],
          answer: 1,
          explain: 'The curve puts the tax rate on one axis and the revenue collected on the other, rising from zero to a peak and back to zero. Spending against revenue is a different diagram; base against rate is an ingredient; deficit against debt belongs to Lesson 9.2.',
        },
        {
          q: 'By the standard telling, why does a 100% tax rate raise no revenue?',
          options: [
            'The government refunds everything collected',
            'Tax administration breaks down at high rates',
            'People stop offering the taxed activity when nothing is left to keep, so the base collapses',
            'The arithmetic of rate times base fails at 100%',
          ],
          answer: 2,
          explain: 'The reason is behavioural: at a fully taxed wage people withdraw the activity, the base shrinks toward zero, and 100% of almost nothing is almost nothing. The identity holds — the base fails, not the multiplication; refunds and administrative collapse are not the reason.',
        },
        {
          q: 'On the lesson\'s assumed schedule, revenue is highest at which rate?',
          options: ['10%', '30%', '50%', '90%'],
          answer: 2,
          explain: 'On the assumed bases the products are ₹95 at 10%, ₹240 at 30%, ₹300 at 50%, ₹245 at 70% and ₹72 at 90%, so ₹300 at 50% is the peak. The others sit on the falling side or below it.',
        },
        {
          q: 'The elasticity of the taxable base with respect to the rate is −2 somewhere. A small rate rise there will:',
          options: [
            'lower revenue',
            'raise revenue',
            'leave revenue unchanged',
            'raise revenue only in the long run',
          ],
          answer: 0,
          explain: 'A magnitude of 2 exceeds 1, so the base shrinks by roughly twice the percentage rise in the rate: the base effect dominates and revenue falls. Revenue rises only where the magnitude is below 1; a stronger long-run response would only deepen the fall.',
        },
        {
          q: 'Which statement about the real-world Laffer curve is accurate?',
          options: [
            'Economists have proved the peak sits near 50% for most taxes',
            'The curve demonstrates that tax cuts generally pay for themselves',
            'Arthur Laffer first stated the idea in 1974',
            'A peak must exist; its location is empirical and differs by tax, country and horizon',
          ],
          answer: 3,
          explain: 'The two-endpoint argument makes a peak near-certain; where it sits is empirical, differs by tax, country and horizon, and is disputed. The 50% figure is this lesson\'s assumption only; cuts pay for themselves only above the peak; the idea predates Laffer — 1974 merely gave it his name.',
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
              q: 'A small economy has a taxable base of ₹1,000 when untaxed. Take the assumed bases ₹900 at 10%, ₹820 at 20%, ₹720 at 30%, ₹580 at 40% and ₹400 at 50%. Compute revenue at each rate and locate the peak.',
              solution: [
                'Take each rate in turn and multiply by its assumed base.',
                'At 10%: $0.10 \\times 900 = 90$, so revenue is ₹90.',
                'At 20%: $0.20 \\times 820 = 164$, so revenue is ₹164.',
                'At 30%: $0.30 \\times 720 = 216$, so revenue is ₹216.',
                'At 40%: $0.40 \\times 580 = 232$, so revenue is ₹232.',
                'At 50%: $0.50 \\times 400 = 200$, so revenue is ₹200.',
                'Hence revenue peaks at ₹232 at a 40% rate and turns down at 50%.',
              ],
              answer: 'Revenue ₹90, ₹164, ₹216, ₹232, ₹200; the assumed peak is ₹232 at 40%.',
              figures: [
                {
                  caption: 'Revenue at each assumed rate: the bars peak at ₹232 at a 40% rate and turn down at 50%.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 306" width="100%" style="height:auto" role="img" aria-label="Bar chart of revenue at assumed rates of 10 to 50 percent, rising to a peak of 232 rupees at 40 percent"><line x1="50" y1="56" x2="50" y2="264" stroke="#1e293b" stroke-width="1.6"/><line x1="46" y1="260" x2="470" y2="260" stroke="#1e293b" stroke-width="1.6"/><rect x="60" y="188" width="56" height="72" fill="#2563eb"/><rect x="146" y="129" width="56" height="131" fill="#2563eb"/><rect x="232" y="87" width="56" height="173" fill="#2563eb"/><rect x="318" y="74" width="56" height="186" fill="#7c3aed"/><rect x="404" y="100" width="56" height="160" fill="#2563eb"/><g font-family="sans-serif" fill="#1e293b"><text x="88" y="181" font-size="11" text-anchor="middle">₹90</text><text x="174" y="122" font-size="11" text-anchor="middle">₹164</text><text x="260" y="80" font-size="11" text-anchor="middle">₹216</text><text x="346" y="67" font-size="11" text-anchor="middle">₹232</text><text x="432" y="93" font-size="11" text-anchor="middle">₹200</text><text x="88" y="278" font-size="11" text-anchor="middle">10%</text><text x="174" y="278" font-size="11" text-anchor="middle">20%</text><text x="260" y="278" font-size="11" text-anchor="middle">30%</text><text x="346" y="278" font-size="11" text-anchor="middle">40%</text><text x="432" y="278" font-size="11" text-anchor="middle">50%</text><text x="260" y="294" font-size="11" text-anchor="middle">tax rate</text><text x="18" y="160" font-size="11" text-anchor="middle" transform="rotate(-90 18 160)">revenue (₹)</text></g></svg>',
                },
              ],
            },
            {
              q: 'Using the lesson\'s assumed schedule, decide whether revenue rises or falls for each cut, and state the pattern: (i) 90% to 70%; (ii) 70% to 50%; (iii) 50% to 30%; (iv) 30% to 10%.',
              solution: [
                'Take each cut and compare revenue at the two rates from the table.',
                'Cut (i), 90% to 70%: revenue goes from ₹72 to ₹245 — a rise of ₹173.',
                'Cut (ii), 70% to 50%: revenue goes from ₹245 to ₹300 — a rise of ₹55.',
                'Cut (iii), 50% to 30%: revenue goes from ₹300 to ₹240 — a fall of ₹60.',
                'Cut (iv), 30% to 10%: revenue goes from ₹240 to ₹95 — a fall of ₹145.',
                'Hence a cut raises revenue exactly when the starting rate is above the assumed 50% peak.',
              ],
              answer: 'Cuts (i) and (ii), from above the peak, raise revenue; cuts (iii) and (iv), from below it, lose revenue.',
            },
            {
              q: 'Say whether each claim is supported by this lesson\'s argument, and why: (i) "There must be some rate between 0% and 100% at which revenue is at its maximum." (ii) "The revenue-maximizing rate is 50%." (iii) "The Laffer curve shows that tax cuts generally pay for themselves."',
              solution: [
                'Take claim (i): revenue is zero at 0% and, by the standard telling, at 100%, and positive in between — so a maximum must exist. Supported.',
                'Take claim (ii): 50% is the peak only on the invented bases; change the assumptions and the peak moves. Not supported.',
                'Take claim (iii): a cut pays for itself only above the peak; below it, every cut loses revenue. Not supported.',
                'Hence the argument fixes existence, never location.',
              ],
              answer: 'Only (i) is supported; (ii) mistakes an assumed illustration for a fact, and (iii) holds only above the peak.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'On a new assumed schedule the base is ₹700 at 30% and ₹560 at 40%. Compute the arc elasticity of the base over this stretch, and decide whether raising the rate from 30% to 40% raises or lowers revenue.',
              solution: [
                'Take the rate change: 10 points on the midpoint rate of 35%, i.e. $10/35$, about 28.6%.',
                'Take the base change: ₹140 on the midpoint of ₹630, i.e. $140/630$, about 22.2%.',
                'So the arc elasticity is $-22.2/28.6 \\approx -0.78$; below one in magnitude, the base is inelastic here.',
                'Check directly: $0.30 \\times 700 = 210$ at 30% and $0.40 \\times 560 = 224$ at 40% — ₹210 rising to ₹224.',
                'Hence revenue rises over this stretch, as the inelastic reading predicted.',
              ],
              answer: 'Arc elasticity about −0.78; revenue rises from ₹210 to ₹224 — the rising side of the curve.',
            },
            {
              q: 'A finance minister argues: "Our income tax raises ₹400 billion at a 25% rate. Cut the rate to 20% and the base will grow by 30%, so we lose nothing." Work out the revenue after the cut; is it self-financing?',
              solution: [
                'Take the current base: $B = 400/0.25 = 1600$, i.e. ₹1,600 billion.',
                'Apply the growth: the new base is $1.30 \\times 1600 = 2080$, i.e. ₹2,080 billion.',
                'Apply the new rate: revenue is $0.20 \\times 2080 = 416$, i.e. ₹416 billion.',
                'Compare: ₹416 billion against ₹400 billion — the cut raises ₹16 billion on these numbers.',
                'Check with the rule: the rate fell 20% of itself while the base grew 30%, and 30% exceeds 20%.',
                'Hence the arithmetic works, provided the assumed 30% growth actually arrives.',
              ],
              answer: 'Revenue after the cut is ₹416 billion — self-financing if the base truly grows 30%.',
            },
            {
              q: 'Exam-style: "Explain the logic of the Laffer curve and discuss its limitations." Set out the four moves a full answer should make, one sentence each.',
              solution: [
                'Open by defining and drawing: rate on one axis, revenue on the other, ₹0 at both endpoints, the peak labelled revenue-maximizing.',
                'Give the logic: revenue is zero at 0% because nothing is collected, and zero at 100% by the standard telling because the base collapses; positive revenue in between forces a peak.',
                'Give the mechanism: the rate effect against the base effect, with the peak where the base elasticity reaches one in magnitude.',
                'State the limits: the argument proves existence, never location; the peak differs by tax, country and horizon.',
                'Hence the answer separates uncontroversial logic from contested empirics.',
              ],
              answer: 'Define and draw; give the two-endpoint logic; give the two-force mechanism with the elasticity link; separate existence from location.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'government-and-policy-first-pass',
  title: 'Government and Policy: First Pass',
  summary:
    'The budget as the government\u2019s ledger — revenue and expenditure sides; deficit named with the debt honesty; taxes classified direct and indirect with the GST\u2019s Indian register previewed; and the redistribution question told as the fairness register.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
}
