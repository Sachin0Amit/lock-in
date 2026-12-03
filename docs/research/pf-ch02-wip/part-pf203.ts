import type { Lesson } from '../../../src/data/library/types'

const cC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fC = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2CTxt = (x: number, y: number, s: string, size = 13, color = cC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fC}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2CLine = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2CCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2CArrow = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.5): string =>
  pf2CLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf203: Lesson = {
  id: 'pf-significant-figures',
  number: '2.3',
  title: 'Significant Figures',
  concepts: ['significant figures', 'rounding off', 'arithmetic with significant figures', 'least count', 'exact numbers', 'order of magnitude'],
  objectives: [
    'Count the significant figures of any measured value, giving captive, leading and trailing zeros their proper treatment',
    'Round a computed result honestly, using the round-half-up convention and guard digits through intermediate work',
    'Apply the two arithmetic gates: fewest significant figures for multiplication and division, fewest decimal places for addition and subtraction',
    'Recognise exact numbers and least count, and state the order of magnitude of a value using the square-root-of-ten midpoint',
  ],
  sources: ['ncert-keph101-units', 'libretexts-sig-figs'],
  blocks: [
    // ---------------- What Makes a Digit Significant ----------------
    { kind: 'heading', text: 'What Makes a Digit Significant' },
    { kind: 'para', text: 'Write down a measurement and you write down two different kinds of digit at once. Suppose an instrument hands you the reading $0.02015\\ \\text{m}$. Six digits and a decimal point appear on the page, yet they are not equal citizens. The 2 reports that the world truly committed to a value: the scale went past two hundredths of a metre and did not reach three. The 0 trapped between the 2 and the 1 reports that the scale passed squarely across a division mark — something genuinely happened there. The final 5 reports the observer\u2019s best judgement of a fraction between divisions, the estimated digit with which every careful measurement ends. And the two zeros in front report nothing about the object at all: they exist only to push the informative digits into the thousandths column, exactly as scaffolding exists to hold a slab while the concrete sets. A significant figure is a digit of the first kind only — a digit that carries real information about the size of the measured quantity. Learning to count those digits, and to refuse to count the scaffolding, is the first skill of this lesson, and every calculation in the rest of this book stands on it.' },
    { kind: 'para', text: 'The distinction exists because instruments have limits. Every scale has a finest division — its least count — and no reading can honestly carry information finer than that division. A stopwatch read to the tenth of a second can deliver $50.0\\ \\text{s}$; it cannot certify the hundredths digit, because nothing on its face speaks in hundredths. A metre rule divided into millimetres can certify a length to about a millimetre, and no further, however sharp your eyes. The least count is thus visible in the digit count itself: readings from a millimetre rule end at the millimetre digit, readings from a tenth-of-a-second stopwatch end at the tenth-of-a-second digit, and a claimed digit beyond that ending is borrowed, not owned. The number of significant figures you may write is therefore fixed by what the instrument actually resolved: writing more is a claim without collateral, and writing fewer throws away information that was honestly paid for. By convention, the last significant digit of a careful reading is the estimated one, interpolated between divisions, which is why an honest reading ends exactly where estimation ends. This is why the count of significant figures is best read as the reading\u2019s information content. When two laboratories report the same quantity to different numbers of significant figures, they are not disagreeing about arithmetic; they are quietly reporting different instruments, or different care, and the count is the confession.' },
    { kind: 'para', text: 'Walk through $0.02015\\ \\text{m}$ digit by digit, because this one number contains every rule of the lesson. The zero before the decimal point and the zero just after it are leading zeros: placeholders that locate the decimal point and never count. The 2 counts, because it is nonzero. The next zero counts as well — it sits captive between the 2 and the 1, pinned on both sides, so the scale genuinely crossed a division there. The 1 counts. The trailing 5 counts too, as the observer\u2019s estimated final digit, and it does double duty: whenever the reading must be shortened, that 5 is the decider. The reading therefore carries 4 significant figures in all. Rounded to 3 significant figures, the decision falls to the trailing 5 — it lifts the kept 1 up to a 2, and the reading becomes $0.0202\\ \\text{m}$. The figure below dissects exactly this anatomy, with every digit coloured by the job it performs and a legend to keep the colours honest.' },
    { kind: 'figure', caption: 'Anatomy of the measurement 0.02015 m: leading zeros struck through as placeholders, the significant 2, 0 and 1 boxed, and the trailing 5 acting as the rounding decider.', svg: pf2CSvg(640, 300, 'Anatomy of the measurement 0.02015 m with digits colour-coded by role', [
      pf2CTxt(320, 28, 'Anatomy of a Measurement', 17, cC.tealInk, 'middle', '700'),
      pf2CTxt(320, 50, 'each digit of 0.02015 m, colour-coded by its job', 12, cC.ink),
      pf2CTxt(210, 78, 'leading zeros', 11.5, cC.red),
      pf2CTxt(210, 94, 'never count', 10.5, cC.red),
      pf2CTxt(340, 78, 'significant digits', 11.5, cC.tealInk),
      pf2CTxt(340, 94, 'carry the information', 10.5, cC.tealInk),
      pf2CTxt(500, 78, 'decider', 11.5, cC.amber),
      pf2CTxt(500, 94, 'sets the rounding', 10.5, cC.amber),
      pf2CArrow(175, 100, 175, 118, cC.red, 2),
      pf2CArrow(245, 100, 245, 118, cC.red, 2),
      pf2CArrow(340, 100, 340, 118, cC.tealInk, 2),
      pf2CArrow(492, 100, 438, 118, cC.amber, 2),
      pf2CBox(274, 122, 42, 58, cC.panel, cC.tealInk, 6),
      pf2CBox(319, 122, 42, 58, cC.panel, cC.tealInk, 6),
      pf2CBox(364, 122, 42, 58, cC.panel, cC.tealInk, 6),
      pf2CBox(409, 122, 42, 58, cC.panel2, cC.amber, 6),
      pf2CTxt(175, 168, '0', 46, cC.red, 'middle', '700'),
      pf2CTxt(210, 168, '.', 46, cC.ink, 'middle', '700'),
      pf2CTxt(245, 168, '0', 46, cC.red, 'middle', '700'),
      pf2CTxt(295, 168, '2', 46, cC.tealInk, 'middle', '700'),
      pf2CTxt(340, 168, '0', 46, cC.tealInk, 'middle', '700'),
      pf2CTxt(385, 168, '1', 46, cC.tealInk, 'middle', '700'),
      pf2CTxt(430, 168, '5', 46, cC.amber, 'middle', '700'),
      pf2CTxt(474, 168, 'm', 20, cC.ink),
      pf2CLine(160, 152, 190, 152, cC.red, 3),
      pf2CLine(230, 152, 260, 152, cC.red, 3),
      pf2CLine(272, 200, 408, 200, cC.tealInk, 2),
      pf2CLine(272, 200, 272, 207, cC.tealInk, 2),
      pf2CLine(408, 200, 408, 207, cC.tealInk, 2),
      pf2CTxt(340, 228, 'kept to 3 sf: 0.0201', 11.5, cC.tealInk),
      pf2CArrow(430, 186, 430, 238, cC.amber, 2),
      pf2CTxt(430, 250, 'the 5 lifts the kept 1 to a 2: 0.0202', 11.5, cC.amber),
      pf2CCircle(38, 274, 8, cC.paper, cC.red, 2),
      pf2CLine(30, 274, 46, 274, cC.red, 2),
      pf2CTxt(54, 278, 'placeholder (never counts)', 10.5, cC.ink, 'start'),
      pf2CCircle(240, 274, 8, cC.panel, cC.tealInk, 2),
      pf2CTxt(256, 278, 'significant (information)', 10.5, cC.ink, 'start'),
      pf2CCircle(428, 274, 8, cC.panel2, cC.amber, 2),
      pf2CTxt(444, 278, 'decider (sets rounding)', 10.5, cC.ink, 'start'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Significant figures, defined', text: 'The significant figures of a measured value are the digits that carry real measurement information: every nonzero digit, every captive zero between nonzero digits, and every trailing zero written after a decimal point. Leading zeros never qualify — they only position the decimal point. The count of significant figures states how much information the reading honestly contains, and no later arithmetic can increase that count; it can only preserve it or destroy it. These counting rules are conventions, shared by every laboratory and every examination board, and that sharedness is precisely what makes the count a currency of trust between strangers.' },

    // ---------------- The Four Counting Rules ----------------
    { kind: 'heading', text: 'The Four Counting Rules' },
    { kind: 'para', text: 'The counting rules compress into four sentences, and the first two are the friendly ones. Rule one: every nonzero digit is significant, always, in any position — a 7 in the last column is as good as a 7 in the first. Rule two: a captive zero, a zero trapped between nonzero digits, is significant, because being pinned on both sides leaves it no freedom. The classic case is $1.005$: the two zeros sit between the 1 and the 5, so all four digits count, and the value carries 4 significant figures. A captive zero is a measurement, not a filler — the scale had to land on that zero, and the digit records that it did. You will meet $1.005$ again in this lesson\u2019s multiplication chain, where it works as a 4-significant-figure factor, and the count you fix now is the count the arithmetic will obey later. Notice the contrast with rule three: the same zero that never counts at the front of a number counts fully in the middle of it — position, not identity, is what decides. Students who drop captive zeros are not rounding; they are deleting recorded observations, and no gate of this lesson will restore what they have deleted.' },
    { kind: 'para', text: 'Rule three: leading zeros are never significant. In $0.0201$, the zero before the decimal point and the zero just after it exist purely to say how small the number is — they are place value doing its job, not measurement doing its job. Counting starts at the first nonzero digit, so $0.0201$ carries 3 significant figures: the 2, the captive 0 and the 1. The test is always the same: strike out a leading zero and the number\u2019s size is unchanged — $0.0201$ and $2.01 \\times 10^{-2}$ are the same quantity — which is the signature of a placeholder. Rule four: trailing zeros written after a decimal point are significant. A record of $2.500$ claims 4 significant figures, because nobody writes those last two zeros unless an instrument backed them; a balance that resolved only hundredths would report 2.50 and stop. The decimal point is the flag that says the trailing zeros were earned, and its absence changes everything, as the next paragraph confesses.' },
    { kind: 'para', text: 'The one dangerous case is the trailing zero with no decimal point at all. A length recorded as 2500 could carry two, three or four significant figures, and the digits alone cannot tell you which — the zeros might be information or they might be padding, and the page keeps its secret. The cure is scientific notation, which never lies about its own precision: $2.5 \\times 10^{3}$ says two significant figures, $2.500 \\times 10^{3}$ says four, and any reader can count the claim at a glance. This is one of the quiet services of the notation you met in chapter 1 — beyond compressing numbers, it makes their honesty legible. The practical habit for every case is the same: start counting at the first nonzero digit, stop at the last digit the measurement supports, and treat everything before that first nonzero as scaffolding. Say the count out loud once when you meet a new number; the two arithmetic gates ahead will ask you for it, and the five terms below fix the vocabulary they will use.' },
    { kind: 'terms', items: [
      { term: 'Significant figures', def: 'The digits of a measured value that carry real measurement information: every nonzero digit, every captive zero, and every trailing zero after a decimal point; leading zeros never qualify, and no arithmetic can raise the count.' },
      { term: 'Captive zero', def: 'A zero trapped between nonzero digits, as in $1.005$; always significant, because the scale had to land on it.' },
      { term: 'Leading zero', def: 'A zero that only positions the decimal point, as in $0.0201$; never significant — counting starts at the first nonzero digit.' },
      { term: 'Exact number', def: 'A number with no uncertainty: a counted total such as 25 oscillations, or a defined conversion such as 1 in = 2.54 cm. It carries unlimited significant figures and never limits a calculation.' },
      { term: 'Least count', def: 'The smallest division an instrument can show; the finest information a reading can honestly carry, and therefore the hard bound on its significant figures.' },
    ] },

    // ---------------- Rounding Off Honestly ----------------
    { kind: 'heading', text: 'Rounding Off Honestly' },
    { kind: 'para', text: 'Rounding has one rule and it is entirely local: the digit immediately to the right of the last digit you keep decides everything. If the decider is 5 or above, the last kept digit rises by one; if it is below 5, the kept digit stands and the tail is dropped. The exact tie — a decider that is precisely 5 with nothing behind it — is broken upward in this book, the convention called rounding half up. A fixed convention matters more than it seems: a tie must be broken the same way every time, or two equally careful workers would report different answers from identical data, and the difference would be pure convention masquerading as measurement. Notice, finally, what the rule never consults: the size of the number, the unit it wears, or how tidy the answer would look. Only the decider speaks, and it says one word — up, or stay. Two quick rehearsals fix the rule: in $4.25517$ the fourth figure is kept and the 1 behind it lets the last 5 stand, while the trailing 5 of $0.02015$ lifts the kept 1 to a 2 — a decider of 1 stays, a decider of 5 climbs. Rounding is not a confession of failure; it is the final act of honesty in a computation, the moment the answer agrees to claim no more than its inputs can back.' },
    { kind: 'para', text: 'The second half of honest rounding concerns when to round, and the answer is: once, at the very end. Intermediate results should carry at least one guard digit — an extra digit beyond what the final answer will keep — so that the small shavings of early rounding cannot accumulate into a wrong last digit. Every premature rounding is a tiny error loaned to the next step, and a chain of calculations compounds those loans the way a bank compounds interest. In the multiplication example below, the intermediate product $4.25517$ rides whole through the second step even though the final answer will keep only three figures; that discipline costs nothing and buys insurance. Guard digits also keep your work auditable: anyone re-checking the chain sees the same raw numbers you saw, not numbers already bent by your rounding. Round the guards away only when the final result is on the table, and round exactly once.' },
    { kind: 'example', title: 'Rounding 0.0855289 to three significant figures', steps: [
      'Take $0.0855289$ and count from the first nonzero digit: the significant digits run 8, 5, 5 — so three figures keep $0.0855$, and the 289 behind them waits to be judged.',
      'Check the decider: the digit just past the cut is 2, which is below 5.',
      'So, the last kept 5 stands, no carry crosses the cut, and the tail drops away.',
      'Hence $0.0855289$ rounded to 3 significant figures is $0.0855$ — the same cut the multiplication example below will need.',
    ], answer: '$0.0855$' },

    // ---------------- Multiplication and Division ----------------
    { kind: 'heading', text: 'Multiplication and Division' },
    { kind: 'para', text: 'Multiplication and division pass through the first arithmetic gate: the result keeps the number of significant figures of the factor that has the fewest. The reason is that a chain is never stronger than its weakest link. When a 4-significant-figure length multiplies a 3-significant-figure width, the product cannot know more than 3 significant figures, because the cruder factor\u2019s unknown next digit — the place where its information ran out — infects every digit of the product beyond the third. Division obeys the same gate from the other side: divide a 4-significant-figure distance by a 3-significant-figure time and the speed keeps 3. Certainty in a chain behaves like water in a pipe: the narrowest section sets the flow, no matter how wide the rest. This gate answers the question students ask most often here — why did the calculator\u2019s eight digits collapse to three? The calculator is not wrong; it is reporting exact arithmetic on numbers whose information ran out three digits earlier. What the gate takes away, no later step can restore, and what it leaves, no later step needs to justify. Notice, too, what the gate does not do: it never rounds for you — it tells you where to round, and the rounding rules of the previous section finish the job.' },
    { kind: 'para', text: 'The working discipline follows directly. Count the significant figures of every factor before you multiply: if you count afterwards, you will be tempted to round the raw product to whatever looks reasonable, and reasonable is not a rule. Carry guard digits through the intermediate products, apply the gate exactly once at the end, and attach the unit to the survivor. The worked example below runs the full chain for a thin metal sheet measured at $4.234\\ \\text{m}$ by $1.005\\ \\text{m}$ by $0.0201\\ \\text{m}$, and the flowchart that follows it sets the lesson\u2019s two gates side by side — the multiplication gate you have just met, and the addition gate waiting in the next section. Keep that flowchart in mind for every computation in the rest of this chapter: deciding which gate you are standing at is half the battle, and looking at the operation symbols is the whole of the decision.' },
    { kind: 'example', title: 'The volume of a thin metal sheet', steps: [
      'Split the factors and count first: $4.234$ carries 4 significant figures, $1.005$ carries 4, and $0.0201$ carries only 3.',
      'Take the first pair with a guard digit riding along: $4.234 \\times 1.005 = 4.25517$, kept unrounded.',
      'Now, carry it whole into the last step: $4.25517 \\times 0.0201 = 0.0855289$.',
      'Check the gate: multiplication keeps the fewest significant figures of its factors, so the 3 of $0.0201$ decides.',
      'Hence the volume is $0.0855\\ \\text{m}^{3}$ — rounded once, at the end, to 3 significant figures.',
    ], answer: '$V = 0.0855\\ \\text{m}^{3}$ (3 significant figures)' },
    { kind: 'figure', caption: 'The two arithmetic gates: multiplication and division keep the fewest significant figures of the factors (worked to 0.0855), while addition and subtraction keep the fewest decimal places of the terms (worked to 10.00).', svg: pf2CSvg(640, 340, 'Flowchart of the two arithmetic gates with worked examples 0.0855 and 10.00', [
      pf2CTxt(320, 26, 'The Two Arithmetic Gates', 16, cC.tealInk, 'middle', '700'),
      pf2CTxt(320, 46, 'which rule governs your result?', 12, cC.ink),
      pf2CBox(190, 60, 260, 38, cC.panel, cC.tealInk, 8),
      pf2CTxt(320, 84, 'measured numbers combined', 12, cC.ink),
      pf2CArrow(268, 98, 175, 126, cC.tealInk, 2),
      pf2CArrow(372, 98, 465, 126, cC.amber, 2),
      pf2CBox(45, 130, 240, 72, cC.panel, cC.tealInk, 8),
      pf2CTxt(165, 154, 'MULTIPLY or DIVIDE', 12.5, cC.tealInk, 'middle', '700'),
      pf2CTxt(165, 174, 'fewest significant figures wins', 11, cC.ink),
      pf2CTxt(165, 192, 'the weakest factor decides', 10.5, cC.ink),
      pf2CBox(355, 130, 240, 72, cC.panel2, cC.amber, 8),
      pf2CTxt(475, 154, 'ADD or SUBTRACT', 12.5, cC.amber, 'middle', '700'),
      pf2CTxt(475, 174, 'fewest decimal places wins', 11, cC.ink),
      pf2CTxt(475, 192, 'the crudest column decides', 10.5, cC.ink),
      pf2CArrow(165, 202, 165, 220, cC.tealInk, 2),
      pf2CArrow(475, 202, 475, 220, cC.amber, 2),
      pf2CBox(45, 224, 240, 70, cC.paper, cC.tealInk, 8),
      pf2CTxt(165, 246, '4.234 × 1.005 × 0.0201 = 0.0855289', 10.5, cC.ink),
      pf2CTxt(165, 263, 'factors carry 4, 4 and 3 sf', 10.5, cC.ink),
      pf2CTxt(165, 282, 'kept to 3 sf: 0.0855', 11.5, cC.tealInk, 'middle', '700'),
      pf2CBox(355, 224, 240, 70, cC.paper, cC.amber, 8),
      pf2CTxt(475, 246, '9.99 + 0.0099 = 9.9999', 10.5, cC.ink),
      pf2CTxt(475, 263, 'terms carry 2 dp and 4 dp', 10.5, cC.ink),
      pf2CTxt(475, 282, 'kept to 2 dp: 10.00', 11.5, cC.amber, 'middle', '700'),
      pf2CTxt(320, 322, 'exact counts and defined conversions pass through either gate untouched', 10.5, cC.ink),
    ]) },

    // ---------------- Addition and Subtraction ----------------
    { kind: 'heading', text: 'Addition and Subtraction' },
    { kind: 'para', text: 'Addition and subtraction pass through a different gate, and the switch of criterion confuses everyone the first time: sums and differences keep the fewest decimal places of their terms, not the fewest significant figures. The reason is mechanical. Addition stacks numbers in columns — ones over ones, tenths over tenths — and a column can only be as secure as the cruder of the two terms that feed it. Add the measured values $953$ and $0.324$: the first is secure only to the ones place, the second reaches to thousandths, and the sum is therefore secure only to the ones place. The raw arithmetic gives $953.324$, but the honest sum is $953$ — the thousandths information dies in the union, because one parent could not match it. Where multiplication asks how many digits you may keep, addition asks how far right the trustworthy columns reach. The gates sound alike and measure different things, which is exactly why the flowchart keeps them apart.' },
    { kind: 'para', text: 'The column picture makes the rule visible, and it is worth drawing once by hand. Set $9.99 + 0.0099$ with the decimal points aligned: the hundredths column is the last column both terms secure, so the cut falls there. The raw sum is $9.9999$, and rounding at the cut sends a carry rippling left — the hundredths 9 rises, overflows into the ones column, and the result lands on $10.00$. Notice something remarkable on the way: the terms carried 3 and 2 significant figures, yet the sum carries 4. Addition can create significant figures through carrying, because carrying slides value leftward into columns that were already secure. What addition never creates is decimal places beyond the cut. That is why $10.00$ is a four-significant-figure statement of a two-decimal-place fact — both counts are true at once, and each answers its own question. The two gates of the flowchart therefore measure different things — one counts digits, the other counts columns — and knowing which gate you face is the entire skill.' },
    { kind: 'para', text: 'Subtraction is the gate\u2019s dangerous twin, because it runs the column machinery backwards. When two measured numbers are close, their agreeing leading digits cancel, and the difference is left with almost no significant figures — the subtraction has destroyed certainty that both readings honestly carried. The second example below subtracts $307.0$ from $307.52$: five and four significant figures go in, the leading 307 of each cancels against the other, and what survives is the tail alone. Two clean numbers produced an answer with two significant figures. Whenever a difference is small compared with the numbers that produced it, expect this damage; whenever you can, measure the small quantity directly instead of constructing it by subtraction, because a direct measurement keeps the certainty that subtraction burns.' },
    { kind: 'example', title: 'Adding two lengths of different precision', steps: [
      'Split the rule: addition keeps the fewest decimal places of its terms.',
      'Take the terms: $9.99\\ \\text{m}$ is secure to 2 decimal places, while $0.0099\\ \\text{m}$ reaches 4.',
      'Now, add with the points aligned: $9.99 + 0.0099 = 9.9999$, and cut at the hundredths column.',
      'Hence the honest sum is $10.00\\ \\text{m}$ — the waiting 9 carries the sum up, and the two decimal places survive the carry.',
    ], answer: '$10.00\\ \\text{m}$ (2 decimal places)' },
    { kind: 'example', title: 'Subtracting two close readings', steps: [
      'Take the readings: $307.52$ carries 5 significant figures and $307.0$ carries 4.',
      'Now, subtract: $307.52 - 307.0 = 0.52$.',
      'Check the damage: the leading 307 of each number cancels against the other, and only the tail survives.',
      'Hence the difference keeps just 2 significant figures — three figures of certainty went in and never came out.',
    ], answer: '$0.52$ (2 significant figures survive the cancellation)' },
    { kind: 'callout', tone: 'warn', title: 'Subtraction destroys certainty', text: 'Never trust the many digits of a small difference between two large measured numbers. In this lesson\u2019s example, $307.52$ minus $307.0$ left only $0.52$: the cancellation of the shared 307 erased most of the information both readings carried. The professional defences are to measure the small quantity directly, to make one of the two inputs exact, or to carry more digits in the parents than you need in the difference. Lesson 2.4 turns this warning into a formula when error propagation arrives.' },

    // ---------------- Exact Numbers Break the Rules ----------------
    { kind: 'heading', text: 'Exact Numbers Break the Rules' },
    { kind: 'para', text: 'Every rule of this lesson has an escape hatch, and it is the most useful one in the toolbox: exact numbers pass through both gates untouched. An exact number carries no uncertainty, and therefore carries unlimited significant figures. Counting is the purest source: 25 complete oscillations of a pendulum means twenty-five — not twenty-four and a bit — because oscillations are discrete events and the count cannot land between them. Definitions are the second source: the conversion 1 in = 2.54 cm is fixed by decree, so its 2.54 is infinitely precise, in whichever direction you use it. Divide a measured $50.0\\ \\text{s}$ by an exact count of 25 oscillations and the period is $2.00\\ \\text{s}$: the count diluted nothing, and the answer inherits the three significant figures of the time reading alone. The stopwatch\u2019s tenth-of-a-second least count, met in the first section, is the quiet sponsor of every one of those three figures. In the language of the gates, an exact number is not a narrow section of the pipe — it is not a section of the pipe at all.' },
    { kind: 'para', text: 'Telling exact from measured is a habit of attention rather than mathematics. Counted totals of discrete things are exact — 25 oscillations, the 60 seconds in a minute, the 100 centimetres in a metre. Defined equivalences are exact — the 2.54 of the inch conversion, and every pure number inside a formula, such as the one-half in kinetic energy. Everything an instrument hands you is measured, however confident it looks: a stopwatch reading, a balance reading, a thermometer reading. The examination-facing consequence deserves emphasis: when a numerical-value question divides a measurement by a count, the count is not the weak link, and the answer\u2019s precision is set by the measurement alone. Misreading an exact count as a measured 2-significant-figure number, then rounding a good answer down to match it, is among the most common precision errors in timed papers — and among the cheapest to avoid.' },

    // ---------------- Order of Magnitude Again ----------------
    { kind: 'heading', text: 'Order of Magnitude Again' },
    { kind: 'para', text: 'Chapter 1 placed every quantity on a ladder and counted decades; this lesson now sharpens what counting a decade means. The order of magnitude of a value is the nearest power of ten — but nearest in what sense? A decade runs from $10^{n}$ to $10^{n+1}$, and its halfway point feels like it should be the mantissa 5, halfway along in ordinary arithmetic. That instinct is wrong, because decades are multiplicative: moving up a ladder means multiplying, and distance on a multiplicative scale is measured by ratio, not by subtraction. A value is genuinely halfway between $10^{n}$ and $10^{n+1}$ when its ratio to the two ends is the same, and that condition singles out the geometric mean of 1 and 10 — which is $\\sqrt{10} \\approx 3.1623$. The logarithm confirms it from the other side: the logarithm of $\\sqrt{10}$ is exactly one half, and being halfway up a decade is precisely having a logarithm one half above the bottom.' },
    { kind: 'para', text: 'The midpoint rule follows at once. Write a value as $a \\times 10^{n}$; if the mantissa $a$ lies below $3.1623$, the value sits in the lower half of its decade and its order of magnitude is $10^{n}$; if $a$ reaches or passes $3.1623$, the value sits in the upper half and its order of magnitude is $10^{n+1}$. The timescale $4.35 \\times 10^{17}\\ \\text{s}$ is the worked instance: its mantissa 4.35 exceeds the 3.1623 midpoint, so it sits in the upper half of its decade, and its order of magnitude is $10^{18}\\ \\text{s}$. The flip is worth feeling in your hands: a mantissa of 3 stays on its own rung, while a mantissa of 4 climbs to the next. Both sit nearer to 3.1623 than either does to 5, which is why intuition trained on ordinary arithmetic keeps guessing wrong. Order-of-magnitude rounding is simply significant-figure discipline taken to its limit — one digit of information, honestly spent — and the ladders of chapter 1 were quietly using this rule every time they assigned a rung.' },
    { kind: 'callout', tone: 'insight', title: 'One rule, two resolutions', text: 'Significant figures and order of magnitude are the same discipline at different magnifications. Both ask how much you honestly know; both round through a fixed convention — round half up in this lesson, the $\\sqrt{10} \\approx 3.1623$ midpoint on the ladder; and both refuse to let arithmetic manufacture certainty. The ladders of chapter 1 told you which decade you stand in. This lesson tells you how many digits of the address within it you may write.' },

    // ---------------- The Certainty Budget ----------------
    { kind: 'heading', text: 'The Certainty Budget' },
    { kind: 'para', text: 'Think of every measurement as a deposit into a certainty budget, and of the two gates as the spending rules. Multiplication and division spend relative certainty, so the factor with the fewest significant figures sets the ceiling. Addition and subtraction spend aligned certainty, so the term with the crudest decimal column sets the cut. Subtraction burns the budget outright whenever close numbers cancel. Exact numbers are free — they deposit unlimited certainty and withdraw nothing. When a chain mixes operations, the gates apply in the order the operations occur, each stage\u2019s output becoming a new measurement with its own honest count. The lesson\u2019s deepest statement is that no arrangement of arithmetic can raise the total: a chain\u2019s certainty is capped by its weakest measured input, and every digit written beyond that cap is a claim without collateral. The rules are not bureaucracy; they are bookkeeping for honesty. The budget also explains why careful experimenters match their instruments to each other: there is no profit in measuring one edge of a sheet to four figures and another to one, because the one-figure edge spends the entire budget alone.' },
    { kind: 'para', text: 'This budget is also the bridge to the next lesson. Significant figures are the informal version of a formal idea: when a result must carry an explicit uncertainty — a plus-or-minus range — the error rules of lesson 2.4 take over and justify everything this lesson asserted. The fewest-significant-figures gate will reappear as the rule that relative errors add in a product; the fewest-decimal-places gate will reappear as the rule that absolute errors add in a sum; the subtraction warning will reappear as the catastrophic growth of relative error in a small difference. Meanwhile the working habits survive unchanged: count before you compute, carry guard digits, pass the right gate, round exactly once, and never let the unit leave the number. Master those five moves here, and lesson 2.4 will feel like the same subject wearing formal clothes.' },
    { kind: 'callout', tone: 'exam', title: 'How examinations spend this lesson', text: 'Sig-fig arithmetic is a bank of numerical-value questions: JEE Main asks for answers typed to a stated precision, and the marking scheme has no patience for over-claimed digits. Before computing, count the significant figures of every measured input and mark the exact numbers — counts and defined conversions — that limit nothing. Choose the gate before touching the calculator. Then watch the two classic traps: the small difference of large measured numbers, and the needless rounding that follows dividing by an exact count. Keep the $\\sqrt{10} \\approx 3.1623$ midpoint within reach as well — estimation questions live one digit below this lesson and one rung up chapter 1\u2019s ladder.' },

    // ---------------- Quiz ----------------
    { kind: 'quiz', items: [
      {
        q: 'How many significant figures does the measured value $1.005$ carry?',
        options: [
          '3 — the zeros are only placeholders',
          '4 — both captive zeros between the nonzero digits count',
          '2 — zeros in a decimal never count',
          '5 — every digit written in a decimal is significant',
        ],
        answer: 1,
        explain: 'In $1.005$ the two zeros are captive — locked between the nonzero 1 and 5 — so all four digits carry measurement information: 4 significant figures. Only leading zeros are placeholders, which is why $0.0201$ counts just 3, starting at its first nonzero digit. Captive zeros are not decoration; they are measurements the scale genuinely made, and deleting one deletes an observation. The rule is positional, never personal: the identical digit 0 that never counts at the front of $0.0201$ counts fully inside $1.005$.',
      },
      {
        q: 'A student computes $4.234 \\times 1.005 \\times 0.0201 = 0.0855289$ on a calculator. What may honestly be reported?',
        options: [
          '$0.0855$ — the 3-significant-figure factor $0.0201$ sets the cut',
          '$0.0855289$ — every digit the calculator produced',
          '$0.09$ — small numbers need only one significant figure',
          '$0.08553$ — the 4-significant-figure factors set the cut',
        ],
        answer: 0,
        explain: 'Multiplication keeps the fewest significant figures among its factors: $4.234$ and $1.005$ carry 4 each, but $0.0201$ carries only 3, so the product keeps 3. The raw $0.0855289$ rounds to $0.0855$. No factor can lend certainty to a cruder partner, and the smallness of the answer has nothing to do with the count.',
      },
      {
        q: 'The measured lengths $9.99\\ \\text{m}$ and $0.0099\\ \\text{m}$ are added. The honest sum is',
        options: [
          '$9.9999\\ \\text{m}$ — the raw arithmetic, every digit kept',
          '$10.0\\ \\text{m}$ — one decimal place is generous enough',
          '$9.99\\ \\text{m}$ — the small term changes nothing',
          '$10.00\\ \\text{m}$ — two decimal places, set by the $9.99\\ \\text{m}$ term',
        ],
        answer: 3,
        explain: 'Addition keeps the fewest decimal places of its terms: $9.99$ secures 2 while $0.0099$ reaches 4, so the cut falls at the hundredths column. The raw $9.9999$ rounds up with a carry to $10.00$. Keeping $9.9999$ over-claims two columns, while collapsing to $10.0$ or $9.99$ throws away columns that both terms actually secured. And the carry that produced $10.00$ is honest arithmetic, not luck: rounding at a cut frequently sends one ripple left, and the rippled digit still lands inside the secure columns.',
      },
      {
        q: 'The measured values $307.52$ and $307.0$ are subtracted. Which report is honest?',
        options: [
          '$0.5200$ — two precise parents make a precise difference',
          '$0.052$ — the leading zeros shift the decimal point',
          '$0.52$ — the shared 307 cancels and only 2 significant figures survive',
          '$0.6$ — a small difference should be rounded to one digit',
        ],
        answer: 2,
        explain: '$307.52 - 307.0 = 0.52$: the leading 307 cancels, and five and four significant figures in leave only two out — subtraction destroys certainty whenever the measured numbers are close. Padding to $0.5200$ invents digits nobody measured, $0.052$ misplaces the decimal point, and $0.6$ discards honest information the difference still holds. The professional habit is to treat every small difference of large measured numbers as guilty of over-claiming until audited.',
      },
      {
        q: 'By the square-root-of-ten midpoint rule, the order of magnitude of $4.35 \\times 10^{17}\\ \\text{s}$ is',
        options: [
          '$10^{17}\\ \\text{s}$ — the mantissa 4.35 has not reached the next power of ten',
          '$10^{18}\\ \\text{s}$ — the mantissa 4.35 exceeds the 3.1623 midpoint of the decade',
          '$10^{16}\\ \\text{s}$ — order of magnitude rounds the exponent down',
          '$10^{20}\\ \\text{s}$ — the mantissa is added to the exponent',
        ],
        answer: 1,
        explain: 'A decade runs from $10^{17}\\ \\text{s}$ to $10^{18}\\ \\text{s}$, and its geometric midpoint is $\\sqrt{10} \\approx 3.1623$ times the lower bound. The mantissa 4.35 exceeds that midpoint, so the value sits in the upper half of its decade and its order of magnitude is $10^{18}\\ \\text{s}$. The flip happens at 3.1623, not at 5, because decades are multiplicative.',
      },
    ] },

    // ---------------- Exercises ----------------
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Count the significant figures in the measured values $1.005$ and $0.0201$.',
          solution: [
            'Take $1.005$: the 1 and the 5 are nonzero, and the two zeros sit captive between them, so all four digits count.',
            'Now, $0.0201$: the leading zeros only position the decimal point, so counting starts at the 2.',
            'Check: the 2 counts, the zero between the 2 and the 1 is captive and counts, and the 1 counts — three digits.',
            'Hence $1.005$ carries 4 significant figures and $0.0201$ carries 3.',
          ],
          answer: '$1.005$ has 4 significant figures; $0.0201$ has 3',
          figures: [{ caption: 'Digit anatomy of 0.0201: the leading zeros are struck out as placeholders and the three significant digits are boxed.', svg: pf2CSvg(520, 150, 'Digit anatomy of 0.0201 with leading zeros struck and three significant digits boxed', [
            pf2CTxt(260, 24, 'Counting 0.0201', 13, cC.tealInk, 'middle', '700'),
            pf2CTxt(120, 78, '0', 34, cC.red, 'middle', '700'),
            pf2CTxt(150, 78, '.', 34, cC.ink, 'middle', '700'),
            pf2CTxt(180, 78, '0', 34, cC.red, 'middle', '700'),
            pf2CLine(107, 66, 133, 66, cC.red, 3),
            pf2CLine(167, 66, 193, 66, cC.red, 3),
            pf2CBox(224, 46, 34, 44, cC.panel, cC.tealInk, 4),
            pf2CTxt(240, 78, '2', 32, cC.tealInk, 'middle', '700'),
            pf2CBox(274, 46, 34, 44, cC.panel, cC.tealInk, 4),
            pf2CTxt(290, 78, '0', 32, cC.tealInk, 'middle', '700'),
            pf2CBox(324, 46, 34, 44, cC.panel, cC.tealInk, 4),
            pf2CTxt(340, 78, '1', 32, cC.tealInk, 'middle', '700'),
            pf2CTxt(150, 120, 'placeholder', 10.5, cC.red),
            pf2CTxt(240, 120, 'nonzero', 10.5, cC.tealInk),
            pf2CTxt(290, 120, 'captive', 10.5, cC.tealInk),
            pf2CTxt(340, 120, 'nonzero', 10.5, cC.tealInk),
            pf2CBox(405, 54, 84, 44, cC.panel, cC.tealInk, 8),
            pf2CTxt(447, 83, '3 sf', 17, cC.tealInk, 'middle', '700'),
          ]) }],
        },
        {
          q: 'An intermediate product is $4.25517$. Round it to 4 significant figures.',
          solution: [
            'Take $4.25517$: the first four significant digits are 4, 2, 5 and 5, so the cut falls as $4.255$ with 17 waiting behind it.',
            'Check the decider: the next digit is 1, which is below 5.',
            'So, the last kept 5 stands, no carry crosses the cut, and the tail drops.',
            'Hence $4.25517$ to 4 significant figures is $4.255$.',
          ],
          answer: '$4.255$',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Add the measured values 953 and 0.324, and state the honest sum.',
          solution: [
            'Split the rule: sums and differences are governed by decimal places, not significant figures.',
            'Take the terms: 953 is secure only to the ones place (0 decimal places) while 0.324 reaches 3.',
            'Now, add: $953 + 0.324 = 953.324$.',
            'So, the sum must be cut at 0 decimal places — the cruder term decides.',
            'Hence the honest sum is 953; the 0.324 cannot survive a ones-place cut.',
          ],
          answer: '953 (rounded to 0 decimal places)',
        },
        {
          q: 'A wire is recorded once as $2.500\\ \\text{m}$ and once as 2500 mm. How many significant figures does each record claim, and how is the ambiguity removed?',
          solution: [
            'Take $2.500$: the decimal point makes every trailing zero significant, so it claims 4 significant figures.',
            'Now, 2500 without a decimal point: its trailing zeros could be information or padding, and the digits alone cannot say which.',
            'So, remove the ambiguity with scientific notation: $2.500 \\times 10^{3}$ mm claims 4 significant figures exactly.',
            'Check the alternative: $2.5 \\times 10^{3}$ mm would claim only 2 — the notation itself carries the message.',
            'Hence $2.500\\ \\text{m}$ and $2.500 \\times 10^{3}$ mm make the same honest claim, while bare 2500 mm makes none.',
          ],
          answer: '$2.500\\ \\text{m}$ claims 4 significant figures; write 2500 mm as $2.500 \\times 10^{3}$ mm to say so',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A rod of measured length $9.99\\ \\text{m}$ is extended by a measured $0.0099\\ \\text{m}$. State the new length honestly, and explain why $9.9999\\ \\text{m}$ would over-claim.',
          solution: [
            'Split the rule: addition keeps the fewest decimal places of its terms.',
            'Take the terms: $9.99\\ \\text{m}$ is secure to 2 decimal places, $0.0099\\ \\text{m}$ to 4.',
            'Now, add with the points aligned: $9.99 + 0.0099 = 9.9999$.',
            'So, cut at the hundredths column: the waiting 9 carries the sum up to $10.00$.',
            'Hence the new length is $10.00\\ \\text{m}$; writing $9.9999\\ \\text{m}$ would claim two decimal places the $9.99$ term never had.',
          ],
          answer: '$10.00\\ \\text{m}$ (2 decimal places, set by the 9.99 m term)',
          figures: [{ caption: 'Decimal-column alignment for 9.99 + 0.0099: the points line up and the honest cut falls after the hundredths column.', svg: pf2CSvg(520, 196, 'Column addition of 9.99 and 0.0099 aligned at the decimal point with the cut after hundredths', [
            pf2CTxt(260, 26, 'Decimal-place alignment: 9.99 + 0.0099', 13, cC.tealInk, 'middle', '700'),
            pf2CTxt(226, 66, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(250, 66, '.', 22, cC.ink, 'middle', '700'),
            pf2CTxt(274, 66, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(298, 66, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(196, 98, '+', 18, cC.ink, 'middle', '700'),
            pf2CTxt(226, 98, '0', 22, cC.ink, 'middle', '700'),
            pf2CTxt(250, 98, '.', 22, cC.ink, 'middle', '700'),
            pf2CTxt(274, 98, '0', 22, cC.ink, 'middle', '700'),
            pf2CTxt(298, 98, '0', 22, cC.ink, 'middle', '700'),
            pf2CTxt(322, 98, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(346, 98, '9', 22, cC.ink, 'middle', '700'),
            pf2CLine(185, 112, 365, 112, cC.ink, 2.5),
            pf2CTxt(226, 142, '9', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(250, 142, '.', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(274, 142, '9', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(298, 142, '9', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(322, 142, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(346, 142, '9', 22, cC.ink, 'middle', '700'),
            pf2CLine(310, 44, 310, 158, cC.amber, 2.5, '6 5'),
            pf2CTxt(400, 152, 'the 2-dp cut', 10.5, cC.amber, 'middle', '700'),
            pf2CArrow(368, 148, 316, 150, cC.amber, 2),
            pf2CTxt(260, 182, '9.9999 kept to 2 dp: 10.00', 12, cC.tealInk, 'middle', '700'),
          ]) }],
        },
        {
          q: 'A timescale is measured as $4.35 \\times 10^{17}\\ \\text{s}$. Using the square root of ten as the decade midpoint, state its order of magnitude.',
          solution: [
            'Take the mantissa: 4.35, riding in the decade from $10^{17}\\ \\text{s}$ to $10^{18}\\ \\text{s}$.',
            'Check it against the midpoint: $\\sqrt{10} \\approx 3.1623$, the geometric halfway of a decade.',
            'Now, 4.35 exceeds 3.1623, so the value sits in the upper half of its decade.',
            'Hence its order of magnitude is $10^{18}\\ \\text{s}$.',
          ],
          answer: '$10^{18}\\ \\text{s}$ (the mantissa 4.35 sits above the 3.1623 midpoint)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A thin metal sheet measures $4.234\\ \\text{m}$ by $1.005\\ \\text{m}$ by $0.0201\\ \\text{m}$. Compute its volume, keeping guard digits until the very end.',
          solution: [
            'Split the work: multiply the first two factors and resist any urge to round.',
            'Take $4.234 \\times 1.005 = 4.25517$ — the guard digits ride along untouched.',
            'Now, carry it whole: $4.25517 \\times 0.0201 = 0.0855289$.',
            'Check the gate: the factors carry 4, 4 and 3 significant figures, so the fewest — 3 — decides.',
            'Hence the volume is $0.0855\\ \\text{m}^{3}$, rounded once, at the end.',
          ],
          answer: '$0.0855\\ \\text{m}^{3}$ (3 significant figures)',
        },
        {
          q: 'A student subtracts the measured values $307.52$ and $307.0$ and reports the difference as 0.5200. Identify the error, give the honest difference, and state how many significant figures survive.',
          solution: [
            'Take the subtraction: $307.52 - 307.0 = 0.52$ exactly.',
            'Check the report: 0.5200 pads the difference with two zeros that neither reading supports.',
            'So, the honest difference is $0.52$ — and check the toll: 5 significant figures and 4 went in, only 2 came out.',
            'Hence subtraction destroyed the certainty, and the report 0.5200 over-claims by two digits.',
          ],
          answer: '$0.52$; only 2 significant figures survive the cancellation',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A student times 25 complete oscillations of a pendulum on a stopwatch read to the tenth of a second; the total is $50.0\\ \\text{s}$. Find the period per oscillation to the honest precision, and explain why the count does not limit it.',
          solution: [
            'Split the inputs: the count 25 is exact — counting discrete events has no uncertainty — while $50.0\\ \\text{s}$ is a measurement of 3 significant figures.',
            'Take the division: $\\frac{50.0\\ \\text{s}}{25} = 2.00\\ \\text{s}$.',
            'Check the gate: only measured numbers pass through it, and the exact count dilutes nothing.',
            'So, the period inherits the 3 significant figures of the time reading alone.',
            'Hence the period is $2.00\\ \\text{s}$ per oscillation.',
          ],
          answer: '$2.00\\ \\text{s}$ per oscillation (the exact count 25 limits nothing)',
        },
        {
          q: 'Show that the midpoint of a decade — the value equally far in ratio from $10^{n}$ and $10^{n+1}$ — is $\\sqrt{10} \\times 10^{n}$, and confirm the midpoint constant $3.1623$.',
          solution: [
            'Split the demand: a decade is multiplicative, so halfway means equal ratios, not equal steps.',
            'Take the mantissa midpoint $m$ between 1 and 10: it must satisfy $\\frac{m}{1} = \\frac{10}{m}$.',
            'Now, solve: $m^{2} = 10$, so $m = \\sqrt{10} \\approx 3.1623$.',
            'So, any value $a \\times 10^{n}$ with $a$ above 3.1623 is multiplicatively nearer $10^{n+1}$ than $10^{n}$.',
            'Hence the order of magnitude flips at 3.1623, not at 5 — decades are measured by ratio, not by subtraction.',
          ],
          answer: 'The midpoint is $\\sqrt{10} \\times 10^{n} \\approx 3.1623 \\times 10^{n}$, because ratio distances define a decade',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit this report: the volume of a sheet measuring $4.234\\ \\text{m}$ by $1.005\\ \\text{m}$ by $0.0201\\ \\text{m}$ is $0.0855289\\ \\text{m}^{3}$. State what is wrong and produce the honest report.',
          solution: [
            'Split the audit: check the arithmetic first, then the claimed certainty.',
            'Take the arithmetic: $4.234 \\times 1.005 \\times 0.0201 = 0.0855289$ — the raw product is correct.',
            'Check the certainty: the factors carry 4, 4 and 3 significant figures, and the fewest caps the product.',
            'So, the report must pass the multiplication gate: $0.0855289$ to 3 significant figures is $0.0855$.',
            'Hence the honest volume is $0.0855\\ \\text{m}^{3}$; the six-figure version claims certainty no factor can back.',
          ],
          answer: 'Honest volume: $0.0855\\ \\text{m}^{3}$ (3 significant figures) — $0.0855289\\ \\text{m}^{3}$ over-claims',
        },
        {
          q: 'Two students time the same pendulum. Student A counts exactly 25 oscillations against a stopwatch total of $50.0\\ \\text{s}$ and divides; student B times a single oscillation as $2.0\\ \\text{s}$. Compare the certainty each report can claim.',
          solution: [
            'Split the reports: A divides a 3-significant-figure time by an exact count; B reads one swing directly.',
            'Take A: the count 25 is exact, so the gate sees only $50.0\\ \\text{s}$ — the period is $2.00\\ \\text{s}$, 3 significant figures.',
            'Now, B: a single swing read as $2.0\\ \\text{s}$ carries only 2 significant figures, and any reading error sits wholly on that one swing.',
            'So, A spent 25 swings to buy one more significant figure — the same instrument, better bookkeeping.',
            'Hence A reports $2.00\\ \\text{s}$ against B\u2019s $2.0\\ \\text{s}$: counting is free certainty.',
          ],
          answer: 'A: $2.00\\ \\text{s}$ (3 significant figures); B: $2.0\\ \\text{s}$ (2 significant figures)',
        },
      ] },
    ] },
  ],
}
