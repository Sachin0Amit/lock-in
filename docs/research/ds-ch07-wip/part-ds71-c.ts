import type { Block } from '../../../src/data/library/types'

/* Seat 7.1 — “Hash Functions: the Direct-Address Growth”. Part C: the LAST
   third — the multiplication method named honestly with its golden-ratio
   constant A ≈ 0.618 and the light advance-walk (A04), the birthday census
   computed (A05: 23 people, 365 days, 50.7% — the engine 1 − ∏(1 − i/365) =
   0.5073), the GATE S4 lens (A07: hash-function identification and the
   modulus-choice trap), the doorstep to 7.2’s resolution disciplines, the
   quiz (pinned key [0, 1, 0, 3, 4]) and the exercises (6 questions across
   L1/L2/L3) — plus the two SOLUTION builders: ds71BirthdaySvg() (the
   birthday curve with the 23-person 50.7% point marked) and
   ds71MultiplicationSvg() (the multiplication method plate: the two-step
   pipeline and the five-key fractional parade). */

/* ------------------------------------------------------------------ */
/* THE BIRTHDAY CURVE (solution figure) — the shared-birthday          */
/* probability 1 − ∏(1 − i/365) drawn against the head count,        */
/* n = 0 … 60. The 50% gridline runs amber-dashed; the curve crosses   */
/* it at 23 people — the marked point 0.5073, the 50.7% census (A05).  */
/* The strip names the pair census: 253 pairs, each a 1-in-365 shot,   */
/* the expected matching pairs 253/365 ≈ 0.69.                          */
/* ------------------------------------------------------------------ */
function ds71BirthdaySvg(): string {
  const W = 1000
  const H = 470
  const px0 = 100
  const px1 = 940
  const py0 = 380
  const py1 = 90
  const xOf = (n: number) => px0 + (n / 60) * (px1 - px0)
  const yOf = (p: number) => py0 - p * (py0 - py1)

  let grid = ''
  const levels = [0.25, 0.5, 0.75, 1]
  levels.forEach((lv) => {
    grid +=
      '<line x1="' + px0 + '" y1="' + yOf(lv).toFixed(1) + '" x2="' + px1 + '" y2="' + yOf(lv).toFixed(1) + '" stroke="' + (lv === 0.5 ? '#d97706' : '#e2e8f0') + '" stroke-width="1"' + (lv === 0.5 ? ' stroke-dasharray="6 4"' : '') + '/>' +
      '<text x="' + (px0 - 10) + '" y="' + (yOf(lv) + 4).toFixed(1) + '" text-anchor="end" font-size="12" fill="#64748b">' + Math.round(lv * 100) + '%</text>'
  })
  grid += '<text x="' + (px0 - 10) + '" y="' + (py0 + 4) + '" text-anchor="end" font-size="12" fill="#64748b">0%</text>'

  let ticks = ''
  for (let n = 0; n <= 60; n += 10) {
    ticks +=
      '<line x1="' + xOf(n).toFixed(1) + '" y1="' + py0 + '" x2="' + xOf(n).toFixed(1) + '" y2="' + (py0 + 6) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + xOf(n).toFixed(1) + '" y="' + (py0 + 24) + '" text-anchor="middle" font-size="12" fill="#64748b">' + n + '</text>'
  }

  let pts = ''
  let q = 1
  for (let n = 0; n <= 60; n++) {
    if (n > 0) q *= 1 - (n - 1) / 365
    pts += (n === 0 ? 'M' : 'L') + xOf(n).toFixed(1) + ' ' + yOf(1 - q).toFixed(1)
  }

  const markX = xOf(23)
  const markY = yOf(0.5073)
  const mark =
    '<line x1="' + markX.toFixed(1) + '" y1="' + markY.toFixed(1) + '" x2="' + markX.toFixed(1) + '" y2="' + py0 + '" stroke="#7c3aed" stroke-width="1" stroke-dasharray="5 4"/>' +
    '<line x1="' + markX.toFixed(1) + '" y1="' + markY.toFixed(1) + '" x2="' + px0 + '" y2="' + markY.toFixed(1) + '" stroke="#7c3aed" stroke-width="1" stroke-dasharray="5 4"/>' +
    '<circle cx="' + markX.toFixed(1) + '" cy="' + markY.toFixed(1) + '" r="5.5" fill="#7c3aed"/>' +
    '<text x="' + (markX + 14).toFixed(1) + '" y="' + (markY - 8).toFixed(1) + '" font-size="13" font-weight="700" fill="#7c3aed">23 people — 50.7%</text>' +
    '<text x="' + markX.toFixed(1) + '" y="' + (py0 + 42) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n = 23</text>'

  const strip =
    '<rect x="16" y="418" width="968" height="44" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="438" font-size="12" fill="#1e293b">The census: 23 people make 253 pairs — each pair a 1-in-365 chance — so the expected matching pairs are 253/365 ≈ 0.69,</text>' +
    '<text x="32" y="456" font-size="12" fill="#334155">and yet the probability of at least one match already stands at 0.5073 — the pairs, not the people, do the counting.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The birthday curve: the probability that some two people in a room share a birthday, plotted against the head count from 0 to 60 people. The curve rises steeply and crosses the dashed amber 50 percent gridline at 23 people, where the marked point reads 50.7 percent — the engine value 1 minus the product of 1 minus i over 365 equals 0.5073. The strip notes that 23 people make 253 pairs, each pair a 1-in-365 chance, with expected matching pairs 253 over 365, about 0.69." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The birthday curve — the collision promise, computed</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The probability of a shared birthday against the head count: the crossing arrives at 23 people — long before the room is a tenth full.</text>' +
    '<line x1="' + px0 + '" y1="' + py1 + '" x2="' + px0 + '" y2="' + py0 + '" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<line x1="' + px0 + '" y1="' + py0 + '" x2="' + px1 + '" y2="' + py0 + '" stroke="#94a3b8" stroke-width="1.5"/>' +
    grid +
    '<path d="' + pts + '" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    ticks +
    mark +
    '<text transform="rotate(-90 40 235)" x="40" y="235" text-anchor="middle" font-size="12" fill="#64748b">probability of a shared birthday</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE MULTIPLICATION METHOD PLATE (solution figure) — the two-step     */
/* pipeline (key k → ×A ≈ 0.618 → product kA → keep the fractional     */
/* part → ×m, floor → slot 0 … m − 1) above the light walk: the unit    */
/* interval with the five consecutive keys’ fractional parts           */
/* 0.618, 0.236, 0.854, 0.472, 0.090 marked, each with its m = 7       */
/* slot chip (4, 1, 5, 3, 0). The strip states the advance law (A04).  */
/* ------------------------------------------------------------------ */
function ds71MultiplicationSvg(): string {
  const W = 1060
  const H = 430

  const box = (x: number, w: number, label: string): string =>
    '<rect x="' + x + '" y="92" width="' + w + '" height="44" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (x + w / 2) + '" y="118" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">' + label + '</text>'
  const arrow = (x1: number, x2: number): string =>
    '<line x1="' + x1 + '" y1="114" x2="' + (x2 - 7) + '" y2="114" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<polygon points="' + x2 + ',114 ' + (x2 - 8) + ',110 ' + (x2 - 8) + ',118" fill="#94a3b8"/>'

  const pipeline =
    '<text x="40" y="76" font-size="12.5" font-weight="700" fill="#1e293b">the two steps — multiply, then keep the fraction</text>' +
    box(40, 110, 'key k') +
    arrow(150, 196) +
    box(196, 140, 'product kA') +
    arrow(336, 382) +
    box(382, 210, 'fractional part of kA, in 0 … 1') +
    arrow(592, 660) +
    box(660, 170, 'slot 0 … m − 1') +
    '<text x="173" y="156" text-anchor="middle" font-size="12" fill="#334155">× A ≈ 0.618</text>' +
    '<text x="359" y="156" text-anchor="middle" font-size="12" fill="#334155">keep what stands right of the decimal point</text>' +
    '<text x="626" y="156" text-anchor="middle" font-size="12" fill="#334155">× m, then floor</text>' +
    '<text x="40" y="176" font-size="12" fill="#64748b">the constant is the golden-ratio neighbour — irrational, so the fractional parts never repeat their parade.</text>'

  const A = 0.618
  const fracs: number[] = []
  let f = 0
  for (let j = 1; j <= 5; j++) {
    f += A
    if (f >= 1) f -= 1
    fracs.push(f)
  }
  const ix0 = 90
  const iw = 900
  const xFrac = (v: number) => ix0 + v * iw

  let interval =
    '<rect x="' + ix0 + '" y="240" width="' + iw + '" height="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
  const marks = [0, 0.25, 0.5, 0.75, 1]
  marks.forEach((mv) => {
    interval +=
      '<line x1="' + xFrac(mv).toFixed(1) + '" y1="240" x2="' + xFrac(mv).toFixed(1) + '" y2="252" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + xFrac(mv).toFixed(1) + '" y="268" text-anchor="middle" font-size="12" fill="#64748b">' + mv + '</text>'
  })

  let parade =
    '<text x="40" y="212" font-size="12.5" font-weight="700" fill="#1e293b">the light walk — five consecutive keys under A ≈ 0.618</text>'
  fracs.forEach((fv, j) => {
    const x = xFrac(fv)
    const slot = Math.floor(7 * fv)
    const chip = 'slot ' + slot
    const chipW = 14 + chip.length * 7
    parade +=
      '<text x="' + x.toFixed(1) + '" y="232" text-anchor="middle" font-size="12" fill="#64748b">key k + ' + (j + 1) + '</text>' +
      '<circle cx="' + x.toFixed(1) + '" cy="244" r="5.5" fill="#2563eb"/>' +
      '<text x="' + x.toFixed(1) + '" y="292" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + fv.toFixed(3) + '</text>' +
      '<rect x="' + (x - chipW / 2).toFixed(1) + '" y="302" width="' + chipW + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + x.toFixed(1) + '" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + chip + '</text>'
  })

  const strip =
    '<rect x="16" y="344" width="1028" height="68" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="368" font-size="13" font-weight="700" fill="#1e293b">THE ADVANCE LAW — each +1 in the key adds A ≈ 0.618 to the product, so the fractional part advances and wraps: 0.618, 0.236, 0.854, 0.472, 0.090</text>' +
    '<text x="32" y="388" font-size="12" fill="#334155">five consecutive keys visit five distant neighbourhoods of the unit interval — scaled by m = 7 and floored: slots 4, 1, 5, 3, 0 — neighbours never share</text>' +
    '<text x="32" y="406" font-size="12" fill="#64748b">A ≈ 0.618 — the golden-ratio neighbour — is irrational: the parade never repeats, and no power of two can trap it</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The multiplication method plate: a pipeline of four boxes — the key k, multiplied by the constant A of about 0.618, giving the product kA; keeping the fractional part, a value between 0 and 1; then scaling by m and flooring to a slot from 0 to m minus 1. Below, the light walk: the unit interval from 0 to 1 with the five consecutive keys’ fractional parts marked — 0.618, 0.236, 0.854, 0.472 and 0.090 — each carrying its slot chip 4, 1, 5, 3 and 0 under m equal to 7. The strip states the advance law: each plus one in the key advances the fractional part by 0.618, wrapping past one." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The multiplication method — hash by the fractional multiply</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">h(k) = ⌊m · (kA mod 1)⌋ with A ≈ 0.618: multiply, keep what stands right of the decimal point, scale by m, floor.</text>' +
    pipeline +
    parade +
    interval +
    strip +
    '</svg>'
  )
}

export const blocks71c: Block[] = [
  { kind: 'heading', text: 'The multiplication method — hash by the fractional multiply' },
  {
    kind: 'para',
    text: 'The division method has a partner, and the register asks for it by name. The **multiplication method** operates in two steps. First, multiply the key $k$ by a constant $A$ with $0 < A < 1$ and keep only the **fractional part** of the product — the part that stands right of the decimal point, $kA - \\lfloor kA \\rfloor$. Second, scale that fraction by the table size and floor: the slot is $h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor$. The constant the register pins is $A \\approx 0.618$ — the **golden-ratio neighbour**, the irrational $(\\sqrt{5} - 1)/2$ that Knuth suggested as likely to work reasonably well, carried here at exactly the two digits the honest register prints. And the register’s discipline holds for this method as for every other: named honestly, walked lightly, no digit invented beyond the pin.',
  },
  {
    kind: 'formula',
    name: 'The multiplication method',
    latex: 'h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor, \\qquad 0 < A < 1, \\;\\; A \\approx 0.618',
    note: 'Multiply the key by A ≈ 0.618 — the golden-ratio neighbour — keep what stands right of the decimal point, scale by m, floor. The constant is irrational, so consecutive keys’ fractional parts never repeat their parade; the whole key’s arithmetic, not its low bits alone, reaches the slot.',
  },
  {
    kind: 'para',
    text: 'The method’s whole genius lives in the fractional part, and one law explains it. Take any key $k$ and watch what happens to key $k+1$: the product grows by exactly $A \\approx 0.618$, so the fractional part advances by 0.618 and wraps past 1 whenever the sum crosses it. Five consecutive keys therefore ride the fractions $0.618$, then $0.236$ (which is $1.236 - 1$), then $0.854$, then $0.472$, then $0.090$ — five keys visiting five distant neighbourhoods of the unit interval in five strides. And because $A$ is irrational, the march never repeats: no whole number of strides ever returns the fraction to where it started, so the keys’ slots cannot fall into the aligned ruts that patterned key sets dig into a power-of-two modulus. The multiply has mixed every bit of the key before any modulus is taken — which is precisely the property the division method has to buy with a prime.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The light walk — five consecutive keys through the fractional multiply',
    steps: [
      'Take the method’s law and the register’s constant: $h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor$ with $A \\approx 0.618$ and $m = 7$, the chapter’s standing table.',
      'So, watch the advance: each $+1$ in the key adds exactly 0.618 to the product, so the fractional parts of five consecutive keys run $0.618$, then $0.236$ (after $1.236$ wraps past 1), then $0.854$, then $0.472$, then $0.090$ — each step one addition and, when needed, one wrap.',
      'Now, scale by $m = 7$ and floor: $7 \\times 0.618 = 4.326$ → slot 4; $7 \\times 0.236 = 1.652$ → slot 1; $7 \\times 0.854 = 5.978$ → slot 5; $7 \\times 0.472 = 3.304$ → slot 3; $7 \\times 0.090 = 0.630$ → slot 0.',
      'Check the scatter: five consecutive keys, five distinct slots — 4, 1, 5, 3, 0 — no two neighbours sharing, and the parade cannot cycle because $A$ is irrational: an irrational stride around a unit circle never returns to its starting point.',
      'Hence the walk stays light, and honestly so: this lesson prints the method’s law — the advance, the wrap, the scatter — but no named PNR’s fractional part, because that extraction needs more digits of $A$ than the register’s honest 0.618 carries. The discipline of the walk, not the digits, is the lesson.',
    ],
    answer: 'Under A ≈ 0.618 and m = 7, five consecutive keys ride the fractional parts 0.618, 0.236, 0.854, 0.472, 0.090 and land in slots 4, 1, 5, 3, 0 — five keys, five distinct slots, the parade never repeating because the stride is irrational.',
  },
  {
    kind: 'para',
    text: 'Set the two methods side by side and their division of labour appears. The division method is one machine operation, transparent to the point of drawing on paper — and utterly dependent on the modulus, which must be a prime away from the powers of two so the key’s patterns cannot align with it. The multiplication method is one multiply and one shift, opaque in the best sense — the fractional part is not something the eye can predict — and indifferent to the modulus, which is why practice runs it with $m$ a power of two and lets the multiply do the mixing first. Neither method escapes the pigeonhole law: both compress a 49,752-key universe into seven slots, and both therefore guarantee collisions. What a good function buys is not the absence of collisions but their scatter — keys spread so that no slot’s chain grows long by design. How likely a collision is, even when the table has room to spare, is a question the register answers with a birthday party.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'TWO METHODS, ONE JOB',
    text: 'Both the division method and the multiplication method compress the universe into m slots — the pigeonhole law binds them equally, and both leave resolution to lesson 7.2’s disciplines. The division method: one division, transparent, prime modulus required. The multiplication method: one multiply and one shift, opaque, any modulus served. The examination register asks identification both ways — given h and a named key, name the slot — and the identification never needs more than the walk this lesson ran: the key, the modulus (or the constant), the slot.',
  },
  { kind: 'heading', text: 'The birthday census — the collision promise computed' },
  {
    kind: 'para',
    text: 'The pigeonhole law says a collision is certain when the keys outnumber the slots — the fifteen-into-seven census witnessed that. But the register’s deeper question is about the room where the table is not full: how likely is a collision when there is space to spare? The classical form of the question is the birthday room. How many people must stand in a room before two of them share a birthday — of 365 possible days, all equally likely? Intuition says about half the days, so about 183 people. The arithmetic says otherwise, and says it with a product, and the engine’s answer is pinned: **23 people, at 50.7%** — a shared birthday more likely than not before the room is a tenth full. Hashing is the same arithmetic wearing a railway coat: people are keys, birthdays are slots, and the census prices the collision promise on any table with room to spare.',
  },
  {
    kind: 'derivation',
    title: 'Why 23 people cross one-half',
    statement: 'Twenty-three people in a room of 365 possible birthdays: the probability that some two share a birthday is the engine’s 0.5073 — more likely than not. The walk is a product, not a sum.',
    steps: [
      {
        label: 'Seat the room one person at a time',
        formula: 'P(\\text{no match}) = \\prod_{i=1}^{n-1}\\left(1 - \\frac{i}{365}\\right)',
        explanation: 'The first person takes any day freely. Person i must avoid the i days already taken, contributing the factor (365 − i)/365, that is 1 − i/365. No one collides only if every factor holds at once.',
      },
      {
        label: 'Count the factors for 23 people',
        formula: 'n - 1 = 22 \\text{ factors}',
        explanation: 'Twenty-three people contribute twenty-two avoid-factors — the first person contributes none, because no day is taken when she arrives. The last factor is 343/365 ≈ 0.9397, the twenty-second person avoiding twenty-two days.',
      },
      {
        label: 'Watch the product fall',
        formula: '\\prod_{i=1}^{22}\\left(1 - \\frac{i}{365}\\right) \\approx 0.4927',
        explanation: 'Each factor is close to one — the very first is 364/365 ≈ 0.9973 — but there are twenty-two of them, and they multiply. By the twenty-third person the no-match probability has fallen below one-half, to 0.4927.',
      },
      {
        label: 'Take the complement',
        formula: '1 - 0.4927 = 0.5073',
        explanation: 'The match probability is everything the no-match product is not: one-half has been crossed, at exactly twenty-three people — the 50.7% census, the engine’s pinned value.',
      },
    ],
    result: 'At 23 people the shared-birthday probability stands at 0.5073 — 50.7% — and hashing inherits the arithmetic whole: keys into slots collide by the same product, with 365 replaced by the table’s m.',
  },
  {
    kind: 'para',
    text: 'Why does the crossing arrive so absurdly early? Because the room does not count people; it counts pairs. Twenty-three people make $23 \\times 22 / 2 = 253$ pairs, and every pair is, independently, a 1-in-365 shot at matching. The expected number of matching pairs is therefore $253/365 \\approx 0.69$ — under one — and yet the probability of at least one match is already past one-half, because the count is lumpy: just under half of all such rooms (the product says 0.4927 of them) hold no matching pair at all, while the rest hold one or two or three, and the split lands exactly at the coin flip. The pair census is the quadratic in disguise: double the people and the pairs nearly quadruple, and the collision promise climbs the curve the figure draws — past one-half at 23, and steeply onward from there.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Read the birthday census as the hash forecast',
    steps: [
      'Take the engine’s census at face value: 23 people, 365 possible birthdays, a shared birthday at 0.5073 — more likely than not.',
      'So, translate to hashing: people are keys, birthdays are slots — 23 keys hashed into a 365-slot table collide with probability 0.5073, by the same product with 365 standing in for m.',
      'Now, read the lesson’s own registers against it: the seven-slot census had no need of probability — fifteen keys into seven slots are forced to collide by the pigeonhole law, chains of three and all; and the grown thirty-one-slot table lesson 7.3 prices rides this same curve, fifteen keys still colliding far more often than a sparse intuition expects.',
      'Check the size of the surprise: the naive reading — half the days, half the chance — asks for 183 people; the product crosses at 23, sixteen times fewer, because what multiplies is the pair census 253, which grows as the square of the head count.',
      'Hence the chapter’s posture: the collision is not a design failure to apologise for but a promise the arithmetic makes — 50.7% at twenty-three among three hundred sixty-five — and living with that promise is precisely lesson 7.2’s subject.',
    ],
    answer: '23 keys into 365 slots collide at 50.7% — the engine’s 1 − ∏(1 − i/365) = 0.5073 over the 22 factors; the naive 183-people reading misses the quadratic pair census (253 pairs), which crosses one-half at 23, sixteen times fewer.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE PAIRS, NOT THE PEOPLE',
    text: 'The birthday census is quadratic arithmetic wearing a party hat. n people make n(n − 1)/2 pairs — 23 people make 253 — and each pair is a 1-in-365 shot: the room is only 23/365 ≈ 6.3% full when the match becomes coin-flip likely. This is the single most counter-intuitive number in the chapter’s register, and it is also the most practical: it says that a hash table with room to spare still collides early and often, and that the resolution disciplines of lesson 7.2 are not insurance for unlucky days — they are the table’s daily furniture.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by arithmetic, not by accident, and four families repeat. First, hash-function identification: given h and a named key, name the slot — Kiran 47187 rides slot 0 under h(k) = k mod 7, and the two standing traps are the quotient (6741 is not a slot) and the modulus itself (7 is not a slot; the slots run 0 … 6). Second, the modulus-choice trap: why a prime not close to a power of two — because $k \\bmod 2^p$ keeps only the lowest p bits, witnessed by Anaya 41207 and Omkar 49751 both hashing to 7 under m = 16, their 8,544 gap an exact multiple of the modulus. Third, direct-address sizing: 49,752 slots for the 41207 … 49751 register — off-by-one options (49,751) and span options (8,545) are the planted errors. Fourth, the birthday census as a probability item: 23 people, 50.7%, the product over 22 factors. The neighbouring families arrive with the next seats — 7.2’s probe-sequence traces, 7.3’s load-factor arithmetic — but these four are this lesson’s, and they never leave the paper.',
  },
  {
    kind: 'para',
    text: 'The lesson opened with a promise and a price, and it closes having named both. The promise: the roster found in one read — direct addressing delivers it literally and pays 49,752 slots; the hash function delivers it on average and pays in collisions the birthday census has now priced. The lesson’s own ledger of what was built: the direct-address witness (one read, forty-nine thousand slots of waste); the division census (three chains of three, two pairs, two lone keys, 5 of 7 slots colliding, Kiran third in slot 0’s chain); the good-modulus law (a prime away from the powers of two, the low-bits trap witnessed on the roster’s two ends); the multiplication method (the golden-ratio constant, the advance walk); and the birthday arithmetic (23 among 365 at 50.7%). What is still missing is the furniture for living with the census — the chains this lesson drew must be built, walked, priced and, when the table grows too full, re-seated at a larger modulus. That is lesson 7.2’s whole subject, and the census it will inherit is exactly the one this lesson leaves on the desk.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s register holds fifteen PNRs, Anaya 41207 through Omkar 49751. If the desk files the register by direct addressing — slot k holds the key-k record — how large must the table be, and why?',
        options: [
          '49,752 slots — one for every possible key from 0 through 49751, the largest PNR: the table is sized by the key space, not by the roster.',
          '15 slots — one per passenger: the keys can be packed beside each other with no gaps, since only the seated records matter.',
          '8,545 slots — the span from 41207 to 49751 inclusive: the keys below the roster’s floor will never need cells.',
          '49,751 slots — indexing 1 through 49751, with the zero slot saved by starting the key space at one.',
          '7 slots — the compressed register: direct addressing is just the division method h(k) = k mod 7 in disguise, and the two cost the same.',
        ],
        answer: 0,
        explain:
          'Option 0 is the direct-address law: the key IS the index, so every possible key needs its own slot — the universe here runs from 0 through 49751, and 49751 + 1 = 49,752 slots; of these the census seats 15 and leaves 49,737 empty, 41,207 of them leading waste below the roster’s floor. Option 1 describes packing, which direct addressing cannot do: with slot k holding key k there is nothing to pack — remove the gaps and the key is no longer the index, and a search would need to find the record first. Option 2 prices the span, 49751 − 41207 + 1 = 8,545, but a span-bounded table only works when the whole universe is known to lie inside the band — a direct-address table must serve any key that might ever be searched or booked, including every key from 0 upward; the span table is really a different scheme (an offset index), not direct addressing. Option 3 is the classic off-by-one: keys 0 … 49751 number 49,752, so dropping slot 0 saves exactly one slot of the 49,752 — a rounding error against the waste, and it leaves the key 0 homeless. Option 4 confuses the two structures of the lesson: direct addressing runs no function at all, while the seven-slot table is the hash table — the chapter’s fix for this very waste — and it does not cost the same: it trades 49,752 slots for the collisions the census counted, 5 of 7 slots colliding.',
      },
      {
        q: 'The desk hashes the register by the division method with m = 7. Which slot does Kiran’s PNR 47187 take?',
        options: [
          'slot 7 — the modulus names the slot directly: dividing by 7 must land the key on slot 7.',
          'slot 0 — 47187 = 7 × 6741 exactly, so the remainder is 0: h(47187) = 47187 mod 7 = 0.',
          'slot 6741 — the quotient: the division method keeps how many whole sevens fit inside the key.',
          'slot 3 — Kiran is the third member of slot 0’s chain, so the chain position names her slot.',
          'slot 6 — the digit sum 4 + 7 + 1 + 8 + 7 = 27, and 27 mod 7 = 6: hash the digits, not the number.',
        ],
        answer: 1,
        explain:
          'Option 1 is the walk the lesson ran: 47187 = 7 × 6741 + 0, so the remainder — the slot — is 0, and Kiran rides slot 0, third in its chain behind Bhaskar 41538 and Chinmay 42189. Option 0 is the modulus trap: the slots run 0 … 6 under m = 7 — slot 7 does not exist, and a key congruent to 0 lands on slot 0, never on slot 7. Option 2 is the quotient trap, the examination register’s oldest: the quotient 6741 says how many whole sevens fit the key, and it is discarded — the remainder alone is the slot. Option 3 mistakes the chain position for the slot: Kiran’s being third in the chain is a fact about the collision discipline, not about the hash — her slot is h(47187) = 0, and she happens to be the third key seated there. Option 4’s digit folding is a different hash family altogether — summing or folding a key’s digits is not the division method — and its arithmetic lands elsewhere: the digit sum 27 hashes to 27 mod 7 = 6, which is slot 6’s territory — Farid, Gauri and Indrayani’s chain — not Kiran’s.',
      },
      {
        q: 'The engine hashes all fifteen PNRs by h(k) = k mod 7. Which census does the seven-slot table hold?',
        options: [
          'Slots 0, 2 and 6 hold chains of three (Bhaskar–Chinmay–Kiran; Esha–Harsh–Omkar; Farid–Gauri–Indrayani); slots 3 and 5 hold pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 hold lone keys (Mandar; Lalita).',
          'Fifteen distinct slots — the division method spreads the roster one key per slot, since every PNR is distinct.',
          'Every slot holds exactly two or three keys — fifteen keys over seven slots must come out nearly uniform, and the census confirms it.',
          'Slot 0 alone holds the longest chain — five keys — while every other slot holds at most two.',
          'Slots 3 and 5 hold the chains of three, and slots 0, 2 and 6 hold the pairs — the census, with the heavy chains parked on the odd slots.',
        ],
        answer: 0,
        explain:
          'Option 0 is the engine’s census, verified key by key: 41538, 42189 and 47187 all leave remainder 0; 43311, 45264 and 49751 all leave remainder 2; 43952, 44603 and 45905 all leave remainder 6 — three chains of three; 42640 and 46546 share slot 3, 41207 and 49110 share slot 5 — two pairs; 48469 rides slot 1 and 47828 rides slot 4 alone — two lone keys; 5 of 7 slots collide. Option 1 is impossible by the pigeonhole law: fifteen keys into seven slots cannot be all-distinct — seven slots holding at most one key each could hold seven keys, not fifteen. Option 2 is the uniform intuition, and the census refutes it: Mandar and Lalita ride their slots alone, because hashing spreads keys on average, never per slot — ⌈15/7⌉ = 3 is a floor some slot must reach, not a ceiling every slot reaches. Option 3 invents a chain of five: the longest chain the arithmetic produced is 3 — the pigeonhole floor met exactly — and it appears three times over (slots 0, 2 and 6), not once. Option 4 is the census scrambled — a symmetry preference with no arithmetic behind it: the remainders put the threes on slots 0, 2 and 6 and the pairs on 3 and 5, and the census is what the arithmetic says, never what balance would prefer.',
      },
      {
        q: 'Why does the register prefer a prime modulus not close to a power of two for the division method?',
        options: [
          'A prime modulus makes the remainder cheaper to compute — primes divide evenly in binary, saving the machine work.',
          'A power-of-two modulus collides every key with its neighbours — consecutive keys always hash together under $m = 2^p$.',
          'A prime modulus guarantees no collisions — the remainder map is one-to-one whenever m is prime.',
          'A power-of-two modulus keeps only the key’s low bits — $k \\bmod 2^p$ is just the lowest p bits, so the PNR’s leading digits vanish and keys differing by a multiple of the modulus collide by construction; a prime away from the powers of two lets all the key’s arithmetic reach the slot.',
          'The prime must exceed the number of keys — with fifteen keys the modulus 7 is wrong, and 31 is the smallest honest choice.',
        ],
        answer: 3,
        explain:
          'Option 3 is the low-bits law: dividing by $2^p$ reads off exactly the lowest p bits of the key, so every higher bit — the leading digits that name the booking blocks — vanishes from the hash; the witness is the roster’s two ends, Anaya 41207 and Omkar 49751, both ≡ 7 under m = 16 because their 8,544 gap is 534 × 16 — an exact multiple of the modulus. A prime away from the powers of two shares no factor with the round-number patterns real key sets carry, so every part of the key’s arithmetic can reach the slot. Option 0 is false economy: the division cost does not depend on the modulus’s primality — and no machine divides by primes “evenly”; the choice is about collision structure, not division speed. Option 1 states the wrong failure: under $m = 2^p$, consecutive keys land in consecutive slots (k and k+1 hash to adjacent slots) — the failure is alignment, not adjacency: keys differing by multiples of the modulus, and patterns whose endings repeat, collapse together. Option 2 demands the impossible: a one-to-one map from a 49,752-key universe into seven slots cannot exist whatever m is — the pigeonhole law binds primes as firmly as powers of two; the prime makes collisions unpatterned, not absent. Option 4 mixes up two laws: the modulus’s primality is about the key patterns (this lesson), while the m-versus-n relation is the load-factor arithmetic of lesson 7.3 — and 7 is not “wrong” for fifteen keys: the seven-slot census is walked honestly throughout, chains and all.',
      },
      {
        q: 'The birthday census: how many people make a shared birthday more likely than not, and at what probability?',
        options: [
          '183 people — half of the 365 days: with half the days taken, the match crosses one-half.',
          '365 people — one for every day of the year, so a shared birthday becomes certain: 100%.',
          '23 people — but the chance is only 23/365 ≈ 6.3%: twenty-three keys among 365 slots barely collide at all.',
          '12 people — their 66 pairs each match with probability one-half, since any two people share a birthday half the time.',
          '23 people — the engine’s product 1 − ∏(1 − i/365) over the 22 factors crosses one-half at 0.5073: 50.7%.',
        ],
        answer: 4,
        explain:
          'Option 4 is the pinned census: the no-match product over the 22 factors ∏(1 − i/365) for i = 1 … 22 falls to 0.4927 by the twenty-third person, and its complement 1 − 0.4927 = 0.5073 — a shared birthday more likely than not at 23 people, 50.7%. Option 0 is the linear intuition — half the days, half the chance — and it is the one the census exists to refute: 183 people are far past the crossing, and the naive reading misses that the room counts pairs (23 people already make 253), not people. Option 1 overshoots by a certainty that arrives absurdly late: with one person per day the match is indeed certain, but the curve crossed one-half at 23 — sixteen times fewer people than 365 — and long before the room was full. Option 2 misprices the event: 23/365 ≈ 6.3% is the chance that a single other person lands on one fixed day — the census prices “some pair among the 253 pairs matches,” a very different event, and it stands at 50.7%. Option 3 treats each pair as a coin flip — but any two people share a birthday with probability 1/365, not one-half, and twelve people make 66 pairs whose expected matches run at 66/365 ≈ 0.18 — nowhere near a likelihood, let alone a coin flip’s.',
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
            q: 'The direct-address drill. The desk files the fifteen-PNR register — Anaya 41207 through Omkar 49751 — by direct addressing. Size the table, walk the one-read search for Kiran and for Omkar, and price the empty ledger region by region.',
            solution: [
              'Take the roster’s fifteen PNRs and the direct-address law: slot k holds the key-k record, so the table must offer a slot to every possible key from 0 up to the largest PNR.',
              'So, size the table: indices run 0 … 49751 — that is 49751 + 1 = 49,752 slots, sized by the key space and not by the roster.',
              'Now, run the searches: Kiran — read slot 47187, one probe, O(1); Omkar — read slot 49751, one probe, O(1); the promise holds on every key, worst-case included.',
              'Check the empty ledger: slots 0 … 41206 — 41,207 of them, the leading waste — hold nothing; inside the roster band 41207 … 49751 (8,545 slots) the fifteen passengers sit with 8,530 gaps around them; in all, 49,752 − 15 = 49,737 slots stand empty.',
              'Hence the ledger’s one-line honesty: 15 of 49,752 slots used — the ratio 15/49,752 ≈ 0.0003, one used slot in every ≈ 3,317 — the one-read promise bought with a table three thousand times the roster’s size.',
            ],
            answer:
              'The direct-address table spans 0 … 49751 — 49,752 slots: 15 seated, 49,737 empty (41,207 leading, 8,530 interior); Kiran at slot 47187 and Omkar at slot 49751 are each found in one read, O(1) worst-case.',
          },
          {
            q: 'The division drill. Under h(k) = k mod 7, name the slot for Kiran 47187, Mandar 48469, Lalita 47828, and the head of each chain of three — Bhaskar 41538, Esha 43311 and Farid 43952 — giving each key’s division identity.',
            solution: [
              'Take the six named keys, the modulus m = 7, and the division identity k = 7 · q + r — the remainder r is the slot; the quotient q and the modulus are never slots.',
              'So, the lone riders and Kiran: Kiran 47187 = 7 × 6741 + 0 → slot 0; Mandar 48469 = 7 × 6924 + 1 → slot 1; Lalita 47828 = 7 × 6832 + 4 → slot 4.',
              'Now, the chain heads: Bhaskar 41538 = 7 × 5934 + 0 → slot 0 (Kiran’s chain); Esha 43311 = 7 × 6187 + 2 → slot 2; Farid 43952 = 7 × 6278 + 6 → slot 6.',
              'Check each identity by multiplying back: 7 × 6741 = 47187, 7 × 6924 = 48468, 7 × 6832 = 47824, 7 × 5934 = 41538, 7 × 6187 = 43309, 7 × 6278 = 43946 — and the remainders 0, 1, 4, 0, 2, 6 fall out exactly as the slots claim.',
              'Hence the six landings — Kiran slot 0, Mandar slot 1, Lalita slot 4, Bhaskar slot 0, Esha slot 2, Farid slot 6 — each named by the key, the modulus and the remainder: exactly the GATE S4 identification family.',
            ],
            answer:
              'Kiran 47187 → slot 0 (7 × 6741 + 0); Mandar 48469 → slot 1 (7 × 6924 + 1); Lalita 47828 → slot 4 (7 × 6832 + 4); Bhaskar 41538 → slot 0 (7 × 5934 + 0); Esha 43311 → slot 2 (7 × 6187 + 2); Farid 43952 → slot 6 (7 × 6278 + 6).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The full census walk. Hash all fifteen PNRs by h(k) = k mod 7, name the census slot by slot, and verify: how many slots collide, what is the longest chain, who rides it third, and why does the pigeonhole law guarantee a chain of three before any key is hashed at all?',
            solution: [
              'Take the fifteen keys in roster order and hash each by the remainder after division by 7 — Anaya 41207 → 5, Bhaskar 41538 → 0, Chinmay 42189 → 0, Divya 42640 → 3, Esha 43311 → 2, Farid 43952 → 6, Gauri 44603 → 6, Harsh 45264 → 2, Indrayani 45905 → 6, Jayant 46546 → 3, Kiran 47187 → 0, Lalita 47828 → 4, Mandar 48469 → 1, Niraja 49110 → 5, Omkar 49751 → 2.',
              'So, the census by slot: slot 0 — Bhaskar 41538, Chinmay 42189, Kiran 47187; slot 2 — Esha 43311, Harsh 45264, Omkar 49751; slot 6 — Farid 43952, Gauri 44603, Indrayani 45905 — three chains of three; slot 3 — Divya 42640, Jayant 46546; slot 5 — Anaya 41207, Niraja 49110 — two pairs; slot 1 — Mandar 48469; slot 4 — Lalita 47828 — two lone keys.',
              'Now, verify the count: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 — every key seated; and the colliding slots are 0, 2, 3, 5 and 6 — five of seven.',
              'Check the worst-case walk: the longest chain holds 3 of the 15 keys, and Kiran 47187 rides slot 0 third in that chain — a search for Kiran examines Bhaskar, then Chinmay, then her: three probes.',
              'Hence the pigeonhole reading: fifteen keys into seven slots force some slot to hold at least ⌈15/7⌉ = 3 keys — seven slots holding at most two keys each could hold at most fourteen — so the census’s chains of three are the floor met, three times over, before any function is even chosen.',
            ],
            answer:
              'Slots 0, 2 and 6 hold chains of three (Bhaskar–Chinmay–Kiran; Esha–Harsh–Omkar; Farid–Gauri–Indrayani); slots 3 and 5 hold pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 hold lone keys (Mandar; Lalita); 5 of 7 slots collide, the longest chain is 3 — Kiran third in slot 0’s, a 3-probe walk — and the pigeonhole floor ⌈15/7⌉ = 3 was guaranteed in advance.',
          },
          {
            q: 'The modulus trap, priced. The desk considers the convenient power-of-two table m = 16 instead of the prime m = 7. Hash Anaya 41207 and Omkar 49751 under both moduli, explain the collision the power of two forces, and state the register’s law with its honest footnote about this chapter’s own witnesses.',
            solution: [
              'Take the two ends of the register — Anaya 41207, the smallest PNR, and Omkar 49751, the largest — and hash both under m = 16: 41207 = 16 × 2575 + 7 → slot 7; 49751 = 16 × 3109 + 7 → slot 7 — the two ends collide.',
              'So, explain the collision: 49751 − 41207 = 8544 = 534 × 16 — the gap between the keys is an exact multiple of the modulus, and any two keys differing by a multiple of the modulus land together by construction; under m = 16 the hash sees only each key’s last four bits, and the leading digits — the 41… and the 49… that name the booking blocks — vanish entirely.',
              'Now, hash the same two under the prime m = 7: Anaya 41207 = 7 × 5886 + 5 → slot 5; Omkar 49751 = 7 × 7107 + 2 → slot 2 — the ends land apart, because 7 shares no factor with the roster’s spacing and every part of the keys’ arithmetic reaches the remainder.',
              'Check the register’s law: prefer a prime not close to an exact power of two — the power-of-two modulus keeps only the low bits, the prime keeps all the arithmetic — and the footnote: the chapter’s own witnesses, 7 = 2³ − 1 and 31 = 2⁵ − 1, sit one below powers of two, chosen small enough to walk on paper, with the law stated for practice scale.',
              'Hence the trap is priced: the power of two saves nothing that a good prime costs, and it silently files wide-apart keys together whenever their difference is a multiple of the modulus — the low-bits law witnessed on the roster’s own two ends.',
            ],
            answer:
              'Under m = 16 both Anaya 41207 and Omkar 49751 hash to slot 7 (16 × 2575 + 7 and 16 × 3109 + 7), because their difference 8,544 = 534 × 16 is a multiple of the modulus and only the last four bits survive; under m = 7 they land apart — slots 5 and 2. The register prefers a prime not close to a power of two (the chapter’s 7 and 31 are the small walking witnesses).',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The birthday census, computed. Walk the room to 23 people: build the no-match product, count its factors, land on the engine’s 0.5073, and then explain — with the pair census — why the crossing arrives so early. Close by translating the census into the hash table’s forecast.',
            solution: [
              'Take the room one person at a time: the first person takes any day (365/365); person i must avoid the i days already taken, contributing the factor (365 − i)/365 — that is 1 − i/365.',
              'So, for 23 people the no-match probability is the product of the 22 factors ∏(1 − i/365) for i = 1 … 22 — each factor close to one (the first is 364/365 ≈ 0.9973, the last 343/365 ≈ 0.9397), but twenty-two of them multiply down to the engine’s 0.4927.',
              'Now, take the complement: 1 − 0.4927 = 0.5073 — the shared-birthday probability crosses one-half at 23 people: 50.7%, more likely than not.',
              'Check why so early: the 23 people make 23 × 22/2 = 253 pairs, each an independent 1-in-365 shot, so the expected matching pairs are 253/365 ≈ 0.69 — and the probability of at least one match is already past one-half because the count is lumpy: 0.4927 of such rooms hold no matching pair, the rest hold one or more.',
              'Hence the forecast for hashing: people are keys, birthdays are slots — 23 keys into a 365-slot table collide at 50.7%, and the same product prices any table with room to spare: the collision is the arithmetic’s promise, and the disciplines that live with it are lesson 7.2’s subject.',
            ],
            answer:
              'The no-match product over the 22 factors ∏(1 − i/365) ≈ 0.4927, its complement 0.5073 — 23 people, 50.7%; 253 pairs with expected matches 253/365 ≈ 0.69 explain the early crossing, and the hash table inherits the same arithmetic with m in place of 365.',
            figures: [
              {
                caption:
                  'The birthday curve for this solution: the shared-birthday probability against the head count, rising steeply to cross the dashed 50% gridline at 23 people — the marked point 0.5073, the engine’s 50.7% census. The strip names the pair census: 253 pairs, each a 1-in-365 shot, expected matches 253/365 ≈ 0.69.',
                svg: ds71BirthdaySvg(),
              },
            ],
          },
          {
            q: 'The multiplication method, walked. State the method’s law with its constant, walk five consecutive keys through the fractional advance, land their slots under m = 7, and explain why the walk stays light — no named PNR’s fractional part — and why the method is indifferent to the modulus’s shape.',
            solution: [
              'Take the law: h(k) = ⌊m · (kA mod 1)⌋ with 0 < A < 1, the register pinning A ≈ 0.618 — the golden-ratio neighbour, the irrational (√5 − 1)/2 Knuth suggested, carried at exactly the two digits the register prints.',
              'So, walk the advance: each +1 in the key adds exactly 0.618 to the product, so the fractional parts of five consecutive keys run 0.618, then 0.236 (1.236 − 1), then 0.854, then 0.472, then 0.090 — one addition per step, wrapping past 1 whenever the sum crosses it.',
              'Now, scale by m = 7 and floor: 7 × 0.618 = 4.326 → slot 4; 7 × 0.236 = 1.652 → slot 1; 7 × 0.854 = 5.978 → slot 5; 7 × 0.472 = 3.304 → slot 3; 7 × 0.090 = 0.630 → slot 0 — five consecutive keys, five distinct slots.',
              'Check why the walk stays light: printing a named PNR’s fractional part — Kiran’s 47187 under A ≈ 0.618 — would need more digits of A than the register carries, since the fraction is sensitive to every digit of the constant; the lesson walks the law (the advance, the wrap, the scatter) and invents no digits.',
              'Hence the indifference: the multiply has already mixed every bit of the key into the fractional part before any modulus is taken, so no modulus’s shape can trap the patterns the way $k \\bmod 2^p$ traps the low bits — which is why practice may run the method with m a power of two while the division method must buy a prime.',
            ],
            answer:
              'h(k) = ⌊m · (kA mod 1)⌋ with A ≈ 0.618: five consecutive keys ride the fractions 0.618, 0.236, 0.854, 0.472, 0.090 into slots 4, 1, 5, 3, 0 under m = 7 — the irrational stride never repeats, the multiply mixes all the bits, and the modulus’s shape is free.',
            figures: [
              {
                caption:
                  'The multiplication method plate for this solution: the two-step pipeline — key k, multiplied by A ≈ 0.618, fractional part kept, scaled by m and floored — above the light walk, the unit interval carrying the five consecutive keys’ fractional parts 0.618, 0.236, 0.854, 0.472 and 0.090, each with its m = 7 slot chip (4, 1, 5, 3, 0). The strip states the advance law.',
                svg: ds71MultiplicationSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
