import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 2: Thinking Like an Economist
 *
 * LESSONS WRITTEN: 2.1 The Model Craft, 2.2 The Frontier Geometry, 2.3 Marginal Analysis, 2.4 The Circular Flow
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-model-craft',
  number: '2.1',
  title: 'The Model Craft',
  concepts: [
    'Economic model',
    'Simplification and abstraction',
    'Ceteris paribus',
    'Endogenous and exogenous variables',
    'The model-building cycle',
    'Assumptions versus predictions',
    'Natural experiments',
  ],
  objectives: [
    'Define an economic model and explain, using the map analogy, why a model must be simpler than the reality it describes.',
    'State the ceteris paribus assumption and use it to separate one influence from everything else that changes at the same time.',
    'Classify the variables of a small economic model as endogenous or exogenous, and explain what fixes the classification.',
    'Describe the five stages of the model-building cycle and explain how a model is tested when controlled experiments are impossible.',
    'Distinguish an unrealistic assumption from a wrong prediction, and judge a model by what it predicts rather than by how literal it is.',
  ],
  prerequisites: ['fecon-scarcity-and-choice'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 1 established the facts that economics works with: wants are unlimited, resources are scarce, every choice carries an opportunity cost, and the economy is made of households, firms and a government, described in positive or normative terms. None of that yet tells us how an economist reasons from those facts to a conclusion. She builds a model: a small, simplified version of the economy that keeps the relationship she wants to study and drops everything else.',
    },
    {
      kind: 'heading',
      text: 'What an Economic Model Is',
    },
    {
      kind: 'para',
      text: 'Picture a map of a coastline. The coast itself has thousands of inlets and headlands, rocks, sandbanks and tide lines. The map has a smooth line, a few symbols and a scale. Nobody complains that the map is not the coast. The map is useful because it is not the coast: it leaves out what the navigator does not need, so that what she needs stands out.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'An economic model',
      text: 'An **economic model** is said to be a simplified description of an economy, or of a part of one, that keeps the relationship under study and sets aside everything else. Thus, a model is a mapping from assumptions to conclusions, $A \\Rightarrow C$, where $A$ is the list of simplifying assumptions and $C$ the conclusions that follow from them.',
    },
    {
      kind: 'para',
      text: 'The definition has three parts. *Simplified* means the model is smaller than reality: fewer goods, fewer people, fewer moving parts. *Description* means it is a statement about the world, not the world itself. *Keeps the relationship under study* means the omission is deliberate: the model keeps what the question needs and drops the rest, such as the colour of the teacups.',
    },
    {
      kind: 'figure',
      caption: 'A coastline and the map that replaces it. The dark jagged line is the territory: every inlet and headland. The green line is the model: four segments that keep the three headlands a ship must round. The map is useful because it leaves the inlets out.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 380" width="100%" role="img" aria-label="A diagram comparing a jagged coastline with a simplified map line. The dark jagged line is the actual coastline, with every inlet and headland. The green line is a simplified map of four straight segments that keeps three headlands. Labels name the coastline as the territory and the green line as the model, and a note states what the map keeps and what it drops."> <text x="360" y="26" font-size="14" font-weight="700" text-anchor="middle" fill="#166534">A map is a model of a coast</text> <path d="M 30 210 L 50 195 L 70 225 L 90 200 L 110 235 L 130 205 L 150 230 L 170 198 L 190 222 L 210 195 L 230 232 L 250 205 L 270 238 L 290 208 L 310 235 L 330 200 L 350 228 L 370 202 L 390 232 L 410 198 L 430 226 L 450 206 L 470 236 L 490 203 L 510 228 L 530 200 L 550 234 L 570 208 L 590 238 L 610 205 L 630 230 L 650 202 L 670 232 L 690 210 L 690 330 L 30 330 Z" fill="#fef3c7" stroke="none"/> <path d="M 30 210 L 50 195 L 70 225 L 90 200 L 110 235 L 130 205 L 150 230 L 170 198 L 190 222 L 210 195 L 230 232 L 250 205 L 270 238 L 290 208 L 310 235 L 330 200 L 350 228 L 370 202 L 390 232 L 410 198 L 430 226 L 450 206 L 470 236 L 490 203 L 510 228 L 530 200 L 550 234 L 570 208 L 590 238 L 610 205 L 630 230 L 650 202 L 670 232 L 690 210" fill="none" stroke="#1c1917" stroke-width="1.8" stroke-linejoin="round"/> <polyline points="30,210 230,215 430,205 690,215" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/> <circle cx="230" cy="215" r="4.5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/> <circle cx="430" cy="205" r="4.5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/> <text x="60" y="150" font-size="12.5" font-weight="700" fill="#1c1917">the actual coastline — the territory</text> <text x="60" y="172" font-size="12.5" font-weight="700" fill="#166534">the simplified map line — the model</text> <text x="660" y="150" font-size="11.5" fill="#0f766e">sea</text> <text x="660" y="320" font-size="11.5" fill="#0f766e">land</text> <text x="360" y="356" font-size="12" text-anchor="middle" fill="#0f766e">Kept: the three headlands a ship must round. Dropped: every inlet, rock and tide mark.</text> </svg>',
    },
    {
      kind: 'para',
      text: 'The map does not reproduce the coast — no map could, at any useful scale. It answers the navigator\'s question: where are the headlands, and in what order? A map that showed every rock would fail at that question, because the rocks would hide the headlands. The omission is the map\'s working principle. For example, a model of the tea market keeps:',
    },
    {
      kind: 'list',
      items: [
        '(i) the price of tea, because it is the influence the question asks about;',
        '(ii) the quantity bought, because it is the response being explained;',
        '(iii) the income of buyers, because it shifts the response.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'Everything else is dropped or folded into a single term. The model is not the tea market; it is a claim about which parts of it matter for the question asked — and that claim can be wrong, which is why the model must be tested.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A map is useful because it is not the coast',
      text: 'A model that reproduced every detail of an economy would be as hard to understand as the economy itself, and would tell us nothing. Simplification makes a model legible, and legibility is what makes it useful.',
    },
    {
      kind: 'heading',
      text: 'Assumptions as Deliberate Simplifications',
    },
    {
      kind: 'para',
      text: 'Every model rests on assumptions. An **assumption** is a statement accepted for the purposes of the argument, not because it is exactly true. Economists state their assumptions openly because a model\'s conclusions are only as good as the assumptions that produce them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ceteris paribus',
      text: '**Ceteris paribus** is said to hold when every influence other than the one being studied is kept constant, so that the effect of that one influence can be seen on its own. Thus, with ceteris paribus, a demand relation $Q_d = f(P)$ records the effect of price alone, with every other influence frozen.',
    },
    {
      kind: 'para',
      text: 'The phrase is Latin for \'other things equal\', and it is the most used assumption in economics. The world rarely changes one thing at a time. If the price of tea rises in the same month that incomes rise, the quantity bought moves for two reasons at once, and a raw comparison cannot separate them.',
    },
    {
      kind: 'example',
      title: 'The price of tea rises from Rs 10 to Rs 12 a cup. In the same month the buyer\'s income rises from Rs 20,000 to Rs 25,000, and her purchases fall from 40 cups to 36. What can the raw comparison show?',
      steps: [
        'Take the two observations: 40 cups at Rs 10 with an income of Rs 20,000, and 36 cups at Rs 12 with an income of Rs 25,000.',
        'Now, two things changed at once — the price and the income — so the fall of 4 cups mixes two effects.',
        'So, a ceteris paribus model asks what the fall would have been at unchanged income; suppose the price effect alone is a fall of 10 cups.',
        'Then the income effect must be a rise of 6 cups, because $40 - 10 + 6 = 36$.',
        'Hence the raw comparison cannot isolate the price effect; ceteris paribus separates the two.',
      ],
      answer: 'The fall of 4 cups is the net of a price effect of −10 cups and an income effect of +6 cups.',
    },
    {
      kind: 'para',
      text: 'The **two-good world** is a second workhorse assumption. Instead of millions of goods, the model keeps two — wheat and cloth, or guns and butter. The simplification is drastic, and it is what makes the trade-off visible: a unit given up of one good appears at once as a unit gained of the other. The next lesson\'s production possibility frontier rests on it.',
    },
    {
      kind: 'para',
      text: 'The **representative agent** is a third. Instead of millions of households with different tastes and incomes, the model keeps one that stands for all of them. The assumption is useful when the question is about the average response; it is dangerous when the question is about differences — who gains and who loses? — because the differences have been assumed away.',
    },
    {
      kind: 'para',
      text: 'An assumption is a choice about what to ignore, and the choice has a cost: each assumption buys clarity in one direction by paying with blindness in another. A good model is one whose blindness falls on questions it is not being asked.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'When simplification becomes dishonesty',
      text: 'Simplification is a strength while the model says what it has dropped. It becomes a dishonesty when the dropped feature is the very thing the model claims to explain; when the assumption is hidden, so that a conclusion looks like a fact rather than a consequence of a premise; and when the user forgets that the thing is a model.',
    },
    {
      kind: 'heading',
      text: 'Endogenous and Exogenous Variables',
    },
    {
      kind: 'para',
      text: 'A model is a machine with inputs and outputs. The variables it explains — the ones it solves for — are endogenous. The variables it takes as given, from outside itself, are exogenous. The distinction is not about the nature of the variable; it is about where the model draws its boundary.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Endogenous and exogenous variables',
      text: 'A variable is said to be **endogenous** in a model when its value is determined inside the model, by the model\'s own equations. A variable is said to be **exogenous** when its value is taken as given from outside the model and is not explained by it. Thus, in $Q_d = a - bP + cY$, quantity is endogenous and income is exogenous.',
    },
    {
      kind: 'equation',
      latex: 'Q_d = a - bP + cY',
      note: 'where $Q_d$ is the quantity demanded, $P$ the price, $Y$ the income of buyers, and $a$, $b$ and $c$ are positive constants; $b$ measures the response of quantity to price and $c$ the response to income.',
    },
    {
      kind: 'para',
      text: 'Read the equation as a sentence: at a given price and income, buyers take a certain quantity. Raise the price by one rupee and quantity falls by $b$; raise income by one unit and quantity rises by $c$. The constant $a$ is the quantity demanded if both were zero — a benchmark, not a realistic case.',
    },
    {
      kind: 'para',
      text: 'Now classify the variables. The quantity $Q_d$ is endogenous: the equation determines it. The price $P$ is exogenous in this equation, because the equation takes it as given. But add a supply equation and price becomes endogenous: in the market model, price and quantity are determined together. Income is exogenous in both versions: the tea market does not determine the income of its buyers.',
    },
    {
      kind: 'table',
      caption: 'Classifying the variables of the tea model.',
      head: ['Variable', 'Classification', 'Why'],
      rows: [
        ['Quantity demanded, $Q_d$', 'Endogenous', 'The demand equation determines it.'],
        ['Price, $P$', 'Exogenous in the demand equation; endogenous in the market model', 'Alone, price is an input; once supply is added, price is solved for with quantity.'],
        ['Income, $Y$', 'Exogenous', 'Determined by the wider economy, outside the model.'],
        ['Taste for tea', 'Exogenous, and held constant', 'Part of ceteris paribus.'],
      ],
    },
    {
      kind: 'para',
      text: 'The same variable can therefore be endogenous in one model and exogenous in another. Income is exogenous in the tea model and endogenous in a model of the whole economy. The classification follows the model\'s boundary, not the variable\'s name.',
    },
    {
      kind: 'example',
      title: 'A city bus company\'s ridership is modelled as $R = 40 - 2F + 2Y$, where $R$ is rides per month in thousands, $F$ the fare in rupees and $Y$ average monthly income in thousands of rupees. Classify the variables.',
      steps: [
        'Take the left-hand side: $R$ is determined by the equation, so it is endogenous.',
        'Now, $F$ and $Y$ are taken as given, so both are exogenous.',
        'So, a fare of Rs 10 and an income of Rs 20 thousand give $R = 40 - 20 + 40 = 60$ thousand rides.',
        'Hence $R$ is endogenous and $F$ and $Y$ are exogenous.',
      ],
      answer: '$R$ endogenous; $F$ and $Y$ exogenous; 60 thousand rides a month at $F = 10$ and $Y = 20$.',
    },
    {
      kind: 'para',
      text: 'The classification matters in practice. If the company asks what happens to ridership when it raises the fare, the model answers with the fare as an input; if it asks what fare to charge, the fare must be moved inside the model.',
    },
    {
      kind: 'heading',
      text: 'The Model-Building Cycle',
    },
    {
      kind: 'para',
      text: 'Models are not delivered whole. They are built, used, found wanting and rebuilt, in a cycle that repeats. The cycle has five stages, and the figure below shows them in order.',
    },
    {
      kind: 'list',
      items: [
        'Observe: collect the facts — prices, quantities, incomes, outputs — and notice a pattern that needs explaining.',
        'Abstract: decide which features the model will keep and which it will drop.',
        'Predict: work out what the model implies, given its assumptions, for the case at hand.',
        'Test: compare the prediction with evidence, from a new observation, a dataset or a natural experiment.',
        'Revise: change an assumption, add a variable or narrow the claim, then test again.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'figure',
      caption: 'The model-building cycle. Each box is a stage; the short arrows show the order, and the long return arrow shows that a revised model is tested again. The test feeds the revision, and the revision sends the modeler back to the facts.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 400" width="100%" role="img" aria-label="A flow diagram of the model-building cycle with five boxes labelled observe, abstract, predict, test and revise, joined by arrows in order, and a long return arrow from revise back to observe."> <defs><marker id="arw21" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#d97706"/></marker></defs> <text x="360" y="28" font-size="14" font-weight="700" text-anchor="middle" fill="#166534">The model-building cycle</text> <rect x="20" y="96" width="112" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/> <text x="76" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#166534">Observe</text> <text x="76" y="142" font-size="10.8" text-anchor="middle" fill="#0f766e">collect the facts</text> <text x="76" y="156" font-size="10.8" text-anchor="middle" fill="#0f766e">and the data</text> <rect x="162" y="96" width="112" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/> <text x="218" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#166534">Abstract</text> <text x="218" y="142" font-size="10.8" text-anchor="middle" fill="#0f766e">simplify: keep one</text> <text x="218" y="156" font-size="10.8" text-anchor="middle" fill="#0f766e">relationship</text> <rect x="304" y="96" width="112" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/> <text x="360" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#166534">Predict</text> <text x="360" y="142" font-size="10.8" text-anchor="middle" fill="#0f766e">derive what follows</text> <text x="360" y="156" font-size="10.8" text-anchor="middle" fill="#0f766e">from the assumptions</text> <rect x="446" y="96" width="112" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/> <text x="502" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#166534">Test</text> <text x="502" y="142" font-size="10.8" text-anchor="middle" fill="#0f766e">compare the prediction</text> <text x="502" y="156" font-size="10.8" text-anchor="middle" fill="#0f766e">with the evidence</text> <rect x="588" y="96" width="112" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/> <text x="644" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#166534">Revise</text> <text x="644" y="142" font-size="10.8" text-anchor="middle" fill="#0f766e">change an assumption</text> <text x="644" y="156" font-size="10.8" text-anchor="middle" fill="#0f766e">and test again</text> <line x1="132" y1="130" x2="156" y2="130" stroke="#d97706" stroke-width="2" marker-end="url(#arw21)"/> <line x1="274" y1="130" x2="298" y2="130" stroke="#d97706" stroke-width="2" marker-end="url(#arw21)"/> <line x1="416" y1="130" x2="440" y2="130" stroke="#d97706" stroke-width="2" marker-end="url(#arw21)"/> <line x1="558" y1="130" x2="582" y2="130" stroke="#d97706" stroke-width="2" marker-end="url(#arw21)"/> <path d="M 644 164 L 644 250 L 76 250 L 76 172" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arw21)"/> <text x="360" y="274" font-size="11.8" text-anchor="middle" fill="#0f766e">the cycle begins again with a revised model</text> <text x="360" y="330" font-size="12" text-anchor="middle" fill="#0f766e">Each turn of the cycle narrows the gap between the model and the evidence.</text> </svg>',
    },
    {
      kind: 'para',
      text: 'The hardest stage for economics is the test. A chemist can run the same reaction twice, changing one input. An economist usually cannot: she cannot double the money supply to see what happens, or assign a tax rise to half the country and not the other half.',
    },
    {
      kind: 'para',
      text: 'Two substitutes exist. The first is the **natural experiment**: a change that occurs for reasons unconnected with the outcome being studied, and that divides the world into a treated group and an untreated one. A harvest failure in one district, a road built in one region and not its neighbour, a border that splits a labour market — each supplies a comparison the economist did not have to construct. The second is **data**: records of prices, output, employment and trade.',
    },
    {
      kind: 'para',
      text: 'A test never proves a model; it can only fail to reject it. A model whose prediction matches the evidence in one case has survived one test, and the next case may be the one that breaks it. This is why economists say a model is consistent with the evidence rather than confirmed by it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'A statistician\'s warning, and an old word',
      text: 'In 1976 the statistician George E. P. Box wrote, in an essay on science and statistics, that all models are wrong but some are useful: judge a model by whether it does a job, not by whether it is literally true. The word comes from the Latin modulus, a small measure.',
    },
    {
      kind: 'heading',
      text: 'Explanation and Prediction',
    },
    {
      kind: 'para',
      text: 'A model does two jobs. It **explains**: it tells us why something happened — why the price of tea rose, why output fell. And it **predicts**: it tells us what will happen if something changes — what happens to ridership if the fare rises by two rupees.',
    },
    {
      kind: 'para',
      text: 'Explanation looks backwards, at something that has already happened; prediction looks forwards, or sideways at a case not yet observed. A model with enough free parameters can be fitted to almost any past event and still say nothing about the next one; a statistical regularity may forecast well while explaining nothing. Good economics wants both.',
    },
    {
      kind: 'para',
      text: 'In a 1953 essay on the methodology of positive economics, Milton Friedman argued that a model should be judged by the accuracy of its predictions, not by the literal realism of its assumptions. Economists still contest the argument, but it captures something important: the question \'are the assumptions realistic?\' is not the question \'are the predictions right?\'',
    },
    {
      kind: 'derivation',
      title: 'The Effect of a Rise in Income',
      statement: 'Use the demand model $Q_d = 100 - 5P + 2Y$, with income $Y$ measured in thousands of rupees, to find the effect on quantity demanded of a rise in income from 20 to 30 thousand rupees when the price is held at Rs 10.',
      steps: [
        {
          label: 'Write the model',
          formula: 'Q_d = 100 - 5P + 2Y',
          explanation: 'Price and income are inputs; quantity is explained.',
        },
        {
          label: 'Hold the price constant',
          formula: 'P = 10',
          explanation: 'Ceteris paribus: only income changes, so price is frozen.',
        },
        {
          label: 'Substitute before the change',
          formula: 'Q_d = 100 - 5(10) + 2(20) = 90',
          explanation: 'At an income of 20 thousand, buyers take 90 cups a month.',
        },
        {
          label: 'Substitute after the change',
          formula: 'Q_d = 100 - 5(10) + 2(30) = 110',
          explanation: 'At 30 thousand, they take 110 cups a month.',
        },
        {
          label: 'Subtract',
          formula: '\\Delta Q_d = 110 - 90 = 20',
          explanation: 'The change is the difference of the two values.',
        },
      ],
      result: '$\\Delta Q_d = c\\,\\Delta Y = 2 \\times 10 = 20$: quantity demanded rises by 20 cups a month.',
    },
    {
      kind: 'derivation',
      title: 'Scoring a Prediction',
      statement: 'A model predicts that a household will buy 42 cups of tea in a month. The household in fact buys 45. Find the prediction error and express it as a percentage of the prediction.',
      steps: [
        {
          label: 'Write the error',
          formula: 'e = y - \\hat{y}',
          explanation: 'The error is observed minus predicted.',
        },
        {
          label: 'Substitute',
          formula: 'e = 45 - 42 = 3',
          explanation: 'The household bought 3 cups more than predicted.',
        },
        {
          label: 'Express as a percentage',
          formula: '\\frac{e}{\\hat{y}} \\times 100 = \\frac{3}{42} \\times 100 \\approx 7.1\\%',
          explanation: 'Divide by the prediction and multiply by 100.',
        },
      ],
      result: 'The prediction error is $+3$ cups, or about $7.1\\%$ of the predicted quantity.',
    },
    {
      kind: 'formula',
      name: 'The price effect, ceteris paribus',
      latex: '\\Delta Q_d = -b\\,\\Delta P',
      note: 'The change in quantity demanded when price alone changes, income held constant.',
    },
    {
      kind: 'formula',
      name: 'The income effect, ceteris paribus',
      latex: '\\Delta Q_d = c\\,\\Delta Y',
      note: 'The change in quantity demanded when income alone changes, price held constant.',
    },
    {
      kind: 'formula',
      name: 'Prediction error',
      latex: 'e = y - \\hat{y}',
      note: 'The observed value minus the predicted value; a positive error means the model under-predicted.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Unrealistic is not the same as wrong',
      text: 'An assumption can be unrealistic and still lead to useful predictions, and realistic and still lead to useless ones. The test of a model is not whether its assumptions could be photographed, but whether its predictions survive comparison with evidence.',
    },
    {
      kind: 'heading',
      text: 'A Model Is Not the Truth',
    },
    {
      kind: 'para',
      text: 'The caution that ends this lesson is the one most often forgotten. A model is not the truth about the economy. It is a conditional statement: if these assumptions hold, then these conclusions follow. When the assumptions fail, the conclusions may fail with them.',
    },
    {
      kind: 'para',
      text: 'A second caution is sharper. A model that fits the past may not predict the future. A model with enough parameters can track almost any historical record, including records produced by chance; its fit is then a description of the past, not a claim about the future. Statisticians call this overfitting.',
    },
    {
      kind: 'para',
      text: 'Carry away five sentences. An economic model is a deliberately simplified description of reality that isolates the relationship being studied. Assumptions make the model work, and ceteris paribus is the most important of them. Variables are endogenous when the model determines them and exogenous when it takes them as given. Models are built in a cycle — observe, abstract, predict, test, revise — and tested with natural experiments and data. A model is judged by its predictions, but it is not the truth.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: definitions and judgments',
      text: 'Exam-style questions on this material ask for definitions and short judgments: \'What is an economic model?\', \'Why are assumptions necessary in economic models?\', \'Distinguish between endogenous and exogenous variables, with an example.\' Answer a definition question in one sentence and then give an example; answer a judgment question by naming your criterion — usefulness, prediction or fit.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Economic model', def: 'A simplified description of an economy, or of a part of one, that keeps the relationship under study and sets aside the rest.' },
        { term: 'Assumption', def: 'A statement accepted for the purposes of an argument, not because it is exactly true.' },
        { term: 'Ceteris paribus', def: 'The assumption that every influence other than the one being studied is held constant, so that its effect can be seen alone.' },
        { term: 'Endogenous variable', def: 'A variable whose value is determined inside the model by its own equations.' },
        { term: 'Exogenous variable', def: 'A variable whose value is taken as given from outside the model and is not explained by it.' },
        { term: 'Two-good model', def: 'A model that keeps only two goods, so that the trade-off between them is directly visible.' },
        { term: 'Representative agent', def: 'A single decision-maker that stands for all the households or firms in a model.' },
        { term: 'Model-building cycle', def: 'The repeated sequence observe, abstract, predict, test, revise, by which a model improves.' },
        { term: 'Natural experiment', def: 'A change that occurs for reasons unconnected with the outcome studied, dividing the world into a treated and an untreated group.' },
        { term: 'Prediction', def: 'The use of a model to say what will happen if something changes, or what would happen in a case not observed.' },
        { term: 'Prediction error', def: 'Observed value minus predicted value; positive when the model under-predicted.' },
        { term: 'Overfitting', def: 'Fitting a model so closely to past data that it describes the past rather than predicting the future.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which statement best defines an economic model?',
          options: [
            'A complete description of every detail of an economy.',
            'A simplified description of reality that keeps the relationship under study and sets aside the rest.',
            'A collection of facts about prices and output.',
            'A statement of what ought to be, rather than what is.',
          ],
          answer: 1,
          explain: 'A model is deliberately simplified, and its value lies in what it keeps. Option A describes the territory, option C is data, option D a normative claim.',
        },
        {
          q: 'The price of tea rises, and in the same month the income of buyers rises. Why can a raw comparison of quantities not show the effect of the price rise?',
          options: [
            'Because the quantity bought cannot be measured.',
            'Because two influences changed at once, so the comparison mixes them.',
            'Because the price of tea cannot rise.',
            'Because income is endogenous in the tea model.',
          ],
          answer: 1,
          explain: 'Ceteris paribus holds income still so the price effect can be seen alone. The others are false: quantity can be measured, prices do rise, and income is exogenous here.',
        },
        {
          q: 'In the model $Q_d = 100 - 5P + 2Y$, which variable is exogenous?',
          options: [
            'Quantity demanded, $Q_d$.',
            'The constant $a$.',
            'Income, $Y$.',
            'The coefficient $b$.',
          ],
          answer: 2,
          explain: 'Income is taken as given from outside the model, so it is exogenous. Quantity is endogenous, and $a$ and $b$ are constants rather than variables.',
        },
        {
          q: 'A model predicts 90 cups of tea and the observation is 96 cups. What is the prediction error?',
          options: [
            '−6; the model over-predicted.',
            '+6; the model under-predicted.',
            '+6; the model over-predicted.',
            '−6; the model under-predicted.',
          ],
          answer: 1,
          explain: 'The error is observed minus predicted, $96 - 90 = +6$. A positive error means the observation exceeded the prediction, so the model under-predicted.',
        },
        {
          q: 'Which statement best captures the lesson of the saying that all models are wrong but some are useful?',
          options: [
            'A model is worthless unless its assumptions are literally true.',
            'A model should be judged by its predictions, not by whether its assumptions are realistic.',
            'Every model is useless.',
            'A model is useful only if it fits past data exactly.',
          ],
          answer: 1,
          explain: 'The saying separates realistic assumptions from useful predictions. Options A and D make literal truth or exact fit the test; option C draws the opposite conclusion.',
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
              q: 'A cinema models ticket sales as $T = 120 - 8P + 3Y$, where $T$ is weekly tickets in hundreds, $P$ the price in rupees and $Y$ average income in thousands. (a) Classify the variables. (b) Find $T$ when $P = 10$ and $Y = 20$.',
              solution: [
                'Take the left-hand side: $T$ is determined by the equation, so it is endogenous.',
                'Now, $P$ and $Y$ are taken as given, so both are exogenous.',
                'So, substitute: $T = 120 - 8(10) + 3(20) = 100$.',
                'Hence $T$ is endogenous, $P$ and $Y$ are exogenous, and sales are 10,000 tickets a week.',
              ],
              answer: '$T$ endogenous; $P$ and $Y$ exogenous; 10,000 tickets a week.',
            },
            {
              q: 'Coffee rises from Rs 120 to Rs 150 a kg, and in the same month the wages of drinkers rise; the quantity bought falls from 50 kg to 46 kg. Why can the fall of 4 kg not be credited to the price alone?',
              solution: [
                'Take the two observations: 50 kg at Rs 120 before, and 46 kg at Rs 150 after.',
                'Now, two things changed at once — the price and the wages — so the fall mixes a price effect and an income effect.',
                'Hence the raw comparison shows only the net of two effects; ceteris paribus is needed to separate them.',
              ],
              answer: 'The fall of 4 kg is the net of a price effect and a wage effect.',
            },
            {
              q: 'State whether each statement is true or false, with one reason. (a) A model with unrealistic assumptions is useless. (b) An exogenous variable is determined outside the model. (c) A model that fits past data exactly must predict well.',
              solution: [
                'Take (a): false — a model is judged by its predictions, and unrealistic assumptions can still yield useful ones.',
                'Now, (b): true — exogenous means taken as given from outside the model.',
                'So, (c): false — a model with many parameters can memorise the past and still fail out of sample.',
              ],
              answer: '(a) False; (b) true; (c) false.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Using $Q_d = 100 - 5P + 2Y$, find the change in quantity demanded when (a) the price rises from Rs 10 to Rs 12 at an income of 20 thousand rupees, and (b) income rises from 20 to 30 thousand at a price of Rs 10.',
              solution: [
                'Take (a): the change in price is $12 - 10 = 2$, so $\\Delta Q_d = -5 \\times 2 = -10$.',
                'Check: $100 - 5(12) + 2(20) = 80$, against 90 before.',
                'Now, (b): the change in income is $30 - 20 = 10$, so $\\Delta Q_d = 2 \\times 10 = 20$.',
                'Hence the price rise cuts quantity by 10 cups and the income rise raises it by 20 cups.',
              ],
              answer: '(a) −10 cups; (b) +20 cups.',
            },
            {
              q: 'A model predicts that a firm will sell 55 units; it sells 50. Find the prediction error and the percentage error relative to the prediction.',
              solution: [
                'Take the error as observed minus predicted: $e = 50 - 55 = -5$.',
                'Now, divide by the prediction: $-5 \\div 55 = -0.0909$.',
                'So, multiply by 100: $-0.0909 \\times 100 \\approx -9.1\\%$.',
                'Hence the error is −5 units, or about −9.1%: the model over-predicted.',
              ],
              answer: '−5 units, about −9.1%: the model over-predicted.',
            },
            {
              q: 'A model contains price $P$, quantity $Q$ and income $Y$. In model A, $Q = 100 - 5P + 2Y$ and $P$ is given. In model B a supply equation is added and $P$ is solved for with $Q$. Classify $P$ in each.',
              solution: [
                'Take model A: $P$ appears only on the right-hand side and is taken as given, so it is exogenous.',
                'Now, model B adds an equation in which $P$ is determined together with $Q$, so $P$ becomes endogenous.',
                'Hence $P$ is exogenous in model A and endogenous in model B.',
              ],
              answer: 'Exogenous in model A; endogenous in model B.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-frontier-geometry',
  number: '2.2',
  title: 'The Frontier Geometry',
  concepts: [
    'Production possibility frontier',
    'Attainable, efficient and unattainable combinations',
    'Full employment and productive efficiency',
    'Opportunity cost as the slope of the frontier',
    'Increasing opportunity cost',
    'Economic growth as an outward shift',
    'Movement along the frontier versus a shift of it',
  ],
  objectives: [
    'Define the production possibility frontier and state the five assumptions on which it rests.',
    'Classify a point as on, inside or outside the frontier, and say what each position means for efficiency and employment.',
    'Compute the opportunity cost of a move between two points on the frontier from a table of combinations.',
    'Explain why the frontier bows outward, using the transfer-of-resources argument.',
    'Distinguish a movement along the frontier from a shift of the frontier, and say what causes each.',
  ],
  prerequisites: ['fecon-the-model-craft', 'fecon-opportunity-cost-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 1 gave the arithmetic of choice: resources are scarce, every choice has an opportunity cost, and the cost of a thing is the next best alternative given up. Lesson 2.1 gave the craft: an economic model is a deliberate simplification that keeps one relationship and drops the rest. This lesson builds the first model every economist draws. It keeps two goods, fixes the resources and the technology, and draws a single curve that shows every choice the economy can make.',
    },
    {
      kind: 'heading',
      text: 'The Production Possibility Frontier',
    },
    {
      kind: 'para',
      text: 'Suppose an economy can produce only wheat and cloth. Its land, labour and capital can be put into wheat, into cloth, or into some mix of the two. If it puts every resource into wheat, it grows a great deal of wheat and no cloth. If it puts every resource into cloth, it weaves a great deal of cloth and no wheat. Between those extremes lies a whole family of mixes, and the boundary of that family is the model\'s single most important curve.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The production possibility frontier',
      text: 'The **production possibility frontier** of an economy is said to be the set of all maximum combinations of two goods that can be produced with its resources and technology, fully and efficiently employed. Thus, the frontier is the boundary of the attainable set: every point on it is both attainable and efficient, and every point beyond it is unattainable at present.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the frontier for an economy whose maximum outputs are 60 million tonnes of wheat and 40 million metres of cloth. The curve is bowed outward, and it touches each axis at the maximum output of one good. Every point on the curve is a mix the economy can just produce; every point inside it is a mix it can produce with resources to spare; every point outside it is a mix it cannot produce at all.',
    },
    {
      kind: 'figure',
      caption: 'A production possibility frontier for wheat and cloth. Point A, at 36 million tonnes of wheat and 24 million metres of cloth, lies on the frontier: it is attainable and efficient. Point B, at 24 million tonnes and 16 million metres, is attainable but wasteful, because more wheat could be had with the same cloth. Point C, at 44 million tonnes and 30 million metres, lies beyond the frontier and cannot be reached at present.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" width="100%" role="img" aria-label="A production possibility frontier for wheat and cloth. The curve bows outward from 60 million tonnes of wheat on the vertical axis to 40 million metres of cloth on the horizontal axis. Point A lies on the frontier, point B inside it and point C outside it."> <text x="360" y="28" font-size="14" font-weight="700" text-anchor="middle" fill="#166534">A production possibility frontier</text> <path d="M 90 400 L 90 60 L 118 63.5 L 146 68.5 L 174 74.9 L 202 82.7 L 230 91.9 L 258 102.5 L 286 114.5 L 314 128 L 342 142.9 L 370 159.2 L 398 176.9 L 426 196 L 454 216.5 L 482 238.5 L 510 261.9 L 538 286.7 L 566 312.9 L 594 340.5 L 622 369.5 L 650 400 Z" fill="#fef3c7" fill-opacity="0.6" stroke="none"/> <line x1="202" y1="60" x2="202" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="314" y1="60" x2="314" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="426" y1="60" x2="426" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="538" y1="60" x2="538" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="116.7" x2="650" y2="116.7" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="173.3" x2="650" y2="173.3" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="230" x2="650" y2="230" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="286.7" x2="650" y2="286.7" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="343.3" x2="650" y2="343.3" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="400" x2="650" y2="400" stroke="#1c1917" stroke-width="1.6"/> <line x1="90" y1="400" x2="90" y2="60" stroke="#1c1917" stroke-width="1.6"/> <polyline points="90,60 118,63.5 146,68.5 174,74.9 202,82.7 230,91.9 258,102.5 286,114.5 314,128 342,142.9 370,159.2 398,176.9 426,196 454,216.5 482,238.5 510,261.9 538,286.7 566,312.9 594,340.5 622,369.5 650,400" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/> <text x="104" y="50" font-size="12.5" font-weight="700" fill="#166534">PPF</text> <text x="130" y="386" font-size="11.5" fill="#0f766e">attainable region</text> <circle cx="426" cy="196" r="5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/> <text x="426" y="180" font-size="13" font-weight="700" text-anchor="middle" fill="#166534">A</text> <text x="440" y="190" font-size="11.5" fill="#166534">on the frontier: efficient</text> <circle cx="314" cy="264" r="5" fill="#d97706" stroke="#d97706" stroke-width="1.2"/> <text x="302" y="258" font-size="13" font-weight="700" text-anchor="end" fill="#ea580c">B</text> <text x="328" y="256" font-size="11.5" fill="#ea580c">inside: attainable</text> <text x="328" y="272" font-size="11.5" fill="#ea580c">but wasteful</text> <circle cx="510" cy="150.7" r="5" fill="#dc2626" stroke="#dc2626" stroke-width="1.2"/> <text x="498" y="146" font-size="13" font-weight="700" text-anchor="end" fill="#dc2626">C</text> <text x="510" y="130" font-size="11.5" text-anchor="middle" fill="#dc2626">outside: unattainable at present</text> <text x="90" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">0</text> <text x="202" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">8</text> <text x="314" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">16</text> <text x="426" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">24</text> <text x="538" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">32</text> <text x="650" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">40</text> <text x="80" y="404" font-size="11.5" text-anchor="end" fill="#1c1917">0</text> <text x="80" y="347.3" font-size="11.5" text-anchor="end" fill="#1c1917">10</text> <text x="80" y="290.7" font-size="11.5" text-anchor="end" fill="#1c1917">20</text> <text x="80" y="234" font-size="11.5" text-anchor="end" fill="#1c1917">30</text> <text x="80" y="177.3" font-size="11.5" text-anchor="end" fill="#1c1917">40</text> <text x="80" y="120.7" font-size="11.5" text-anchor="end" fill="#1c1917">50</text> <text x="80" y="64" font-size="11.5" text-anchor="end" fill="#1c1917">60</text> <text x="360" y="448" font-size="12.5" font-weight="700" text-anchor="middle" fill="#166534">Cloth (million metres)</text> <text x="30" y="230" font-size="12.5" font-weight="700" text-anchor="middle" fill="#166534" transform="rotate(-90 30 230)">Wheat (million tonnes)</text> </svg>',
    },
    {
      kind: 'para',
      text: 'Three points are marked. Point A, with 36 million tonnes of wheat and 24 million metres of cloth, sits on the curve: the economy can produce it only by using every resource and wasting none, so it is attainable and efficient. Point B, with 24 million tonnes and 16 million metres, sits inside the curve. It is attainable but wasteful: at 16 million metres of cloth the frontier allows 48 million tonnes of wheat, so the economy could have 24 million tonnes more wheat with no less cloth. Point C, with 44 million tonnes and 30 million metres, lies outside the curve and cannot be produced at all.',
    },
    {
      kind: 'heading',
      text: 'The Assumptions Behind the Curve',
    },
    {
      kind: 'para',
      text: 'The curve is a model, and like every model it rests on assumptions. Five of them do the work, and each corresponds to something the diagram quietly holds still.',
    },
    {
      kind: 'list',
      items: [
        '(i) Resources are fixed: the quantity and quality of land, labour and capital do not change during the period.',
        '(ii) Technology is fixed: the methods of production are the best available and do not improve.',
        '(iii) Only two goods are produced: everything the economy makes is either wheat or cloth.',
        '(iv) Resources are fully employed: there is no idle land, labour or capital.',
        '(v) Resources are used efficiently: no reallocation could raise the output of one good without lowering the other.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'The first two assumptions fix the position of the curve. If resources grow or technology improves, the whole curve moves, and that case is taken up later in this lesson. The third assumption fixes the number of axes: with two goods, every choice is a point in a plane. The last two fix what the curve means: they are the reason a point on it is called efficient and a point inside it is not.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Fixed means fixed for the period of the model',
      text: 'The assumptions of fixed resources and fixed technology are not claims that an economy never changes. They are claims about the period the model covers — a year, say. Growth is a change in the curve, not a movement along it, and the two must never be confused.',
    },
    {
      kind: 'heading',
      text: 'Reading Points Off the Diagram',
    },
    {
      kind: 'para',
      text: 'The diagram divides into three regions, and each has a distinct economic meaning. On the frontier, the economy is producing as much of one good as it can, given the other. Inside the frontier, it is producing less than it could. Outside the frontier, it is producing more than it can.',
    },
    {
      kind: 'table',
      caption: 'Four points on and around the frontier of the figure above.',
      head: ['Point', 'Wheat (million tonnes)', 'Cloth (million metres)', 'Position', 'Meaning'],
      rows: [
        ['A', '36', '24', 'On the frontier', 'Attainable and efficient'],
        ['B', '24', '16', 'Inside', 'Attainable but inefficient'],
        ['C', '44', '30', 'Outside', 'Unattainable at present'],
        ['D', '0', '40', 'On the frontier', 'All resources in cloth'],
      ],
    },
    {
      kind: 'para',
      text: 'A point inside the frontier has two possible causes. The first is unemployment: some land lies fallow, some workers cannot find work, some machines stand idle. The second is misallocation: resources are employed but in the wrong place, as when a skilled weaver is set to plough. Both waste resources, and both can be cured without giving up any output of either good.',
    },
    {
      kind: 'example',
      title: 'The frontier passes through (60, 0), (36, 24) and (0, 40), where wheat is measured in million tonnes and cloth in million metres. Classify the points P (36, 24), Q (24, 16) and R (40, 36) as on, inside or outside the frontier.',
      steps: [
        'Take P: it is one of the points the schedule lists, so it lies on the frontier.',
        'Now, Q: at 16 million metres of cloth the frontier allows 48 million tonnes of wheat, and 24 is less than 48, so Q lies inside.',
        'So, R: at 36 million metres of cloth the frontier allows only 10.5 million tonnes of wheat, and 40 is more than 10.5, so R lies outside.',
        'Hence P is attainable and efficient, Q is attainable but wasteful, and R is unattainable at present.',
      ],
      answer: 'P on the frontier; Q inside; R outside.',
    },
    {
      kind: 'para',
      text: 'The example shows why the frontier is a boundary and not a target. An economy does not have to sit on it. It may sit inside, and usually does in a recession; the model then says that output could be raised without any cost in the other good, which is what a recovery does.',
    },
    {
      kind: 'heading',
      text: 'The Slope Is an Opportunity Cost',
    },
    {
      kind: 'para',
      text: 'Move along the frontier and something striking happens: the gain in one good is paid for by a loss of the other. There is no free lunch on the curve, because every resource is already employed. The rate at which one good must be given up for the other is the opportunity cost of the good gained, and it is measured by the slope of the frontier between the two points.',
    },
    {
      kind: 'equation',
      latex: '\\text{OC of cloth} = \\frac{\\text{wheat given up}}{\\text{cloth gained}}',
      note: 'Moving from one point on the frontier to another, the opportunity cost of a unit of cloth is the tonnes of wheat that must be given up to gain it.',
    },
    {
      kind: 'derivation',
      title: 'The Cost of Cloth Between Two Points',
      statement: 'The frontier passes through (60, 0) and (48, 16), where wheat is measured in million tonnes and cloth in million metres. Find the opportunity cost of the 16 million metres of cloth gained in moving from the first point to the second, and the cost of one metre.',
      steps: [
        {
          label: 'Label the two points',
          formula: 'P_1 = (60, 0), \\qquad P_2 = (48, 16)',
          explanation: 'Wheat comes first and cloth second in each pair.',
        },
        {
          label: 'Find the gain in cloth',
          formula: '\\Delta C = 16 - 0 = 16',
          explanation: 'The move raises cloth output by 16 million metres.',
        },
        {
          label: 'Find the loss of wheat',
          formula: '\\Delta W = 48 - 60 = -12',
          explanation: 'The move lowers wheat output by 12 million tonnes, so the loss is 12.',
        },
        {
          label: 'Divide the loss by the gain',
          formula: '\\text{OC of cloth} = \\frac{12}{16} = 0.75',
          explanation: 'Each metre of cloth costs three-quarters of a tonne of wheat.',
        },
      ],
      result: 'The 16 million metres of cloth cost 12 million tonnes of wheat, or $0.75$ tonne of wheat per metre.',
    },
    {
      kind: 'table',
      caption: 'Five equal steps of 8 million metres of cloth along the frontier, and the wheat each step costs.',
      head: ['Step', 'From (wheat, cloth)', 'To (wheat, cloth)', 'Cloth gained', 'Wheat given up', 'Cost of 1 metre of cloth'],
      rows: [
        ['1', '(60, 0)', '(56, 8)', '8', '4', '0.5 tonne'],
        ['2', '(56, 8)', '(48, 16)', '8', '8', '1.0 tonne'],
        ['3', '(48, 16)', '(36, 24)', '8', '12', '1.5 tonnes'],
        ['4', '(36, 24)', '(20, 32)', '8', '16', '2.0 tonnes'],
        ['5', '(20, 32)', '(0, 40)', '8', '20', '2.5 tonnes'],
      ],
    },
    {
      kind: 'para',
      text: 'The table is worth reading twice. Every step buys the same 8 million metres of cloth, but the wheat given up rises from 4 to 20 million tonnes, so the opportunity cost of a metre of cloth rises from half a tonne to two and a half tonnes. The slope of the frontier is negative, and the absolute value of that slope is the opportunity cost.',
    },
    {
      kind: 'heading',
      text: 'Why the Frontier Bows Outward',
    },
    {
      kind: 'para',
      text: 'If every unit of cloth cost the same amount of wheat, the frontier would be a straight line sloping downwards. It is not: it bows outward, away from the origin. The bow is the diagram\'s way of saying that opportunity cost rises as output rises, and the reason lies in the resources themselves.',
    },
    {
      kind: 'para',
      text: 'Resources are not equally suited to both goods. A plot of land may be excellent for wheat and poor for cotton; a worker may be a fine weaver and a clumsy farmer. When the economy first moves resources into cloth, it moves the ones that were least suited to wheat — the land too stony for a good harvest, the workers who hate the fields. Those resources produce a great deal of cloth at little cost in wheat.',
    },
    {
      kind: 'para',
      text: 'As cloth output rises further, the economy must move resources that are better and better suited to wheat. The fertile plains and the skilled farmers are drawn in, and each extra metre of cloth now costs more wheat than the last. The transfer-of-resources logic therefore predicts a rising opportunity cost, and a rising cost is exactly what a frontier bowing outward shows.',
    },
    {
      kind: 'derivation',
      title: 'Why the Cost Rises Along the Frontier',
      statement: 'Using the schedule (60, 0), (56, 8), (48, 16), (36, 24), (20, 32), (0, 40), show that the opportunity cost of cloth rises at each step.',
      steps: [
        {
          label: 'Take the first step',
          formula: '\\frac{60 - 56}{8} = 0.5',
          explanation: 'Four tonnes of wheat buy eight metres of cloth, so a metre costs half a tonne.',
        },
        {
          label: 'Take the second step',
          formula: '\\frac{56 - 48}{8} = 1',
          explanation: 'Eight tonnes now buy the same eight metres.',
        },
        {
          label: 'Take the third and fourth steps',
          formula: '\\frac{48 - 36}{8} = 1.5, \\qquad \\frac{36 - 20}{8} = 2',
          explanation: 'The cost per metre rises to 1.5 tonnes and then to 2 tonnes.',
        },
        {
          label: 'Take the last step',
          formula: '\\frac{20 - 0}{8} = 2.5',
          explanation: 'The final eight metres cost 2.5 tonnes of wheat each.',
        },
      ],
      result: 'The opportunity cost of a metre of cloth rises from $0.5$ to $2.5$ tonnes of wheat as cloth output rises, which is why the frontier bows outward.',
    },
    {
      kind: 'para',
      text: 'The shape of the curve is thus a statement about the economy\'s resources, not a decorative flourish. A frontier that is almost straight says that resources are equally good at both goods; a frontier that bows sharply says that they are highly specialised.',
    },
    {
      kind: 'heading',
      text: 'Growth: Shifting the Frontier',
    },
    {
      kind: 'para',
      text: 'The frontier was drawn with fixed resources and fixed technology. Relax either assumption and the curve moves. More land, more labour, more capital or better technology allow the economy to produce more of both goods, and the whole frontier shifts outward. Growth in this model is not a move to a different point on the curve but a new curve.',
    },
    {
      kind: 'figure',
      caption: 'Growth shifts the frontier outward. The inner curve is the original frontier, with intercepts of 60 million tonnes of wheat and 40 million metres of cloth. The outer curve is the frontier after an assumed 25 per cent rise in resources: 75 million tonnes at one intercept and 50 million metres at the other. The arrow marks the move from the old point (36, 24) to the new point (45, 30), which yields more of both goods from the same technology.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" width="100%" role="img" aria-label="Two production possibility frontiers. The inner curve is the original frontier, with intercepts of 60 million tonnes of wheat and 40 million metres of cloth. The outer curve is the frontier after an assumed 25 per cent rise in resources, with intercepts of 75 million tonnes and 50 million metres. An arrow marks the outward shift."> <defs><marker id="arw22" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#d97706"/></marker></defs> <text x="360" y="28" font-size="14" font-weight="700" text-anchor="middle" fill="#166534">Growth shifts the frontier outward</text> <line x1="202" y1="60" x2="202" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="314" y1="60" x2="314" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="426" y1="60" x2="426" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="538" y1="60" x2="538" y2="400" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="128" x2="650" y2="128" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="196" x2="650" y2="196" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="264" x2="650" y2="264" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="332" x2="650" y2="332" stroke="#5eead4" stroke-width="1.2"/> <line x1="90" y1="400" x2="650" y2="400" stroke="#1c1917" stroke-width="1.6"/> <line x1="90" y1="400" x2="90" y2="60" stroke="#1c1917" stroke-width="1.6"/> <polyline points="90,128 134.8,134.8 179.6,146.1 224.4,162.3 269.2,182.4 314,207.3 358.8,236.8 403.6,270.8 448.4,309.3 493.2,352.4 538,400" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linejoin="round"/> <polyline points="90,60 146,68.5 202,82.7 258,102.5 314,128 370,159.2 426,196 482,238.6 538,286.7 594,340.5 650,400" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/> <text x="98" y="54" font-size="12" font-weight="700" fill="#166534">New frontier</text> <text x="98" y="114" font-size="12" font-weight="700" fill="#0f766e">Old frontier</text> <circle cx="358.8" cy="236.8" r="4.5" fill="#d97706" stroke="#d97706" stroke-width="1.2"/> <circle cx="426" cy="196" r="4.5" fill="#d97706" stroke="#d97706" stroke-width="1.2"/> <line x1="358.8" y1="236.8" x2="420" y2="200" stroke="#d97706" stroke-width="2.2" marker-end="url(#arw22)"/> <text x="390" y="232" font-size="11.5" font-weight="700" text-anchor="middle" fill="#d97706">growth</text> <text x="350" y="256" font-size="11" text-anchor="end" fill="#1c1917">(36, 24)</text> <text x="430" y="186" font-size="11" fill="#1c1917">(45, 30)</text> <text x="90" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">0</text> <text x="202" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">10</text> <text x="314" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">20</text> <text x="426" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">30</text> <text x="538" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">40</text> <text x="650" y="420" font-size="11.5" text-anchor="middle" fill="#1c1917">50</text> <text x="80" y="404" font-size="11.5" text-anchor="end" fill="#1c1917">0</text> <text x="80" y="336" font-size="11.5" text-anchor="end" fill="#1c1917">15</text> <text x="80" y="268" font-size="11.5" text-anchor="end" fill="#1c1917">30</text> <text x="80" y="200" font-size="11.5" text-anchor="end" fill="#1c1917">45</text> <text x="80" y="132" font-size="11.5" text-anchor="end" fill="#1c1917">60</text> <text x="80" y="64" font-size="11.5" text-anchor="end" fill="#1c1917">75</text> <text x="360" y="448" font-size="12.5" font-weight="700" text-anchor="middle" fill="#166534">Cloth (million metres)</text> <text x="30" y="230" font-size="12.5" font-weight="700" text-anchor="middle" fill="#166534" transform="rotate(-90 30 230)">Wheat (million tonnes)</text> </svg>',
    },
    {
      kind: 'para',
      text: 'The arrow in the figure is the crucial detail. It does not slide along the old curve; it leaves the old curve and lands on the new one. At the old point the economy made 36 million tonnes of wheat and 24 million metres of cloth. After growth it can make 45 million tonnes and 30 million metres — more of both goods, with the same technology.',
    },
    {
      kind: 'example',
      title: 'An economy\'s resources grow by 25 per cent. Its old frontier has intercepts of 60 million tonnes of wheat and 40 million metres of cloth. Find the new intercepts and the new point corresponding to (36, 24).',
      steps: [
        'Take the old intercepts: 60 million tonnes of wheat at zero cloth, and 40 million metres of cloth at zero wheat.',
        'Now, scale each by 1.25: $60 \\times 1.25 = 75$ and $40 \\times 1.25 = 50$.',
        'So, the old point (36, 24) scales to $(36 \\times 1.25, 24 \\times 1.25) = (45, 30)$.',
        'Hence the new frontier runs from (75, 0) to (0, 50), and the point corresponding to (36, 24) is (45, 30): more of both goods.',
      ],
      answer: 'New intercepts 75 million tonnes and 50 million metres; the point (36, 24) becomes (45, 30).',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A change in taste moves the economy along the frontier',
      text: 'If consumers come to prefer cloth, the economy moves along its existing frontier towards the cloth axis. The frontier itself does not move, because resources and technology are unchanged. Only a change in resources or in technology shifts the curve.',
    },
    {
      kind: 'para',
      text: 'The list of what shifts the frontier is short. More land, more labour, more capital, better education and better technology all shift it outward. A change in preferences, in the price of cloth, or in the distribution of income moves the economy along the curve or leaves it where it is. The distinction matters: one change makes more possible, the other only chooses differently among what is already possible.',
    },
    {
      kind: 'heading',
      text: 'A Menu, Not a Forecast',
    },
    {
      kind: 'para',
      text: 'The frontier shows what the economy can produce. It does not show what the economy will produce. The choice of a point on the curve is a separate decision, made by households, firms and the government, and it depends on tastes, prices, incomes and institutions that the diagram does not contain. The frontier is a menu, not a forecast.',
    },
    {
      kind: 'para',
      text: 'This is why the model is useful even though it says nothing about choice. It separates the possible from the impossible, and the efficient from the wasteful, before any question of preference arises. An economy that chooses a point inside the frontier is wasting resources, whatever its tastes.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The frontier answers a question of fact, not of value',
      text: 'Whether a combination is attainable is a positive question, answerable with the model. Whether it is desirable is a normative question, which the model cannot settle. Keeping the two apart is the whole point of the diagram.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the four standard questions',
      text: 'Exam-style questions on the frontier ask four things: define it and state its assumptions; distinguish a point on, inside and outside the curve; calculate an opportunity cost from a table; and distinguish a movement along the frontier from a shift of it. State the units of every calculated answer.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Production possibility frontier', def: 'The set of all maximum combinations of two goods an economy can produce with its resources and technology, fully and efficiently employed.' },
        { term: 'Attainable combination', def: 'A combination of the two goods that lies on or inside the frontier, and so can be produced.' },
        { term: 'Efficient production', def: 'A situation in which no reallocation of resources could raise the output of one good without lowering the other.' },
        { term: 'Full employment', def: 'The state in which all available land, labour and capital are in use.' },
        { term: 'Unattainable combination', def: 'A combination beyond the frontier that cannot be produced with present resources and technology.' },
        { term: 'Opportunity cost along the frontier', def: 'The amount of the other good given up to gain one unit of a good when moving along the frontier.' },
        { term: 'Increasing opportunity cost', def: 'The property that each extra unit of a good costs more of the other good than the last.' },
        { term: 'Transfer of resources', def: 'Moving land, labour or capital from the production of one good to the production of the other.' },
        { term: 'Movement along the frontier', def: 'A change from one efficient combination to another, made by transferring resources between the goods.' },
        { term: 'Shift of the frontier', def: 'An outward or inward movement of the whole curve, caused by a change in resources or technology.' },
        { term: 'Economic growth in the frontier model', def: 'An outward shift of the frontier, allowing more of both goods.' },
        { term: 'Misallocation', def: 'The use of resources in the wrong occupation, so that output is lower than it could be.' },
        { term: 'Productive efficiency', def: 'Production on the frontier, with no idle resources and none used in the wrong place.' },
      ],
    },
    {
      kind: 'formula',
      name: 'Opportunity cost along a frontier',
      latex: '\\text{OC of } X = \\frac{\\text{units of } Y \\text{ given up}}{\\text{units of } X \\text{ gained}}',
      note: 'Moving from one point on the frontier to another, the gain in one good is paid for by a loss of the other.',
    },
    {
      kind: 'formula',
      name: 'The slope of the frontier',
      latex: '\\text{slope} = \\frac{\\Delta W}{\\Delta C}',
      note: 'The slope is negative; its absolute value is the opportunity cost of the good on the horizontal axis.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A point inside the production possibility frontier is best described as:',
          options: [
            'Unattainable with present resources.',
            'Attainable but inefficient, because more of one good could be had without less of the other.',
            'Attainable and efficient.',
            'Attainable only if technology improves.',
          ],
          answer: 1,
          explain: 'A point inside the curve can be produced, but resources are idle or misallocated, so output could rise at no cost in the other good. Option A describes a point outside, C a point on it, D a shift.',
        },
        {
          q: 'The slope of the production possibility frontier measures:',
          options: [
            'The total output of the economy.',
            'The opportunity cost of the good on the horizontal axis, in units of the good on the vertical axis.',
            'The rate of growth of the economy.',
            'The level of employment.',
          ],
          answer: 1,
          explain: 'Moving along the frontier, the slope is the loss of the vertical-axis good divided by the gain of the horizontal-axis good, which is the opportunity cost.',
        },
        {
          q: 'Why does the production possibility frontier bow outward?',
          options: [
            'Because resources are equally suited to both goods.',
            'Because opportunity cost falls as output rises.',
            'Because resources are not equally suited to both goods, so each extra unit costs more of the other.',
            'Because technology improves as output rises.',
          ],
          answer: 2,
          explain: 'The first resources moved into a good are those least suited to the other, so they cost little; later resources are better suited to the other good and cost more. Option A would give a straight line; option B reverses the effect.',
        },
        {
          q: 'Which of the following shifts the frontier outward?',
          options: [
            'A change in consumer taste towards cloth.',
            'A fall in the price of cloth.',
            'An improvement in loom technology.',
            'A fall in the unemployment rate.',
          ],
          answer: 2,
          explain: 'Better technology allows more of both goods from the same resources, so the curve moves. Taste and price move the economy along the curve, and lower unemployment moves it towards the frontier.',
        },
        {
          q: 'An economy moves from a point on its frontier to another point on the same frontier. What has happened?',
          options: [
            'The frontier has shifted outward.',
            'Resources have been transferred between the two goods, and the opportunity cost of the move is the loss of the other good.',
            'The economy has grown.',
            'Resources have become unemployed.',
          ],
          answer: 1,
          explain: 'A movement between two points on the same curve is a reallocation, not growth. Growth shifts the curve; unemployment moves the economy inside it.',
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
              q: 'A frontier passes through (48, 16) and (36, 24), wheat in million tonnes and cloth in million metres. Find the opportunity cost of the move and the cost of one metre of cloth.',
              solution: [
                'Take the gain in cloth: $24 - 16 = 8$ million metres.',
                'Now, the loss of wheat: $48 - 36 = 12$ million tonnes.',
                'Hence the move costs 12 million tonnes of wheat for 8 million metres of cloth, or 1.5 tonnes per metre.',
              ],
              answer: '12 million tonnes of wheat for 8 million metres of cloth, or 1.5 tonnes per metre.',
            },
            {
              q: 'Using the schedule (60, 0), (56, 8), (48, 16), (36, 24), (20, 32), (0, 40), classify (20, 32), (24, 16) and (40, 36) as on, inside or outside the frontier.',
              solution: [
                'Take (20, 32): it is one of the scheduled points, so it lies on the frontier.',
                'Now, (24, 16): at 16 million metres of cloth the frontier allows 48 million tonnes, and 24 is less, so it lies inside.',
                'So, (40, 36): at 36 million metres the frontier allows only 10.5 million tonnes, and 40 is more, so it lies outside.',
              ],
              answer: '(20, 32) on; (24, 16) inside; (40, 36) outside.',
            },
            {
              q: 'State whether each change moves the economy along the frontier or shifts it: (a) a rise in the working-age population; (b) a change in fashion towards cloth; (c) an improvement in loom technology; (d) a fall in the unemployment rate.',
              solution: [
                'Take (a): more labour is more resources, so the frontier shifts outward.',
                'Now, (b) moves the economy along the frontier, while (c), better technology, shifts it outward.',
                'Hence (a) and (c) shift the frontier; (b) moves along it; (d), a fall in unemployment, moves the economy from inside towards the frontier.',
              ],
              answer: '(a) Shift; (b) movement along; (c) shift; (d) movement towards the frontier.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Using the schedule (60, 0), (56, 8), (48, 16), (36, 24), (20, 32), (0, 40), compute the opportunity cost of 8 million metres of cloth at each of the five steps.',
              solution: [
                'Take the five losses of wheat: 4, 8, 12, 16 and 20 million tonnes.',
                'Now, divide each by the 8 million metres gained: $0.5$, $1$, $1.5$, $2$ and $2.5$ tonnes per metre.',
                'Hence the cost rises at every step, from half a tonne to two and a half tonnes, which is why the frontier bows outward.',
              ],
              answer: '0.5, 1.0, 1.5, 2.0 and 2.5 tonnes of wheat per metre; the cost rises at each step.',
            },
            {
              q: 'An economy\'s resources grow by 50 per cent. Its old frontier has intercepts of 60 million tonnes of wheat and 40 million metres of cloth. Find the new intercepts and the new point corresponding to (36, 24).',
              solution: [
                'Take the old intercepts: 60 million tonnes and 40 million metres.',
                'Now, scale each by 1.5: $60 \\times 1.5 = 90$ and $40 \\times 1.5 = 60$.',
                'Hence the new frontier runs from (90, 0) to (0, 60), and the point (36, 24) becomes $(36 \\times 1.5, 24 \\times 1.5) = (54, 36)$.',
              ],
              answer: 'New intercepts 90 million tonnes and 60 million metres; (36, 24) becomes (54, 36).',
            },
            {
              q: 'An economy is at the point (24, 16), inside its frontier. Show that it can have more of both goods, name one such combination, and say what the starting point shows.',
              solution: [
                'Take the frontier at 16 million metres of cloth: it allows 48 million tonnes of wheat, so (48, 16) gives more wheat with the same cloth.',
                'Now, compare (24, 16) with (36, 24): wheat rises from 24 to 36 and cloth from 16 to 24, so (36, 24) gives more of both.',
                'Hence the starting point is attainable but inefficient: resources are unemployed or misallocated, and the move to the frontier costs nothing in either good.',
              ],
              answer: '(36, 24) gives more of both goods; the starting point was inefficient, with unemployed or misallocated resources.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-marginal-analysis',
  number: '2.3',
  title: 'Marginal Analysis',
  concepts: [
    'marginal change',
    'marginal benefit and marginal cost',
    'net marginal gain',
    'the rational rule',
    'diminishing marginal benefit',
    'rising marginal cost',
    'sunk cost',
    'average versus marginal',
  ],
  objectives: [
    'Compute the marginal benefit and marginal cost of one more unit from a schedule of totals.',
    'Apply the rational rule and locate the optimum quantity where marginal benefit equals marginal cost.',
    'Explain why diminishing marginal benefit and rising marginal cost make the crossing a maximum.',
    'Ignore sunk costs in forward-looking decisions and justify doing so with arithmetic.',
    'Distinguish average cost from marginal cost and predict which way the average will move.',
  ],
  prerequisites: ['fecon-opportunity-cost-arithmetic', 'fecon-the-frontier-geometry'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 2.2 drew the production possibility frontier and showed that an economy must choose a point on it. That picture answers the question \'what is possible?\'. It does not answer the question every decision-maker faces on the way: \'how much?\'. A farmer, a student and a shoe workshop do not ask whether to use fertiliser, to study or to produce; each asks how much, whether one more bag, one more hour or one more pair, and each must stop somewhere. This lesson builds the tool that finds the stopping point.',
    },
    {
      kind: 'para',
      text: 'The tool is marginal analysis, and it is the most used piece of reasoning in the economist\'s kit. Whatever the question, whether how much to produce, how long to study or how much to save, the economist\'s first move is the same: cut the problem into single-unit steps and compare what a step adds with what it costs. Later chapters apply the tool to firms, markets and public policy; this lesson builds it and uses it on three everyday decisions.',
    },
    {
      kind: 'heading',
      text: 'How Much, Not Whether',
    },
    {
      kind: 'para',
      text: 'A **marginal change** is the change in a total quantity caused by one more unit of the activity that produces it. The word comes from the Latin margo, an edge or border: the marginal unit is the unit at the edge, the next one, the last one added. Economists therefore do not ask whether an activity is worth doing in total. They ask whether the next unit of it is worth doing.',
    },
    {
      kind: 'para',
      text: 'The shift from \'whether\' to \'how much\' is sharper than it looks. \'Is farming worthwhile?\' has no clean answer, because it bundles every bag, hour and acre into one lump. \'Is the fourth bag of fertiliser worthwhile?\' has an exact answer: spread the bag if the benefit it adds exceeds the cost it adds, and leave it in the shed otherwise. The rest of this lesson elaborates that one comparison.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Marginal Change',
      text: 'A change is said to be marginal if it is the change in a total quantity caused by one more unit of the activity that produces it. Thus, the marginal cost of the fifth unit measures the difference that the fifth unit alone makes to the total cost.',
    },
    {
      kind: 'para',
      text: 'In symbols, for any quantity $q$, the marginal is the difference of consecutive totals: $MC(q) = TC(q) - TC(q - 1)$. The same construction turns total benefit into marginal benefit. Whenever the word marginal appears, read it as \'the effect of one more unit\'.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Marginal change',
          def: 'The change in a total quantity caused by one more unit of the activity that produces it; the effect of the next unit.',
        },
        {
          term: 'Marginal benefit',
          def: 'The addition to total benefit from one more unit of an activity.',
        },
        {
          term: 'Marginal cost',
          def: 'The addition to total cost from one more unit of an activity.',
        },
        {
          term: 'Net marginal gain',
          def: 'The marginal benefit of a unit minus its marginal cost.',
        },
        {
          term: 'Marginal analysis',
          def: 'The method of choosing a quantity by comparing marginal benefit with marginal cost, unit by unit.',
        },
      ],
    },
    {
      kind: 'para',
      text: 'For example, the three questions this lesson answers all have the same shape:',
    },
    {
      kind: 'list',
      marker: 'roman',
      ordered: true,
      items: [
        'Should the workshop produce a sixth pair of sandals? Compare its marginal benefit with its marginal cost.',
        'Should the student study a third hour? Compare the benefit of that hour with its cost.',
        'Should the farmer spread a fourth bag of fertiliser? Compare the benefit of that bag with its cost.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'A Word With a History',
      text: 'The word carries its own history. Economists have used it for the unit at the edge of the current plan since the 1870s, when William Stanley Jevons, Carl Menger and Léon Walras, working independently, put comparison at the margin at the centre of the subject. Historians of economics call that change the marginal revolution. Before it, arguments ran in totals and averages; after it, they ran in the next unit.',
    },
    {
      kind: 'heading',
      text: 'Marginal Benefit and Marginal Cost',
    },
    {
      kind: 'para',
      text: 'Every activity carries two marginal quantities, and they pull in opposite directions. The **marginal benefit** of a unit, written $MB$, is what one more unit adds to total benefit. The **marginal cost** of the same unit, $MC$, is what it adds to total cost.',
    },
    {
      kind: 'para',
      text: 'To decide whether a unit is worth having, put the two side by side and subtract. The difference is the net gain of that unit, and its sign settles the matter.',
    },
    {
      kind: 'equation',
      latex: '\\text{Net marginal gain of unit } q = MB(q) - MC(q)',
      note: 'the change in total net gain caused by unit q alone; positive means the unit pays for itself and more',
    },
    {
      kind: 'para',
      text: 'The rule that follows has a claim to being the central rule of economics. If the next unit\'s net gain is positive, taking it makes the decision-maker better off, so the activity should expand. If it is negative, the activity should contract. Expansion should stop where the net gain of the next unit reaches zero, which is where marginal benefit equals marginal cost.',
    },
    {
      kind: 'formula',
      name: 'Net Gain of One More Unit',
      latex: 'MB(q) - MC(q)',
      note: 'produce the unit if this is positive, skip it if negative; the optimum is where it reaches zero',
    },
    {
      kind: 'formula',
      name: 'The Optimum Condition',
      latex: 'MB = MC',
      note: 'the rational stopping point: expand while MB exceeds MC, stop where the two are equal',
    },
    {
      kind: 'example',
      title: 'How Many Pairs Should the Workshop Make?',
      steps: [
        'Take the marginal benefit of the q-th pair as $MB(q) = 98 - 8q$ rupees: the first pair is worth ₹90, and each pair after it ₹8 less.',
        'Take the marginal cost of the q-th pair as $MC(q) = 2 + 8q$ rupees: the first pair costs ₹10, and each pair after it ₹8 more.',
        'Check the sixth pair: $MB(6) = 98 - 48 = 50$ and $MC(6) = 2 + 48 = 50$, so it exactly pays for itself.',
        'Check the seventh pair: $MB(7) = 98 - 56 = 42$ is below $MC(7) = 2 + 56 = 58$, so it would subtract ₹16.',
        'Hence the workshop makes six pairs: the first five add net gains of ₹80, ₹64, ₹48, ₹32 and ₹16, a total of ₹240, and the sixth adds nothing.',
      ],
      answer: 'Six pairs a day; the total net gain is ₹240, and the sixth pair is the last one worth making.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Rational Rule',
      text: 'An activity should be expanded while the marginal benefit of the next unit is at least as large as its marginal cost, and contracted whenever it is smaller. The optimum quantity is defined as the quantity at which marginal benefit equals marginal cost: continue while $MB \\ge MC$, and stop where $MB = MC$.',
    },
    {
      kind: 'heading',
      text: 'Why the Curves Cross',
    },
    {
      kind: 'para',
      text: 'The rule needs one more ingredient before it can locate an optimum: a reason why the two marginals move as the quantity grows. Marginal benefit usually **diminishes**, so each additional unit adds less benefit than the unit before. The first glass of water on a hot day is precious, the fifth is welcome, and the tenth waters the carpet. The pattern is not a law of nature for every good, but it holds widely enough, over the ranges that matter, to be drawn as the normal case.',
    },
    {
      kind: 'para',
      text: 'Marginal cost usually **rises** with the quantity. The first hour of study costs an evening walk; the seventh costs sleep. Lesson 2.2 showed the production-side reason: as output grows, the resources best suited to the product are already employed, and further units must draw in resources better suited elsewhere, at a higher opportunity cost. Falling marginal benefit and rising marginal cost therefore typically arrive together, and together they guarantee that the two curves cross.',
    },
    {
      kind: 'figure',
      caption: 'Marginal benefit slopes down and marginal cost slopes up, so they cross once, here at six units where both equal ₹50. Every unit to the left of the crossing adds a positive net gain, collected in the shaded triangle; every unit to the right would subtract from the total. The optimum sits at the crossing, not at the endpoint of either curve.',
      svg: `<svg viewBox="0 0 640 440" role="img" aria-label="Diagram of marginal benefit falling and marginal cost rising with quantity. The curves cross at six units where both equal fifty rupees, and the net gain between the curves is shaded." width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="640" height="440" fill="#ffffff"/>
  <line x1="70" y1="285" x2="570" y2="285" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="70" y1="200" x2="570" y2="200" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="70" y1="115" x2="570" y2="115" stroke="#5eead4" stroke-width="1.2"/>
  <polygon points="70,36.8 370,200 70,363.2" fill="#fef3c7"/>
  <line x1="70" y1="370" x2="585" y2="370" stroke="#1c1917" stroke-width="1.6"/>
  <line x1="70" y1="370" x2="70" y2="30" stroke="#1c1917" stroke-width="1.6"/>
  <line x1="370" y1="200" x2="370" y2="370" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>
  <line x1="70" y1="200" x2="370" y2="200" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>
  <line x1="70" y1="36.8" x2="520" y2="281.6" stroke="#16a34a" stroke-width="2.4"/>
  <line x1="70" y1="363.2" x2="520" y2="118.4" stroke="#ea580c" stroke-width="2.4"/>
  <circle cx="370" cy="200" r="4.5" fill="#dc2626"/>
  <text x="62" y="374" text-anchor="end" font-size="11" fill="#1c1917">0</text>
  <text x="62" y="289" text-anchor="end" font-size="11" fill="#1c1917">25</text>
  <text x="62" y="204" text-anchor="end" font-size="11" fill="#1c1917">50</text>
  <text x="62" y="119" text-anchor="end" font-size="11" fill="#1c1917">75</text>
  <text x="22" y="200" transform="rotate(-90 22 200)" text-anchor="middle" font-size="12" fill="#166534">Value per unit (₹)</text>
  <text x="170" y="388" text-anchor="middle" font-size="11" fill="#1c1917">2</text>
  <text x="270" y="388" text-anchor="middle" font-size="11" fill="#1c1917">4</text>
  <text x="370" y="388" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">q* = 6</text>
  <text x="470" y="388" text-anchor="middle" font-size="11" fill="#1c1917">8</text>
  <text x="570" y="388" text-anchor="middle" font-size="11" fill="#1c1917">10</text>
  <text x="325" y="414" text-anchor="middle" font-size="12" fill="#166534">Quantity of the activity (units)</text>
  <text x="528" y="291" font-size="13" font-weight="bold" fill="#166534">MB</text>
  <text x="528" y="123" font-size="13" font-weight="bold" fill="#ea580c">MC</text>
  <text x="370" y="178" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">MB = MC</text>
  <text x="150" y="240" text-anchor="middle" font-size="12" fill="#166534">net gain</text>
</svg>`,
    },
    {
      kind: 'para',
      text: 'The figure above plots the two schedules of the running example. Near the origin the MB line is far above the MC line, so early units bring large net gains. As the quantity grows the gap narrows, until at six units the lines meet. Beyond six units the MC line is above the MB line, and each further unit chips away at the total the earlier units built.',
    },
    {
      kind: 'para',
      text: 'Why is the crossing a maximum and not a minimum? Because the sign of the net gain flips there. While the MB line is above the MC line, every step adds to the total net gain, so the total is still rising. The moment the MC line climbs above the MB line, every step subtracts, so the total falls. A quantity that rises before a point and falls after it peaks at that point, which is where marginal benefit equals marginal cost.',
    },
    {
      kind: 'derivation',
      title: 'The Crossing Is the Maximum',
      statement: 'That the total net gain of an activity is greatest where marginal benefit equals marginal cost.',
      steps: [
        {
          label: 'Write the total',
          formula: '\\text{Total net gain} = \\sum_{k=1}^{q} \\left[ MB(k) - MC(k) \\right]',
          explanation: 'The total is built unit by unit: each unit adds its own net gain, positive or negative.',
        },
        {
          label: 'Add one more unit',
          formula: '\\text{New total} = \\text{Old total} + \\left[ MB(q+1) - MC(q+1) \\right]',
          explanation: 'Passing from q units to q + 1 units adds exactly the net gain of the next unit.',
        },
        {
          label: 'Read the sign',
          formula: 'MB(q+1) > MC(q+1) \\Rightarrow \\text{rises}; \\qquad MB(q+1) < MC(q+1) \\Rightarrow \\text{falls}',
          explanation: 'While the next unit brings more benefit than cost, the total is still rising; past the crossing, every extra unit shrinks it.',
        },
        {
          label: 'Conclude',
          formula: 'MB = MC \\text{ at the optimum}',
          explanation: 'The total rises up to the crossing and falls after it, so it peaks where the marginals are equal.',
        },
      ],
      result: 'The total net gain is maximised where $MB = MC$; expanding while $MB > MC$ and stopping at the crossing is the rational rule.',
    },
    {
      kind: 'heading',
      text: 'A Schedule in Numbers',
    },
    {
      kind: 'para',
      text: 'Diagrams persuade; schedules convince. The table-figure below lists the marginal benefit, marginal cost and net gain of every unit of the running example.',
    },
    {
      kind: 'para',
      text: 'Read the schedule row by row: each row is one unit, and its net gain is that unit\'s contribution to the total. The question \'how much?\' has become arithmetic. Keep the rows that add, drop the rows that subtract, and find where the adding stops.',
    },
    {
      kind: 'figure',
      caption: 'A marginal schedule in numbers. The shaded row marks the optimum: unit six is the last unit whose marginal benefit (₹50) is at least its marginal cost (₹50). Units one to five add net gains of ₹80, ₹64, ₹48, ₹32 and ₹16; unit six adds nothing; units seven and eight would take away ₹16 and ₹32.',
      svg: `<svg viewBox="0 0 700 430" role="img" aria-label="Table of a marginal schedule giving, for each of eight units, the marginal benefit, the marginal cost and the net gain, with the sixth unit highlighted as the optimum." width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="tbArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ea580c"/></marker>
  </defs>
  <rect x="0" y="0" width="700" height="430" fill="#ffffff"/>
  <rect x="60" y="30" width="500" height="40" fill="#166534"/>
  <rect x="60" y="270" width="500" height="40" fill="#fef3c7"/>
  <line x1="180" y1="30" x2="180" y2="390" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="300" y1="30" x2="300" y2="390" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="420" y1="30" x2="420" y2="390" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="70" x2="560" y2="70" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="110" x2="560" y2="110" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="150" x2="560" y2="150" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="190" x2="560" y2="190" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="230" x2="560" y2="230" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="270" x2="560" y2="270" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="310" x2="560" y2="310" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="350" x2="560" y2="350" stroke="#5eead4" stroke-width="1.2"/>
  <rect x="60" y="30" width="500" height="360" fill="none" stroke="#166534" stroke-width="1.6"/>
  <text x="120" y="55" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">Unit q</text>
  <text x="240" y="55" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">MB (₹)</text>
  <text x="360" y="55" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">MC (₹)</text>
  <text x="490" y="55" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">Net gain (₹)</text>
  <text x="120" y="95" text-anchor="middle" font-size="13" fill="#1c1917">1</text>
  <text x="240" y="95" text-anchor="middle" font-size="13" fill="#1c1917">90</text>
  <text x="360" y="95" text-anchor="middle" font-size="13" fill="#1c1917">10</text>
  <text x="490" y="95" text-anchor="middle" font-size="13" fill="#1c1917">80</text>
  <text x="120" y="135" text-anchor="middle" font-size="13" fill="#1c1917">2</text>
  <text x="240" y="135" text-anchor="middle" font-size="13" fill="#1c1917">82</text>
  <text x="360" y="135" text-anchor="middle" font-size="13" fill="#1c1917">18</text>
  <text x="490" y="135" text-anchor="middle" font-size="13" fill="#1c1917">64</text>
  <text x="120" y="175" text-anchor="middle" font-size="13" fill="#1c1917">3</text>
  <text x="240" y="175" text-anchor="middle" font-size="13" fill="#1c1917">74</text>
  <text x="360" y="175" text-anchor="middle" font-size="13" fill="#1c1917">26</text>
  <text x="490" y="175" text-anchor="middle" font-size="13" fill="#1c1917">48</text>
  <text x="120" y="215" text-anchor="middle" font-size="13" fill="#1c1917">4</text>
  <text x="240" y="215" text-anchor="middle" font-size="13" fill="#1c1917">66</text>
  <text x="360" y="215" text-anchor="middle" font-size="13" fill="#1c1917">34</text>
  <text x="490" y="215" text-anchor="middle" font-size="13" fill="#1c1917">32</text>
  <text x="120" y="255" text-anchor="middle" font-size="13" fill="#1c1917">5</text>
  <text x="240" y="255" text-anchor="middle" font-size="13" fill="#1c1917">58</text>
  <text x="360" y="255" text-anchor="middle" font-size="13" fill="#1c1917">42</text>
  <text x="490" y="255" text-anchor="middle" font-size="13" fill="#1c1917">16</text>
  <text x="120" y="295" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">6</text>
  <text x="240" y="295" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">50</text>
  <text x="360" y="295" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">50</text>
  <text x="490" y="295" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">0</text>
  <text x="120" y="335" text-anchor="middle" font-size="13" fill="#1c1917">7</text>
  <text x="240" y="335" text-anchor="middle" font-size="13" fill="#1c1917">42</text>
  <text x="360" y="335" text-anchor="middle" font-size="13" fill="#1c1917">58</text>
  <text x="490" y="335" text-anchor="middle" font-size="13" fill="#1c1917">−16</text>
  <text x="120" y="375" text-anchor="middle" font-size="13" fill="#1c1917">8</text>
  <text x="240" y="375" text-anchor="middle" font-size="13" fill="#1c1917">34</text>
  <text x="360" y="375" text-anchor="middle" font-size="13" fill="#1c1917">66</text>
  <text x="490" y="375" text-anchor="middle" font-size="13" fill="#1c1917">−32</text>
  <line x1="620" y1="290" x2="566" y2="290" stroke="#ea580c" stroke-width="1.6" marker-end="url(#tbArr)"/>
  <text x="628" y="284" font-size="11.5" font-weight="bold" fill="#ea580c">optimum</text>
  <text x="628" y="300" font-size="11" fill="#ea580c">MB = MC</text>
  <text x="60" y="412" font-size="11" fill="#65a30d">Net gain = MB − MC; the optimum is the last unit whose MB is at least its MC.</text>
</svg>`,
    },
    {
      kind: 'table',
      caption: 'The same schedule with the stopping rule written on every row.',
      head: ['Unit q', 'MB (₹)', 'MC (₹)', 'Net gain (₹)', 'Decision'],
      rows: [
        ['1', '90', '10', '80', 'produce'],
        ['2', '82', '18', '64', 'produce'],
        ['3', '74', '26', '48', 'produce'],
        ['4', '66', '34', '32', 'produce'],
        ['5', '58', '42', '16', 'produce'],
        ['6', '50', '50', '0', 'last unit: MB = MC'],
        ['7', '42', '58', '−16', 'stop'],
        ['8', '34', '66', '−32', 'stop'],
      ],
    },
    {
      kind: 'para',
      text: 'Two checks guard against the two classic slips. First, confirm that the marginal columns are differences of totals: the net gain column must equal the MB column minus the MC column in every row. Second, confirm the total: the net gains of units one to six sum to $80 + 64 + 48 + 32 + 16 + 0 = 240$ rupees, and unit seven would drag the total down to $224$, which is why the rule stops at six.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'When the Crossing Falls Between Units',
      text: 'In a table the crossing often refuses to land on a whole unit: marginal benefit may be ₹52 on the fifth unit and ₹44 on the sixth while marginal cost is ₹48 on both. The rule then reads: produce every unit whose marginal benefit is at least its marginal cost, and no unit whose marginal benefit is below it. With smooth curves the optimum sits exactly where $MB = MC$; with whole units it is the last unit that passes the test.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Table Questions',
      text: 'An exam-style question often gives columns of total benefit and total cost and asks for the best quantity. Compute the marginal columns first, as differences of consecutive totals, and apply the rule to them. Do not divide totals by quantities: that gives averages, which answer a different question.',
    },
    {
      kind: 'heading',
      text: 'Average and Marginal',
    },
    {
      kind: 'para',
      text: 'The **average cost** of $q$ units is total cost divided by $q$; the **marginal cost** is the cost of the last unit alone. The average describes the whole batch produced so far, meaning how expensive it has been per unit. The marginal describes the next step, meaning what one more unit would add. A decision about one more unit must be made with the marginal, because the next unit changes the total by its own cost and its own benefit, never by the average of the batch.',
    },
    {
      kind: 'para',
      text: 'The surprise, the first time you meet it, is that the two can move in opposite directions. While the marginal lies below the average, each new unit, being cheaper than the current average, drags the average down, even though the marginal itself is rising. The example below shows the reversal in rupees.',
    },
    {
      kind: 'example',
      title: 'Average Cost Falls While Marginal Cost Rises',
      steps: [
        'Take the totals as given: $TC(0) = 40$, the fixed cost of the day, then $TC = 50, 64, 84, 112, 150$ rupees for $q = 1$ to $5$.',
        'Compute the averages: $AC(1) = 50$, $AC(2) = 32$, $AC(3) = 28$, $AC(4) = 28$ and $AC(5) = 30$ rupees.',
        'Compute the marginals: $MC(1) = 50 - 40 = 10$, then $14, 20, 28, 38$ rupees for units two to five.',
        'So over units one to three the average falls from ₹50 to ₹28 while the marginal rises from ₹10 to ₹20.',
        'At unit four the marginal equals the average (₹28), and from unit five the marginal (₹38) exceeds the average and pulls it up.',
      ],
      answer: 'The average falls from ₹50 to ₹28 while the marginal rises from ₹10 to ₹20; the two meet at ₹28, the lowest value the average reaches.',
    },
    {
      kind: 'figure',
      caption: 'Average cost and marginal cost from the schedule. The marginal curve meets the average curve at the lowest value of the average (₹28, at units three and four): while the marginal lies below the average, the average falls; once the marginal climbs above it, the average rises.',
      svg: `<svg viewBox="0 0 560 380" role="img" aria-label="Chart of average cost falling from fifty rupees to twenty-eight over the first four units while marginal cost rises from ten to thirty-eight, the two meeting at twenty-eight, the lowest average." width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="560" height="380" fill="#ffffff"/>
  <line x1="60" y1="228" x2="510" y2="228" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="136" x2="510" y2="136" stroke="#5eead4" stroke-width="1.2"/>
  <line x1="60" y1="320" x2="510" y2="320" stroke="#1c1917" stroke-width="1.6"/>
  <line x1="60" y1="320" x2="60" y2="40" stroke="#1c1917" stroke-width="1.6"/>
  <polyline points="90,90 166,172.8 242,191.2 318,191.2 394,182" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <polyline points="90,274 166,255.6 242,228 318,191.2 394,145.2" fill="none" stroke="#ea580c" stroke-width="2.4"/>
  <circle cx="318" cy="191.2" r="4.5" fill="#dc2626"/>
  <text x="52" y="232" text-anchor="end" font-size="11" fill="#1c1917">20</text>
  <text x="52" y="140" text-anchor="end" font-size="11" fill="#1c1917">40</text>
  <text x="52" y="324" text-anchor="end" font-size="11" fill="#1c1917">0</text>
  <text x="90" y="338" text-anchor="middle" font-size="11" fill="#1c1917">1</text>
  <text x="166" y="338" text-anchor="middle" font-size="11" fill="#1c1917">2</text>
  <text x="242" y="338" text-anchor="middle" font-size="11" fill="#1c1917">3</text>
  <text x="318" y="338" text-anchor="middle" font-size="11" fill="#1c1917">4</text>
  <text x="394" y="338" text-anchor="middle" font-size="11" fill="#1c1917">5</text>
  <text x="285" y="362" text-anchor="middle" font-size="12" fill="#166534">Units produced (q)</text>
  <text x="20" y="180" transform="rotate(-90 20 180)" text-anchor="middle" font-size="12" fill="#166534">Cost (₹ per unit)</text>
  <text x="90" y="78" text-anchor="middle" font-size="10.5" fill="#166534">50</text>
  <text x="242" y="179" text-anchor="middle" font-size="10.5" fill="#166534">28</text>
  <text x="90" y="290" text-anchor="middle" font-size="10.5" fill="#ea580c">10</text>
  <text x="394" y="133" text-anchor="middle" font-size="10.5" fill="#ea580c">38</text>
  <text x="318" y="168" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">lowest AC</text>
  <text x="404" y="186" font-size="13" font-weight="bold" fill="#166534">AC</text>
  <text x="404" y="148" font-size="13" font-weight="bold" fill="#ea580c">MC</text>
</svg>`,
    },
    {
      kind: 'para',
      text: 'The figure above shows the general mechanism: the average reaches its lowest value exactly where the marginal catches up with it. The derivation below states the mechanism in symbols.',
    },
    {
      kind: 'derivation',
      title: 'The Average Follows the Marginal',
      statement: 'That average cost rises, falls or stays level according to whether marginal cost lies above, below or equal to it.',
      steps: [
        {
          label: 'Write the new average',
          formula: 'AC(q+1) = \\frac{TC(q+1)}{q+1}',
          explanation: 'The average after one more unit is the new total divided by the new quantity.',
        },
        {
          label: 'Split the new total',
          formula: 'TC(q+1) = TC(q) + MC(q+1)',
          explanation: 'The new total is the old total plus the cost of the extra unit.',
        },
        {
          label: 'Substitute the old average',
          formula: 'TC(q) = q \\times AC(q)',
          explanation: 'The old total equals the old average multiplied by the old quantity.',
        },
        {
          label: 'Combine',
          formula: 'AC(q+1) = \\frac{q \\times AC(q) + MC(q+1)}{q+1}',
          explanation: 'The new average is a weighted mixture of the old average and the new marginal.',
        },
        {
          label: 'Compare',
          formula: 'AC(q+1) - AC(q) = \\frac{MC(q+1) - AC(q)}{q+1}',
          explanation: 'The change in the average has the sign of the gap between the new marginal and the old average: a marginal above the average pulls it up, and one below drags it down.',
        },
      ],
      result: 'The average follows the marginal: $AC$ falls while $MC < AC$ and rises while $MC > AC$.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the Marginal, Not the Average',
      text: 'The how-much question is answered by the marginal column, never by the average column. A project is not justified because its average cost per unit is low; it is justified if the next unit\'s benefit exceeds the next unit\'s cost. Confusing the two columns is one of the most common errors in applied economics.',
    },
    {
      kind: 'heading',
      text: 'Sunk Costs and the Forward View',
    },
    {
      kind: 'para',
      text: 'Every comparison so far has looked forward, at the benefit and the cost of a unit not yet produced. Some costs look backward, and the second great principle of this lesson says how to treat them. A cost already incurred that cannot be recovered is called a **sunk cost**, and a rational decision ignores it completely.',
    },
    {
      kind: 'para',
      text: 'The logic is arithmetic, not attitude. A sunk cost is the same number in every scenario still open, so it cancels out of any comparison. If a fee has been paid and cannot be refunded, then attending and staying home both leave it paid; because it is identical in both scenarios, it cannot rank them. Only avoidable costs, the costs that change with the choice, have any power over the decision.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sunk Cost',
      text: 'A cost is said to be sunk if it has already been incurred and no present or future choice can recover it. Thus, a sunk cost is irrelevant to every forward-looking decision; only avoidable costs belong in the comparison.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Diminishing marginal benefit',
          def: 'The pattern in which each additional unit adds less benefit than the unit before, so the marginal benefit curve slopes downward.',
        },
        {
          term: 'Rational rule',
          def: 'Expand an activity while its marginal benefit is at least its marginal cost, and stop where the two are equal.',
        },
        {
          term: 'Sunk cost',
          def: 'A cost already incurred that no future choice can recover; irrelevant to forward-looking decisions.',
        },
        {
          term: 'Average cost',
          def: 'Total cost divided by the number of units produced; the cost of the whole batch per unit.',
        },
        {
          term: 'Marginal schedule',
          def: 'A table listing the marginal benefit, marginal cost and net gain of each unit of an activity.',
        },
      ],
    },
    {
      kind: 'example',
      title: 'Should the Bakery Attend the Fair?',
      steps: [
        'Take a bakery that paid ₹8,000 months ago for a stall at the weekend fair, on terms that allow no refund.',
        'Suppose attendance now promises sales of ₹5,000, and running the stall costs a further ₹2,000.',
        'The ₹8,000 is sunk: it is paid whether or not the bakery attends, so it cancels out.',
        'Compare the forward-looking amounts only: $5{,}000 - 2{,}000 = 3{,}000$ rupees better off by attending.',
        'Hence the bakery should attend, even though the day will not recover the fee.',
      ],
      answer: 'Attend: the forward-looking net gain is ₹3,000; the ₹8,000 fee is sunk and does not affect the choice.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Sunk-Cost Fallacy',
      text: 'The sunk-cost fallacy is the error of letting unrecoverable costs steer a present choice. Its signature sentence is \'we have spent so much already that we must finish\'. Money already spent is gone in every scenario, so it cannot rank the scenarios. Ask what the next step adds and what it costs, the marginal question, and let the sunk costs go.',
    },
    {
      kind: 'heading',
      text: 'Three Decisions, One Recipe',
    },
    {
      kind: 'para',
      text: 'The workshop, the student and the farmer all face the same problem in different clothes, and one recipe solves all three. Compute the marginal benefit of the next unit; compute its marginal cost; take the unit while the benefit is at least the cost, and stop at the last unit that passes. A sunk cost never enters the comparison.',
    },
    {
      kind: 'para',
      text: 'The two examples below run the recipe on decisions measured in hours and bags. Watch how the arithmetic stays the same while the units change.',
    },
    {
      kind: 'example',
      title: 'Should the Student Study a Third Hour?',
      steps: [
        'Take a student for whom the first three hours of study add marks worth ₹90, ₹70 and ₹50, taken as assumed values.',
        'Take the marginal cost of each hour, the sleep and part-time wages given up, as ₹30, ₹50 and ₹70.',
        'Check the first hour: $90 - 30 = 60$ rupees of net gain. The second: $70 - 50 = 20$ rupees.',
        'Check the third: $50 - 70 = -20$ rupees, a net loss, so the rule stops at two hours.',
        'Hence two hours add ₹80 in total; a third hour would take ₹20 of that away.',
      ],
      answer: 'Two hours: the first adds ₹60 and the second ₹20, while a third hour would subtract ₹20.',
    },
    {
      kind: 'example',
      title: 'Should the Farmer Spread a Third Bag?',
      steps: [
        'Take a farmer whose marginal benefit from bags of fertiliser is ₹150, ₹120 and ₹90 for the first three bags, taken as assumed values.',
        'Take the marginal cost of the bags as ₹30, ₹60 and ₹90, because later bags need more watering and labour.',
        'Check the first bag: $150 - 30 = 120$ rupees. The second: $120 - 60 = 60$ rupees.',
        'Check the third: $90 - 90 = 0$, so it exactly pays for itself, and the rule, which accepts units while $MB \\ge MC$, lets the farmer stop here.',
        'A fourth bag, at say ₹60 of benefit and ₹120 of cost, would lose ₹60.',
        'Hence the farmer applies three bags, the last being the point where marginal benefit equals marginal cost.',
      ],
      answer: 'Three bags: net gains of ₹120 and ₹60 on the first two, and marginal benefit equal to marginal cost (₹90) on the third.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      ordered: true,
      items: [
        'Compute the marginal benefit of the next unit: the change in total benefit.',
        'Compute its marginal cost: the change in total cost.',
        'Take the unit while $MB \\ge MC$; stop at the last unit that passes.',
        'Ignore sunk costs: only forward-looking benefits and costs may enter.',
      ],
    },
    {
      kind: 'para',
      text: 'The recipe is short because the idea is short, and powerful because it is general. Whenever the question is \'should we do a little more of this?\', whether in a firm, a household or a ministry, the answer is built the same way: marginals, compared, with sunk costs left behind.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The total cost of 4 units is ₹200 and the total cost of 5 units is ₹236. What is the marginal cost of the fifth unit?',
          options: ['₹36', '₹47.20', '₹236', '₹200'],
          answer: 0,
          explain: 'The marginal cost is the change in total cost from one more unit: 236 − 200 = ₹36. ₹236 and ₹200 are totals, and ₹47.20 is the average cost of five units (236 ÷ 5), which describes the whole batch.',
        },
        {
          q: 'For the next unit of an activity, marginal benefit is ₹60 and marginal cost is ₹45. The rational rule says:',
          options: [
            'stop, because the unit costs ₹45',
            'produce the unit, because it adds ₹15 to the net gain',
            'produce the unit only if average cost is below ₹60',
            'stop, because marginal benefit is falling',
          ],
          answer: 1,
          explain: 'The unit adds ₹60 of benefit and ₹45 of cost, a net gain of ₹15. The rule compares marginals only: average cost is irrelevant, and a falling marginal benefit does not matter while it stays above marginal cost.',
        },
        {
          q: 'A student paid ₹3,000 for a non-refundable course. The remaining classes are worth ₹1,200 to the student and attending them costs ₹400 in travel. The student should:',
          options: [
            'skip, because the classes are worth only ₹1,200',
            'attend, because the forward-looking net gain is ₹800',
            'skip, because ₹3,000 exceeds ₹1,200',
            'attend, so that the ₹3,000 is not wasted',
          ],
          answer: 1,
          explain: 'The ₹3,000 is sunk, paid either way, so it cancels. The forward-looking amounts are ₹1,200 of benefit and ₹400 of cost, a net gain of ₹800. The other options count the sunk fee, ignore the travel cost, or commit the sunk-cost fallacy.',
        },
        {
          q: 'The net gain of the first six units is ₹240. For the seventh unit, marginal benefit is ₹50 and marginal cost is ₹70. After producing the seventh unit, the total net gain is:',
          options: ['₹310', '₹240', '₹220', '₹190'],
          answer: 2,
          explain: 'The seventh unit changes the total by its own net gain: 50 − 70 = −₹20, so the total becomes 240 − 20 = ₹220. ₹310 adds the marginal benefit alone, ₹240 assumes the unit changes nothing, and ₹190 subtracts the whole marginal cost.',
        },
        {
          q: 'Average cost is currently ₹28 and the marginal cost of the next unit is ₹20. If the unit is produced, average cost will:',
          options: [
            'rise above ₹28',
            'fall below ₹28',
            'stay exactly at ₹28',
            'fall all the way to ₹20',
          ],
          answer: 1,
          explain: 'A marginal cost below the current average pulls the average down, so average cost falls below ₹28. It does not fall to ₹20, because the average still includes the earlier, more expensive units. The average rises only when the marginal lies above it.',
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
              q: 'A bakery\'s marginal benefit for its first four loaves is ₹50, ₹40, ₹30 and ₹20, and its marginal cost is ₹10, ₹20, ₹30 and ₹40. Find the optimum number of loaves and the total net gain.',
              solution: [
                'Split each loaf into its net gain: $50 - 10 = 40$, $40 - 20 = 20$, $30 - 30 = 0$ and $20 - 40 = -20$ rupees.',
                'Check the rule: loaves one to three satisfy $MB \\ge MC$, and loaf four fails it.',
                'So the bakery bakes three loaves.',
                'Hence the total net gain is $40 + 20 + 0 = 60$ rupees.',
              ],
              answer: 'Three loaves; total net gain ₹60.',
            },
            {
              q: 'A club paid ₹5,000 in advance for a hall it cannot get back. Ticket sales for the event now total ₹3,000, and running the event costs a further ₹1,000. Should the club hold the event?',
              solution: [
                'Take the ₹5,000 as sunk: it is paid whether or not the event takes place.',
                'Compare the forward-looking amounts only: $3{,}000 - 1{,}000 = 2{,}000$ rupees.',
                'So holding the event leaves the club ₹2,000 better off than cancelling.',
                'Hence the club should hold the event.',
              ],
              answer: 'Hold the event; the forward-looking net gain is ₹2,000, and the ₹5,000 is sunk.',
            },
            {
              q: 'The total benefit from one to four hours of study is ₹100, ₹180, ₹240 and ₹280, and the total cost of those hours is ₹20, ₹60, ₹120 and ₹200. How many hours should the student study?',
              solution: [
                'Split the totals into marginals: $MB = 100, 80, 60, 40$ and $MC = 20, 40, 60, 80$ rupees.',
                'Check each hour: the net gains are $80, 40, 0$ and $-40$ rupees.',
                'The first three hours satisfy $MB \\ge MC$, and the fourth fails.',
                'Hence the student studies three hours, for a total net gain of $80 + 40 + 0 = 120$ rupees.',
              ],
              answer: 'Three hours; total net gain ₹120.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A farm\'s marginal benefit from bags of fertiliser is ₹200, ₹150, ₹100, ₹50 and ₹0, and the marginal cost of each bag is ₹40, ₹80, ₹120, ₹160 and ₹200. Find the optimum number of bags and the total net gain.',
              solution: [
                'Take the net gain bag by bag: $200 - 40 = 160$, $150 - 80 = 70$ and $100 - 120 = -20$ rupees.',
                'Check the rule: the third bag fails it, so the fourth and fifth fail it too.',
                'So the farm applies two bags.',
                'Hence the total net gain is $160 + 70 = 230$ rupees.',
              ],
              answer: 'Two bags; total net gain ₹230.',
            },
            {
              q: 'The total cost of 0 to 5 units is ₹46, ₹60, ₹74, ₹96, ₹128 and ₹170. Compute the average cost and the marginal cost of each unit, and find where the two meet.',
              solution: [
                'Compute the averages: $60/1 = 60$, $74/2 = 37$, $96/3 = 32$, $128/4 = 32$ and $170/5 = 34$ rupees.',
                'Compute the marginals: $60 - 46 = 14$, then $14, 22, 32, 42$ rupees for units two to five.',
                'So the average falls from ₹60 to ₹32 over units one to four while the marginal rises from ₹14 to ₹32.',
                'Check the meeting point: at unit four the marginal equals the average, both ₹32, the lowest value the average reaches.',
                'Hence from unit five the marginal (₹42) exceeds the average (₹34) and pulls it up.',
              ],
              answer: 'Average cost ₹60, ₹37, ₹32, ₹32, ₹34; marginal cost ₹14, ₹14, ₹22, ₹32, ₹42; they meet at unit four, where both are ₹32.',
            },
            {
              q: 'A student\'s marginal benefit from study hours is ₹90, ₹70, ₹50 and ₹30, and the marginal cost of each hour is ₹30, ₹50, ₹70 and ₹90. (a) How many hours should the student study? (b) If a test is moved up and the third hour\'s marginal benefit rises to ₹80, does the answer change?',
              solution: [
                'Split the net gains: $90 - 30 = 60$, $70 - 50 = 20$ and $50 - 70 = -20$ rupees.',
                'The first two hours pass the rule and the third fails, so the student studies two hours.',
                'Now, take the new case: the third hour\'s benefit rises to ₹80, so its net gain becomes $80 - 70 = 10$ rupees.',
                'The third hour now passes the rule, while the fourth still fails ($30 < 90$).',
                'Hence the student moves from two hours to three, and the total net gain rises from ₹80 to ₹90.',
              ],
              answer: '(a) Two hours, total net gain ₹80; (b) three hours, total net gain ₹90.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-the-circular-flow',
  number: '2.4',
  title: 'The Circular Flow',
  concepts: [
    'circular flow of income',
    'households and firms',
    'factor market and goods market',
    'real flow and money flow',
    'spending equals income equals output',
    'government and the foreign sector',
    'leakages and injections',
  ],
  objectives: [
    'Draw and label the circular-flow diagram with households, firms, two markets, two real flows and two money flows.',
    'Trace a payment around the loop and explain why the loop closes.',
    'State the identity of spending, income and output, and explain why it is an accounting identity rather than a behavioural law.',
    'Place taxes, transfers, government spending, exports and imports correctly in the extended diagram.',
    'Name the three leakages and the three injections, and say why each earns its name.',
  ],
  prerequisites: ['fecon-the-agent-register', 'fecon-the-model-craft'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 1 registered the agents of an economy, and lesson 2.1 showed how a model strips a problem down to its moving parts. This lesson assembles those parts into the first complete model of the book: the circular flow of income. It is a diagram, an identity and a way of seeing an economy — not as a pile of unrelated transactions, but as one connected circuit.',
    },
    {
      kind: 'para',
      text: 'The model begins from a fact so plain that it is easy to miss: when a rupee is spent, it does not vanish. It lands in somebody else\'s pocket. The question the circular flow answers is where, exactly, the rupees go — and why the answer, followed far enough, always brings you back to where you started.',
    },
    {
      kind: 'heading',
      text: 'Two Agents, Two Markets',
    },
    {
      kind: 'para',
      text: 'Strip the economy down to two kinds of agents, as chapter 1 did. **Households** own the factors of production — labour, land, capital and enterprise — and supply their services. **Firms** organise production and turn those services into goods and services. Neither agent can consume its own output in this model: households do not bake their own bread here, and firms own no labour of their own. Each needs the other, and two markets are where the meeting happens.',
    },
    {
      kind: 'para',
      text: 'The **market for factors of production** is where households sell, and firms buy, the services of labour, land, capital and enterprise. The **market for goods and services** is where firms sell, and households buy, the output. Notice the elegant reversal: each agent is a seller in one market and a buyer in the other. Those two markets, sitting between the two agents, are the hinges on which the whole model turns.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Circular Flow of Income',
      text: 'A model of an economy is said to be a circular flow of income if it traces the exchange of factor services, goods and payments between households and firms through two markets, in such a way that every payment made by one agent is received by another as income.',
    },
    {
      kind: 'para',
      text: 'Thus, the model states its central claim in a single sentence: expenditure and income are two names for the same rupee, seen from the two ends of the same transaction. What a firm pays out as wages, a household receives as income; what a household pays out at the shop, a firm receives as revenue.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Circular flow of income',
          def: 'The model that traces the movement of factor services, goods and payments between households and firms through two markets, in which one agent\'s expenditure is another agent\'s income.',
        },
        {
          term: 'Households',
          def: 'The agents who own the factors of production — labour, land, capital and enterprise — and supply factor services to firms.',
        },
        {
          term: 'Firms',
          def: 'The agents who organise production, buy factor services from households, and sell goods and services to them.',
        },
        {
          term: 'Factor market',
          def: 'The market in which households sell and firms buy the services of the factors of production; wages, rent, interest and profit are the payments made in it.',
        },
        {
          term: 'Goods market',
          def: 'The market in which firms sell goods and services and households buy them; consumption expenditure is the payment made in it.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Real Loop and the Money Loop',
    },
    {
      kind: 'para',
      text: 'Two different things travel around the circuit, and keeping them apart is the whole craft of reading the diagram. The **real flow** is the flow of factor services and of goods — the labour hours, the use of land, the loaves and the haircuts. The **money flow** is the flow of payments moving in the opposite direction. When a cook works a shift, labour travels from the household to the firm; when the wage is paid, money travels from the firm back to the household. Two flows, one transaction.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the model with households on the left, firms on the right, and the two markets between them. The green arrows carry the real flows; the orange arrows carry the money flows. Each arrow is labelled with what it carries, and each orange arrow runs opposite to a green arrow, because every delivery in the model is matched by a payment.',
    },
    {
      kind: 'figure',
      caption: 'The circular flow of income. Households and firms are linked through the factor market (top) and the goods market (bottom). Green arrows carry the real flows — factor services and goods; orange arrows carry the money flows — factor payments and consumption expenditure. Every real arrow is paired with a money arrow moving the opposite way.',
      svg: `<svg viewBox="0 0 760 600" role="img" aria-label="Circular flow diagram: households and firms connected through the factor market above and the goods market below, with green arrows for real flows and orange arrows for money flows running in opposite directions." width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="cf1g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#16a34a"/></marker>
    <marker id="cf1o" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
  </defs>
  <rect x="0" y="0" width="760" height="600" fill="#ffffff"/>
  <rect x="40" y="250" width="200" height="110" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
  <rect x="520" y="250" width="200" height="110" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
  <path d="M 180 250 V 134 H 580 V 250" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#cf1g)"/>
  <path d="M 640 250 V 104 H 120 V 250" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf1o)"/>
  <path d="M 580 360 V 500 H 180 V 360" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#cf1g)"/>
  <path d="M 120 360 V 528 H 640 V 360" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf1o)"/>
  <rect x="290" y="36" width="180" height="120" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <rect x="290" y="444" width="180" height="120" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="380" y="66" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">Market for Factors</text>
  <text x="380" y="86" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">of Production</text>
  <text x="380" y="468" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">Market for Goods</text>
  <text x="380" y="486" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">and Services</text>
  <text x="140" y="288" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">Households</text>
  <text x="140" y="312" text-anchor="middle" font-size="11.5" fill="#1c1917">own the factors</text>
  <text x="140" y="330" text-anchor="middle" font-size="11.5" fill="#1c1917">of production</text>
  <text x="620" y="288" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">Firms</text>
  <text x="620" y="312" text-anchor="middle" font-size="11.5" fill="#1c1917">produce goods and</text>
  <text x="620" y="330" text-anchor="middle" font-size="11.5" fill="#1c1917">services</text>
  <text x="200" y="94" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">Factor payments</text>
  <text x="230" y="126" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">Factor services</text>
  <text x="205" y="518" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Goods and services</text>
  <text x="600" y="556" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">Consumption expenditure</text>
  <line x1="650" y1="54" x2="674" y2="54" stroke="#16a34a" stroke-width="2.4"/>
  <text x="680" y="58" font-size="11" fill="#166534">Real flow</text>
  <line x1="650" y1="82" x2="674" y2="82" stroke="#d97706" stroke-width="2.4"/>
  <text x="680" y="86" font-size="11" fill="#d97706">Money flow</text>
</svg>`,
    },
    {
      kind: 'para',
      text: 'Follow the green arrows first. Factor services leave the households, pass through the factor market and arrive at the firms; goods and services leave the firms, pass through the goods market and arrive back at the households. Now follow the orange arrows. Factor payments — wages for labour, rent for land, interest for capital and profit for enterprise — leave the firms, pass through the factor market and arrive at the households as their income; consumption expenditure leaves the households, passes through the goods market and returns to the firms as revenue.',
    },
    {
      kind: 'list',
      marker: 'disc',
      items: [
        'Factor services (real flow): households supply labour, land, capital and enterprise to firms through the factor market.',
        'Factor payments (money flow): firms return wages, rent, interest and profit to households through the factor market.',
        'Goods and services (real flow): firms deliver output to households through the goods market.',
        'Consumption expenditure (money flow): households pay firms for that output through the goods market.',
      ],
    },
    {
      kind: 'heading',
      text: 'Why the Loop Closes',
    },
    {
      kind: 'para',
      text: 'The loop closes because the model gives a payment nowhere else to go. Firms pay out as factor payments everything they receive as revenue; households spend as consumption everything they receive as factor income. Nothing is stored and nothing escapes, so the circuit that begins with households supplying factor services ends with firms receiving revenue — the very funds with which the next round of factor payments is made.',
    },
    {
      kind: 'para',
      text: 'Walk the inner loop in order and the logic appears as a sequence of four steps, each one enabling the next. The sequence is worth memorising, because every later version of the model — with government, with banks, with trade — is built by adding flows to these four.',
    },
    {
      kind: 'list',
      marker: 'roman',
      ordered: true,
      items: [
        'Households sell factor services to firms through the factor market.',
        'Firms pay for those services: wages for labour, rent for land, interest for capital and profit for enterprise.',
        'Households spend these factor incomes on goods and services in the goods market.',
        'Firms receive the spending as revenue — the funds with which they buy factor services again, and the loop begins anew.',
      ],
    },
    {
      kind: 'para',
      text: 'One feature of the model deserves an honest flag. In this simplest version households spend all their income and firms pay out all their revenue; there is no saving, no tax and no foreign trade. That is not a description of any real economy — it is the clean skeleton on which the rest of this lesson, and later chapters, hang the complicating parts.',
    },
    {
      kind: 'heading',
      text: 'Spending, Income and Output',
    },
    {
      kind: 'para',
      text: 'The circular flow yields the most important accounting statement in economics, and it can be said in words before it is written in symbols. Because every payment passes from one agent to another, total spending and total income cannot differ: they are the same transactions recorded from the two ends. And because firms pay out as factor income the whole value of what they sell, the value of output enters the same equality. One agent\'s expenditure is another agent\'s income; spending, income and output are one number with three names.',
    },
    {
      kind: 'para',
      text: 'Once the government and the foreign sector have been added, the spending side of the statement reads as the expenditure identity that the rest of this book will use again and again. Each letter stands for a flow that the extended diagram of this lesson places in the loop, and later chapters give every term its full treatment.',
    },
    {
      kind: 'equation',
      latex: 'Y = C + I + G + (X - M)',
      note: 'income equals consumption expenditure plus investment plus government purchases plus net exports; chapters 7 and 10 give each term its full treatment',
    },
    {
      kind: 'para',
      text: 'State the claim honestly, because the honesty matters more than the algebra. This is an **accounting identity** — true by construction for any consistent set of books — and not a behavioural law about what people do. It says that the payments balance. It does not say that raising spending raises output, or that income causes spending. Those are claims about behaviour, and they need a model of how people respond, which the identity does not contain.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Identity, Not Law',
      text: 'An accounting identity cannot fail: if the books are kept consistently, spending, income and output must come out equal. A behavioural law can fail: it claims that people respond in a particular way, and the response has to be checked against evidence. Reading the identity as a law — \'spending more always raises income\' — is a classic error. The identity holds just as firmly when spending falls.',
    },
    {
      kind: 'derivation',
      title: 'Three Totals, One Number',
      statement: 'That total spending, total income and the value of output are one and the same number in the simple economy.',
      steps: [
        {
          label: 'Value the output',
          formula: '100 \\times 20 = 2{,}000',
          explanation: 'The economy makes 100 loaves and each sells for ₹20, so the value of output is ₹2,000.',
        },
        {
          label: 'Add up the factor payments',
          formula: '1{,}400 + 250 + 150 + 200 = 2{,}000',
          explanation: 'Firms pay wages of ₹1,400, rent of ₹250, interest of ₹150 and profit of ₹200, and these payments are the households\' total income.',
        },
        {
          label: 'Add up the spending',
          formula: '20 \\times 100 = 2{,}000',
          explanation: 'Households spend ₹20 on each of the 100 loaves, so consumption expenditure of ₹2,000 becomes the firms\' revenue.',
        },
        {
          label: 'Identify the three totals',
          formula: '\\text{output} = \\text{income} = \\text{spending}',
          explanation: 'The three numbers coincide because they are three recordings of the very same transactions, seen from three sides.',
        },
      ],
      result: 'In the simple economy the value of output, total factor income and total spending are all equal to $2{,}000$ rupees — one number with three names.',
    },
    {
      kind: 'formula',
      name: 'Spending, Income and Output',
      latex: '\\text{spending} = \\text{income} = \\text{output}',
      note: 'an accounting identity of the simple economy: the same transactions recorded from three sides, implying nothing about behaviour',
    },
    {
      kind: 'example',
      title: 'Sorting Flows by Kind and Direction',
      steps: [
        'Take the cook\'s labour: a factor service supplied by a household to a firm — a real flow, moving from households to firms.',
        'Take the wage payment: money paid for that service, moving from firms to households — a money flow.',
        'Take the meal: a good delivered by the firm to its customer — a real flow, moving from firms to households.',
        'Take the payment at the counter: consumption expenditure moving from households to firms — a money flow.',
        'Hence (i) and (iii) are real flows and (ii) and (iv) are money flows, and every real flow is paired with a money flow moving the opposite way.',
      ],
      answer: '(i) real, households to firms; (ii) money, firms to households; (iii) real, firms to households; (iv) money, households to firms.',
    },
    {
      kind: 'heading',
      text: 'Adding the Government and the Foreign Sector',
    },
    {
      kind: 'para',
      text: 'Now add the government, which enters the loop with three flows, shown in the diagram below. **Taxes** flow out of the incomes of households and firms into the hands of the government. **Transfers** flow back to households — pensions, scholarships and relief payments — and they differ from every other flow in the diagram, because no good or service travels in return. **Government spending** enters the goods market as the government buys roads, textbooks and the services of teachers alongside the households. The government thus takes money out of the loop with one hand and puts it back with the other.',
    },
    {
      kind: 'para',
      text: 'Now add the foreign sector, which enters through trade. **Exports** are goods made at home and sold abroad: they leave the firms, and the payments for them flow back into the domestic loop. **Imports** are goods made abroad and bought at home: they arrive at the firms, and the payments for them flow out of the loop. In the diagram below the foreign sector sits at the bottom of the picture, with exports leaving the firms and imports arriving; the payments that run the opposite way are left to the prose, to keep the drawing readable.',
    },
    {
      kind: 'figure',
      caption: 'The circular flow with the government and the foreign sector added. The government collects taxes from households and firms (orange arrows at the top) and sends back transfers and public spending; the foreign sector receives exports and delivers imports (green arrows at the bottom). The two market boxes of the earlier figure are omitted here only to keep the picture readable — every one of these flows still passes through a market.',
      svg: `<svg viewBox="0 0 760 640" role="img" aria-label="Circular flow diagram extended: the government sits at the top, collecting taxes from households and firms and paying transfers and public spending, while the foreign sector sits at the bottom, receiving exports and delivering imports." width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="cf2g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#16a34a"/></marker>
    <marker id="cf2o" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
  </defs>
  <rect x="0" y="0" width="760" height="640" fill="#ffffff"/>
  <rect x="40" y="260" width="200" height="110" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
  <rect x="520" y="260" width="200" height="110" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
  <path d="M 180 260 V 200 H 620 V 260" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#cf2g)"/>
  <path d="M 660 260 V 172 H 100 V 260" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf2o)"/>
  <path d="M 620 370 V 460 H 180 V 370" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#cf2g)"/>
  <path d="M 100 370 V 488 H 660 V 370" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf2o)"/>
  <path d="M 70 260 V 64 H 280" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf2o)"/>
  <path d="M 280 104 H 50 V 260" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf2o)"/>
  <path d="M 480 64 H 690 V 260" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf2o)"/>
  <path d="M 710 260 V 104 H 480" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#cf2o)"/>
  <path d="M 690 370 V 560 H 480" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#cf2g)"/>
  <path d="M 480 580 H 710 V 370" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#cf2g)"/>
  <rect x="280" y="30" width="200" height="90" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="2"/>
  <rect x="280" y="524" width="200" height="80" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="2"/>
  <text x="380" y="62" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">Government</text>
  <text x="380" y="86" text-anchor="middle" font-size="11.5" fill="#1c1917">taxes, transfers and</text>
  <text x="380" y="104" text-anchor="middle" font-size="11.5" fill="#1c1917">public spending</text>
  <text x="380" y="556" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">Foreign sector</text>
  <text x="380" y="580" text-anchor="middle" font-size="11.5" fill="#1c1917">exports and imports</text>
  <text x="140" y="298" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">Households</text>
  <text x="140" y="322" text-anchor="middle" font-size="11.5" fill="#1c1917">own the factors</text>
  <text x="140" y="340" text-anchor="middle" font-size="11.5" fill="#1c1917">of production</text>
  <text x="620" y="298" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">Firms</text>
  <text x="620" y="322" text-anchor="middle" font-size="11.5" fill="#1c1917">produce goods and</text>
  <text x="620" y="340" text-anchor="middle" font-size="11.5" fill="#1c1917">services</text>
  <text x="380" y="192" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">factor services</text>
  <text x="380" y="164" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">factor payments</text>
  <text x="380" y="480" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">goods and services</text>
  <text x="380" y="508" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">consumption expenditure</text>
  <text x="150" y="56" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">taxes</text>
  <text x="150" y="96" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">transfers</text>
  <text x="585" y="56" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">government spending</text>
  <text x="595" y="96" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">taxes</text>
  <text x="585" y="552" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">exports</text>
  <text x="595" y="596" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">imports</text>
</svg>`,
    },
    {
      kind: 'para',
      text: 'Two reading cautions keep the extended diagram honest. First, the arrows that leave the inner loop — taxes and import payments — are drawn from the agents who pay them, while the arrows that re-enter — transfers, public spending and export payments — are drawn towards the agents who receive them; the markets themselves are left out of this version of the picture. Second, only the real halves of the two trade flows are drawn: a shipment of exports travels out and its payment travels in, and the diagram shows the shipment while the prose carries the payment.',
    },
    {
      kind: 'heading',
      text: 'Leakages and Injections',
    },
    {
      kind: 'para',
      text: 'The extended loop shows something that the simple loop hid: money can leave the inner circuit and re-enter it. A **leakage** is said to be a flow of income out of the inner loop — income received but not passed on as spending on domestic output. An **injection** is said to be a flow of income into the loop from outside the consumption stream. The names come from the image of the loop as a pipe: savings, taxes and imports are the holes through which the spending stream escapes, while investment, government spending and exports are the pumps that push water back in.',
    },
    {
      kind: 'para',
      text: 'Match each name to its reason. Households do not spend all their income — the unspent part is **saving**, and it leaks out because it is not consumption. **Taxes** leak out because income becomes government revenue before it can be spent. **Imports** leak out because the payment buys foreign output and leaves the domestic circuit. On the other side, **investment** — the spending of firms on new capital — injects saved rupees back into the stream; **government spending** injects the revenue that the taxes removed; and **exports** inject foreign payments for goods made at home. The table below pairs each leakage with the injection that stands opposite it.',
    },
    {
      kind: 'table',
      caption: 'The three leakages and the three injections, with the agent behind each.',
      head: ['Leakage', 'Source of the Leak', 'Injection', 'Source of the Injection'],
      rows: [
        ['Savings', 'Households keeping part of their income unspent', 'Investment', 'Firms buying new capital goods'],
        ['Taxes', 'Households and firms paying the government', 'Government spending', 'Government buying goods and services'],
        ['Imports', 'Home buyers paying foreign producers', 'Exports', 'Foreign buyers paying home producers'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Why Leakages Match Injections',
      statement: 'That in the balanced first-pass economy, total leakages equal total injections.',
      steps: [
        {
          label: 'Split income into its uses',
          formula: 'Y = C + S + T',
          explanation: 'Households can consume their income, save it, or pay it as taxes; these three uses exhaust the income.',
        },
        {
          label: 'Split spending into its sources',
          formula: 'Y = C + I + G + (X - M)',
          explanation: 'Total spending is consumption plus investment plus government purchases plus net exports.',
        },
        {
          label: 'Equate the two readings',
          formula: 'C + S + T = C + I + G + X - M',
          explanation: 'Both expressions equal the same total income, so they equal each other.',
        },
        {
          label: 'Cancel consumption',
          formula: 'S + T + M = I + G + X',
          explanation: 'Subtracting consumption from both sides leaves the leakages on the left and the injections on the right.',
        },
      ],
      result: 'Saving plus taxes plus imports equals investment plus government spending plus exports: $S + T + M = I + G + X$.',
    },
    {
      kind: 'formula',
      name: 'Leakages and Injections',
      latex: 'S + T + M = I + G + X',
      note: 'first-pass form: in the balanced economy the income leaking out of the loop equals the income injected back in; chapters 7 and 10 derive and use it fully',
    },
    {
      kind: 'example',
      title: 'Leakages and Injections in Numbers',
      steps: [
        'Split the leakages: savings of ₹300, taxes of ₹200 and imports of ₹150 sum to $300 + 200 + 150 = 650$ rupees.',
        'Split the injections: investment of ₹250, government spending of ₹300 and exports of ₹100 sum to $250 + 300 + 100 = 650$ rupees.',
        'Compare the totals: leakages of ₹650 face injections of ₹650.',
        'Hence in this first-pass economy the two sides balance at ₹650.',
      ],
      answer: 'Leakages of ₹650 equal injections of ₹650; the loop is in balance.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Diagram, Many Economies',
      text: 'The circular flow is a skeleton, and skeletons travel. Chapter 7 adds money and banking to this picture, and chapter 10 adds the full government and foreign accounts, but the boxes and arrows learned here stay in place underneath. Whenever a later chapter introduces a new flow — a loan, a subsidy, a remittance — the first question to ask is where it enters this loop, and whether it leaks or injects.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The First Circular Flow',
      text: 'The idea is older than the modern textbook. François Quesnay, a physician at the court of Louis XV, published the Tableau économique in 1758, tracing spending through the classes of eighteenth-century France in a zigzag that is recognisably a circular flow. His point is our point: an economy is a circuit of payments, and one sector\'s spending is another sector\'s living.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Circular Flow Questions',
      text: 'Exam-style questions on this model usually ask one of three things: to classify a list of flows as real or money and give their direction; to mark on the diagram where a new flow — a tax, a subsidy, an export — enters or leaves; or to explain why spending equals income, and why that equality is an identity rather than a law. Draw the diagram from memory until the four core arrows come without thinking.',
    },
    {
      kind: 'para',
      text: 'The circular flow began as two agents and two markets, and it ended as a map of the plumbing of a whole economy. Its enduring lesson is the one the identity states: the economy is not a pile of separate transactions but a connected circuit, in which my spending is your income and your spending is mine. Every model in the rest of this book — and every argument about a budget or a trade deficit — is, at bottom, an argument about where in this circuit the money goes.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Real flow',
          def: 'The flow of factor services and of goods and services themselves, moving around the circular loop.',
        },
        {
          term: 'Money flow',
          def: 'The flow of payments — wages, rent, interest, profit and consumption expenditure — moving around the loop in the opposite direction to the real flow.',
        },
        {
          term: 'Factor payments',
          def: 'The payments firms make for factor services: wages for labour, rent for land, interest for capital and profit for enterprise; together they form household income.',
        },
        {
          term: 'Consumption expenditure',
          def: 'The spending of households on goods and services, which returns to firms as revenue.',
        },
        {
          term: 'Government spending',
          def: 'Purchases of goods and services by the government; an injection into the circular flow.',
        },
        {
          term: 'Transfer payments',
          def: 'Payments made by the government to households, such as pensions and scholarships, for which no good or service is received in return.',
        },
        {
          term: 'Exports',
          def: 'Goods and services produced at home and sold abroad; an injection, because foreign payments flow into the domestic loop.',
        },
        {
          term: 'Imports',
          def: 'Goods and services produced abroad and bought by home agents; a leakage, because payments flow out of the domestic loop.',
        },
        {
          term: 'Leakage',
          def: 'A flow of income out of the inner loop — savings, taxes and imports — income received but not passed on as spending on domestic output.',
        },
        {
          term: 'Injection',
          def: 'A flow of income into the loop from outside the consumption stream — investment, government spending and exports.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the circular-flow model, households are sellers in the factor market and buyers in the goods market. Firms are:',
          options: [
            'sellers in both markets',
            'buyers in both markets',
            'buyers in the factor market and sellers in the goods market',
            'sellers in the factor market and buyers in the goods market',
          ],
          answer: 2,
          explain: 'Firms buy the factor services that households supply and sell the goods and services that households buy, so each agent is a seller in one market and a buyer in the other. The other options either give an agent the same role in both markets or swap the two roles.',
        },
        {
          q: 'Which of the following is a money flow?',
          options: [
            'A cook\'s labour supplied to a restaurant',
            'A meal delivered to a customer',
            'Wages paid for a week of work',
            'Flour delivered to a bakery',
          ],
          answer: 2,
          explain: 'Wages are a payment moving from the firm to the household — a money flow. The labour, the meal and the flour are real flows of services or goods; each of them is matched by a payment moving in the opposite direction.',
        },
        {
          q: 'In the simple economy, total spending, total income and the value of output are:',
          options: [
            'three unrelated numbers that usually differ',
            'equal, because they record the same transactions from three sides',
            'equal only in years with no saving and no taxes',
            'a behavioural law that can fail in a recession',
          ],
          answer: 1,
          explain: 'Output valued at market prices is paid out as factor income and spent on the output, so the three totals are one number recorded from three sides. The third option confuses the simplifying assumptions of the simple model with a condition that the identity needs, and the fourth confuses an identity, which cannot fail, with a behavioural law, which can.',
        },
        {
          q: 'Which of the following is a leakage from the circular flow?',
          options: ['Investment', 'Exports', 'Government spending', 'Savings'],
          answer: 3,
          explain: 'Saving is income received but not passed on as spending, so it leaks out of the inner loop. Investment, government spending and exports are injections — flows that add spending to the loop from outside the consumption stream.',
        },
        {
          q: 'A pension paid by the government to a retired household is:',
          options: [
            'government spending on goods and services, and therefore an injection',
            'a transfer payment: income for the household with no good or service delivered in return',
            'a tax on firms',
            'part of investment',
          ],
          answer: 1,
          explain: 'A transfer rearranges income without a delivery: the government pays it out of its revenue and receives no current good or service in return, so it is not counted as government purchases. Government spending means purchases of goods and services, which is a different flow, and the pension is neither a tax nor investment.',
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
              q: 'Classify each of these flows as real or money, and state its direction: (i) a cook\'s labour supplied to a restaurant; (ii) the restaurant\'s wage payment; (iii) a meal delivered to a customer; (iv) the customer\'s payment at the counter.',
              solution: [
                'Take the labour: a factor service supplied by a household to a firm — a real flow from households to firms.',
                'Take the wage: a payment for that service, moving from the firm to the household — a money flow.',
                'Take the meal: a good delivered by the firm to the customer — a real flow from firms to households.',
                'Take the payment at the counter: consumption expenditure moving from households to firms — a money flow.',
                'Hence (i) and (iii) are real flows and (ii) and (iv) are money flows, and each real flow is matched by a money flow in the opposite direction.',
              ],
              answer: '(i) real, households to firms; (ii) money, firms to households; (iii) real, firms to households; (iv) money, households to firms.',
            },
            {
              q: 'An economy produces 200 chairs, each sold for ₹150. Firms pay wages of ₹18,000, rent of ₹6,000, interest of ₹3,000 and profit of ₹3,000, and households spend all their income on the chairs. Show that output, income and spending are equal.',
              solution: [
                'Value the output: $200 \\times 150 = 30{,}000$ rupees.',
                'Add the factor payments: $18{,}000 + 6{,}000 + 3{,}000 + 3{,}000 = 30{,}000$ rupees, which is the households\' total income.',
                'Check the spending: households spend all ₹30,000 on the 200 chairs, so consumption expenditure is ₹30,000 and becomes the firms\' revenue.',
                'Hence output = income = spending = ₹30,000: three recordings of the same transactions.',
              ],
              answer: 'Output, income and spending each equal ₹30,000.',
            },
            {
              q: 'Suppose savings are ₹400, taxes are ₹300 and imports are ₹200, while investment is ₹350, government spending is ₹450 and exports are ₹100. Compute total leakages and total injections, and state whether they balance.',
              solution: [
                'Split the leakages: $400 + 300 + 200 = 900$ rupees.',
                'Split the injections: $350 + 450 + 100 = 900$ rupees.',
                'Compare the totals: the two sums are equal.',
                'Hence leakages and injections balance at ₹900 in this first-pass economy.',
              ],
              answer: 'Leakages of ₹900 equal injections of ₹900; they balance.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'In an economy, consumption is ₹800, investment is ₹150, government spending is ₹200, exports are ₹90 and imports are ₹40. Compute total income from the spending side, and check that the income side gives the same total when savings are ₹200 and taxes are ₹200.',
              solution: [
                'Take the spending side: $Y = C + I + G + (X - M)$.',
                'Substitute: $Y = 800 + 150 + 200 + (90 - 40) = 1{,}200$ rupees.',
                'Take the income side: income is consumed, saved or paid as taxes, so $Y = C + S + T$.',
                'Substitute: $Y = 800 + 200 + 200 = 1{,}200$ rupees.',
                'Hence both sides give ₹1,200, and the identity holds.',
              ],
              answer: '₹1,200 from both the spending side and the income side.',
            },
            {
              q: 'Explain, using the extended diagram, why a scholarship paid to a student is a transfer and not government spending, and why it still raises the student\'s income.',
              solution: [
                'Take the definitions: government spending means purchases of goods and services, while a transfer is a payment for which the government receives no good or service in return.',
                'Check the scholarship against them: it buys nothing from the student, so it is a transfer.',
                'Compare with a road built for the government by a construction firm: the road is a delivery, so that payment is government spending.',
                'Hence the scholarship enters the loop as income for the household without a matching delivery — a transfer payment, not part of government purchases.',
              ],
              answer: 'A scholarship is a transfer: income for the household with no delivery in return, unlike government purchases of goods and services.',
            },
            {
              q: 'Exports are ₹120 and imports are ₹80; consumption is ₹600, investment is ₹100 and government spending is ₹150. (a) Compute net exports and total income. (b) If taxes are ₹100, what must savings be for the income side to give the same total?',
              solution: [
                'Take net exports: $X - M = 120 - 80 = 40$ rupees.',
                'Add the spending side: $Y = 600 + 100 + 150 + 40 = 890$ rupees.',
                'Take the income side: $Y = C + S + T$, so $890 = 600 + S + 100$.',
                'Solve: $S = 890 - 700 = 190$ rupees.',
                'Hence savings must be ₹190 for the two sides to agree — and they must agree, because they record the same income.',
              ],
              answer: '(a) Net exports ₹40 and income ₹890; (b) savings ₹190.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'thinking-like-an-economist',
  title: 'Thinking Like an Economist',
  summary:
    'The model craft: assumptions as simplifications told honestly; the production-possibility frontier read as scarcity\u2019s geometry — points within, on and beyond; marginal analysis as the economist\u2019s method; and the circular-flow map\u2019s first pass.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
