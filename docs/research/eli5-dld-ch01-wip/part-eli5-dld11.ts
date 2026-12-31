export const blocks11a: Block[] = [
  { kind: 'heading', text: 'The Question the Whole Shelf Answers' },
  { kind: 'para', text: 'Try a tiny game. Look at every computer you have ever touched. Under all the magic, each one is a machine that can tell **two things apart**. Not three things. Not ten things. Two. A wire in a digital circuit sits near the bottom of its voltage range, or near the top. We call the bottom $0$ and the top $1$. That is the whole alphabet - just two letters. Now here is the amazing part. An alphabet of two is enough to write arithmetic, logic, memory, and eventually everything software means. So this chapter asks the first honest question: **why two?** Not why binary arithmetic works (the maths shelf\'s *Arithmetic and Number Systems* settled that long ago). The real question is why a circuit designer, holding one real wire, picks two levels and not ten.' },
  { kind: 'para', text: 'The answer has three parts. All three are about cost. Part one: two levels are the cheapest to tell apart reliably. Part two: every new wire doubles your counting space. Part three: machines built on two levels are small, regular, and fast enough to build by the billion. Each part gets its own section below, and each one comes back in later lessons. The reliability story returns every time we meet a datasheet. The counting ladder returns in lesson 1.2 when we convert between bases. The machinery argument returns in chapter 2, where Boolean algebra turns the two levels into a calculus. Six sibling lessons follow this one - base conversions, complements and signed representation, floating-point, error detection and correction, binary codes and registers, and the analog-versus-digital circuits that carry the signals. Every one of them assumes the choice made here.' },
  { kind: 'para', text: 'One sentence of orientation before the first argument. This is the CS shelf\'s book #2, *Digital Logic Design*, and this chapter is the ground floor for the whole shelf. The two levels named here become the truth tables of chapter 2. They become the flip-flops of chapter 6. They become the registers that hold every program in every later book. When a later book says *the machine remembers your program as bits*, this chapter is what those words mean. The ladder below is the chapter\'s first artifact. Read it slowly: it is the price list of counting space.' },
  { kind: 'table', caption: 'The 2ⁿ ladder. Add one wire, double your combinations. Sixteen wires already address 65,536 states.', head: ['wires n', 'states 2ⁿ'], rows: [
    ['1', '2'], ['2', '4'], ['3', '8'], ['4', '16'], ['5', '32'], ['6', '64'], ['8', '256'], ['10', '1,024'], ['12', '4,096'], ['16', '65,536'],
  ] },
  { kind: 'figure', caption: 'The doubling staircase: ten rungs of the 2ⁿ ladder, from 2 states on one wire to 65,536 states on sixteen. Each rung is one added wire; a longer bar means more states.', svg: cf11LadderSvg() },
  { kind: 'callout', tone: 'insight', title: 'Why a ladder, not a slope', text: 'Counting space in binary never grows slowly - it doubles. Can you guess why that matters? Eight wires hold exactly 256 combinations. No more. No fewer. And the eighth wire is worth as much as the first seven put together. This all-or-nothing growth is why engineers say bit-widths (8-bit, 16-bit, 32-bit) instead of vague sizes: the width IS the capacity, exactly. Lesson 1.3\'s range tables will read the same ladder with signs added.' },

  { kind: 'heading', text: 'What a Signal Costs: the Noise-Margin Argument' },
  { kind: 'para', text: 'A wire\'s voltage is never exactly what the driver intended. Power supplies wobble. Nearby switching currents push noise in. Temperature drifts the transistors. And the receiving gate must still decide: is this a 0 or a 1? Easy question - if the signal sits far from the decision boundary. Hard question - if it sits close. Now split a fixed voltage swing - say 5 volts from rail to rail - into k levels. With $k = 2$, the levels sit 2.5 volts apart. With $k = 10$, each level owns only 0.5 volts of territory. That spacing is the moat the noise must cross before one level gets mistaken for its neighbour. And the ratio between the two moats is always 5:1, no matter the swing: two levels get five times the moat of ten.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — noise margin', text: 'The *noise margin* is the worst-case voltage interval between where a transmitter guarantees its level and where a receiver must decide: the slack a signal can carry of noise and still be read correctly. In a k-level system on a swing of V, the idealized per-level margin falls as $V/k$ - halve the number of levels and you double the margin. In five-year-old words: think of each level as a plate on a long table. Fewer plates means each plate gets more elbow room, and a wobbly hand (the noise) is far less likely to knock one plate onto its neighbour.' },
  { kind: 'para', text: 'How much does a fivefold moat buy? A toy model shows the stakes without pretending to be a datasheet. Pretend the receiver\'s error is Gaussian noise with standard deviation $\\sigma = 0.30$ V around the intended level. Now ask: how often does a sample land across the halfway line into the neighbour\'s territory? That is $\\text{erfc}\\!\\left(\\frac{d/2}{\\sigma\\sqrt{2}}\\right)$ for level spacing $d$. For the two-level system ($d = 2.5$ V) the model gives about $3.1 \\times 10^{-5}$ per reading. For the ten-level system ($d = 0.5$ V) it gives about $0.40$. Four orders of magnitude apart - and the ten-level wire is wrong four times in ten! The model is honest about being a model. Real gates are specified by the margin rules of lesson 1.7, not by erfc. But the conclusion it illustrates is the real one: **reliability does not degrade gently with more levels; it collapses.**' },
  { kind: 'figure', caption: 'The same 5-volt swing spent two ways: two levels own 2.5 volts of spacing each (left); ten levels crowd into 0.5-volt strips (right). The red lines mark the per-level spacing - the territory noise must cross.', svg: cf11MarginsSvg() },
  { kind: 'para', text: 'Read the figure once more with economics in mind. Ten levels on one wire do carry $\\log_2 10 = 3.3219$ bits. So a ten-level machine could use fewer wires for the same state space. That is the honest appeal of the idea - and it is why multi-level signalling later returns inside modern memory interfaces, where the margin can be carefully engineered. But in 1940s hardware, and in every logic family since, the cost that dominated was not wire count. It was whether the reading was correct at speed, at temperature, at tolerance. Two levels won because they leave the most territory around every decision. And territory is exactly what noise eats.' },

  { kind: 'heading', text: 'Counting States: the Ladder That Doubles' },
  { kind: 'para', text: 'Here is the second part of the argument: the ladder itself. One wire, two states. Eight wires, $2^8 = 256$ states. Sixteen wires, $2^{16} = 65{,}536$ - the familiar span of an unsigned 16-bit integer that lesson 1.3 will price with signs added. The ladder grows by doubling, and doubling is fast. Twenty wires reach $2^{20} = 1{,}048{,}576$ (one megabyte of addresses). Thirty-two reach $2^{32} = 4{,}294{,}967{,}296$. Sixty-four reach $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$. Notice: nothing about the growth depends on WHICH two states the wire carries. High/low voltage, magnetized one way or the other, hole present or absent in a card - the two-level alphabet composes all the same.' },
  { kind: 'para', text: 'Now compare honestly with a decimal-symbol wire - a wire that could tell the ten digits 0 through 9 apart. Eight such wires carry $10^8 = 100{,}000{,}000$ combinations, far more than 8 binary wires\' 256. The gap is real. A decimal digit is worth $\\log_2 10 = 3.3219$ binary bits, so three decimal digits carry $9.9658$ bits - which rounds up to 10 bits, and that rounding is the whole story of inefficiency. To hold the same 1,000 combinations as three decimal digits, binary needs 10 bits and uses only 966 of the $2^{10} = 1{,}024$ states (967 through 1,024 are waste). So binary pays about a 6 per cent redundancy tax per three decimal digits. And it happily pays it, because a two-level *reader* is so much cheaper to build than a ten-level one. That trade is the founding trade of digital design.' },
  { kind: 'example', title: 'Illustration 1. Price the same counting space two ways: eight decimal-symbol wires against the binary wires that match them.', steps: [
    'Take the decimal side: 8 wires x 10 states = $10^8 = 100{,}000{,}000$ combinations.',
    'Now, the binary side must match: $2^w \\ge 10^8$ needs $w \\ge 8 \\times \\log_2 10 = 8 \\times 3.3219 = 26.575$ bits, so 27 wires ($2^{27} = 134{,}217{,}728$ states).',
    'So, the redundancy: 27 binary wires carry $134{,}217{,}728$ states for a job needing $100{,}000{,}000$ - about 34 per cent more states than used.',
    'Check the other direction: 8 binary wires carry 256 states; matching that with decimal-symbol wires needs 3 of them ($10^3 = 1{,}000 \\ge 256$), wasting 744 states of 1,000.',
    'Hence neither encoding packs perfectly against the other - decimal digit = 3.3219 bits and binary digit = $\\log_{10} 2 = 0.3010$ decimal digits are both irrational - but the *reader* cost, not the packing waste, is what made two levels the industry\'s choice.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'The trade in one sentence', text: 'Binary spends wires (about 3.322 per decimal digit) to buy certainty - a reader that must only answer "low or high?" instead of "which of ten?" Every later chapter is downstream of that purchase. Chapter 2 builds the algebra of a two-symbol world. Lesson 1.2 shows the two-symbol world quietly compressing itself back into octal and hex for human eyes.' },
]


/**
 * Figure 3 of lesson 1.1 — the 8-bit ADC staircase.
 * Input voltage (x, 0..5 V) against output code (y, 0..255): 256 equal
 * treads of exactly 5 V / 256 = 19.53125 mV (datasheet-rounded 19.531 mV),
 * with the mid-scale riser where the code crosses 127 -> 128 at exactly
 * 2.500 V highlighted and magnified in an inset. Pure computed SVG,
 * house palette, dark-mode safe.
 */
function cf11AdcSvg(): string {
  const X0 = 80, X1 = 620            // x pixels spanning 0 .. 5.5 V
  const Y0 = 355, Y1 = 55            // y pixels spanning code 0 .. 270
  const pxPerV = (X1 - X0) / 5.5
  const pxPerCode = (Y0 - Y1) / 270
  const step = 5 / 256               // volts per code: exactly 19.53125 mV
  const X = (v: number) => X0 + v * pxPerV
  const Y = (c: number) => Y0 - c * pxPerCode
  const f = (n: number) => n.toFixed(1)

  // The staircase: a tread per code, a riser between codes, saturation at 5 V.
  let d = `M ${f(X(0))} ${f(Y(0))}`
  for (let k = 0; k < 255; k++) {
    d += ` H ${f(X((k + 1) * step))} V ${f(Y(k + 1))}`
  }
  d += ` H ${f(X(5))}`

  const xTicks = [0, 1, 2, 3, 4, 5]
  const yTicks = [0, 64, 128, 192, 255]

  const xTickMarks = xTicks
    .map((v) => `<line x1="${f(X(v))}" y1="355" x2="${f(X(v))}" y2="361" stroke="#1e293b" stroke-width="1"/>`)
    .join('')
  const xTickLabels = xTicks
    .map((v) => `<text x="${f(X(v))}" y="373" text-anchor="middle" font-size="12" fill="#64748b" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${v}</text>`)
    .join('')
  const yTickMarks = yTicks
    .map((c) => `<line x1="74" y1="${f(Y(c))}" x2="80" y2="${f(Y(c))}" stroke="#1e293b" stroke-width="1"/>`)
    .join('')
  const yTickLabels = yTicks
    .map((c) => `<text x="70" y="${f(Y(c) + 4)}" text-anchor="end" font-size="12" fill="#64748b">${c}</text>`)
    .join('')

  return `<svg viewBox="0 0 660 415" role="img" aria-label="ADC staircase: 256 output codes over a 5 volt input range, one code per 19.531 millivolts, with the mid-scale 127 to 128 transition magnified" font-family="ui-sans-serif, system-ui, sans-serif">
  <line x1="76" y1="355" x2="622" y2="355" stroke="#1e293b" stroke-width="1.5"/>
  <polygon points="630,355 620,350.5 620,359.5" fill="#1e293b"/>
  <line x1="80" y1="352" x2="80" y2="64" stroke="#1e293b" stroke-width="1.5"/>
  <polygon points="80,56 75.5,66 84.5,66" fill="#1e293b"/>
  ${xTickMarks}${yTickMarks}
  ${xTickLabels}${yTickLabels}
  <path d="${d}" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <text x="352" y="394" text-anchor="middle" font-size="13" fill="#64748b">input voltage (V)</text>
  <text x="30" y="205" text-anchor="middle" font-size="13" fill="#64748b" transform="rotate(-90 30 205)">output code</text>
  <text x="614" y="320" text-anchor="end" font-size="13" fill="#1e293b">256 codes × 19.531 mV ≈ 5 V</text>
  <text x="614" y="338" text-anchor="end" font-size="12" fill="#64748b">code 255 ends at 5.000 V</text>
  <line x1="320.5" y1="206" x2="95" y2="190" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="330.5" y1="206" x2="305" y2="190" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <rect x="320.5" y="206" width="10" height="13.5" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 2"/>
  <circle cx="325.5" cy="213.3" r="4.5" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="328" y1="219.5" x2="333" y2="226" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="334" y="231" font-size="13" fill="#1e293b">2.500 V → code 128</text>
  <rect x="95" y="75" width="210" height="115" rx="6" fill="none" stroke="#64748b" stroke-width="1"/>
  <text x="200" y="92" text-anchor="middle" font-size="12" fill="#64748b">near mid-scale</text>
  <line x1="125" y1="170" x2="125" y2="100" stroke="#1e293b" stroke-width="1"/>
  <line x1="120" y1="170" x2="300" y2="170" stroke="#1e293b" stroke-width="1"/>
  <path d="M 128 158 H 137.5 V 136 H 213 V 114 H 298" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <text x="121" y="140" text-anchor="end" font-size="12" fill="#64748b">127</text>
  <text x="121" y="118" text-anchor="end" font-size="12" fill="#64748b">128</text>
  <text x="213" y="166" text-anchor="middle" font-size="12" fill="#1e293b">2.500 V</text>
  <line x1="213" y1="170" x2="213" y2="173" stroke="#1e293b" stroke-width="1"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="200" y="184" text-anchor="middle" font-size="12" fill="#1e293b">1 step = 19.531 mV</text>
</svg>`
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'From Analog to Digital: the Sampling Idea' },
  {
    kind: 'para',
    text: "Everything a computer ever knows about the world arrives through analog doors. A microphone hands the machine a voltage that glides smoothly. A temperature sensor breathes out a few millivolts that rise and fall with the weather. A radio antenna ends in a waveform holding infinitely many values between any two of its peaks. None of that can sit in a digital register as it arrives. So the machine needs a translator, and the translator is the **analog-to-digital converter**, or **ADC**. Two verbs describe its entire job. First it *samples*: it measures the input at agreed moments and holds each reading still long enough to be judged. Then it *quantizes*: it rounds every held reading to the nearest level on a fixed roster and writes down that level's code, a plain binary number. Sampling decides *when* the machine looks - and how often is its own rich question, one the signal-processing shelf takes up separately. This chapter fixes the other half of the deal. Quantization decides *what alphabet* the answer is written in, and the fineness of that alphabet is this section's whole subject. Two facts about the alphabet are fixed at manufacture. The roster of levels never changes while the machine runs. And every level owns a code - a binary number whose width in bits is the converter's whole ancestry. Keep those two facts apart in your head: levels are the *territory*, codes are the *map* printed on it, and resolution is how far apart the territory's boundary lines sit."
  },
  {
    kind: 'para',
    text: "How fine can the alphabet be? A converter that owns $n$ bits owns $2^n$ levels - the same doubling ladder as the state counts of Section 3, now wearing a measuring instrument's clothes. Spread those levels evenly across a 5 V swing, and the width of one level is called the converter's **resolution**: full-scale swing divided by the number of levels. Four bits buy 16 slices of 312.5 mV each. Eight bits buy 256 slices of 19.531 mV. Twelve bits buy 4,096 slices of 1.221 mV. Sixteen bits buy 65,536 slices of just 76.3 µV. Each bit added to the roster doubles the levels and halves the step - the ladder of Section 1 reappears here as the price list of measurement. Notice, too, what the converter must actually *do* at each level boundary: only decide which side of one line the input is on. That is a noise-margin judgment in the exact sense of Section 2, repeated $2^n$ times across the swing. And keep the promise honest: resolution is a guarantee of fineness, not of correctness. A converter can slice the swing finely and still report systematically biased answers if its comparators are offset - calibration and error specification are a separate conversation that the resolution number alone does not settle. Fineness also has a price in silicon and speed: the wider the roster, the harder the converter works per sample. That is why ordinary machines pair an 8-bit converter with audio and a 12- or 16-bit one with a laboratory sensor, not the other way round."
  },
  {
    kind: 'table',
    caption: 'The resolution ladder over a 5 V swing: one more bit doubles the levels and halves each step.',
    head: ['Converter', 'Levels ($2^n$)', 'Step over 5 V', 'Step in µV'],
    rows: [
      ['4-bit', '16', '312.5 mV', '312,500 µV'],
      ['8-bit', '256', '19.531 mV', '19,531.2 µV'],
      ['12-bit', '4,096', '1.221 mV', '1,220.7 µV'],
      ['16-bit', '65,536', '0.076 mV', '76.3 µV']
    ]
  },
  {
    kind: 'figure',
    caption: 'The 8-bit ADC staircase over a 5 V swing: each of the 256 codes owns one 19.531 mV slice of the input, so the reported code climbs one tread every 19.531 mV and reaches 255 just below 5.000 V. At mid-scale the code steps from 127 to 128 exactly at 2.500 V (128 treads × 19.531 mV = 2.500 V); the inset zooms in on that single riser - one least significant bit wide.',
    svg: cf11AdcSvg()
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk one 8-bit ADC step by hand.',
    steps: [
      "Take the hardware facts: an 8-bit converter watching a 5 V swing offers $2^8 = 256$ levels, so one step measures $5\\,\\text{V} / 256 = 19.531\\,\\text{mV}$ — exactly 19.53125 mV, which datasheets round to 19.531.",
      "So the converter's whole question about any input $v$ becomes: how many whole steps fit below $v$? That count is the reported code, $k = \\lfloor v / 19.53125\\,\\text{mV} \\rfloor$, counting codes from 0.",
      "Now feed the converter a tidy 1.000 V: $1000 / 19.53125 = 51.2$, so exactly 51 whole steps fit underneath, and the converter reports **code 51**.",
      "Check the slice from both sides: code 51 begins at $51 \\times 19.53125 = 996.09$ mV and ends where code 52 begins, at $52 \\times 19.53125 = 1015.63$ mV — and 1.000 V sits inside that window, 3.91 mV above its floor.",
      "Now press the resolution: a second input of 1.010 V lands in the same window ($1010 / 19.53125 = 51.7$), so two real voltages a full 10 mV apart come out as the same code — the converter genuinely cannot tell them apart.",
      "Now scale the same arithmetic to the table's next rung: a 12-bit converter splits the identical swing into $2^{12} = 4096$ levels, and $5000\\,\\text{mV} / 4096 = 1.221\\,\\text{mV}$ per step — one division, same ladder; each rung of four extra bits multiplies the levels by sixteen and divides the step by sixteen.",
      "Hence the honest reading of “19.531 mV resolution”: differences smaller than one step are invisible, round-to-nearest reporting errs by at most half a step (about 9.77 mV here), and the figure's mid-scale landmark follows from the same arithmetic — $128 \\times 19.53125 = 2500.0$ mV, so code 128 begins exactly at 2.500 V."
    ],
    answer: '1.000 V reports code 51; its slice runs 996.09–1015.63 mV and the reading sits 3.91 mV above the slice floor.'
  },
  { kind: 'heading', text: 'Why Engineers Chose Two' },
  {
    kind: 'para',
    text: "Step back from the instruments and look at the choice itself, because it is an economic decision before it is a mathematical one. A circuit that must recognize ten symbols has to hold nine judgment lines inside its swing - Section 2's ten crowded bands at 0.500 V apiece. Every one of those lines is a place where heat, crosstalk, or a tired transistor can shove the value across. A two-level circuit answers a single question with a wide berth around it: is the wire in the low region or the high region? The two regions can sit 2.500 V apart on the very same 5 V swing - the 5:1 spacing advantage. And the illustrative Gaussian sketch of Section 2 put a price tag on it: about a $3.1 \\times 10^{-5}$ chance of misreading a boundary against about 0.40 for the ten-level wire - a factor near 13,092 per boundary, roughly four orders of magnitude. The same thrift buys speed and density. A gate that need only settle into one of two regions, rather than onto one of ten exact values, decides quickly and packs tightly - which is why two-level technology scales to billions of gates on a single chip. It also buys tolerance of ordinary manufacturing slop: components that drift a little still leave the two regions unmistakable, while ten precise bands would drift into each other. Engineers did not choose two because it was elegant. They chose it because reliability is bought with spacing, and spacing is the one commodity a two-level signal owns in abundance."
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Of bits and bytes: naming folklore',
    text: "Two words in this lesson carry stories, and both are best told as folklore — the lore engineers pass along with a shrug where a citation should be. *Bit* is a contraction of *binary digit*, and the contraction is usually credited to John Tukey of Bell Labs, who scribbled it into memoranda in the mid-1940s; the word reached wide daylight through Claude Shannon's 1948 work, where it did its famous duty. *Byte* has the better plot: it is generally attributed to Werner Buchholz at IBM in the mid-1950s, coined for a group of bits handled together as one, and the tale goes that the spelling was bent to *byte* so that no reader would take it as *bite* and chomp a piece off the storage word. As folklore also has it, early bytes were not a fixed width at all — machines of the era served up six-, seven-, and eight-bit bytes — and only later did the eight-bit byte harden into the standard mouthful it is today. Hold the details loosely, as folklore deserves; the durable part is that computing's vocabulary was coined by people naming the very choice this chapter makes: information comes in bits. The same folklore trail even leaves a small change behind: half a byte - four bits - is still called a *nibble*, a pun the field never bothered to correct."
  },
  {
    kind: 'para',
    text: "There is a second dividend, less obvious than the fat moats: two levels are exactly what logic wants. A proposition is true or false. A switch is open or closed. A wire is high or low. With two symbols, the algebra George Boole worked out in the 1840s for reasoning about truth maps onto hardware with no translation loss - every gate becomes a sentence in that algebra, and whole computations become paragraphs of it. Ten symbols would have chained the hardware to base-ten arithmetic: fine for humans with pencils, awkward for transistors asked to hold nine thresholds steady forever. Decimal-geared machines were genuinely built that way in the era before binary won - the experiment whose verdict Section 2's noise-margin numbers explain. So the choice of two is the place where physics and logic shake hands. The hardware picked two levels because they price best. And the mathematics of TRUE and FALSE happened to be waiting there already. That handshake is not a coincidence to be shrugged at; it is the reason a single choice from this lesson can carry every circuit on the rest of the shelf."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Reliability is the business case — and it opens the next door',
    text: "Collect the chapter's argument in one breath. Two levels earn the widest margins: 2.500 V of spacing against 0.500 V, the 5:1 ratio, and - in the illustrative sketch model of Section 2 - boundary misreads made roughly 13,000 times rarer. That reliability compounds. A modern processor commits billions of two-level decisions per second, and the whole scheme works only because each individual decision is easy enough to be almost free of doubt. This is the economic case for digital hardware in miniature, and it is why the principle that binary circuits need only distinguish low from high is a design principle and not a slogan. Best of all, the choice opens a door. If a signal carries just two values, circuits can compute with truth itself, and an algebra of AND, OR, and NOT describes every circuit you will ever meet. Chapter 2, **Boolean Algebra and Logic Gates**, is the next door on the shelf - it takes the two-level signal from this lesson and builds the working language of all digital design on top of it."
  },
  { kind: 'heading', text: 'The Digital Idea in One Table' },
  {
    kind: 'para',
    text: "One table can hold the whole argument of this lesson, and it deserves a slow read, because every row is the same bargain wearing different clothes. The analog-decimal column always buys richness — more symbols per wire, more values per reading, more digits per glance — and always pays in margin: thinner slices, closer boundaries, more fragile decisions. The binary column always pays in symbols — more wires per decimal digit, coarser steps per sample — and collects the dividend: 2.500 V of spacing, misreads pushed away by orders of magnitude, and an algebra that fits the hardware with no translation loss. That trade - levels surrendered, margin earned - is the digital idea in miniature, and it repeats all the way down the shelf. The chapters ahead will convert between bases, store negatives, encode letters, and detect errors - and every one of those chapters is this same table with new rows. Read the table once more before moving on and try to say, for each row, *why* the binary column wins. If you can, you own the chapter. If you cannot, the section named in that row is where to reread. The terms below are the vocabulary the rest of the chapter assumes you already own."
  },
  {
    kind: 'table',
    caption: 'The digital idea in one table: the same trade, row after row.',
    head: ['Property', 'Analog / decimal view', 'Binary view'],
    rows: [
      ['Levels on one 5 V wire', 'ten symbols, 0.500 V apart', 'two levels, 2.500 V apart — 5:1 spacing'],
      ['Misread odds at a boundary (sketch model, $\\sigma = 0.30$ V)', 'about 0.40 per boundary', 'about $3.1 \\times 10^{-5}$ per boundary — roughly 13,000× safer'],
      ['What eight wires carry', '$8 \\times 10 = 100{,}000{,}000$ symbol strings, read at 0.5 V eyesight', '$2^8 = 256$ strings, each behind a 2.5 V margin'],
      ['Cost of one decimal digit', 'one symbol — free', '$\\log_2 10 = 3.321928$ bits; three digits cost 9.9658 → 10 bits'],
      ['Reading a sensor over 5 V (ADC)', 'a continuous voltage — uncountably many values', '8-bit: 256 codes, one per 19.531 mV; 16-bit: 76.3 µV'],
      ['Arithmetic the hardware runs', 'ten-way tables on ten-band wires', 'two-way tables — AND, OR, NOT (ch. 2)']
    ]
  },
  {
    kind: 'terms',
    items: [
      { term: 'bit', def: "A binary digit: one two-level symbol, written 0 or 1. Two states on one wire — the atom the whole shelf builds on — and, as the folklore of this lesson has it, a contraction of *binary digit*." },
      { term: 'two-level signal', def: "A signal engineered so that a receiver answers only “low” or “high”, with a guard band between the two guaranteed regions where the value is never allowed to dwell." },
      { term: 'noise margin', def: "The slack between what a driver guarantees and what a receiver requires; noise smaller than that slack cannot flip the read. On this chapter's 5 V sketch, the two-level spacing is 2.500 V against 0.500 V for ten levels." },
      { term: 'ADC (analog-to-digital converter)', def: "The circuit that samples a continuously varying voltage and reports the nearest of $2^n$ discrete codes, $n$ bits at a time; its staircase is this lesson's Figure 3." },
      { term: 'resolution', def: "The width of one distinguishable step of a converter: full-scale swing divided by the number of levels, halved again with every bit added. An 8-bit ADC over 5 V resolves 19.531 mV; a 16-bit one resolves 76.3 µV." }
    ]
  }
]


// ---------------------------------------------------------------------------
// Solution figures for lesson 1.1 exercises (house palette, dark-mode safe).
// Both are self-contained: pure computed SVG strings, no external assets.
// ---------------------------------------------------------------------------

/**
 * Noise-margin ladder for the L1 spacing exercise: the same 5.000 V swing cut
 * into 2 levels (2.500 V spacing) versus 10 levels (0.500 V spacing), with
 * decision boundaries and the pinned 5:1 margin ratio marked.
 */
function cf11ExMarginSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  // 5.000 V swing mapped onto y = 70..330  ->  y(v) = 330 - 52*v
  const y = (v: number) => 330 - 52 * v

  // left panel: two levels at slot centers 3.75 V and 1.25 V, axis at x = 110
  const barL = (v: number) =>
    `<rect x="92" y="${y(v) - 3}" width="36" height="6" fill="${accent}" />`
  // right panel: ten levels at slot centers 0.25..4.75 V, axis at x = 470
  const barR = (v: number) =>
    `<rect x="452" y="${y(v) - 2}" width="36" height="4" fill="${accent2}" />`
  // ten-level slot boundaries every 0.5 V (dashed, behind the level bars)
  const bndR = (v: number) =>
    `<line x1="452" y1="${y(v)}" x2="520" y2="${y(v)}" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />`

  const levels10 = [0.25, 0.75, 1.25, 1.75, 2.25, 2.75, 3.25, 3.75, 4.25, 4.75]
  const bounds10 = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5]

  return `<svg viewBox="0 0 760 380" role="img" aria-label="Two levels spaced 2.500 volts apart versus ten levels spaced 0.500 volts apart on the same 5.000 volt swing, decision boundaries dashed, margin ratio 5 to 1" ${font}>
  <text x="48" y="24" font-size="14" font-weight="700" fill="${ink}">Two levels</text>
  <text x="48" y="42" font-size="12" fill="${muted}">spacing = 5.000 V &#247; 2 = 2.500 V</text>
  <polygon points="110,62 105,72 115,72" fill="${ink}" />
  <line x1="110" y1="72" x2="110" y2="330" stroke="${ink}" stroke-width="1.5" />
  <text x="122" y="74" font-size="11" fill="${muted}">5.000 V</text>
  <text x="122" y="334" font-size="11" fill="${muted}">0 V</text>
  <line x1="88" y1="${y(2.5)}" x2="160" y2="${y(2.5)}" stroke="${muted}" stroke-width="1" stroke-dasharray="4 3" />
  <text x="166" y="204" font-size="11" fill="${muted}">decision boundary</text>
  ${barL(3.75)}${barL(1.25)}
  <text x="138" y="${y(3.75) + 4}" font-size="12" fill="${ink}">high = 3.75 V</text>
  <text x="138" y="${y(1.25) + 4}" font-size="12" fill="${ink}">low = 1.25 V</text>
  <line x1="72" y1="140" x2="72" y2="260" stroke="${warn}" stroke-width="2" />
  <polygon points="72,134 67,144 77,144" fill="${warn}" />
  <polygon points="72,266 67,256 77,256" fill="${warn}" />
  <text x="64" y="204" font-size="12" font-weight="700" fill="${warn}" text-anchor="end">2.500 V</text>
  <text x="408" y="24" font-size="14" font-weight="700" fill="${ink}">Ten levels</text>
  <text x="408" y="42" font-size="12" fill="${muted}">spacing = 5.000 V &#247; 10 = 0.500 V</text>
  <polygon points="470,62 465,72 475,72" fill="${ink}" />
  <line x1="470" y1="72" x2="470" y2="330" stroke="${ink}" stroke-width="1.5" />
  <text x="484" y="74" font-size="11" fill="${muted}">5.000 V</text>
  <text x="484" y="334" font-size="11" fill="${muted}">0 V</text>
  ${bounds10.map(bndR).join('')}
  ${levels10.map(barR).join('')}
  <text x="444" y="89" font-size="11" fill="${muted}" text-anchor="end">4.75 V</text>
  <text x="444" y="321" font-size="11" fill="${muted}" text-anchor="end">0.25 V</text>
  <line x1="534" y1="218" x2="534" y2="234" stroke="${warn}" stroke-width="2" />
  <polygon points="534,212 529,222 539,222" fill="${warn}" />
  <polygon points="534,240 529,230 539,230" fill="${warn}" />
  <text x="546" y="229" font-size="12" font-weight="700" fill="${warn}">0.500 V</text>
  <text x="530" y="300" font-size="11" fill="${muted}">decision boundaries</text>
  <text x="380" y="368" font-size="13" font-weight="700" fill="${ink}" text-anchor="middle">margin ratio 5 : 1</text>
</svg>`
}

/**
 * 8-bit ADC step computation visual: the full 5.000 V range as one bar
 * (code 0 at 0 V to code 255 at 5.000 V), a zoom funnel, and the zoomed
 * staircase where adjacent codes sit one 19.531 mV band apart —
 * 5.000 V / 256 levels = 19.531 mV.
 */
function cf11ExAdcSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  // left bar: 5.000 V mapped onto y = 330..72  ->  y(v) = 330 - 51.6*v
  const yv = (v: number) => 330 - 51.6 * v
  const zoomY = yv(2.5) // about 201, mid-swing
  const stair = 'M 380 300 H 460 V 220 H 560 V 140 H 660 V 60 H 690'
  const band = (x: number) =>
    `<line x1="${x}" y1="66" x2="${x}" y2="334" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" />`
  const tread = (x: number, yy: number, label: string) =>
    `<text x="${x}" y="${yy}" font-size="12" fill="${ink}" text-anchor="middle">${label}</text>`

  return `<svg viewBox="0 0 760 380" role="img" aria-label="Zoom on the 8-bit ADC staircase over a 5.000 volt swing: 256 codes, adjacent codes one band apart, band width 5.000 volts divided by 256 levels equals 19.531 millivolts" ${font}>
  <text x="380" y="24" font-size="13" font-weight="700" fill="${ink}">Zoom: the 8-bit staircase</text>
  <rect x="100" y="72" width="44" height="258" fill="${accent}" opacity="0.12" stroke="${accent}" stroke-width="1.5" />
  <text x="94" y="76" font-size="11" fill="${ink}" text-anchor="end">code 255</text>
  <text x="94" y="334" font-size="11" fill="${ink}" text-anchor="end">code 0</text>
  <text x="152" y="76" font-size="11" fill="${muted}">5.000 V</text>
  <text x="152" y="334" font-size="11" fill="${muted}">0 V</text>
  <rect x="96" y="${zoomY - 6}" width="52" height="12" fill="${warn}" opacity="0.3" stroke="${warn}" stroke-width="1" />
  <line x1="148" y1="${zoomY}" x2="372" y2="66" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />
  <line x1="148" y1="${zoomY}" x2="372" y2="334" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />
  <text x="238" y="190" font-size="11" fill="${muted}">zoom</text>
  <path d="${stair} V 330 H 380 Z" fill="${accent}" opacity="0.08" />
  <path d="${stair}" fill="none" stroke="${accent}" stroke-width="2.5" />
  ${band(460)}${band(560)}${band(660)}
  <line x1="462" y1="84" x2="558" y2="84" stroke="${warn}" stroke-width="2" />
  <polygon points="460,84 470,79 470,89" fill="${warn}" />
  <polygon points="560,84 550,79 550,89" fill="${warn}" />
  <text x="510" y="76" font-size="13" font-weight="700" fill="${warn}" text-anchor="middle">19.531 mV</text>
  ${tread(420, 292, 'code 99')}${tread(510, 212, 'code 100')}${tread(610, 132, 'code 101')}${tread(675, 52, 'code 102')}
  <text x="535" y="350" font-size="11" fill="${muted}" text-anchor="middle">input voltage (zoomed)</text>
  <text x="390" y="368" font-size="13" font-weight="700" fill="${ink}" text-anchor="middle">5.000 V &#247; 256 levels = 19.531 mV per step</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 1.1 'The Digital Idea: Why Two Levels' — final third (spec section 7):
// the quiz block first, then the exercises block.
// ---------------------------------------------------------------------------

export const blocks11c: Block[] = [
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Two links share the same $5.000$ V swing. One encodes each wire with 2 levels, the other with 10. Why does the two-level link survive electrical noise far better?',
        options: [
          'It runs from a higher supply voltage, so each level sits on a taller rail.',
          'Binary circuits switch faster, so noise has less time to corrupt a value.',
          'Its levels sit $2.500$ V apart versus $0.500$ V for ten levels — a $5{:}1$ spacing advantage that noise must overcome before any decision flips.',
          'It uses fewer wires, and fewer wires simply pick up less noise.',
          'A ten-level signal is really analog, and analog signals carry no noise margin at all.',
        ],
        answer: 2,
        explain:
          'The right answer is pure geometry: dividing one fixed $5.000$ V swing among fewer levels leaves more room per level — $5.000/2 = 2.500$ V against $5.000/10 = 0.500$ V, the pinned $5{:}1$ ratio. In the lesson’s illustrative Gaussian-noise model ($\\sigma = 0.30$ V, boundaries midway), that spacing moves the per-boundary misread probability from about $3.091 \\times 10^{-5}$ to $4.047 \\times 10^{-1}$ — roughly four orders of magnitude. The first option fails because the swing is held at $5.000$ V in both designs; nothing about the supply changes, only how it is divided. The second fails because speed never enters the spacing arithmetic — the argument prices distinguishability, not switching time. The fourth fails because noise margin is set per wire by how far apart the levels are, not by how many wires the link has. The fifth fails because the ten-level signal is just as digital — it encodes discrete symbols — yet still carries a five-fold thinner margin; calling it analog does not rescue it.',
      },
      {
        q: 'How many distinct combinations can 16 binary wires carry?',
        options: ['16,384', '32,768', '100,000', '131,072', '65,536'],
        answer: 4,
        explain:
          'Each added wire doubles the count, and the pinned ladder gives $2^{10} = 1{,}024$ and $2^{12} = 4{,}096$; doubling four more times — $8{,}192$, $16{,}384$, $32{,}768$, $65{,}536$ — lands on $2^{16} = 65{,}536$. Cross-check by splitting the exponent: $2^{16} = 2^{10} \\times 2^{6} = 1{,}024 \\times 64 = 65{,}536$. The first option is $2^{14}$, two doublings short of sixteen wires. The second is $2^{15}$, one doubling short. The fourth is $2^{17}$, one doubling too far. The third, $100{,}000$, is decimal intuition speaking — a tidy round number — but no power of two equals it: the nearest rungs are $2^{16} = 65{,}536$ and $2^{17} = 131{,}072$, and binary hardware always lives on the doubling ladder, never on round decimals. Sixteen is also a practical width — seat 1.3 will spend a whole lesson inside the $2^{16} = 65{,}536$ signed values a 16-bit register can hold.',
      },
      {
        q: 'One decimal digit takes 10 values. How many bits of information does it carry, and what is the minimum number of bits that can represent any 3-digit decimal number?',
        options: [
          '$\\log_2 10 \\approx 3.000$ bits, so 3 digits cost exactly 9 bits.',
          '$\\log_2 10 \\approx 3.322$ bits, so 3 digits cost $9.9658$, which forces 10 bits.',
          '$\\log_2 10 \\approx 3.322$ bits, so 3 digits cost $9.9658$, which rounds down to 9 bits.',
          'Exactly 4 bits per digit, so 3 digits need 12 bits, as BCD spends.',
          '$\\log_2 10 \\approx 5$ bits, so 3 digits need 15 bits.',
        ],
        answer: 1,
        explain:
          'Ten equiprobable symbols carry $\\log_2 10 = 3.321928$ bits (pinned), so three digits carry $3 \\times 3.321928 = 9.9658$ bits. Wires come in whole bits, and 9 bits name only $2^9 = 512$ values — fewer than the $1{,}000$ distinct values three digits must cover — so the count must be rounded up; $2^{10} = 1{,}024 \\ge 1{,}000$ confirms 10 suffices, with 24 codes to spare. The first option fails because $\\log_2 10$ is not 3.000: three bits give just 8 states, fewer than one digit’s 10. The third fails because rounding down starves the code — 512 values cannot cover 1,000, however tidy the arithmetic looks. The fourth confuses cost with minimum: BCD does spend 4 bits per digit (12 for three), but that is generosity, not necessity — the information minimum is 10. The fifth fails numerically: even 26 letters only need $\\log_2 26 \\approx 4.700$ bits, and a 10-value digit carries 3.322, not 5 — the digit’s ten values sit between the 8 states of $2^3$ and the 16 of $2^4$, which is exactly why its bit cost comes out fractional.',
      },
      {
        q: 'An 8-bit ADC quantizes a $5.000$ V input swing. What is its step size, and where does it sit on the resolution ladder?',
        options: [
          '$5.000\\ \\text{V} / 256 = 19.531$ mV — between the 4-bit rung ($312.500$ mV) and the 12-bit rung ($1.221$ mV).',
          '$5.000\\ \\text{V} / 255 = 19.608$ mV, because the largest code is 255.',
          '$5.000\\ \\text{V} / 128 = 39.063$ mV, since 8 bits mean 128 levels.',
          '$5.000\\ \\text{V} / 16 = 312.500$ mV, the coarsest rung worth using.',
          '$5.000\\ \\text{V} / 4096 = 1.221$ mV, the finest practical rung.',
        ],
        answer: 0,
        explain:
          'Eight bits name $2^8 = 256$ quantization levels, so the step is swing over level count: $5000\\ \\text{mV} / 256 = 19.531$ mV, pinned as $19.531$ mV $= 19{,}531.2\\ \\mu\\text{V}$. The second option fails on a classic slip: codes run 0 through 255, which is 256 codes — 255 is the top code, not the count, and dividing by it overstates the step. The third fails because $2^8 = 256$, not 128; 128 is the 7-bit ladder. The fourth is the 4-bit rung ($2^4 = 16$ levels), sixteen times coarser than the 8-bit step. The fifth is the 12-bit rung ($2^{12} = 4{,}096$ levels), four doublings finer than the question asked. Only the first reads the ladder correctly: $312.500$ mV at 4 bits, $19.531$ mV at 8 bits, $1.221$ mV at 12 bits — each rung exactly one added bit, one halving, from its neighbors.',
      },
      {
        q: 'The chapter’s closing claim: when hardware restricts each wire to two well-separated levels, what is the digital idea actually pricing?',
        options: [
          'Transistor count — digital chips win by packing more transistors than analog designs.',
          'Speed — digital buys faster switching by trading reliability away.',
          'Wire count — cost is measured in copper, and binary simply needs more of it.',
          'Reliability — two levels $2.500$ V apart keep wide noise margins, so restoring a clean low or high from a noisy input is cheap and computation becomes trustworthy.',
          'Precision — digital voltages reproduce measurements exactly, with no quantization error.',
        ],
        answer: 3,
        explain:
          'The whole shelf rests on one economic fact: a circuit that must only say low or high — with $2.500$ V of room per decision on a $5.000$ V swing — can be built from crude, noisy parts and still almost never misreads a level. That cheap reliability is what the digital idea prices; Boolean algebra in chapter 2 is the algebra written on top of it, chapter 1’s codes and registers are its bookkeeping, and every later shelf — Computer Organization, Networks, Cryptography — spends that trust without re-arguing it. The first option fails because transistor count is a consequence — two-level hardware made cheap transistors useful — not the priced quantity itself. The second fails and inverts the story: reliability is the thing being bought, not the thing being sold for speed. The third fails because copper is the currency, not the purchase — spending 10 wires instead of 3 is precisely the bargain that buys a $5{:}1$ margin. The fifth fails because quantization error is exactly the price converters pay: the $19.531$ mV step of an 8-bit ADC does not vanish by calling the output digital.',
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
            q: 'One link on a $5.000$ V swing encodes each wire with 2 levels; a rival link uses the same swing with 10 levels per wire. Compute the spacing between neighbouring levels in each design, state the margin ratio, and say which design the lesson’s illustrative noise model ($\\sigma = 0.30$ V) judges safer per decision boundary.',
            solution: [
              'Take the spacing rule: $N$ levels sharing one $5.000$ V swing sit $5.000/N$ volts apart, neighbor to neighbor.',
              'So, the binary link ($N = 2$) spaces its levels $5.000/2 = 2.500$ V apart — the low level rides at $1.25$ V and the high level at $3.75$ V, the centers of two $2.500$ V slots.',
              'Now, the ten-level link spaces its levels $5.000/10 = 0.500$ V apart, at $0.25, 0.75, 1.25, \\ldots, 4.75$ V — the same swing cut into five times thinner slices.',
              'Check the ratio: $2.500/0.500 = 5$, the pinned $5{:}1$ margin; and feeding both spacings into the illustrative Gaussian-noise model ($\\sigma = 0.30$ V, boundaries midway) prices one misread at about $3.091 \\times 10^{-5}$ per binary boundary versus $4.047 \\times 10^{-1}$ per ten-level boundary — a factor near $13{,}092$, roughly four orders of magnitude.',
              'Hence the two-level design wins by construction: it spends swing on separation instead of on symbols, and the figure shows both ladders with their spacings marked — the binary ladder guards five times more elbow room around every decision.',
            ],
            answer:
              'Two levels: $2.500$ V spacing; ten levels: $0.500$ V; margin ratio $5{:}1$, worth about four orders of magnitude in the illustrative model.',
            figures: [
              {
                caption:
                  'The two ladders on one $5.000$ V swing: two levels $2.500$ V apart versus ten levels $0.500$ V apart, with decision boundaries dashed.',
                svg: cf11ExMarginSvg(),
              },
            ],
          },
          {
            q: 'Build the doubling ladder from one wire to sixteen wires, and state how many distinct combinations 16 binary wires carry.',
            solution: [
              'Take the rungs one wire at a time: each added wire doubles the count, so one through six wires carry $2, 4, 8, 16, 32, 64$ combinations.',
              'So, jump ahead on the pinned anchors: $2^8 = 256$, $2^{10} = 1{,}024$, $2^{12} = 4{,}096$ — anchors worth recalling cold, since every higher rung is only doublings away.',
              'Now, double four more times: $8{,}192$, $16{,}384$, $32{,}768$, $65{,}536$ — so sixteen wires carry $2^{16} = 65{,}536$ combinations.',
              'Check by splitting the exponent: $2^{16} = 2^{10} \\times 2^{6} = 1{,}024 \\times 64 = 65{,}536$; both routes agree, and $65{,}536$ is also the width behind seat 1.7’s 16-bit counter, which wraps every $65.536$ ms at a $1$ MHz input.',
              'Hence the ladder’s sixteenth rung is $65{,}536$ — no decimal round number, just the honest product of sixteen doublings.',
            ],
            answer: '$2^{16} = 65{,}536$ combinations.',
          },
          {
            q: 'Eight wires link a sensor to a display. Design A lets each wire take 2 states; design B lets each wire take 10 decimal symbols. Count the combinations each design carries, and say which one the noise-margin argument favors.',
            solution: [
              'Take design A wire by wire: 2 states each, so eight wires carry $2 \\times 2 \\times \\cdots \\times 2 = 2^8 = 256$ combinations.',
              'So, design B carries $10 \\times 10 \\times \\cdots \\times 10 = 10^8 = 100{,}000{,}000$ combinations — a hundred million, if every decimal wire could be read cleanly every time.',
              'Now, price the reading: on the same $5.000$ V swing, ten states per wire space levels $0.500$ V apart while two states space them $2.500$ V apart, so every one of B’s eight wires works against a $5{:}1$ thinner margin than any of A’s.',
              'Check the counts against the pins: $2^8 = 256$ and $10^8 = 100{,}000{,}000$, both as pinned; and notice that $256$ is a pure power of two, while $100{,}000{,}000$ buys nothing the moment one crowded boundary misreads.',
              'Hence A’s 256 sturdy combinations beat B’s 100,000,000 fragile ones: the digital idea deliberately chooses the smaller state space that can be read reliably, and — as the harder exercises below keep showing — buys scale back by widening the bundle, never by crowding each wire.',
            ],
            answer:
              'Design A: $2^8 = 256$; design B: $10^8 = 100{,}000{,}000$; the noise-margin argument favors design A.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'One decimal digit carries $\\log_2 10$ bits of information. Compute that constant from the pins, find the information content of three decimal digits, and prove that 9 bits cannot represent every 3-digit decimal number.',
            solution: [
              'Take the pinned constant: $\\log_2 10 = 3.321928$, because $2^{3.321928} \\approx 10$ — one decimal digit carries about 3.322 bits of information, a fractional cost that no whole wire can pay exactly.',
              'So, three decimal digits carry $3 \\times 3.321928 = 9.9658$ bits.',
              'Now, round honestly: wires come whole, and 9 bits give $2^9 = 512$ combinations — far fewer than the $1{,}000$ distinct values three digits must name, so 9 bits cannot do the job.',
              'Check the ceiling: $2^{10} = 1{,}024 \\ge 1{,}000$, so 10 bits cover every 3-digit value with $1{,}024 - 1{,}000 = 24$ codes to spare.',
              'Hence three decimal digits cost $9.9658 \\to 10$ bits; the spare 24 codes are the slack binary pays for keeping every wire a clean two-level signal.',
            ],
            answer:
              '$\\log_2 10 = 3.321928$ bits per digit; three digits carry $9.9658$ bits, so the minimum is 10 bits ($2^{10} = 1{,}024 \\ge 1{,}000$).',
          },
          {
            q: 'An 8-bit ADC watches a $5.000$ V input swing. Compute its step size in mV and in µV, then place it on the resolution ladder against the 4-bit, 12-bit, and 16-bit rungs.',
            solution: [
              'Take the level count: 8 binary comparisons inside the converter name $2^8 = 256$ quantization levels.',
              'So, the step is swing over levels: $5.000\\ \\text{V} / 256 = 19.531$ mV per code.',
              'Now, convert down: $19.531$ mV $= 19{,}531.2\\ \\mu\\text{V}$ — both pinned forms of the same step.',
              'Check the ladder: 4 bits give $2^4 = 16$ levels and a $312.500$ mV step, 12 bits give $4{,}096$ levels and $1.221$ mV, 16 bits give $65{,}536$ levels and $0.076$ mV $= 76.3\\ \\mu\\text{V}$; each added bit halves the step, and indeed $312.500/2^4 = 19.531$ mV lands exactly on the 8-bit rung.',
              'Hence the 8-bit converter resolves $19.531$ mV per code, and the figure shows three staircase treads rising code by code, one $19.531$ mV band per rung.',
            ],
            answer:
              '8-bit step: $19.531$ mV $= 19{,}531.2\\ \\mu\\text{V}$; ladder: 4-bit $312.500$ mV, 12-bit $1.221$ mV, 16-bit $76.3\\ \\mu\\text{V}$.',
            figures: [
              {
                caption:
                  'Zoom on the 8-bit staircase over $5.000$ V: adjacent codes sit one band apart, and each band of input voltage is $19.531$ mV wide.',
                svg: cf11ExAdcSvg(),
              },
            ],
          },
          {
            q: 'A ten-level design carries three decimal digits on three wires, each wire spacing its levels $0.500$ V on a $5.000$ V swing; a binary design carries the same three digits on 10 bit-wires, each spaced $2.500$ V. Compare the designs on wire count and per-wire spacing, and state which quantity the digital idea prices above all.',
            solution: [
              'Take the information first: each decimal digit carries $\\log_2 10 = 3.321928$ bits, so three digits need $3 \\times 3.321928 = 9.9658 \\to 10$ bit-wires, because $2^9 = 512 < 1{,}000$ and $2^{10} = 1{,}024 \\ge 1{,}000$.',
              'So, the tally is 3 ten-level wires versus 10 binary wires — binary spends about $3.3\\times$ the copper.',
              'Now, price the margins: the ten-level wires space their levels $0.500$ V apart on the $5.000$ V swing; the binary wires space their levels $2.500$ V apart — a $5{:}1$ margin, held on every one of the ten wires.',
              'Check the risk with the lesson’s illustrative Gaussian-noise model ($\\sigma = 0.30$ V): about $3.091 \\times 10^{-5}$ misreads per binary boundary versus $4.047 \\times 10^{-1}$ per ten-level boundary, a factor near $13{,}092$.',
              'Hence the digital idea prices reliability, not wire count: it happily spends extra wires to buy separation, because hardware that must only distinguish low from high is hardware that almost never lies — and that trustworthiness is what the rest of this book builds on.',
            ],
            answer:
              '3 wires at $0.500$ V spacing versus 10 wires at $2.500$ V spacing; the priced quantity is reliability — noise margin per decision.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-a probe): enrichment appended after the quiz and
  // exercises blocks, per the part-dld12-c.ts canonical precedent. Pure
  // append — no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (seats 1.1 and 1.7 sections) or a one-step derivation.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The Honest Ledger: Margins, Wire Bills, and the Bridge Ahead' },
  {
    kind: 'para',
    text: "Every margin this lesson has quoted deserves one final honesty pass, because the $2.500$ V slot is an idealization twice over: it assumes a driver that swings the full $5$ V rail to rail, and a decision boundary that sits exactly midway. Real hardware speaks instead in datasheet guarantees, and lesson 1.7 will table them properly - their shape is worth previewing now. A TTL driver, in the datasheet-typical numbers pinned for lesson 1.7, guarantees its low output never rises above $0.400$ V and its high output never falls below $2.400$ V. A TTL receiver promises to read anything below $0.800$ V as low and anything above $2.000$ V as high. The guaranteed margins are therefore $0.800 - 0.400 = 0.400$ V on the low side and $2.400 - 2.000 = 0.400$ V on the high side - far slimmer than the idealized slot, because real swing is spent reaching the rails and driving loads, not only on separation. The Gaussian sketch of Section 2 ($\\sigma = 0.30$ V, misreads made roughly $13{,}092\\times$ rarer per boundary) stays a sketch: an illustration of why spacing matters, never a claim about any real gate."
  },
  {
    kind: 'para',
    text: "The same honesty sharpens the comparison between logic families. Lesson 1.7's CMOS row, for the CD4000 family at its $5$ V numbers, guarantees a low output no higher than $0.05$ V and a high output no lower than $4.95$ V, against receiver thresholds of $1.5$ V and $3.5$ V - so its margins run $1.5 - 0.05 = 1.45$ V and $4.95 - 3.5 = 1.45$ V, on both sides at once. Two consequences follow without any new modelling. Even that generous $1.45$ V is only a little over half the idealized $2.500$ V slot ($1.45/2.500 \\approx 0.58$) - the honest answer to anyone who expected the whole slot to arrive as usable margin. Yet $1.45$ V is nearly three times the *entire* ten-level spacing - $1.45/0.500 = 2.9$ - so one CMOS family's guard band alone is wider than the whole territory a decimal-symbol wire would own. The two-level choice survives contact with real datasheets; that is what separates an argument from a slogan."
  },
  {
    kind: 'para',
    text: "The wire bill earns the same scrutiny, because $\\log_2 10 = 3.321928$ bits per decimal digit is a cost that can never be paid exactly. Wires come whole: three decimal digits carry $9.9658$ bits of information, so binary must round up to 10 wires, and $2^{10} = 1{,}024$ covers the $1{,}000$ values those digits need with exactly $1{,}024 - 1{,}000 = 24$ codes to spare. The instinctive reading - that those 24 spare codes are waste - gets the economics backwards. They are the margin budget wearing counting-space clothes: the slack that keeps every wire a clean two-level signal instead of a crowded ten-band one. The fractional-cost story repeats wherever symbols meet wires. The 26 letters of the alphabet carry $\\log_2 26 = 4.700440$ bits each, so text spends 5 bits per letter ($2^5 = 32 \\ge 26$) and keeps 6 codes in reserve. Fractional costs always round up, and the rounding is not an inefficiency to apologize for but the visible price of certainty."
  },
  {
    kind: 'para',
    text: "The resolution ladder of Section 4 is likewise a price list, and it explains why converters come in widths rather than in one best width. Each rung costs one bit and pays one halving: 4 bits buy 16 levels at $312.500$ mV apiece, 8 bits buy 256 at $19.531$ mV, 12 bits buy $4{,}096$ at $1.221$ mV, and 16 bits buy $65{,}536$ at $76.3\\ \\mu\\text{V}$. The eight-to-twelve-bit step is the everyday bargain - sixteen times finer reporting ($4{,}096/256 = 16$) for four more bits of converter. Above that rung the returns flatten while the costs do not: a 16-bit converter promising $76.3\\ \\mu\\text{V}$ treads must keep its entire analogue front end quieter than its smallest step, or the finest bits merely digitize noise. The ledger stays honest in both directions: resolution guarantees fineness, never accuracy, and round-to-nearest still errs by up to half a step - about $9.77$ mV on the 8-bit rung - a fee paid on every sample."
  },
  {
    kind: 'para',
    text: "That is where the bridge ahead lands. Lesson 1.7 - *Digital Electronics: Analog and Digital Circuits* - turns this lesson's sketch into engineering law: it tables the TTL and CMOS margin rows previewed above, builds the gates that make two-level decisions at speed, and even keeps this lesson's converter on its books, carrying forward the same tie-back of an 8-bit ADC resolving $19.531$ mV over $5$ V. Chapter 2 builds Boolean algebra on the two levels, and beyond the chapter the Computer Organization shelf takes over: registers, datapaths, and the stored-program machine are all downstream consumers of the reliability purchased here. Every program in every later book is stored as bits because storing bits is cheap and reading them back is trustworthy - and that trust was bought in this lesson, with spacing, wires, and honest margins."
  },
  {
    kind: 'example',
    title: 'Illustration 4. Audit the margin ledger on the datasheet rows lesson 1.7 will table.',
    steps: [
      "Take the TTL rows pinned for lesson 1.7: $\\text{V}_{OL}\\le 0.400$ V, $\\text{V}_{OH}\\ge 2.400$ V, $\\text{V}_{IL}\\le 0.800$ V, $\\text{V}_{IH}\\ge 2.000$ V on a $5$ V family.",
      "So, the low-side margin is $0.800 - 0.400 = 0.400$ V and the high-side margin is $2.400 - 2.000 = 0.400$ V: the driver-guarantee gaps, not the idealized $2.500$ V slot, are what real noise must eat through.",
      "Now, the CMOS rows at the same swing: $\\text{V}_{OL}\\le 0.05$ V, $\\text{V}_{OH}\\ge 4.95$ V, $\\text{V}_{IL}\\le 1.5$ V, $\\text{V}_{IH}\\ge 3.5$ V, giving $1.5 - 0.05 = 1.45$ V and $4.95 - 3.5 = 1.45$ V of margin on both sides at once.",
      "Check the ratios against the lesson's fixed yardsticks: $1.45/0.500 = 2.9$, so the CMOS guard band alone is nearly three times the entire ten-level spacing, while $1.45/2.500 \\approx 0.58$ shows even CMOS realizes barely half the idealized $2.500$ V slot.",
      "Hence the honest ledger: real margins are slimmer than sketches and family-dependent, yet every real row still prices certainty in the same currency — spacing — which is why the two-level design wins on datasheets, not only in the drawing.",
    ],
    answer: "TTL margins $0.400$ V on both sides; CMOS margins $1.45$ V on both sides; the CMOS guard band alone is about $2.9\\times$ the ten-level $0.500$ V spacing.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Slack is the product',
    text: "Collect the ledger in one breath. Binary keeps 24 spare codes where 10 bits cover three decimal digits; a letter code keeps 6; a converter charges up to half a step of error on every sample; a TTL gate keeps $0.400$ V of guard band and a CMOS gate $1.45$ V. These are the same purchase priced in different currencies - counting space, silicon, error, and volts - and the product is identical in every currency: room for the world to be imperfect without the readout changing. Lesson 1.7 prices that room in silicon and speed; the Computer Organization shelf spends it as trust. Hold on to the habit this section modelled: whenever a number in a table looks generous, ask what it is a margin *for*."
  },
]
export const lesson11: Lesson = {
  id: 'dld-why-two-levels',
  number: '1.1',
  title: 'The Digital Idea: Why Two Levels',
  concepts: ['two-level signals', 'noise margin', 'the 2ⁿ ladder', 'bits per decimal digit', 'ADC resolution', 'binary vs decimal wires', 'the digital idea'],
  objectives: ['explain why hardware prices two distinguishable levels over ten', 'compute state counts, margins and ADC resolution', 'state the founding trade: wires spent for certainty'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2'],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}
