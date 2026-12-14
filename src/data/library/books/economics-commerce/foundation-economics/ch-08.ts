import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 8: Money and Banking: First Pass
 *
 * LESSONS WRITTEN: 8.1 Money\u2019s Functions, 8.2 The Bank\u2019s First Pass, 8.3 The RBI Named, 8.4 Inflation\u2019s First Arithmetic
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-moneys-functions',
  number: '8.1',
  title: 'Money\u2019s Functions',
  concepts: [
    'barter and the double coincidence of wants',
    'medium of exchange',
    'unit of account',
    'store of value',
    'commodity money to fiat money',
    'legal tender',
    'narrow money and broad money',
  ],
  objectives: [
    'Tell the weaver\u2013potter parable and state precisely why barter fails without a double coincidence of wants',
    'List the three functions of money and give an everyday Indian example of each',
    'Order the evolution of money from commodity money to electronic money and say what made each stage work',
    'Explain why acceptability, trust and the state\u2019s guarantee make a printed note count as money',
    'Distinguish narrow money from broad money in a single paragraph',
  ],
  prerequisites: ['fecon-the-clearing-price'],
  blocks: [
    {
      kind: 'para',
      text: 'You have handled money a dozen times today without once asking what it is. A coin for the chai, a note for the bus — each time the other side took it without a moment\u2019s hesitation, and not because your paper was useful to the seller in itself. Chapter 7 closed with the twin worries, and inflation at least is a disease of money\u2019s own yardstick — so what is money, and why does it work?',
    },
    { kind: 'heading', text: 'The Parable of the Weaver and the Potter' },
    {
      kind: 'para',
      text: 'Picture a village with markets but no money. Goods change hands for goods — cloth for pots, grain for oil — and such direct exchange of goods for goods is called **barter**. On market day the weaver spreads out three lengths of cloth. She does not want to wear them; she wants the fired clay pots in which her family will store this season\u2019s grain. Across the square the potter has exactly those pots cooling in his yard.',
    },
    {
      kind: 'para',
      text: 'On a lucky day the trade is easy. The weaver wants pots; the potter, as it happens, has been wishing for new cloth for his son\u2019s wedding kurta. Take three pots for one length of cloth as an assumed exchange ratio, and the deal closes after friendly haggling. But notice what it silently required: the potter had to want cloth, of all things, in exactly the week the weaver wanted pots. Coincidences are not a policy.',
    },
    {
      kind: 'para',
      text: 'Most weeks are not lucky. This week the potter has all the cloth his household needs; what he wants is grain for the sowing, oil for his lamps and firewood for the kiln. The weaver\u2019s cloth is no use to him, and the trade between them is dead. To get her pots she must now hunt for a chain of trades — a farmer with grain who happens to want cloth, or a longer chain of wants. The fatal requirement has a name.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Double Coincidence of Wants',
      text: 'A **double coincidence of wants** is said to exist when each party to a trade wants exactly the good the other party offers. Thus, barter between weaver and potter goes through only if the potter wants cloth while the weaver wants pots — two coincidences at once. Money lifts the requirement.',
    },
    {
      kind: 'para',
      text: 'The trouble does not end there. Even when wants coincide, the terms must be quoted, and under barter every pair of goods needs its own exchange ratio. In the five-good village there are already ten ratios: cloth in pots, cloth in grain, pots in grain, and so on. A trader must carry the whole table in her head, and the table grows viciously with the market. The example below counts the damage.',
    },
    {
      kind: 'example',
      title: 'Count what a barter market must remember',
      steps: [
        'Take a village market with five goods: grain, cloth, pots, oil and firewood.',
        'Pair them off and count: $\\frac{5 \\times 4}{2} = 10$ exchange ratios.',
        'Now, let one good be the yardstick and 5 prices do the work of 10.',
        'Scale up to a hundred goods: barter carries $\\frac{100 \\times 99}{2} = 4950$ ratios; money carries 100 prices.',
        'Hence money replaces a tangle of pairwise ratios with a single readable price list.',
      ],
      answer: 'Barter with 100 goods needs 4,950 exchange ratios; money needs just 100 prices.',
    },
    {
      kind: 'derivation',
      title: 'Why a Barter Market Drowns in Ratios',
      statement: 'the number of pairwise exchange ratios a barter market of $n$ goods must maintain',
      steps: [
        {
          label: 'Quote each against each',
          formula: 'n \\times (n - 1)',
          explanation: 'each of the $n$ goods can be priced in each of the other $n - 1$ goods.',
        },
        {
          label: 'Halve for double counting',
          formula: '\\frac{n(n-1)}{2}',
          explanation: 'the cloth-in-pots rate is the flip of the pots-in-cloth rate, so every pair was counted twice.',
        },
        {
          label: 'Check on the village',
          formula: '\\frac{5 \\times 4}{2} = 10',
          explanation: 'five goods give ten ratios, matching the list in the worked example.',
        },
      ],
      result: 'A barter economy of $n$ goods carries $\\frac{n(n-1)}{2}$ exchange ratios; with money quoting every good once, it needs just $n$ prices.',
    },
    {
      kind: 'formula',
      name: 'Barter exchange ratios',
      latex: '\\frac{n(n-1)}{2}',
      note: 'the number of pairwise prices a barter market of $n$ goods must remember; money cuts these to $n$ prices.',
    },
    {
      kind: 'para',
      text: 'The figure below sets the two worlds side by side. On the left, barter: the weaver offers cloth, the potter wants grain, and the arrows never close into a trade. On the right, money: the weaver sells cloth for rupees to a neighbour who wants it, and pays the potter, who never had to want cloth at all. Notice what money did not do: it wove no cloth and fired no pots. It only removed the need for two wants to coincide — its first and greatest job, with two more counted below.',
    },
    {
      kind: 'figure',
      caption: 'Barter versus money. Left: the weaver offers cloth, but the potter wants grain — the double coincidence fails and no trade happens. Right: with money, the weaver sells cloth to whoever wants it, then pays the potter, who never needed to want cloth at all.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 380" width="100%" role="img" aria-label="Barter versus money: the failed double coincidence, then the money-mediated trade"><text x="210" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Barter: the wants must coincide</text><rect x="56" y="56" width="150" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="131" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">WEAVER</text><text x="131" y="98" text-anchor="middle" font-size="11.5" fill="#64748b">has cloth, wants pots</text><rect x="56" y="258" width="150" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="131" y="282" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">POTTER</text><text x="131" y="300" text-anchor="middle" font-size="11.5" fill="#64748b">has pots, wants grain</text><line x1="86" y1="122" x2="86" y2="250" stroke="#d97706" stroke-width="2"/><polygon points="81,249 91,249 86,258" fill="#d97706"/><text x="96" y="185" font-size="11.5" fill="#1e293b">offers cloth</text><line x1="176" y1="258" x2="176" y2="132" stroke="#dc2626" stroke-width="2"/><polygon points="171,131 181,131 176,122" fill="#dc2626"/><text x="186" y="178" font-size="11.5" fill="#dc2626">wants grain,</text><text x="186" y="194" font-size="11.5" fill="#dc2626">not cloth</text><line x1="170" y1="200" x2="182" y2="212" stroke="#dc2626" stroke-width="2.5"/><line x1="182" y1="200" x2="170" y2="212" stroke="#dc2626" stroke-width="2.5"/><text x="210" y="348" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">No trade — the wants do not coincide</text><line x1="420" y1="50" x2="420" y2="360" stroke="#94a3b8" stroke-width="1.5"/><text x="630" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">With money: two easy trades</text><rect x="476" y="56" width="150" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="551" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">WEAVER</text><text x="551" y="98" text-anchor="middle" font-size="11.5" fill="#64748b">sells cloth for ₹</text><rect x="674" y="56" width="150" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="749" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">NEIGHBOUR</text><text x="749" y="98" text-anchor="middle" font-size="11.5" fill="#64748b">wants cloth, pays ₹</text><text x="650" y="74" text-anchor="middle" font-size="11" fill="#64748b">cloth</text><line x1="626" y1="82" x2="665" y2="82" stroke="#d97706" stroke-width="2"/><polygon points="665,77 665,87 674,82" fill="#d97706"/><line x1="674" y1="106" x2="635" y2="106" stroke="#2563eb" stroke-width="2"/><polygon points="635,101 635,111 626,106" fill="#2563eb"/><text x="650" y="122" text-anchor="middle" font-size="11.5" fill="#1e293b">₹</text><rect x="476" y="258" width="150" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="551" y="282" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">POTTER</text><text x="551" y="300" text-anchor="middle" font-size="11.5" fill="#64748b">sells pots for ₹</text><line x1="530" y1="122" x2="530" y2="250" stroke="#2563eb" stroke-width="2"/><polygon points="525,249 535,249 530,258" fill="#2563eb"/><text x="522" y="186" text-anchor="end" font-size="11.5" fill="#1e293b">pays ₹</text><line x1="572" y1="258" x2="572" y2="132" stroke="#d97706" stroke-width="2"/><polygon points="567,131 577,131 572,122" fill="#d97706"/><text x="582" y="186" font-size="11.5" fill="#1e293b">gets pots</text><text x="630" y="348" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">The potter never needed to want cloth</text></svg>',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Barter', def: 'direct exchange of goods for goods, with no money between the two sides.' },
        { term: 'Double coincidence of wants', def: 'the situation where each trader wants exactly what the other offers; barter\u2019s binding requirement.' },
        { term: 'Medium of exchange', def: 'whatever is generally accepted in payment for goods and services; the job that removes the double coincidence.' },
      ],
    },
    { kind: 'heading', text: 'The Three Functions of Money' },
    {
      kind: 'para',
      text: 'Anything generally accepted in payment for goods and services is serving as the **medium of exchange** — the good that stands in the middle of every trade, so selling and buying no longer need to be the same act. Once the village quotes prices in rupees, the weaver needs one willing buyer of cloth and one willing seller of pots, and the two trades no longer need each other. A ₹10 coin at the chai stall is the same institution in miniature: the stall takes it without asking what you do for a living, sure that everyone else will take it too.',
    },
    {
      kind: 'para',
      text: 'Money\u2019s second job is to be the **unit of account** — the single yardstick in which every price, wage, rent, loan and account is quoted. The dhaba board lists tea at ₹10 and a thali at ₹80; a shopkeeper\u2019s ledger records the day in rupees; chapter 7 measured a nation\u2019s output in crores of rupees. One yardstick makes comparison cheap: a thali weighs against eight teas at a glance. Barter\u2019s ten ratios were ten little yardsticks, none comparable with the rest.',
    },
    {
      kind: 'para',
      text: 'Money\u2019s third job is to be the **store of value** — a bridge that carries purchasing power across time. The salary credited on the first of the month is spent over the next thirty days; between credit and spending it sits as money, holding its power to buy intact. Here the honest caveat cannot be dodged: the bridge holds only while prices are steady. When prices rise, the same note buys a little less each month, and chapter 7\u2019s inflation worry is precisely the worry that money fails this third job.',
    },
    {
      kind: 'para',
      text: 'The three jobs are distinct, and no other asset performs all three at once. A house stores value, but you cannot buy chai with a fraction of a balcony; shares may store value, yet no vegetable cart quotes onions in shares. Money is the most liquid of assets, and liquidity is exactly what the medium of exchange demands. The rupee alone does all three at once.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Money',
      text: '**Money** is said to be anything that is generally accepted as the medium of exchange and that serves at the same time as the unit of account and as a store of value. Thus, an object is money when general acceptance, not its material, does the work.',
    },
    {
      kind: 'para',
      text: 'For example, watch a single ten-rupee coin pass one ordinary morning\u2019s tests:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'as a medium of exchange it buys the vada at the stall before the 8 a.m. train;',
        'as a unit of account its face tells you the vada\u2019s price even when it is not in your pocket;',
        'as a store of value it waits in the jar till Sunday and still buys the vada, if prices have not moved.',
      ],
    },
    {
      kind: 'para',
      text: 'The map below fixes the trio in one picture, with an everyday Indian instance on each branch; every later argument about banks, inflation and policy leans on one of its branches.',
    },
    {
      kind: 'figure',
      caption: 'Money\u2019s three functions as one map: the medium of exchange removes the double coincidence (spend it), the unit of account gives one ₹ yardstick for every price (price with it), and the store of value carries buying power across time (keep it) — eroded by inflation.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 372" width="100%" role="img" aria-label="The three functions of money with an everyday Indian example each"><rect x="280" y="20" width="200" height="58" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.5"/><text x="380" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">MONEY</text><text x="380" y="64" text-anchor="middle" font-size="11" fill="#64748b">generally accepted in payment</text><line x1="380" y1="78" x2="380" y2="204" stroke="#d97706" stroke-width="2"/><line x1="380" y1="160" x2="134" y2="160" stroke="#d97706" stroke-width="2"/><line x1="380" y1="160" x2="626" y2="160" stroke="#d97706" stroke-width="2"/><line x1="134" y1="160" x2="134" y2="204" stroke="#d97706" stroke-width="2"/><line x1="626" y1="160" x2="626" y2="204" stroke="#d97706" stroke-width="2"/><polygon points="129,204 139,204 134,214" fill="#d97706"/><polygon points="375,204 385,204 380,214" fill="#d97706"/><polygon points="621,204 631,204 626,214" fill="#d97706"/><text x="257" y="152" text-anchor="middle" font-size="11.5" fill="#64748b">spend it</text><text x="392" y="130" font-size="11.5" fill="#64748b">price with it</text><text x="503" y="152" text-anchor="middle" font-size="11.5" fill="#64748b">keep it</text><rect x="24" y="214" width="220" height="126" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="134" y="238" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">MEDIUM OF EXCHANGE</text><text x="134" y="258" text-anchor="middle" font-size="11.5" fill="#1e293b">sells cloth for ₹, buys pots</text><text x="134" y="276" text-anchor="middle" font-size="11.5" fill="#1e293b">no double coincidence</text><text x="134" y="298" text-anchor="middle" font-size="11" fill="#059669">the ₹10 coin at the chai stall</text><rect x="270" y="214" width="220" height="126" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="380" y="238" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">UNIT OF ACCOUNT</text><text x="380" y="258" text-anchor="middle" font-size="11.5" fill="#1e293b">one ₹ yardstick for every price</text><text x="380" y="276" text-anchor="middle" font-size="11.5" fill="#1e293b">wages, rent and GDP in ₹</text><text x="380" y="298" text-anchor="middle" font-size="11" fill="#059669">the menu board priced in ₹</text><rect x="516" y="214" width="220" height="126" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="626" y="238" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">STORE OF VALUE</text><text x="626" y="258" text-anchor="middle" font-size="11.5" fill="#1e293b">holds buying power</text><text x="626" y="276" text-anchor="middle" font-size="11.5" fill="#1e293b">till you spend it</text><text x="626" y="298" text-anchor="middle" font-size="11" fill="#059669">salary parked till month-end</text><text x="626" y="316" text-anchor="middle" font-size="11" fill="#dc2626">inflation erodes it</text></svg>',
    },
    {
      kind: 'example',
      title: 'What a year of 6 per cent inflation does to a ₹100 note',
      steps: [
        'Take a basket that costs ₹100 today, and take 6 per cent as an assumed value for the year\u2019s inflation.',
        'Inflate the basket: it costs $100 \\times 1.06 = 106$ rupees a year from now.',
        'Hold the note idle: it still reads ₹100, so it buys $\\frac{100}{1.06} \\approx 94.34$ rupees\u2019 worth of next year\u2019s goods.',
        'So, the idle year cost the holder $100 - 94.34 = 5.66$ rupees of purchasing power.',
        'Hence idle cash is a leaky store of value, and the leak is set by inflation.',
      ],
      answer: 'After a 6 per cent year, ₹100 of idle cash buys about ₹94.34 of today\u2019s goods — a real loss of about ₹5.66.',
    },
    {
      kind: 'derivation',
      title: 'The Real Value of a Note Held Through One Year',
      statement: 'the purchasing power of a fixed rupee sum after one year of inflation',
      steps: [
        {
          label: 'Set up the basket',
          formula: 'P_1 = P_0 \\times (1 + \\pi)',
          explanation: 'let $\\pi$ be the year\u2019s inflation as a fraction; the basket costing $P_0$ today costs $P_1$ next year.',
        },
        {
          label: 'Deflate the note',
          formula: 'V_{real} = \\frac{100}{1 + \\pi}',
          explanation: 'the note still pays ₹100; its real value is what that buys against next year\u2019s prices.',
        },
        {
          label: 'Put in six per cent',
          formula: '\\frac{100}{1.06} \\approx 94.34',
          explanation: 'at 6 per cent, ₹100 of cash shrinks to about ₹94.34 of today\u2019s buying power.',
        },
      ],
      result: 'Idle cash held for a year keeps $\\frac{1}{1+\\pi}$ of its real value — about 94.34 rupees per ₹100 at 6 per cent inflation.',
    },
    {
      kind: 'formula',
      name: 'Real value of a fixed nominal sum',
      latex: 'V_{real} = \\frac{V_{nominal}}{1 + \\pi}',
      note: 'use when a rupee amount sits idle while prices rise; the loss is approximately the inflation rate.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'When Money Stops Storing Value',
      text: 'Money loses its jobs in a fixed order. Inflation first attacks the store of value — each idle rupee buys less month by month. If it turns extreme, sellers stop quoting in the currency and even the medium of exchange fails. Germany in 1923 is the standard classroom case of the edifice giving way in that order. Stable prices are maintenance work on money.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Unit of account', def: 'the single yardstick in which all prices, wages, debts and accounts are quoted.' },
        { term: 'Store of value', def: 'an asset that carries purchasing power from the present into the future.' },
        { term: 'Liquidity', def: 'the ease with which an asset turns into the medium of exchange without loss of value.' },
      ],
    },
    { kind: 'heading', text: 'From Cowries to Clicks: A Short History' },
    {
      kind: 'para',
      text: 'Money was not invented once; it emerged, in many places, out of goods that already traded well. Grain, cattle and cowrie shells all served as **commodity money** because people were already used to wanting them; acceptability arrived before any authority declared it. Cowries are the classic Indian instance: small, glossy, hard to counterfeit, they circulated in Indian markets for centuries. The weaknesses were real: grain spoils, cattle cannot be cut into change, and a shell is only as sound as its supply.',
    },
    {
      kind: 'para',
      text: 'Metal fixed several problems at a stroke. Silver and gold are durable, divisible to the last gram, uniform once refined, and compact enough to carry serious purchasing power. The first metallic money was simply metal weighed at each trade; rulers ended the weighing by stamping lumps into coins of declared weight at royal mints — the stamp guaranteed the coin. Coins were still heavy for large payments, and clipping remained a temptation.',
    },
    {
      kind: 'para',
      text: 'Paper began life as a claim ticket on metal. Merchants deposited gold and silver with keepers — goldsmiths and early banks — and received receipts, which began to circulate in the metal\u2019s place. Early **paper currency** was exactly this: a written claim on metal, convertible on demand. In time states took over the issue of notes, and eventually the link to metal was dropped altogether. A modern note still carries the old vocabulary — the promise to pay — even though what stands behind the promise has changed beyond recognition.',
    },
    {
      kind: 'para',
      text: 'Today most money is not printed at all. It sits as deposits — entries in bank ledgers — and moves by cheque, card and UPI rather than by hand. A payment by phone creates no new kind of money; it moves deposit money faster. Across the whole story, each stage made money less material — cowrie to coin, coin to note, note to ledger entry — while the three functions never changed. The keeper of those entries, the bank, is the next lesson\u2019s subject.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Cowries: India\u2019s Commodity Money',
      text: 'Cowrie shells circulated as money in India for centuries — in village markets and in the paying of rents and tribute. Imported from distant seas, they were hard to counterfeit and their supply stayed tight. They are the textbook reminder that money is a convention that works, not a material that is precious.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Barter: goods trade for goods; no money exists yet.',
        'Commodity money: grain, cattle, cowries price every other good.',
        'Metallic coin: stamped metal of declared weight; durable, uniform, divisible.',
        'Paper as a claim: receipts for metal that circulate in its place.',
        'Fiat currency: state money backed by law and trust, convertible into nothing.',
        'Deposits and electronic money: ledger entries moved by cheque, card and UPI.',
      ],
    },
    {
      kind: 'table',
      caption: 'Four stages of money: what worked and what strained.',
      head: ['Stage', 'Examples', 'Why it worked', 'Where it strained'],
      rows: [
        ['Commodity money', 'grain, cattle, cowries', 'everyone already wanted the good', 'perishable, bulky, hard to divide'],
        ['Metallic coin', 'stamped silver and gold', 'durable, uniform, divisible', 'heavy for large trades'],
        ['Paper as a claim', 'goldsmith receipts', 'light, safe, cheap to carry', 'trusted only while the issuer paid'],
        ['Fiat and deposit money', 'rupee note, bank deposits', 'state guarantee and acceptability', 'fails if trust or prices break'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Commodity money', def: 'money whose material — grain, cattle, shells, metal — is itself valued.' },
        { term: 'Paper currency', def: 'printed notes that began as claims on metal and today are state money.' },
        { term: 'Fiat money', def: 'money accepted because the state declares it legal tender and people trust it.' },
      ],
    },
    { kind: 'heading', text: 'What Makes Money Money' },
    {
      kind: 'para',
      text: 'Strip away the material — shell, silver, paper, ledger entry — and one thread runs through every successful money: acceptability. Each trader takes the rupee because each expects the next trader to take it. Money is a network of mutual expectations, which is another word for trust. This is also why money cannot be decreed into use: a currency people expect others to refuse will be refused, whatever the law says on its face.',
    },
    {
      kind: 'para',
      text: 'In India today the state underwrites those expectations. Pick up a ten-rupee note and read the legend: "I promise to pay the bearer the sum of ten rupees," over the signature of the Reserve Bank of India\u2019s Governor, with the central government\u2019s guarantee beside it. Coins and notes are **legal tender** in India — the law accepts them as final settlement of any debt, and payment in them discharges the obligation. Read the promise honestly: what stands behind it is not metal across a counter but the state\u2019s guarantee, and the network of trust that guarantee supports.',
    },
    {
      kind: 'para',
      text: 'Money that rests on law and trust rather than precious content is **fiat money**. The paper and ink in a ₹10 note cost a small fraction of what the note buys; the difference is entirely the guarantee and the convention. Fiat money is efficient — its supply need not depend on metal discoveries — but its value stands on nothing but maintained trust. A state that lets its money lose value is spending down the very trust its money is made of.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Functions and Forms Are Not the Same',
      text: 'Exam-style questions love this distinction. The three functions — medium of exchange, unit of account, store of value — are jobs any successful money performs. Commodity money, coin, paper currency and fiat money are forms it has taken across history. Decide which side of the line a question stands on before answering.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Legal tender', def: 'money the law accepts as final settlement of debts; it must be accepted for payment within the country.' },
      ],
    },
    { kind: 'heading', text: 'Narrow and Broad Money: An Honest Preview' },
    {
      kind: 'para',
      text: 'How much money is there in India? The honest answer starts with: it depends what you count. Count only the currency — notes and coins held outside the banks — and you are measuring **narrow money**: the money in pockets, tills and cash boxes. Add the balances sitting in bank accounts, spendable by cheque and transfer, and you are measuring **broad money**. The two differ enormously: rent, salaries, taxes and business deals move deposits from ledger to ledger and never touch a note.',
    },
    {
      kind: 'para',
      text: 'Why bother with two measures? Because the gap between them is a clue to what banks do. Deposits far exceed currency, and the next lesson shows why: banks create deposits as they lend. Official measures run from narrow M1 to broad M3, but their definitions and management belong to the banking book and to Monetary Economics. Here we need only the paragraph — currency with the public is narrow money, currency plus deposits is broad — and the curiosity to follow the deposits into a bank.',
    },
    {
      kind: 'table',
      caption: 'Narrow versus broad money, the two-measure preview.',
      head: ['Measure', 'What it counts', 'Everyday instance'],
      rows: [
        ['Narrow money', 'currency with the public — notes and coins outside the banks', 'notes in a shopkeeper\u2019s till at closing'],
        ['Broad money', 'narrow money plus deposits held with banks', 'the balance a family pays rent from by transfer'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Narrow money', def: 'currency — notes and coins — held outside the banks, with the public.' },
        { term: 'Broad money', def: 'narrow money plus deposits held with banks, spendable by cheque and transfer.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The potter refuses the weaver\u2019s cloth because he wants grain this week. The lesson this illustrates is that barter requires:',
          options: [
            'a double coincidence of wants on both sides of the trade',
            'at least one trader willing to accept money',
            'the two goods to weigh the same',
            'a government to set the exchange ratio',
          ],
          answer: 0,
          explain: 'Barter exchanges goods for goods, so each side must want exactly what the other offers — two coincidences at once. No money exists yet to be accepted, weight is irrelevant, and barter runs without any official ratio.',
        },
        {
          q: 'A dhaba board reads "Tea ₹10". Money is here performing which function?',
          options: ['medium of exchange', 'unit of account', 'store of value', 'legal tender'],
          answer: 1,
          explain: 'Quoting every dish in rupees makes the rupee the common yardstick — the unit of account. Exchange happens when you pay, storing when the dhaba keeps the note, and legal tender is a status, not a function.',
        },
        {
          q: 'Which of these is NOT one of the three functions of money?',
          options: ['medium of exchange', 'unit of account', 'store of value', 'source of tax revenue'],
          answer: 3,
          explain: 'The classical trio is medium of exchange, unit of account and store of value. Governments tax in money, but raising revenue is the state\u2019s use of money, not a job money performs in exchange.',
        },
        {
          q: 'Prices rise 10 per cent over a year. Roughly how much does a ₹100 note kept idle buy at the end, measured in today\u2019s prices?',
          options: ['₹110', '₹100', 'about ₹91', 'about ₹90'],
          answer: 2,
          explain: 'The note is fixed at ₹100 while prices multiply by 1.10, so it buys $\\frac{100}{1.10} \\approx 91$ of today\u2019s goods. ₹110 and ₹100 forget the price rise; ₹90 rounds the wrong side of the exact ₹90.9.',
        },
        {
          q: 'Today\u2019s ten-rupee note is money chiefly because:',
          options: [
            'it can be swapped for silver at the Reserve Bank',
            'it is legal tender and generally accepted in payment',
            'its paper and ink cost ten rupees to produce',
            'shopkeepers sign private contracts to take it',
          ],
          answer: 1,
          explain: 'Modern currency is fiat money: legal tender, guaranteed by the state, accepted because everyone expects everyone else to accept it. No metal backs the promise, the note costs far less than its face to print, and acceptance rests on law and custom.',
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
              q: 'A barter market has 6 goods. How many exchange ratios must its traders remember, and how many prices would money quote instead?',
              solution: [
                'Take $n = 6$ goods and count the pairs.',
                'Split the count: $\\frac{6 \\times 5}{2} = 15$ exchange ratios.',
                'With money, every good needs one rupee price: 6 prices.',
                'See the figure below: 15 pairs become 6 spokes.',
                'Hence money replaces 15 ratios with 6 prices.',
              ],
              answer: '15 exchange ratios; 6 money prices.',
              figures: [
                {
                  caption: 'Six goods need all fifteen pairwise ratios under barter; with money quoting every good once, six prices around a single ₹ node suffice.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 220" width="100%" role="img" aria-label="Six goods under barter need fifteen pairwise ratios; under money, six prices around one rupee node"><text x="120" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Barter: 6 goods</text><text x="360" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">With money: 6 prices</text><line x1="120" y1="50" x2="68" y2="80" stroke="#d97706" stroke-width="1.2"/><line x1="120" y1="50" x2="68" y2="140" stroke="#d97706" stroke-width="1.2"/><line x1="120" y1="50" x2="120" y2="170" stroke="#d97706" stroke-width="1.2"/><line x1="120" y1="50" x2="172" y2="140" stroke="#d97706" stroke-width="1.2"/><line x1="120" y1="50" x2="172" y2="80" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="80" x2="68" y2="140" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="80" x2="120" y2="170" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="80" x2="172" y2="140" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="80" x2="172" y2="80" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="140" x2="120" y2="170" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="140" x2="172" y2="140" stroke="#d97706" stroke-width="1.2"/><line x1="68" y1="140" x2="172" y2="80" stroke="#d97706" stroke-width="1.2"/><line x1="120" y1="170" x2="172" y2="140" stroke="#d97706" stroke-width="1.2"/><line x1="120" y1="170" x2="172" y2="80" stroke="#d97706" stroke-width="1.2"/><line x1="172" y1="140" x2="172" y2="80" stroke="#d97706" stroke-width="1.2"/><circle cx="120" cy="50" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="68" cy="80" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="68" cy="140" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="120" cy="170" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="172" cy="140" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="172" cy="80" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><line x1="360" y1="110" x2="360" y2="50" stroke="#d97706" stroke-width="1.5"/><line x1="360" y1="110" x2="308" y2="80" stroke="#d97706" stroke-width="1.5"/><line x1="360" y1="110" x2="308" y2="140" stroke="#d97706" stroke-width="1.5"/><line x1="360" y1="110" x2="360" y2="170" stroke="#d97706" stroke-width="1.5"/><line x1="360" y1="110" x2="412" y2="140" stroke="#d97706" stroke-width="1.5"/><line x1="360" y1="110" x2="412" y2="80" stroke="#d97706" stroke-width="1.5"/><circle cx="360" cy="110" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="360" y="116" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">₹</text><circle cx="360" cy="50" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="308" cy="80" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="308" cy="140" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="360" cy="170" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="412" cy="140" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><circle cx="412" cy="80" r="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="120" y="204" text-anchor="middle" font-size="11" fill="#64748b">15 pairwise ratios</text><text x="360" y="204" text-anchor="middle" font-size="11" fill="#64748b">one ₹ price per good</text></svg>',
                },
              ],
            },
            {
              q: 'Name money\u2019s three functions, and give a one-line Indian example of each.',
              solution: [
                'Recall the trio: medium of exchange, unit of account, store of value.',
                'Medium of exchange: the ₹10 coin buys the vada at the stall.',
                'Unit of account: the dhaba board quotes tea at ₹10.',
                'Store of value: the salary waits in the account until month-end spending.',
                'Hence each function has an everyday instance.',
              ],
              answer: 'medium of exchange, unit of account and store of value, with a daily-life example for each.',
            },
            {
              q: 'A ₹500 note is kept idle for a year in which prices rise 4 per cent. Find its purchasing power at year-end, measured in today\u2019s prices, to the nearest rupee.',
              solution: [
                'Take $\\pi = 0.04$ as the assumed inflation for the year.',
                'Split nominal from real: real value is $\\frac{500}{1.04}$.',
                'Compute: $\\frac{500}{1.04} \\approx 480.77$, so about ₹481.',
                'So, the idle year cost about ₹19 of purchasing power.',
                'Hence the note ends the year worth about ₹481 in today\u2019s goods.',
              ],
              answer: 'about ₹481 of today\u2019s purchasing power (₹500 ÷ 1.04 ≈ 480.77).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A village barter economy lists 40 goods. Compare the number of pairwise ratios under barter with the number of prices under money, and state the saving.',
              solution: [
                'Take $n = 40$ goods.',
                'Split the pairs: $\\frac{40 \\times 39}{2} = 780$ ratios under barter.',
                'Count the money prices: 40, one per good.',
                'Now, take the difference: $780 - 40 = 740$ fewer quotations to carry.',
                'Hence money saves 740 quotes in this village.',
              ],
              answer: 'barter needs 780 ratios, money needs 40 prices — a saving of 740.',
            },
            {
              q: 'Prices double in one year. What happens to the real value of idle cash, and which function of money fails first?',
              solution: [
                'Take $\\pi = 1.00$, so prices multiply by 2 through the year.',
                'Deflate a fixed note: $\\frac{100}{2} = 50$ — half its goods.',
                'So, idle cash loses half its purchasing power in the year.',
                'Now, order the failure: the store of value fails first, since holding cash becomes costly at once.',
                'Hence real value halves and the store-of-value function breaks first.',
              ],
              answer: 'real value halves; the store-of-value function fails first.',
            },
            {
              q: 'Read the legend on a ten-rupee note: "I promise to pay the bearer the sum of ten rupees." What actually backs this promise today, and why does the note still work as money?',
              solution: [
                'Recall what fiat money means: no metal is promised across any counter.',
                'Take the backing to be the state\u2019s guarantee — legal tender, final settlement of debts.',
                'Add the network: each trader takes the note because every other trader is expected to.',
                'So, the promise is honoured by general acceptability upheld in law, not by paying silver.',
                'Hence the note works as money through legal tender status and trust.',
              ],
              answer: 'the state\u2019s legal-tender guarantee and general acceptability, not metal, back the promise.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-banks-first-pass',
  number: '8.2',
  title: 'The Bank\u2019s First Pass',
  concepts: [
    'financial intermediary',
    'deposits, loans and the balance sheet',
    'reserve ratio',
    'credit creation',
    'deposit multiplier as a ceiling',
    'bank run',
    'lender of last resort',
  ],
  objectives: [
    'Draw and balance a one-line bank ledger with deposits on one side and reserves plus loans on the other',
    'Work one full round of credit creation with a 10 per cent reserve ratio and state the 1 ÷ 0.1 = 10 multiplier as a theoretical ceiling',
    'Explain precisely why a bank run is possible even at a sound bank, and why it is self-fulfilling',
    'Say why banks keep reserves and why the Reserve Bank of India stands behind them as lender of last resort',
  ],
  prerequisites: ['fecon-moneys-functions', 'fecon-the-agent-register'],
  blocks: [
    {
      kind: 'para',
      text: 'The last lesson ended with money parked in a bank account, and that is where most money now lives. A payment by UPI does not carry a note across town; it adjusts two entries in two bank ledgers. So the next question is forced upon us: what is a bank? The honest first pass says a bank is not a warehouse. It does not stack your money in a vault and guard it. What it actually does is subtler, and the whole shape of modern finance — its power and its fragility — follows from the subtlety.',
    },
    {
      kind: 'para',
      text: 'The plan: first the bank as a go-between that borrows from many and lends to many, with the ledger always balancing. Then one round of what bankers call credit creation, worked in plain numbers, with the famous ten-times ceiling stated honestly rather than derived — the full geometric series belongs to the banking book. Then why a run happens, and finally the quiet machinery, reserves and a lender of last resort, that keeps runs from starting. The full register of institutions arrives in the next lesson.',
    },
    { kind: 'heading', text: 'The Bank as an Intermediary' },
    {
      kind: 'para',
      text: 'A bank is a **financial intermediary**: an institution that stands between many small lenders and many borrowers, borrowing from the first group to lend to the second. When you deposit money you are not storing it — you are lending it to the bank, on a promise of repayment whenever you ask. The deposit is therefore the bank\u2019s liability, a debt it owes you. The loans the bank makes are its assets: the borrowers\u2019 promises to repay, with interest. Nothing is stacked in a vault; only a working fraction sits ready in the till.',
    },
    {
      kind: 'para',
      text: 'Walk the counter with real numbers. A hundred depositors leave ₹10 each with a small bank — ₹1,000 of deposits, which are a hundred small loans to the bank. The banker keeps ₹100 as reserves — cash in the till — and lends ₹900 to a shopkeeper buying stock. The bank now owes ₹1,000 and owns ₹100 of reserves plus ₹900 of promises to repay. Both sides balance at ₹1,000, as the ledger in the figure below shows, and the banker earns the margin between the interest paid on deposits and the interest earned on loans.',
    },
    {
      kind: 'figure',
      caption: 'The bank\u2019s ledger the moment the first ₹1,000 deposit lands. The liability side owes depositors ₹1,000; the asset side owns ₹100 of reserves and ₹900 of loans. Both sides balance, and the bar widths are drawn to scale (₹1,000 : ₹900 : ₹100).',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 352" width="100%" role="img" aria-label="Bank balance sheet: deposits of one thousand rupees equal reserves of one hundred plus loans of nine hundred"><text x="380" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">The ledger of a small bank after its first deposit</text><rect x="80" y="56" width="600" height="244" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/><text x="230" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">LIABILITIES — what it owes</text><text x="570" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">ASSETS — what it owns</text><line x1="80" y1="96" x2="680" y2="96" stroke="#2563eb" stroke-width="2"/><line x1="380" y1="96" x2="380" y2="300" stroke="#2563eb" stroke-width="2"/><text x="230" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Deposits — ₹1,000</text><rect x="110" y="132" width="240" height="44" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><text x="230" y="150" text-anchor="middle" font-size="11" fill="#64748b">borrowed from</text><text x="230" y="168" text-anchor="middle" font-size="11.5" fill="#1e293b">many depositors</text><text x="230" y="208" text-anchor="middle" font-size="11" fill="#64748b">each deposit is a loan to the bank</text><text x="230" y="230" text-anchor="middle" font-size="11" fill="#64748b">repayable whenever the depositor asks</text><text x="230" y="266" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">total ₹1,000</text><text x="513" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Loans — ₹900</text><rect x="405" y="132" width="216" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="513" y="150" text-anchor="middle" font-size="11" fill="#64748b">lent onward to</text><text x="513" y="168" text-anchor="middle" font-size="11.5" fill="#1e293b">many borrowers</text><text x="513" y="208" text-anchor="middle" font-size="11" fill="#64748b">all bar widths to scale (₹1,000 : ₹900 : ₹100)</text><text x="513" y="244" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Reserves — ₹100</text><rect x="405" y="254" width="24" height="40" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><text x="439" y="272" font-size="11.5" fill="#1e293b">kept in the till</text><text x="439" y="290" font-size="11.5" fill="#1e293b">and with the central bank</text><rect x="140" y="304" width="480" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="380" y="330" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">₹1,000 owed = ₹100 reserves + ₹900 loans</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Financial Intermediary',
      text: 'A **financial intermediary** is said to be an institution that borrows from many lenders and lends to many borrowers, matching the two sides in size and in term. Thus, the intermediary\u2019s ledger balances by construction: what it owes to depositors equals what it owns in reserves and loans.',
    },
    {
      kind: 'para',
      text: 'For example, follow one thousand rupees through a single day at a small bank:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'by morning, a hundred depositors have left ₹10 each with the bank — a hundred small loans to it;',
        'by noon, the bank has lent ₹900 of the total to a shopkeeper buying stock — one loan out;',
        'by evening, the shopkeeper\u2019s suppliers have banked their sales, and the money is already walking back through the door.',
      ],
    },
    {
      kind: 'para',
      text: 'Read the ledger slowly, because every later idea hangs on it. The liability side is repayable on demand — any depositor can walk in tomorrow. The asset side is repayable over years — the shopkeeper\u2019s loan runs its course. The bank has borrowed short and lent long, and that mismatch is not an accident of bad management; it is the very service the bank sells. Depositors get instant access and interest too, and borrowers get time. The price of that service appears later in this lesson, and it is not zero.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Financial intermediary', def: 'an institution that borrows from many small savers and lends to many borrowers, standing between the two sides.' },
        { term: 'Deposit', def: 'money placed with a bank; legally a loan the depositor makes to the bank, repayable on demand.' },
        { term: 'Loan', def: 'money the bank lends out for a term at interest; the borrower\u2019s promise to repay is the bank\u2019s asset.' },
        { term: 'Balance sheet', def: 'the two-column ledger of what an institution owns (assets) and owes (liabilities); the two sides always balance.' },
      ],
    },
    { kind: 'heading', text: 'One Round of Credit Creation' },
    {
      kind: 'para',
      text: 'Now the surprise. The shopkeeper did not borrow ₹900 to keep it in a drawer; she borrowed to spend it — on stock from a wholesaler. And the wholesaler does not keep cash in a drawer either; the payment lands in her own bank account. Whether at this bank or another one, the ₹900 returns to the banking system as a fresh deposit. The money the bank lent out comes walking back through the front door, ready to be lent again.',
    },
    {
      kind: 'para',
      text: 'The returning ₹900 is treated exactly like the first deposit: keep a tenth — ₹90 — as reserves, and lend ₹810 onward. That ₹810 is spent too, and comes back; keep ₹81, lend ₹729; and so on. Each round keeps a tenth and passes on nine-tenths, so deposits in the system climb — ₹1,000, then ₹1,900, then ₹2,710 — while each new addition shrinks. One honest note belongs here: no single bank can do this alone, because its lending drains into other banks. **Credit creation** is a property of the system, not of one clever cashier.',
    },
    {
      kind: 'para',
      text: 'The figure below shows the shrinking rounds — ₹900, ₹810, ₹729 — each bar split into the reserve sliver kept back and the loan passed on. The bars shrink by a tenth each round, and the running total of deposits climbs toward, and never passes, a ceiling.',
    },
    {
      kind: 'figure',
      caption: 'Credit creation round by round at a 10 per cent reserve ratio: each arriving deposit — ₹900, ₹810, ₹729 — is split into a reserve sliver kept back and a loan passed on. The additions shrink by a tenth each round, and the running total of deposits converges on the ₹10,000 ceiling.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="100%" role="img" aria-label="Credit creation rounds with a ten per cent reserve ratio, converging on the ten thousand rupee ceiling"><text x="400" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Each round: a tenth is kept, nine-tenths lent on</text><rect x="430" y="52" width="16" height="16" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><text x="452" y="65" font-size="11" fill="#1e293b">reserve kept (10%)</text><rect x="580" y="52" width="16" height="16" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="602" y="65" font-size="11" fill="#1e293b">lent on (90%)</text><line x1="70" y1="60" x2="70" y2="340" stroke="#1e293b" stroke-width="1.5"/><line x1="70" y1="340" x2="730" y2="340" stroke="#1e293b" stroke-width="1.5"/><text transform="translate(28,200) rotate(-90)" text-anchor="middle" font-size="11" fill="#64748b">deposit arriving (₹)</text><text x="126" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹900</text><rect x="90" y="100" width="72" height="24" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="90" y="124" width="72" height="216" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="126" y="240" text-anchor="middle" font-size="11" fill="#1e293b">lends ₹810</text><text x="232" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹810</text><rect x="196" y="124" width="72" height="22" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="196" y="146" width="72" height="194" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="232" y="244" text-anchor="middle" font-size="11" fill="#1e293b">lends ₹729</text><text x="338" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹729</text><rect x="302" y="146" width="72" height="19" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="302" y="165" width="72" height="175" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="338" y="252" text-anchor="middle" font-size="11" fill="#1e293b">lends ₹656</text><text x="444" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹656</text><rect x="408" y="165" width="72" height="17" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="408" y="182" width="72" height="158" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="444" y="262" text-anchor="middle" font-size="11" fill="#1e293b">lends ₹590</text><text x="550" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹590</text><rect x="514" y="182" width="72" height="16" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="514" y="198" width="72" height="142" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="550" y="274" text-anchor="middle" font-size="11" fill="#1e293b">lends ₹531</text><text x="656" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹531</text><rect x="620" y="198" width="72" height="14" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="620" y="212" width="72" height="128" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="656" y="282" text-anchor="middle" font-size="11" fill="#1e293b">lends ₹478</text><text x="126" y="358" text-anchor="middle" font-size="11" fill="#64748b">round 1</text><text x="232" y="358" text-anchor="middle" font-size="11" fill="#64748b">round 2</text><text x="338" y="358" text-anchor="middle" font-size="11" fill="#64748b">round 3</text><text x="444" y="358" text-anchor="middle" font-size="11" fill="#64748b">round 4</text><text x="550" y="358" text-anchor="middle" font-size="11" fill="#64748b">round 5</text><text x="656" y="358" text-anchor="middle" font-size="11" fill="#64748b">round 6</text><text x="400" y="386" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">deposits pile up: ₹1,000 + ₹900 + ₹810 + ₹729 + …</text><text x="400" y="408" text-anchor="middle" font-size="12" fill="#059669">the total converges on the ₹10,000 ceiling — 1 ÷ 0.1 = 10 times the seed</text></svg>',
    },
    {
      kind: 'example',
      title: 'One full round of credit creation in plain numbers',
      steps: [
        'Take a fresh deposit of ₹1,000 and a reserve ratio of 10 per cent, as assumed values.',
        'Split the deposit: reserves $= 0.10 \\times 1000 = 100$ rupees stay in the till.',
        'Lend the rest: the bank hands ₹900 to a borrower — a shopkeeper buying stock.',
        'Now, the shopkeeper pays the ₹900 to a wholesaler, who banks it: system deposits rise by ₹900.',
        'Split again: reserves $= 0.10 \\times 900 = 90$, and ₹810 is lendable.',
        'Hence one round has turned ₹1,000 of deposits into ₹1,900, and the next round starts with ₹810.',
      ],
      answer: 'After one full round: deposits ₹1,900, reserves ₹190 in total, next loan ₹810.',
    },
    {
      kind: 'derivation',
      title: 'The Lendable Amount in Each Round',
      statement: 'how the amount lent in each round follows from the seed deposit and the reserve ratio',
      steps: [
        {
          label: 'Start with the seed',
          formula: 'D_0 = 1000',
          explanation: 'a first depositor brings ₹1,000 into the system.',
        },
        {
          label: 'Lend nine-tenths',
          formula: 'L_1 = 1000 \\times 0.9 = 900',
          explanation: 'the bank keeps a tenth as reserves and lends the rest.',
        },
        {
          label: 'Repeat on the return',
          formula: 'L_2 = 900 \\times 0.9 = 810',
          explanation: 'the ₹900 is spent, returns as a deposit, and nine-tenths is lent again.',
        },
        {
          label: 'Spot the pattern',
          formula: 'L_k = 1000 \\times 0.9^k',
          explanation: 'each round multiplies by the same re-lent fraction, so the loans shrink geometrically.',
        },
      ],
      result: 'Round $k$ lends $1000 \\times 0.9^k$ rupees: the rounds shrink toward zero, which is why the total deposits settle at a ceiling instead of growing without end.',
    },
    {
      kind: 'derivation',
      title: 'Watching the Ceiling Approach',
      statement: 'how the running total of deposits creeps toward its ceiling',
      steps: [
        {
          label: 'Add the first return',
          formula: '1000 + 900 = 1900',
          explanation: 'the seed plus the first returning deposit.',
        },
        {
          label: 'Add the second',
          formula: '1900 + 810 = 2710',
          explanation: 'the second return is smaller, because a tenth was kept back each time.',
        },
        {
          label: 'Add two more',
          formula: '2710 + 729 + 656.10 = 4095.10',
          explanation: 'after five rounds the deposits stand at ₹4,095.10 — still well short of the ceiling.',
        },
        {
          label: 'Compare with the ceiling',
          formula: '10000 - 4095.10 = 5904.90',
          explanation: 'more than half the ceiling is still to come, and every later round adds less.',
        },
      ],
      result: 'The running total $1000 + 900 + 810 + 729 + 656.10$ reaches $4095.10$ after five rounds and approaches, but never passes, $10000$.',
    },
    {
      kind: 'equation',
      latex: 'D_{total} = D_0 \\times \\frac{1}{r} = 1000 \\times \\frac{1}{0.1} = 10000',
      note: 'the deposit ceiling, stated as a result — the geometric-series derivation belongs to the banking book.',
    },
    {
      kind: 'formula',
      name: 'Reserve held from a deposit',
      latex: 'R = r \\times D',
      note: '$r$ is the reserve ratio as a fraction; with $r = 0.1$, a ₹1,000 deposit keeps ₹100 and can lend ₹900.',
    },
    {
      kind: 'formula',
      name: 'Deposit multiplier (theoretical ceiling)',
      latex: '\\frac{1}{r}',
      note: 'stated here, not derived: with $r = 0.1$ the multiplier is 10; the banking book derives it.',
    },
    {
      kind: 'formula',
      name: 'Ceiling on total deposits',
      latex: 'D_{total} = D_0 \\times \\frac{1}{r}',
      note: 'a ₹1,000 seed with a 10 per cent ratio can support at most ₹10,000 of deposits.',
    },
    {
      kind: 'para',
      text: 'Where does the climb stop? The famous answer, stated here and derived in the banking book, is a ceiling of ten times the first deposit. The fraction $1 \\div 0.1 = 10$ is the **deposit multiplier**, and ₹1,000 × 10 = ₹10,000 is the most deposits the system can carry on that seed. The word ceiling deserves respect. Real banking leaks: some money is held as cash and never returns to a bank; cautious banks keep more than a tenth; borrowers repay. The practical multiplier falls short of ten, which is exactly why we call ten a theoretical ceiling and not a forecast.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Money Is Born in a Ledger',
      text: 'When the bank lends ₹900, it writes the loan as an asset and a matching deposit as a liability — and the money the public can spend has grown by ₹900 without a single note being printed. The process also runs in reverse: repaying a loan destroys deposit money. In a modern economy, most money is not printed; it is lent into existence.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Reserves', def: 'the fraction of deposits a bank keeps as ready cash and balances, not lent out.' },
        { term: 'Reserve ratio', def: 'reserves held as a fraction of deposits, such as 10 per cent.' },
        { term: 'Credit creation', def: 'the process by which banking-system deposits multiply as loans are spent and re-deposited.' },
        { term: 'Deposit multiplier', def: 'one divided by the reserve ratio: the theoretical ceiling on deposits per rupee of initial deposit.' },
      ],
    },
    { kind: 'heading', text: 'Why a Run Happens' },
    {
      kind: 'para',
      text: 'Return to the ledger\u2019s mismatch. Deposits are repayable on demand; loans are repayable over years. On any ordinary day only a trickle of depositors actually ask for cash, and ₹100 of reserves easily covers the trickle — that is precisely why keeping a tenth seemed safe in the first place. But "on demand" is a promise made to everyone at once, and the loans cannot be recalled on demand. The money is not missing; it is out working as houses, machines and shop stock.',
    },
    {
      kind: 'para',
      text: 'Suppose, then, that a rumour moves the depositors. Nothing about the bank has changed — the loans are sound and the ledger balances — but half the depositors arrive in one morning wanting cash. The till holds ₹100. The first in the queue are paid in full; the rest are told to wait on loans that mature over years. Being first suddenly matters, and everyone can see it. A **bank run** is a race that every depositor joins for perfectly rational reasons.',
    },
    {
      kind: 'example',
      title: 'Half the depositors at the door',
      steps: [
        'Take the same bank: deposits ₹1,000, reserves ₹100, loans ₹900, all sound.',
        'Suppose a rumour spreads and depositors holding ₹500 demand cash the same morning.',
        'Pay out till cash: the bank can hand over ₹100 at once, because ₹100 is all the liquid money it holds.',
        'So, the gap is $500 - 100 = 400$ rupees, even though the bank is perfectly solvent.',
        'Call in loans? the ₹900 is out as contracts — houses, machines, stock — repayable over years, not this morning.',
        'Hence the queue pays whoever comes first, and the fear that makes everyone come first is exactly what empties the till.',
      ],
      answer: 'The bank can pay ₹100 at once; the ₹400 gap is a liquidity gap, not a solvency gap.',
    },
    {
      kind: 'para',
      text: 'The cruel logic is that the run fulfils its own prophecy. The bank was solvent; the fear of illiquidity made it illiquid. Worse, in a panic the rumour spreads to banks that never lent a careless rupee, because depositors cannot tell the difference in time. This is why society does not leave banking stability to hope — which brings us to the prudential seed.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Run Is Not a Verdict',
      text: 'A bank run proves only that depositors feared the bank could not pay — not that the bank was badly run. Sound banks fail runs; failed banks cause runs; from outside the queue the two look identical. That is why the answer to runs is backstops and honest supervision, not merely better banks.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Bank run', def: 'a situation in which depositors, fearing the bank cannot pay, all demand their money at once — and so make the fear true.' },
        { term: 'Solvent', def: 'able to pay all debts if given time to collect on assets; contrast liquid, meaning able to pay at once.' },
      ],
    },
    { kind: 'heading', text: 'The Prudential Seed: Reserves and the Lender of Last Resort' },
    {
      kind: 'para',
      text: 'Why does a bank keep reserves at all? Because the daily flows are lumpy and unpredictable: today deposits arrive faster than withdrawals, tomorrow the reverse. Reserves are the working buffer that absorbs the swings. Why keep only a fraction? Because cash in the till earns nothing while loans earn interest, and every rupee parked is a rupee idle. The reserve fraction is a judgement — in practice, a rule — and prudence sets its floor.',
    },
    {
      kind: 'para',
      text: 'If reserves can run out, the system needs a backstop, and the backstop has a name: the **lender of last resort** — the bank for banks, which lends freely to sound institutions when panic, not failure, is the problem. In India that role belongs to the Reserve Bank of India, the head of the banking system. The RBI can supply the cash a run demands, against good collateral, and the mere knowledge that it can and will is often enough to quiet a queue before it forms. Around that core — reserve rules, inspection, deposit insurance — a whole register of institutions and tools has grown, and the next lesson owns that register in full.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Goldsmith\u2019s Discovery',
      text: 'Early London goldsmiths kept depositors\u2019 gold in strongrooms and issued receipts for it. They noticed two things: depositors rarely all came at once, and the receipts circulated as money without the gold ever moving. So they began lending out the idle gold — the ancestor of the reserve ratio, and the beginning of modern banking.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Watch the Seed and the Ratio',
      text: 'Exam-style credit-creation questions nearly always give a fresh deposit and a reserve ratio and ask for the first-round split and the ceiling. Check which number the multiplier applies to: the ceiling is the seed deposit times 1 ÷ r — ₹1,000 at 10 per cent gives ₹10,000 — not the first loan of ₹900 multiplied by anything. And label the ceiling theoretical; examiners reward the honesty.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Lender of last resort', def: 'the authority that lends to sound banks when panic, not failure, threatens them; in India, the Reserve Bank of India.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A bank is best described as:',
          options: [
            'a warehouse that keeps depositors\u2019 cash untouched in a vault',
            'a financial intermediary that borrows from many and lends to many',
            'an institution that prints the country\u2019s notes and coins',
            'a broker that only introduces savers to borrowers without touching funds',
          ],
          answer: 1,
          explain: 'The bank borrows — deposits are loans to it — and lends on, which is what an intermediary does. It does not store cash untouched, since it lends most of it; printing currency is the central bank\u2019s job, not a commercial bank\u2019s; and unlike a broker it takes the money onto its own ledger, which is why its ledger can fail.',
        },
        {
          q: 'Deposits are ₹1,000 and the reserve ratio is 10 per cent. The first round keeps and lends, respectively:',
          options: ['₹100 and ₹900', '₹900 and ₹100', '₹1,000 and nothing', '₹10 and ₹990'],
          answer: 0,
          explain: 'Reserves are the ratio times deposits: $0.10 \\times 1000 = 100$ rupees kept, so the lendable remainder is ₹900. ₹900 and ₹100 inverts the ratio; lending nothing happens only at a 100 per cent ratio; ₹10 kept would be a 1 per cent ratio.',
        },
        {
          q: 'The ₹900 loaned out comes back to the banking system because:',
          options: [
            'the borrower spends it and the receivers bank their receipts',
            'the Reserve Bank of India prints ₹900 to replace it',
            'the bank must by law recall its loans every week',
            'interest payments return the full amount at once',
          ],
          answer: 0,
          explain: 'Loans are taken to spend; whoever receives the spending deposits it, and system deposits rise. No new notes are printed, recall is not automatic, and interest returns only gradually — the return that matters here is the spending itself.',
        },
        {
          q: 'With a reserve ratio of 10 per cent, the theoretical ceiling on total deposits from a fresh ₹1,000 deposit is:',
          options: ['₹1,100', '₹2,000', '₹9,000', '₹10,000'],
          answer: 3,
          explain: 'The multiplier is 1 ÷ 0.1 = 10, so deposits can reach ₹1,000 × 10 = ₹10,000 at the ceiling. ₹1,100 is only the seed plus one round of reserves; ₹2,000 is roughly the first two deposits; ₹9,000 is the total of loans, not deposits, at the ceiling.',
        },
        {
          q: 'A bank run is possible because:',
          options: [
            'banks secretly spend deposits on their own premises',
            'deposits are repayable on demand while the money is tied up in loans for years',
            'the Reserve Bank of India withdraws reserves without notice',
            'notes lose their legal tender status in a panic',
          ],
          answer: 1,
          explain: 'The promise structure creates the gap: everyone can demand cash at once, but only a fraction is liquid, because the rest is out working as loans. Runs are not about fraud or lost legal tender status, and the RBI exists precisely to backstop banks, not to abandon them.',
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
              q: 'A fresh deposit of ₹2,000 arrives at a bank keeping a 10 per cent reserve ratio. Find the first-round reserve and loan, and the second-round numbers when the loan returns.',
              solution: [
                'Take the reserve ratio as $0.10$ and the deposit as ₹2,000.',
                'Split the deposit: reserves $= 0.10 \\times 2000 = 200$, so ₹200 is kept.',
                'Lend the rest: $2000 - 200 = 1800$, so ₹1,800 goes to borrowers.',
                'Now, the ₹1,800 is spent and returns as a deposit — see the figure below for the two rounds.',
                'Split again: reserves $= 0.10 \\times 1800 = 180$, and $1800 - 180 = 1620$ is lent on.',
                'Hence round one keeps ₹200 and lends ₹1,800; round two keeps ₹180 and lends ₹1,620.',
              ],
              answer: 'First round ₹200 kept, ₹1,800 lent; second round ₹180 kept, ₹1,620 lent.',
              figures: [
                {
                  caption: 'A ₹2,000 deposit at a 10 per cent reserve ratio: the first round keeps ₹200 and lends ₹1,800; the returning ₹1,800 keeps ₹180 and lends ₹1,620.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 240" width="100%" role="img" aria-label="Two rounds of a two thousand rupee deposit at a ten per cent reserve ratio"><line x1="50" y1="200" x2="360" y2="200" stroke="#1e293b" stroke-width="1.5"/><text x="110" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">deposit ₹2,000</text><rect x="70" y="40" width="80" height="16" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="70" y="56" width="80" height="144" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="110" y="136" text-anchor="middle" font-size="11" fill="#1e293b">loan ₹1,800</text><text x="158" y="52" font-size="11" fill="#7c3aed">reserve ₹200</text><text x="205" y="92" text-anchor="middle" font-size="10.5" fill="#64748b">spent and re-deposited</text><line x1="155" y1="100" x2="255" y2="100" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5,4"/><polygon points="246,95 246,105 255,100" fill="#d97706"/><text x="300" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">returns ₹1,800</text><rect x="260" y="56" width="80" height="14" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><rect x="260" y="70" width="80" height="130" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="300" y="140" text-anchor="middle" font-size="11" fill="#1e293b">loan ₹1,620</text><text x="348" y="64" font-size="11" fill="#7c3aed">reserve ₹180</text><text x="205" y="224" text-anchor="middle" font-size="11" fill="#64748b">each round passes on nine-tenths</text></svg>',
                },
              ],
            },
            {
              q: 'A banking system keeps a 20 per cent reserve ratio. Find the deposit multiplier and the ceiling on total deposits from a fresh ₹1,000 deposit.',
              solution: [
                'Take the multiplier as one over the ratio: $\\frac{1}{0.20} = 5$.',
                'Apply it to the seed: $1000 \\times 5 = 5000$ rupees of deposits at the ceiling.',
                'Check the first round for scale: reserves ₹200, loan ₹800 — far below the ceiling, as expected.',
                'Hence the multiplier is 5 and the deposit ceiling is ₹5,000.',
              ],
              answer: 'Multiplier 5; deposit ceiling ₹5,000.',
            },
            {
              q: 'A bank has deposits of ₹1,000, reserves of ₹100 and sound loans of ₹900. One morning, depositors holding ₹400 demand cash. How much can the bank pay at once, and what is the gap?',
              solution: [
                'Take the liquid money to be the reserves: ₹100.',
                'Compare with the demand: depositors want ₹400 at once.',
                'Find the gap: $400 - 100 = 300$ rupees the bank cannot pay immediately.',
                'Note the loans of ₹900 are sound but repayable over years, not this morning.',
                'Hence the bank can pay ₹100 at once, and the ₹300 gap is a liquidity gap, not insolvency.',
              ],
              answer: '₹100 payable at once; a ₹300 liquidity gap.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A system keeps a 5 per cent reserve ratio. A fresh deposit of ₹500 arrives. Write down the first three loans and the deposit ceiling.',
              solution: [
                'Take the re-lent fraction as $1 - 0.05 = 0.95$.',
                'First loan: $500 \\times 0.95 = 475$ rupees.',
                'Second loan: $475 \\times 0.95 = 451.25$ rupees.',
                'Third loan: $451.25 \\times 0.95 \\approx 428.69$ rupees.',
                'Take the ceiling: multiplier $= \\frac{1}{0.05} = 20$, so deposits can reach $500 \\times 20 = 10000$ rupees.',
                'Hence the loans run ₹475, ₹451.25 and about ₹428.69, and the ceiling is ₹10,000.',
              ],
              answer: 'Loans ₹475, ₹451.25, ₹428.69; deposit ceiling ₹10,000.',
            },
            {
              q: 'Explain why a single bank cannot create deposits on its own, while the banking system can.',
              solution: [
                'Track one bank\u2019s loan of ₹900: it is spent with shopkeepers who bank elsewhere.',
                'So, the deposits it creates drain into other banks — its own ledger does not grow.',
                'Now, track the system instead: the deposit lands somewhere inside it, wherever the receivers bank.',
                'Repeat: each bank keeps a fraction and lends on, and system deposits climb round by round.',
                'Hence credit creation is a property of the system; a lone bank only passes the parcel.',
              ],
              answer: 'A single bank\u2019s lending drains into other banks; system-wide, the deposits stay inside and multiply.',
            },
            {
              q: 'In two sentences, why is the multiplier of 10 a ceiling rather than a forecast?',
              solution: [
                'List the leaks: some money is held as cash outside banks, and cautious banks keep more than a tenth.',
                'So, each round re-deposits less than nine-tenths, and the total stops short of the ceiling.',
                'Hence 10 is the theoretical upper bound under perfect re-deposition, not a prediction.',
              ],
              answer: 'Cash leakages and excess reserves keep real multipliers below 1 ÷ r.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-the-rbi-named',
  number: '8.3',
  title: 'The RBI Named',
  concepts: [
    'central bank',
    'Reserve Bank of India',
    'lender of last resort',
    'repo rate',
    'cash reserve ratio',
    'open-market operations',
    'monetary policy',
    'the transmission chain',
  ],
  objectives: [
    'Name the RBI, state the year of its establishment, and list its four jobs at the head of the system',
    'Say what a central bank does that no ordinary bank does — and whom it refuses to serve',
    "Explain in one honest sentence each how the repo rate, the CRR and open-market operations work",
    "Compute the one-month cost of a bank's repo borrowing and the reserves locked by a given CRR",
    'Draw the repo-rate transmission chain from the policy rate to spending in the economy',
  ],
  prerequisites: ['fecon-the-banks-first-pass'],
  blocks: [
    {
      kind: 'para',
      text: "In Lesson 8.2 you sat inside one ordinary bank and kept its ledger: a deposit arrived, a loan went out, and credit came into existence on the strength of a promise to repay. Every household keeps its money at a bank — so where does a bank keep its money? The answer names the quiet subject of this lesson: the Reserve Bank of India, the RBI.",
    },
    {
      kind: 'para',
      text: "This lesson names the head, lists its jobs, names its three policy levers, and draws — without deriving — the chain by which the repo rate travels from a committee room to the spending of households and firms. The deep treatment belongs to the Banking and Monetary Economics books; at this first pass each idea is named in one honest sentence.",
    },
    { kind: 'heading', text: 'The Head of the System' },
    {
      kind: 'para',
      text: "Every monetary system needs a head, and India's is the Reserve Bank of India — the country's central bank, established in 1935 under the Reserve Bank of India Act of 1934. The RBI opened for business in April 1935, its central office first in Kolkata and, from 1937, in Mumbai. It began as a privately owned shareholders' bank, was nationalised in 1949, and has since belonged to the Government of India, working for the health of the system rather than for profit.",
    },
    {
      kind: 'para',
      text: "What kind of institution is a central bank? Not a large bank — a different animal. An ordinary bank lives by serving customers; a central bank lives by serving the system that Lesson 8.2 drew from the inside. Formally:",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'What a Central Bank Is',
      text: "**A central bank** is said to be the institution at the head of a country's monetary system if it issues the currency, holds the banks' reserves, acts as banker to the government, and steers the money and credit of the whole system.",
    },
    {
      kind: 'para',
      text: "Thus, the RBI is India's central bank on all four counts. For example, here is how its work touches one perfectly ordinary day:",
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        "The ₹500 note you withdrew from the ATM this morning is the RBI's own paper — currency in circulation is its liability, not any ordinary bank's.",
        "Your bank has parked a slice of its deposits as cash in its account at the RBI — the reserve requirement at the edge of Lesson 8.2's ledger now has an address.",
        "A government salary that landed in somebody's account moved out of the government's own account — and accounts of that kind are kept, in the main, at the RBI.",
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'A Bank Born in 1935',
      text: "The RBI was set up under the Reserve Bank of India Act of 1934 and began work on 1 April 1935, as the world economy was still shaking off the Great Depression. Its central office moved from Kolkata to Mumbai in 1937, and it was nationalised with effect from 1949. The signature on every note other than the one-rupee note is the RBI Governor's.",
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'central bank',
          def: "the institution at the head of a country's monetary system: it issues the currency, holds the banks' reserves, banks for the government and steers the system's money and credit",
        },
        {
          term: 'Reserve Bank of India (RBI)',
          def: "India's central bank, established in 1935 under the RBI Act of 1934 and nationalised in 1949; it issues the currency and conducts monetary policy",
        },
        {
          term: 'currency issue',
          def: 'the function of putting notes and coins into circulation; in India the RBI issues all banknotes other than the one-rupee note, while coins and the one-rupee note are issued by the Government of India',
        },
        {
          term: 'banker to the government',
          def: 'the RBI keeps the accounts of the Government of India, makes and receives its payments, and manages its borrowing in the market',
        },
        {
          term: 'monetary policy',
          def: 'the steering of money, credit and interest rates in the economy, conducted by the central bank with instruments such as the repo rate',
        },
      ],
    },
    { kind: 'heading', text: 'What the Head Does That No Ordinary Bank Does' },
    {
      kind: 'para',
      text: "Begin with what the RBI is not. The cleanest test is to ask who may walk in as a customer. A commercial bank competes for the public: households deposit, households borrow, branches advertise for both. The RBI has no counter for you at all — you cannot open a savings account there, take a home loan from it, or find its ATM on a street corner. Its customers are exactly two: the government, and the banks themselves.",
    },
    {
      kind: 'para',
      text: "The figure below draws the system with the RBI at the centre — walk around it slowly: every arrow is one of the head's jobs, and the crossed line is the job it refuses.",
    },
    {
      kind: 'figure',
      caption: 'The RBI at the centre. The government and the banks bank with the RBI; the public banks with the banks. Notice the labelled flows — reserves in, currency out, lender-of-last-resort loans, settlement accounts — and the crossed line: the RBI does not take deposits from the public.',
      svg: '<svg viewBox="0 0 800 500" width="100%" role="img" aria-label="The Reserve Bank of India at the centre, with the government above, four banks around it, and the public below with a crossed line showing the RBI does not take public deposits"><defs><marker id="fecon83a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs><rect x="310" y="36" width="180" height="56" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><text x="400" y="58" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Government</text><text x="400" y="76" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">of India</text><line x1="400" y1="96" x2="400" y2="201" stroke="#d97706" stroke-width="2.2" marker-start="url(#fecon83a)" marker-end="url(#fecon83a)"/><text x="386" y="138" text-anchor="end" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">banker to the government</text><text x="386" y="154" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#64748b">(accounts and payments)</text><rect x="295" y="205" width="210" height="90" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.5"/><text x="400" y="230" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">RESERVE BANK OF INDIA</text><text x="400" y="250" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">the central bank · established 1935</text><text x="400" y="268" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">currency · reserves · monetary policy</text><text x="400" y="286" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">lender of last resort to banks</text><rect x="48" y="150" width="150" height="62" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="123" y="176" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Bank A</text><text x="123" y="194" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">a commercial bank</text><line x1="198" y1="175" x2="295" y2="222" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon83a)"/><text x="240" y="170" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">reserves in</text><text x="240" y="184" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">(CRR balances)</text><rect x="602" y="150" width="150" height="62" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="677" y="176" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Bank B</text><text x="677" y="194" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">a commercial bank</text><line x1="505" y1="222" x2="602" y2="175" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon83a)"/><text x="552" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">currency out</text><text x="552" y="174" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">(notes and coins)</text><rect x="48" y="300" width="150" height="62" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="123" y="326" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Bank C</text><text x="123" y="344" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">a commercial bank</text><line x1="295" y1="285" x2="198" y2="325" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon83a)"/><text x="268" y="326" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">lender of last resort</text><text x="268" y="341" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">(repo loans in a crunch)</text><rect x="602" y="300" width="150" height="62" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="677" y="326" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Bank D</text><text x="677" y="344" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">a commercial bank</text><line x1="505" y1="285" x2="602" y2="325" stroke="#d97706" stroke-width="2.2" marker-start="url(#fecon83a)" marker-end="url(#fecon83a)"/><text x="575" y="258" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">banker to banks</text><text x="575" y="273" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">(settlement accounts)</text><rect x="310" y="415" width="180" height="60" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/><text x="400" y="440" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">The public</text><text x="400" y="458" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">households and firms</text><line x1="400" y1="299" x2="400" y2="411" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/><text x="383" y="360" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#dc2626">✗</text><text x="412" y="350" font-family="sans-serif" font-size="10.5" fill="#dc2626">the RBI does not take</text><text x="412" y="366" font-family="sans-serif" font-size="10.5" fill="#dc2626">deposits from the public</text></svg>',
    },
    {
      kind: 'para',
      text: "**Currency out.** The notes that fill a bank's tills are the RBI's own paper. When your bank needs cash for its counters and machines, it does not print anything — it draws notes against its balance at the RBI, and currency flows out into the system. Every banknote other than the one-rupee note is issued by the RBI and carries the Governor's signature; coins and the one-rupee note are issued by the Government of India and circulate through the same channels.",
    },
    {
      kind: 'para',
      text: "**Reserves in.** Lesson 8.2 left a reserve requirement standing at the edge of the ledger; now it has a home. Every bank keeps a settlement account at the RBI and parks a share of its deposits there as cash — the cash reserve ratio you will meet properly in a moment. Those balances earn no interest: the RBI wants reserves held, not rented.",
    },
    {
      kind: 'para',
      text: "**Lender of last resort.** A bank can be perfectly solvent — its loans sound, its books healthy — and still run short of cash for a day if many depositors knock at once. No ordinary bank can safely rescue it, because the rescuer's own depositors would panic. The RBI can, because no institution stands above it: against good collateral it lends to a sound bank in a squeeze — the reason bank runs in modern India are rare and short.",
    },
    {
      kind: 'para',
      text: "**Banker to banks, banker to the government, and the steering hand.** Payments between banks settle across their RBI accounts: when money moves from your bank to another, it moves across two entries inside the RBI. The government's receipts and payments run through its RBI account. And around all this sits the fourth job — steering the quantity and price of money and credit in the whole system. That is **monetary policy**, and it needs a section of its own.",
    },
    {
      kind: 'table',
      caption: 'An ordinary bank and the RBI, side by side',
      head: ['The question', 'An ordinary bank', 'The RBI'],
      rows: [
        ['Who may open an account?', 'Any household or firm', 'Banks and the Government of India'],
        ['Who issues the notes?', 'No one — it only distributes them', 'It does (coins and the ₹1 note come from the Government)'],
        ['Whose money does it hold?', 'The public deposits', 'The reserves of banks'],
        ['To whom does it lend?', 'Households and firms', 'Banks against collateral, never the public'],
        ['What is it aiming at?', 'Profit for its owners', 'The stability of the whole system'],
      ],
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'banker to banks',
          def: "every bank keeps a settlement account at the RBI, and payments from one bank to another move across these accounts — which is why the RBI is called the bankers' bank",
        },
        {
          term: 'lender of last resort',
          def: 'when a sound bank is temporarily short of cash, the RBI lends against collateral; no institution stands above the RBI to do it instead',
        },
        {
          term: 'transmission mechanism',
          def: "the chain by which a change in the repo rate passes to banks' own rates, then to credit, then to spending — a tendency, drawn here rather than derived",
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Recursion Stops Here',
      text: "A household banks at a commercial bank. A commercial bank banks at the central bank. The central bank has no bank above it. That asymmetry is the quiet foundation of everything in this lesson: when the RBI lends, it creates the very reserves it lends.",
    },
    { kind: 'heading', text: 'The Policy Toolkit, Named at First Pass' },
    {
      kind: 'para',
      text: "How does a head steer a system it never leaves? Through the price and quantity of the reserves every bank must hold at it. Three instruments carry almost all the fame, each explainable in one honest sentence: the repo rate, the cash reserve ratio, and open-market operations.",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Repo Rate',
      text: "**The repo rate** is said to be the rate of interest at which the RBI lends short-term money to banks against government securities as collateral. Thus, it is the price a bank pays for money borrowed from the head of the system.",
    },
    {
      kind: 'para',
      text: "The mechanism in one sentence: when the repo rate rises, the money a bank borrows from the RBI becomes dearer, so the bank's own costs of funds rise. The odd name is honest about the plumbing — the loan is a **repurchase agreement**: the bank hands the RBI securities and agrees to buy them back later, and repo is repurchase, shortened. The rate is set at the RBI's regular policy reviews.",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Cash Reserve Ratio (CRR)',
      text: "**The cash reserve ratio (CRR)** is said to be the share of its deposits that every bank must keep as cash with the RBI. Thus, at a CRR of 4 per cent, every ₹100 of deposits puts ₹4 beyond lending.",
    },
    {
      kind: 'para',
      text: "The mechanism in one sentence: when the CRR is raised, money that banks could have lent is locked away in their RBI accounts, where it earns nothing and can finance no loan. A half-point move sounds tiny — the arithmetic below shows what it does to a bank with thousands of crores in deposits.",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Open-Market Operations',
      text: "**Open-market operations** are said to be the RBI's purchases and sales of government securities in the open market. Thus, a purchase pays the banks with fresh reserves and a sale draws reserves back out.",
    },
    {
      kind: 'para',
      text: "The mechanism in one sentence: when the RBI buys ₹500 crore of securities from banks, it pays by crediting their accounts at the RBI, so the system's reserves rise by ₹500 crore — and every sign reverses when it sells. Notice what the three tools share: none of them speaks to the public. Each works through the banks' balances at the head — the only door the head has.",
    },
    {
      kind: 'table',
      caption: 'The three named tools at a glance',
      head: ['Instrument', 'What the RBI moves', 'The first-round effect'],
      rows: [
        ["Repo rate", 'the price of its loans to banks', "banks' own funds turn dearer or cheaper"],
        ['CRR', 'the share of deposits parked at the RBI', 'lendable money is locked away or released'],
        ['Open-market operations', 'buys and sells of government securities', 'reserves in the system rise or drain'],
      ],
    },
    {
      kind: 'example',
      title: "A bank borrows ₹120 crore from the RBI for one month at a repo rate of 6 per cent — what does the month cost, and what if the repo rate rises to 7.5 per cent?",
      steps: [
        'Set up: principal ₹120 crore, annual rate 6 per cent, time one month — one twelfth of a year.',
        'Compute the annual cost first: $120 \\times 0.06 = 7.2$, so a full year would cost ₹7.2 crore.',
        'Now take one month: $7.2 \\times \\frac{1}{12} = 0.6$, that is ₹60 lakh.',
        'Take the dearer repo: $120 \\times 0.075 = 9$ crore a year, and $9 \\times \\frac{1}{12} = 0.75$ crore for the month.',
        'Compare: $0.75 - 0.6 = 0.15$ crore, or ₹15 lakh.',
        'Hence the month costs ₹60 lakh at 6 per cent, ₹75 lakh at 7.5 per cent — ₹15 lakh dearer for the same money.',
      ],
      answer: '₹60 lakh at 6 per cent; ₹75 lakh at 7.5 per cent — ₹15 lakh dearer a month.',
    },
    {
      kind: 'derivation',
      title: 'The Cost of a Repo Loan',
      statement: 'Why a repo loan for some months costs the principal times the annual rate times the months over twelve.',
      steps: [
        {
          label: 'Start from the annual rate',
          formula: 'I_{\\text{year}} = P \\times r',
          explanation: 'the rate r is quoted per year, so a full year of the loan costs the principal times the rate',
        },
        {
          label: 'Take a fraction of the year',
          formula: 'I = P \\times r \\times \\frac{t}{12}',
          explanation: 't months are t twelfths of a year, so take t twelfths of the annual cost',
        },
        {
          label: 'Put in the numbers',
          formula: 'I = 120 \\times 0.06 \\times \\frac{1}{12} = 0.6',
          explanation: '₹120 crore at a 6 per cent repo rate for one month costs ₹0.6 crore, or ₹60 lakh',
        },
        {
          label: 'Take the dearer rate',
          formula: 'I = 120 \\times 0.075 \\times \\frac{1}{12} = 0.75',
          explanation: 'at 7.5 per cent the same month costs ₹75 lakh — the ₹15 lakh difference',
        },
      ],
      result: 'Hence the cost of a repo loan for $t$ months is $I = P \\times r \\times \\frac{t}{12}$ — ₹$120$ crore at $6\\%$ for a month costs $0.6$ crore.',
    },
    {
      kind: 'example',
      title: 'Deposits of ₹1,000 crore face a CRR of 4 per cent — how much is locked at the RBI, and how much more if the CRR rises to 4.5 per cent?',
      steps: [
        'Set up: total deposits ₹1,000 crore, CRR 4 per cent.',
        'Apply the rule: required reserves $= 1000 \\times 0.04 = 40$ crore.',
        'So ₹40 crore sits with the RBI and cannot be lent to anyone.',
        'Now take the higher CRR: $1000 \\times 0.045 = 45$ crore.',
        'Compare: $45 - 40 = 5$ crore.',
        'Hence the half-point rise locks an extra ₹5 crore of lendable money away from this bank.',
      ],
      answer: '₹40 crore at 4 per cent; ₹45 crore at 4.5 per cent — ₹5 crore extra locked.',
    },
    {
      kind: 'derivation',
      title: 'What a CRR Rise Locks Away',
      statement: 'Why a small rise in the CRR locks away the whole deposit base times the change in the ratio.',
      steps: [
        {
          label: 'Write required reserves',
          formula: 'R = c \\times D',
          explanation: 'a bank with deposits D keeps the fraction c of them as cash with the RBI',
        },
        {
          label: 'Let the ratio move',
          formula: '\\Delta R = \\Delta c \\times D',
          explanation: 'the extra lockaway depends on the change in the ratio times the whole deposit base',
        },
        {
          label: 'Put in the numbers',
          formula: '\\Delta R = 0.005 \\times 1000 = 5',
          explanation: 'half a percentage point on ₹1,000 crore of deposits locks ₹5 crore beyond lending',
        },
      ],
      result: 'Hence a CRR rise from $c$ to $c + \\Delta c$ locks an extra $\\Delta R = D \\times \\Delta c$ away from lending.',
    },
    {
      kind: 'example',
      title: 'The RBI buys ₹500 crore of government securities from Bank A in the open market — trace the move on both balance sheets.',
      steps: [
        'Set up: Bank A holds ₹500 crore of government securities; the RBI wants to buy them.',
        'The securities move: Bank A gives up ₹500 crore of securities.',
        'The payment: the RBI credits the account Bank A keeps at the RBI with ₹500 crore of fresh reserves.',
        'Check: Bank A has swapped one asset for another; the system holds ₹500 crore more reserves than before.',
        'Hence an open-market purchase puts reserves into the banking system — and a sale reverses every sign.',
      ],
      answer: 'Bank A: securities −₹500 crore, RBI balance +₹500 crore; system reserves +₹500 crore.',
    },
    {
      kind: 'formula',
      name: 'Cost of a short loan from an annual rate',
      latex: 'I = P \\times r \\times \\frac{t}{12}',
      note: 'P the principal, r the annual rate as a decimal, t the time in months; use it to price any short loan quoted at an annual rate',
    },
    {
      kind: 'formula',
      name: 'Reserves required by the CRR',
      latex: 'R = \\text{CRR} \\times D',
      note: 'D the deposits, CRR the ratio as a decimal; use it to find the cash locked at the RBI and what a CRR move locks away',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'repo rate',
          def: "the rate at which the RBI lends short-term money to banks against government securities as collateral; a rise makes the banks' own borrowing dearer",
        },
        {
          term: 'cash reserve ratio (CRR)',
          def: 'the share of deposits a bank must keep as cash with the RBI; raising it locks money away from lending',
        },
        {
          term: 'open-market operations',
          def: 'the RBI purchases and sales of government securities: buying pays banks with fresh reserves, selling drains reserves back out',
        },
      ],
    },
    { kind: 'heading', text: 'The Transmission Chain, Drawn' },
    {
      kind: 'para',
      text: "Take the most famous lever and follow it out of the head's door. The chain below is drawn, not derived: no algebra stands behind it here, only the logic of its links — deliberate at a first pass. One chain, four links.",
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'The RBI raises the repo rate — its own lending to banks turns dearer.',
        "Banks' borrowing from the RBI costs more, so their funds turn dearer.",
        'Banks raise their lending rates — loans to households and firms are priced higher.',
        'Borrowing and spending cool — dearer credit finances fewer cars, homes and machines.',
      ],
    },
    {
      kind: 'para',
      text: "The figure below draws the same chain from top to bottom, each link labelled.",
    },
    {
      kind: 'figure',
      caption: "The transmission chain, drawn. A higher repo rate makes the banks' own funds dearer; banks raise their lending rates; borrowing cools; spending cools. Each link is a tendency, and the chain runs in reverse when the repo rate is cut.",
      svg: '<svg viewBox="0 0 800 520" width="100%" role="img" aria-label="A vertical chain of four boxes from repo rate up to spending down, with each link labelled and a caution panel beside it"><defs><marker id="fecon83b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs><rect x="40" y="30" width="300" height="80" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="190" y="62" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">The repo rate ↑</text><text x="190" y="82" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">the RBI lends to banks at a higher rate</text><rect x="40" y="160" width="300" height="80" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="190" y="192" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Bank lending rates ↑</text><text x="190" y="212" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">banks pass their costlier funds on</text><rect x="40" y="290" width="300" height="80" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="190" y="322" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Credit ↓</text><text x="190" y="342" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">households and firms borrow less</text><rect x="40" y="420" width="300" height="80" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="190" y="452" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Spending cools ↓</text><text x="190" y="472" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">less borrowed money finances less buying</text><line x1="190" y1="112" x2="190" y2="154" stroke="#d97706" stroke-width="2.5" marker-end="url(#fecon83b)"/><text x="208" y="128" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">bank funding costs rise</text><line x1="190" y1="242" x2="190" y2="284" stroke="#d97706" stroke-width="2.5" marker-end="url(#fecon83b)"/><text x="208" y="258" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">borrowing turns dearer</text><line x1="190" y1="372" x2="190" y2="414" stroke="#d97706" stroke-width="2.5" marker-end="url(#fecon83b)"/><text x="208" y="388" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">less credit means less spending</text><rect x="402" y="30" width="386" height="220" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><text x="595" y="58" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Drawn, not derived</text><text x="595" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Every link in this chain is a tendency,</text><text x="595" y="100" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">not a mechanical law.</text><text x="595" y="126" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Banks may absorb part of a rate rise</text><text x="595" y="142" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">instead of passing it on; borrowers on</text><text x="595" y="158" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">fixed rates feel nothing for a while.</text><text x="595" y="184" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">And the chain runs in reverse when</text><text x="595" y="200" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">the repo rate is cut: cheaper funds,</text><text x="595" y="216" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">lending rates tend down, borrowing</text><text x="595" y="232" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">and spending tend to warm.</text><text x="402" y="300" font-family="sans-serif" font-size="10.5" fill="#64748b">The deep treatment of each link —</text><text x="402" y="316" font-family="sans-serif" font-size="10.5" fill="#64748b">how banks pass rates on, how policy</text><text x="402" y="332" font-family="sans-serif" font-size="10.5" fill="#64748b">reaches prices and jobs — lives in</text><text x="402" y="348" font-family="sans-serif" font-size="10.5" fill="#64748b">the Banking and Monetary Economics</text><text x="402" y="364" font-family="sans-serif" font-size="10.5" fill="#64748b">books of this shelf. Here the chain</text><text x="402" y="380" font-family="sans-serif" font-size="10.5" fill="#64748b">is only named and drawn.</text></svg>',
    },
    {
      kind: 'para',
      text: "Read the chain as a flow of causes. The RBI never lends to households, so its rate rise cannot touch you directly — it touches your bank first, its loan rates second, your willingness to borrow third, and only then the shop and the factory. The reverse chain matters just as much: cut the repo rate, and each link runs backwards, warming borrowing and spending.",
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Tendency, Not a Law',
      text: "Each link can be slow, weak or partial. Banks may absorb part of a rate rise instead of passing it on; borrowers on fixed rates feel nothing until the loan resets; a firm with fat profits may borrow anyway. The chain gives the direction the RBI pushes the system — never the timing or the size.",
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Note',
      text: "Exam-style questions here typically ask for the year of the RBI's establishment with two of its jobs, the three tools with one sentence of mechanism each, and the repo-rate chain in four labelled links. Practise saying each mechanism aloud in one sentence — if it takes more, you are deriving, not naming.",
    },
    { kind: 'heading', text: 'Where the Deep Treatment Lives' },
    {
      kind: 'para',
      text: "Everything in this lesson has been named, and nothing has been opened. The Banking book of this shelf will sit you inside the clearing and settlement system, derive the money multiplier behind Lesson 8.2's credit-creation seed, and open the full instrument cupboard of policy. The Monetary Economics book will ask how fast and how fully the chain actually works. Neither answer is attempted here.",
    },
    {
      kind: 'para',
      text: "What you leave with: a name (the Reserve Bank of India, established 1935), a position (the head of the system, which does not serve the public), four jobs (currency issue, reserves, banker to government and banks, lender of last resort), three levers (repo rate, CRR, open-market operations), and one chain drawn from the policy rate to spending.",
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The Reserve Bank of India was established in —',
          options: ['1935', '1949', '1947', '1934'],
          answer: 0,
          explain:
            'The RBI was set up under the Reserve Bank of India Act of 1934 and began working on 1 April 1935. The year 1949 is its nationalisation, 1947 the year of Independence, and 1934 the year of its Act, not of its birth.',
        },
        {
          q: 'Who may hold an account at the RBI?',
          options: [
            'Any household that walks in with identity proof',
            'A commercial bank, and the Government of India',
            'Any registered company with paid-up capital',
            'Any firm with a current account elsewhere',
          ],
          answer: 1,
          explain:
            'The RBI is banker to banks and banker to the government, and it does not serve the public — households, companies and firms all bank at ordinary banks instead.',
        },
        {
          q: 'The repo rate is best described as —',
          options: [
            'the rate at which banks lend to the RBI',
            'the rate at which the RBI lends to banks against securities',
            'the share of deposits banks must keep with the RBI',
            'the rate the RBI pays on bank reserves',
          ],
          answer: 1,
          explain:
            "The repo rate is the price of the RBI's own money — the rate at which it lends to banks against government securities. The share of deposits names the CRR, and the RBI pays no interest on CRR balances.",
        },
        {
          q: 'Deposits of ₹800 crore face a CRR of 4 per cent. The cash held with the RBI is —',
          options: ['₹32 crore', '₹8 crore', '₹40 crore', '₹24 crore'],
          answer: 0,
          explain:
            'The rule is $R = 0.04 \\times 800 = 32$ crore. The other options use a 1, 5 and 3 per cent ratio instead of the 4 per cent given.',
        },
        {
          q: 'The RBI raises the repo rate. The FIRST link of the transmission chain is —',
          options: [
            'households immediately spend less',
            'banks borrowing from the RBI find their own funds dearer',
            'prices in the shops fall at once',
            'bank reserves are locked away at the RBI',
          ],
          answer: 1,
          explain:
            'The chain begins at the price of the RBI money: banks that borrow from it face a dearer rate, and only afterwards do lending rates, credit and spending respond. Locked-away reserves describe the CRR — a different tool.',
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
              q: 'A bank borrows ₹240 crore from the RBI for one month at a repo rate of 6 per cent per year. Find the interest cost for the month.',
              solution: [
                'Take the setup: principal ₹240 crore, annual rate 6 per cent, time one month.',
                'Compute the annual cost first: $240 \\times 0.06 = 14.4$ crore for a full year.',
                'Now take a twelfth: $14.4 \\times \\frac{1}{12} = 1.2$ crore.',
                'Hence the month of borrowing costs ₹1.2 crore.',
              ],
              answer: '₹1.2 crore for the month.',
            },
            {
              q: 'A bank has deposits of ₹2,000 crore and the CRR is 3 per cent. Find the cash the bank must keep with the RBI, and the sum left for lending in the first round.',
              solution: [
                'Take the rule: required reserves are the ratio times the deposit base.',
                'Compute: $2000 \\times 0.03 = 60$, so ₹60 crore sits with the RBI.',
                'Subtract from deposits: $2000 - 60 = 1940$ crore.',
                'Hence ₹60 crore is reserved and ₹1,940 crore is free for the first round of lending.',
              ],
              answer: '₹60 crore reserved; ₹1,940 crore lendable.',
            },
            {
              q: 'The RBI buys ₹300 crore of government securities from the banking system in the open market. Name the tool, and state what happens to the reserves banks hold at the RBI.',
              solution: [
                'Name the tool: buying and selling government securities is an open-market operation.',
                'Trace the payment: the RBI pays the banks by crediting their accounts at the RBI.',
                'So each selling bank swaps securities for reserves, and the system reserves rise by ₹300 crore.',
                'Hence an open-market purchase adds to bank reserves in the system.',
              ],
              answer: 'Open-market operations; system reserves rise by ₹300 crore.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A bank borrows ₹180 crore from the RBI for two months. Find its interest cost at a repo rate of 6 per cent and at 7 per cent, and the rise between them.',
              solution: [
                'Take the time first: two months is $\\frac{2}{12} = \\frac{1}{6}$ of a year.',
                'Cost at 6 per cent: $180 \\times 0.06 \\times \\frac{1}{6} = 1.8$ crore.',
                'Cost at 7 per cent: $180 \\times 0.07 \\times \\frac{1}{6} = 2.1$ crore.',
                'Subtract: $2.1 - 1.8 = 0.3$ crore.',
                'Hence the one-point rise costs the bank ₹30 lakh over the two months.',
              ],
              answer: '₹1.8 crore at 6 per cent, ₹2.1 crore at 7 per cent — ₹30 lakh dearer.',
            },
            {
              q: 'Deposits of ₹5,000 crore face a CRR of 4 per cent, which the RBI then raises to 4.5 per cent. Find the reserves before and after, and the extra sum locked away.',
              solution: [
                'Take the rule: reserves equal the ratio times deposits.',
                'Before: $5000 \\times 0.04 = 200$ crore with the RBI.',
                'After: $5000 \\times 0.045 = 225$ crore.',
                'Subtract: $225 - 200 = 25$ crore.',
                'Hence the half-point rise locks an extra ₹25 crore away from lending.',
              ],
              answer: '₹200 crore before, ₹225 crore after — ₹25 crore extra locked.',
            },
            {
              q: 'The RBI cuts the repo rate from 6.5 to 6 per cent. Write the transmission chain that follows, link by link, in words.',
              solution: [
                'Start at the policy lever: the RBI now lends to banks at a cheaper rate.',
                "Take the second link: the banks' own funds cost less, so bank borrowing turns cheaper.",
                'Now the third: banks tend to lower their lending rates to households and firms.',
                'So the fourth: borrowing and spending tend to warm.',
                'Hence the same chain runs in reverse when the repo rate is cut.',
              ],
              answer: 'Repo cheaper → bank funds cheaper → lending rates tend down → borrowing and spending tend to warm.',
              figures: [
                {
                  caption: 'The chain in reverse: a repo cut travels to spending through the same four links, with every arrow turned around.',
                  svg: '<svg viewBox="0 0 640 140" width="100%" role="img" aria-label="Four boxes in a row showing the reverse transmission chain from a repo rate cut to warmer spending"><defs><marker id="fecon83c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs><rect x="10" y="42" width="136" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="78" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Repo rate ↓</text><text x="78" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">the RBI lends cheaper</text><rect x="172" y="42" width="136" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="240" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Bank rates tend ↓</text><text x="240" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">funds cost less</text><rect x="334" y="42" width="136" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="402" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Credit ↑</text><text x="402" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">borrowing turns easier</text><rect x="496" y="42" width="136" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="564" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Spending warms ↑</text><text x="564" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">borrowed money flows</text><line x1="148" y1="70" x2="166" y2="70" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon83c)"/><line x1="310" y1="70" x2="328" y2="70" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon83c)"/><line x1="472" y1="70" x2="490" y2="70" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon83c)"/></svg>',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-inflations-first-arithmetic',
  number: '8.4',
  title: 'Inflation’s First Arithmetic',
  concepts: [
    'quantity theory of money',
    'the quantity equation M × V = P × Y',
    'velocity of circulation',
    'nominal and real interest rates',
    'the Fisher relation',
    'shoe-leather costs',
    'menu costs',
  ],
  objectives: [
    'State the quantity equation, name every symbol in it, and solve it for the price level',
    'Show with numbers that doubling M with V and Y assumed held doubles P',
    'State the classical claim and its honest short-run caveats in your own words',
    'Compute a real interest rate from a nominal rate and inflation, and check it exactly',
    'Name the shoe-leather and menu costs of inflation in a sentence each',
  ],
  prerequisites: ['fecon-the-twin-worries', 'fecon-moneys-functions'],
  blocks: [
    {
      kind: 'para',
      text: "One of money's jobs, from Lesson 8.1, is to store value — carry purchasing power from today to tomorrow — and inflation quietly ruins that job. Lesson 7.3 named the twin worries of macroeconomics, built the CPI basket to catch one of them, and left you a first-pass subtraction: real ≈ nominal − inflation. This lesson puts the two halves together and gives inflation its first real arithmetic.",
    },
    {
      kind: 'para',
      text: "Two pieces of arithmetic are on offer, both honestly hedged. The first asks where inflation comes from and answers with the oldest one-line idea in monetary economics — too much money chasing too few goods — written as the quantity equation. The second asks what inflation does to an interest rate and answers with the Fisher relation: nominal ≈ real + inflation. Both are computed and checked below.",
    },
    { kind: 'heading', text: 'Too Much Money Chasing Too Few Goods' },
    {
      kind: 'para',
      text: "Begin with the sentence itself. If the money in an economy doubles while the goods on sale do not, each rupee has less to stand behind it, and prices must carry the difference. That is the quantity idea: too much money chasing too few goods.",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Quantity Idea in Words',
      text: "**The quantity theory of money** is said to be the claim that, in the long run and with the pace of circulation and the level of output given, growth of the money supply shows up as growth of the price level rather than of output. Thus, in one line: too much money chasing too few goods.",
    },
    {
      kind: 'para',
      text: "Thus, the theory is the opening sentence made careful by two hedges — 'in the long run' and 'with velocity and output given' — and both hedges will be honoured below. For example, take a small island with one market day:",
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'One market day brings ₹100 of spending against 50 identical baskets, so the average basket changes hands at $\\frac{100}{50} = 2$ rupees.',
        'The next market day the money has doubled to ₹200 while the same 50 baskets arrive; with every rupee spent as before, the average basket clears at $\\frac{200}{50} = 4$ rupees.',
        'Nothing was produced differently — the extra money, chasing the same goods, carried prices up with it.',
      ],
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'money supply',
          def: 'the stock of money held for spending — currency with the public and deposits at banks; the M of the quantity equation',
        },
        {
          term: 'velocity of circulation',
          def: 'the number of times an average unit of money changes hands buying final goods in a year; the V of the quantity equation',
        },
        {
          term: 'price level',
          def: 'the average level of prices, measured by an index such as the CPI; inflation is its rate of change',
        },
        {
          term: 'real output',
          def: 'the quantity of final goods and services produced in a year; the Y of the quantity equation',
        },
        {
          term: 'quantity equation',
          def: 'the identity that money spent on final goods equals the money value of final goods: M × V = P × Y',
        },
      ],
    },
    { kind: 'heading', text: 'The Quantity Equation, Named Gently' },
    {
      kind: 'para',
      text: "The island story has four moving parts, and monetary economics has a symbol for each. The stock of money held for spending: $M$, the money supply. The turns of an average rupee buying final goods in a year: $V$, the velocity of circulation. The average level of prices, an index number: $P$, the price level. Final goods and services produced in a year: $Y$, real output. Set them in one line and you have the quantity equation.",
    },
    {
      kind: 'equation',
      latex: 'M \\times V = P \\times Y',
      note: 'where M is the quantity of money, V the velocity of circulation, P the price level, and Y the real output of a year',
    },
    {
      kind: 'para',
      text: "Read it as bookkeeping, because that is all it is. The left side is the money spent on final goods in a year — money stock times turns per rupee; the right side is the money value of the goods bought — price level times quantity. An identity cannot be false; it can only be useful. The useful move: hold two of the four symbols by assumption, and the equation tells you what must happen to the rest.",
    },
    {
      kind: 'table',
      caption: 'The four symbols of the quantity equation',
      head: ['Symbol', 'Name', 'What it measures', 'In plain words'],
      rows: [
        ['M', 'Money supply', 'the stock of money held for spending', 'the pile of spending power'],
        ['V', 'Velocity of circulation', 'turns of an average rupee buying final goods in a year', 'the pace of spending'],
        ['P', 'Price level', 'the average level of prices, an index number', 'what a typical basket costs'],
        ['Y', 'Real output', 'final goods and services produced in a year', 'how much there is to buy'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Solving for the Price Level',
      statement: 'How the quantity equation hands you the price level, and why doubling M doubles P when V and Y are held.',
      steps: [
        {
          label: 'Write the identity',
          formula: 'M \\times V = P \\times Y',
          explanation: 'money spent on final goods equals the money value of final goods',
        },
        {
          label: 'Solve for the price level',
          formula: 'P = \\frac{M \\times V}{Y}',
          explanation: 'divide both sides by Y so P stands alone',
        },
        {
          label: 'Take the first numbers',
          formula: 'P = \\frac{500 \\times 4}{100} = 20',
          explanation: 'with M = 500, V = 4 and Y = 100 as assumed values, the price level is 20',
        },
        {
          label: 'Check the identity',
          formula: '500 \\times 4 = 2000 = 20 \\times 100',
          explanation: 'both sides come to 2000, so the row is consistent',
        },
        {
          label: 'Now double the money',
          formula: 'P = \\frac{1000 \\times 4}{100} = 40',
          explanation: 'hold V and Y as assumed, and P doubles with the money stock',
        },
        {
          label: 'Check again',
          formula: '1000 \\times 4 = 4000 = 40 \\times 100',
          explanation: 'both sides come to 4000 — P has done all the adjusting',
        },
      ],
      result:
        'Hence with $V$ and $Y$ held, $P = \\frac{M \\times V}{Y}$ moves exactly in proportion to $M$: doubling $M$ from 500 to 1000 doubles $P$ from 20 to 40.',
    },
    {
      kind: 'para',
      text: "The ledger below sets the illustration out row by row, both sides of the identity checked in each row.",
    },
    {
      kind: 'figure',
      caption: 'The quantity equation as a ledger. Row one: with M = 500, V = 4 and Y = 100, P must be 20 — both sides of M × V = P × Y come to 2000. Row two: M doubles to 1000 with V and Y assumed held, P doubles to 40, and both sides come to 4000. V and Y are assumptions of the illustration, not facts about the world.',
      svg: '<svg viewBox="0 0 800 320" width="100%" role="img" aria-label="A ledger of the quantity equation in two rows showing M, V, P and Y with the check that M times V equals P times Y in both cases"><rect x="30" y="48" width="120" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="90" y="72" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Case</text><rect x="158" y="48" width="104" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="210" y="72" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">M · money</text><rect x="270" y="48" width="104" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="322" y="72" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">V · velocity</text><rect x="382" y="48" width="104" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="434" y="72" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">P · price level</text><rect x="494" y="48" width="104" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="546" y="72" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Y · output</text><rect x="606" y="48" width="164" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="688" y="72" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Check: M × V = P × Y</text><rect x="30" y="96" width="120" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="90" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">First pass</text><rect x="158" y="96" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="210" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">500</text><rect x="270" y="96" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="322" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">4</text><rect x="382" y="96" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="434" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">20</text><rect x="494" y="96" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="546" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">100</text><rect x="606" y="96" width="164" height="56" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/><text x="688" y="118" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">M × V = 500 × 4 = 2000</text><text x="688" y="136" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">P × Y = 20 × 100 = 2000 ✓</text><rect x="30" y="160" width="120" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="90" y="192" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Money doubles</text><rect x="158" y="160" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="210" y="192" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#7c3aed">1000</text><rect x="270" y="160" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="322" y="192" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#64748b">4</text><rect x="382" y="160" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><text x="434" y="192" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">40</text><rect x="494" y="160" width="104" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><text x="546" y="192" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#64748b">100</text><rect x="606" y="160" width="164" height="56" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/><text x="688" y="182" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">M × V = 1000 × 4 = 4000</text><text x="688" y="200" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">P × Y = 40 × 100 = 4000 ✓</text><rect x="60" y="244" width="18" height="12" fill="#7c3aed"/><text x="86" y="254" font-family="sans-serif" font-size="10.5" fill="#1e293b">M doubles — the change made to the system</text><rect x="60" y="266" width="18" height="12" fill="#dc2626"/><text x="86" y="276" font-family="sans-serif" font-size="10.5" fill="#1e293b">P doubles — the price level carries the change</text><rect x="60" y="288" width="18" height="12" fill="#64748b"/><text x="86" y="298" font-family="sans-serif" font-size="10.5" fill="#1e293b">V and Y — assumed held constant for the illustration</text></svg>',
    },
    {
      kind: 'example',
      title: 'Run the equation yourself: take M = 900, V = 5 and Y = 150 — find P, then find P again after M rises by 10 per cent.',
      steps: [
        'Set up: take $M = 900$, $V = 5$ and $Y = 150$ as assumed values.',
        'Solve: $P = \\frac{900 \\times 5}{150} = \\frac{4500}{150} = 30$.',
        'Check: $900 \\times 5 = 4500$ and $30 \\times 150 = 4500$ — both sides agree.',
        'Now raise money by 10 per cent: $M = 990$, with $V$ and $Y$ still held.',
        'Solve again: $P = \\frac{990 \\times 5}{150} = 33$.',
        'Check again: $990 \\times 5 = 4950$ and $33 \\times 150 = 4950$.',
        'Hence a 10 per cent growth of money, with V and Y held, shows up as a 10 per cent rise of the price level, from 30 to 33.',
      ],
      answer: 'P = 30 first; P = 33 after — the price level tracks money growth exactly.',
    },
    {
      kind: 'formula',
      name: 'The quantity equation',
      latex: 'M \\times V = P \\times Y',
      note: 'use it whenever money, prices and output appear together',
    },
    {
      kind: 'formula',
      name: 'The price level from the quantity equation',
      latex: 'P = \\frac{M \\times V}{Y}',
      note: 'use it to find the price level compatible with given money, velocity and output',
    },
    {
      kind: 'para',
      text: "Notice how much is assumed: the values 4 and 100 were chosen for the illustration, not taken from any economy. In the world, velocity moves as payment habits change, and output grows as workers and machines are added. The equation is a lens: what it shows depends on what you hold fixed, and an honest answer always names its assumptions.",
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Say V and Y Are Fixed',
      text: "Holding velocity and output constant is a device for seeing the money-price link clearly, not a claim about the world. In an exam-style answer, write 'with velocity and output assumed given' — the hedge is the honesty, and examiners look for it.",
    },
    { kind: 'heading', text: 'The Classical Claim, Stated and Hedged' },
    {
      kind: 'para',
      text: "With the lens ground, the classical claim fits in one breath. In the long run, with velocity and output given, growth of the money supply shows up as inflation. Print twice the money against the same goods and, eventually, the price level is twice as high. The doubling you computed above is the claim in miniature.",
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Classical Claim (Long Run)',
      text: "In the long run, with the velocity of circulation and real output given, a change in the quantity of money leads to an equal proportional change in the price level: money growth shows up as inflation, not as extra output.",
    },
    {
      kind: 'para',
      text: "Now the hedges, and they are not small. In the short run, output can respond: an economy with idle machines and workers can turn new money into more production rather than higher prices, so only part of money growth becomes inflation. Velocity moves too: as payment habits change — cash to cards to instant transfers — each rupee turns over at a different pace. And 'eventually' is doing honest work: the long run is a direction, not a date.",
    },
    {
      kind: 'para',
      text: "Whether V and Y hold still quickly enough for the arithmetic to bind is what classical and Keynesian economists argue about, and the full debate, with its evidence, belongs to the Macroeconomics book of this shelf. Here it is enough to hold claim and hedges together: money growth is the prime long-run suspect for inflation, but the short run is messier than the ledger shows.",
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Lens, Not a Law',
      text: "The quantity equation is bookkeeping and cannot be false. What is argued about is which symbol gives when money grows: prices, or output, or the pace of circulation. The equation disciplines the question; the argument is about the answer.",
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'quantity theory of money',
          def: 'the classical claim that, in the long run and with velocity and output given, money growth shows up as inflation rather than as extra output',
        },
        {
          term: 'inflation rate',
          def: 'the percentage change in a price index over a year — how fast the price level is rising',
        },
        {
          term: 'nominal interest rate',
          def: 'the quoted rate — the percentage by which the rupee amount of a deposit or loan grows in a year',
        },
        {
          term: 'real interest rate',
          def: 'the rate measured in purchasing power — roughly the nominal rate less inflation; what a saver truly earns or a borrower truly pays',
        },
        {
          term: 'Fisher relation',
          def: 'the link nominal ≈ real + inflation, named for Irving Fisher; the exact form compounds the two rates',
        },
      ],
    },
    { kind: 'heading', text: 'Measuring Inflation Again, Briefly' },
    {
      kind: 'para',
      text: "The CPI basket is not rebuilt here — Lesson 7.3 built it carefully, priced it, and turned it into an index. Recall only what the arithmetic needs: an index number for the cost of a fixed basket, and inflation as its year-on-year percentage change.",
    },
    {
      kind: 'formula',
      name: 'Inflation rate from an index',
      latex: '\\pi = \\frac{\\text{CPI}_t - \\text{CPI}_{t-1}}{\\text{CPI}_{t-1}} \\times 100',
      note: 'the two CPI values are index numbers for the same fixed basket; use it whenever two index readings are given',
    },
    {
      kind: 'example',
      title: 'The index reads 150 last year and 156 this year — find the inflation rate, and check it.',
      steps: [
        'Set up: the index moves from 150 to 156 over one year.',
        'Take the rise: $156 - 150 = 6$ index points.',
        'Divide by the start: $\\frac{6}{150} = 0.04$.',
        'Express as a percentage: $0.04 \\times 100 = 4$ per cent.',
        'Check by compounding: $150 \\times 1.04 = 156$.',
        'Hence inflation was 4 per cent over the year.',
      ],
      answer: 'Inflation = 4 per cent (check: 150 × 1.04 = 156).',
    },
    {
      kind: 'para',
      text: "The link back to the quantity equation is exact. P is the price level — the same idea as the index's level — and inflation is its rate of change, the formula above computes it. On the island, prices went from 2 to 4 rupees: an inflation of 100 per cent in one market day.",
    },
    { kind: 'heading', text: 'Nominal Meets Real — The Fisher Relation' },
    {
      kind: 'para',
      text: "The second arithmetic is about contracts that run through time. A bank offers a deposit at 6 per cent a year. Is the depositor 6 per cent richer at the end? Only in rupees — and the rupee is a unit of account, not a standard of value. If prices rise 4 per cent over the same year, what the deposit can buy grows by nothing like 6 per cent. Two names are needed first.",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Nominal and Real Rates',
      text: "**Nominal interest rate** is said to be the rate at which the rupee amount of a contract grows — the quoted percentage. **Real interest rate** is said to be the rate at which its purchasing power grows. Thus, $r \\approx i - \\pi$: the real rate is the nominal rate less inflation.",
    },
    {
      kind: 'para',
      text: "Thus, a quoted rate and a true rate are different animals, and the gap is inflation — Lesson 7.3 met the subtraction as a first pass; what follows is where it comes from and how to check it. For example:",
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'A deposit at 6 per cent with 4 per cent inflation grows purchasing power by about $6 - 4 = 2$ per cent.',
        'A loan at 9 per cent with 6 per cent inflation costs the borrower about $9 - 6 = 3$ per cent in purchasing power.',
        'A deposit at 6 per cent with 8 per cent inflation loses about $6 - 8 = -2$ per cent — a positive nominal rate and a negative real one.',
      ],
    },
    {
      kind: 'para',
      text: "Where does the subtraction come from? From one honest question: what does the rupee amount buy at the end of the year? Grow the deposit in rupees, grow the price of the old basket, and divide.",
    },
    {
      kind: 'derivation',
      title: 'The Fisher Relation',
      statement: 'Why the real rate is the nominal rate less inflation, and why the subtraction is an approximation.',
      steps: [
        {
          label: 'Grow one rupee in rupees',
          formula: '1 \\times (1 + i) = 1 + i',
          explanation: 'a nominal rate i grows a rupee deposit to 1 + i rupees in a year',
        },
        {
          label: 'Grow the price of the old basket',
          formula: '1 \\times (1 + \\pi) = 1 + \\pi',
          explanation: 'at inflation π, the basket that cost one rupee now costs 1 + π rupees',
        },
        {
          label: 'Ask what the deposit now buys',
          formula: '\\frac{1+i}{1+\\pi} = 1 + r',
          explanation: 'real growth is the rupee amount divided by the new cost of the old basket',
        },
        {
          label: 'Multiply out the exact relation',
          formula: '(1+i) = (1+r)(1+\\pi) = 1 + r + \\pi + r\\pi',
          explanation: 'the cross term rπ appears beside r and π',
        },
        {
          label: 'Check that the cross term is tiny',
          formula: '0.02 \\times 0.04 = 0.0008',
          explanation: 'at ordinary rates the dropped term is small enough to ignore at a first pass',
        },
      ],
      result:
        'Hence the exact relation is $(1+i) = (1+r)(1+\\pi)$, and the first pass is $i \\approx r + \\pi$ — nominal ≈ real + inflation.',
    },
    {
      kind: 'equation',
      latex: '(1 + i) = (1 + r)(1 + \\pi)',
      note: 'the exact Fisher relation: the rupee amount grows by 1 + i, the old basket costs 1 + π, and purchasing power grows by 1 + r',
    },
    {
      kind: 'formula',
      name: 'The Fisher approximation',
      latex: 'i \\approx r + \\pi',
      note: 'nominal ≈ real + inflation; use it to split any quoted rate into the real part and the inflation wedge',
    },
    {
      kind: 'example',
      title: 'A savings deposit of ₹10,000 earns 6 per cent nominal while inflation runs at 4 per cent — find the real rate, and check it exactly.',
      steps: [
        'Set up: nominal rate $i = 6\\%$ and inflation $\\pi = 4\\%$.',
        'Apply the approximation: $r \\approx i - \\pi = 6 - 4 = 2$ per cent.',
        'Check in rupees: the deposit grows to $10000 \\times 1.06 = 10600$ rupees.',
        'Check the basket: the old basket now costs $10000 \\times 1.04 = 10400$ rupees.',
        'Divide: $\\frac{10600}{10400} = 1.0192$, so purchasing power grew by about 1.92 per cent.',
        'Hence the deposit earns about 2 per cent real — approximation and exact check agree to the first decimal.',
      ],
      answer: 'Real ≈ 2 per cent (exactly 1.92 per cent).',
    },
    {
      kind: 'example',
      title: 'A borrower takes ₹10,000 at 9 per cent nominal while inflation runs at 6 per cent — find the real rate paid, and check it exactly.',
      steps: [
        'Set up: nominal rate $i = 9\\%$ and inflation $\\pi = 6\\%$.',
        'Apply the approximation: $r \\approx 9 - 6 = 3$ per cent.',
        'Check in rupees: repayment comes to $10000 \\times 1.09 = 10900$ rupees.',
        'Check the basket: the old basket now costs $10000 \\times 1.06 = 10600$ rupees.',
        'Divide: $\\frac{10900}{10600} = 1.0283$, so the real burden grows by about 2.83 per cent a year.',
        'Hence the borrower really pays about 3 per cent over inflation.',
      ],
      answer: 'Real ≈ 3 per cent (exactly 2.83 per cent).',
    },
    {
      kind: 'para',
      text: "The figure below draws both contracts as bars, the inflation wedge marked on each.",
    },
    {
      kind: 'figure',
      caption: 'Nominal versus real, drawn as bars. The depositor bar splits 6 per cent nominal into about 2 per cent real plus a 4 per cent wedge; the borrower bar splits 9 per cent into about 3 per cent plus 6 per cent. The wedge is what inflation takes back from the lender and discounts for the borrower — and the exact checks, 1.92 and 2.83 per cent, round to the neat approximations.',
      svg: '<svg viewBox="0 0 800 420" width="100%" role="img" aria-label="Two stacked bars: the depositor six per cent nominal split into two per cent real and a four per cent wedge, and the borrower nine per cent split into three per cent real and a six per cent wedge"><rect x="100" y="42" width="18" height="14" fill="#2563eb"/><text x="126" y="54" font-family="sans-serif" font-size="10.5" fill="#1e293b">real rate — what purchasing power grows by</text><rect x="390" y="42" width="18" height="14" fill="#d97706"/><text x="416" y="54" font-family="sans-serif" font-size="10.5" fill="#1e293b">inflation wedge — what inflation takes back</text><line x1="100" y1="70" x2="760" y2="70" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="120" x2="760" y2="120" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="170" x2="760" y2="170" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="220" x2="760" y2="220" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="270" x2="760" y2="270" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="320" x2="760" y2="320" stroke="#1e293b" stroke-width="2"/><text x="92" y="74" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">10</text><text x="92" y="124" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">8</text><text x="92" y="174" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">6</text><text x="92" y="224" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">4</text><text x="92" y="274" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">2</text><text x="92" y="324" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">0</text><text x="36" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b" transform="rotate(-90 36 195)">interest rate (% a year)</text><rect x="180" y="270" width="100" height="50" fill="#2563eb"/><rect x="180" y="170" width="100" height="100" fill="#d97706"/><text x="230" y="158" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">6% nominal</text><text x="230" y="226" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#ffffff">inflation 4%</text><text x="230" y="302" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#ffffff">real 2%</text><rect x="520" y="245" width="100" height="75" fill="#2563eb"/><rect x="520" y="95" width="100" height="150" fill="#d97706"/><text x="570" y="86" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">9% nominal</text><text x="570" y="174" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#ffffff">inflation 6%</text><text x="570" y="296" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#ffffff">real 3%</text><rect x="316" y="100" width="168" height="180" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/><text x="400" y="126" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e293b">The Fisher check</text><text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">nominal ≈ real + inflation</text><text x="400" y="182" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">depositor: 2 + 4 = 6 ✓</text><text x="400" y="204" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">borrower: 3 + 6 = 9 ✓</text><text x="400" y="234" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">exact: 1.92% and 2.83%</text><text x="400" y="252" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">≈ 2% and 3% once rounded</text><text x="230" y="348" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e293b">The depositor</text><text x="230" y="366" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">6% paid · 4% inflation</text><text x="230" y="382" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">keeps about 2% real</text><text x="570" y="348" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e293b">The borrower</text><text x="570" y="366" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">9% paid · 6% inflation</text><text x="570" y="382" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">really pays about 3%</text><text x="430" y="406" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">two contracts · one wedge — the Fisher split</text></svg>',
    },
    {
      kind: 'para',
      text: "Read the two bars together. The wedge is what inflation takes back from the depositor — her quoted 6 shrinks to 2 in purchasing power — and what it quietly discounts for the borrower — his quoted 9 shrinks to 3. When inflation is expected, contracts price it in; when it surprises, the redistribution is real: unexpected inflation helps borrowers and hurts lenders. Macroeconomics takes that argument further; here the arithmetic is the point.",
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Name on the Idea',
      text: "Both pieces of arithmetic in this lesson carry the mark of the American economist Irving Fisher (1867–1947): the quantity equation in his book The Purchasing Power of Money (1911), and the link between nominal and real rates in his work on interest. The relation has been called the Fisher relation ever since.",
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Note',
      text: "Exam-style questions here usually give a nominal rate and an inflation rate and ask for the real one, or a fresh M, V and Y and ask for P. Write the approximation, then the check: 'r ≈ i − π = 6 − 4 = 2 per cent; exactly, 10,600 ÷ 10,400 = 1.0192.' And whenever the quantity equation appears, keep the hedge: 'with V and Y assumed given.'",
    },
    { kind: 'heading', text: 'The Small Costs, Named' },
    {
      kind: 'para',
      text: "Inflation's arithmetic has small running costs of its own, and two of them have famous names. **Shoe-leather costs**: when inflation is high, cash loses value by the day, so people hold less of it and make more trips to the bank or the ATM — the name jokes about the wear on their shoes. **Menu costs**: changing posted prices costs something — menus reprinted, catalogues reissued, shelves relabelled; the name comes from the restaurant menu. Each is small per person and per firm; across an economy of millions of price tags, they add up.",
    },
    {
      kind: 'para',
      text: "Beyond these two sit the bigger questions — the redistribution between lenders and borrowers met above, the drag on taxed nominal incomes, the noise inflation puts into price signals — and the full register of costs, with honest sizes, belongs to the Macroeconomics book. Here the two names are enough: you can now say what each cost is, and why both exist only because changing prices is itself costly.",
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'shoe-leather costs',
          def: 'the small costs of economising on cash when inflation is high — extra trips to the bank or ATM, because idle cash loses value',
        },
        {
          term: 'menu costs',
          def: 'the small costs of changing posted prices — reprinting menus and catalogues, relabelling shelves',
        },
        {
          term: 'inflation wedge',
          def: 'the part of a nominal interest rate that merely keeps pace with inflation — the wedge between the nominal and the real rate',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'With M = 500, V = 4 and Y = 100, the quantity equation gives P =',
          options: ['2', '5', '20', '25'],
          answer: 2,
          explain:
            'The rule gives $P = \\frac{500 \\times 4}{100} = 20$, the only value balancing both sides at 2000. The 5 forgets V, the 25 inverts the division, and the 2 divides Y by V.',
        },
        {
          q: 'In the doubling illustration, which pair is held constant by assumption?',
          options: ['M and V', 'M and P', 'V and Y', 'P and Y'],
          answer: 2,
          explain:
            'The illustration holds velocity and output while M doubles and P follows; any pair containing M would stop the experiment, and holding P would assume the answer.',
        },
        {
          q: 'A borrower pays 9 per cent nominal while inflation is 6 per cent. The real rate paid is about',
          options: ['15 per cent', '3 per cent', '6 per cent', '1.5 per cent'],
          answer: 1,
          explain:
            'The Fisher approximation gives $r \\approx 9 - 6 = 3$ per cent; adding instead of subtracting gives 15, and the nominal 6 ignores inflation. The exact check, 10,900 ÷ 10,600 = 1.0283, confirms about 2.83, which rounds to 3.',
        },
        {
          q: 'The classical claim — money growth shows up as inflation — holds in the long run provided',
          options: [
            'the government caps prices by law',
            'velocity and output are given',
            'banks hold no reserves',
            'money is backed by gold',
          ],
          answer: 1,
          explain:
            'The claim needs V and Y given, so money growth has nowhere to go but prices; a price cap would only hide inflation, and reserves and gold backing are not the assumption.',
        },
        {
          q: 'Menu costs are best described as',
          options: [
            'the rising cost of restaurant meals',
            'the small costs of changing posted prices',
            'the wear on shoes from extra bank trips',
            'a tax on cash withdrawals',
          ],
          answer: 1,
          explain:
            'Menu costs are the costs of re-pricing — reprinting menus, relabelling shelves. The rising cost of meals is inflation itself, the wear on shoes is the shoe-leather cost, and no tax is implied.',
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
              q: 'Take M = 600, V = 4 and Y = 120 as assumed values. Find P and check the identity.',
              solution: [
                'Take the rule: $P = \\frac{M \\times V}{Y}$.',
                'Substitute: $P = \\frac{600 \\times 4}{120} = \\frac{2400}{120} = 20$.',
                'Check the left side: $600 \\times 4 = 2400$.',
                'Check the right side: $20 \\times 120 = 2400$.',
                'Hence P = 20 and both sides agree at 2400.',
              ],
              answer: 'P = 20; both sides equal 2400.',
            },
            {
              q: 'A deposit offers 7 per cent nominal and inflation is 3 per cent. Find the real rate by the approximation, and check it exactly.',
              solution: [
                'Take the approximation: $r \\approx i - \\pi = 7 - 3 = 4$ per cent.',
                'Grow a rupee: $1 \\times 1.07 = 1.07$.',
                'Grow the basket: $1 \\times 1.03 = 1.03$.',
                'Divide: $\\frac{1.07}{1.03} = 1.0388$, about 3.88 per cent.',
                'Hence the real rate is about 4 per cent (exact: 3.88).',
              ],
              answer: 'Real ≈ 4 per cent (exactly about 3.88 per cent).',
            },
            {
              q: 'A depositor puts ₹50,000 at 5 per cent nominal while inflation is also 5 per cent. What happens to her purchasing power? Check in rupees.',
              solution: [
                'Take the approximation: $r \\approx 5 - 5 = 0$ per cent.',
                'Grow the deposit: $50000 \\times 1.05 = 52500$ rupees.',
                'Grow the old basket: $50000 \\times 1.05 = 52500$ rupees.',
                'Divide: $\\frac{52500}{52500} = 1$ — purchasing power has not moved.',
                'Hence a nominal rate equal to inflation keeps purchasing power exactly flat.',
              ],
              answer: 'Real rate 0 — purchasing power unchanged.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Money grows from 800 to 1000 over a year, with V = 5 and Y = 200 held by assumption. Find the price level before and after, and the inflation rate.',
              solution: [
                'Take the rule for the first level: $P = \\frac{M \\times V}{Y}$.',
                'Before: $P = \\frac{800 \\times 5}{200} = \\frac{4000}{200} = 20$.',
                'After: $P = \\frac{1000 \\times 5}{200} = \\frac{5000}{200} = 25$.',
                'Take the inflation rate: $\\frac{25 - 20}{20} = 0.25$, or 25 per cent.',
                'Check against money growth: $\\frac{1000 - 800}{800} = 0.25$ — also 25 per cent, as the claim predicts with V and Y held.',
                'Hence the price level rises from 20 to 25 and inflation is 25 per cent.',
              ],
              answer: 'P from 20 to 25; inflation 25 per cent, matching money growth.',
            },
            {
              q: 'A borrower owes ₹2,00,000 at 8 per cent nominal while inflation is 5 per cent. Find the real rate by the approximation and check it exactly.',
              solution: [
                'Take the approximation: $r \\approx 8 - 5 = 3$ per cent.',
                'Grow the debt in rupees: $200000 \\times 1.08 = 216000$.',
                'Grow the old basket: $200000 \\times 1.05 = 210000$.',
                'Divide: $\\frac{216000}{210000} = 1.0286$, so the real burden grows by about 2.86 per cent.',
                'Hence the borrower really pays about 3 per cent over inflation.',
              ],
              answer: 'Real ≈ 3 per cent (exactly about 2.86 per cent).',
              figures: [
                {
                  caption: 'The borrower bar: 8 per cent nominal splits into about 3 per cent real plus the 5 per cent inflation wedge — check: 3 + 5 = 8.',
                  svg: '<svg viewBox="0 0 440 290" width="100%" role="img" aria-label="One stacked bar splitting an 8 per cent nominal rate into 3 per cent real and a 5 per cent inflation wedge"><line x1="70" y1="62" x2="400" y2="62" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="146" x2="400" y2="146" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="230" x2="400" y2="230" stroke="#1e293b" stroke-width="2"/><text x="62" y="66" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">8</text><text x="62" y="150" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">4</text><text x="62" y="234" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">0</text><text x="24" y="146" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b" transform="rotate(-90 24 146)">rate (% a year)</text><rect x="170" y="62" width="100" height="105" fill="#d97706"/><rect x="170" y="167" width="100" height="63" fill="#2563eb"/><text x="220" y="52" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">8% nominal</text><text x="220" y="120" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#ffffff">inflation 5%</text><text x="220" y="205" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#ffffff">real ≈ 3%</text><text x="220" y="258" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">check: 3 + 5 = 8 ✓</text><text x="220" y="276" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">exact: 2.86% ≈ 3%</text></svg>',
                },
              ],
            },
            {
              q: 'A lender wants a real return of 4 per cent and expects inflation of 9 per cent. What nominal rate should the contract quote, by the approximation and exactly?',
              solution: [
                'Take the approximation: $i \\approx r + \\pi = 4 + 9 = 13$ per cent.',
                'Take the exact relation: $(1+i) = (1+r)(1+\\pi)$.',
                'Substitute: $1 + i = 1.04 \\times 1.09 = 1.1336$.',
                'So the exact nominal rate is 13.36 per cent.',
                'Hence a quote of 13 per cent is close; a quote of 13.36 per cent delivers exactly 4 per cent real at 9 per cent inflation.',
              ],
              answer: 'About 13 per cent by the approximation; exactly 13.36 per cent.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter8: Chapter = {
  number: 8,
  slug: 'money-and-banking-first-pass',
  title: 'Money and Banking: First Pass',
  summary:
    'Money\u2019s functions and forms; the bank as the intermediary\u2019s first pass with the credit-creation seed; the RBI named as the institution\u2019s head; and inflation\u2019s first arithmetic — too much money chasing too few goods told honestly.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
