import type { Block } from '../../../src/data/library/types'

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
    .map((v) => `<text x="${f(X(v))}" y="373" text-anchor="middle" font-size="12" fill="#64748b">${v}</text>`)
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
  <text x="334" y="231" font-size="13" fill="#1e293b">2.500 V → code 128</text>
  <rect x="95" y="75" width="210" height="115" rx="6" fill="none" stroke="#64748b" stroke-width="1"/>
  <text x="200" y="92" text-anchor="middle" font-size="12" fill="#64748b">near mid-scale</text>
  <line x1="125" y1="170" x2="125" y2="100" stroke="#1e293b" stroke-width="1"/>
  <line x1="120" y1="170" x2="300" y2="170" stroke="#1e293b" stroke-width="1"/>
  <path d="M 128 158 H 137.5 V 136 H 213 V 114 H 298" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <text x="121" y="140" text-anchor="end" font-size="12" fill="#64748b">127</text>
  <text x="121" y="118" text-anchor="end" font-size="12" fill="#64748b">128</text>
  <text x="213" y="166" text-anchor="middle" font-size="12" fill="#1e293b">2.500 V</text>
  <line x1="213" y1="170" x2="213" y2="173" stroke="#1e293b" stroke-width="1"/>
  <text x="200" y="184" text-anchor="middle" font-size="12" fill="#1e293b">1 step = 19.531 mV</text>
</svg>`
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'From Analog to Digital: the Sampling Idea' },
  {
    kind: 'para',
    text: "Everything a computer ever knows about the world arrives through analog doors. A microphone hands the machine a voltage that glides; a temperature sensor exhales a few millivolts that rise and fall with the weather; a radio antenna ends in a waveform holding infinitely many values between any two of its peaks. None of that can sit in a digital register as it arrives, so the machine needs a translator, and the translator is the **analog-to-digital converter**, or **ADC**. Two verbs describe its entire job. First it *samples*: it measures the input at agreed moments and holds each reading still long enough to be judged. Then it *quantizes*: it rounds every held reading to the nearest level on a fixed roster and writes down that level's code, a plain binary number. Sampling decides *when* the machine looks, and how often is its own rich question — one the signal-processing shelf takes up separately; this chapter fixes the other half of the deal. Quantization decides *what alphabet* the answer is written in, and the fineness of that alphabet is this section's whole subject. Two facts about the alphabet are fixed at manufacture: the roster of levels never changes while the machine runs, and every level owns a code — a binary number whose width in bits is the converter's whole ancestry. Keep those two facts apart in your head: levels are the *territory*, codes are the *map* printed on it, and resolution is how far apart the territory's boundary lines sit."
  },
  {
    kind: 'para',
    text: "How fine can the alphabet be? A converter that owns $n$ bits owns $2^n$ levels — the same doubling ladder as the state counts of Section 3, now wearing a measuring instrument's clothes — and when those levels are spread evenly across a 5 V swing, the width of one level is called the converter's **resolution**: full-scale swing divided by the number of levels. Four bits buy 16 slices of 312.5 mV each; eight bits buy 256 slices of 19.531 mV; twelve bits buy 4,096 slices of 1.221 mV; sixteen bits buy 65,536 slices of just 76.3 µV. Each bit added to the roster doubles the levels and halves the step, which is why the ladder of Section 1 reappears here as the price list of measurement. Notice, too, what the converter must actually *do* at each level boundary: only decide which side of one line the input is on — a noise-margin judgment in the exact sense of Section 2, repeated $2^n$ times across the swing. And keep the promise honest: resolution is a guarantee of fineness, not of correctness. A converter can slice the swing finely and still report systematically biased answers if its comparators are offset; calibration and error specification are a separate conversation that the resolution number alone does not settle. Fineness also has a price in silicon and speed — the wider the roster, the harder the converter works per sample — which is why ordinary machines pair an 8-bit converter with audio and a 12- or 16-bit one with a laboratory sensor rather than the reverse."
  },
  {
    kind: 'table',
    caption: 'The resolution ladder over a 5 V swing: one more bit doubles the levels and halves the step.',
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
    caption: 'The 8-bit ADC staircase over a 5 V swing: each of the 256 codes owns one 19.531 mV slice of the input, so the reported code climbs one tread every 19.531 mV and reaches 255 just below 5.000 V. At mid-scale the code steps from 127 to 128 exactly at 2.500 V (128 treads × 19.531 mV = 2.500 V); the inset magnifies that single riser, one least significant bit wide.',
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
    text: "Step back from the instruments and look at the choice itself, because it is an economic decision before it is a mathematical one. A circuit that must recognize ten symbols has to hold nine judgment lines inside its swing — Section 2's ten crowded bands at 0.500 V apiece — and every one of those lines is a place where heat, crosstalk, or a tired transistor can shove the value across. A two-level circuit answers a single question with a wide berth around it: is the wire in the low region or the high region? The two regions can sit 2.500 V apart on the very same 5 V swing — the 5:1 spacing advantage — and the illustrative Gaussian sketch of Section 2 put a price tag on it: about a $3.1 \\times 10^{-5}$ chance of misreading a boundary against about 0.40 for the ten-level wire, a factor near 13,092 per boundary and roughly four orders of magnitude. The same thrift buys speed and density: a gate that need only settle into one of two regions, rather than onto one of ten exact values, decides quickly and packs tightly, which is why two-level technology scales to billions of gates on a single chip. It also buys tolerance of ordinary manufacturing slop — components that drift a little still leave the two regions unmistakable, while ten precise bands would drift into each other. Engineers did not choose two because it was elegant; they chose it because reliability is bought with spacing, and spacing is the one commodity a two-level signal owns in abundance."
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Of bits and bytes: naming folklore',
    text: "Two words in this lesson carry stories, and both are best told as folklore — the lore engineers pass along with a shrug where a citation should be. *Bit* is a contraction of *binary digit*, and the contraction is usually credited to John Tukey of Bell Labs, who scribbled it into memoranda in the mid-1940s; the word reached wide daylight through Claude Shannon's 1948 work, where it did its famous duty. *Byte* has the better plot: it is generally attributed to Werner Buchholz at IBM in the mid-1950s, coined for a group of bits handled together as one, and the tale goes that the spelling was bent to *byte* so that no reader would take it as *bite* and chomp a piece off the storage word. As folklore also has it, early bytes were not a fixed width at all — machines of the era served up six-, seven-, and eight-bit bytes — and only later did the eight-bit byte harden into the standard mouthful it is today. Hold the details loosely, as folklore deserves; the durable part is that computing's vocabulary was coined by people naming the very choice this chapter makes: information comes in bits. The same folklore trail even leaves a small change behind: half a byte — four bits — is still called a *nibble*, a pun the field never bothered to correct."
  },
  {
    kind: 'para',
    text: "There is a second dividend, less obvious than the fat margins: two levels are exactly what logic wants. A proposition is true or false; a switch is open or closed; a wire is high or low. With two symbols, the algebra George Boole worked out in the 1840s for reasoning about truth maps onto hardware with no translation loss — every gate becomes a sentence in that algebra, and whole computations become paragraphs of it. Ten symbols would have chained the hardware to base-ten arithmetic, fine for humans with pencils but awkward for transistors asked to hold nine thresholds steady forever — and decimal-geared machines were genuinely built that way in the era before binary won — the experiment whose verdict Section 2's noise-margin numbers explain. So the choice of two is the place where physics and logic shake hands: the hardware picked two levels because they price best, and the mathematics of TRUE and FALSE happened to be waiting there already. That handshake is not a coincidence to be shrugged at; it is the reason a single choice from this lesson can carry every circuit on the rest of the shelf."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Reliability is the business case — and it opens the next door',
    text: "Collect the chapter's argument in one breath. Two levels earn the widest margins: 2.500 V of spacing against 0.500 V, the 5:1 ratio, and — in the illustrative sketch model of Section 2 — boundary misreads made roughly 13,000 times rarer. That reliability compounds: a modern processor commits billions of two-level decisions per second, and the whole scheme works only because each individual decision is easy enough to be almost free of doubt. This is the economic case for digital hardware in miniature, and it is why the principle that binary circuits need only distinguish low from high is a design principle and not a slogan. Best of all, the choice opens a door: if a signal carries just two values, circuits can compute with truth itself, and an algebra of AND, OR, and NOT describes every circuit you will ever meet. Chapter 2, **Boolean Algebra and Logic Gates**, is the next door on the shelf — it takes the two-level signal from this lesson and builds the working language of all digital design on top of it."
  },
  { kind: 'heading', text: 'The Digital Idea in One Table' },
  {
    kind: 'para',
    text: "One table can hold the whole argument of this lesson, and it deserves a slow read, because every row is the same bargain wearing different clothes. The analog-decimal column always buys richness — more symbols per wire, more values per reading, more digits per glance — and always pays in margin: thinner slices, closer boundaries, more fragile decisions. The binary column always pays in symbols — more wires per decimal digit, coarser steps per sample — and collects the dividend: 2.500 V of spacing, misreads pushed away by orders of magnitude, and an algebra that fits the hardware with no translation loss. That trade — levels surrendered, margin earned — is the digital idea in miniature, and it repeats all the way down the shelf: the chapters ahead will convert between bases, store negatives, encode letters, and detect errors, and every one of those chapters is this same table with new rows. Read the table once more before moving on and try to say, for each row, *why* the binary column wins — if you can, you own the chapter; if you cannot, the section named in that row is where to reread. The terms below are the vocabulary the rest of the chapter assumes you already own."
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
