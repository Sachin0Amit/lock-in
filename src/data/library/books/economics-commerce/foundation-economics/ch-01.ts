import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 1: The Economic Problem
 *
 * LESSONS WRITTEN: 1.1 Scarcity and Choice, 1.2 Opportunity Cost Arithmetic, 1.3 The Agent Register, 1.4 Positive versus Normative, 1.5 FYI: Adam Smith and the Invisible Hand, 1.6 CASE STUDY: Monopoly Drugs versus Generic Drugs, 1.7 Society
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-scarcity-and-choice',
  number: '1.1',
  title: 'Scarcity and Choice',
  concepts: [
    'Unlimited wants and limited resources',
    'Scarcity',
    'Economic goods and free goods',
    'Choice',
    'What, how and for whom to produce',
    'Factors of production and their payments',
    'Goods and services',
    'Scarcity versus shortage',
  ],
  objectives: [
    'Define scarcity and use the wants-against-resources test to classify a good as scarce (an economic good) or free.',
    'Explain why scarcity forces choice, and state the three basic economic questions every society must answer.',
    'Identify the four factors of production in a given situation and name the payment each one earns.',
    'Distinguish a good from a service, and a shortage from scarcity, with an example of each.',
    'Allocate a fixed budget or a fixed number of hours among competing wants, and account for every rupee or hour.',
  ],
  prerequisites: [],
  blocks: [
    {
      kind: 'para',
      text: 'Every economics course begins with one uncomfortable fact: we cannot have everything we want. A household would like a larger flat, a scooter, school books and some savings in the same month. A student would like eight hours of sleep, full attendance, three hours of study and an evening with friends, every day. A country would like more schools, more hospitals and lower taxes, all at once. What stands in the way is not laziness but a condition that nobody can abolish. This lesson names it, measures it in rupees and in hours, and follows it to its consequences.',
    },
    {
      kind: 'heading',
      text: 'Wants Are Unlimited, Resources Are Limited',
    },
    {
      kind: 'para',
      text: 'A **want** is a desire for a good or a service that a person would satisfy if she could. Wants are **unlimited**: satisfy one, and another steps forward. The family that gets a bicycle begins to want a scooter; the family with a scooter begins to want a small car. Wants also differ in **urgency**: food comes before a festival, and textbooks before a new phone. That ranking is what makes choosing possible.',
    },
    {
      kind: 'para',
      text: '**Resources** are the means of satisfying wants: time and income, and the land, labour, tools and skills that produce what we use. All of them are **limited**. A day has 24 hours. A household\'s income for the month is a fixed sum. A farmer\'s field covers 2 hectares — not 3, and not 20. Using a resource for one purpose leaves less of it for every other.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Scarcity, economic goods and free goods',
      text: '**Scarcity** is said to exist when people would want more of a good or a service than is available, if it could be had for nothing, so that obtaining more of it requires giving up something else. A good is said to be **scarce**, or an **economic good**, when $W > R$ at a zero price, where $W$ is the quantity people would want and $R$ the quantity available; it is a **free good** when $W \\le R$ at a zero price. Thus, scarcity is the condition $W > R$, and it holds at every price above zero as well.',
    },
    {
      kind: 'para',
      text: 'Free goods are rare. Sunshine falling on an open field and the air on a hilltop come closest: nobody gives up anything to take them. Almost everything else is an economic good. It carries a positive price, and producing more of it uses up land, labour, capital or time. Even air and water can cross the line. Clean air in a traffic-choked city and safe water in a drought-hit district are scarce, which is why people pay for purifiers, filters and bottled water.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Free of charge is not a free good',
      text: 'A good given away at a zero price is almost always still scarce. Tuition in a government school and water from a public tap cost the user nothing, yet each is rationed by something other than price: an admission cut-off, a queue at the tap. That rationing is the proof of scarcity. To an economist, "free" means abundant, not unpaid.',
    },
    {
      kind: 'para',
      text: 'Numbers make the gap plain. Take, as an assumed case, a household with an income of Rs 20,000 for the month and five wants: rent Rs 8,000; food and groceries Rs 6,000; school fees and books Rs 3,000; electricity, cooking gas and phone Rs 2,000; and a scooter repair Rs 4,000. The wants add up to $8{,}000 + 6{,}000 + 3{,}000 + 2{,}000 + 4{,}000 = 23{,}000$, which exceeds the income by $23{,}000 - 20{,}000 = 3{,}000$. The figure below draws these numbers to a single scale: the upper bar is the five wants laid end to end, the lower bar is the income, and the wants bar runs Rs 3,000 past it.',
    },
    {
      kind: 'figure',
      caption: 'Wants against resources for a household with Rs 20,000 a month. The upper bar is its five wants laid end to end, Rs 23,000 in all; the lower bar is its income. The wants bar overhangs the dashed line by Rs 3,000, and that overhang is what forces the household to choose.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 272" width="100%" role="img" aria-label="Two horizontal bars drawn to the same scale for a household with Rs 20,000 of monthly income. The upper bar, labelled Wants: five wants added up, Rs 23,000, is divided into five coloured segments in order: rent Rs 8,000, food Rs 6,000, school fees Rs 3,000, electricity, cooking gas and phone Rs 2,000, and scooter repair Rs 4,000. The lower green bar, labelled Resources: monthly income, Rs 20,000, is shorter. An orange dashed line marks where the resources bar ends; the wants bar continues Rs 3,000 beyond it, and the label gap Rs 3,000 sits beside the overhang. A legend names the five segments, and the footer states that the overhang is why the household must choose."> <text x="360" y="26" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1e293b">Wants against resources — one household, one month</text> <text x="24" y="56" font-size="12.5" font-weight="700" fill="#1e293b">Wants: five wants added up</text> <text x="696" y="56" font-size="12.5" text-anchor="end" font-weight="700" fill="#7c3aed">Rs 23,000</text> <rect x="24" y="66" width="232" height="30" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><rect x="256" y="66" width="174" height="30" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><rect x="430" y="66" width="87" height="30" fill="#059669" stroke="#059669" stroke-width="1.4"/><rect x="517" y="66" width="58" height="30" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><rect x="575" y="66" width="116" height="30" fill="#d97706" stroke="#d97706" stroke-width="1.4"/> <text x="140.0" y="85.2" font-size="11.5" text-anchor="middle" font-weight="700" fill="#1e293b">8,000</text> <text x="343.0" y="85.2" font-size="11.5" text-anchor="middle" font-weight="700" fill="#1e293b">6,000</text> <text x="473.5" y="85.2" font-size="11.5" text-anchor="middle" font-weight="700" fill="#1e293b">3,000</text> <text x="546.0" y="85.2" font-size="11.5" text-anchor="middle" font-weight="700" fill="#1e293b">2,000</text> <text x="633.0" y="85.2" font-size="11.5" text-anchor="middle" font-weight="700" fill="#1e293b">4,000</text> <rect x="24" y="134" width="580" height="30" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/> <line x1="604" y1="96" x2="604" y2="134" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/> <text x="24" y="120" font-size="12.5" font-weight="700" fill="#1e293b">Resources: monthly income</text> <text x="596.0" y="120" font-size="12.5" text-anchor="end" font-weight="700" fill="#1e293b">Rs 20,000</text> <text x="612.0" y="120" font-size="11" font-weight="700" fill="#7c3aed">gap: Rs 3,000</text> <rect x="24" y="184" width="12" height="12" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/> <text x="42" y="194" font-size="11" fill="#334155">rent — Rs 8,000</text> <rect x="170" y="184" width="12" height="12" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/> <text x="188" y="194" font-size="11" fill="#334155">food — Rs 6,000</text> <rect x="316" y="184" width="12" height="12" fill="#059669" stroke="#059669" stroke-width="1.4"/> <text x="334" y="194" font-size="11" fill="#334155">school fees — Rs 3,000</text> <rect x="24" y="208" width="12" height="12" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/> <text x="42" y="218" font-size="11" fill="#334155">electricity, cooking gas and phone — Rs 2,000</text> <rect x="380" y="208" width="12" height="12" fill="#d97706" stroke="#d97706" stroke-width="1.4"/> <text x="398" y="218" font-size="11" fill="#334155">scooter repair — Rs 4,000</text> <text x="360" y="248" font-size="11" text-anchor="middle" fill="#334155">The wants bar runs Rs 3,000 past the resources bar. That overhang is why the household must choose.</text> </svg>',
    },
    {
      kind: 'para',
      text: 'Two features of this gap deserve attention. First, it does not close when income rises, at least not for long. If the income doubled to Rs 40,000, the five wants would be affordable, but new ones would soon appear — a second-hand car, a laptop, private tuition — and the list would again outrun the income. Second, the gap is not the same thing as poverty: a household earning Rs 2,00,000 a month faces it too, because its wants simply cost more. Scarcity is a relationship between wants and resources, not a level of income, and nobody is given more than 24 hours in a day.',
    },
    {
      kind: 'heading',
      text: 'Choice: The Forced Consequence of Scarcity',
    },
    {
      kind: 'para',
      text: 'Because the household cannot meet all five wants in full, it must **choose**. It ranks the wants by urgency, meets some in full, and postpones or scales down the rest. A **choice** is the selection of one use of a resource from among competing uses that cannot all be adopted. Scarcity makes choice unavoidable: to decline to choose is itself a choice, and usually the worst one.',
    },
    {
      kind: 'example',
      title: 'Choosing with Rs 20,000: which of its five wants can the household satisfy?',
      steps: [
        'The household has Rs 20,000 and five wants costing Rs 23,000 in all, so Rs 3,000 of wants must go unsatisfied.',
        'Take the four most urgent wants first: rent, food, school fees and the utility bills.',
        'Now, $8{,}000 + 6{,}000 + 3{,}000 + 2{,}000 = 19{,}000$.',
        'So, the money left for the fifth want, the scooter repair, is $20{,}000 - 19{,}000 = 1{,}000$.',
        'Hence the household pays for the four urgent wants in full, spends the remaining Rs 1,000 on the most urgent part of the repair, and postpones the other Rs 3,000 of the repair to a later month.',
      ],
      answer: 'Four wants are met in full at Rs 19,000, the scooter repair is cut to Rs 1,000, and the rest of the repair is postponed. All Rs 20,000 is accounted for.',
    },
    {
      kind: 'para',
      text: 'Every choice has the same shape: something is given up. The Rs 3,000 of repair that is postponed is the want the household sacrificed. Economists call the value of the next best alternative given up the **opportunity cost** of a choice; the next lesson computes it. Here we need only the rule that every such choice obeys: a fixed resource can be divided only up to the amount available.',
    },
    {
      kind: 'formula',
      name: 'The allocation identity',
      latex: 'x_1 + x_2 + \\cdots + x_n \\le B',
      note: 'The amounts of one fixed resource — money, hours or land — used on $n$ different wants can never exceed the amount $B$ available. A new use must reduce an existing use.',
    },
    {
      kind: 'para',
      text: 'A student meets the same condition with time in place of money. Suppose her committed hours are sleep 8, college 7, self-study 3, travel 2 and meals 2.',
    },
    {
      kind: 'derivation',
      title: 'A Student\'s Day: Why an Added Hour Must Come from Somewhere',
      statement: 'Show that the student has 2 hours of leisure left in a 24-hour day, and find what happens to leisure if a one-hour yoga class is added with every other use unchanged.',
      steps: [
        {
          label: 'State the fixed total',
          formula: '\\text{hours in a day} = 24',
          explanation: 'A day has 24 hours, and this total cannot be increased, so it is the budget.',
        },
        {
          label: 'Add the committed hours',
          formula: '8 + 7 + 3 + 2 + 2 = 22',
          explanation: 'Sleep, college, self-study, travel and meals together use 22 hours.',
        },
        {
          label: 'Subtract to find what remains',
          formula: '24 - 22 = 2',
          explanation: 'The hours not committed to anything are leisure: 2 hours.',
        },
        {
          label: 'Add the new activity',
          formula: '24 - (8 + 7 + 3 + 2 + 2 + 1) = 1',
          explanation: 'The yoga class takes one hour. The total is still 24, so leisure falls to 1 hour.',
        },
      ],
      result: 'Leisure is $2$ hours before the yoga class and $1$ hour after it. The extra hour comes out of leisure: an added use of a fixed resource always reduces some other use.',
    },
    {
      kind: 'para',
      text: 'Choice is not made only by households and students. A whole society meets scarcity too, and must answer three basic questions on a larger scale.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The three basic economic questions',
      text: 'Because resources are scarce, every society — a village, a city or a nation — is said to face three basic economic questions: **what to produce** (which goods and services, and in what quantities), **how to produce them** (by which technique, and with which combination of the factors of production) and **for whom to produce** (who is to receive the output). They are also called the central problems of an economy. Thus, what, how and for whom are the three choices that scarcity forces on every economy, and together with scarcity and choice they make up the economic problem.',
    },
    {
      kind: 'para',
      text: 'The first question — **what to produce** — chooses between competing uses of the same resources: the land, labour and capital that build a mall cannot also build a hospital. The second — **how to produce** — chooses a technique: many labourers with hand tools (a labour-intensive method) or a few operators with machines (a capital-intensive method). The Mahatma Gandhi National Rural Employment Guarantee Act, which promises rural households up to 100 days of paid manual work a year, is a deliberate choice of a labour-intensive method for some public work. The third — **for whom to produce** — chooses who receives the output: those who can pay, or a wider circle reached through ration shops, mid-day meals in schools and free vaccination. No economy escapes these three questions.',
    },
    {
      kind: 'table',
      caption: 'The three basic economic questions, with the choice each one asks',
      head: ['Question', 'The choice it asks', 'An example'],
      rows: [
        ['What to produce', 'Which goods and services to make, and how much of each', 'More public money for schools or for highways'],
        ['How to produce', 'Which technique to use: many workers with simple tools, or fewer workers with machines', 'A village road dug by hand, or laid by a paving machine'],
        ['For whom to produce', 'Who is to receive the goods and services produced', 'Food grains sold in the open market, or supplied at a subsidised price through ration shops'],
      ],
    },
    {
      kind: 'heading',
      text: 'The Factors of Production and Their Payments',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Factors of production and their payments',
      text: 'The **factors of production** are said to be the resources that are combined to produce goods and services. They are four: **land** (all natural resources), **labour** (human effort, physical or mental), **capital** (produced means of production) and **entrepreneurship** (the organising of the other three and the bearing of risk). Each earns a payment: land earns **rent**, labour earns **wages**, capital earns **interest** and entrepreneurship earns **profit**. Thus, the four factors earn four payments: rent, wages, interest and profit.',
    },
    {
      kind: 'para',
      text: '**Land** is every natural resource used in production, not merely the ground: soil, water, forests, minerals and coal. A farmer\'s 2-hectare field is land, and so is the canal water that irrigates it. Its payment is **rent**. **Labour** is human effort, physical or mental. The farm worker who harvests, the teacher, the coder and the doctor all supply it, and it cannot be separated from the person who supplies it. Its payment is a **wage** (or a salary).',
    },
    {
      kind: 'para',
      text: '**Capital** is the word most often misunderstood. In economics it does not mean money. Capital is **produced means of production** — goods that people have made, not to consume, but to use in making other goods and services: the tractor and the pump on a farm, a loom, a delivery van, a factory building. The test is simple: if it was made by people and is used to produce something else, it is capital. Its payment is **interest**, the return on the funds tied up in those machines — clearest in the interest a farmer pays on the loan for a tractor.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Money is not capital',
      text: 'In everyday speech, "capital" means money. In economics, money is not a factor of production: a rupee note cannot plough a field or stitch a shirt. Money buys capital — the tractor, the loom, the van — and those produced goods are the factor. When a question asks you to identify capital, look for machines, tools and buildings, never for cash.',
    },
    {
      kind: 'para',
      text: '**Entrepreneurship**, also called enterprise, is the fourth factor. The entrepreneur decides what to produce and how, brings the other three factors together, introduces new products or methods, and bears the risk: if the crop fails or a shop\'s stock stays unsold, the loss is the entrepreneur\'s. The payment is **profit**. Unlike rent, wages and interest, profit can be negative: it is whatever remains after the other three factors have been paid.',
    },
    {
      kind: 'table',
      caption: 'The four factors of production, with an example and the payment each earns',
      head: ['Factor', 'What it means', 'An example', 'Payment'],
      rows: [
        ['Land', 'All natural resources used in production', 'A 2-hectare field; water in a canal', 'Rent'],
        ['Labour', 'Human effort, physical or mental', 'Farm workers harvesting; a teacher', 'Wages (or a salary)'],
        ['Capital', 'Produced means of production: goods made in order to produce other goods', 'A tractor; a loom; a delivery van', 'Interest'],
        ['Entrepreneurship', 'Organising the other factors, innovating and bearing the risk', 'The farmer who chooses the crop and bears any loss', 'Profit'],
      ],
    },
    {
      kind: 'para',
      text: 'The figure below maps each factor to the payment it earns, and shows the four flowing together into production.',
    },
    {
      kind: 'figure',
      caption: 'The four factors of production and the payments they earn. Each box names a factor with examples; the green chip beneath it names its payment. Notice that the four factors meet in production, and that the output of production is goods and services.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 352" width="100%" role="img" aria-label="A map of the four factors of production in a row of four boxes: Land, with soil, water, minerals and a 2-hectare field as examples; Labour, with the farm workers, the teacher and the coder; Capital, with the tractor, the pump, the loom and the van; and Entrepreneurship, the farmer who decides and bears the risk. An arrow from each box leads to a green chip naming the payment it earns: earns rent, earns wages, earns interest and earns profit. Arrows from the four chips lead down to a bar reading Production: the four factors working together, and an arrow from there leads to a bar reading Output: goods and services, with wheat and cloth, a haircut and a bus ride as examples. The footer states that each factor is paid out of the value of the output: rent plus wages plus interest plus profit."> <text x="360" y="26" font-size="13.5" text-anchor="middle" font-weight="700" fill="#1e293b">The four factors of production and the payment each earns</text> <rect x="24" y="48" width="162" height="68" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/> <text x="105.0" y="71" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b">Land</text> <text x="105.0" y="91" font-size="11" text-anchor="middle" fill="#334155">soil, water, minerals,</text> <text x="105.0" y="106" font-size="11" text-anchor="middle" fill="#334155">a 2-hectare field</text> <line x1="105" y1="120" x2="105" y2="130" stroke="#2563eb" stroke-width="1.6"/> <polygon points="105.0,136 101.4,128 108.6,128" fill="#2563eb"/> <rect x="30" y="144" width="150" height="28" rx="5" fill="#1e293b"/> <text x="105.0" y="163" font-size="11.5" text-anchor="middle" font-weight="700" fill="#ffffff">earns rent</text> <line x1="105" y1="176" x2="105" y2="196" stroke="#2563eb" stroke-width="1.6"/> <polygon points="105.0,204 101.4,196 108.6,196" fill="#2563eb"/> <rect x="194" y="48" width="162" height="68" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/> <text x="275.0" y="71" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b">Labour</text> <text x="275.0" y="91" font-size="11" text-anchor="middle" fill="#334155">the farm workers,</text> <text x="275.0" y="106" font-size="11" text-anchor="middle" fill="#334155">the teacher, the coder</text> <line x1="275" y1="120" x2="275" y2="130" stroke="#d97706" stroke-width="1.6"/> <polygon points="275.0,136 271.4,128 278.6,128" fill="#d97706"/> <rect x="200" y="144" width="150" height="28" rx="5" fill="#1e293b"/> <text x="275.0" y="163" font-size="11.5" text-anchor="middle" font-weight="700" fill="#ffffff">earns wages</text> <line x1="275" y1="176" x2="275" y2="196" stroke="#d97706" stroke-width="1.6"/> <polygon points="275.0,204 271.4,196 278.6,196" fill="#d97706"/> <rect x="364" y="48" width="162" height="68" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/> <text x="445.0" y="71" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b">Capital</text> <text x="445.0" y="91" font-size="11" text-anchor="middle" fill="#334155">the tractor, the pump,</text> <text x="445.0" y="106" font-size="11" text-anchor="middle" fill="#334155">the loom, the van</text> <line x1="445" y1="120" x2="445" y2="130" stroke="#059669" stroke-width="1.6"/> <polygon points="445.0,136 441.4,128 448.6,128" fill="#059669"/> <rect x="370" y="144" width="150" height="28" rx="5" fill="#1e293b"/> <text x="445.0" y="163" font-size="11.5" text-anchor="middle" font-weight="700" fill="#ffffff">earns interest</text> <line x1="445" y1="176" x2="445" y2="196" stroke="#059669" stroke-width="1.6"/> <polygon points="445.0,204 441.4,196 448.6,196" fill="#059669"/> <rect x="534" y="48" width="162" height="68" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/> <text x="615.0" y="71" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b">Entrepreneurship</text> <text x="615.0" y="91" font-size="11" text-anchor="middle" fill="#334155">the farmer who decides</text> <text x="615.0" y="106" font-size="11" text-anchor="middle" fill="#334155">and bears the risk</text> <line x1="615" y1="120" x2="615" y2="130" stroke="#7c3aed" stroke-width="1.6"/> <polygon points="615.0,136 611.4,128 618.6,128" fill="#7c3aed"/> <rect x="540" y="144" width="150" height="28" rx="5" fill="#1e293b"/> <text x="615.0" y="163" font-size="11.5" text-anchor="middle" font-weight="700" fill="#ffffff">earns profit</text> <line x1="615" y1="176" x2="615" y2="196" stroke="#7c3aed" stroke-width="1.6"/> <polygon points="615.0,204 611.4,196 618.6,196" fill="#7c3aed"/> <rect x="24" y="208" width="672" height="32" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/> <text x="360" y="229" font-size="12.5" text-anchor="middle" font-weight="700" fill="#1e293b">Production: the four factors working together</text> <line x1="360" y1="244" x2="360" y2="262" stroke="#7c3aed" stroke-width="1.6"/> <polygon points="360,270 356.4,262 363.6,262" fill="#7c3aed"/> <rect x="24" y="274" width="672" height="32" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/> <text x="360" y="295" font-size="12.5" text-anchor="middle" font-weight="700" fill="#1e293b">Output: goods and services — wheat and cloth, a haircut, a bus ride</text> <text x="360" y="332" font-size="11" text-anchor="middle" fill="#334155">Each factor is paid out of the value of the output: rent + wages + interest + profit.</text> </svg>',
    },
    {
      kind: 'para',
      text: 'The four factors are categories, not four kinds of people. A farmer who owns her field, works on it, has bought a pump with a loan and decides what to sow supplies all four at once. Economists still separate her four roles, because each earns a different payment.',
    },
    {
      kind: 'example',
      title: 'A farmer with 2 hectares: identify the four factors and compute what each is paid.',
      steps: [
        'Take the facts (all values assumed): the farmer leases 2 hectares at Rs 30,000 a hectare for the season, hires 2 labourers for 10 days at Rs 500 a day, pays Rs 8,000 as interest on the loan for his tractor, and sells the crop for Rs 90,000.',
        'The 2 hectares are land, and their payment is rent: $2 \\times 30{,}000 = 60{,}000$ rupees.',
        'The labourers are labour, and their payment is wages: $2 \\times 10 \\times 500 = 10{,}000$ rupees.',
        'The tractor is capital, and its payment is interest: Rs 8,000.',
        'Now, the farmer himself is the entrepreneur, so he receives what is left after the other three factors are paid.',
        'So, profit $= 90{,}000 - 60{,}000 - 10{,}000 - 8{,}000 = 12{,}000$ rupees.',
        'Hence rent is Rs 60,000, wages Rs 10,000, interest Rs 8,000 and profit Rs 12,000.',
      ],
      answer: 'Rent Rs 60,000 + wages Rs 10,000 + interest Rs 8,000 + profit Rs 12,000 = Rs 90,000, the value of the crop.',
    },
    {
      kind: 'derivation',
      title: 'Profit Is What Remains',
      statement: 'Show that the four factor payments in the farmer\'s season use up the whole value of the crop, and find the remainder if the crop had sold for only Rs 70,000.',
      steps: [
        {
          label: 'Add the three fixed payments',
          formula: '60{,}000 + 10{,}000 + 8{,}000 = 78{,}000',
          explanation: 'Rent, wages and interest are fixed in advance by the lease, the daily wage and the loan, whatever the crop earns.',
        },
        {
          label: 'Take the profit as the remainder',
          formula: '\\text{profit} = \\text{value of output} - (\\text{rent} + \\text{wages} + \\text{interest})',
          explanation: 'The entrepreneur is paid last, with whatever remains after the other three factors.',
        },
        {
          label: 'Check that the four payments use up the output',
          formula: '60{,}000 + 10{,}000 + 8{,}000 + 12{,}000 = 90{,}000',
          explanation: 'The four payments together equal the value of the crop: nothing is left over and nothing is missing.',
        },
        {
          label: 'Repeat with a poorer harvest',
          formula: '70{,}000 - 78{,}000 = -8{,}000',
          explanation: 'If the crop sells for Rs 70,000, the remainder is negative: a loss of Rs 8,000. This is what bearing the risk means.',
        },
      ],
      result: 'Factor payments use up the value of output: $60{,}000 + 10{,}000 + 8{,}000 + 12{,}000 = 90{,}000$. At a revenue of $70{,}000$ the remainder is $-8{,}000$, a loss of Rs $8{,}000$.',
    },
    {
      kind: 'formula',
      name: 'Profit as a remainder',
      latex: '\\text{profit} = \\text{revenue} - \\text{rent} - \\text{wages} - \\text{interest}',
      note: 'The entrepreneur is paid last, with what remains after the other three factors. A positive remainder is profit; a negative one is a loss.',
    },
    {
      kind: 'heading',
      text: 'Goods and Services: Two Kinds of Output',
    },
    {
      kind: 'para',
      text: 'The four factors are combined to make output, and output comes in two forms. A **good** is said to be a tangible product of production — an object that can be seen, touched and stored. A **service** is said to be an intangible product — an act or a performance that is consumed as it is produced. Thus, wheat, cloth and a book are goods, while a haircut, a bus ride and a doctor\'s consultation are services.',
    },
    {
      kind: 'para',
      text: 'For example, classify four everyday items.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'A bag of atta is a good: it can be kept in a kitchen and used over a month.',
        'A haircut is a service: it cannot be stored, and it is consumed while the barber performs it.',
        'An auto-rickshaw ride is a service, although the vehicle that provides it is a good.',
        'A smartphone is a good; the streaming of a film on it is a service.',
      ],
    },
    {
      kind: 'para',
      text: 'The boundary is not always sharp: a cup of tea at a roadside stall bundles goods — tea leaves, milk and sugar — with the service of preparing and serving it. To classify, look for the dominant feature. Can it be stored and handed over? Then it is a good. Is it an act that vanishes as it is performed? Then it is a service. Services are scarce in the same sense as goods: a haircut uses half an hour of the barber\'s time, and the shop, chair and scissors are land and capital.',
    },
    {
      kind: 'heading',
      text: 'Scarcity Against Shortage',
    },
    {
      kind: 'para',
      text: 'In everyday speech, "scarce" and "short" are used as if they meant the same thing. In economics they name two different situations. Scarcity is permanent; a shortage is temporary.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Shortage',
      text: 'A **shortage** is said to exist when, at the price ruling in a market, buyers wish to buy more of a good than sellers wish to sell. Thus, a shortage means $Q_d > Q_s$ at the ruling price, where $Q_d$ is the quantity buyers want and $Q_s$ the quantity sellers offer. Because it depends on the ruling price, a shortage disappears when the price changes or when more of the good is supplied.',
    },
    {
      kind: 'para',
      text: 'Scarcity does not depend on the price. Onions are scarce at Rs 40 a kg, at Rs 60 a kg and at Rs 200 a kg: at every price people would want more if they were free, and producing more needs land, labour and capital. A shortage exists only at the ruling price. If the price rises, some buyers buy less and some sellers bring more, and the shortage disappears. Chapter 3 explains why the price moves; here we need only the conclusion. A shortage ends; scarcity remains.',
    },
    {
      kind: 'para',
      text: 'Take onions, with assumed values. At Rs 40 a kg, buyers want 100 kg and sellers offer 60 kg, so the shortage is $100 - 60 = 40$ kg. At Rs 60 a kg, buyers want 70 kg and sellers offer 70 kg, and the shortage is $70 - 70 = 0$ kg. The figure below sets the two situations side by side, on the same scale.',
    },
    {
      kind: 'figure',
      caption: 'A shortage ends; scarcity does not. At Rs 40 a kg buyers want 100 kg of onions and sellers offer 60 kg, a shortage of 40 kg. At Rs 60 a kg both quantities are 70 kg and the shortage is zero. Notice what has not changed: onions still carry a price, so they are still scarce.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 232" width="100%" role="img" aria-label="Two panels of horizontal bars compare how many kilograms of onions buyers want with how many sellers offer. In the left panel, at Rs 40 a kg, buyers want 100 kg and sellers offer 60 kg; an orange bracket under the overhang of the buyers bar is labelled shortage: 40 kg. An orange arrow marked price rises points from the left panel to the right panel. In the right panel, at Rs 60 a kg, buyers want 70 kg and sellers offer 70 kg; the two bars end at the same dashed line and the label reads no shortage: 0 kg. The footer states that at Rs 60 a kg the shortage has gone but onions are still scarce, because they still carry a price."> <text x="360" y="26" font-size="13.5" text-anchor="middle" font-weight="700" fill="#1e293b">A shortage ends when the price changes; scarcity does not</text> <text x="230" y="58" font-size="12.5" text-anchor="middle" font-weight="700" fill="#334155">At Rs 40 a kg</text> <text x="590" y="58" font-size="12.5" text-anchor="middle" font-weight="700" fill="#334155">At Rs 60 a kg</text> <text x="130" y="92" font-size="11.5" text-anchor="end" font-weight="700" fill="#1e293b">Buyers want</text> <rect x="142" y="74" width="150" height="26" fill="#d97706" stroke="#d97706" stroke-width="1.4"/> <text x="300.0" y="92" font-size="11.5" font-weight="700" fill="#1e293b">100 kg</text> <text x="130" y="130" font-size="11.5" text-anchor="end" font-weight="700" fill="#1e293b">Sellers offer</text> <rect x="142" y="112" width="90" height="26" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/> <text x="240.0" y="130" font-size="11.5" font-weight="700" fill="#1e293b">60 kg</text> <text x="490" y="92" font-size="11.5" text-anchor="end" font-weight="700" fill="#1e293b">Buyers want</text> <rect x="502" y="74" width="105" height="26" fill="#d97706" stroke="#d97706" stroke-width="1.4"/> <text x="615.0" y="92" font-size="11.5" font-weight="700" fill="#1e293b">70 kg</text> <text x="490" y="130" font-size="11.5" text-anchor="end" font-weight="700" fill="#1e293b">Sellers offer</text> <rect x="502" y="112" width="105" height="26" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/> <text x="615.0" y="130" font-size="11.5" font-weight="700" fill="#1e293b">70 kg</text> <path d="M 232 146 V 152 H 292 V 146" fill="none" stroke="#7c3aed" stroke-width="1.6"/> <text x="262.0" y="172" font-size="11.5" text-anchor="middle" font-weight="700" fill="#7c3aed">shortage: 40 kg</text> <line x1="607" y1="100" x2="607" y2="146" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="5 4"/> <text x="502" y="172" font-size="11.5" font-weight="700" fill="#1e293b">no shortage: 0 kg</text> <text x="360" y="204" font-size="11" text-anchor="middle" fill="#334155">At Rs 60 a kg the shortage has gone, but onions are still scarce: they still carry a price.</text> <line x1="352" y1="93" x2="392" y2="93" stroke="#7c3aed" stroke-width="1.6"/> <polygon points="400,93 392,89.4 392,96.6" fill="#7c3aed"/> <text x="372" y="82" font-size="10.5" text-anchor="middle" font-weight="700" fill="#7c3aed">price</text> <text x="372" y="112" font-size="10.5" text-anchor="middle" font-weight="700" fill="#7c3aed">rises</text> </svg>',
    },
    {
      kind: 'table',
      caption: 'Scarcity against shortage',
      head: ['Basis', 'Scarcity', 'Shortage'],
      rows: [
        ['What it compares', 'Wants with resources, at every price including zero', 'What buyers want with what sellers offer, at one ruling price'],
        ['How long it lasts', 'Permanent: it cannot be removed', 'Temporary: a change in price or supply ends it'],
        ['Its opposite', 'Abundance — a free good', 'Surplus — more offered than buyers want at the ruling price'],
      ],
    },
    {
      kind: 'heading',
      text: 'Economics: The Science of Choice',
    },
    {
      kind: 'para',
      text: '**Economics** is the study of how people, firms and societies use scarce resources to satisfy their wants — of the choices they make and of the consequences of those choices. Because every such choice is forced by scarcity, economics is often called the science of choice.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'A definition from 1932, and a word from Greek',
      text: 'In 1932 the British economist Lionel Robbins defined economics as "the science which studies human behaviour as a relationship between ends and scarce means which have alternative uses". Ends are wants; means are resources; the means are scarce and have alternative uses, so choosing one use means giving up another. The word is far older: it comes from the Greek oikonomia, the management of a household (oikos, a household; nomos, a law or custom). A household deciding how to spend Rs 20,000 is doing what the word has always meant.',
    },
    {
      kind: 'para',
      text: 'The phrase "alternative uses" is the heart of the matter. If a resource had only one use, there would be nothing to choose. Because land, labour, capital and time each have many uses, every use of them forgoes another, and every choice asks not only what it gives but what it gives up. A household dividing its income, a student dividing a day, a farmer dividing a field and a government dividing its budget all solve the same problem at different sizes. Lesson 1.3 sorts the choosers into households, firms and government.',
    },
    {
      kind: 'para',
      text: 'Carry away five sentences. Wants are unlimited and resources are limited: that is scarcity. Because of scarcity, every society must choose, and must answer what to produce, how to produce and for whom to produce. Production combines four factors — land, labour, capital and entrepreneurship — which earn rent, wages, interest and profit. Output takes two forms, goods and services, and both are scarce. A shortage is only a temporary gap at one price. The next lesson asks what a choice costs.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: a definition and an example',
      text: 'Board and entrance papers ask these ideas as short questions (exam-style): "What is scarcity?", "Distinguish between scarcity and shortage.", "What are the three central problems of an economy?", "Name the factors of production and the reward of each." Answer with a one-sentence definition followed by one example: the definition earns the mark, and the example shows that you understand it.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Want', def: 'A desire for a good or a service that a person would satisfy if she could. Wants are unlimited and differ in urgency.' },
        { term: 'Scarcity', def: 'The condition in which people would want more of a good than is available if it were free, so more of it can be obtained only by giving up something else.' },
        { term: 'Economic good', def: 'A good that is scarce, and so carries a positive price. Also called a scarce good.' },
        { term: 'Free good', def: 'A good so abundant that everyone can take as much as they wish without giving up anything. Free means abundant, not free of charge.' },
        { term: 'Choice', def: 'The selection of one use of a resource from among competing uses that cannot all be adopted.' },
        { term: 'The three basic economic questions', def: 'What to produce, how to produce and for whom to produce — also called the central problems of an economy, because scarcity forces them on every society.' },
        { term: 'Factors of production', def: 'The resources combined to produce goods and services: land, labour, capital and entrepreneurship.' },
        { term: 'Land', def: 'All natural resources used in production, such as soil, water, forests and minerals. Its payment is rent.' },
        { term: 'Labour', def: 'Human effort, physical or mental, applied to production. Its payment is wages.' },
        { term: 'Capital', def: 'Produced means of production — goods made in order to produce other goods. It is not money. Its payment is interest.' },
        { term: 'Entrepreneurship', def: 'The factor that organises the others, innovates and bears the risk of loss. Its payment is profit.' },
        { term: 'Rent', def: 'The payment earned by land.' },
        { term: 'Wages', def: 'The payment earned by labour; a salary is a form of wages.' },
        { term: 'Interest', def: 'The payment earned by capital.' },
        { term: 'Profit', def: 'The payment for entrepreneurship: what remains after rent, wages and interest are paid. It is a loss when it is negative.' },
        { term: 'Good', def: 'A tangible product of production: an object that can be seen, touched and stored.' },
        { term: 'Service', def: 'An intangible product of production: an act that is consumed as it is performed.' },
        { term: 'Shortage', def: 'A situation in which, at the ruling price, buyers want to buy more of a good than sellers offer. It is temporary.' },
        { term: 'Economics', def: 'The study of how people use scarce resources to satisfy their wants — the science of choice.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which statement best defines scarcity?',
          options: [
            'There are fewer sellers than buyers in a market.',
            'People would want more of a good than is available, so more of it can be had only by giving up something else.',
            'The prices of goods and services keep rising over time.',
            'A good is temporarily unavailable at the current price.',
          ],
          answer: 1,
          explain: 'Scarcity means wants exceed what is available at every price, including zero, so more can be had only by giving up something else. Option A is a market imbalance, option C describes rising prices, and option D describes a shortage, which is temporary.',
        },
        {
          q: 'Which of the following comes closest to a free good in the economist\'s sense?',
          options: [
            'Sunlight falling on an open field.',
            'Tuition in a government school, which charges no fee.',
            'A free sample of shampoo given away at a shop.',
            'Water from a public tap where people wait in a long queue.',
          ],
          answer: 0,
          explain: 'Sunlight is so abundant that taking it costs nothing and leaves no less for anyone — the test of a free good. The other three are free of charge but still scarce: admission rules, limited stock and queues ration them.',
        },
        {
          q: 'Which of the following is NOT capital in the economist\'s sense?',
          options: [
            'A tractor used on a farm.',
            'A loom in a textile unit.',
            'Rs 50,000 kept as cash in a locker.',
            'A delivery van used by a shop.',
          ],
          answer: 2,
          explain: 'Capital means produced means of production. The tractor, the loom and the van qualify; cash in a locker produces nothing by itself. Money buys capital, but it is not a factor of production.',
        },
        {
          q: 'A city council must decide whether to build a road with many labourers and hand tools or with a few operators and paving machines. Which basic economic question is it answering?',
          options: [
            'What to produce.',
            'How to produce.',
            'For whom to produce.',
            'Whether the road is a good or a service.',
          ],
          answer: 1,
          explain: 'The council is choosing a technique, labour-intensive or capital-intensive, which is the how-to-produce question. What to produce would ask whether to build a road at all; for whom to produce would ask who benefits. The last option is not one of the three questions.',
        },
        {
          q: 'Which statement correctly distinguishes a shortage from scarcity?',
          options: [
            'A shortage is permanent, while scarcity is temporary.',
            'A shortage concerns goods, while scarcity concerns services.',
            'A shortage exists at a particular price and can end; scarcity exists at every price and cannot.',
            'A shortage arises only for free goods.',
          ],
          answer: 2,
          explain: 'A shortage compares what buyers want with what sellers offer at the ruling price, and ends when either changes. Scarcity compares wants with resources at every price and cannot end. Option A reverses the two, option B invents a false distinction, and a free good is never short at a zero price.',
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
              q: 'A household has an income of Rs 15,000 a month and lists four wants: rent Rs 6,000, food Rs 5,000, school fees Rs 2,500 and a new bicycle Rs 3,000. Find the gap between its wants and its income.',
              solution: [
                'Take the four wants and add them: $6{,}000 + 5{,}000 + 2{,}500 + 3{,}000 = 16{,}500$.',
                'Now, compare the total with the income: $16{,}500 - 15{,}000 = 1{,}500$.',
                'Hence wants exceed resources by Rs 1,500, so the household must choose which want to postpone or to cut.',
              ],
              answer: 'The gap is Rs 1,500: wants of Rs 16,500 against an income of Rs 15,000.',
            },
            {
              q: 'Name the factor of production, and its payment, in each case: (a) a weaver paid a weekly wage; (b) a plot of land leased by a factory; (c) a bank loan taken to buy a delivery van; (d) a shopkeeper who decides what to stock and bears any loss.',
              solution: [
                'Take each case and ask which resource is being supplied.',
                'Case (a): human effort is supplied, so the factor is labour, paid wages.',
                'Case (b): a natural resource is supplied, so the factor is land, paid rent.',
                'Case (c): the loan pays for the van, a produced means of production, so the factor is capital, paid interest.',
                'Case (d): the shopkeeper organises the other factors and bears the risk, so the factor is entrepreneurship, paid profit.',
              ],
              answer: '(a) labour — wages; (b) land — rent; (c) capital — interest; (d) entrepreneurship — profit.',
            },
            {
              q: 'Classify each as a good or a service, with one reason: (a) a bag of rice; (b) a haircut; (c) an auto-rickshaw ride; (d) a textbook.',
              solution: [
                'Apply one test to each: can it be stored and used later?',
                'Case (a): rice can be stored and eaten later — a good.',
                'Case (b): a haircut is consumed as it is given and cannot be stored — a service.',
                'Case (c): a ride is consumed as it happens — a service; the vehicle itself is a good.',
                'Case (d): a textbook can be kept and read later — a good.',
              ],
              answer: '(a) good; (b) service; (c) service; (d) good.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A student\'s day is budgeted as follows: sleep 8 hours, college 7 hours, travel 2 hours, meals 2 hours and self-study 2 hours. How many hours remain for leisure? If the student joins a one-hour yoga class and keeps every other use unchanged, what happens to leisure?',
              solution: [
                'Take the committed hours and add them: $8 + 7 + 2 + 2 + 2 = 21$.',
                'Now, subtract from the fixed total of 24 hours: $24 - 21 = 3$, so leisure is 3 hours.',
                'So, adding a one-hour yoga class raises the committed hours to $21 + 1 = 22$.',
                'Hence leisure becomes $24 - 22 = 2$ hours: the yoga hour comes out of leisure.',
              ],
              answer: 'Leisure is 3 hours before the yoga class and 2 hours after it.',
            },
            {
              q: 'A farmer\'s crop sells for Rs 1,20,000 in a season. He pays Rs 50,000 as rent for land, Rs 25,000 as wages to labourers and Rs 15,000 as interest on a loan for a pump set. Find his profit. If the crop had sold for only Rs 80,000, what would the remainder be, and what is it called?',
              solution: [
                'Take the three fixed payments first: $50{,}000 + 25{,}000 + 15{,}000 = 90{,}000$.',
                'Now, profit is what remains after these are paid: $1{,}20{,}000 - 90{,}000 = 30{,}000$.',
                'So, with revenue of Rs 80,000 the remainder is $80{,}000 - 90{,}000 = -10{,}000$.',
                'Hence the profit is Rs 30,000; at Rs 80,000 of revenue the remainder is negative, a loss of Rs 10,000, because a negative profit is a loss.',
              ],
              answer: 'Profit Rs 30,000; at a revenue of Rs 80,000 the remainder is a loss of Rs 10,000.',
            },
            {
              q: 'At Rs 50 a kg, buyers want 80 kg of a fruit and sellers offer 50 kg. (a) Find the shortage. (b) At Rs 70 a kg, buyers want 60 kg and sellers offer 60 kg: what is the shortage now? (c) Is the fruit still scarce at Rs 70 a kg? Give one reason.',
              solution: [
                'Take the market at Rs 50 a kg: the shortage is the excess of what buyers want over what sellers offer, $80 - 50 = 30$ kg.',
                'Now, at Rs 70 a kg the two quantities are equal: $60 - 60 = 0$, so there is no shortage.',
                'Hence the shortage has ended, but the fruit is still scarce at Rs 70 a kg: it still carries a positive price, and growing more of it needs land, labour and capital.',
              ],
              answer: '(a) 30 kg; (b) 0 kg; (c) yes — the fruit still carries a positive price, so more of it can be had only by giving up other things.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-opportunity-cost-arithmetic',
  number: '1.2',
  title: 'Opportunity Cost Arithmetic',
  concepts: [
    'opportunity cost',
    'next best alternative',
    'explicit cost',
    'implicit cost',
    'economic cost',
    'forgone earnings',
    'sunk cost',
    'economic profit',
  ],
  objectives: [
    'Define opportunity cost as the value of the next best alternative forgone, and identify that alternative in a stated choice.',
    'Separate the explicit costs of a choice from its implicit costs, and add them into the economic cost.',
    'Compute the opportunity cost of a year of study, of a crop on a field and of a business investment, showing every subtraction.',
    'Distinguish accounting profit from economic profit, and say when a venture covers its opportunity cost.',
    'Exclude sunk costs from a decision that looks forward, and avoid the two classic errors: adding every forgone alternative, and counting only the money paid.',
  ],
  prerequisites: ['fecon-scarcity-and-choice'],
  blocks: [
    { kind: 'para', text: 'Lesson 1.1 left us at a fork. Resources are scarce, so every economic agent — a student, a farmer, a shop owner, a government — must choose, and every choice closes a door on whatever else the same resources might have done. This lesson prices what lies behind the closed door. It asks the economist\'s first question of any decision: *what did you give up?*' },
    { kind: 'para', text: 'The answer is the **opportunity cost** of the choice, a term Lesson 1.1 introduced in passing. Here it gets a formal definition and — as the title of the lesson promises — a method of arithmetic. By the end you will be able to take a plain decision, list what it costs in money paid out and in earnings forgone, add the two honestly, and set aside the one kind of cost that has no place in a decision that looks forward.' },
    { kind: 'callout', tone: 'definition', title: 'Opportunity Cost', text: 'The **opportunity cost** of a choice is said to be the value of the next best alternative forgone. If a decision-maker chooses one option from a set of mutually exclusive options, the opportunity cost of the chosen option is the net value of the single best option rejected — never the sum of all the options rejected.' },
    { kind: 'para', text: 'Thus, if $A$ is the chosen option and $B$ is its next best alternative, $\\text{opportunity cost of } A = \\text{net value of } B$.' },
    { kind: 'equation', latex: '\\text{Opportunity cost of a choice} = \\text{value of the next best alternative forgone}', note: 'Only the best rejected option enters the right-hand side. Every other rejected option is left out.' },
    { kind: 'para', text: 'Three words in the definition carry the whole weight. *Best* tells us to rank the rejected options before counting anything. *Next* tells us to stop after the first of them. *Net* tells us to value that alternative by what it would have left in the decision-maker\'s hands, after subtracting whatever must be paid to obtain it. The rest of this lesson is the working out of those three words.' },

    { kind: 'heading', text: 'The Next Best Alternative, and Only That One' },
    { kind: 'para', text: 'Take a running case that will carry the whole lesson. Meera has finished school and has one year in front of her. She owns two scarce resources: the year itself and ₹30,000 of savings. She is deciding whether to spend the year on a full-time diploma course. The same year could instead go to one of three mutually exclusive alternatives, each of which occupies all twelve months: a full-time job in a shop, paying ₹8,000 a month; part-time work, paying ₹3,500 a month; or an unpaid apprenticeship with a tailor. Whatever Meera chooses, the other uses of the year are closed to her.' },
    { kind: 'para', text: 'If Meera chooses the course, what does she give up? A careless answer adds together everything she can no longer do: the shop job, the part-time work and the apprenticeship. That is wrong, and the reason is simple. Meera could never have done all three at once, because one year holds only one of them. Had she turned the course down, she would have taken the best of the three, the shop job, worth $8{,}000 \\times 12 = 96{,}000$ rupees over the year. The other two were lost the moment she took the job instead. They are lost under every option, so the course cannot be blamed for them.' },
    { kind: 'para', text: 'So, of the uses of her year that she gives up, only the shop job counts. Its value, ₹96,000 of wages she will not earn, is the opportunity cost of her year. The course also takes ₹30,000 out of her savings, and that payment is a sacrifice too; the next section adds it to the wages. The figure below sets the three rejected uses of the year out in rank order and highlights the only one that counts.' },
    { kind: 'figure', caption: 'The next best alternative rule. Meera\'s chosen option, the one-year diploma course, sits on the left; the three uses of the year that it rules out are ranked on the right. Only the best of them, the shop job worth ₹96,000, is the opportunity cost of her year. The part-time work and the apprenticeship are forgone as well, but they are not counted: adding all three gives ₹1,38,000, a sum Meera could never have earned in one year.', svg: '<svg viewBox="0 0 720 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meera has chosen the one-year diploma course, drawn as a green box on the left. An amber arrow labelled gives up points to three rejected uses of the same year, ranked on the right. The first, highlighted in orange, is the next best alternative, the full-time shop job paying ₹96,000 a year, and it alone is marked as the opportunity cost of the course. The second, part-time work at ₹42,000 a year, and the third, an unpaid apprenticeship at ₹0, are also forgone but not counted. The footer contrasts the wrong total of ₹1,38,000, which adds all three, with the right answer, ₹96,000, the next best alternative alone."><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the next best alternative: only the best rejected option is the opportunity cost</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="112" y="56" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">Meera chooses</text><rect x="24" y="64" width="176" height="94" rx="10" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/><text x="112" y="92" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">CHOSEN</text><text x="112" y="113" font-size="12.5" font-weight="700" text-anchor="middle" fill="#ffffff">the one-year</text><text x="112" y="131" font-size="12.5" font-weight="700" text-anchor="middle" fill="#ffffff">diploma course</text><line x1="204" y1="111" x2="292" y2="111" stroke="#d97706" stroke-width="2"/><path d="M 302 111 L 291 106 L 291 116 Z" fill="#d97706"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="252" y="99" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">gives up</text><rect x="308" y="62" width="388" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="84" font-size="12" font-weight="700" fill="#1e293b">next best alternative: the full-time shop job</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="105" font-size="11" fill="#1e293b">wages ₹8,000 a month, so ₹8,000 × 12 = ₹96,000 a year</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="129" font-size="12" font-weight="700" fill="#1e293b">forgone: the opportunity cost of her year is ₹96,000</text><rect x="308" y="156" width="388" height="52" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4" stroke-dasharray="6 4"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="176" font-size="11.5" font-weight="700" fill="#334155">second best: part-time work, ₹42,000 a year</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="196" font-size="10.5" fill="#334155">also forgone, but not counted</text><rect x="308" y="218" width="388" height="52" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4" stroke-dasharray="6 4"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="238" font-size="11.5" font-weight="700" fill="#334155">third: unpaid apprenticeship, ₹0 a year</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="324" y="258" font-size="10.5" fill="#334155">also forgone, but not counted</text><line x1="24" y1="286" x2="696" y2="286" stroke="#94a3b8" stroke-width="1.4"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="308" font-size="11.5" font-weight="700" text-anchor="middle" fill="#dc2626">wrong: ₹96,000 + ₹42,000 + ₹0 = ₹1,38,000 — three uses of one year cannot be added</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="330" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">right: count the next best alternative alone — its value is ₹96,000</text></svg>' },
    { kind: 'para', text: 'The figure makes the rule visible: one chosen option, one forgone alternative that counts, and a tail of alternatives that are forgone but not counted. Notice also that the opportunity cost depends on the alternatives, not on the course alone. If the shop job disappeared and only the part-time work remained, the opportunity cost of her year would fall to $3{,}500 \\times 12 = 42{,}000$ rupees. The course has not changed; its cost has.' },
    { kind: 'callout', tone: 'warn', title: 'Mistake One: Adding Every Forgone Alternative', text: 'A common error is to add up all the options given up: ₹96,000 + ₹42,000 + ₹0 = ₹1,38,000. That total measures nothing Meera could ever have had, because she cannot hold the shop job and the part-time work in the same year. Only the next best alternative, the shop job worth ₹96,000, is counted, and that is what makes it the opportunity cost of her year. The others stand behind it in the queue and are already excluded by choosing it.' },
    { kind: 'callout', tone: 'historical', title: 'A Young Name for an Old Habit', text: 'People have weighed one option against another for as long as they have chosen. The name is younger. The term *opportunity cost* was coined by the Austrian economist Friedrich von Wieser (1851–1926), who set the idea out as the alternative cost theory in his book *Theorie der gesellschaftlichen Wirtschaft* (*Theory of Social Economy*), published in 1914. The older name is a good memory hook: the cost of what you chose is the alternative you gave up.' },
    { kind: 'formula', name: 'Opportunity cost', latex: '\\text{Opportunity cost of a choice} = \\text{value of the next best alternative forgone}', note: 'Count only the best rejected option, valued net of what it would have cost to obtain. Never add the other rejected options.' },

    { kind: 'heading', text: 'Explicit Costs and Implicit Costs' },
    { kind: 'para', text: 'Valuing the shop job was easy because its value arrives ready-priced in rupees. The cost of the course itself needs more care, because it comes in two different forms. Part of what the course costs leaves Meera\'s pocket as a payment to someone else. Part of it never appears in any account at all, because it is money she simply never receives. Economists give the two forms separate names.' },
    { kind: 'callout', tone: 'definition', title: 'Explicit Cost', text: 'An **explicit cost** is said to be a cost for which a money payment must be made to someone else — cash that leaves the decision-maker\'s pocket. It is also called an out-of-pocket cost.' },
    { kind: 'para', text: 'Thus, an explicit cost is a payment that can be pointed to: $\\text{explicit cost} = \\text{money paid out}$.' },
    { kind: 'callout', tone: 'definition', title: 'Implicit Cost', text: 'An **implicit cost** is said to be the forgone return on a resource the decision-maker already owns — the earnings, interest or rent that the resource could have commanded in its best alternative use. No money changes hands, so no account records it. It is also called an imputed cost or a notional cost.' },
    { kind: 'para', text: 'Thus, for a resource the decision-maker owns, $\\text{implicit cost} = \\text{return forgone on that resource}$. The two forgone returns met most often are **forgone earnings**, the wages not received because time is used elsewhere, and **forgone interest**, the interest not received because money is used elsewhere.' },
    { kind: 'para', text: 'For example, sort the items in Meera\'s decision into the two kinds of cost, and notice which items belong to neither:' },
    { kind: 'list', items: [
      'The ₹24,000 tuition fee paid to the college is an explicit cost: money leaves Meera\'s pocket.',
      'The ₹6,000 paid for books and study material is an explicit cost for the same reason.',
      'The ₹96,000 of wages Meera would have earned in the shop job is an implicit cost: nobody pays it to her, no entry records it, and choosing the course means going without it.',
      'Meera\'s food and rent for the year belong to neither kind, for this decision: she eats and lives somewhere whichever option she picks, so they are the same under every alternative.',
    ], ordered: true, marker: 'roman' },
    { kind: 'callout', tone: 'definition', title: 'Economic Cost', text: 'The **economic cost** of a choice is said to be the sum of its explicit costs and its implicit costs — the whole sacrifice the choice demands, whether or not money changed hands.' },
    { kind: 'para', text: 'Thus, $\\text{economic cost} = \\text{explicit cost} + \\text{implicit cost}$. The economic cost is the opportunity cost of the choice written out in full.' },
    { kind: 'terms', items: [
      { term: 'Opportunity cost', def: 'The value of the next best alternative forgone when a choice is made; counted for the single best rejected option only, never as a sum of all of them.' },
      { term: 'Next best alternative', def: 'The highest-valued option among those rejected; its net value measures the opportunity cost of the chosen option.' },
      { term: 'Mutually exclusive options', def: 'Options that would each use the same scarce resource, so that choosing one makes the others impossible.' },
      { term: 'Explicit cost', def: 'A cost that requires a money payment to someone else — an out-of-pocket cost that appears in the accounts.' },
      { term: 'Implicit cost', def: 'The forgone return on a resource the decision-maker already owns, such as wages not earned or interest not received; no money changes hands.' },
      { term: 'Economic cost', def: 'Explicit cost plus implicit cost: the whole sacrifice a choice demands.' },
      { term: 'Forgone earnings', def: 'The wages or salary that could have been earned in the time a choice absorbs; an implicit cost.' },
      { term: 'Forgone interest', def: 'The interest that money used in a choice could otherwise have earned; an implicit cost equal to the principal times the rate for the period.' },
    ] },
    { kind: 'formula', name: 'Economic cost', latex: '\\text{Economic cost} = \\text{Explicit cost} + \\text{Implicit cost}', note: 'Money paid out plus the return forgone on resources the decision-maker already owns. This is the opportunity cost of a choice counted in full.' },

    { kind: 'heading', text: 'Meera\'s Year: The Full Arithmetic' },
    { kind: 'para', text: 'We now price the course in full. Meera\'s savings of ₹30,000 cover exactly the two payments it demands: a tuition fee of ₹24,000 and ₹6,000 for books and study material. Nothing else differs between the course and the shop job. She lives at home either way, so her food and rent are the same under every option and drop out of the comparison.' },
    { kind: 'example', title: 'Meera\'s diploma year costs a fee of ₹24,000 and ₹6,000 for books. The shop job she gives up pays ₹8,000 a month. Find the explicit cost, the implicit cost and the economic cost of the year at the course.', steps: [
      'The course demands two payments: a fee of ₹24,000 and books of ₹6,000.',
      'Add them for the explicit cost: ₹24,000 + ₹6,000 = ₹30,000.',
      'The year in the course is a year not spent in the shop job, which pays ₹8,000 a month.',
      'Scale the monthly wage up to the year: ₹8,000 × 12 = ₹96,000. This is the implicit cost.',
      'Add the two kinds of cost: ₹30,000 + ₹96,000 = ₹1,26,000.',
      'Hence the diploma year has an explicit cost of ₹30,000, an implicit cost of ₹96,000 and an economic cost of ₹1,26,000.',
    ], answer: 'Explicit cost ₹30,000 · implicit cost ₹96,000 · economic cost ₹1,26,000 for the year' },
    { kind: 'example', title: 'Meera\'s course has an explicit cost of ₹30,000 and an implicit cost of ₹96,000. Show that its opportunity cost, valued directly as the next best alternative forgone, is the same ₹1,26,000.', steps: [
      'The next best alternative to the course is the shop job. Value that alternative as a whole, by what it would have left Meera with at the end of the year.',
      'Had she taken the job, she would hold the year\'s wages: ₹8,000 × 12 = ₹96,000.',
      'She would also still hold her ₹30,000 of savings, because the job demands no fee: ₹96,000 + ₹30,000 = ₹1,26,000.',
      'The ₹96,000 is the forgone earnings and the ₹30,000 is the savings she would still have held. Together they are the value of the alternative she gives up, so the opportunity cost of the course is ₹1,26,000.',
      'Hence both routes give ₹1,26,000: ₹30,000 + ₹96,000 on the cost side, and ₹96,000 + ₹30,000 on the alternative side.',
    ], answer: 'The opportunity cost of the course is ₹1,26,000, the same total as its explicit cost plus its implicit cost' },
    { kind: 'para', text: 'The figure below sets the two kinds of cost side by side on a single bar and repeats the arithmetic in a ledger. Notice how lopsided the bar is. The fee — the only cost a receipt can prove — is less than a quarter of the whole.' },
    { kind: 'figure', caption: 'Explicit cost against implicit cost for Meera\'s diploma year. The teal part of the bar is the explicit cost of ₹30,000 (fee ₹24,000 and books ₹6,000), which is 23.8% of the whole. The orange part is the implicit cost of ₹96,000 (wages of ₹8,000 a month forgone for 12 months), which is 76.2% of the whole. Together they make the economic cost of ₹1,26,000: money paid out plus money never received.', svg: '<svg viewBox="0 0 720 284" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A single bar shows the economic cost of the diploma year, ₹1,26,000, split in two. The teal part is the explicit cost of ₹30,000, the fee and books, which is 23.8% of the whole. The orange part is the implicit cost of ₹96,000, the wages forgone, which is 76.2% of the whole. A three-row ledger beneath the bar shows the arithmetic: fee ₹24,000 plus books ₹6,000 is ₹30,000; wages of ₹8,000 a month for 12 months are ₹96,000; and the two together make the economic cost of ₹1,26,000."><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">what the diploma year really costs Meera: explicit cost + implicit cost = economic cost</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="152" y="88" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">economic cost</text><rect x="164.0" y="60" width="122.9" height="46" fill="#059669" stroke="#1e293b" stroke-width="1.4"/><rect x="286.9" y="60" width="393.1" height="46" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><text x="225.4" y="79" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">explicit cost</text><text x="225.4" y="97" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">₹30,000</text><text x="483.4" y="79" font-size="12.5" font-weight="700" text-anchor="middle" fill="#ffffff">implicit cost — wages forgone</text><text x="483.4" y="97" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">₹96,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="225.4" y="124" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">23.8% of the whole</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="483.4" y="124" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">76.2% of the whole</text><rect x="164" y="140" width="516" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><line x1="172" y1="175" x2="672" y2="175" stroke="#94a3b8" stroke-width="1.2"/><line x1="172" y1="210" x2="672" y2="210" stroke="#94a3b8" stroke-width="1.2"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="180" y="162" font-size="11.5" font-weight="700" fill="#1e293b">explicit cost</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="296" y="162" font-size="11" fill="#1e293b">fee ₹24,000 + books ₹6,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="664" y="162" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">₹30,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="180" y="197" font-size="11.5" font-weight="700" fill="#1e293b">implicit cost</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="296" y="197" font-size="11" fill="#1e293b">wages forgone: ₹8,000 × 12</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="664" y="197" font-size="11.5" font-weight="700" text-anchor="end" fill="#1e293b">₹96,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="180" y="232" font-size="11.5" font-weight="700" fill="#1e293b">economic cost</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="296" y="232" font-size="11" fill="#1e293b">₹30,000 + ₹96,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="664" y="232" font-size="12" font-weight="700" text-anchor="end" fill="#1e293b">₹1,26,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="266" font-size="10.5" text-anchor="middle" fill="#334155">the fee is money paid out; the wages are money never received — both are costs of the year at the course</text></svg>' },
    { kind: 'para', text: 'Read the shares honestly. The explicit cost is $30{,}000 \\div 1{,}26{,}000 \\approx 0.238$, or about 23.8% of the economic cost; the implicit cost is $96{,}000 \\div 1{,}26{,}000 \\approx 0.762$, or about 76.2%. The two shares add to 100%, as they must, because the bar is split exactly in two. A statement that the course costs ₹30,000 would be true of every receipt and false about the decision.' },
    { kind: 'callout', tone: 'warn', title: 'Mistake Two: Treating Money Paid as the Whole Cost', text: 'The second classic error stops at the explicit cost. It says that Meera\'s year costs ₹30,000 because that is what she pays, and that a shop is doing well whenever its revenue exceeds its bills. Both statements ignore the implicit cost — what the decision-maker\'s own time and money could have earned elsewhere. Ask of every choice not only what was paid, but also what the resources already owned gave up.' },
    { kind: 'callout', tone: 'insight', title: 'A Receipt Is Not a Cost Sheet', text: 'An accountant records explicit costs, because those are the payments that can be verified. An economist adds the implicit costs, because a decision that ignores what is never received rests on false premises. Neither is mistaken; they answer different questions. The books say what was paid. Opportunity cost says what was given up.' },
    { kind: 'para', text: 'What should Meera do? The arithmetic cannot settle that by itself, because it says nothing about what the diploma is worth. It does fix the bar the diploma must clear. Choosing the course makes sense only if the diploma is worth more to Meera than its opportunity cost of ₹1,26,000 — the wages and the savings she gives up. If she values its future benefit, in better jobs in later years, above ₹1,26,000, the course is the better use of her year; if not, the shop job is. A benefit spread over several years is not worth quite its plain sum, and adjusting for that waits for the idea of interest, which later chapters introduce.' },

    { kind: 'heading', text: 'The Farmer\'s Two Hectares' },
    { kind: 'para', text: 'Opportunity cost is not confined to money paid out or wages forgone. It applies whenever one resource has two possible uses, even if nobody pays anybody anything. Suppose a farmer owns two hectares of land and is deciding what to sow for the coming season. Take the yields as 4,000 kg of rice per hectare or 3,000 kg of wheat per hectare, the prices as ₹20 a kg for rice and ₹25 a kg for wheat, and the cost of seed, water and labour as ₹25,000 a hectare, whichever crop is sown. These are assumed values, chosen to keep the arithmetic short.' },
    { kind: 'example', title: 'A farmer\'s two hectares can grow rice or wheat. Find the opportunity cost of each crop and decide which one he should sow.', steps: [
      'Rice on two hectares: 2 × 4,000 = 8,000 kg. At ₹20 a kg the revenue is ₹1,60,000.',
      'Wheat on two hectares: 2 × 3,000 = 6,000 kg. At ₹25 a kg the revenue is ₹1,50,000.',
      'The costs of seed, water and labour are paid whichever crop is chosen: 2 × ₹25,000 = ₹50,000.',
      'Reduce each revenue by that same cost. Rice: ₹1,60,000 − ₹50,000 = ₹1,10,000. Wheat: ₹1,50,000 − ₹50,000 = ₹1,00,000.',
      'The next best alternative to rice is wheat, so the opportunity cost of sowing rice is 6,000 kg of wheat, worth ₹1,00,000 net.',
      'Rice is worth ₹1,10,000 and gives up ₹1,00,000, so it beats its opportunity cost by ₹1,10,000 − ₹1,00,000 = ₹10,000.',
      'Hence the farmer should sow rice. Its opportunity cost is 6,000 kg of wheat; had he sown wheat instead, the opportunity cost would have been 8,000 kg of rice, worth ₹1,10,000 net.',
    ], answer: 'Sow rice: its opportunity cost is 6,000 kg of wheat (₹1,00,000 net), and rice is worth ₹10,000 more than it gives up' },
    { kind: 'para', text: 'Two lessons ride on these numbers. First, opportunity cost can be stated in physical units or in money. The rice costs 6,000 kg of wheat; with the price of wheat and the common costs applied, that is ₹1,00,000. Per hectare, the exchange rate is 3,000 kg of wheat for 4,000 kg of rice, or 0.75 kg of wheat for every kilogram of rice. Second, a cost paid under every alternative cancels out. The ₹50,000 for seed, water and labour is a real cost of farming, but it is not a cost of *choosing rice rather than wheat*, and it would be an error to charge it against rice alone.' },
    { kind: 'derivation', title: 'Why a cost paid under every alternative changes no choice', statement: 'Let two alternatives, $A$ and $B$, bring in returns of $R_A$ and $R_B$ before a cost $c$ that both of them must pay. We show that the gap between the two alternatives does not depend on $c$.', steps: [
      { label: 'Net each alternative', formula: 'V_A = R_A - c, \\quad V_B = R_B - c', explanation: 'The value of an alternative is what it leaves behind: its return less what must be paid to get it.' },
      { label: 'Take the gap between them', formula: 'V_A - V_B = (R_A - c) - (R_B - c)', explanation: 'The choice is made by comparing the two net values, so the gap between them is the quantity to examine.' },
      { label: 'Remove the brackets and cancel', formula: 'V_A - V_B = R_A - R_B', explanation: 'The cost $c$ is subtracted once from each side of the gap, so it disappears from the comparison.' },
    ], result: '$V_A - V_B = R_A - R_B$ — the common cost $c$ cancels, so it can be left out of the comparison.' },
    { kind: 'para', text: 'In the farmer\'s case the common cost is the ₹50,000, and the gap is the same with or without it: ₹1,60,000 − ₹1,50,000 = ₹10,000 before it is charged, and ₹1,10,000 − ₹1,00,000 = ₹10,000 after. The same cancelling explains why Meera\'s food and rent were left out of the cost of her year. They are real expenses; they are simply not part of the difference between the course and the job.' },
    { kind: 'para', text: 'There is a picture waiting to be drawn from the farmer\'s arithmetic. His two hectares need not grow a single crop: he could sow one hectare of rice and one of wheat, or one and a half of rice and a half of wheat. Every split trades one crop for the other at the rate the numbers fix — each hectare moved from wheat to rice adds 4,000 kg of rice and gives up 3,000 kg of wheat. Drawn for a whole economy, with every possible split of its resources, the picture is called the production possibilities frontier. That geometry belongs to Chapter 2, which draws the frontier and studies its shape. This lesson stops at the arithmetic the frontier will use: the amount of one good given up to gain another.' },

    { kind: 'heading', text: 'The Investor: Accounting Profit and Economic Profit' },
    { kind: 'para', text: 'Our third case adds a twist: here the chosen option does pay, and the question is whether it pays *enough*. An investor has ₹2,00,000 of savings. She can leave it in a bank fixed deposit that pays 6% a year, or she can withdraw it and open a small stationery shop. Suppose the shop brings in revenue of ₹3,00,000 in its first year and runs up bills of ₹2,78,000 — stock, rent, electricity and a helper\'s wages. On the books the shop looks successful. The economist asks what the ₹2,00,000 would have earned if it had been left alone.' },
    { kind: 'para', text: 'The forgone interest is an implicit cost: it is the return that a resource the investor owns, her savings, could have earned in its best alternative use. The percentage must be handled honestly. A rate of 6% means 6 in every 100, and the derivation below shows each step of turning that into rupees.' },
    { kind: 'derivation', title: 'Pricing the interest forgone on the fixed deposit', statement: 'The investor could have kept ₹2,00,000 in a fixed deposit at 6% a year. We compute the interest she gives up for one year by treating 6% as the fraction six hundredths.', steps: [
      { label: 'Read the rate as a fraction', formula: '6\\% = \\frac{6}{100}', explanation: 'Per cent means per hundred, so a rate of 6% pays six hundredths of the principal for each year the money is deposited.' },
      { label: 'Apply the fraction to the principal', formula: '2{,}00{,}000 \\times \\frac{6}{100}', explanation: 'Six hundredths of ₹2,00,000 is the interest the deposit would have paid in one year.' },
      { label: 'Divide by one hundred, then multiply by six', formula: '2{,}00{,}000 \\div 100 = 2{,}000, \\quad 2{,}000 \\times 6 = 12{,}000', explanation: 'One hundredth of the principal is ₹2,000, and six such parts make ₹12,000.' },
    ], result: 'The forgone interest is ₹12,000 for the year, since $2{,}00{,}000 \\times \\frac{6}{100} = 12{,}000$.' },
    { kind: 'formula', name: 'Forgone interest and forgone earnings', latex: '\\text{Forgone interest} = P \\times \\frac{r}{100} \\times t', note: 'The implicit cost of using own funds: principal P, rate r per cent a year, for t years. Forgone earnings are found the same way, as the wage per period times the number of periods.' },
    { kind: 'example', title: 'A shop earns revenue of ₹3,00,000 and pays bills of ₹2,78,000. The ₹2,00,000 used to start it could have earned 6% a year in a fixed deposit. Find the accounting profit, the implicit cost and the economic profit.', steps: [
      'Accounting profit counts only the money paid out: ₹3,00,000 − ₹2,78,000 = ₹22,000.',
      'The savings tied up in the shop could have earned 6% a year: ₹2,00,000 × 6 ÷ 100 = ₹12,000.',
      'No one pays the investor this ₹12,000, so it is the implicit cost of the shop.',
      'Economic cost = explicit cost + implicit cost = ₹2,78,000 + ₹12,000 = ₹2,90,000.',
      'Economic profit = revenue − economic cost = ₹3,00,000 − ₹2,90,000 = ₹10,000.',
      'Check it the other way: accounting profit − implicit cost = ₹22,000 − ₹12,000 = ₹10,000.',
      'Hence the shop earns an accounting profit of ₹22,000 and an economic profit of ₹10,000. It beats the fixed deposit by ₹10,000.',
    ], answer: 'Accounting profit ₹22,000 · implicit cost ₹12,000 · economic profit ₹10,000, so the shop beats the fixed deposit by ₹10,000' },
    { kind: 'table', caption: 'The shop\'s first year: the accountant stops at the money paid out; the economist goes on to charge the return the owner\'s money could have earned elsewhere', head: ['Line', 'Amount', 'What it counts'], rows: [
      ['Revenue', '₹3,00,000', 'Sales of stationery during the year'],
      ['Less explicit costs', '₹2,78,000', 'Stock, rent, electricity and the helper\'s wages — money paid out'],
      ['Accounting profit', '₹22,000', 'Revenue minus explicit costs: what the books record'],
      ['Less implicit cost', '₹12,000', 'Interest forgone on ₹2,00,000 of savings — never received, never recorded'],
      ['Economic profit', '₹10,000', 'Accounting profit minus implicit cost: the gain over the best alternative'],
    ] },
    { kind: 'derivation', title: 'Economic profit as accounting profit less implicit cost', statement: 'Let $R$ be a venture\'s revenue, $C_e$ its explicit costs and $C_i$ its implicit costs. We show that the economist\'s profit equals the accountant\'s profit less the implicit costs.', steps: [
      { label: 'Start from the accountant', formula: '\\pi_{a} = R - C_e', explanation: 'Accounting profit is revenue less the money paid out. The books see nothing else.' },
      { label: 'Write the economic cost in full', formula: '\\text{economic cost} = C_e + C_i', explanation: 'The full cost adds the forgone returns on the owner\'s own resources to the money paid out.' },
      { label: 'Subtract the full cost from revenue', formula: '\\pi_{e} = R - (C_e + C_i)', explanation: 'Economic profit is revenue less the whole economic cost.' },
      { label: 'Remove the brackets and regroup', formula: '\\pi_{e} = (R - C_e) - C_i', explanation: 'Removing the brackets changes no value, and the bracket is now exactly the accounting profit.' },
    ], result: '$\\pi_{e} = \\pi_{a} - C_i$ — economic profit is accounting profit less implicit costs.' },
    { kind: 'formula', name: 'Economic profit', latex: '\\pi_{\\text{economic}} = \\pi_{\\text{accounting}} - \\text{Implicit costs}', note: 'A venture covers its whole opportunity cost only when its economic profit is zero or positive, however large its accounting profit looks.' },
    { kind: 'para', text: 'The table and the derivation say the same thing: a shop can show an accounting profit and still fail its owner. Had the bills come to ₹2,90,000, the books would still show ₹3,00,000 − ₹2,90,000 = ₹10,000 of accounting profit, but the economic profit would be ₹10,000 − ₹12,000 = −₹2,000. The investor would be ₹2,000 worse off than if she had simply left her money in the deposit. A venture whose economic profit is exactly zero is said to earn a **normal profit**: it covers every cost, the implicit ones included, and that is enough to keep the owner\'s resources where they are. Chapter 6 returns to this when the profit of the firm is kept honest.' },

    { kind: 'heading', text: 'Sunk Costs: The Past Is Not a Price' },
    { kind: 'para', text: 'Opportunity cost looks forward. It is the value of a door that is still open at the moment of choice. Not every cost that comes to mind is like that. Some money has already gone, and no choice made now can bring it back. Such a cost needs a different name and the opposite treatment.' },
    { kind: 'callout', tone: 'definition', title: 'Sunk Cost', text: 'A **sunk cost** is said to be a cost that has already been incurred and cannot be recovered by any present or future decision. Because no option now open can restore it, a sunk cost is the same under every alternative and so forms no part of the opportunity cost of any of them.' },
    { kind: 'para', text: 'Thus, a sunk cost behaves like the common cost in the farmer\'s case: being the same under every option, it cancels out of every comparison. In symbols, adding a sunk cost $s$ to the cost of both options leaves their difference unchanged: $(C_A + s) - (C_B + s) = C_A - C_B$. A decision that looks forward weighs only what is still avoidable — the costs and the benefits that differ between the options still open. A cost becomes sunk only when it can no longer be avoided; next month\'s rent, which could still be avoided by leaving the premises, is not sunk yet.' },
    { kind: 'example', title: 'A film ticket bought online for ₹300 cannot be refunded. On the evening it pours with rain. A taxi to the hall costs ₹200, and Meera values seeing the film at ₹350. Should she go?', steps: [
      'The ₹300 is sunk: it is gone whether she sits in the cinema or at home, so it is the same under both options.',
      'If she goes, she pays ₹200 for the taxi and sees a film she values at ₹350: ₹350 − ₹200 = ₹150 gained.',
      'If she stays, she pays nothing more and gains nothing more: ₹0.',
      'Compare the two futures: going is better by ₹150 − ₹0 = ₹150.',
      'Hence she should go. The evening is worth ₹150 more than staying in, and the ₹300 plays no part in that comparison.',
    ], answer: 'Go: the evening is worth ₹150 against ₹0 for staying in; the ₹300 ticket is sunk and is left out' },
    { kind: 'para', text: 'The sunk-cost mistake is to reason that because ₹300 has been paid, it must be got back. Adding the ticket to the taxi gives ₹350 − (₹300 + ₹200) = −₹150 and the verdict *stay at home*. But the ₹300 is lost in both futures. Staying at home does not recover it; it only adds a further ₹150 of lost enjoyment to the loss already made.' },
    { kind: 'callout', tone: 'warn', title: 'Mistake Three: Letting Sunk Costs Decide', text: 'A sunk cost is never a reason to continue. Test every cost with one question: if a different choice were made now, would this amount change? If it would not, leave it out of the comparison. Only the costs that still differ between the options belong in a decision that looks forward.' },
    { kind: 'terms', items: [
      { term: 'Common cost', def: 'A cost identical under every alternative being compared; it cancels out and cannot affect the choice.' },
      { term: 'Accounting profit', def: 'Revenue minus explicit costs only — the profit recorded in the books.' },
      { term: 'Economic profit', def: 'Revenue minus explicit and implicit costs; equivalently, accounting profit minus implicit costs. It measures the gain over the best alternative.' },
      { term: 'Normal profit', def: 'The situation of zero economic profit: a venture earns just enough to cover every cost, the implicit ones included.' },
      { term: 'Sunk cost', def: 'A cost already incurred that no present or future choice can recover; it is excluded from decisions that look forward.' },
    ] },

    { kind: 'heading', text: 'A Routine for Opportunity Cost Arithmetic' },
    { kind: 'para', text: 'Every case in this lesson — the student, the farmer, the investor and the film ticket — runs on the same short routine. It is worth stating as a procedure, because questions on this topic are built from it.' },
    { kind: 'list', items: [
      'List the options that are genuinely open, and check that they are mutually exclusive: one resource, one use at a time.',
      'Rank the rejected options by their net value and keep only the best. Its net value is the opportunity cost of the chosen option.',
      'Split the chosen option\'s own cost into the explicit part (money paid out) and the implicit part (the return forgone on resources already owned), and add them for the economic cost.',
      'Leave out every cost that is the same under all the options, sunk costs included: it cancels.',
      'Choose the option whose value exceeds its opportunity cost by the most. A venture covers its opportunity cost exactly when its economic profit is zero.',
    ], ordered: true, marker: 'decimal' },
    { kind: 'callout', tone: 'exam', title: 'Exam Corner: How Opportunity Cost Is Tested', text: 'Exam-style questions on this topic test one of three habits: picking only the next best alternative, charging the implicit cost, or ignoring a sunk cost. The usual wrong options are the sum of all the alternatives forgone, the money paid alone, and a total that includes the sunk cost. In every answer, name the alternative you counted, show the subtraction, and say in one line why the other costs were left out.' },
    { kind: 'para', text: 'The arithmetic of this lesson is small, but much of what follows is built on it. The study of demand asks what a consumer gives up for one more unit of a good. The study of the firm asks whether revenue covers the full cost of the owner\'s resources. The study of trade asks which good a country sacrifices less to produce. Chapter 2 begins that journey by turning the farmer\'s trade-off between two crops into a picture.' },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      {
        q: 'Meera could have taken a shop job paying ₹8,000 a month, part-time work paying ₹3,500 a month, or an unpaid apprenticeship. She chooses a one-year diploma course. What is the implicit cost of the year at the course?',
        options: [
          '₹96,000 — the wages of the shop job, the next best alternative',
          '₹1,38,000 — the shop wages plus the part-time wages',
          '₹0 — no money is paid to anyone for the year itself',
          '₹42,000 — the wages of the part-time work',
        ],
        answer: 0,
        explain: 'The year in the course is a year not spent in the best alternative, the shop job: ₹8,000 × 12 = ₹96,000. The ₹1,38,000 answer adds the part-time wages, which Meera could never have earned in the same year as the shop job. The ₹0 answer mistakes implicit for non-existent: nobody is paid, but earnings are forgone. The ₹42,000 answer picks the second-best alternative instead of the best.',
      },
      {
        q: 'Which of the following is an implicit cost for the investor who opens a stationery shop with her own ₹2,00,000 of savings?',
        options: [
          'The helper\'s wages paid from the till',
          'The interest the savings would have earned in a fixed deposit',
          'The electricity bill of the shop',
          'The amount paid to buy stock',
        ],
        answer: 1,
        explain: 'Interest forgone is the return the owner\'s own money could have earned elsewhere. Nobody is paid and nothing is recorded, which is what makes it implicit. Wages, electricity and stock all take money out of the business, so each of them is an explicit cost.',
      },
      {
        q: 'A farmer\'s two hectares can grow 8,000 kg of rice or 6,000 kg of wheat. What is the opportunity cost of one kilogram of wheat, stated in rice?',
        options: [
          '0.75 kg of rice',
          '6,000 kg of rice',
          'About 1.33 kg of rice',
          '8,000 kg of rice',
        ],
        answer: 2,
        explain: 'Growing 6,000 kg of wheat means giving up 8,000 kg of rice, so each kilogram of wheat costs 8,000 ÷ 6,000, which is about 1.33 kg of rice. The 0.75 figure is the opportunity cost of one kilogram of rice in wheat, 6,000 ÷ 8,000. The answers in thousands of kilograms describe the whole two hectares, not one kilogram of wheat.',
      },
      {
        q: 'Ravi paid ₹600 for a workshop seat; the fee cannot be refunded. On the day he is offered ₹900 to help at a bookstall for the same hours. He values the workshop at ₹300. What should he do?',
        options: [
          'Attend the workshop, because the ₹600 has already been paid',
          'Attend the workshop, because its ₹300 value plus the ₹600 already paid comes to ₹900',
          'Take the assignment: it is worth ₹900 against ₹300 for the workshop, and the ₹600 is sunk',
          'Take the assignment, because the ₹600 fee is a cost of the workshop that the assignment avoids',
        ],
        answer: 2,
        explain: 'The ₹600 is the same whichever choice Ravi makes, so it cancels. The two futures differ by ₹900 − ₹300 = ₹600 in favour of helping at the bookstall. The first option lets a sunk cost decide. The second adds the sunk fee to the value of the workshop, although the fee is gone in both futures. The fourth reaches the right action for the wrong reason: the fee is sunk, not an avoidable cost.',
      },
      {
        q: 'A shop has revenue of ₹4,00,000, explicit costs of ₹3,50,000 and implicit costs of ₹18,000 in a year. Which statement is correct?',
        options: [
          'Its accounting profit is ₹50,000 and its economic profit is ₹32,000',
          'Its accounting profit is ₹32,000 and its economic profit is ₹50,000',
          'Its accounting profit is ₹50,000 and its economic profit is ₹68,000',
          'Its economic profit is ₹50,000, because implicit costs are never recorded',
        ],
        answer: 0,
        explain: 'Accounting profit counts only the money paid out: ₹4,00,000 − ₹3,50,000 = ₹50,000. Economic profit then removes the implicit cost: ₹50,000 − ₹18,000 = ₹32,000. The second option swaps the two profits. The third adds the implicit cost instead of subtracting it. The fourth treats a forgone return as unreal, although it is exactly what the owner\'s resources could have earned elsewhere.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Amit can work in a warehouse for ₹12,000 a month. Instead he joins a one-year certificate course with a fee of ₹18,000. He has no other costs and earns nothing that year. Find the explicit cost, the implicit cost and the economic cost of the year at the course.',
            solution: [
              'The course takes one payment: the fee of ₹18,000 is the explicit cost.',
              'The year in the course is a year not worked in the warehouse, which pays ₹12,000 a month.',
              'Scale the wage up to a year: ₹12,000 × 12 = ₹1,44,000. This is the implicit cost.',
              'Add the two kinds of cost: ₹18,000 + ₹1,44,000 = ₹1,62,000.',
              'Hence the explicit cost is ₹18,000, the implicit cost is ₹1,44,000 and the economic cost is ₹1,62,000.',
            ],
            answer: 'Explicit cost ₹18,000 · implicit cost ₹1,44,000 · economic cost ₹1,62,000',
          },
          {
            q: 'One hectare of land grows either 2,500 kg of maize or 1,000 kg of pulses. Maize sells for ₹20 a kg and pulses for ₹90 a kg, and the costs of the two crops are the same. Find the opportunity cost of growing maize, in kilograms of pulses and in rupees, and say which crop the farmer should choose.',
            solution: [
              'The hectare can carry only one crop, so the two uses are mutually exclusive.',
              'The next best alternative to maize is pulses: growing maize means giving up 1,000 kg of pulses.',
              'Value that alternative: 1,000 × ₹90 = ₹90,000.',
              'Value the maize: 2,500 × ₹20 = ₹50,000.',
              'Maize is worth ₹50,000 but gives up ₹90,000: ₹50,000 − ₹90,000 = −₹40,000.',
              'Hence the opportunity cost of maize is 1,000 kg of pulses, or ₹90,000, and the farmer should grow pulses, which are worth ₹40,000 more than the maize they replace.',
            ],
            answer: 'Opportunity cost of maize = 1,000 kg of pulses = ₹90,000; grow pulses, which is worth ₹40,000 more',
          },
          {
            q: 'A student pays ₹500 for a concert ticket that can be neither refunded nor resold. On the day, her college announces a free career-counselling session at the same time, which she values at ₹400. The concert is worth ₹250 to her, and neither option costs anything more. Should she go to the concert?',
            solution: [
              'The ₹500 is sunk: it is lost whether she goes to the concert or to the session.',
              'Going to the concert is worth ₹250 and costs nothing more: a gain of ₹250.',
              'Going to the session is worth ₹400 and costs nothing more: a gain of ₹400.',
              'Compare the two futures: ₹400 − ₹250 = ₹150 in favour of the session.',
              'Hence she should attend the counselling session, which is better by ₹150; the price of the ticket does not enter the comparison.',
            ],
            answer: 'No: the counselling session is better by ₹150, and the ₹500 ticket is sunk and is left out',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Sunita uses ₹1,50,000 of her savings to open a shop and gives up a job that paid ₹10,000 a month. A fixed deposit would have paid 5% a year on her savings. In the first year the shop\'s revenue is ₹4,20,000 and its bills — stock, rent, electricity and a helper\'s wages — come to ₹3,60,000. Find the accounting profit, each implicit cost and the economic profit, and say whether the shop was the better use of her money and her year.',
            solution: [
              'Accounting profit counts only the money paid out: ₹4,20,000 − ₹3,60,000 = ₹60,000.',
              'Forgone interest on the savings: ₹1,50,000 × 5 ÷ 100 = ₹7,500.',
              'Forgone wages from the job given up: ₹10,000 × 12 = ₹1,20,000.',
              'Add the two implicit costs: ₹7,500 + ₹1,20,000 = ₹1,27,500.',
              'Economic profit = accounting profit − implicit cost = ₹60,000 − ₹1,27,500 = −₹67,500.',
              'Check it the other way: the job and the deposit together would have brought ₹1,27,500, against ₹60,000 from the shop: ₹1,27,500 − ₹60,000 = ₹67,500.',
              'Hence the shop makes an accounting profit of ₹60,000 but an economic loss of ₹67,500; the job with the deposit was the better use of her year and her money.',
            ],
            answer: 'Accounting profit ₹60,000 · implicit costs ₹7,500 of interest and ₹1,20,000 of wages, ₹1,27,500 in all · economic profit −₹67,500, so the shop was not the better use',
            figures: [
              { caption: 'What the shop earned against what the same money and year would have earned elsewhere: an accounting profit of ₹60,000 against ₹1,27,500 from the job and the deposit together. The ₹67,500 shortfall is the economic loss.', svg: '<svg viewBox="0 0 720 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two bars on the same scale compare one year of the shop with the best alternative use of the same money and time. The green bar is the accounting profit of the shop, ₹60,000. The longer bar is the alternative: wages of ₹1,20,000 from the job given up, in orange, plus interest of ₹7,500 on the savings in a fixed deposit, in teal, making ₹1,27,500. The shortfall of ₹67,500 shows the shop did not cover its opportunity cost."><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the shop against its best alternative: one year, the same money and time</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="202" y="73" font-size="11.5" font-weight="700" text-anchor="end" fill="#1e293b">the shop</text><rect x="214.0" y="52" width="160.0" height="32" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><text x="294.0" y="73" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">accounting profit</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="566" y="73" font-size="12" font-weight="700" fill="#1e293b">₹60,000</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="202" y="125" font-size="11.5" font-weight="700" text-anchor="end" fill="#1e293b">job plus deposit</text><rect x="214.0" y="104" width="320.0" height="32" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><text x="374.0" y="125" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">wages ₹1,20,000</text><rect x="534.0" y="104" width="20.0" height="32" fill="#059669" stroke="#1e293b" stroke-width="1.4"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="566" y="125" font-size="12" font-weight="700" fill="#1e293b">₹1,27,500</text><line x1="544.0" y1="138" x2="544.0" y2="144" stroke="#059669" stroke-width="1.4"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="544.0" y="163" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">₹7,500 interest</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="190" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">shortfall: ₹1,27,500 − ₹60,000 = ₹67,500 — the shop did not cover its opportunity cost</text></svg>' },
            ],
          },
          {
            q: 'Leela has three ways to spend her Saturday mornings. A music class costs ₹800 a month and is worth ₹5,000 to her; a library job pays ₹2,000 a month; volunteering is worth ₹2,500 to her. She chooses the music class. Find its opportunity cost and the amount by which it beats the next best alternative.',
            solution: [
              'Put every option on the same footing, as value less money paid: the music class is worth ₹5,000 − ₹800 = ₹4,200.',
              'The library job is worth ₹2,000 and the volunteering ₹2,500.',
              'Rank the rejected options: volunteering, at ₹2,500, is the next best alternative, ahead of the library job at ₹2,000.',
              'The opportunity cost of the music class is the value of volunteering, ₹2,500 — not ₹2,500 + ₹2,000 = ₹4,500.',
              'The class beats the next best alternative by ₹4,200 − ₹2,500 = ₹1,700.',
              'Hence the opportunity cost is ₹2,500, and the music class is better by ₹1,700.',
            ],
            answer: 'Opportunity cost of the music class ₹2,500 (the volunteering); the class beats the next best alternative by ₹1,700',
          },
          {
            q: 'A stationer has already spent ₹40,000 printing diaries whose cover carries the wrong year. Finishing them costs ₹30,000 more, and they would then sell for ₹55,000. Selling the paper as waste now would fetch ₹8,000. Should the stationer finish the diaries?',
            solution: [
              'The ₹40,000 already spent is sunk: it is gone whether the diaries are finished or sold as waste.',
              'Finishing brings ₹55,000 and costs ₹30,000 more: ₹55,000 − ₹30,000 = ₹25,000 from here on.',
              'Selling as waste brings ₹8,000 and costs nothing more.',
              'Compare the two futures: ₹25,000 − ₹8,000 = ₹17,000 in favour of finishing.',
              'Counting the sunk ₹40,000 would wrongly set ₹40,000 + ₹30,000 = ₹70,000 against ₹55,000 and scrap the diaries.',
              'Hence the stationer should finish the diaries, which are better by ₹17,000; the ₹40,000 is the same in both futures and is left out.',
            ],
            answer: 'Finish the diaries: ₹25,000 from here on against ₹8,000 for waste, better by ₹17,000; the ₹40,000 already spent is sunk',
          },
        ],
      },
    ] },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-the-agent-register',
  number: '1.3',
  title: 'The Agent Register',
  concepts: ['economic agents', 'households', 'firms', 'government', 'foreign sector', 'factor services', 'net exports', 'interdependence'],
  objectives: [
    'name the four economic agents and say what each one owns, buys and sells',
    'compute a household\'s factor income and allocate it between consumption, saving and taxes',
    'show that a firm\'s revenue is exhausted by the four factor payments',
    'compute net exports and the first-pass fiscal balance, and read a remittance correctly',
    'state the rational-agent assumption and its bounded-rationality limit',
  ],
  prerequisites: ['fecon-scarcity-and-choice', 'fecon-opportunity-cost-arithmetic'],
  blocks: [
    { kind: 'para', text: 'Lessons 1.1 and 1.2 set out the economic problem: wants exceed resources, so every choice costs the next-best alternative. Scarcity, choice, the factors of production and opportunity cost form the grammar of the subject. What that grammar still lacks is a cast — the characters who own the resources, make the choices and trade with one another. This lesson supplies the cast, and the cast is short: economists sort every decision-maker in an economy into four economic agents.' },
    { kind: 'para', text: 'The four are households, firms, government and the foreign sector — the rest of the world. The register below records what each agent owns, what each buys and what each sells. It then records the one fact that makes the four impossible to think about separately: one agent\'s expenditure is another agent\'s income. That fact is the seed of the circular flow, which Chapter 2 draws in full; this lesson plants the seed and stops there.' },
    { kind: 'heading', text: 'The Four Economic Agents' },
    { kind: 'para', text: 'A decision-making unit is said to be an economic agent if it owns resources, chooses how to use them, and exchanges with other units. Thus, an agent is defined by three verbs: $\\text{owns} \\to \\text{chooses} \\to \\text{trades}$. The definition says nothing about size or legal form, deliberately: a single earner living alone, a family of five, a corner tea stall, a steel plant, a village council and a foreign buyer all qualify, because every one of them owns something, chooses and trades. Notice too that the definition ties the agent straight back to Lesson 1.1 — an agent must choose, and every choice carries an opportunity cost.' },
    { kind: 'callout', tone: 'definition', title: 'The Economic Agent', text: 'An economic agent is any decision-making unit that owns resources, chooses how to use them, and exchanges with other units. The first-pass register counts exactly four: households, firms, government and the foreign sector. Every transaction in this book is a flow between a pair of them, so naming the pair is always the first move in reading a transaction.' },
    { kind: 'para', text: 'For example, the definition reaches further than the four names suggest:' },
    { kind: 'list', items: ['a single earner living alone — a one-person household that still owns labour and buys bread;', 'a family of five sharing one kitchen budget — one decision unit, one household;', 'a corner tea stall and a steel plant — both firms, however different their size;', 'a village council, a state government and the union government — all the same agent, government.'], ordered: true, marker: 'roman' },
    { kind: 'para', text: 'Why these four and not some other set? Because they partition the economy without overlapping. Every rupee spent inside the country is spent by a household, a firm or the government; every rupee that crosses the border is earned from or paid to the foreign sector. Nothing domestic is left out of the register, and nothing foreign is counted twice. The four agents are therefore a census, not a simplification — the simplification comes later, when a model keeps only two of them for a particular question.' },
    { kind: 'list', items: ['Households — the owners of the factors of production; they sell factor services and buy goods and services.', 'Firms — the producers; they hire factor services and sell goods and services.', 'Government — the taxer and spender; it collects taxes, provides public goods and redistributes income.', 'Foreign sector — the rest of the world; it buys our exports, sells us imports and sends remittances home.'], marker: 'disc' },
    { kind: 'para', text: 'The figure below maps the four agents as boxes and the flows they exchange as arrows. Read it slowly, because every arrow is named with a term this lesson defines: factor services and goods and services between households and firms, taxes into the government, public goods and transfers and government spending out of it, and exports, imports and remittances across the border.' },
    { kind: 'figure', caption: 'The four economic agents and the flows they exchange. Households sell factor services and buy goods and services; firms hire the factors and sell output; government collects taxes and sends back public goods, transfers and spending; the foreign sector buys exports, sells imports and sends remittances. Follow any arrow and ask the three reading questions: who pays, who receives, what travels. Notice the centre: one agent\'s expenditure is another agent\'s income — the seed of the circular flow that Chapter 2 draws in full.', svg: '<svg viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The four economic agents drawn as four boxes: government at the top centre, households at the left, firms at the right and the foreign sector at the bottom centre. Orange arrows carry the flows between them: factor services from households to firms, and goods and services from firms to households; taxes from households and from firms into the government; public goods and transfers from the government to households, and government spending to firms; exports from firms to the foreign sector; imports and remittances from the foreign sector to households. The centre reads the circular-flow seed: one agent\'s expenditure is another agent\'s income. The footer notes that each arrow names what the receiver gets, that matching payments run the other way, and that Chapter 2 draws both loops in full.">\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">the four economic agents and the flows they exchange</text>\n<rect x="262" y="40" width="196" height="68" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="63" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">GOVERNMENT</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="81" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">collects taxes,</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="95" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">provides public goods</text>\n<rect x="24" y="170" width="172" height="80" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="110" y="193" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">HOUSEHOLDS</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="110" y="212" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">own the factors,</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="110" y="227" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">sell factor services</text>\n<rect x="524" y="170" width="172" height="80" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="610" y="193" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">FIRMS</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="610" y="212" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">hire factor services,</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="610" y="227" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">sell goods and services</text>\n<rect x="262" y="330" width="196" height="68" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="353" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">FOREIGN SECTOR</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="372" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">the rest of the world —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="387" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">buys exports, sells imports</text>\n<line x1="200" y1="190" x2="514" y2="190" stroke="#d97706" stroke-width="2"/>\n<path d="M 523 190 L 514 186 L 514 194 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="357" y="168" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">factor services —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="357" y="182" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">labour, land, capital, enterprise</text>\n<line x1="520" y1="230" x2="206" y2="230" stroke="#d97706" stroke-width="2"/>\n<path d="M 197 230 L 206 226 L 206 234 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="357" y="246" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">goods and services</text>\n<line x1="60" y1="170" x2="60" y2="74" stroke="#d97706" stroke-width="2"/>\n<line x1="60" y1="74" x2="251" y2="74" stroke="#d97706" stroke-width="2"/>\n<path d="M 260 74 L 251 70 L 251 78 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="156" y="66" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">taxes</text>\n<line x1="300" y1="108" x2="300" y2="140" stroke="#d97706" stroke-width="2"/>\n<line x1="300" y1="140" x2="110" y2="140" stroke="#d97706" stroke-width="2"/>\n<line x1="110" y1="140" x2="110" y2="161" stroke="#d97706" stroke-width="2"/>\n<path d="M 110 169 L 106 161 L 114 161 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="205" y="132" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">public goods and transfers</text>\n<line x1="420" y1="108" x2="420" y2="140" stroke="#d97706" stroke-width="2"/>\n<line x1="420" y1="140" x2="610" y2="140" stroke="#d97706" stroke-width="2"/>\n<line x1="610" y1="140" x2="610" y2="161" stroke="#d97706" stroke-width="2"/>\n<path d="M 610 169 L 606 161 L 614 161 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="515" y="132" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">government spending</text>\n<line x1="660" y1="170" x2="660" y2="74" stroke="#d97706" stroke-width="2"/>\n<line x1="660" y1="74" x2="469" y2="74" stroke="#d97706" stroke-width="2"/>\n<path d="M 460 74 L 469 70 L 469 78 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="564" y="66" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">taxes</text>\n<line x1="650" y1="250" x2="650" y2="364" stroke="#d97706" stroke-width="2"/>\n<line x1="650" y1="364" x2="468" y2="364" stroke="#d97706" stroke-width="2"/>\n<path d="M 459 364 L 468 360 L 468 368 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="554" y="356" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">exports</text>\n<line x1="262" y1="364" x2="140" y2="364" stroke="#d97706" stroke-width="2"/>\n<line x1="140" y1="364" x2="140" y2="260" stroke="#d97706" stroke-width="2"/>\n<path d="M 140 251 L 136 260 L 144 260 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="201" y="356" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">imports</text>\n<line x1="262" y1="382" x2="76" y2="382" stroke="#d97706" stroke-width="2"/>\n<line x1="76" y1="382" x2="76" y2="260" stroke="#d97706" stroke-width="2"/>\n<path d="M 76 251 L 72 260 L 80 260 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="169" y="396" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">remittances</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="282" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">the circular-flow seed:</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="298" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">one agent\'s expenditure is another agent\'s income</text>\n<line x1="24" y1="418" x2="696" y2="418" stroke="#94a3b8" stroke-width="1.4"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="436" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">each arrow names what the receiver gets — where a payment matches it, the money runs the other way</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="454" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">chapter 2 draws both loops — the real and the money — in full</text>\n</svg>' },
    { kind: 'para', text: 'Two reading rules keep the map honest. First, where an arrow carries a real flow — factor services, goods and services, exports — the payment that matches it runs in the opposite direction and is not drawn; Chapter 2 draws the money loop explicitly, so this map shows one side of each exchange. Second, taxes and remittances are payments for which no good or service travels in return, so their arrows carry the money itself. Keep the two rules in mind and the map will not mislead you.' },
    { kind: 'terms', items: [
      { term: 'Economic agent', def: 'A decision-making unit that owns resources, chooses how to use them and exchanges with other units; the first-pass register counts households, firms, government and the foreign sector.' },
      { term: 'Household', def: 'The agent that owns the factors of production, sells factor services to firms and buys goods and services; a decision unit, not necessarily a family.' },
      { term: 'Firm', def: 'The agent that hires factor services from households, produces goods and services and sells its output to households, government and the foreign sector.' },
      { term: 'Government', def: 'The agent that collects taxes from households and firms, spends on goods, services and transfers, provides public goods and redistributes income; the full budget ledger belongs to Chapter 9.' },
      { term: 'Foreign sector', def: 'The rest of the world as an economic agent — it buys a country\'s exports, sells it imports and sends remittances to its households; the full treatment belongs to Chapter 10.' },
      { term: 'Factor services', def: 'The services of the four factors of production — labour hours, the use of land, the use of capital and enterprise — sold by households to firms.' },
      { term: 'Factor income', def: 'The payment a household receives for a factor service: wage for labour, rent for land, interest for capital and profit for enterprise.' },
    ] },
    { kind: 'heading', text: 'Households: The Owners of the Factors' },
    { kind: 'para', text: 'Households come first because households own. In the factor census of the earlier lessons you met the four factors of production — labour, land, capital and enterprise — and the income each one earns: wage, rent, interest and profit. The owners of those factors are households. A household sells labour hours, the use of its land and buildings, the use of its savings and its enterprise to firms, and receives the four factor incomes in return.' },
    { kind: 'para', text: 'Here is the first surprise of the register: firms do not own the primary factors they use — they hire them from households. The shop floor is rented from a household that owns the building; the machine was financed out of savings lent by households; the hours worked on the shop floor belong to workers who are members of households; even the entrepreneur\'s profit is a payment to a household, the one that supplied the enterprise. Ownership sits with households; firms only borrow what households supply.' },
    { kind: 'equation', latex: 'Y_H = W + R + i + \\Pi', note: 'where $W$ is the wage for labour, $R$ the rent for land, $i$ the interest for capital and $\\Pi$ the profit for enterprise — the four factor incomes of the register.' },
    { kind: 'para', text: 'A household\'s factor income is the sum of the four factor incomes it receives, as the display above records. Households then put that income to three uses, and only three: they buy goods and services, they save, and they pay taxes. The split is not a convention — it is arithmetic. Every rupee of income is either spent on consumption, kept as saving or handed over as tax, so the three uses must add up to the whole income.' },
    { kind: 'derivation', title: 'The Uses of Household Income', statement: 'Every rupee of a household\'s factor income is consumed, saved or paid in tax — the three uses together exhaust the income.', steps: [
      { label: 'Start from factor income', formula: 'Y', explanation: 'the household\'s income is the pool to be allocated among the uses.' },
      { label: 'Consumption', formula: 'C', explanation: 'spending on goods and services — bread, bus rides, phone recharges.' },
      { label: 'Saving', formula: 'S', explanation: 'income not spent now, kept for later use.' },
      { label: 'Taxes', formula: 'T', explanation: 'the share paid to the government.' },
      { label: 'Add the three uses', formula: 'C + S + T', explanation: 'the uses together must account for every rupee of the pool.' },
      { label: 'Equate the two sides', formula: 'Y = C + S + T', explanation: 'income on the left, its uses on the right — the identity of the household budget.' },
    ], result: '$Y = C + S + T$ — consumption, saving and taxes exhaust household income; Chapter 7 draws the full expenditure map.' },
    { kind: 'example', title: 'A household\'s year: factor income and its uses', steps: [
      'Meera\'s household earns a salary of ₹2,40,000, rent of ₹36,000 from a shop it owns, interest of ₹9,000 on a fixed deposit, and profit of ₹45,000 from the family tea stall.',
      'Its factor income is the sum: $Y_H = 2{,}40{,}000 + 36{,}000 + 9{,}000 + 45{,}000 = 3{,}30{,}000$.',
      'The household consumes goods and services worth ₹2,10,000, pays ₹30,000 in taxes and saves ₹90,000.',
      'Check the uses against the income: $2{,}10{,}000 + 30{,}000 + 90{,}000 = 3{,}30{,}000$.',
      'Hence the income of ₹3,30,000 is exactly exhausted by consumption, taxes and saving — nothing is left over and nothing is missing.',
    ], answer: 'Factor income ₹3,30,000 = consumption ₹2,10,000 + taxes ₹30,000 + saving ₹90,000.' },
    { kind: 'formula', name: 'Household factor income', latex: 'Y_H = W + R + i + \\Pi', note: 'wage plus rent plus interest plus profit — the income a household earns by selling factor services.' },
    { kind: 'formula', name: 'The uses of household income', latex: 'Y = C + S + T', note: 'every rupee of income is consumed, saved or paid in tax; the seed of the expenditure map of Chapter 7.' },
    { kind: 'callout', tone: 'warn', title: 'One Person, Two Hats', text: 'Meera is a household when she buys bread and a firm when she runs her tea stall; the register sorts flows, not people. Before classifying a transaction, ask which hat the person is wearing — the same human being can appear on both sides of the register in a single day.' },
    { kind: 'heading', text: 'Firms: The Producers of Output' },
    { kind: 'para', text: 'Firms are the agents that transform factor services into output. They hire labour, rent land and buildings, borrow capital and mobilise enterprise; they combine these into goods and services; and they sell the output. The firm\'s side of the register is therefore the mirror image of the household\'s: what households sell, firms buy, and what firms sell, households buy.' },
    { kind: 'para', text: 'The firm sells its output at a price and receives revenue. Out of that revenue it pays the four factor incomes — wage, rent, interest and profit — to the households that supplied the factors. Profit is the residual: once the firm has paid the other three, whatever remains is the reward of enterprise, and it too goes to a household. So the whole of a firm\'s revenue is handed on as somebody\'s income, with nothing left over.' },
    { kind: 'derivation', title: 'Revenue Is Exhausted by Factor Payments', statement: 'A firm\'s revenue from selling its output is paid out entirely as incomes to the four factors of production.', steps: [
      { label: 'Revenue from sales', formula: 'P \\times Q', explanation: 'price per unit times quantity sold is the firm\'s total revenue.' },
      { label: 'Wages', formula: 'W', explanation: 'paid to labour for its hours and effort.' },
      { label: 'Rent', formula: 'R', explanation: 'paid for the use of land and buildings.' },
      { label: 'Interest', formula: 'i', explanation: 'paid for the use of borrowed capital.' },
      { label: 'Profit', formula: '\\Pi', explanation: 'the residual that remains after the other three payments — the reward of enterprise.' },
      { label: 'Hand over every rupee', formula: 'P \\times Q = W + R + i + \\Pi', explanation: 'the firm keeps nothing: each rupee of revenue becomes one of the four factor incomes.' },
    ], result: '$P \\times Q = W + R + i + \\Pi$ — a firm\'s revenue is exhausted by the four factor payments.' },
    { kind: 'example', title: 'The two-agent loop: a bakery and its customers', steps: [
      'Suppose an island has one bakery and its customer households. In a month the households buy bread worth ₹5,000.',
      'The bakery\'s revenue is that spending: $P \\times Q = 5{,}000$.',
      'It pays wages of ₹3,000 to the households that work there, rent of ₹800 for the shop and interest of ₹400 on its loan.',
      'Profit is what remains: $5{,}000 - (3{,}000 + 800 + 400) = 5{,}000 - 4{,}200 = 800$.',
      'Check the exhaustion: $3{,}000 + 800 + 400 + 800 = 5{,}000$, the whole revenue.',
      'Hence every rupee the households spent came back to them as factor income — one agent\'s expenditure is another agent\'s income.',
    ], answer: 'Wages ₹3,000 + rent ₹800 + interest ₹400 + profit ₹800 = revenue ₹5,000; the loop closes.' },
    { kind: 'callout', tone: 'insight', title: 'One Agent\'s Expenditure Is Another\'s Income', text: 'The bakery illustration shows the register\'s deepest pattern: spending does not vanish when it leaves a buyer\'s pocket. It arrives in a seller\'s pocket as revenue and leaves again as factor income. Chapter 2 draws this loop as the circular flow of income, with both the real flows and the money flows; this lesson only plants the seed and stops.' },
    { kind: 'heading', text: 'Government: The Taxer and Spender' },
    { kind: 'para', text: 'The government is the agent with the power to tax. It collects taxes from households — on their incomes and their purchases — and from firms — on their profits and their production — and that tax revenue is its income. The government then spends: it buys goods and services from firms, from paper clips to fighter jets, and it pays the salaries of public employees, who are members of households.' },
    { kind: 'para', text: 'Two kinds of spending deserve their own names. First, the government provides public goods — defence, street lighting, the legal system — goods that are not sold at a price to individual buyers but provided to all. Second, it redistributes income through transfer payments — pensions, scholarships, subsidies — taking from taxpayers and giving to others without any good or service changing hands in return. This is the first pass only: the failure register of Chapter 5 studies why public goods need the government, and Chapter 9 draws the full budget ledger, revenue side and expenditure side, including the deficit question.' },
    { kind: 'derivation', title: 'The Fiscal Balance at First Pass', statement: 'The government\'s budget balance is its tax revenue minus its spending.', steps: [
      { label: 'Tax revenue', formula: 'T', explanation: 'collected from households and firms.' },
      { label: 'Government spending', formula: 'G', explanation: 'purchases of goods and services plus transfer payments; Chapter 9 separates the two.' },
      { label: 'Take the difference', formula: 'T - G', explanation: 'revenue left over after all spending is done.' },
      { label: 'Check with numbers', formula: '640 - 580 = 60', explanation: 'suppose tax revenue is ₹640 crore and spending ₹580 crore; the balance is a surplus of ₹60 crore.' },
    ], result: '$B = T - G$ — positive a budget surplus, negative a budget deficit; the full ledger belongs to Chapter 9.' },
    { kind: 'formula', name: 'The fiscal balance at first pass', latex: 'B = T - G', note: 'positive a surplus, negative a deficit; Chapter 9 draws the full budget ledger and the deficit honesty.' },
    { kind: 'callout', tone: 'warn', title: 'The Government Is Not a Money Machine', text: 'A common slip is to imagine that the government creates purchasing power by taxing and spending. It does not. Every rupee of public spending buys something real — a road, a teacher\'s hour, a pensioner\'s groceries — and the rupees themselves come from somebody\'s income. The government is an agent inside the register, not a magician outside it.' },
    { kind: 'heading', text: 'The Foreign Sector: The Rest of the World' },
    { kind: 'para', text: 'The fourth agent sits outside the border: the foreign sector, the rest of the world. Domestic firms sell goods and services abroad — these are exports, and the foreign sector pays for them. Domestic households and firms buy goods and services produced abroad — these are imports, and they pay the foreign sector for them. Exports earn income for the domestic economy; imports are spending that leaks abroad.' },
    { kind: 'derivation', title: 'Net Exports and the Trade Balance', statement: 'A country\'s trade balance is measured by net exports, the value of its exports minus the value of its imports.', steps: [
      { label: 'Exports', formula: 'X', explanation: 'goods and services produced at home and sold abroad.' },
      { label: 'Imports', formula: 'M', explanation: 'goods and services produced abroad and bought at home.' },
      { label: 'Take the difference', formula: 'X - M', explanation: 'export earnings left over after import spending.' },
      { label: 'Check with numbers', formula: '540 - 620 = -80', explanation: 'suppose exports are ₹540 crore and imports ₹620 crore; net exports are −₹80 crore, a trade deficit.' },
    ], result: '$NX = X - M$ — positive a trade surplus, negative a trade deficit.' },
    { kind: 'para', text: 'The foreign sector also sends money home. A remittance is money sent by a worker employed abroad to her family at home — an income for the receiving household, and one that is not payment for any good or service. Remittances therefore sit outside net exports: they are a transfer, like a pension, not an export earning. The full treatment of trade and of everything that crosses the border — exchange rates, the balance of payments, globalisation — belongs to Chapter 10; this lesson only opens the doorway.' },
    { kind: 'example', title: 'A year of trade: exports, imports and a remittance', steps: [
      'Suppose a country\'s firms export goods worth ₹480 crore in a year, while its households and firms import goods worth ₹510 crore.',
      'Net exports are $NX = X - M = 480 - 510 = -30$.',
      'The negative sign names the trade balance: a trade deficit of ₹30 crore.',
      'A worker from the country sends her family ₹15,000 from her job abroad — a remittance, an income for the family that matches no export.',
      'Hence the two flows are recorded separately: the trade balance measures earnings from trade, while the remittance is a transfer that rides its own arrow.',
    ], answer: 'Net exports −₹30 crore, a trade deficit; the ₹15,000 remittance is a transfer income, recorded outside net exports.' },
    { kind: 'formula', name: 'Net exports', latex: 'NX = X - M', note: 'positive a trade surplus, negative a trade deficit; the doorway arithmetic that Chapter 10 deepens.' },
    { kind: 'terms', items: [
      { term: 'Export', def: 'A good or service produced at home and sold to the foreign sector; it earns income for the domestic firms that produce it.' },
      { term: 'Import', def: 'A good or service produced abroad and bought by domestic households or firms; it is spending that leaks to the foreign sector.' },
      { term: 'Net exports', def: 'The value of a country\'s exports minus the value of its imports, $NX = X - M$; positive a trade surplus, negative a trade deficit.' },
      { term: 'Trade balance', def: 'The sign of net exports — a surplus when exports exceed imports, a deficit when imports exceed exports.' },
      { term: 'Remittance', def: 'Money sent home by a worker employed abroad; an income for the receiving household that is not payment for any good or service.' },
      { term: 'Public good', def: 'A good that is non-excludable and non-rival in consumption — defence, street lighting — provided by government rather than sold at a price; Chapter 5 studies why markets fail to provide it.' },
      { term: 'Transfer payment', def: 'A payment received without any good or service given in return — a pension, a scholarship, a remittance; government transfers are the redistribution tool of the first pass.' },
      { term: 'Circular flow', def: 'The loop of real flows and money flows that ties households, firms, government and the foreign sector together; Chapter 2 draws it in full — this lesson only plants the seed.' },
    ] },
    { kind: 'heading', text: 'Interdependence: The Seed of the Circular Flow' },
    { kind: 'para', text: 'The register\'s four rows are not four separate stories; they are one story seen from four seats. When a household buys bread, its expenditure is the bakery\'s revenue. When the bakery pays wages, its expenditure is a household\'s income. When the government collects taxes, households\' expenditure is the government\'s revenue, and when it pays a pension, its expenditure is a household\'s income. Walk the register in any direction and you find the same sentence: one agent\'s expenditure is another agent\'s income. The figure below gathers the whole register into a single table.' },
    { kind: 'figure', caption: 'The register as a table: each row is an agent, each column a role — what it owns, what it buys, what it sells. Notice the mirror between households and firms, the government\'s broken pattern (it provides without selling), and the foreign sector\'s outward-facing row. Remittances ride their own arrow and sit outside net exports.', svg: '<svg viewBox="0 0 720 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A four-row register table with columns for what each agent owns, buys and sells. Households own the factors of production, buy goods and services and sell factor services to firms. Firms own the output they produce, buy factor services and sell goods and services, including exports. Government owns the public institutions it runs, buys goods, services and the labour of public employees, and sells nothing at a market price — public goods are provided, not sold. The foreign sector owns goods produced abroad, buys our exports and sells imports to households and firms here. A footnote adds remittances — income earned abroad and sent home to households.">\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">the register — what each agent owns, buys and sells</text>\n<rect x="24" y="76" width="672" height="60" fill="#e2e8f0"/>\n<rect x="24" y="136" width="672" height="60" fill="#e2e8f0"/>\n<rect x="24" y="196" width="672" height="60" fill="#e2e8f0"/>\n<rect x="24" y="256" width="672" height="60" fill="#e2e8f0"/>\n<rect x="24" y="44" width="672" height="32" fill="#2563eb"/>\n<text x="84" y="65" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">Agent</text>\n<text x="242" y="65" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">What it owns</text>\n<text x="430" y="65" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">What it buys</text>\n<text x="608" y="65" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">What it sells</text>\n<line x1="144" y1="44" x2="144" y2="316" stroke="#94a3b8" stroke-width="1.2"/>\n<line x1="340" y1="44" x2="340" y2="316" stroke="#94a3b8" stroke-width="1.2"/>\n<line x1="520" y1="44" x2="520" y2="316" stroke="#94a3b8" stroke-width="1.2"/>\n<line x1="24" y1="76" x2="696" y2="76" stroke="#94a3b8" stroke-width="1.2"/>\n<line x1="24" y1="136" x2="696" y2="136" stroke="#94a3b8" stroke-width="1.2"/>\n<line x1="24" y1="196" x2="696" y2="196" stroke="#94a3b8" stroke-width="1.2"/>\n<line x1="24" y1="256" x2="696" y2="256" stroke="#94a3b8" stroke-width="1.2"/>\n<rect x="24" y="44" width="672" height="272" fill="none" stroke="#2563eb" stroke-width="1.8"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="84" y="110" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">Households</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="99" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">the factors of production —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="113" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">labour, land, capital, enterprise</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="92" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">goods and services —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="106" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">bread, bus rides,</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="120" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">phone recharges</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="92" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">factor services —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="106" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">labour, land, capital</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="120" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">and enterprise</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="84" y="170" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">Firms</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="159" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">the goods and services</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="173" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">it produces — its output</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="152" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">factor services —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="166" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">labour, land, capital</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="180" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">and enterprise</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="152" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">goods and services to</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="166" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">households — and exports</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="180" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">to the foreign sector</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="84" y="230" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">Government</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="212" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">the public institutions</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="226" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">it runs — schools,</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="240" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">roads, defence</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="212" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">goods and services from</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="226" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">firms, and the labour of</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="240" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">public employees</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="212" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">nothing at a market price —</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="226" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">public goods are provided,</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="240" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">not sold</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="84" y="290" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">Foreign sector</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="279" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">the goods and services</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="242" y="293" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">produced abroad</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="279" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">our exports — goods and</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="293" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">services produced at home</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="279" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">imports to households</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="608" y="293" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">and firms here</text>\n<line x1="24" y1="336" x2="696" y2="336" stroke="#94a3b8" stroke-width="1.4"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="354" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">the foreign sector also sends remittances — income earned abroad and sent home to households</text>\n</svg>' },
    { kind: 'para', text: 'The table above is the register in its tidiest form, and three patterns are worth noticing. Households and firms mirror each other: what one sells, the other buys, so their rows are opposites. The government\'s row breaks the pattern: it buys without selling, because public goods are provided rather than sold at a price. And the foreign sector\'s row is a mirror turned outward: it buys what we call exports and sells what we call imports — the same goods, named from the other side of the border.' },
    { kind: 'table', caption: 'Who pays whom: every flow is a payment from a buyer to a seller — and the seller calls it income.', head: ['Flow', 'Paid by (the buyer)', 'Received by (the seller)', 'What travels'], rows: [
      ['Factor services', 'firms', 'households', 'labour hours, the use of land, capital and enterprise'],
      ['Goods and services', 'households', 'firms', 'bread, bus rides, phone recharges'],
      ['Taxes', 'households and firms', 'government', 'money — no good or service travels in return'],
      ['Public goods and transfers', 'government', 'households', 'defence, roads, schools, pensions'],
      ['Exports', 'the foreign sector', 'firms', 'goods made here, sold abroad'],
      ['Imports', 'households and firms', 'the foreign sector', 'goods made abroad, bought here'],
      ['Remittances', 'the foreign sector', 'households', 'money sent home by workers abroad'],
    ] },
    { kind: 'para', text: 'Read the table one row at a time and the interdependence becomes almost mechanical. Every flow has a payer and a receiver; the payer calls the rupee an expenditure, the receiver calls it an income, and both are describing the same rupee. This is why the register has to be learned as pairs rather than as isolated agents — an agent alone has no flows to read. Follow one rupee around the register:' },
    { kind: 'list', items: ['a household spends it on bread — consumption expenditure;', 'the bakery receives it as revenue;', 'the bakery pays it out as wage, rent, interest or profit — factor expenditure;', 'it returns to a household as factor income, ready to be spent again.'], ordered: true, marker: 'roman' },
    { kind: 'callout', tone: 'historical', title: 'The First Circular-Flow Map', text: 'The oldest and most famous ancestor of this map is François Quesnay\'s Tableau Économique of 1758, which traced spending in zigzags between three classes — farmers, landowners and artisans. Quesnay, a physician at the court of Louis XV, drew the economy as a circulation, like blood; the four-agent register of this lesson is a descendant of that drawing, and Chapter 2 draws the modern loop.' },
    { kind: 'heading', text: 'The Rational-Agent Assumption' },
    { kind: 'para', text: 'One assumption runs underneath the whole register, and it should be stated honestly rather than smuggled in. The rational-agent assumption says that each agent compares the benefits and the costs of its choices and takes the action whose benefit is at least as large as its cost. Households compare the benefit of a purchase with its price; firms compare the revenue of an extra unit with its cost; a government compares a programme\'s benefit with its tax cost. Comparing benefits and costs at the margin is the economist\'s method, and Chapter 2 makes it explicit.' },
    { kind: 'para', text: 'The assumption is a simplification, and it has known limits. Real agents face limited information, limited time and limited attention; they use rules of thumb; they sometimes regret their choices. Economists call this bounded rationality, and it is acknowledged here in one sentence because the full critique — the heuristics, the biases, the systematic departures from rationality — belongs to the behavioural-economics book of this shelf, not to this first pass. The assumption is kept because it is simple, because it predicts many ordinary situations well, and because a beginner should meet the clean model before meeting its critics.' },
    { kind: 'callout', tone: 'insight', title: 'What Rational Means — and What It Does Not', text: 'Rational does not mean selfish, emotionless or infallible. It means only that an agent compares benefits and costs and chooses accordingly. A household that gives to charity can be rational — the benefit it sees in the gift is worth more to it than the cost. The assumption is about comparison, not about character.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style Flow Reading', text: 'Exam-style questions on this lesson ask three moves: name the agent pair in a described transaction, compute a factor income, a profit, a net-export balance or a first-pass fiscal balance, and say which arrow of the register a payment rides. Practise them with the three reading questions — who pays, who receives, what travels — and the moves become routine. These are exam-style patterns, not questions from any particular paper.' },
    { kind: 'para', text: 'The register is now complete: four agents, their ownership, their buying and selling, and the loop that ties every expenditure to an income. Chapter 1 has one more move to make — the distinction between positive and normative statements — and after it the circular flow of Chapter 2 will turn today\'s seed into a drawn map. For now, keep the three reading questions: who pays, who receives, what travels.' },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'Which agent owns the factors of production and sells factor services?', options: ['firms', 'households', 'government', 'the foreign sector'], answer: 1, explain: 'Households own the four factors of production and sell their services to firms, earning wage, rent, interest and profit. Firms hire the factors rather than owning them; the government taxes and spends but does not supply factors to firms; the foreign sector trades output, not factors.' },
      { q: 'A household earns ₹5,00,000 in a year, pays ₹70,000 in taxes and saves ₹1,30,000. Its consumption spending is', options: ['₹3,00,000', '₹3,70,000', '₹4,30,000', '₹1,30,000'], answer: 0, explain: 'By $Y = C + S + T$, consumption is $5{,}00{,}000 - 1{,}30{,}000 - 70{,}000 = 3{,}00{,}000$. ₹3,70,000 subtracts only the saving; ₹4,30,000 subtracts only the taxes; ₹1,30,000 is the saving itself, not consumption.' },
      { q: 'Which of these is an act of redistribution by the government?', options: ['a household buying bread from a bakery', 'the government paying an old-age pension to a retired teacher', 'a firm exporting shirts to the foreign sector', 'a worker abroad sending money home to her family'], answer: 1, explain: 'A pension is a transfer payment: the government redistributes income without receiving any good or service in return. Buying bread is household consumption; exporting is a sale by a firm; a remittance is a private transfer from abroad, not a government act.' },
      { q: 'A country\'s exports are worth ₹620 crore and its imports ₹580 crore. Its net exports are', options: ['−₹40 crore, a trade deficit', '₹40 crore, a trade surplus', '₹1,200 crore, a trade surplus', '₹0, with balanced trade'], answer: 1, explain: 'Net exports are exports minus imports: $NX = 620 - 580 = 40$, and a positive value is a trade surplus. The first option reverses the sign; ₹1,200 crore adds instead of subtracting; ₹0 would need exports equal to imports.' },
      { q: 'A household spends ₹40 on bread. What does the agent register say follows?', options: ['the bakery\'s revenue rises by ₹40, and that ₹40 is paid out as factor income to the households that supplied the bakery', 'the economy\'s total income falls by ₹40, because the household has ₹40 less', 'the government\'s tax revenue rises by exactly ₹40', 'the income of every other household falls by ₹40'], answer: 0, explain: 'One agent\'s expenditure is another agent\'s income: the ₹40 becomes the bakery\'s revenue and returns to households as wages, rent, interest and profit. Spending moves income; it does not destroy it. Taxes rise only if a tax applies, and other households are unaffected.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A household earns a wage of ₹3,00,000, rent of ₹24,000, interest of ₹6,000 and profit of ₹30,000 in a year. It pays ₹40,000 in taxes and saves ₹60,000. Find its total factor income and its consumption.', solution: [
          'Add the four factor incomes: $3{,}00{,}000 + 24{,}000 + 6{,}000 + 30{,}000 = 3{,}60{,}000$.',
          'So the household\'s factor income is ₹3,60,000 for the year.',
          'Now use $Y = C + S + T$: consumption is what remains after saving and taxes.',
          '$C = 3{,}60{,}000 - 60{,}000 - 40{,}000 = 2{,}60{,}000$.',
          'Hence the household consumes goods and services worth ₹2,60,000.',
        ], answer: 'Factor income ₹3,60,000; consumption ₹2,60,000.' },
        { q: 'A firm sells 2,000 units at ₹50 each. It pays wages of ₹60,000, rent of ₹12,000 and interest of ₹8,000. Find its profit and check that revenue is exhausted by the four factor payments.', solution: [
          'Revenue is price times quantity: $2{,}000 \\times 50 = 1{,}00{,}000$.',
          'The three payments other than profit total $60{,}000 + 12{,}000 + 8{,}000 = 80{,}000$.',
          'Profit is the residual: $1{,}00{,}000 - 80{,}000 = 20{,}000$.',
          'Check: $60{,}000 + 12{,}000 + 8{,}000 + 20{,}000 = 1{,}00{,}000$, the whole revenue.',
          'Hence the firm earns a profit of ₹20,000 and the four payments exhaust its revenue.',
        ], answer: 'Profit ₹20,000; the four factor payments sum to the revenue of ₹1,00,000.' },
        { q: 'In a year a country\'s exports are worth ₹700 crore and its imports ₹650 crore. Compute net exports and name the trade balance. State whether a remittance received by a family is part of net exports.', solution: [
          'Net exports are exports minus imports: $NX = 700 - 650 = 50$.',
          'The positive value names a trade surplus — of ₹50 crore.',
          'A remittance is a transfer, not a payment for a good or service, so it never enters $X - M$.',
          'Hence net exports are +₹50 crore, a trade surplus, and the remittance sits outside the trade balance.',
        ], answer: 'Net exports +₹50 crore, a trade surplus; the remittance is a transfer, not part of net exports.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The government collects taxes of ₹480 crore and spends ₹530 crore in a year. Compute the fiscal balance at first pass and name it. What would the balance be called if spending were ₹450 crore?', solution: [
          'The fiscal balance at first pass is $B = T - G$.',
          'Substitute the values: $B = 480 - 530 = -50$.',
          'A negative balance is a deficit — here ₹50 crore.',
          'If spending were ₹450 crore, $B = 480 - 450 = 30$, a surplus of ₹30 crore.',
          'Hence the budget moves from a deficit of ₹50 crore to a surplus of ₹30 crore when spending falls by ₹80 crore.',
        ], answer: 'A deficit of ₹50 crore as given; a surplus of ₹30 crore if spending were ₹450 crore.' },
        { q: 'An island\'s only household spends its entire income of ₹4,00,000 on the output of the island\'s only firm. The firm pays wages of ₹2,40,000, rent of ₹60,000 and interest of ₹40,000, and the rest as profit to the same household. Find the profit and show that the loop closes.', solution: [
          'Revenue equals the household\'s spending: $P \\times Q = 4{,}00{,}000$.',
          'The payments other than profit total $2{,}40{,}000 + 60{,}000 + 40{,}000 = 3{,}40{,}000$.',
          'Profit is the residual: $4{,}00{,}000 - 3{,}40{,}000 = 60{,}000$.',
          'Check the loop: factor incomes $2{,}40{,}000 + 60{,}000 + 40{,}000 + 60{,}000 = 4{,}00{,}000$.',
          'Hence the household\'s income equals its spending — the loop closes at ₹4,00,000.',
        ], answer: 'Profit ₹60,000; income and expenditure both ₹4,00,000 — the loop closes.', figures: [
          { caption: 'The two-agent loop for the island: households\' spending of ₹4,00,000 is the firm\'s revenue, which returns to the same households as wages ₹2,40,000, rent ₹60,000, interest ₹40,000 and profit ₹60,000. Income equals spending, so the loop closes.', svg: '<svg viewBox="0 0 720 272" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two-agent loop for the island exercise. Households on the left own the factors and sell factor services; firms on the right hire the factors and sell the output. Four orange arrows join them: goods and services worth ₹4,00,000 flow from firms to households while consumption spending of ₹4,00,000 flows from households to firms; factor services flow from households to firms while factor payments — wages ₹2,40,000, rent ₹60,000, interest ₹40,000 and profit ₹60,000 — flow back. The footer states that income ₹4,00,000 equals spending ₹4,00,000, so every rupee returns.">\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">the two-agent loop: income returns as spending</text>\n<rect x="24" y="76" width="160" height="126" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="104" y="102" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">HOUSEHOLDS</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="104" y="126" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">own the factors</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="104" y="146" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">sell factor services</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="104" y="166" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">receive factor incomes</text>\n<rect x="536" y="76" width="160" height="126" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="616" y="102" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">FIRMS</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="616" y="126" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">hire the factors</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="616" y="146" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">sell the output</text>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="616" y="166" font-size="10.5" font-weight="600" text-anchor="middle" fill="#334155">pay the factor incomes</text>\n<line x1="532" y1="96" x2="196" y2="96" stroke="#d97706" stroke-width="2"/>\n<path d="M 187 96 L 196 92 L 196 100 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="84" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">goods and services worth ₹4,00,000</text>\n<line x1="188" y1="120" x2="524" y2="120" stroke="#d97706" stroke-width="2"/>\n<path d="M 533 120 L 524 116 L 524 124 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="138" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">consumption spending ₹4,00,000</text>\n<line x1="188" y1="164" x2="524" y2="164" stroke="#d97706" stroke-width="2"/>\n<path d="M 533 164 L 524 160 L 524 168 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="152" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">factor services</text>\n<line x1="532" y1="188" x2="196" y2="188" stroke="#d97706" stroke-width="2"/>\n<path d="M 187 188 L 196 184 L 196 192 Z" fill="#d97706"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="206" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">wages, rent, interest and profit — ₹4,00,000 in all</text>\n<line x1="24" y1="232" x2="696" y2="232" stroke="#94a3b8" stroke-width="1.4"/>\n<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="250" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">income ₹4,00,000 = spending ₹4,00,000 — every rupee returns</text>\n</svg>' },
        ] },
        { q: 'Classify each flow by naming the agent pair and what travels: (a) a family pays ₹1,200 for a mobile recharge; (b) the government pays a monthly pension to a retired teacher; (c) a firm pays ₹8,000 as monthly rent for its shop; (d) a worker abroad sends ₹15,000 home.', solution: [
          'Take (a): the family buys a service from a firm — consumption spending on goods and services.',
          'Take (b): the government pays the household a transfer — redistribution, with no good or service travelling in return.',
          'Take (c): the firm buys the factor service land-and-building from a household — rent.',
          'Take (d): the foreign sector sends the household a remittance — a transfer, not payment for an export.',
          'Hence each flow is read by naming who pays, who receives and what travels.',
        ], answer: '(a) household to firm, a service; (b) government to household, a transfer; (c) firm to household, rent for a factor service; (d) foreign sector to household, a remittance.' },
      ] },
    ] },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-positive-versus-normative',
  number: '1.4',
  title: 'Positive versus Normative',
  concepts: ['positive statement', 'normative statement', 'value judgement', 'evidence test', 'positive and normative disagreement', 'mixed sentence', 'simplifying assumption', 'prediction error'],
  objectives: [
    'classify a statement about the economy as a positive statement or a normative statement, using the evidence test',
    'find the value judgement hidden in a sentence that uses words such as \'should\', \'too low\' or \'fair\'',
    'sort a disagreement between two economists into a positive disagreement, about models or data, or a normative disagreement, about values',
    'separate the positive statement and the value judgement that together support a policy recommendation',
    'derive a prediction from an assumed figure and measure its prediction error against a recorded value',
  ],
  prerequisites: ['fecon-scarcity-and-choice', 'fecon-the-agent-register'],
  blocks: [
    { kind: 'para', text: 'Lessons 1.1 to 1.3 set out the economic problem. Wants exceed resources, so every agent, whether a household, a firm or a government, must choose, and every choice carries an opportunity cost. That account was written in one particular way. It described how people behave and what follows from scarcity. It did not say whether anybody\'s choice was good or bad.' },
    { kind: 'para', text: 'This lesson makes that way of writing explicit. Whenever anyone speaks about the economy, whether a textbook, a finance minister, a farmer at a protest or a commentator on television, that person is making one of two kinds of statement. One kind describes the economy as it is. The other says how it ought to be. Telling the two apart is a basic skill of economic reasoning, because the two kinds are supported in different ways and disagreements between them are settled in different ways.' },
    { kind: 'para', text: 'Imagine a debate on the price at which the government buys wheat. One speaker says that a higher price would add to the government\'s food bill. Another says that the present price is unfair to farmers. The first speaker is making a claim that records could confirm or contradict. The second is making a claim that no records, however complete, can settle on their own. Much of the confusion in public discussion comes from treating these two claims as the same kind of thing.' },
    { kind: 'heading', text: 'Two Kinds of Statement' },
    { kind: 'para', text: 'A statement about the economy is a sentence that says how things are, or how they should be, in a way that can be accepted or rejected. A question such as \'What will the price of wheat be next year?\' is not a statement. \'Wheat is grown in the rabi season\' is a statement. Statements fall into two families, and the difference between the families lies in what would count for or against them.' },
    { kind: 'para', text: 'The first family describes. It reports a fact, a relationship or an outcome, and it is right or wrong according to whether the world really is like that. The second family recommends, praises or blames. It says that something should happen, that a situation is fair or unfair, or that a policy is good or bad, and facts alone cannot make it right or wrong, because it depends on what the speaker values. Economists call the first kind **positive** and the second kind **normative**.' },
    { kind: 'para', text: 'The words are old ones. *Positive* here means settled by facts rather than by opinion. *Normative* means relating to a norm, that is, to a standard of what is right or desirable. The everyday contrast is simpler: **what is** against **what ought to be**.' },
    { kind: 'heading', text: 'Positive Statements: What Is' },
    { kind: 'para', text: 'A positive statement may be about the present, the past or the future. It may concern a single fact, such as the rate of a tax; a relationship, such as the effect of a subsidy on a price; or a forecast, such as next year\'s harvest. What makes it positive is not its subject but the kind of support it asks for. It asks to be compared with evidence.' },
    { kind: 'para', text: 'The word \'positive\' is not a compliment. A positive statement is not a pleasant or an optimistic one; it is a statement about what is positively the case, meaning what actually happens. Nor does the word claim certainty. A positive statement may be wrong, uncertain or disputed, and it remains positive as long as evidence could decide it.' },
    { kind: 'callout', tone: 'definition', title: 'Positive Statement', text: 'A statement is said to be *positive* if it describes what is, what was or will be, in a way that evidence can confirm or contradict, whoever happens to approve or disapprove of the fact. A positive statement is therefore either true or false on the evidence, and which of the two it is does not depend on anybody\'s opinion of it.' },
    { kind: 'para', text: 'Thus, a statement $S$ is positive $\\Leftrightarrow$ evidence can, in principle, show whether $S$ is true or false.' },
    { kind: 'para', text: 'Three features follow from the definition. First, a positive statement has a truth value: the world, and not the speaker, decides whether it holds. Second, the evidence need not exist yet: a forecast about next year is positive if next year\'s records will be able to confirm or contradict it. Third, the statement may be statistical. \'A subsidy tends to raise the quantity of fertiliser used\' is positive, because data from many episodes could show whether the tendency exists.' },
    { kind: 'para', text: 'For example, each of the following is a positive statement.' },
    { kind: 'list', items: ['The Goods and Services Tax is levied on the supply of goods and services at more than one rate.', 'The government announces a minimum support price for wheat ahead of each rabi season.', 'The government pays fertiliser producers a subsidy.', 'A larger fertiliser subsidy lowers the price that farmers pay for fertiliser.'], marker: 'roman' },
    { kind: 'para', text: 'Notice that none of these sentences has to be true in order to be positive. The fourth is a prediction about an effect. It belongs to a model of how buyers respond to a change in price, and the final part of this lesson shows how such a prediction is tested. A statement joins the positive family by being open to being checked, not by having passed the check.' },
    { kind: 'heading', text: 'Normative Statements: What Ought to Be' },
    { kind: 'para', text: 'A normative statement does something different. It does not describe the world; it appraises the world, or asks for the world to be changed. Behind such a statement stands a value judgement: an opinion that something is good or bad, better or worse, just or unjust.' },
    { kind: 'para', text: 'A normative statement is not careless or inferior because it cannot be tested. It answers a question that positive statements cannot answer: given the facts, what should be done? Most of the decisions a government takes are normative in form, because they choose between outcomes that different people value differently.' },
    { kind: 'callout', tone: 'definition', title: 'Normative Statement', text: 'A statement is said to be *normative* if it says that something ought, or ought not, to be the case, so that accepting it requires at least one value judgement in addition to the facts. A normative statement recommends, approves or condemns, and it cannot be established or refuted by evidence alone.' },
    { kind: 'para', text: 'Thus, a statement $S$ is normative $\\Leftrightarrow$ $S$ cannot be settled by evidence alone, because a value judgement sits inside it.' },
    { kind: 'para', text: 'For example, each of the following is a normative statement.' },
    { kind: 'list', items: ['Essential goods should not be taxed.', 'The minimum support price for wheat ought to be raised.', 'The fertiliser subsidy should be larger.', 'The government must protect the incomes of farmers.'], marker: 'roman' },
    { kind: 'para', text: 'To see why evidence cannot settle these sentences, ask what a record could possibly show. A budget document can show how large the fertiliser subsidy is. No document can show how large the subsidy *should* be, because \'should\' refers to a standard of what is desirable, and people hold different standards. The facts about the subsidy are the same for everybody; approval of the subsidy is not.' },
    { kind: 'para', text: 'Certain words usually signal that a value judgement is being made. Four groups do most of the work.' },
    { kind: 'list', items: ['\'should\', \'ought\' and \'must\' state that an action is required: the minimum support price ought to be raised.', '\'fair\' and \'unfair\' appraise an outcome against a standard of justice: the present price is unfair to farmers.', '\'too high\', \'too low\', \'too much\' and \'too large\' compare something with what it ought to be: the fertiliser subsidy is too large.', '\'deserves\' and \'is entitled to\' claim that a reward is owed: farmers deserve a higher price.'], marker: 'disc' },
    { kind: 'callout', tone: 'insight', title: 'A Report About an Opinion Is Still Positive', text: 'Suppose a survey reports that most of its respondents think the fertiliser subsidy should be larger. The report is a positive statement. It claims that a certain share of people hold a certain opinion, and the survey data can confirm or contradict it. The opinion being reported is normative; the report about the opinion is not. Always ask what the sentence claims: facts about the world, including facts about what people believe, are positive.' },
    { kind: 'terms', items: [
      { term: 'Positive statement', def: 'A statement that describes what is, what was or will be, in a way that evidence can confirm or contradict; it is true or false on the evidence, whatever anybody\'s opinion of it.' },
      { term: 'Normative statement', def: 'A statement that says something ought, or ought not, to be the case; it rests on a value judgement and cannot be settled by evidence alone.' },
      { term: 'Value judgement', def: 'An assessment of something as good or bad, better or worse, fair or unfair, which depends on the values of the person making it rather than on facts alone.' },
      { term: 'Evidence test', def: 'The question asked of any statement about the economy: could evidence, in principle, show the statement to be true or false? If it could, the statement is positive; if it could not, because a value judgement sits inside it, the statement is normative.' },
      { term: 'Positive analysis', def: 'Reasoning that explains or predicts what is, what was or will be in the economy, without relying on a value judgement.' },
      { term: 'Normative analysis', def: 'Reasoning that recommends what ought to be done in the economy, and which therefore rests on value judgements.' },
    ] },
    { kind: 'heading', text: 'The Evidence Test' },
    { kind: 'para', text: 'The two definitions give a single procedure for sorting any statement. Call it the **evidence test**. It can be asked in one sentence: could evidence, in principle, show the statement true or false? If it could, the statement is a positive statement. If it could not, because an ought sits inside the statement, the statement is a normative statement.' },
    { kind: 'para', text: 'The flow diagram below sets the procedure out as two questions asked in order. The first reads: can it be checked against evidence? The second, asked only if the first fails, reads: does it say what ought to be? The test asks whether evidence could count for or against a statement. It does not ask whether the evidence is easy to collect or has been collected, and it does not ask whether the statement is true. The question \'could it be checked?\' comes before the question \'was it checked?\', and long before the question \'is it true?\'' },
    { kind: 'figure', caption: 'The evidence test as a flow. Start with any statement about the economy and ask whether it can be checked against evidence: a yes leads to the positive statement. If the answer is no, ask whether the statement says what ought to be: a yes leads to the normative statement. If neither answer fits, the sentence is not yet ready to be sorted: a question or a definition must be rewritten as a claim, and a mixed sentence, which carries both kinds of statement at once, must be split before each part is sorted. Notice what the test asks: not whether the statement is true, but what would count for or against it.', svg: '<svg viewBox="0 0 720 504" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision flow for the evidence test. A box reading a statement about the economy leads down to a diamond asking can it be checked against evidence, could data in principle show it true or false. A yes arrow leads right to a box reading positive statement, what is, was or will be, true or false on the evidence. A no arrow leads down to a second diamond asking does it say what ought to be, does a value judgement sit inside it. Its yes arrow leads right to a box reading normative statement, what ought to be, it cannot be settled by evidence alone. Its no arrow leads down to a dashed box: a question or a definition must be rewritten as a claim, and a mixed sentence must be split, then each part sorted on its own. The footer reads: sorting is not truth, a positive statement may be false, a normative one widely shared."><text x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">the evidence test as a flow: two questions decide where a statement goes</text><rect x="80" y="44" width="260" height="38" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="210" y="68" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">a statement about the economy</text><line x1="210" y1="82" x2="210" y2="99" stroke="#7c3aed" stroke-width="2"/><polygon points="210,103.5 205.2,94 214.8,94" fill="#7c3aed"/><polygon points="210,107 395,171 210,235 25,171" fill="#e2e8f0" stroke="#d97706" stroke-width="1.8"/><text x="210" y="157" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Can it be checked</text><text x="210" y="174" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">against evidence?</text><text x="210" y="191" font-size="10.5" text-anchor="middle" fill="#1e293b">could data, in principle,</text><text x="210" y="205" font-size="10.5" text-anchor="middle" fill="#1e293b">show it true or false?</text><line x1="395" y1="171" x2="427" y2="171" stroke="#7c3aed" stroke-width="2"/><polygon points="433.5,171 424,175.8 424,166.2" fill="#7c3aed"/><text x="414" y="163" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">yes</text><rect x="436" y="131" width="260" height="80" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="566" y="155" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">POSITIVE STATEMENT</text><text x="566" y="175" font-size="10.5" text-anchor="middle" fill="#1e293b">what is, what was or will be;</text><text x="566" y="191" font-size="10.5" text-anchor="middle" fill="#1e293b">true or false on the evidence</text><line x1="210" y1="235" x2="210" y2="249" stroke="#7c3aed" stroke-width="2"/><polygon points="210,253.5 205.2,244 214.8,244" fill="#7c3aed"/><text x="228" y="247" font-size="10.5" font-weight="700" text-anchor="start" fill="#1e293b">no</text><polygon points="210,255 395,315 210,377 25,315" fill="#e2e8f0" stroke="#d97706" stroke-width="1.8"/><text x="210" y="301" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Does it say what</text><text x="210" y="318" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">ought to be?</text><text x="210" y="335" font-size="10.5" text-anchor="middle" fill="#1e293b">does a value judgement</text><text x="210" y="349" font-size="10.5" text-anchor="middle" fill="#1e293b">sit inside it?</text><line x1="395" y1="315" x2="427" y2="315" stroke="#7c3aed" stroke-width="2"/><polygon points="433.5,315 424,319.8 424,310.2" fill="#7c3aed"/><text x="414" y="307" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">yes</text><rect x="436" y="275" width="260" height="80" rx="9" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="566" y="299" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">NORMATIVE STATEMENT</text><text x="566" y="319" font-size="10.5" text-anchor="middle" fill="#1e293b">what ought to be; it cannot be</text><text x="566" y="335" font-size="10.5" text-anchor="middle" fill="#1e293b">settled by evidence alone</text><line x1="210" y1="377" x2="210" y2="391" stroke="#7c3aed" stroke-width="2"/><polygon points="210,395.5 205.2,386 214.8,386" fill="#7c3aed"/><text x="228" y="389" font-size="10.5" font-weight="700" text-anchor="start" fill="#1e293b">no</text><rect x="24" y="399" width="372" height="54" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.6" stroke-dasharray="6 4"/><text x="210" y="420" font-size="10.5" text-anchor="middle" fill="#1e293b">a question or a definition must be rewritten as a claim;</text><text x="210" y="438" font-size="10.5" text-anchor="middle" fill="#1e293b">split a mixed sentence, then sort each part on its own</text><line x1="24" y1="470" x2="696" y2="470" stroke="#94a3b8" stroke-width="1.4"/><text x="360" y="488" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">sorting is not truth: a positive statement may be false, a normative one widely shared</text></svg>' },
    { kind: 'para', text: 'The first question is the decisive one, so it is worth making it concrete. Take the statement \'The minimum support price for wheat is ₹2,000 per quintal\', with the figure taken as a supposed one. What would show the statement to be true? The government\'s price announcement. What would show it to be false? An announcement giving a different figure. Because such evidence exists, the statement is a positive statement, even if the figure is wrong.' },
    { kind: 'para', text: 'Now take \'The minimum support price for wheat is too low.\' No announcement, however detailed, can show that the price is too low, because \'too low\' means lower than it ought to be. The sentence hides an ought: \'the minimum support price ought to be higher\'. It is a normative statement. The two sentences look alike, since both are about the same price, but they belong to different families.' },
    { kind: 'para', text: 'A second form of the test is quick enough to use during a debate. Imagine that everybody agreed on all the facts. Would the dispute disappear? If it would, the dispute was positive: it was a disagreement about what is true, and better evidence could end it. If the dispute would survive complete agreement on the facts, it is normative: it is a disagreement about what matters, and no further fact can end it.' },
    { kind: 'callout', tone: 'warn', title: 'Marker Words Are Clues, Not the Test', text: 'Words such as \'should\', \'fair\' and \'too high\' usually mark a normative statement, but looking for words is not reliable. \'A court struck down the tax as unlawful\' contains the word \'unlawful\' and is still a positive statement: it reports a ruling, and the ruling can be read. \'The tax is unfair\' is normative. The test is always the evidence test, never the presence of a particular word.' },
    { kind: 'para', text: 'Many sentences carry both kinds of statement at once. \'Because a higher fertiliser subsidy raises the quantity of fertiliser used, the subsidy should be increased\' is a mixed sentence. Its because-clause is a positive statement about quantity, and its main clause is a normative statement recommending the subsidy. The rule for a mixed sentence is to split it, then sort each part on its own. The positive part can be tested against records of prices and quantities. The recommendation cannot be tested, although it can be shown to depend on the positive part: if that part were false, the reason given for the recommendation would fail.' },
    { kind: 'formula', name: 'The Test for a Positive Statement', latex: 'S \\text{ is positive} \\Leftrightarrow \\text{evidence can show } S \\text{ true or false}', note: 'Ask this question first. A statement that passes it is a positive statement, whether or not it turns out to be true.' },
    { kind: 'formula', name: 'The Test for a Normative Statement', latex: 'S \\text{ is normative} \\Leftrightarrow S \\text{ cannot be settled by evidence alone}', note: 'A statement reaches this second question only after failing the first, because a value judgement sits inside it.' },
    { kind: 'heading', text: 'Three Indian Policies, Sorted' },
    { kind: 'para', text: 'The distinction is easiest to practise on policies that appear every year in the Union Budget and in the news. Take three: a subsidy, a minimum support price and a tax. The purpose of the exercise is not to decide whether these policies are good. It is to learn to sort the sentences that are used to defend them or to attack them.' },
    { kind: 'para', text: 'The first policy is the fertiliser subsidy. Farmers in India buy urea, the most widely used nitrogenous fertiliser, at a maximum retail price fixed by the government. Producing or importing urea costs more than that price, and the government pays the difference to the producer as a subsidy. Phosphatic and potassic fertilisers are supported under the Nutrient Based Subsidy scheme, with a subsidy fixed per kilogram of nutrient. The fertiliser subsidy is one of the large items of the Union government\'s expenditure.' },
    { kind: 'para', text: 'The second policy is the minimum support price. Before each cropping season, the government announces a minimum support price for a list of crops that includes wheat, after receiving the recommendations of the Commission for Agricultural Costs and Prices. The price is a promise to buy. Government agencies such as the Food Corporation of India stand ready to purchase the crop at that price, so a farmer who sells to them receives at least the announced price. If the open market offers more, the farmer is free to sell there.' },
    { kind: 'para', text: 'The third policy is the Goods and Services Tax. Introduced in 2017, it is an indirect tax charged on the supply of goods and services. It is charged at more than one rate, and the rate on a good is set by the government on the recommendation of the GST Council. The seller pays the tax to the government, but the tax is part of the price that the buyer pays.' },
    { kind: 'para', text: 'Six statements from a policy debate about these three policies are sorted into two columns in the figure below. Read each statement and apply the evidence test to it before reading on.' },
    { kind: 'figure', caption: 'Sorting six statements about Indian policies into two columns. The three statements in the left column are positive statements: each describes what is, and a document or a data record could show it true or false. The three statements in the right column are normative statements: each says what ought to be, so each rests on a value judgement that no record can settle. Notice that each policy appears in both columns. The same policy can be described positively and appraised normatively.', svg: '<svg viewBox="0 0 720 474" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sorting diagram. Six statements about Indian policies are sorted into two columns. The left column, Positive statements, holds three white cards: the GST is levied on goods and services at several rates; the government announces a minimum support price for wheat; the government pays fertiliser producers a subsidy. The right column, Normative statements, holds three cards: essential goods should not be taxed; the minimum support price for wheat ought to be raised; the fertiliser subsidy should be larger. Arrows lead from a box reading six statements from a policy debate into the two columns. The footer states the evidence test: could evidence, in principle, show the statement true or false; yes leads to a positive statement, and no, where an ought sits inside, leads to a normative statement."><text x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">sorting statements: the evidence test assigns each one to a column</text><rect x="210" y="44" width="300" height="34" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="360" y="66" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">six statements from a policy debate</text><line x1="250" y1="79" x2="192" y2="98" stroke="#7c3aed" stroke-width="2"/><polygon points="186,100.5 193.5,93 196.5,102.1" fill="#7c3aed"/><line x1="470" y1="79" x2="528" y2="98" stroke="#7c3aed" stroke-width="2"/><polygon points="534,100.5 523.5,102.1 526.5,93" fill="#7c3aed"/><rect x="24" y="104" width="324" height="296" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="186" y="130" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1e293b">POSITIVE STATEMENTS</text><text x="186" y="149" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">what is — evidence can check it</text><rect x="40" y="164" width="292" height="68" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="186" y="193" font-size="12" text-anchor="middle" fill="#1e293b">The GST is levied on goods</text><text x="186" y="212" font-size="12" text-anchor="middle" fill="#1e293b">and services at several rates.</text><rect x="40" y="242" width="292" height="68" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="186" y="271" font-size="12" text-anchor="middle" fill="#1e293b">The government announces a</text><text x="186" y="290" font-size="12" text-anchor="middle" fill="#1e293b">minimum support price for wheat.</text><rect x="40" y="320" width="292" height="68" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="186" y="349" font-size="12" text-anchor="middle" fill="#1e293b">The government pays fertiliser</text><text x="186" y="368" font-size="12" text-anchor="middle" fill="#1e293b">producers a subsidy.</text><rect x="372" y="104" width="324" height="296" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="534" y="130" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1e293b">NORMATIVE STATEMENTS</text><text x="534" y="149" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">what ought to be — a value judgement inside</text><rect x="388" y="164" width="292" height="68" rx="7" fill="#ffffff" stroke="#7c3aed" stroke-width="1.4"/><text x="534" y="193" font-size="12" text-anchor="middle" fill="#1e293b">Essential goods should</text><text x="534" y="212" font-size="12" text-anchor="middle" fill="#1e293b">not be taxed.</text><rect x="388" y="242" width="292" height="68" rx="7" fill="#ffffff" stroke="#7c3aed" stroke-width="1.4"/><text x="534" y="271" font-size="12" text-anchor="middle" fill="#1e293b">The minimum support price</text><text x="534" y="290" font-size="12" text-anchor="middle" fill="#1e293b">for wheat ought to be raised.</text><rect x="388" y="320" width="292" height="68" rx="7" fill="#ffffff" stroke="#7c3aed" stroke-width="1.4"/><text x="534" y="349" font-size="12" text-anchor="middle" fill="#1e293b">The fertiliser subsidy</text><text x="534" y="368" font-size="12" text-anchor="middle" fill="#1e293b">should be larger.</text><line x1="24" y1="418" x2="696" y2="418" stroke="#94a3b8" stroke-width="1.4"/><text x="360" y="438" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">the evidence test: could evidence, in principle, show the statement true or false?</text><text x="360" y="456" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">yes → positive statement · no — an ought sits inside → normative statement</text></svg>' },
    { kind: 'table', caption: 'Three Indian policies: one positive statement and one normative statement for each, with the way the positive statement could be checked', head: ['Policy', 'Positive statement (what is)', 'How it could be checked', 'Normative statement (what ought to be)'], rows: [
      ['Fertiliser subsidy', 'The government pays fertiliser producers a subsidy.', 'The Union Budget lists the subsidy paid.', 'The fertiliser subsidy should be larger.'],
      ['Minimum support price', 'The government announces a minimum support price for wheat.', 'The government\'s price announcement gives the figure.', 'The minimum support price for wheat ought to be raised.'],
      ['Goods and Services Tax', 'The GST is levied on goods and services at several rates.', 'The rate notifications list the rates.', 'Essential goods should not be taxed.'],
    ] },
    { kind: 'para', text: 'Read the two columns of the table together, row by row. Each row concerns one policy, and each policy appears in both columns. That is the central observation of this section: **a policy is not positive or normative; a statement about it is.** A subsidy, a support price or a tax is something the government does, and what it does can be described. Whether it should do more or less is a further question, and a different kind of question.' },
    { kind: 'para', text: 'This is why the lesson classifies statements and never policies. To call a subsidy \'good\' is to make a normative statement. To call it \'too large\' is also to make a normative statement, because \'too large\' means larger than it ought to be. To call it \'larger than last year\' is to make a positive statement, which the Budget documents can confirm or contradict.' },
    { kind: 'heading', text: 'Why Economists Disagree' },
    { kind: 'para', text: 'Two economists, trained in the same theory and reading the same data, often disagree. The distinction between positive and normative statements sorts their disagreements into two kinds, and the two kinds have very different prospects of being resolved.' },
    { kind: 'para', text: 'A **positive disagreement** is a disagreement about what is true: about facts, about the size of an effect, or about which model describes a situation best. One economist may believe that buyers respond strongly to a change in price and another that they respond weakly. One may trust a survey and another a market record. Such disagreements are ordinary in any science. Better data, longer records and sharper tests can narrow them, and in principle they can be settled, even if in practice the evidence arrives slowly.' },
    { kind: 'para', text: 'A **normative disagreement** is a disagreement about what ought to be: about which goals matter most, and about how one goal should be weighed against another. One economist may place great weight on the security of farmers\' incomes and another on the prices paid by the families who buy food. Both may accept exactly the same facts about a policy and still recommend opposite things. No data can settle this kind of disagreement, because the two economists differ not about the world but about what in the world is worth aiming at.' },
    { kind: 'para', text: 'The second form of the evidence test tells the two kinds apart. Ask whether agreement on all the facts would end the dispute. If it would, the dispute is positive. If the dispute would continue, it is normative. Now listen to a discussion of farm prices, subsidies or taxes on the news, and count how many of the claims could be settled by evidence. Most of them will be recommendations, approvals and condemnations. **Most disagreement that reaches the public is normative at bottom**, even when it is presented as a dispute about facts.' },
    { kind: 'para', text: 'The two kinds also mix. A normative dispute often hides behind a positive one: each side chooses the study, the model or the starting year that supports the policy it already favours. An honest discussant separates the layers. The discussant states the positive claims and the evidence for them, and then states the value judgement openly, so that listeners can see exactly where agreement ends.' },
    { kind: 'example', title: 'Two economists agree on every fact about a higher minimum support price, yet one says that it should be raised and the other that it should not. State the kind of disagreement between them.', steps: [
      'Take the positive statements as agreed: both economists accept that a higher price means the government pays more for each quintal it buys, and that farmers who sell at that price receive more per quintal.',
      'Now compare the conclusions: one economist favours the higher price and the other opposes it, although neither disputes a single fact.',
      'So the difference between them cannot be a difference about what is; it must be a difference about what matters more, namely farmers\' returns against the government\'s food bill.',
      'Hence the disagreement is normative: it is a difference in value judgements, and no further data can settle it.',
    ], answer: 'A normative disagreement: the two economists hold different value judgements, not different facts.' },
    { kind: 'callout', tone: 'insight', title: 'Advice in Two Layers', text: 'An economist who advises a government does well to report in two layers. The first layer is positive: what the policy would probably do, together with the evidence and its limits. The second layer is normative: what follows for a decision-maker who holds a particular set of values. \'If you give more weight to farmers\' returns than to the food bill, you will favour a higher price; if you give more weight to the food bill, you will not\' is a complete and honest piece of advice. Notice that the sentence \'economists should report in two layers\' is itself a normative statement.' },
    { kind: 'heading', text: 'What a Recommendation Is Made Of' },
    { kind: 'para', text: 'A recommendation about policy looks like a single sentence, but it always rests on two different kinds of support. One is a positive statement about what the policy would do. The other is a value judgement about whether what the policy would do is worth having. The derivation below separates the two supports for one recommendation.' },
    { kind: 'para', text: 'The value judgement cannot be read off from the positive statement. Two people can accept the same forecast and weigh its gains and losses differently, because the weighing depends on what each person cares about most. That is why the two supports are drawn separately in what follows.' },
    { kind: 'equation', latex: '\\underbrace{\\text{positive statement}}_{\\text{evidence can check it}} \\quad \\text{and} \\quad \\underbrace{\\text{value judgement}}_{\\text{evidence cannot check it}} \\quad \\Rightarrow \\quad \\text{recommendation}', note: 'A recommendation needs both supports. Evidence can supply the first and only the first.' },
    { kind: 'derivation', title: 'Why Facts Alone Cannot Settle an Ought', statement: 'Consider the recommendation that the minimum support price for wheat should be raised. Show that the recommendation rests on two premises, of which evidence can test only one.', steps: [
      { label: 'State the positive statement', formula: '\\text{a higher support price} \\Rightarrow \\text{the government pays more per quintal it buys}', explanation: 'This is an if–then claim about how the world works. Records of purchases and payments can check it, so it is a positive statement.' },
      { label: 'State the value judgement', formula: '\\text{higher returns for farmers} \\quad \\text{matter more than} \\quad \\text{a larger food bill}', explanation: 'This ranks two things that many people regard as good. No record can show which of them matters more, because the ranking depends on the values of the person who makes it.' },
      { label: 'Put the two together', formula: '\\text{positive statement} \\; \\text{and} \\; \\text{value judgement} \\; \\Rightarrow \\; \\text{the support price should be raised}', explanation: 'The recommendation follows only when both premises are supplied. Remove the value judgement, and the conclusion no longer follows from the positive statement alone.' },
    ], result: 'Hence a recommendation cannot be established by evidence alone: it follows from a positive statement and a value judgement taken together, and evidence can supply only the first.' },
    { kind: 'para', text: 'The structure explains why economists who hold different values give different advice even when they agree on the evidence. The value judgement is an extra premise that the facts do not supply. Each person supplies it from his or her own view of what matters, and two people who supply different judgements reach different conclusions without either having made a factual error.' },
    { kind: 'para', text: 'The structure also explains why positive analysis matters to everybody who cares about policy. A recommendation depends on its positive statement. If that statement is wrong, so that a higher price would not raise the government\'s food bill, or would raise it far less than claimed, then a recommendation built on it is unsound, whatever value judgement is used. Careful values cannot repair careless economics.' },
    { kind: 'formula', name: 'What a Recommendation Is Made Of', latex: '\\text{positive statement} \\;\\text{and}\\; \\text{value judgement} \\;\\Rightarrow\\; \\text{recommendation}', note: 'Use it to find the exact point at which two economists part company: on the positive statement, which evidence can test, or on the value judgement, which it cannot.' },
    { kind: 'callout', tone: 'historical', title: 'An Old Distinction', text: 'David Hume, in *A Treatise of Human Nature* (1739–40), observed that writers pass from statements about what is to statements about what ought to be without noticing that a new kind of relation has appeared. John Neville Keynes, in *The Scope and Method of Political Economy* (1891), divided economics into a positive science, which concerns what is, a normative or regulative science, which concerns what ought to be, and an art, which gives rules for attaining a given end. Lionel Robbins, in *An Essay on the Nature and Significance of Economic Science* (1932), argued that economics as a science is neutral between ends. The vocabulary of this lesson descends from that tradition.' },
    { kind: 'heading', text: 'Assumptions, Models and Testable Predictions' },
    { kind: 'para', text: 'Where do positive statements about the effects of a policy come from? Rarely from direct observation alone, because nobody can observe what would have happened without the policy. Economists instead build a **model**: a deliberately simplified description of a situation from which conclusions can be drawn. Chapter 2 treats the craft of models in full. This lesson needs only the part that belongs here: the way an assumption becomes a positive statement that evidence can check.' },
    { kind: 'para', text: 'A model begins with assumptions. An assumption is a \'suppose\'. It says: take the situation to be simpler than it is, so that reasoning can proceed. Lesson 1.3 has already met one such \'suppose\', the rational agent. Other common assumptions are that people respond to prices, that other things remain equal while one thing changes, and that a complicated economy can be represented by a few quantities. An assumption is not claimed to be exactly true, and that is not a defect. A map that showed every field would be too large to carry, and a description that left out nothing would be too complicated to think with.' },
    { kind: 'para', text: 'From its assumptions a model draws a conclusion of the form \'if this, then that\'. The conclusion is a prediction, and it is a positive statement, because it can be compared with what actually happens. If the price paid by farmers rises by a certain percentage and the quantity bought falls as the model says, the model has passed a test. If the quantity does not fall, the model has failed, and the economist must ask which assumption was at fault: perhaps buyers respond differently, or perhaps something else changed at the same time.' },
    { kind: 'para', text: 'The numerical illustration below uses an assumed figure. Let $r$ stand for the percentage fall in the quantity bought for each one per cent rise in its price, and suppose that $r = 0.5$. Chapter 4 measures this responsiveness properly, as an elasticity; here it is enough to multiply two numbers.' },
    { kind: 'equation', latex: '\\text{predicted fall in quantity (\\%)} = r \\times \\text{rise in price (\\%)}', note: 'where $r$ is the assumed percentage fall in quantity for each one per cent rise in price; every percentage is measured from the starting value.' },
    { kind: 'derivation', title: 'From an Assumption to a Number That Evidence Can Check', statement: 'Suppose, as a simplifying assumption, that each one per cent rise in the price paid for a farm input is accompanied by a 0.5 per cent fall in the quantity bought. Suppose the price rises by 20 per cent and that purchases last season were 1,000 tonnes, also an assumed figure. Derive the quantity that the model predicts.', steps: [
      { label: 'Name the assumption', formula: 'r = 0.5', explanation: 'The assumed figure is the percentage fall in quantity for each one per cent rise in price. Nobody claims that it is exactly true.' },
      { label: 'Multiply by the rise in price', formula: '\\text{predicted fall} = r \\times \\text{rise in price} = 0.5 \\times 20\\% = 10\\%', explanation: 'A rise of 20 per cent is twenty steps of one per cent, and each step is assumed to cut the quantity bought by 0.5 per cent.' },
      { label: 'Turn the percentage into a quantity', formula: '\\text{predicted quantity} = 1{,}000 \\times (1 - 0.10) = 900 \\text{ tonnes}', explanation: 'A fall of 10 per cent leaves 90 per cent of last season\'s 1,000 tonnes.' },
    ], result: 'Hence the model predicts a fall of $10\\%$, that is a quantity of $900$ tonnes against $1{,}000$ tonnes. The prediction is a positive statement, and records could confirm or contradict it.' },
    { kind: 'example', title: 'The records later show purchases of 924 tonnes against the model\'s prediction of 900 tonnes from a base of 1,000 tonnes. Measure the prediction error.', steps: [
      'Take the observed fall: $1{,}000 - 924 = 76$ tonnes.',
      'Now express it as a percentage of last season\'s purchases: $76 \\div 1{,}000 = 0.076 = 7.6\\%$.',
      'So the model predicted a fall of $10\\%$ and the records show a fall of $7.6\\%$.',
      'Hence the prediction error is $10\\% - 7.6\\% = 2.4$ percentage points: the model predicted a larger fall than occurred, by 2.4 points.',
    ], answer: 'Prediction error $= 2.4$ percentage points, the predicted fall of $10\\%$ against the observed fall of $7.6\\%$.' },
    { kind: 'para', text: 'The prediction was wrong by 2.4 percentage points, yet the economist who built the model would not regard it as refuted. Suppose the researcher had fixed a tolerance beforehand, as an assumed figure of 3 percentage points. The error lies inside the tolerance. Had the records shown a rise in the quantity bought, or a fall outside the tolerance, the model would have failed the test.' },
    { kind: 'formula', name: 'A Prediction and Its Error', latex: '\\text{predicted fall} = r \\times \\text{price rise} \\qquad \\text{prediction error} = \\text{predicted} - \\text{observed}', note: 'Both falls and the price rise are percentages. Use the first formula to turn an assumed $r$ and a price rise into a prediction; use the second to compare the predicted fall with the observed fall. Their difference is stated in percentage points.' },
    { kind: 'para', text: 'Two lessons follow from the illustration. First, an assumption is not a value judgement. To suppose that $r = 0.5$ is to make a positive statement that is open to being checked; it says nothing about whether the rise in price is desirable. Second, a failed prediction is informative. It shows the economist where the model is weak, and that is the kind of knowledge positive analysis is meant to produce. Positive disagreements between economists are often disagreements about which assumption failed.' },
    { kind: 'callout', tone: 'insight', title: 'Close Enough for the Purpose', text: 'A model is judged by whether its predictions are close enough for the use at hand, and not by whether its assumptions are literally true. A model that predicts a fall of 10 per cent when the records show 7.6 per cent may serve well enough to warn a finance department, and not well enough to plan a budget to the last tonne. How close is close enough depends on the use, and deciding that is part of the economist\'s craft. Chapter 2 returns to the question.' },
    { kind: 'callout', tone: 'warn', title: 'The Line Is a Tool, Not a Wall', text: 'The distinction does not mean that economists are free of values. Choosing which questions to study, which data to collect and what counts as success can all reflect values. The discipline that the distinction asks for is narrower and achievable. Once a question has been posed and the assumptions stated, the answer about what would happen is a positive statement, and the value judgement in a recommendation should be stated openly rather than hidden.' },
    { kind: 'heading', text: 'Truth Is Not the Dividing Line' },
    { kind: 'para', text: 'The most common mistake with this distinction is to equate positive with true and normative with false. The two categories describe the kind of support that a statement asks for; they do not say whether the support holds. A positive statement can be false. In the illustration above, \'farmers bought 900 tonnes\' is a positive statement, and the records show it to be false. \'Farmers bought 924 tonnes\' is equally positive, and true. That is exactly what makes both statements positive: evidence can choose between them.' },
    { kind: 'para', text: 'A normative statement, for its part, can be accepted by nearly everybody. \'Food ought to reach a flood-hit district without delay\' is a normative statement, because it says what should happen, and it would meet with almost universal agreement. Its popularity does not make it a positive statement, because no evidence could establish it. It remains a recommendation that happens to be widely shared.' },
    { kind: 'table', caption: 'What the two categories tell you, and what they do not', head: ['Category', 'The question it answers', 'What it does not tell you'], rows: [
      ['Positive statement', 'Is it true or false on the evidence?', 'Whether it is true: a positive statement can be false.'],
      ['Normative statement', 'What does it say ought to be, and which value judgement does it rest on?', 'Whether it is wise or widely held: agreement does not make it positive.'],
    ] },
    { kind: 'para', text: 'The practical rule is to ask two separate questions of every claim. First, which family does the claim belong to, meaning what kind of support does it ask for? Second, does the support hold: is the positive statement true on the evidence, and is the value judgement one that the speaker is willing to state openly? Confusing the two questions leads to dismissing an unwelcome fact as a mere opinion and to treating a popular opinion as a fact.' },
    { kind: 'callout', tone: 'exam', title: 'Exam Style', text: 'Typical exam-style questions on this topic ask you to classify a list of statements as positive or normative, to give one example of each, to state whether a disagreement between two economists is positive or normative, or to identify the value judgement hidden in a sentence that looks factual. In every case, justify the classification with the evidence test rather than by reciting a definition. State what evidence would count for or against the statement; if no evidence could, say that the statement rests on a value judgement.' },
    { kind: 'heading', text: 'The Lesson in One Page' },
    { kind: 'para', text: 'From the above discussion, it follows that any statement about the economy can be sorted by one question, and that the sorting tells us how the statement should be supported.' },
    { kind: 'para', text: 'The seven points below can be used on any statement met in the later chapters, where demand and supply, taxes and the budget are each described first and appraised afterwards.' },
    { kind: 'list', items: ['A positive statement describes what is, what was or will be; evidence can, in principle, show it to be true or false.', 'A normative statement says what ought to be; it rests on a value judgement and cannot be settled by evidence alone.', 'The evidence test sorts every statement: ask whether evidence could show it true or false and, if not, look for the value judgement that sits inside it.', 'A recommendation is made of a positive statement and a value judgement; economists who agree on the first may still disagree on the second.', 'Most public disagreement is normative at bottom; a positive disagreement can in principle be settled by better evidence.', 'An assumption is a \'suppose\'; a model turns assumptions into predictions, which are positive statements that records can confirm or contradict.', 'Positive does not mean true and normative does not mean false: sort the claim first and test it afterwards.'], marker: 'roman' },
    { kind: 'terms', items: [
      { term: 'Positive disagreement', def: 'A disagreement about what is true: about facts, about the size of an effect, or about which model fits best. It can in principle be settled by better evidence.' },
      { term: 'Normative disagreement', def: 'A disagreement about what ought to be, which arises from different value judgements. It survives agreement on all the facts and cannot be settled by evidence alone.' },
      { term: 'Mixed sentence', def: 'A sentence that contains both a positive statement, describing what is, and a normative statement, saying what ought to be. Its parts are sorted separately.' },
      { term: 'Model', def: 'A deliberately simplified description of an economic situation from which conclusions can be drawn. Its predictions are positive statements that can be checked against evidence.' },
      { term: 'Assumption', def: 'A \'suppose\' at the start of a model: a deliberate simplification that makes reasoning possible, and which is judged by the accuracy of the predictions it yields rather than by being literally true.' },
      { term: 'Prediction', def: 'An if–then statement drawn from a model: if a stated change happens, a stated outcome follows. A prediction is a positive statement that data can confirm or contradict.' },
      { term: 'Prediction error', def: 'The difference between the change that a model predicts and the change that is observed, usually measured in percentage points.' },
      { term: 'Is–ought gap', def: 'The observation, traced back to David Hume, that a statement about what ought to be cannot be derived from statements about what is alone; a value judgement must be added.' },
    ] },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'Which of the following is a normative statement?', options: ['The GST is levied on goods and services at several rates.', 'The government announces a minimum support price for wheat.', 'The fertiliser subsidy should be larger.', 'The government pays fertiliser producers a subsidy.'], answer: 2, explain: 'The third option says that the subsidy ought to be larger, so it rests on a value judgement and is normative. The first, second and fourth options each report something that the tax notifications, the price announcement or the Budget could confirm or contradict, so each is a positive statement.' },
      { q: 'Suppose a report says, \'Most of the farmers surveyed think the minimum support price should be raised.\' The report itself is', options: ['normative, because it contains the word \'should\'', 'positive, because it claims something about what farmers believe and the survey data can check it', 'normative, because it is about the opinions of farmers', 'positive, because most people would agree with it'], answer: 1, explain: 'The report claims that a certain share of farmers hold a certain opinion, and the survey records can show that claim true or false, so it is a positive statement. The word \'should\' appears inside the opinion being reported, not in the claim made by the report, which rules out the first option. Being about opinions does not make a report normative, which rules out the third. Agreement has no bearing on whether a statement is positive, which rules out the fourth.' },
      { q: 'Two economists accept the same positive statements about a tax change but reach opposite recommendations about it. Their disagreement is', options: ['positive, because they must be using different data', 'positive, because they must be using different models', 'normative, because they weight the same consequences differently', 'not a real disagreement, because the facts are the same'], answer: 2, explain: 'A dispute that survives agreement on all the facts is normative: the economists differ in their value judgements, which is the third option. The first and second options describe positive disagreements, which better data or better models could settle; neither applies once the positive statements are agreed. The fourth option mistakes the facts for the whole argument, although a recommendation also needs a value judgement.' },
      { q: 'Which statement about the two categories is correct?', options: ['A positive statement is always true.', 'A normative statement is always false.', 'Enough good data can settle a normative statement.', 'A positive statement can be false, and a normative statement can be widely shared.'], answer: 3, explain: 'The categories describe the kind of support a statement asks for, not whether the support holds, so a positive statement can be false and a normative statement can be shared by almost everybody: the fourth option is correct. The first two options confuse the categories with truth and falsehood. No data can settle a value judgement, which rules out the third option.' },
      { q: 'A model assumes that each one per cent rise in the price of an input is accompanied by a 0.4 per cent fall in the quantity bought. If the price rises by 15 per cent, the model predicts a fall of', options: ['6 per cent', '3.75 per cent', '15 per cent', '60 per cent'], answer: 0, explain: 'Multiply the assumed response by the price change: $0.4 \\times 15 = 6$, so the predicted fall is 6 per cent. The second option divides 15 by 4 instead of multiplying by 0.4. The third option ignores the assumed response. The fourth option multiplies by 4 instead of 0.4.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Sort each statement as a positive statement or a normative statement: (a) The GST is an indirect tax. (b) The GST on a common household good should be lowered. (c) A fertiliser subsidy lowers the price that farmers pay. (d) The government ought to protect the incomes of farmers. (e) The government spends money on fertiliser subsidies. (f) Essential goods should not be taxed.', solution: [
          'Take (a): the tax law could show it true or false, so it is a positive statement.',
          'Now take (b): \'should\' expresses approval, and no record can show that the tax should be lowered, so it is a normative statement.',
          'Check (c): it is a prediction about an effect, and price records could confirm or contradict it, so it is a positive statement.',
          'So (d) is normative, because \'ought to\' states what the government should do.',
          'Now (e) is positive, because the Budget could confirm or contradict it.',
          'So (f) is normative, because \'should not\' recommends.',
          'Hence (a), (c) and (e) are positive statements, and (b), (d) and (f) are normative statements.',
        ], answer: 'Positive statements: (a), (c), (e). Normative statements: (b), (d), (f).' },
        { q: 'A news report says that the minimum support price for wheat is too low. Is the report making a positive statement or a normative statement? Give a reason.', solution: [
          'Take the words as written: \'too low\' compares the price with what the speaker thinks it ought to be.',
          'Now apply the evidence test: a price announcement can show how high the price is, but no announcement can show that the price is too low.',
          'So the sentence hides an ought, namely that the minimum support price ought to be higher.',
          'Hence the report is making a normative statement.',
        ], answer: 'A normative statement: \'too low\' hides the value judgement that the price ought to be higher.' },
        { q: 'Rewrite the normative statement \'The GST on a household good should be lowered\' so that it becomes a positive statement.', solution: [
          'Take out the word that carries the value judgement: \'should\'.',
          'Now replace the recommendation with a consequence that a model predicts: a lower rate leaves consumers paying a lower price.',
          'Check that the new sentence can be tested: prices recorded before and after a rate change could show it true or false.',
          'Hence one positive rewrite is: a lower GST rate on the good lowers the price that consumers pay.',
        ], answer: 'A lower GST rate on the good lowers the price that consumers pay, a positive statement that price records can check.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A model assumes that each one per cent rise in the price paid for an input is accompanied by a 0.4 per cent fall in the quantity bought. The price rises by 15 per cent. Purchases last season were 800 tonnes, and the records for this season show 760 tonnes. Find the predicted fall, the predicted quantity and the prediction error.', solution: [
          'Take the assumed response: a 0.4 per cent fall in quantity for each one per cent rise in price.',
          'So the predicted fall is $0.4 \\times 15\\% = 6\\%$.',
          'Now convert it into a quantity: $6\\%$ of 800 tonnes is $0.06 \\times 800 = 48$ tonnes, so the predicted quantity is $800 - 48 = 752$ tonnes.',
          'Check the records: the observed fall is $800 - 760 = 40$ tonnes, which is $40 \\div 800 = 0.05 = 5\\%$ of last season\'s purchases.',
          'Hence the prediction error is $6\\% - 5\\% = 1$ percentage point; the model predicted a slightly larger fall than the records show.',
        ], answer: 'Predicted fall 6 per cent; predicted quantity 752 tonnes; prediction error 1 percentage point (6 per cent predicted against 5 per cent observed).', figures: [
          { caption: 'The model\'s prediction against the records. The amber bar is the predicted quantity of 752 tonnes and the orange bar is the recorded 760 tonnes, both measured from last season\'s 800 tonnes. The two bars differ by 8 tonnes, a prediction error of 1 percentage point.', svg: '<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar comparison for the model test. Three bars start from the same left edge: last season 800 tonnes, the longest; model prediction 752 tonnes, in amber; records show 760 tonnes, in orange. The predicted bar is slightly shorter than the recorded bar. The footer gives the predicted fall of 48 tonnes or 6 per cent, the observed fall of 40 tonnes or 5 per cent, and a prediction error of one percentage point."><text x="360" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">predicted against observed: a last-season base of 800 tonnes</text><rect x="150" y="44" width="480" height="24" rx="4" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><text x="140" y="61" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">last season</text><text x="638" y="61" font-size="11" font-weight="700" text-anchor="start" fill="#1e293b">800 t</text><rect x="150" y="80" width="451.2" height="24" rx="4" fill="#d97706" stroke="#1e293b" stroke-width="1.2"/><text x="140" y="97" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">model prediction</text><text x="609.2" y="97" font-size="11" font-weight="700" text-anchor="start" fill="#1e293b">752 t</text><rect x="150" y="116" width="456" height="24" rx="4" fill="#7c3aed" stroke="#1e293b" stroke-width="1.2"/><text x="140" y="133" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">records show</text><text x="614" y="133" font-size="11" font-weight="700" text-anchor="start" fill="#1e293b">760 t</text><line x1="24" y1="156" x2="696" y2="156" stroke="#94a3b8" stroke-width="1.4"/><text x="360" y="174" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">predicted fall 48 tonnes (6%) · observed fall 40 tonnes (5%) · prediction error 1 percentage point</text></svg>' },
        ] },
        { q: 'Economist A says that a higher minimum support price for wheat would add greatly to the government\'s food subsidy bill. Economist B says that the addition would be small. (a) State the kind of their disagreement. (b) Suppose instead that A and B agree on the size of the addition, but A says the price should be raised and B says it should not. State the kind of their disagreement now.', solution: [
          'Take part (a): A and B disagree about the size of an effect, which is a claim about what would happen.',
          'Now apply the evidence test: records of earlier price changes and food subsidy spending could show which estimate is closer, so the disagreement is positive.',
          'So, in part (b), the two economists agree on every positive statement and still reach opposite recommendations.',
          'Hence the second disagreement is normative: it rests on different value judgements, and no further evidence can settle it.',
        ], answer: '(a) A positive disagreement, about the size of an effect. (b) A normative disagreement, about value judgements.' },
        { q: 'Read the sentence: \'Because a higher minimum support price raises the government\'s food subsidy bill, the price should not be raised.\' (a) Identify the positive statement and the normative statement in the sentence. (b) State whether evidence showing a large rise in the bill would settle whether the price should be raised.', solution: [
          'Take the because-clause: it claims that a higher price raises the food subsidy bill, and spending records could show this true or false, so it is a positive statement.',
          'Now take the main clause: \'should not be raised\' recommends an action, so it is a normative statement.',
          'So the sentence as a whole is normative, because its conclusion rests on a value judgement that a larger food bill matters more than higher returns for farmers.',
          'Hence evidence about the size of the bill can support or weaken the positive statement, but it cannot by itself settle the recommendation, which needs the value judgement as well.',
        ], answer: '(a) Positive statement: a higher price raises the food subsidy bill. Normative statement: the price should not be raised. (b) No: evidence bears on the positive statement only; the recommendation also needs a value judgement.' },
      ] },
    ] },
  ],
}

const lesson5: Lesson = {
  id: 'fecon-adam-smith-and-the-invisible-hand',
  number: '1.5',
  title: 'FYI: Adam Smith and the Invisible Hand',
  concepts: [
    'Adam Smith',
    'The Theory of Moral Sentiments (1759)',
    'The Wealth of Nations (1776)',
    'The invisible hand',
    'The price mechanism',
    'Self-interest and incentives',
    'Division of labour and the pin factory',
    'Limits of the invisible hand',
  ],
  objectives: [
    'Recall who Adam Smith was and name his two books with their years.',
    'Explain what the invisible hand claims and what it does not claim.',
    'Trace how a shortage raises a price, invites a larger quantity supplied and closes.',
    'Compute a shortage or a surplus from the quantities demanded and supplied.',
    'Describe the pin factory and compute output per worker.',
  ],
  prerequisites: ['fecon-scarcity-and-choice'],
  blocks: [
    {
      kind: 'para',
      text: 'Every economics course begins somewhere, and most begin here: with a Scottish philosopher who watched a pin factory, asked what makes a nation rich, and left behind the most famous three-word metaphor in the social sciences. Adam Smith published his inquiry into the wealth of nations in 1776, and it has shaped how economists think about markets ever since. This lesson asks who Smith was, what the invisible hand says, how it works through prices, and what it does not say.',
    },
    {
      kind: 'heading',
      text: 'A Philosopher from Kirkcaldy',
    },
    {
      kind: 'para',
      text: 'Adam Smith was born in 1723 in Kirkcaldy, a small trading town on the Firth of Forth in Scotland. He studied at the University of Glasgow and then at Oxford, and in 1751 he returned to Glasgow as a professor, first of logic and then of moral philosophy. He was, by training and by profession, not an economist but a philosopher who lectured on ethics, rhetoric and jurisprudence. Economics did not yet exist as a separate subject, and Smith helped to create it.',
    },
    {
      kind: 'para',
      text: "In 1759 he published The Theory of Moral Sentiments. The book asks how human beings, who are naturally self-interested, nevertheless come to behave decently toward one another. The answer runs through sympathy: we imagine ourselves in another person's situation, and we learn to judge our own conduct through the eyes of what Smith called the impartial spectator. It is a book about conscience rather than commerce, and it made Smith famous in his own lifetime.",
    },
    {
      kind: 'para',
      text: 'Seventeen years later, in 1776, he published An Inquiry into the Nature and Causes of the Wealth of Nations. The second book asks a different question: what makes a nation wealthy, and why do some nations grow richer than others? Its answers, from the division of labour to the damage done by monopoly, turned pamphleteering arguments into a system. The same man had written a book about how people ought to treat one another and a book about how markets work, and he did not think the two contradicted each other.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Two Books at a Glance',
      text: 'The Theory of Moral Sentiments appeared in 1759 and An Inquiry into the Nature and Causes of the Wealth of Nations in 1776. Smith was born in Kirkcaldy in 1723 and died in Edinburgh in 1790, and he is remembered as a central figure of the Scottish Enlightenment, the circle of thinkers that included his friend David Hume.',
    },
    {
      kind: 'heading',
      text: 'The Invisible Hand',
    },
    {
      kind: 'para',
      text: 'The phrase appears in the Wealth of Nations in Book IV, Chapter II. Smith is discussing a person who prefers to invest capital at home rather than abroad. Such a person, Smith writes, intends only his own security and his own gain, yet he is in this, as in many other cases, led by an invisible hand to promote an end which was no part of his intention. The unintended end is the support of domestic industry: the investor never meant to serve the public, and serves it anyway.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Invisible Hand',
      text: '**The invisible hand** is said to operate when a person pursuing his or her own interest in a competitive market is led, as if by an invisible hand, to promote an outcome that was no part of his or her intention, the coordination being performed by prices rather than by any planner. Thus, $\\text{self-interest} + \\text{competition} + \\text{prices} \\Rightarrow \\text{coordination}$.',
    },
    {
      kind: 'para',
      text: 'The most famous sentence in the book comes earlier, in Book I, Chapter II: "It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest." Read coldly, it sounds cynical. Read carefully, it is a statement about coordination: we do not need our baker to love us, only to want our custom, and the price of bread tells him how urgently bread is wanted.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Adam Smith',
          def: 'Scottish moral philosopher, 1723 to 1790, professor at Glasgow and author of The Theory of Moral Sentiments and the Wealth of Nations.',
        },
        {
          term: 'The Theory of Moral Sentiments',
          def: "Smith's book of 1759 on moral philosophy; it asks how self-interested people come to behave decently toward one another.",
        },
        {
          term: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
          def: "Smith's book of 1776 on political economy; it asks what makes a nation wealthy and analyses the division of labour, markets and monopoly.",
        },
        {
          term: 'The invisible hand',
          def: 'The idea that a person pursuing self-interest in a competitive market is led, as if by an invisible hand, to promote an outcome that was no part of his intention.',
        },
        {
          term: 'Self-interest',
          def: "The pursuit of one's own advantage; for Smith it is a motive to be reckoned with, not a virtue to be praised.",
        },
      ],
    },
    {
      kind: 'heading',
      text: 'How the Metaphor Works: Prices Carry Information',
    },
    {
      kind: 'para',
      text: 'The invisible hand works because a price does three jobs at once. First, it carries information: a rise in the price of onions tells everyone who might buy, sell, plant or ship them that onions have become scarcer relative to the demand, without anyone needing to know why. Second, it carries a reward: the seller who brings more onions to market at the higher price earns more. Third, it carries a penalty: the household that goes on buying onions pays for the scarcity, while the household that switches to potatoes avoids it. Information, reward, penalty: three jobs, one number.',
    },
    {
      kind: 'para',
      text: 'This is why the baker bakes. The baker does not bake out of benevolence, and nobody needs him to. When bread is scarce its price rises; the higher price rewards the bakery for baking more and penalises the household that wastes bread, and the two responses together close the gap. Nobody ordered the bakery to bake more, and nobody told the households to waste less; the price did both jobs at once.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the mechanism as a small feedback loop. A shortage appears when, at the going price, the quantity demanded exceeds the quantity supplied. The shortage sets buyers bidding against one another and lets sellers charge more, so the price rises. The higher price invites a larger quantity supplied and persuades some buyers to ask for less, so the shortage narrows, until the two quantities are equal and the loop stops.',
    },
    {
      kind: 'figure',
      caption:
        'The price mechanism as a feedback loop: a shortage raises the price, the higher price raises the quantity supplied and lowers the quantity demanded, and the shortage narrows until the market clears.',
      svg: '<svg viewBox="0 0 720 380" role="img" aria-label="The price mechanism as a feedback loop. A shortage raises the price; the higher price raises the quantity supplied and lowers the quantity demanded; the shortage narrows and the loop turns again until the market clears." width="100%" style="max-width:100%;height:auto;font-family:ui-sans-serif,system-ui,sans-serif"><defs><marker id="fecon15-arrow-orange" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"></path></marker><marker id="fecon15-arrow-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"></path></marker></defs><rect x="0" y="0" width="720" height="380" fill="#ffffff"></rect><rect x="40" y="56" width="196" height="88" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"></rect><text x="138" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Shortage</text><text x="138" y="110" text-anchor="middle" font-size="11.5" fill="#334155">quantity demanded</text><text x="138" y="126" text-anchor="middle" font-size="11.5" fill="#334155">exceeds quantity supplied</text><line x1="236" y1="100" x2="274" y2="100" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon15-arrow-orange)"></line><rect x="280" y="56" width="196" height="88" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"></rect><text x="378" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Price rises</text><text x="378" y="110" text-anchor="middle" font-size="11.5" fill="#334155">buyers bid against</text><text x="378" y="126" text-anchor="middle" font-size="11.5" fill="#334155">one another</text><line x1="476" y1="100" x2="514" y2="100" stroke="#d97706" stroke-width="2.2" marker-end="url(#fecon15-arrow-orange)"></line><rect x="520" y="56" width="160" height="88" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"></rect><text x="600" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Quantities adjust</text><text x="600" y="102" text-anchor="middle" font-size="11.5" fill="#334155">quantity supplied</text><text x="600" y="118" text-anchor="middle" font-size="11.5" fill="#334155">rises; quantity</text><text x="600" y="134" text-anchor="middle" font-size="11.5" fill="#334155">demanded falls</text><path d="M 600 144 L 600 228 Q 600 246 582 246 L 156 246 Q 138 246 138 228 L 138 152" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#fecon15-arrow-green)"></path><text x="369" y="268" text-anchor="middle" font-size="12" fill="#d97706">each turn of the loop shrinks the shortage</text><rect x="130" y="296" width="460" height="46" rx="9" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"></rect><text x="360" y="324" text-anchor="middle" font-size="12" fill="#334155">When the shortage reaches zero the loop stops: the market clears.</text></svg>',
    },
    {
      kind: 'para',
      text: 'Two things can break the loop, and both matter later in this book. If the price is not allowed to rise, because an authority fixes it by law, the shortage persists as a queue. If the price cannot carry the full cost of what is bought and sold, because some cost falls on outsiders, the loop closes on the wrong quantity. Chapter 5 returns to both cases.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'A Shortage',
      text: '**A shortage**, or excess demand, is said to exist at a price when the quantity demanded exceeds the quantity supplied at that price. Thus, $Q_d > Q_s$ at the prevailing price, and the size of the shortage is measured as $Q_d - Q_s$.',
    },
    {
      kind: 'para',
      text: 'The same three jobs appear in ordinary market news all the time. For example,',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'A poor monsoon damages the onion crop; the price of onions rises; some buyers switch to other vegetables and some farmers plant more onions.',
        'A new bridge shortens the journey to a suburb; rents near the bridge rise; builders respond by building more flats there.',
        'A dry month leaves umbrellas unsold; shops cut the price; the lower price clears the shelves and tells manufacturers to make fewer.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'No One Needs the Whole Picture',
      text: 'The remarkable claim is not that people are clever but that they do not need to be. The farmer responding to the price of onions does not need to know why onions are scarce, and the baker responding to the price of wheat does not need to know why wheat is dear; each needs only the local signal and the response it invites. Later economists would call this the knowledge problem.',
    },
    {
      kind: 'heading',
      text: 'A Worked Example: The Bread Market',
    },
    {
      kind: 'para',
      text: 'Suppose the bread market of a town behaves as follows; take these as assumed values. At ₹40 per loaf, the bakeries are willing to sell 800 loaves a day, while buyers want to buy 1,200. At ₹50 per loaf, the bakeries are willing to sell 1,000 loaves and buyers want to buy 1,000. If a market-clearing price exists, it lies between the two.',
    },
    {
      kind: 'example',
      title: 'A Shortage of Bread',
      steps: [
        'At ₹40 per loaf, the quantity demanded is 1,200 loaves a day and the quantity supplied is 800.',
        'The shortage is the quantity demanded minus the quantity supplied: $1{,}200 - 800 = 400$ loaves a day.',
        'The price then rises to ₹50 per loaf.',
        'At ₹50 the quantity demanded is 1,000 loaves and the quantity supplied is 1,000.',
        'The shortage is now $1{,}000 - 1{,}000 = 0$ loaves a day.',
        'Hence a shortage of 400 loaves a day at ₹40 is closed by a ₹10 rise in the price.',
      ],
      answer:
        'A shortage of 400 loaves a day at ₹40 is closed at ₹50, where 1,000 loaves are traded each day.',
    },
    {
      kind: 'para',
      text: 'The example is deliberately small, but every element of the invisible hand is inside it. The bakeries never consulted one another, and no official told them to bake more; the price rise did the telling. The figure below shows the same arithmetic as bars: at ₹40 the green bar of quantity demanded stands above the orange bar of quantity supplied, and the gap between them is the shortage; at ₹50 the bars are equal and the gap has gone. No one chose that price; it emerged from the behaviour of buyers and sellers. The straight-line rules used below are a convenience, and later chapters draw demand and supply curves properly.',
    },
    {
      kind: 'figure',
      caption:
        'The bread market at two prices: at ₹40 per loaf, quantity demanded of 1,200 loaves exceeds quantity supplied of 800, a shortage of 400; at ₹50 the two are equal at 1,000 and the shortage has closed.',
      svg: '<svg viewBox="0 0 720 400" role="img" aria-label="The bread market at two prices. At 40 rupees per loaf the quantity demanded of 1,200 loaves exceeds the quantity supplied of 800, a shortage of 400 loaves. At 50 rupees per loaf both quantities are 1,000 loaves and the shortage has closed." width="100%" style="max-width:100%;height:auto;font-family:ui-sans-serif,system-ui,sans-serif"><rect width="720" height="400" fill="#ffffff"></rect><text x="80" y="36" font-size="12" fill="#334155">Loaves per day</text><line x1="80" y1="330" x2="660" y2="330" stroke="#1e293b" stroke-width="1.6"></line><line x1="80" y1="50" x2="80" y2="330" stroke="#1e293b" stroke-width="1.6"></line><line x1="80" y1="243.8" x2="660" y2="243.8" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 5"></line><line x1="80" y1="157.7" x2="660" y2="157.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 5"></line><line x1="80" y1="71.5" x2="660" y2="71.5" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 5"></line><text x="72" y="334" text-anchor="end" font-size="11" fill="#64748b">0</text><text x="72" y="247.8" text-anchor="end" font-size="11" fill="#64748b">400</text><text x="72" y="161.7" text-anchor="end" font-size="11" fill="#64748b">800</text><text x="72" y="75.5" text-anchor="end" font-size="11" fill="#64748b">1,200</text><rect x="170" y="71.5" width="64" height="258.5" fill="#2563eb"></rect><rect x="254" y="157.7" width="64" height="172.3" fill="#d97706"></rect><text x="202" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1,200</text><text x="286" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">800</text><line x1="336" y1="71.5" x2="336" y2="157.7" stroke="#dc2626" stroke-width="2"></line><line x1="326" y1="71.5" x2="346" y2="71.5" stroke="#dc2626" stroke-width="2"></line><line x1="326" y1="157.7" x2="346" y2="157.7" stroke="#dc2626" stroke-width="2"></line><text x="352" y="108" font-size="12" font-weight="700" fill="#dc2626">shortage</text><text x="352" y="124" font-size="12" fill="#dc2626">400 loaves</text><rect x="440" y="114.6" width="64" height="215.4" fill="#2563eb"></rect><rect x="524" y="114.6" width="64" height="215.4" fill="#d97706"></rect><text x="472" y="107" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1,000</text><text x="556" y="107" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1,000</text><text x="514" y="88" text-anchor="middle" font-size="11.5" fill="#334155">quantities equal</text><line x1="244" y1="330" x2="244" y2="336" stroke="#1e293b" stroke-width="1.6"></line><line x1="514" y1="330" x2="514" y2="336" stroke="#1e293b" stroke-width="1.6"></line><text x="244" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">₹40 per loaf</text><text x="514" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">₹50 per loaf</text><rect x="470" y="24" width="13" height="13" fill="#2563eb"></rect><text x="490" y="35" font-size="11.5" fill="#1e293b">quantity demanded</text><rect x="470" y="46" width="13" height="13" fill="#d97706"></rect><text x="490" y="57" font-size="11.5" fill="#1e293b">quantity supplied</text></svg>',
    },
    {
      kind: 'equation',
      latex: 'Q_d(P^{\\ast}) = Q_s(P^{\\ast})',
      note: 'the market-clearing condition: at the price $P^{\\ast}$ the quantity that buyers want equals the quantity that sellers bring, so there is neither a shortage nor a surplus.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Market-Clearing Price',
      text: 'If a competitive market is left to itself, the price tends toward the level at which quantity demanded equals quantity supplied. Thus, $Q_d(P^{\\ast}) = Q_s(P^{\\ast})$.',
    },
    {
      kind: 'derivation',
      title: 'Finding the Market-Clearing Price',
      statement:
        'The bread example can be written as two straight-line rules. Find the price at which the market clears.',
      steps: [
        {
          label: 'State the demand rule',
          formula: 'Q_d = 2000 - 20P',
          explanation:
            'At ₹40 buyers want 1,200 loaves; each ₹10 rise in price lowers quantity demanded by 200 loaves.',
        },
        {
          label: 'State the supply rule',
          formula: 'Q_s = 20P',
          explanation:
            'At ₹40 bakeries supply 800 loaves; each ₹10 rise in price raises quantity supplied by 200 loaves.',
        },
        {
          label: 'Set the quantities equal',
          formula: '2000 - 20P = 20P',
          explanation:
            'The market clears only where the two quantities are equal.',
        },
        {
          label: 'Collect the price terms',
          formula: '2000 = 40P',
          explanation:
            'Add $20P$ to both sides.',
        },
        {
          label: 'Solve for the price',
          formula: 'P = 50',
          explanation: 'Divide both sides by 40.',
        },
        {
          label: 'Check the quantity',
          formula: 'Q = 20 \\times 50 = 1000',
          explanation:
            'Substituting back gives 1,000 loaves, which matches the example.',
        },
      ],
      result:
        'The bread market clears at a price of ₹50 per loaf, where $1{,}000$ loaves are bought and sold each day.',
    },
    {
      kind: 'formula',
      name: 'Shortage and Surplus',
      latex:
        '\\text{Shortage} = Q_d - Q_s \\quad (P < P^{\\ast}) \\qquad \\text{Surplus} = Q_s - Q_d \\quad (P > P^{\\ast})',
      note: 'use with both quantities measured at the same price and over the same period; the two quantities are equal only at the market-clearing price.',
    },
    {
      kind: 'formula',
      name: 'The Price Mechanism as a Loop',
      latex:
        '\\text{Shortage} \\;\\Rightarrow\\; P \\uparrow \\;\\Rightarrow\\; Q_s \\uparrow \\text{ and } Q_d \\downarrow \\;\\Rightarrow\\; \\text{the shortage closes}',
      note: 'one turn of the loop; the loop repeats until the shortage is zero and the market clears.',
    },
    {
      kind: 'heading',
      text: 'The Pin Factory and the Widening Market',
    },
    {
      kind: 'para',
      text: 'The invisible hand has a historical setting: the opening of the Wealth of Nations. Smith begins not with a grand theory but with a pin factory. The making of a pin, he observes, is divided into about eighteen distinct operations: one worker draws out the wire, another straightens it, a third cuts it, a fourth points it, and so on. In the workshop he describes, ten people, each specialising in one or two of these operations, could make among them about forty-eight thousand pins in a day.',
    },
    {
      kind: 'para',
      text: 'Smith compares this workshop with a single untrained worker, who, he says, could scarcely make one pin in a day and certainly could not make twenty. The comparison is the point. The specialised workers are not stronger or more careful; they are merely organised differently, and the organisation multiplies what each produces.',
    },
    {
      kind: 'derivation',
      title: 'Output per Worker in the Pin Factory',
      statement:
        'Smith reports that ten specialised workers made about 48,000 pins in a day, while an untrained worker could make at most about twenty. Compute output per worker and the gain from specialisation.',
      steps: [
        {
          label: 'State the total output',
          explanation:
            'The workshop made about 48,000 pins in a day.',
        },
        {
          label: 'Count the workers',
          explanation: 'Ten workers shared the work.',
        },
        {
          label: 'Divide output by workers',
          formula: '\\frac{48{,}000}{10} = 4{,}800',
          explanation:
            'Output per worker is the total output divided by the number of workers.',
        },
        {
          label: 'Compare with the untrained worker',
          formula: '\\frac{4{,}800}{20} = 240',
          explanation:
            'Taking twenty pins as the most an untrained worker could manage in a day, output per worker rises 240-fold.',
        },
      ],
      result:
        'Each specialised worker produced about $4{,}800$ pins a day against at most about $20$ for an untrained worker, a factor of $240$.',
    },
    {
      kind: 'para',
      text: "Smith's point is not that pins are wonderful. It is that the division of labour raises productivity, and that the division of labour is itself limited by the extent of the market. A village baker cannot specialise in wedding cakes if the village buys one a year, and a workshop cannot divide pin-making into eighteen operations unless it can sell tens of thousands of pins. Wider markets allow a finer division of labour, and a finer division of labour raises output.",
    },
    {
      kind: 'para',
      text: 'Specialisation makes people dependent on exchange: the pin-maker does not grow his own food, and the farmer does not make his own pins. But exchange cannot be organised by goodwill alone, because each person knows only a small part of what others need. Something has to tell the pin-maker how many pins the world wants and the farmer how much bread, and that something is the price. The invisible hand is the missing link: the division of labour supplies the productivity, and the price mechanism supplies the coordination. The timeline below places the two books on a single line.',
    },
    {
      kind: 'table',
      caption: "Smith's two books at a glance",
      head: ['Year', 'Book', 'Central question'],
      rows: [
        [
          '1759',
          'The Theory of Moral Sentiments',
          'How do self-interested people come to behave decently toward one another?',
        ],
        [
          '1776',
          'An Inquiry into the Nature and Causes of the Wealth of Nations',
          'What makes a nation wealthy, and why do some nations grow richer than others?',
        ],
      ],
    },
    {
      kind: 'figure',
      caption:
        "Smith's two books, seventeen years apart: a moral philosophy of sympathy in 1759 and a political economy of exchange in 1776. The earlier book is not a draft of the later one; the same author asked how self-interest can be turned to social use, and answered twice.",
      svg: '<svg viewBox="0 0 720 320" role="img" aria-label="Timeline of the two books of Adam Smith: The Theory of Moral Sentiments in 1759 and the Wealth of Nations in 1776." width="100%" style="max-width:100%;height:auto;font-family:ui-sans-serif,system-ui,sans-serif"><rect x="0" y="0" width="720" height="320" fill="#ffffff"></rect><line x1="48" y1="150" x2="672" y2="150" stroke="#d97706" stroke-width="2.5"></line><line x1="84" y1="144" x2="84" y2="156" stroke="#d97706" stroke-width="2"></line><line x1="372" y1="144" x2="372" y2="156" stroke="#d97706" stroke-width="2"></line><line x1="508" y1="144" x2="508" y2="156" stroke="#d97706" stroke-width="2"></line><line x1="620" y1="144" x2="620" y2="156" stroke="#d97706" stroke-width="2"></line><circle cx="372" cy="150" r="4.5" fill="#2563eb"></circle><circle cx="508" cy="150" r="4.5" fill="#2563eb"></circle><text x="84" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1723</text><text x="84" y="134" text-anchor="middle" font-size="11" fill="#64748b">born in Kirkcaldy</text><text x="620" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1790</text><text x="620" y="134" text-anchor="middle" font-size="11" fill="#64748b">dies in Edinburgh</text><rect x="248" y="20" width="248" height="112" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"></rect><text x="372" y="48" text-anchor="middle" font-size="22" font-weight="700" fill="#7c3aed">1759</text><text x="372" y="74" text-anchor="middle" font-size="14" fill="#1e293b">The Theory of</text><text x="372" y="92" text-anchor="middle" font-size="14" fill="#1e293b">Moral Sentiments</text><text x="372" y="112" text-anchor="middle" font-size="11.5" fill="#64748b">moral philosophy</text><line x1="372" y1="132" x2="372" y2="150" stroke="#2563eb" stroke-width="1.6"></line><rect x="378" y="186" width="260" height="112" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"></rect><text x="508" y="214" text-anchor="middle" font-size="22" font-weight="700" fill="#7c3aed">1776</text><text x="508" y="240" text-anchor="middle" font-size="13" fill="#1e293b">An Inquiry into the Nature</text><text x="508" y="258" text-anchor="middle" font-size="13" fill="#1e293b">and Causes of the Wealth</text><text x="508" y="276" text-anchor="middle" font-size="13" fill="#1e293b">of Nations</text><line x1="508" y1="186" x2="508" y2="150" stroke="#d97706" stroke-width="1.6"></line></svg>',
    },
    {
      kind: 'heading',
      text: 'What the Invisible Hand Does Not Claim',
    },
    {
      kind: 'para',
      text: 'The metaphor is powerful, which is exactly why it is over-used. The invisible hand is not a promise that markets always produce good outcomes, and Smith never wrote that they do. The claim is conditional: if people pursue their own interest, if competition is present, and if prices are free to move and to carry the relevant costs, then individual choices can be coordinated without a coordinator. Drop a condition and the conclusion can fail; economists call the cases in which it fails market failure.',
    },
    {
      kind: 'para',
      text: "Two failures matter most at this level. An externality exists when a cost or a benefit of an activity falls on someone who is not party to the transaction, as the smoke from a bakery falls on the houses next door. A public good is a good that people cannot be excluded from using and that one person's use does not diminish, such as street lighting, so no buyer will pay for it and no market price appears. In both cases the price carries too little information: nothing for the harm to the neighbour or the benefit to the passer-by. Chapter 5 treats both properly.",
    },
    {
      kind: 'example',
      title: 'The Smoke over the Bakery',
      steps: [
        'A bakery sells 1,000 loaves a day at ₹50 a loaf, and its ovens pour smoke over the houses next door.',
        'The price of a loaf carries the cost of flour, fuel and labour, but nothing for the smoke.',
        'The neighbours are not party to the sale, so no bargain over the smoke takes place.',
        'The bakery therefore produces more smoke than the neighbourhood would tolerate if it could charge for the harm.',
        'Hence the market coordinates the bread trade and leaves the smoke uncoordinated.',
      ],
      answer:
        'The price coordinates the bread but carries no information about the smoke, so too much smoke is produced.',
    },
    {
      kind: 'para',
      text: 'Nor is the invisible hand a claim that self-interest is always good, or that government is unnecessary. In Book V of the Wealth of Nations Smith assigns the sovereign three duties: defending the country, administering justice, and maintaining public works that could never be profitable for private individuals to maintain. The man who wrote the Theory of Moral Sentiments did not believe that greed is a virtue, only that the competitive market can, under the right conditions, turn self-interest into a useful outcome. That is a narrower claim, and a far more defensible one.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three Misreadings',
      text: "The invisible hand is often misread in three ways. It is not a claim that markets are always efficient, because market failure, externalities and public goods are real. It is not a claim that self-interest is morally admirable, because Smith's other book is about the opposite. And it is not a claim that government is unnecessary: Smith assigned the sovereign the duties of defence, justice and public works.",
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'The price mechanism',
          def: 'The system by which changes in price coordinate buyers and sellers; a price carries information, a reward and a penalty.',
        },
        {
          term: 'Shortage (excess demand)',
          def: 'The amount by which quantity demanded exceeds quantity supplied at a given price; it puts upward pressure on the price.',
        },
        {
          term: 'Surplus (excess supply)',
          def: 'The amount by which quantity supplied exceeds quantity demanded at a given price; it puts downward pressure on the price.',
        },
        {
          term: 'Market-clearing price',
          def: 'The price at which quantity demanded equals quantity supplied, so there is neither a shortage nor a surplus.',
        },
        {
          term: 'Incentive',
          def: 'A reward or a penalty that influences a choice; a higher price is an incentive to supply more and to buy less.',
        },
        {
          term: 'Division of labour',
          def: 'The breaking of a production process into distinct operations, each performed by a different worker; the pin factory is the classic example.',
        },
        {
          term: 'Market failure',
          def: 'A situation in which a market left to itself does not allocate resources efficiently; externalities and public goods are examples.',
        },
        {
          term: 'Externality',
          def: 'A cost or a benefit of an activity that falls on someone outside the transaction, so that the market price does not carry it.',
        },
        {
          term: 'Public good',
          def: "A good that cannot be withheld from anyone and that one person's use does not diminish, such as street lighting, so no market price pays for it.",
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Exam Relevance',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How This Topic Is Examined',
      text: 'Questions on Adam Smith and the invisible hand are usually short-answer or paragraph questions. A short-answer item typically asks you to name the author and the year of the Wealth of Nations, or to explain the metaphor in two or three sentences. A paragraph item asks you to explain the idea with an example, or to state it and then its limitations. The items in this lesson are exam-style, not taken from any past paper.',
    },
    {
      kind: 'para',
      text: 'A good short answer names the book and the date, states the idea in one sentence and gives one example. A good paragraph answer adds the conditions and ends with a limitation, which shows understanding rather than memory.',
    },
    {
      kind: 'para',
      text: "Two pitfalls cost marks every year. The first is the date: The Theory of Moral Sentiments is 1759 and the Wealth of Nations is 1776; swapping the two is the commonest error. The second is overstatement: writing that the invisible hand proves that markets are always efficient, or that government should do nothing. Neither claim is Smith's.",
    },
    {
      kind: 'heading',
      text: 'Recap',
    },
    {
      kind: 'para',
      text: 'Adam Smith was a Scottish moral philosopher who wrote a theory of how people judge one another in 1759 and an inquiry into what makes nations rich in 1776. The invisible hand is the most famous idea of the second book: in a competitive market, a person pursuing self-interest is led, as if by an invisible hand, to promote an outcome that was no part of his intention.',
    },
    {
      kind: 'para',
      text: 'The mechanism is the price. A shortage raises the price; the higher price raises the quantity supplied and lowers the quantity demanded; the shortage closes. The division of labour raises productivity, and the price mechanism coordinates the specialised workers who depend on one another. The claim is conditional, and where costs or benefits fall on outsiders, the invisible hand can fail.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In which year was An Inquiry into the Nature and Causes of the Wealth of Nations published?',
          options: ['1759', '1776', '1723', '1790'],
          answer: 1,
          explain:
            "The Wealth of Nations appeared in 1776. The year 1759 belongs to The Theory of Moral Sentiments, 1723 to Smith's birth and 1790 to his death.",
        },
        {
          q: 'A newspaper claims that the invisible hand proves that governments should never interfere in markets. Which response is most accurate?',
          options: [
            'Correct: Smith argued that government has no role at all.',
            'Correct: the invisible hand makes market failure impossible.',
            'Wrong: the invisible hand describes how prices coordinate self-interested choices; it is not a claim that government is unnecessary.',
            'Wrong: Smith used the phrase to describe central planning by a sovereign.',
          ],
          answer: 2,
          explain:
            'The invisible hand describes coordination through prices, not a programme for abolishing government; Smith assigned the sovereign duties of defence, justice and public works. The first two options overstate the claim and the last reverses the metaphor.',
        },
        {
          q: 'At ₹30 per kilogram, buyers want 600 kilograms of rice a day and sellers bring 450. What is the shortage, and what happens to the price?',
          options: [
            'A shortage of 150 kilograms; the price tends to rise.',
            'A surplus of 150 kilograms; the price tends to fall.',
            'A shortage of 1,050 kilograms; the price tends to rise.',
            'No shortage; the market clears at ₹30.',
          ],
          answer: 0,
          explain:
            'The shortage is the quantity demanded minus the quantity supplied, which is $600 - 450 = 150$ kilograms, and a shortage puts upward pressure on the price. Adding the quantities to get 1,050 confuses a shortage with a total, a surplus would require supply to exceed demand, and a clearing market would show equal quantities.',
        },
        {
          q: 'Smith writes that we do not expect our dinner from the benevolence of the butcher, the brewer or the baker, but from their regard to their own interest. Which claim does this passage support?',
          options: [
            'People are never selfish.',
            'Self-interested behaviour can still deliver the goods others need, when coordinated by prices.',
            'Bakers and brewers should be paid by the government.',
            'Prices have no effect on how much is produced.',
          ],
          answer: 1,
          explain:
            "We rely on the self-interest of sellers rather than their kindness, and the market still delivers dinner. Nothing here says that people are never selfish or that prices do not matter; the price tells the seller how urgently the good is wanted. Government payment of bakers is not Smith's claim.",
        },
        {
          q: 'In the pin factory, ten specialised workers could make about 48,000 pins in a day, while an untrained worker alone could make at most about twenty. What does this illustrate?',
          options: [
            'That machines are always better than people.',
            'That the division of labour can raise output per worker enormously.',
            'That pins are too cheap to be worth making.',
            'That ten workers are always better than one worker.',
          ],
          answer: 1,
          explain:
            'The comparison between 4,800 pins per specialised worker and at most about 20 for an untrained worker shows how much the division of labour can raise productivity. It says nothing about machines replacing people, and does not claim that ten workers are always better than one.',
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
              q: 'At ₹40 per loaf, 1,200 loaves are demanded and 800 supplied each day in a town. Find the shortage.',
              solution: [
                'Take the quantities demanded and supplied at the same price.',
                'Now subtract: $1{,}200 - 800 = 400$ loaves a day.',
                'Hence there is a shortage of 400 loaves a day.',
              ],
              answer: 'A shortage of 400 loaves a day.',
            },
            {
              q: 'The price then rises to ₹50 per loaf, at which 1,000 loaves are demanded and 1,000 supplied each day. Describe the market at ₹50.',
              solution: [
                'Check the quantities at the new price.',
                'The quantity demanded equals the quantity supplied: $1{,}000 = 1{,}000$.',
                'So there is neither a shortage nor a surplus, and the market clears.',
                'Hence ₹50 is the market-clearing price.',
              ],
              answer: 'The market clears at ₹50 per loaf.',
            },
            {
              q: 'A workshop of 12 specialised workers makes 57,600 pins in a day. Find the output per worker and compare it with an untrained worker who can make at most 20 pins a day.',
              solution: [
                'Split the total output among the workers: $57{,}600 \\div 12 = 4{,}800$ pins per worker per day.',
                'Now compare with the untrained worker: $4{,}800 \\div 20 = 240$.',
                'Hence each specialised worker makes 4,800 pins a day, 240 times the untrained output.',
              ],
              answer:
                'Output per worker is 4,800 pins a day, 240 times the untrained output.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'In the mango market, 900 crates are demanded and 1,150 supplied at ₹60 per crate, while 1,050 are demanded and 850 supplied at ₹45 per crate. Identify the surplus or shortage at each price and the direction of the price movement.',
              solution: [
                'At ₹60 the quantity supplied exceeds the quantity demanded.',
                'Take the difference: $1{,}150 - 900 = 250$, a surplus of 250 crates, so the price tends to fall.',
                'At ₹45 the quantity demanded exceeds the quantity supplied.',
                'Take the difference: $1{,}050 - 850 = 200$, a shortage of 200 crates, so the price tends to rise.',
                'Hence the price is pressed down from ₹60 and up from ₹45, toward a market-clearing price between them.',
              ],
              answer:
                'A surplus of 250 crates at ₹60, so the price falls; a shortage of 200 crates at ₹45, so the price rises.',
              figures: [
                {
                  caption:
                    'Mangoes at two prices: a surplus of 250 crates at ₹60 pushes the price down, a shortage of 200 crates at ₹45 pushes it up.',
                  svg: '<svg viewBox="0 0 620 300" role="img" aria-label="Mangoes at two prices. At 60 rupees per crate the quantity supplied of 1,150 crates exceeds the quantity demanded of 900, a surplus of 250 crates. At 45 rupees per crate the quantity demanded of 1,050 crates exceeds the quantity supplied of 850, a shortage of 200 crates." width="100%" style="max-width:100%;height:auto;font-family:ui-sans-serif,system-ui,sans-serif"><rect width="620" height="300" fill="#ffffff"></rect><text x="66" y="34" font-size="11.5" fill="#334155">Crates per day</text><line x1="70" y1="250" x2="590" y2="250" stroke="#1e293b" stroke-width="1.6"></line><line x1="70" y1="50" x2="70" y2="250" stroke="#1e293b" stroke-width="1.6"></line><line x1="70" y1="150" x2="590" y2="150" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 5"></line><line x1="70" y1="50" x2="590" y2="50" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 5"></line><text x="62" y="254" text-anchor="end" font-size="11" fill="#64748b">0</text><text x="62" y="154" text-anchor="end" font-size="11" fill="#64748b">600</text><text x="62" y="54" text-anchor="end" font-size="11" fill="#64748b">1,200</text><rect x="120" y="100" width="56" height="150" fill="#2563eb"></rect><rect x="196" y="58.3" width="56" height="191.7" fill="#d97706"></rect><text x="148" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">900</text><text x="224" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">1,150</text><line x1="272" y1="58.3" x2="272" y2="100" stroke="#dc2626" stroke-width="2"></line><line x1="262" y1="58.3" x2="282" y2="58.3" stroke="#dc2626" stroke-width="2"></line><line x1="262" y1="100" x2="282" y2="100" stroke="#dc2626" stroke-width="2"></line><text x="286" y="74" font-size="11.5" font-weight="700" fill="#dc2626">surplus</text><text x="286" y="90" font-size="11.5" fill="#dc2626">250 crates</text><rect x="370" y="75" width="56" height="175" fill="#2563eb"></rect><rect x="446" y="108.3" width="56" height="141.7" fill="#d97706"></rect><text x="398" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">1,050</text><text x="474" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">850</text><line x1="522" y1="75" x2="522" y2="108.3" stroke="#dc2626" stroke-width="2"></line><line x1="512" y1="75" x2="532" y2="75" stroke="#dc2626" stroke-width="2"></line><line x1="512" y1="108.3" x2="532" y2="108.3" stroke="#dc2626" stroke-width="2"></line><text x="536" y="86" font-size="11.5" font-weight="700" fill="#dc2626">shortage</text><text x="536" y="102" font-size="11.5" fill="#dc2626">200 crates</text><line x1="186" y1="250" x2="186" y2="256" stroke="#1e293b" stroke-width="1.6"></line><line x1="436" y1="250" x2="436" y2="256" stroke="#1e293b" stroke-width="1.6"></line><text x="186" y="278" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">₹60 per crate</text><text x="436" y="278" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">₹45 per crate</text></svg>',
                },
              ],
            },
            {
              q: 'A student writes: "The invisible hand shows that markets always produce the best outcome, so the government should do nothing." Identify the two errors and give one example of self-interested behaviour that fails to produce a good outcome.',
              solution: [
                'Take the first error: the invisible hand is a tendency that holds under conditions, not a guarantee of the best outcome.',
                'Now take the second error: the leap to doing nothing, when Smith assigned the sovereign duties of defence, justice and public works.',
                'For example, a factory that pollutes a river does not pay for the harm, so its price carries too little information and too much is produced.',
                'Hence the claim overstates both the efficiency of markets and the redundancy of government.',
              ],
              answer:
                'The invisible hand is conditional, not guaranteed, and does not make government unnecessary; river pollution is a standard case of market failure.',
            },
            {
              q: 'A bakery sells 80 loaves a day at ₹40 each. When the price rises to ₹50, it sells 100 loaves a day. Compute the change in daily revenue and explain why the change acts as a reward.',
              solution: [
                'Split revenue into price and quantity.',
                'At ₹40: $80 \\times 40 = 3{,}200$ rupees a day.',
                'At ₹50: $100 \\times 50 = 5{,}000$ rupees a day.',
                'Now take the difference: $5{,}000 - 3{,}200 = 1{,}800$ rupees a day.',
                'Revenue is not profit, since flour and fuel must still be paid, but the rise is the reward the higher price offers.',
                'Hence daily revenue rises by ₹1,800, and that rise invites more baking.',
              ],
              answer: 'Daily revenue rises by ₹1,800, from ₹3,200 to ₹5,000.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson6: Lesson = {
  id: 'fecon-monopoly-drugs-versus-generic-drugs',
  number: '1.6',
  title: 'CASE STUDY: Monopoly Drugs versus Generic Drugs',
  concepts: [
    'Patent as a temporary monopoly',
    'Fixed cost versus marginal cost',
    'Price above marginal cost',
    'Generic entry and price competition',
    'Consumer gain from a price fall',
    'Cheap drugs now versus new drugs later',
    'Positive and normative analysis',
  ],
  objectives: [
    'Explain, using a large fixed cost and a small marginal cost, why a society may grant a temporary patent.',
    'Draw and interpret a price-quantity diagram showing the monopoly price above the competitive price and the monopoly quantity below it.',
    'Compute a break-even recovery period for an assumed development cost.',
    'Describe what happens to price, quantity, buyers and the innovator when a patent expires and generic producers enter.',
    'Separate the positive parts of the cheap-drugs-now question from the normative part.',
  ],
  prerequisites: ['fecon-scarcity-and-choice', 'fecon-opportunity-cost-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'This lesson is a case study, which examines the ideas of a chapter against one real situation. Our situation is a medicine. While its patent lasts, one company is the only lawful seller of a strip of tablets and charges a high price. When the patent expires, generic producers enter, the price falls sharply, and buyers buy many more strips.',
    },
    {
      kind: 'para',
      text: 'The case turns two abstract ideas into something you can hold. Scarcity appears as the cost of invention: research uses resources that could have produced something else. Choice appears as the patent: society withholds competition for a time so that the inventor can recover that cost.',
    },
    {
      kind: 'heading',
      text: 'The Case in Brief',
    },
    {
      kind: 'para',
      text: 'Suppose a company has invented a new medicine and holds a patent on it. The patent gives it the exclusive right to sell the medicine for a fixed term, in India twenty years from the date of filing, as in most member countries of the World Trade Organization. During those years the company is a single seller, and no rival may lawfully sell the same molecule. Take its price as an assumed Rs 25 for a strip, and the cost of one more strip as an assumed Rs 5.',
    },
    {
      kind: 'para',
      text: 'Now let the patent expire. The molecule becomes free for anyone to make, provided the quality requirements are met. Generic producers enter, they compete with one another, and the price falls. Take the price after entry as an assumed Rs 5, equal to the marginal cost, which is the limiting case to which competition pushes the price. At the lower price buyers buy more strips, say 120 million a year instead of 60 million. The medicine has not changed; only the number of sellers has.',
    },
    {
      kind: 'heading',
      text: 'Why a Patent Exists: Fixed Cost and Marginal Cost',
    },
    {
      kind: 'para',
      text: 'Why does the law grant an exclusive right at all? Look at the two costs of a medicine. The first is the cost of invention: the research, the trials and the years of testing before a single strip can be sold. This cost is large, and it does not change with the number of strips eventually produced. Whether the company sells ten million strips or a hundred million, the bill is the same. A cost that does not vary with output is a fixed cost; take it as an assumed Rs 500 crore.',
    },
    {
      kind: 'para',
      text: 'The second cost is the cost of making one more strip once the medicine exists: the ingredients, the packaging and the factory time. This cost is small and the same for every strip; take it as an assumed Rs 5. A large fixed cost must be paid, and a small marginal cost sets the floor under the price.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Marginal Cost',
      text: 'The marginal cost of a good is said to be the addition to total cost when one more unit is produced. Thus, $MC = \\frac{\\Delta TC}{\\Delta Q}$. Here it is Rs 5 a strip and constant.',
    },
    {
      kind: 'para',
      text: 'The two costs behave in opposite ways when output grows: the marginal cost stays at Rs 5, while the fixed cost per strip shrinks as the same Rs 500 crore is spread over more strips. Adding the two gives the average cost of a strip.',
    },
    {
      kind: 'equation',
      latex: 'AC(Q) = \\frac{F}{Q} + c',
      note: 'where F is the fixed development cost, Q is the number of strips made in a year and c is the marginal cost of a strip.',
    },
    {
      kind: 'derivation',
      title: 'Spreading a Fixed Cost over Output',
      statement: 'Take the development cost as Rs 500 crore and the marginal cost as Rs 5 a strip, and find the average cost at a small and a large annual volume.',
      steps: [
        {
          label: 'Fix the two volumes',
          formula: 'Q_1 = 10{,}000{,}000 \\qquad Q_2 = 100{,}000{,}000',
          explanation: 'Choose a small and a large annual volume, in strips.',
        },
        {
          label: 'Spread the fixed cost at the small volume',
          formula: '\\frac{F}{Q_1} = \\frac{5{,}000{,}000{,}000}{10{,}000{,}000} = 500',
          explanation: 'Rs 500 crore is Rs 5,000,000,000; over ten million strips that is Rs 500 per strip.',
        },
        {
          label: 'Add the marginal cost',
          formula: 'AC(Q_1) = 500 + 5 = 505',
          explanation: 'Average cost is fixed cost per strip plus marginal cost, so Rs 505 at the small volume.',
        },
        {
          label: 'Repeat at the large volume',
          formula: '\\frac{F}{Q_2} = \\frac{5{,}000{,}000{,}000}{100{,}000{,}000} = 50',
          explanation: 'The same Rs 500 crore over a hundred million strips is Rs 50 per strip.',
        },
        {
          label: 'Add the marginal cost again',
          formula: 'AC(Q_2) = 50 + 5 = 55',
          explanation: 'At the large volume the average cost is Rs 55.',
        },
      ],
      result: 'The average cost falls from $\\text{Rs}\\ 505$ a strip at ten million strips to $\\text{Rs}\\ 55$ at a hundred million, because the fixed cost is spread over ten times as many strips.',
    },
    {
      kind: 'derivation',
      title: 'The Break-Even Recovery Period',
      statement: 'A fixed development cost F must be recovered from the margin between price p and marginal cost c on Q strips sold each year. Find the years T needed.',
      steps: [
        {
          label: 'Margin on one strip',
          formula: 'p - c',
          explanation: 'Each strip adds the price to revenue and the marginal cost to cost, so it adds the difference to the funds for the fixed cost.',
        },
        {
          label: 'Margin in one year',
          formula: '(p - c) \\times Q',
          explanation: 'The margin per strip times the strips sold in a year is the annual contribution.',
        },
        {
          label: 'Set the total equal to the fixed cost',
          formula: '(p - c) \\times Q \\times T = F',
          explanation: 'After T years the contributions must add up to the development cost.',
        },
        {
          label: 'Solve for T',
          formula: 'T = \\frac{F}{(p - c) \\times Q}',
          explanation: 'Divide both sides by the annual contribution.',
        },
      ],
      result: 'The recovery period is $T = \\frac{F}{(p-c)\\,Q}$ years; with $F = 500$ crore, $p = 25$, $c = 5$ and $Q = 60$ million strips, $T = \\frac{500}{120} \\approx 4.2$ years.',
    },
    {
      kind: 'example',
      title: 'Recovering an assumed development cost of Rs 500 crore at an assumed price of Rs 25 a strip',
      steps: [
        'Take the development cost as Rs 500 crore, the price as Rs 25 a strip, the marginal cost as Rs 5 a strip, and sales as 60 million strips a year.',
        'Each strip contributes $25 - 5 = 20$ rupees, so a year contributes $20 \\times 60{,}000{,}000 = 1{,}200{,}000{,}000$ rupees, or Rs 120 crore.',
        'The recovery period is $T = \\frac{500}{120} \\approx 4.2$ years.',
        'Hence the innovator recovers the cost in about four years and two months of patent-protected sales.',
      ],
      answer: 'About 4.2 years, roughly four years and two months.',
    },
    {
      kind: 'para',
      text: 'Now imagine the same medicine without a patent. The moment it is invented, any producer may copy it, and each can make a strip for Rs 5. Competition pushes the price towards Rs 5, and at that price each strip contributes nothing towards the Rs 500 crore. Knowing this, the company would never spend the money, and the medicine would not exist. That is the case for the patent: a temporary exclusive right lets the innovator charge more than marginal cost for a time, and so recover a fixed cost it could not otherwise recover.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Development Cost Is Not a Cost per Strip',
      text: 'A common error is to divide the development cost by a small number of strips and conclude that each strip really costs Rs 500 to make. The Rs 500 crore is the cost of creating the medicine, not of making a strip, which costs Rs 5. It is recovered from the margin between price and marginal cost.',
    },
    {
      kind: 'heading',
      text: 'The Monopoly Outcome: One Seller, A Higher Price',
    },
    {
      kind: 'para',
      text: 'While the patent lasts, the innovator is the only seller, and a market with a single seller is called a monopoly. The word carries no insult in economics; it describes a market structure, not the morals of a seller. A single seller faces the whole of the market demand and can choose a price, where a competitive seller takes the price as given.',
    },
    {
      kind: 'para',
      text: 'The monopoly outcome has two features. First, the price is above marginal cost: the seller charges Rs 25 for a strip that costs Rs 5 to make, a margin of Rs 20. Second, the quantity is smaller than competition would produce: the seller sells 60 million strips a year, where competition at Rs 5 would sell 120 million. The two features belong together, because the seller keeps the price high by keeping the quantity low.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Monopoly',
      text: 'A market is said to be a monopoly if a single seller supplies the entire market and no close substitute is available to buyers. Thus, the number of sellers is $n = 1$. A patent creates a legal monopoly for its term.',
    },
    {
      kind: 'para',
      text: 'The figure below compares the two outcomes. The downward-sloping line is the demand for the strip: buyers take 60 million strips a year at Rs 25 and 120 million at Rs 5. The horizontal line at Rs 5 is the marginal cost, and it is also the competitive price, because competition pushes the price of an identical product down to marginal cost. The shaded rectangle is the gain to buyers on the strips they were already buying when the price falls.',
    },
    {
      kind: 'figure',
      caption:
        'The monopoly price against the competitive price for the same strip, using the assumed numbers. The demand line shows the quantity buyers take at each price: 60 million strips a year at Rs 25 and 120 million at Rs 5. The monopoly price line lies above the marginal-cost line, and the monopoly quantity, 60 million, lies left of the competitive quantity, 120 million. The shaded rectangle is the gain to buyers on the strips already being bought; the triangle is the further gain on the extra strips.',
      svg: '<svg viewBox="0 0 720 460" role="img" aria-label="Price-quantity diagram comparing the monopoly price and the competitive price for a strip of tablets, with the consumer gain rectangle shaded"><rect x="0" y="0" width="720" height="460" fill="#ffffff"/><line x1="90" y1="390" x2="660" y2="390" stroke="#1e293b" stroke-width="1.6"/><line x1="90" y1="390" x2="90" y2="50" stroke="#1e293b" stroke-width="1.6"/><text x="360" y="432" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (million strips a year)</text><text x="36" y="220" text-anchor="middle" font-size="12.5" fill="#1e293b" transform="rotate(-90 36 220)">Price (Rs per strip)</text><line x1="90" y1="97.5" x2="630" y2="390" stroke="#334155" stroke-width="2.2"/><text x="215" y="145" font-size="12.5" fill="#334155">Demand</text><line x1="90" y1="357.5" x2="640" y2="357.5" stroke="#2563eb" stroke-width="2.2"/><text x="96" y="350" font-size="12" fill="#1e293b">Competitive price = marginal cost, Rs 5</text><line x1="90" y1="227.5" x2="330" y2="227.5" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="7 5"/><text x="96" y="220" font-size="12" fill="#dc2626">Monopoly price Rs 25</text><rect x="90" y="227.5" width="240" height="130" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><text x="210" y="282" text-anchor="middle" font-size="11.5" fill="#1e293b">Consumer gain on the</text><text x="210" y="298" text-anchor="middle" font-size="11.5" fill="#1e293b">60 million strips already bought</text><text x="210" y="314" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">Rs 120 crore a year</text><polygon points="330,227.5 570,357.5 330,357.5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><text x="450" y="330" text-anchor="middle" font-size="11.5" fill="#1e293b">gain on the extra</text><text x="450" y="344" text-anchor="middle" font-size="11.5" fill="#1e293b">60 million strips</text><line x1="330" y1="227.5" x2="330" y2="390" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="570" y1="357.5" x2="570" y2="390" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="330" cy="227.5" r="4.5" fill="#dc2626"/><circle cx="570" cy="357.5" r="4.5" fill="#2563eb"/><text x="84" y="408" text-anchor="end" font-size="11.5" fill="#1e293b">0</text><text x="330" y="408" text-anchor="middle" font-size="11.5" fill="#1e293b">60</text><text x="570" y="408" text-anchor="middle" font-size="11.5" fill="#1e293b">120</text><text x="82" y="232" text-anchor="end" font-size="11.5" fill="#dc2626">25</text><text x="82" y="362" text-anchor="end" font-size="11.5" fill="#1e293b">5</text></svg>',
    },
    {
      kind: 'para',
      text: 'Two cautions. First, the diagram is a picture of outcomes, not a rule for choosing the monopoly price; that rule belongs to a later chapter. Second, the strips between 60 million and 120 million are not produced while the patent lasts, although buyers value them above the Rs 5 it costs to make them. The surplus lost on trades that do not happen is called a deadweight loss. We shall not measure it here; that arithmetic belongs to the later chapters on monopoly and efficiency. The loss is a cost of the patent to be set against the benefit of the invention.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Style: Comparing the Two Outcomes',
      text: 'An exam-style question often asks for two differences between a monopoly and a competitive outcome. A safe answer has the two features above: the monopoly price is above marginal cost, and the monopoly quantity is below the competitive quantity. Add one line of reasoning for each.',
    },
    {
      kind: 'heading',
      text: 'Patent Expiry and Generic Entry',
    },
    {
      kind: 'para',
      text: 'A patent in India runs for twenty years from the date of filing, and much of that time passes before the medicine reaches the market. The expiry date is fixed and public. When it arrives, any producer that meets the quality requirements may make and sell the molecule. The generic producers that enter are many, they sell an identical medicine, and they compete on price, which pushes the price towards the marginal cost of Rs 5.',
    },
    {
      kind: 'para',
      text: 'The timeline below shows the life of the medicine as four stages, read from top to bottom. The development cost is spent first, and nothing is sold while it is being spent. The patent then makes the innovator the only lawful seller, and the price is high. When the patent expires, generic producers enter, and competition pulls the price down towards the marginal cost. The marginal cost of a strip is Rs 5 at every stage, and the medicine is the same; only the number of sellers changes.',
    },
    {
      kind: 'figure',
      caption:
        'The life of a medicine, read from top to bottom. The patent is granted after the development cost has been spent and makes the innovator the only lawful seller at the assumed Rs 25 a strip. When the patent expires, other producers may enter; generic entry follows, and competition pulls the price down to the Rs 5 marginal cost, at which buyers take 120 million strips a year. The bars show the assumed price at each stage.',
      svg: '<svg viewBox="0 0 720 430" role="img" aria-label="Timeline of the life of a medicine from patent granted to the fall in price after generic entry, with the assumed price at each stage"><rect x="0" y="0" width="720" height="430" fill="#ffffff"/><text x="440" y="34" font-size="12" fill="#059669">Price per strip (assumed)</text><line x1="80" y1="60" x2="80" y2="380" stroke="#d97706" stroke-width="2.5"/><circle cx="80" cy="85" r="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/><text x="110" y="82" font-size="13" font-weight="600" fill="#1e293b">Patent granted</text><text x="110" y="100" font-size="11.5" fill="#1e293b">The innovator becomes the only lawful</text><text x="110" y="116" font-size="11.5" fill="#1e293b">seller for the next twenty years.</text><rect x="440" y="78" width="175" height="14" fill="#dc2626" rx="2"/><text x="623" y="89" font-size="11.5" fill="#dc2626">Rs 25</text><circle cx="80" cy="175" r="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/><text x="110" y="172" font-size="13" font-weight="600" fill="#1e293b">Patent expires</text><text x="110" y="190" font-size="11.5" fill="#1e293b">The exclusive right ends; any producer</text><text x="110" y="206" font-size="11.5" fill="#1e293b">may now lawfully make the molecule.</text><rect x="440" y="168" width="175" height="14" fill="#dc2626" rx="2"/><text x="623" y="179" font-size="11.5" fill="#dc2626">Rs 25</text><circle cx="80" cy="265" r="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/><text x="110" y="262" font-size="13" font-weight="600" fill="#1e293b">Generic entry</text><text x="110" y="280" font-size="11.5" fill="#1e293b">Many producers enter and compete;</text><text x="110" y="296" font-size="11.5" fill="#1e293b">the margin on a strip collapses.</text><rect x="440" y="258" width="175" height="14" fill="#dc2626" rx="2"/><text x="623" y="269" font-size="11.5" fill="#dc2626">Rs 25</text><circle cx="80" cy="355" r="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/><text x="110" y="352" font-size="13" font-weight="600" fill="#1e293b">The price falls</text><text x="110" y="370" font-size="11.5" fill="#1e293b">The price settles at the Rs 5 marginal</text><text x="110" y="386" font-size="11.5" fill="#1e293b">cost; buyers take 120 million strips.</text><rect x="440" y="348" width="35" height="14" fill="#2563eb" rx="2"/><text x="483" y="359" font-size="11.5" fill="#1e293b">Rs 5</text><text x="80" y="412" font-size="11" fill="#64748b">The four stages are schematic; the intervals between them are not drawn to scale.</text></svg>',
    },
    {
      kind: 'para',
      text: 'The table below sets the two outcomes side by side. Read the last three rows together: buyers pay less in total and receive more strips, while the margin per strip collapses from Rs 20 to nothing.',
    },
    {
      kind: 'table',
      caption: 'The same medicine before and after generic entry, using the assumed numbers of this case.',
      head: ['Item', 'During the patent', 'After generic entry'],
      rows: [
        ['Sellers', 'One, the patent holder', 'Many, competing with one another'],
        ['Price per strip', 'Rs 25', 'Rs 5'],
        ['Quantity sold in a year', '60 million strips', '120 million strips'],
        ['Total spending by buyers', 'Rs 150 crore', 'Rs 60 crore'],
        ['Margin per strip over the Rs 5 marginal cost', 'Rs 20', 'Rs 0'],
        ['Annual contribution to the seller', 'Rs 120 crore', 'Rs 0'],
        ['Annual gain to buyers on the 60 million strips already bought', 'Nothing', 'Rs 120 crore'],
      ],
    },
    {
      kind: 'example',
      title: 'The gain to buyers on the strips they were already buying when the price falls from Rs 25 to Rs 5',
      steps: [
        'Take the price before entry as Rs 25 a strip and the price after entry as Rs 5.',
        'The saving on each strip is $25 - 5 = 20$ rupees.',
        'On 60 million strips a year the saving is $20 \\times 60{,}000{,}000 = 1{,}200{,}000{,}000$ rupees, or Rs 120 crore.',
        'Hence buyers gain Rs 120 crore a year, which is the rectangle shaded in the first figure.',
      ],
      answer: 'Rs 120 crore a year, on the 60 million strips already being bought.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Transfer, Not a Net Gain',
      text: 'The rectangle of consumer gain is exactly the lost margin of the innovator on the same strips. Counting it as a social gain would double-count: what one side gains, the other loses. The net gain from entry is smaller, and comes only from the extra strips now produced.',
    },
    {
      kind: 'heading',
      text: 'The Indian Register: Generics, Jan Aushadhi and Price Caps',
    },
    {
      kind: 'para',
      text: 'A generic medicine has the same active ingredient, in the same strength and dosage form, as the original branded medicine, and is sold under the name of the ingredient rather than a brand name. Once a molecule is off patent, generic producers may make and sell it, and India has a large industry doing so. A generic must be bioequivalent to the reference product, delivering the same amount of the active ingredient into the body at a similar rate.',
    },
    {
      kind: 'para',
      text: 'Two policy instruments in India bear on this case. The first is the Jan Aushadhi initiative, run today as the Pradhan Mantri Bhartiya Janaushadhi Pariyojana. It supports a network of dedicated outlets, often called Janaushadhi Kendras, that sell generic medicines at prices well below the branded equivalents. The scheme does not change patent law or fix prices; it makes the low-price option available and visible to buyers who might not know it exists.',
    },
    {
      kind: 'para',
      text: 'The second instrument is the price cap. Under the Drugs (Prices Control) Order, the National Pharmaceutical Pricing Authority fixes a ceiling price for scheduled essential medicines, a maximum price that no seller may lawfully exceed. A patent raises the price by restricting the number of sellers, while a ceiling holds the price down by restricting the price itself. Both answer the same problem: a medicine with a small marginal cost and a large development cost does not price itself at marginal cost.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Patents Are Old',
      text: 'The idea of granting an inventor a limited exclusive right is old: formal patent statutes appeared in Venice in the fifteenth century, and the English Statute of Monopolies of 1624 is often cited as an ancestor of modern patent law. The bargain is the bargain of this case.',
    },
    {
      kind: 'heading',
      text: 'The Choice: Cheap Drugs Now or New Drugs Later?',
    },
    {
      kind: 'para',
      text: 'We can now state the choice that the case forces. During the patent, the price is high, the quantity is low, and buyers who would gladly pay more than the Rs 5 marginal cost are left unserved; that is a real cost. After the patent, the price falls, those buyers are served, and the margin of the innovator disappears. Without the patent the medicine might never have been invented, because the Rs 500 crore could never have been recovered. Society chooses between affordable medicines today and incentives to invent new medicines tomorrow.',
    },
    {
      kind: 'para',
      text: 'Two kinds of statement can be made about this choice, a distinction met earlier in this chapter. A positive statement describes what is and can be checked against the facts: a patent raises the price above marginal cost; generic entry lowers it; a twenty-year term gives the innovator about that long to recover its fixed cost. A normative statement says what ought to be and cannot be settled by facts alone: the patent term is too long, or too short. The positive statements are the same everywhere; the normative answers differ, because people weight the two goals differently.',
    },
    {
      kind: 'para',
      text: 'Economists answer the normative question conditionally. A society that weights the suffering of present patients heavily will prefer shorter exclusivity, wider ceiling prices and stronger generic entry. A society that weights the invention of future medicines heavily will prefer longer exclusivity and higher prices during the patent. What economics can do is make the terms visible: every rupee of margin that a patent allows is a rupee transferred from buyers to the innovator, and every strip not sold during the patent is a benefit forgone.',
    },
    {
      kind: 'heading',
      text: 'What the Case Has Taught',
    },
    {
      kind: 'para',
      text: 'The case began with one strip and two prices, and it ended with a choice every society makes. It fixed four ideas, worth stating plainly before the exercises.',
    },
    {
      kind: 'para',
      text: 'Each idea traces back to the two costs: the large fixed cost explains the patent, the small marginal cost explains the generic price, and the gap between the prices explains the gain to buyers and the loss to the innovator.',
    },
    {
      kind: 'list',
      items: [
        'A large fixed cost and a small marginal cost together make a case for temporary exclusivity, because a price equal to marginal cost cannot recover a fixed cost.',
        'A monopoly price lies above marginal cost, and a monopoly quantity lies below the competitive quantity.',
        'Generic entry moves the price towards marginal cost; the rectangle of consumer gain on existing strips is a transfer from the innovator, not a net gain.',
        'The choice between affordable medicines now and new medicines later is normative at its core, and economics makes its terms visible rather than settling it.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Patent',
          def: 'An exclusive right granted by law to an inventor, who alone may make and sell the invention for a fixed term, in India twenty years from filing.',
        },
        {
          term: 'Monopoly',
          def: 'A market structure in which a single seller supplies the whole market and no close substitute exists.',
        },
        {
          term: 'Fixed cost',
          def: 'A cost that does not change with the quantity of output; here the Rs 500 crore development cost.',
        },
        {
          term: 'Marginal cost',
          def: 'The addition to total cost when one more unit of a good is produced; here Rs 5 for one more strip.',
        },
        {
          term: 'Generic medicine',
          def: 'A medicine with the same active ingredient, strength and dosage form as the branded original, sold under the ingredient name and required to be bioequivalent.',
        },
        {
          term: 'Price ceiling',
          def: 'A legal maximum price that no seller may lawfully exceed, fixed for scheduled essential medicines under the Drugs (Prices Control) Order.',
        },
        {
          term: 'Consumer surplus',
          def: 'The difference between what buyers are willing to pay and what they actually pay; the shaded rectangle is this gain on strips already being bought.',
        },
        {
          term: 'Deadweight loss',
          def: 'The surplus lost because a trade that would have benefited both sides does not take place; the triangle in the first figure previews it.',
        },
        {
          term: 'Positive statement',
          def: 'A statement that describes what is and can be checked against facts, such as the claim that a patent raises price above marginal cost.',
        },
        {
          term: 'Normative statement',
          def: 'A statement that says what ought to be and cannot be settled by facts alone, such as the claim that patents on essential medicines should be shorter.',
        },
      ],
    },
    {
      kind: 'formula',
      name: 'Break-Even Recovery Period',
      latex: 'T = \\frac{F}{(p - c)\\,Q}',
      note: 'Years needed to recover a fixed development cost F from an annual contribution equal to the margin p minus c on Q units sold a year.',
    },
    {
      kind: 'formula',
      name: 'Average Cost with a Fixed Cost',
      latex: 'AC = \\frac{F}{Q} + c',
      note: 'The average cost of a unit is the fixed cost per unit plus the marginal cost, when the marginal cost is constant.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Why can the patent holder charge a price above the marginal cost of a strip while the patent lasts?',
          options: [
            'Because the marginal cost of a strip rises while the patent lasts.',
            'Because the patent lowers the development cost.',
            'Because the patent makes the innovator the only lawful seller, so no rival can undercut it.',
            'Because buyers value a patented strip more than a generic strip.',
          ],
          answer: 2,
          explain: 'The patent forbids other producers to sell the molecule, so the innovator has no competing seller. The marginal cost does not change during the patent, and buyers value the medicine, not the seller.',
        },
        {
          q: 'A company spends an assumed Rs 500 crore on development, sells at Rs 25 a strip with marginal cost Rs 5, and sells 60 million strips a year. Roughly how long does recovery take?',
          options: ['About 2 years', 'About 4.2 years', 'About 8.3 years', 'About 20 years'],
          answer: 1,
          explain: 'The margin is Rs 20 a strip, so a year contributes Rs 120 crore, and Rs 500 crore divided by Rs 120 crore is about 4.2 years. The other figures come from using the price instead of the margin.',
        },
        {
          q: 'After a patent expires and generic producers enter, which outcome is most likely?',
          options: [
            'The price falls towards the marginal cost and the quantity bought rises.',
            'The price rises towards the development cost.',
            'The quantity bought falls because the medicine is older.',
            'The marginal cost rises to meet the price.',
          ],
          answer: 0,
          explain: 'Competition among sellers of an identical medicine pushes the price towards marginal cost, and the lower price leads buyers to buy more strips. The development cost is sunk and the marginal cost does not change.',
        },
        {
          q: 'In the price-quantity figure, the shaded rectangle between the two prices, over the monopoly quantity, is best described as:',
          options: [
            'A net gain to society, because buyers receive it.',
            'The deadweight loss of the patent.',
            'The development cost of the medicine.',
            'A transfer from the innovator to buyers on the strips already being sold.',
          ],
          answer: 3,
          explain: 'On each strip already being sold, the fall in price moves the margin from the innovator to the buyer, so the rectangle is a transfer, not a net gain. The net gain is the smaller triangle, and the development cost is Rs 500 crore, not a rectangle in the diagram.',
        },
        {
          q: 'Consider the statement: patents on essential medicines should be shorter than twenty years. This statement is:',
          options: [
            'Positive, because it can be checked against the patent law.',
            'Normative, because it says what ought to be and cannot be settled by facts alone.',
            'Positive, because it contains the number twenty.',
            'Neither positive nor normative, because it is about medicine.',
          ],
          answer: 1,
          explain: 'The statement says what the law ought to be, which makes it normative; facts can inform the judgement but cannot settle it. A positive statement would describe the term as it is.',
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
              q: 'A medicine has an assumed development cost of Rs 500 crore, a price of Rs 25 a strip, a marginal cost of Rs 5 a strip, and sales of 60 million strips a year. Find the margin per strip, the annual contribution and the recovery period.',
              solution: [
                'Take the price as Rs 25, marginal cost Rs 5 and sales of 60 million strips a year.',
                'Margin on one strip: $25 - 5 = 20$ rupees.',
                'Annual contribution: $20 \\times 60{,}000{,}000 = 1{,}200{,}000{,}000$ rupees, which is Rs 120 crore.',
                'Recovery period: $T = \\frac{500}{120} \\approx 4.2$ years.',
                'Hence the cost is recovered in about 4.2 years, roughly four years and two months.',
              ],
              answer: 'Margin Rs 20 a strip; contribution Rs 120 crore a year; recovery in about 4.2 years.',
              figures: [
                {
                  caption:
                    'Cumulative recovery at Rs 120 crore a year: four full years bring Rs 480 crore, and the fifth year needs two months.',
                  svg: '<svg viewBox="0 0 520 250" role="img" aria-label="Bar chart of cumulative recovery of the development cost, rising by Rs 120 crore a year to Rs 500 crore in the fifth year"><rect x="0" y="0" width="520" height="250" fill="#ffffff"/><line x1="60" y1="200" x2="490" y2="200" stroke="#1e293b" stroke-width="1.4"/><line x1="60" y1="200" x2="60" y2="40" stroke="#1e293b" stroke-width="1.4"/><text x="30" y="120" text-anchor="middle" font-size="11" fill="#1e293b" transform="rotate(-90 30 120)">Cumulative recovery (Rs crore)</text><line x1="60" y1="50" x2="490" y2="50" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="5 4"/><text x="486" y="44" text-anchor="end" font-size="11" fill="#7c3aed">Development cost Rs 500 crore</text><rect x="80" y="164" width="55" height="36" fill="#2563eb"/><rect x="155" y="128" width="55" height="72" fill="#2563eb"/><rect x="230" y="92" width="55" height="108" fill="#2563eb"/><rect x="305" y="56" width="55" height="144" fill="#2563eb"/><rect x="380" y="50" width="55" height="150" fill="#7c3aed"/><text x="107" y="186" text-anchor="middle" font-size="11" fill="#ffffff">120</text><text x="182" y="150" text-anchor="middle" font-size="11" fill="#ffffff">240</text><text x="257" y="114" text-anchor="middle" font-size="11" fill="#ffffff">360</text><text x="332" y="78" text-anchor="middle" font-size="11" fill="#ffffff">480</text><text x="407" y="72" text-anchor="middle" font-size="11" fill="#ffffff">500</text><text x="107" y="218" text-anchor="middle" font-size="11" fill="#1e293b">Year 1</text><text x="182" y="218" text-anchor="middle" font-size="11" fill="#1e293b">Year 2</text><text x="257" y="218" text-anchor="middle" font-size="11" fill="#1e293b">Year 3</text><text x="332" y="218" text-anchor="middle" font-size="11" fill="#1e293b">Year 4</text><text x="407" y="218" text-anchor="middle" font-size="11" fill="#1e293b">Year 5</text></svg>',
                },
              ],
            },
            {
              q: 'The same Rs 500 crore is spread over different volumes. Find the average cost of a strip at 50 million and at 100 million strips a year, with marginal cost Rs 5.',
              solution: [
                'Take the fixed cost as Rs 500 crore, which is Rs 5,000,000,000, and marginal cost as Rs 5.',
                'At 50 million strips: $\\frac{5{,}000{,}000{,}000}{50{,}000{,}000} = 100$ rupees of fixed cost per strip.',
                'Average cost there: $100 + 5 = 105$ rupees a strip.',
                'At 100 million strips: $\\frac{5{,}000{,}000{,}000}{100{,}000{,}000} = 50$ rupees of fixed cost per strip.',
                'Average cost there: $50 + 5 = 55$ rupees a strip.',
                'Hence the average cost falls from Rs 105 to Rs 55 a strip when the volume doubles.',
              ],
              answer: 'Rs 105 a strip at 50 million strips; Rs 55 a strip at 100 million strips.',
            },
            {
              q: 'After generic entry the price of a strip falls from Rs 25 to Rs 5. Buyers were buying 60 million strips a year. Find their annual saving, and say who loses the same amount.',
              solution: [
                'Take the old price as Rs 25 and the new price as Rs 5 a strip.',
                'Saving on one strip: $25 - 5 = 20$ rupees.',
                'Annual saving on 60 million strips: $20 \\times 60{,}000{,}000 = 1{,}200{,}000{,}000$ rupees, which is Rs 120 crore.',
                'Hence buyers save Rs 120 crore a year on these strips, and the innovator loses the same amount, its margin having fallen from Rs 20 to nothing.',
              ],
              answer: 'Rs 120 crore a year, lost by the innovator as margin on the same strips.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Suppose the innovator sells only in a small market, at an assumed Rs 12 a strip and 25 million strips a year, with marginal cost still Rs 5. Show that the Rs 500 crore would not be recovered within a twenty-year patent.',
              solution: [
                'Take the price as Rs 12, marginal cost Rs 5 and sales of 25 million strips a year.',
                'Margin on one strip: $12 - 5 = 7$ rupees.',
                'Annual contribution: $7 \\times 25{,}000{,}000 = 175{,}000{,}000$ rupees, which is Rs 17.5 crore.',
                'Contribution over twenty years: $17.5 \\times 20 = 350$ crore.',
                'Shortfall against the development cost: $500 - 350 = 150$ crore.',
                'Hence only Rs 350 crore of the Rs 500 crore would be recovered within the patent term.',
              ],
              answer: 'Rs 350 crore recovered in twenty years, leaving a shortfall of Rs 150 crore.',
            },
            {
              q: 'A ceiling price of Rs 15 a strip is fixed during the patent, and buyers then buy 90 million strips a year. Find the new annual contribution and recovery period, and say whether the cost is still recovered within twenty years.',
              solution: [
                'Take the ceiling price as Rs 15, marginal cost Rs 5 and sales of 90 million strips a year.',
                'Margin on one strip: $15 - 5 = 10$ rupees.',
                'Annual contribution: $10 \\times 90{,}000{,}000 = 900{,}000{,}000$ rupees, which is Rs 90 crore.',
                'Recovery period: $T = \\frac{500}{90} \\approx 5.6$ years.',
                'Hence the contribution falls to Rs 90 crore a year, the recovery period rises to about 5.6 years, and the cost is still recovered within twenty years.',
              ],
              answer: 'Rs 90 crore a year; about 5.6 years; the cost is still recovered within the patent term.',
            },
            {
              q: 'After generic entry the price is Rs 5 and buyers buy 120 million strips a year, against 60 million at Rs 25 before. Find the change in total spending and in quantity, and explain why spending can fall while quantity rises.',
              solution: [
                'Take the price before entry as Rs 25 with 60 million strips, and the price after entry as Rs 5 with 120 million strips.',
                'Spending before entry: $25 \\times 60{,}000{,}000 = 1{,}500{,}000{,}000$ rupees, which is Rs 150 crore.',
                'Spending after entry: $5 \\times 120{,}000{,}000 = 600{,}000{,}000$ rupees, which is Rs 60 crore.',
                'Change in spending: $60 - 150 = -90$ crore, a fall of Rs 90 crore a year.',
                'Change in quantity: $120 - 60 = 60$ million more strips a year.',
                'Hence buyers spend Rs 90 crore less and receive 60 million more strips, because the price fell by 80 per cent while the quantity rose by 100 per cent.',
              ],
              answer: 'Spending falls by Rs 90 crore a year while the quantity bought rises by 60 million strips.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson7: Lesson = {
  id: 'fecon-society-and-the-three-questions',
  number: '1.7',
  title: 'Society',
  concepts: [
    'the three questions of economics',
    'economic system',
    'traditional economy',
    'command economy',
    'market economy',
    'mixed economy',
    'public goods',
    'redistribution',
  ],
  objectives: [
    'State the three questions a society must answer and explain why no society can avoid them.',
    'Define the traditional, command and market economies and give one concrete example of each.',
    'Compare the strengths and weaknesses of custom, central planning and the price mechanism.',
    'Explain why India is described as a mixed economy and identify its private, public and planning elements.',
    'Preview the three roles of government in a mixed economy.',
  ],
  prerequisites: ['fecon-scarcity-and-choice', 'fecon-the-agent-register', 'fecon-positive-versus-normative'],
  blocks: [
    {
      kind: 'para',
      text: 'Lessons 1.1 to 1.6 followed one decision at a time: a student choosing between revision and sleep, a household choosing what to buy with a fixed income, a firm choosing how much to produce. We met the agents who make these choices and learned to separate positive statements from normative ones. This final lesson zooms out from one chooser to a whole society.',
    },
    {
      kind: 'para',
      text: 'A society is not a single decision-maker. It is millions of households and firms, each with partial knowledge and its own purposes, somehow producing food, clothing, houses and medicines, and somehow deciding who receives them. The question of the chapter becomes: **who answers the three questions, and by what rule?**',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Same Scarcity, Different Rules',
      text: 'Scarcity does not disappear when the political system changes. A traditional village, a command economy and a market economy all face the same hard fact: resources are limited and wants are not. What differs is the institution that decides which wants are satisfied. That is why economists compare systems by how each answers the three questions, never by which has abolished scarcity.',
    },
    {
      kind: 'heading',
      text: 'The Three Questions At The Scale Of A Society',
    },
    {
      kind: 'para',
      text: 'The first question is **what to produce**, and in what quantities. Every society has a limited stock of land, labour, machines and raw materials and must decide which goods to make with them. The classic statement contrasts guns with butter: the same steel and labour hours can become armaments or consumer goods, and wanting more of one means accepting less of the other. This is the opportunity-cost logic of Lesson 1.2 applied to a country.',
    },
    {
      kind: 'para',
      text: 'The second question is **how to produce**. The same output can usually be made in several ways: cloth by hand or by power loom, rice transplanted by hand or sown by machine. The choice of technique decides how much labour, land and capital the society uses, and therefore who is employed and at what wage.',
    },
    {
      kind: 'para',
      text: 'The third question is **for whom to produce**. Once the goods exist, who takes them home? A society that has made a thousand doses of a medicine has still not decided who receives them. This is the distribution question, and it is where economics becomes political. The figure below sets the three questions against the three classic systems.',
    },
    {
      kind: 'figure',
      caption: 'How the three classic systems answer the three questions. Read down a column for the single rule a system applies to every question; read across a row to see how differently the same question can be answered. The columns are pure types — real economies mix them.',
      svg: '<svg viewBox="0 0 820 260" role="img" aria-label="Three-column table showing how the traditional, command and market economies answer what to produce, how to produce and for whom to produce" width="100%" style="height:auto"><rect x="40" y="36" width="730" height="32" fill="#e2e8f0"/><rect x="40" y="68" width="130" height="168" fill="#e2e8f0"/><rect x="40" y="36" width="730" height="200" fill="none" stroke="#2563eb" stroke-width="1.5"/><line x1="170" y1="36" x2="170" y2="236" stroke="#94a3b8" stroke-width="1.2"/><line x1="370" y1="36" x2="370" y2="236" stroke="#94a3b8" stroke-width="1.2"/><line x1="570" y1="36" x2="570" y2="236" stroke="#94a3b8" stroke-width="1.2"/><line x1="40" y1="68" x2="770" y2="68" stroke="#94a3b8" stroke-width="1.2"/><line x1="40" y1="124" x2="770" y2="124" stroke="#94a3b8" stroke-width="1.2"/><line x1="40" y1="180" x2="770" y2="180" stroke="#94a3b8" stroke-width="1.2"/><text x="105" y="57" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Question</text><text x="270" y="57" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Traditional economy</text><text x="470" y="57" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Command economy</text><text x="670" y="57" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Market economy</text><text x="52" y="100" font-size="11" font-weight="600" fill="#1e293b">What to produce</text><text x="52" y="156" font-size="11" font-weight="600" fill="#1e293b">How to produce</text><text x="52" y="212" font-size="11" font-weight="600" fill="#1e293b">For whom to produce</text><text x="270" y="92" text-anchor="middle" font-size="10.5" fill="#1e293b">whatever the ancestors</text><text x="270" y="106" text-anchor="middle" font-size="10.5" fill="#1e293b">produced, in the same way</text><text x="470" y="92" text-anchor="middle" font-size="10.5" fill="#1e293b">whatever the plan</text><text x="470" y="106" text-anchor="middle" font-size="10.5" fill="#1e293b">targets</text><text x="670" y="92" text-anchor="middle" font-size="10.5" fill="#1e293b">whatever buyers demand</text><text x="670" y="106" text-anchor="middle" font-size="10.5" fill="#1e293b">and firms find profitable</text><text x="270" y="148" text-anchor="middle" font-size="10.5" fill="#1e293b">methods handed down</text><text x="270" y="162" text-anchor="middle" font-size="10.5" fill="#1e293b">within the family or village</text><text x="470" y="148" text-anchor="middle" font-size="10.5" fill="#1e293b">methods fixed by the</text><text x="470" y="162" text-anchor="middle" font-size="10.5" fill="#1e293b">central authority</text><text x="670" y="148" text-anchor="middle" font-size="10.5" fill="#1e293b">the least-cost method</text><text x="670" y="162" text-anchor="middle" font-size="10.5" fill="#1e293b">the firm can find</text><text x="270" y="204" text-anchor="middle" font-size="10.5" fill="#1e293b">whoever custom assigns</text><text x="270" y="218" text-anchor="middle" font-size="10.5" fill="#1e293b">the output to</text><text x="470" y="204" text-anchor="middle" font-size="10.5" fill="#1e293b">the plan\'s priorities</text><text x="470" y="218" text-anchor="middle" font-size="10.5" fill="#1e293b">and rationing rules</text><text x="670" y="204" text-anchor="middle" font-size="10.5" fill="#1e293b">those with the income</text><text x="670" y="218" text-anchor="middle" font-size="10.5" fill="#1e293b">to pay the price</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Economic System',
      text: 'An economic system is said to be the arrangement of institutions through which a society answers the three questions of what to produce, how to produce and for whom to produce. Custom, a central authority and the price mechanism are the three classic arrangements, and every real society combines them. Thus, a system is a triple of decision rules, $S = (r_{\\text{what}}, r_{\\text{how}}, r_{\\text{for whom}})$, one rule for each question.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Economic system',
          def: 'The institutions through which a society decides what to produce, how to produce it and for whom to produce it.',
        },
        {
          term: 'What to produce',
          def: 'The first of the three questions: which goods and services the society makes, and in what quantities.',
        },
        {
          term: 'How to produce',
          def: 'The second question: which technique, and which mix of land, labour and capital, is used to make each good.',
        },
        {
          term: 'For whom to produce',
          def: 'The third question: how the goods the society has made are divided among its members.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Traditional Economy',
    },
    {
      kind: 'para',
      text: 'A **traditional economy** is said to be one in which the three questions are answered by custom and inheritance rather than by a central authority or by prices. People do the work their parents did, on land held by their family for generations, using methods passed from parent to child. What to produce is whatever the community has always produced; how to produce it is the way it has always been done; for whom is settled by the obligations of family and village.',
    },
    {
      kind: 'para',
      text: 'Custom is a cheap and robust way of coordinating people. Nobody has to gather information about demand, nobody has to compute a plan, and nobody has to be persuaded: each person does what is expected. A traditional economy can run for centuries with no planners and very little money. Its weakness is that it is slow: because the answers are inherited rather than chosen, the society finds it hard to change them when land becomes scarce or a new technique appears, and the inequalities of one generation are handed to the next with the land.',
    },
    {
      kind: 'para',
      text: 'For example, the arrangements below are all traditional mechanisms: in each, the rule that decides is inherited rather than chosen.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'In the shifting (jhum) cultivation of the north-east Indian hills, the family grows what its ancestors grew, and the land is held by the community rather than bought and sold.',
        'In a herding economy, the number of animals a family may graze is settled by tribal custom, which answers "how much to produce" without any price being quoted.',
        'In a craft town, a son learns his father\'s trade over years of apprenticeship, which answers "how to produce" by inheritance rather than by a technical choice.',
      ],
    },
    {
      kind: 'heading',
      text: 'The Command Economy',
    },
    {
      kind: 'para',
      text: 'A **command economy** is said to be one in which a central authority — in practice, the state — owns or controls the principal means of production and answers the three questions by plan. The authority decides what will be produced and in what quantity, assigns raw materials, machinery and labour to particular enterprises, fixes wages and prices administratively, and decides who receives the output. The former Soviet Union is the standard example; Cuba and North Korea are usually cited today.',
    },
    {
      kind: 'para',
      text: 'The command method has one great strength: it can mobilise resources on a scale and at a speed that decentralised decisions rarely match. A plan can pour steel, cement and engineers into a railway or a steelworks within a few years, and it can pursue goals no individual buyer would pay for — universal literacy, basic health care, heavy industry in a poor country.',
    },
    {
      kind: 'para',
      text: 'The command method has two corresponding weaknesses, and both follow from the same fact: the planner must know what the market would have discovered. The first is an **information problem**: the planner needs to know what millions of people want, what each good costs, and where every tonne of steel is. The second is an **incentive problem**: a manager judged on the quantity of a target meets the target and neglects whatever is not measured. Shortages and queues are the visible symptoms.',
    },
    {
      kind: 'example',
      title: 'A plan for three hundred labour-hours',
      steps: [
        'Suppose a small economy has 300 labour-hours a day, that one unit of food needs 3 labour-hours, and that one unit of cloth needs 1 labour-hour.',
        'Take a plan that fixes food output at 60 units.',
        'Labour required for food is $60 \\times 3 = 180$ hours.',
        'Labour left for cloth is $300 - 180 = 120$ hours.',
        'Cloth output is therefore $120 \\div 1 = 120$ units.',
        'Check the total: $180 + 120 = 300$ hours, so the plan uses every available hour.',
        'Hence the plan of 60 units of food and 120 units of cloth is feasible, and the food costs the 180 units of cloth the same hours could have produced.',
      ],
      answer: 'A feasible plan: 60 units of food and 120 units of cloth, the food costing 180 units of cloth forgone.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Plan Does Not Abolish Scarcity',
      text: 'In a command economy prices do not disappear; they are set by the authority rather than by supply and demand. A price held below the level at which buyers and sellers would trade does not remove scarcity — it converts the scarcity into a queue, a waiting list or a black market. The rationing has moved; it has not vanished.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Traditional economy',
          def: 'A system in which the three questions are answered by custom and inheritance: people produce what their ancestors produced, by inherited methods, and share the output by inherited rules.',
        },
        {
          term: 'Command economy',
          def: 'A system in which a central authority owns or controls the principal means of production and answers the three questions by plan, fixing targets and allocating inputs.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Market Economy',
    },
    {
      kind: 'para',
      text: 'A **market economy** is said to be one in which the means of production are privately owned and the three questions are answered by the independent decisions of households and firms, coordinated through prices. The United States is the usual textbook example. Nobody orders a farmer to plant wheat: the farmer plants wheat because its price covers the cost of growing it and leaves a profit, a miller buys the wheat because flour will sell, and a household buys bread because it wants bread and can pay.',
    },
    {
      kind: 'para',
      text: 'The market\'s answer to "what" is whatever buyers will pay for and firms can supply at a profit; to "how", the least-cost method available, because a firm that wastes resources cannot compete; to "for whom", those with the income to pay. That third answer is a description, not a moral judgement: the market does not decide who deserves bread, only who gets it.',
    },
    {
      kind: 'para',
      text: 'The market\'s informational power is what Adam Smith\'s invisible hand points towards; Lesson 1.6 set out the argument, so here we need only the mechanism. The knowledge required to decide what to produce is not available to any single mind: it is scattered among millions of buyers and sellers, and a price summarises that scattered knowledge in one number.',
    },
    {
      kind: 'para',
      text: 'Prices are also incentives. A higher price simultaneously invites producers to make more, tells consumers to take less, and rewards whoever switches resources towards the good. Three responses follow from a single number, and nobody has to be instructed to produce any of them. Friedrich Hayek\'s 1945 essay "The Use of Knowledge in Society" argues that the price system is a device for using knowledge that no planner possesses.',
    },
    {
      kind: 'derivation',
      title: 'The Constraint Behind Every Answer',
      statement: 'Show that when labour is the only scarce input, and each good needs a fixed number of labour-hours per unit, the society\'s choice set is a straight line whose slope measures the opportunity cost of one good in terms of the other.',
      steps: [
        {
          label: 'Write the labour constraint',
          formula: 'a_f F + a_c C = L',
          explanation: 'Each unit of food uses $a_f$ labour-hours and each unit of cloth uses $a_c$; the society has $L$ hours in total, so full employment requires this equality.',
        },
        {
          label: 'Solve for cloth',
          formula: 'C = \\frac{L}{a_c} - \\frac{a_f}{a_c} F',
          explanation: 'Rearranging gives the maximum cloth for any chosen level of food output — the production-possibility frontier.',
        },
        {
          label: 'Read the slope',
          formula: '\\frac{\\Delta C}{\\Delta F} = -\\frac{a_f}{a_c}',
          explanation: 'One extra unit of food absorbs $a_f$ hours, which would have produced $a_f$ divided by $a_c$ units of cloth; the negative sign records the trade-off.',
        },
        {
          label: 'Check the two extremes',
          formula: 'F = 0 \\Rightarrow C = \\frac{L}{a_c}; \\qquad C = 0 \\Rightarrow F = \\frac{L}{a_f}',
          explanation: 'All labour in cloth gives the cloth intercept; all labour in food gives the food intercept.',
        },
      ],
      result: 'The feasible set is the line $C = \\frac{L}{a_c} - \\frac{a_f}{a_c} F$, and the opportunity cost of one unit of food is $\\frac{a_f}{a_c}$ units of cloth.',
    },
    {
      kind: 'formula',
      name: 'Labour constraint for a linear technology',
      latex: 'a_f F + a_c C = L',
      note: 'Use when labour is the only scarce input and each good needs a fixed number of labour-hours per unit. $F$ and $C$ are the outputs of food and cloth, $a_f$ and $a_c$ the labour-hours per unit, and $L$ the labour available.',
    },
    {
      kind: 'formula',
      name: 'Opportunity cost along the constraint',
      latex: '\\text{opportunity cost of one unit of food} = \\frac{a_f}{a_c}',
      note: 'The units of cloth forgone per extra unit of food. It is the slope of the labour constraint, and it is constant because the technology is linear.',
    },
    {
      kind: 'example',
      title: 'One hour of labour, two uses',
      steps: [
        'Suppose one hour of labour produces either $\\frac{1}{3}$ of a unit of food or 1 metre of cloth.',
        'Take the price of food as 30 rupees a unit and of cloth as 10 rupees a metre (assumed values).',
        'An hour on food earns $\\frac{1}{3} \\times 30 = 10$ rupees; an hour on cloth earns $1 \\times 10 = 10$ rupees.',
        'Now suppose the price of food rises to 36 rupees a unit, the price of cloth unchanged.',
        'An hour on food now earns $\\frac{1}{3} \\times 36 = 12$ rupees, against 10 rupees on cloth.',
        'Hence labour is drawn out of cloth and into food, and food output rises, without any planner having noticed the shortage.',
      ],
      answer: 'At 30 rupees the two uses pay equally, 10 rupees an hour each; at 36 rupees food pays 12 rupees an hour against 10, so labour moves into food.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Number, Three Jobs',
      text: 'A price does three jobs at once. It is a **signal**, telling buyers and sellers that something has become scarcer. It is an **incentive**, rewarding anyone who responds. And it is a **rationing device**, deciding who goes without. The market\'s power comes from doing all three with one number; its weakness is that the third job is done by ability to pay.',
    },
    {
      kind: 'heading',
      text: 'The Mixed Economy',
    },
    {
      kind: 'para',
      text: 'A **mixed economy** is said to be one in which the three questions are answered by a mixture of custom, state authority and markets, in some proportion. In practice the phrase describes every economy that has ever existed: there has never been a society in which all decisions were taken by prices, and none in which all were taken by a planner.',
    },
    {
      kind: 'para',
      text: 'India is a mixed economy; the figure below places it on the spectrum of systems. The private sector owns most farms, shops and factories and decides what to produce by responding to prices. The public sector runs the railways and major enterprises in coal, steel and defence production. Planning has shaped the economy since the Planning Commission was set up in 1950 and the First Five-Year Plan was launched in 1951; since 2015 the planning function has been carried out by NITI Aayog. Regulation runs from the Reserve Bank of India to the securities regulator.',
    },
    {
      kind: 'figure',
      caption: 'The spectrum of economic systems. The further to the right, the more of the three questions are answered by prices and private decisions. India sits inside the mixed zone, where prices, plans and inherited custom all do part of the work; no economy sits at either end.',
      svg: '<svg viewBox="0 0 780 210" role="img" aria-label="Spectrum of economic systems from traditional through command and mixed to market, with India marked inside the mixed zone" width="100%" style="height:auto"><rect x="40" y="70" width="150" height="40" fill="#e2e8f0"/><rect x="190" y="70" width="150" height="40" fill="#e2e8f0"/><rect x="340" y="70" width="250" height="40" fill="#e2e8f0"/><rect x="590" y="70" width="150" height="40" fill="#e2e8f0"/><line x1="190" y1="70" x2="190" y2="110" stroke="#d97706" stroke-width="1.2"/><line x1="340" y1="70" x2="340" y2="110" stroke="#d97706" stroke-width="1.2"/><line x1="590" y1="70" x2="590" y2="110" stroke="#d97706" stroke-width="1.2"/><rect x="40" y="70" width="700" height="40" fill="none" stroke="#2563eb" stroke-width="1.5"/><rect x="340" y="70" width="250" height="40" fill="none" stroke="#7c3aed" stroke-width="1.6"/><text x="115" y="95" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">Traditional</text><text x="265" y="95" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">Command</text><text x="465" y="95" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">Mixed</text><text x="665" y="95" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">Market</text><text x="115" y="130" text-anchor="middle" font-size="10.5" fill="#64748b">custom decides</text><text x="265" y="130" text-anchor="middle" font-size="10.5" fill="#64748b">a plan decides</text><text x="465" y="130" text-anchor="middle" font-size="10.5" fill="#64748b">prices and plans</text><text x="665" y="130" text-anchor="middle" font-size="10.5" fill="#64748b">prices decide</text><circle cx="465" cy="52" r="4" fill="#7c3aed"/><line x1="465" y1="56" x2="465" y2="70" stroke="#7c3aed" stroke-width="1.2"/><text x="465" y="42" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626">India</text><line x1="44" y1="166" x2="736" y2="166" stroke="#d97706" stroke-width="1.6"/><polygon points="34,166 44,161 44,171" fill="#d97706"/><polygon points="746,166 736,161 736,171" fill="#d97706"/><text x="40" y="188" text-anchor="start" font-size="11" fill="#334155">Decisions fixed by custom or by a plan</text><text x="740" y="188" text-anchor="end" font-size="11" fill="#334155">Decisions fixed by prices and private choice</text></svg>',
    },
    {
      kind: 'para',
      text: 'The three mechanisms can be seen inside a single transaction. A farmer sells wheat at a price formed in a market, but the government announces a minimum support price before the season, which changes the price the farmer expects. The same wheat may reach a poor household through the public distribution system at a subsidised price, which is a command-style allocation by entitlement rather than by purchasing power.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Market economy',
          def: 'A system in which the means of production are privately owned and the three questions are answered by households and firms through prices.',
        },
        {
          term: 'Price mechanism',
          def: 'The process by which prices, formed by the decisions of buyers and sellers, coordinate activity by signalling scarcity, rewarding response and rationing the good.',
        },
        {
          term: 'Mixed economy',
          def: 'A system in which custom, state authority and markets all answer part of the three questions, in some proportion. Every real economy is mixed.',
        },
        {
          term: 'Private sector',
          def: 'The part of the economy owned and run by households and firms rather than by the state.',
        },
        {
          term: 'Public sector',
          def: 'The part of the economy owned and run by the government, including public enterprises and government departments.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Weighing The Three Mechanisms',
    },
    {
      kind: 'para',
      text: 'The market\'s strength is that it uses knowledge nobody possesses in full and rewards whoever serves buyers best. Its weakness is that it answers "for whom" with the existing distribution of purchasing power: a market economy can generate great wealth and still leave a person without food, not because the machine has broken down but because it was never designed to feed people who cannot pay.',
    },
    {
      kind: 'para',
      text: 'The command system\'s strength is mobilisation: it can concentrate resources on a single objective and pursue goals no buyer would pay for. Its weaknesses are informational and motivational. The planner cannot gather the scattered knowledge that prices carry, and the manager judged on a quantity target has no reason to improve quality or variety. A command economy can build a steelworks; it has more difficulty producing the right number of shirts in the right sizes.',
    },
    {
      kind: 'table',
      caption: 'Strengths and weaknesses of the three mechanisms. Each weakness mirrors its strength: the market rations by income because it rewards payment, the plan lacks knowledge because it centralises decisions, and custom is slow because it inherits its answers.',
      head: ['Mechanism', 'Its main strength', 'Its main weakness'],
      rows: [
        [
          'Traditional (custom)',
          'Stable and cheap to run; it coordinates people without a planner or prices',
          'Slow to change, and it hands inequality down the generations with the land and the skills',
        ],
        [
          'Command (central authority)',
          'Can mobilise resources quickly and pursue goals a market would not pay for',
          'The planner lacks the knowledge prices carry, and quantity targets weaken incentives to improve quality',
        ],
        [
          'Market (prices)',
          'Uses scattered knowledge through prices and rewards efficient, innovative suppliers',
          'Rations by ability to pay, so income decides who is served and who goes without',
        ],
      ],
    },
    {
      kind: 'heading',
      text: 'The Government In A Mixed Economy',
    },
    {
      kind: 'para',
      text: 'In a mixed economy the government is not an outsider interrupting a private process. It is one of the agents from Lesson 1.3, and it does three distinct jobs: it provides public goods, it regulates, and it redistributes. Chapter 9 sets out the government\'s budget in full, so here we only preview the logic.',
    },
    {
      kind: 'para',
      text: 'A **public good** is said to be one whose use by one person does not reduce the amount available to others, and whose benefits cannot easily be confined to those who pay. National defence is the standard example: a country cannot defend one household and not its neighbour, and cannot bill each citizen separately for it. Street lighting is a close relation. A private supplier cannot charge everyone who benefits, so too little is produced, and the government provides such goods out of taxation.',
    },
    {
      kind: 'para',
      text: 'The government also **regulates**: it sets and enforces rules about pollution, safety, weights and measures, honest accounts and competitive markets. And it **redistributes**: it taxes some households and firms and transfers the revenue to others through subsidies, free schooling, public health care and employment guarantees. Redistribution is the main instrument by which a mixed economy modifies the market\'s answer to "for whom".',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Public good',
          def: 'A good whose use by one person does not reduce the amount available to others, and whose benefits cannot easily be confined to those who pay.',
        },
        {
          term: 'Regulation',
          def: 'The rules a government sets and enforces to shape private behaviour, for example on pollution, safety, disclosure and competition.',
        },
        {
          term: 'Redistribution',
          def: 'The transfer of income through taxes and transfers, subsidies or free services, used to modify the distribution the market alone would produce.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Closing Synthesis',
    },
    {
      kind: 'para',
      text: 'The chapter began with a single person facing scarcity and ends with a society facing it. The logic has not changed: resources are limited, wants are not, so every choice has an opportunity cost, which is the next best alternative forgone. What has changed is the scale of the question and the identity of the chooser: one student chooses between revision and sleep, a society between railways and schools.',
    },
    {
      kind: 'para',
      text: 'The three questions are answered in every society, and no society answers them in the same way. Custom answers them by inheritance, the command system by plan, the market by price, and real economies by a mixture that is a political choice as much as an economic one. That is the chapter in one line: **scarcity forces choice, and society\'s institutions decide who gets to make which choice.**',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Style: Answering Questions On Systems',
      text: 'Exam-style questions on this topic usually come in three parts: define a system, give one example of it, and state one merit and one demerit. Do not answer the example part with a country name alone — say what the government, the custom or the price actually does there. Keep the three questions in the same order throughout an answer, because marks are often attached separately to "what", "how" and "for whom". And never describe a real economy as purely traditional, purely command or purely market.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which statement best defines an economic system?',
          options: [
            'The set of rules a government uses to collect taxes.',
            'The institutions through which a society decides what to produce, how to produce and for whom to produce.',
            'The list of goods a country exports in a year.',
            'The number of firms competing in a market.',
          ],
          answer: 1,
          explain: 'The second option is the definition used throughout the lesson: a system is a set of institutions answering the three questions. Tax rules are one institution, exports are an outcome rather than a decision rule, and the number of firms describes market structure, not a system.',
        },
        {
          q: 'In a command economy, the answer to "for whom to produce" is decided mainly by:',
          options: [
            'the prices that buyers are willing to pay',
            'the customs inherited from earlier generations',
            'the priorities and rationing rules set by the central authority',
            'the profits reported by private firms',
          ],
          answer: 2,
          explain: 'The central authority fixes targets, allocates output and decides who receives it, often through rationing rules. Prices are set administratively, not formed by demand, so the first option describes a market economy. Inherited custom is the traditional mechanism, and private profits are not a decision rule when the state owns the means of production.',
        },
        {
          q: 'The main informational advantage of the market over central planning is that:',
          options: [
            'prices are always lower in a market economy',
            'a price collects and communicates knowledge scattered among millions of buyers and sellers',
            'governments cannot raise taxes in a market economy',
            'markets remove scarcity altogether',
          ],
          answer: 1,
          explain: 'The second option states Hayek\'s point: the knowledge needed to decide what to produce exists only in fragments, and prices summarise those fragments in one number. Prices are not necessarily lower in a market, so the first option claims more than the theory does. Governments can and do tax market economies, so the third is false. Markets allocate scarce resources; they do not abolish scarcity.',
        },
        {
          q: 'Which of the following is the clearest example of a traditional mechanism at work?',
          options: [
            'A state-owned steel plant meeting an annual output target.',
            'A farmer selling wheat at the price offered in the market.',
            'A son taking over his father\'s occupation and using the methods his family has always used.',
            'A regulator fixing the maximum price of a medicine.',
          ],
          answer: 2,
          explain: 'The third option is a decision by inheritance: the occupation and the technique are handed down rather than chosen, which is the traditional mechanism. A state-owned plant meeting a target is the command mechanism, and a farmer responding to a price is the market mechanism. A regulator fixing a price is government intervention in a mixed economy, not custom.',
        },
        {
          q: 'Which of these best explains why India is described as a mixed economy?',
          options: [
            'Because the government owns every enterprise in the country.',
            'Because the private sector, the public sector, planning and regulation all play a part in answering the three questions.',
            'Because prices are fixed by the government for all goods.',
            'Because the country produces both agricultural and industrial goods.',
          ],
          answer: 1,
          explain: 'The second option is the definition applied: several mechanisms do real work at once, which is what "mixed" means. The first option describes a command economy and is false of India, where most farms, shops and factories are privately owned. The third is also false, since most prices in India are formed in markets. Producing both kinds of goods describes the composition of output, not the mechanism that decides it.',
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
              q: 'State the three questions, and answer each one as a market economy would.',
              solution: [
                'Take the three questions in order.',
                'For "what", a market economy produces whatever buyers will pay for and firms find profitable to supply.',
                'For "how", each firm chooses the least-cost method available, because a cheaper method leaves more profit.',
                'For "for whom", output goes to those who have the income to pay the price.',
                'Hence demand decides what, cost decides how, and purchasing power decides for whom.',
              ],
              answer: 'What: what buyers demand; how: least cost; for whom: those able to pay.',
            },
            {
              q: 'A society has 240 labour-hours. A unit of rice needs 4 labour-hours and a unit of cloth needs 2. Find the cloth output if it produces 30 units of rice, and the opportunity cost of those 30 units.',
              solution: [
                'Take the labour needed for 30 units of rice: $30 \\times 4 = 120$ hours.',
                'So $240 - 120 = 120$ hours remain, and $120 \\div 2 = 60$ units of cloth can be made.',
                'Check: $120 + 60 \\times 2 = 240$ hours, so all the labour is used.',
                'Now compare with producing no rice: $240 \\div 2 = 120$ units of cloth.',
                'Hence the opportunity cost of the rice is $120 - 60 = 60$ units of cloth.',
              ],
              answer: '60 units of cloth; the 30 units of rice cost 60 units of cloth forgone.',
            },
            {
              q: 'Classify each arrangement as traditional, command or market, with one reason. (a) A family plants the crop its grandparents planted. (b) A government fixes the price of fertiliser and rations it to registered farmers. (c) A shopkeeper orders more umbrellas when the monsoon forecast is poor and their price rises.',
              solution: [
                'Take each arrangement and ask who is deciding what, how and for whom.',
                'In (a) the crop is the one the family has always grown, so the rule is inherited custom: a traditional mechanism.',
                'In (b) fertiliser is priced and rationed by the government, so the rule is a central authority: a command mechanism.',
                'In (c) the shopkeeper responds to a price rise and an expected shortage, so the rule is the price: a market mechanism.',
                'Hence one country can contain all three mechanisms at once.',
              ],
              answer: '(a) Traditional; (b) command; (c) market.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Explain how a rise in the price of a good can answer all three questions at once.',
              solution: [
                'Take a rise in the price of vegetables after a poor harvest.',
                'As a signal, it tells buyers that vegetables are scarcer and growers that planting more is worth while.',
                'As an incentive, it rewards any grower who switches land into vegetables and any trader who brings them from elsewhere.',
                'As a rationing device, it cuts the quantity each buyer takes and shifts supply towards those most willing and able to pay.',
                'Hence one number answers what to produce (more vegetables), how to produce (whatever method now pays) and for whom (those who still buy).',
              ],
              answer: 'A price rise signals scarcity, rewards extra supply and rations the good, answering what, how and for whom at once.',
            },
            {
              q: 'A planner has 400 labour-hours. Food needs 5 labour-hours per unit and cloth needs 2. Write the constraint, find cloth output if food is 40 units, and find the change in cloth if food rises to 60 units.',
              solution: [
                'Write the labour constraint: $5F + 2C = 400$.',
                'For $F = 40$: $5 \\times 40 = 200$ hours, so $400 - 200 = 200$ remain, and $200 \\div 2 = 100$ units of cloth.',
                'For $F = 60$: $5 \\times 60 = 300$ hours, so $400 - 300 = 100$ remain, and cloth falls to $100 \\div 2 = 50$ units.',
                'Check the ratio: $50 \\div 20 = 2.5$ units of cloth per extra unit of food, which equals $a_f \\div a_c = 5 \\div 2$.',
                'Hence raising food output from 40 to 60 units costs 50 units of cloth.',
              ],
              answer: 'Cloth falls from 100 units to 50 units; the extra 20 units of food cost 50 units of cloth, or 2.5 units per unit of food.',
            },
            {
              q: 'Why will a market under-provide street lighting, and what does this imply for the role of government in a mixed economy?',
              solution: [
                'Street lighting is close to a public good: one person\'s use does not dim it for others, and a supplier cannot easily stop a non-payer from walking under the lamp.',
                'A private supplier finds that each resident prefers to let the neighbours pay and enjoy the light anyway, so voluntary payments will not cover the cost.',
                'The good is non-rival and non-excludable, so the demand that can be charged for understates the true benefit and too little is provided.',
                'Hence the government must provide or finance such goods out of taxation, one of the three roles previewed for Chapter 9.',
              ],
              answer: 'Because street lighting is non-rival and non-excludable, private payment cannot be collected, so government provides it from taxation.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-economic-problem',
  title: 'The Economic Problem',
  summary:
    'Scarcity as the founding condition; choice and its opportunity-cost arithmetic; the economic-agent register — households, firms, government; positive against normative statements told honestly; and the factors-of-production census.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7],
}
