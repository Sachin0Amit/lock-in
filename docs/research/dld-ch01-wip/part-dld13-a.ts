/**
 * part-dld13-a.ts — lesson 1.3 'Complements and Signed Representation', FIRST THIRD.
 * Seat agent DLD13-a (CS RUN 16 swarm). Content: spec sections 1-3:
 *   1 'Subtraction Without Subtracting'  2 'The Decimal Complements'  3 'Subtraction by Ten's Complement'
 * Self-contained: the one SVG builder used in this stretch (cf13FlowSvg) lives here.
 * Every number is pinned in pins-dld1.txt (seat 1.3) or one honest step from it.
 * Figure 1 of the lesson is the two-case decision diagram; Illustrations 1-5 number per lesson.
 */

import type { Block } from '../../../src/data/library/types'

/* ================================================================ */
/* FIGURE 1 — the two-case decision diagram for subtraction with    */
/* the r's complement: end carry -> discard, positive; no carry ->  */
/* complement the sum, negative. Runs the pinned decimal cases:     */
/* 8340 - 4520 (carry) and 4520 - 8340 (no carry).                  */
/* ================================================================ */
function cf13FlowSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const ok = '#059669'
  const bad = '#dc2626'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const s: string[] = []
  s.push(`<svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="Decision diagram for subtraction with the r's complement. Start: form the sum of M and the r's complement of N. Decision: does the sum produce an end carry 1? Case A, end carry: discard the carry, the remaining digits are the answer and it is positive. Pinned run: 8340 minus 4520 becomes 8340 plus 5480 = 13820, discard the 1, answer 3820, check 8340 minus 3820 = 4520. Case B, no carry: the sum is the complement of the true answer, complement it and negate. Pinned run: 4520 minus 8340 becomes 4520 plus 1660 = 6180, then 10000 minus 6180 = 3820, attach the minus, answer minus 3820. Footer: the end carry settles the sign.">`)
  /* start box */
  s.push(`<rect x="280" y="16" width="240" height="46" rx="9" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<text x="400" y="35" font-size="12" fill="${ink}" text-anchor="middle" font-weight="bold">Form the sum</text>`)
  s.push(`<text x="400" y="53" font-size="13.5" fill="${accent}" text-anchor="middle" font-weight="bold">M + (r&#8319; &#8722; N)</text>`)
  /* arrow into the decision */
  s.push(`<line x1="400" y1="62" x2="400" y2="80" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<polygon points="395,78 405,78 400,88" fill="${muted}"/>`)
  /* decision diamond */
  s.push(`<polygon points="400,90 520,132 400,174 280,132" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.5"/>`)
  s.push(`<text x="400" y="127" font-size="12" fill="${ink}" text-anchor="middle">Does the sum produce</text>`)
  s.push(`<text x="400" y="143" font-size="12" fill="${ink}" text-anchor="middle">an end carry 1?</text>`)
  /* split: spine from the diamond's bottom tip to both case columns */
  s.push(`<line x1="400" y1="174" x2="400" y2="190" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<line x1="180" y1="190" x2="620" y2="190" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<line x1="180" y1="190" x2="180" y2="197" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<polygon points="175,197 185,197 180,205" fill="${muted}"/>`)
  s.push(`<line x1="620" y1="190" x2="620" y2="197" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<polygon points="615,197 625,197 620,205" fill="${muted}"/>`)
  s.push(`<text x="180" y="183" font-size="11" fill="${muted}" text-anchor="middle">Yes — an end carry 1 appears</text>`)
  s.push(`<text x="620" y="183" font-size="11" fill="${muted}" text-anchor="middle">No — no end carry</text>`)
  /* Case A — end carry (success) */
  s.push(`<rect x="40" y="206" width="280" height="192" rx="9" fill="${ok}" fill-opacity="0.1" stroke="${ok}" stroke-width="1.5"/>`)
  s.push(`<text x="180" y="230" font-size="12" fill="${ok}" text-anchor="middle" font-weight="bold">CASE A — END CARRY</text>`)
  s.push(`<text x="180" y="252" font-size="11.5" fill="${ink}" text-anchor="middle">Discard the end carry 1;</text>`)
  s.push(`<text x="180" y="268" font-size="11.5" fill="${ink}" text-anchor="middle">the remaining digits are the</text>`)
  s.push(`<text x="180" y="284" font-size="11.5" fill="${ink}" text-anchor="middle">answer — and it is positive.</text>`)
  s.push(`<line x1="60" y1="300" x2="300" y2="300" stroke="${ok}" stroke-opacity="0.35" stroke-width="1"/>`)
  s.push(`<text x="180" y="322" font-size="12.5" fill="${ink}" text-anchor="middle" font-weight="bold">8340 − 4520</text>`)
  s.push(`<text x="180" y="340" font-size="11.5" fill="${muted}" text-anchor="middle">8340 + 5480 = 13820</text>`)
  s.push(`<text x="180" y="358" font-size="11.5" fill="${ok}" text-anchor="middle">discard the 1 → 3820</text>`)
  s.push(`<text x="180" y="378" font-size="11" fill="${muted}" text-anchor="middle">check: 8340 − 3820 = 4520</text>`)
  /* Case B — no carry (danger) */
  s.push(`<rect x="480" y="206" width="280" height="192" rx="9" fill="${bad}" fill-opacity="0.1" stroke="${bad}" stroke-width="1.5"/>`)
  s.push(`<text x="620" y="230" font-size="12" fill="${bad}" text-anchor="middle" font-weight="bold">CASE B — NO CARRY</text>`)
  s.push(`<text x="620" y="252" font-size="11.5" fill="${ink}" text-anchor="middle">The sum is the complement</text>`)
  s.push(`<text x="620" y="268" font-size="11.5" fill="${ink}" text-anchor="middle">of the true answer:</text>`)
  s.push(`<text x="620" y="284" font-size="11.5" fill="${ink}" text-anchor="middle">complement it — and negate.</text>`)
  s.push(`<line x1="500" y1="300" x2="740" y2="300" stroke="${bad}" stroke-opacity="0.35" stroke-width="1"/>`)
  s.push(`<text x="620" y="322" font-size="12.5" fill="${ink}" text-anchor="middle" font-weight="bold">4520 − 8340</text>`)
  s.push(`<text x="620" y="340" font-size="11.5" fill="${muted}" text-anchor="middle">4520 + 1660 = 6180</text>`)
  s.push(`<text x="620" y="358" font-size="11.5" fill="${bad}" text-anchor="middle">10000 − 6180 = 3820</text>`)
  s.push(`<text x="620" y="378" font-size="11.5" fill="${bad}" text-anchor="middle" font-weight="bold">attach the minus: −3820</text>`)
  /* footer */
  s.push(`<text x="400" y="422" font-size="11.5" fill="${muted}" text-anchor="middle">The end carry settles the sign: carry out → discard it, answer positive; no carry → complement the sum, answer negative.</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* BLOCKS — spec sections 1-3 (first third of the lesson)           */
/* ================================================================ */
export const blocks13a: Block[] = [
  /* ---------------- 1. Subtraction Without Subtracting ---------------- */
  { kind: 'heading', text: 'Subtraction Without Subtracting' },
  { kind: 'para', text: "Subtraction looks like a second operation, and for a human on paper it is one: borrow, cross out, carry the debt leftward. For a machine, though, every second operation is a second circuit - and a subtracting circuit is not a small cousin of the adding one, because a borrow is a debt that can ripple across the whole word and must be detected, delayed and settled. So the designers priced the problem honestly and found a better deal: if numbers live in a fixed frame of $n$ digits, then each number $N$ has a partner, called its **complement**, with the property that $N$ plus its partner lands exactly on a clean boundary of the frame - and once that partner can be produced cheaply, $M - N$ becomes $M$ plus the partner of $N$, and the subtractor is never built at all. Mechanical calculators were doing this generations before electronics, with geared wheels that held nines' complements; the electronic machine inherited the trick and made it the spine of its arithmetic. This lesson builds the trick from the ground up: first in decimal, where you can check every digit by hand, then in binary, where real machines actually live." },
  { kind: 'terms', items: [
    { term: 'complement', def: "the amount that must be added to a number $N$ to land exactly on a chosen reference - in this lesson, a power of the radix such as $10^4 = 10000$." },
    { term: "radix complement (r's complement)", def: "for an $n$-digit number $N$ in base $r$: the value $r^n - N$. In decimal this is the 10's complement; in binary, the 2's complement." },
    { term: "diminished radix complement ((r-1)'s complement)", def: "the value $r^n - 1 - N$ - one less than the radix complement's reference. In decimal, the 9's complement; in binary, the 1's complement." },
    { term: 'end carry', def: "the carry that escapes past the most significant digit when an addition overflows the $n$-digit frame. In complement subtraction its presence or absence IS the sign of the answer." },
  ] },
  { kind: 'callout', tone: 'definition', title: "Definition — the r's complement", text: "For an unsigned $n$-digit number $N$ in base $r$, the **$r$'s complement** (the **radix complement**) is said to be $r^n - N$: the amount that completes $N$ to the next power of the radix. Symbolically, in a 4-digit decimal frame the radix is $r = 10$ and the reference is $10^4 = 10000$, so the 10's complement of $(5470)_{10}$ is $10000 - 5470 = 4530$ - and indeed $5470 + 4530 = 10000$ exactly." },
  { kind: 'callout', tone: 'definition', title: "Definition — the (r-1)'s complement", text: "For the same $N$, the **$(r-1)$'s complement** (the **diminished radix complement**) is said to be $r^n - 1 - N$: one less than the radix reference. Its practical virtue is that $r^n - 1$ is a string of $n$ digits each equal to $r - 1$ - in a 4-digit decimal frame, $9999$ - so the subtraction never borrows: each digit is complemented on its own. The 9's complement of $(5470)_{10}$ is $9999 - 5470 = 4529$, digit by digit: $5$ becomes $4$, $4$ becomes $5$, $7$ becomes $2$, $0$ becomes $9$." },
  { kind: 'formula', name: "The r's complement", latex: 'r^n - N', note: "The radix complement: subtract $N$ from the next power of the radix, in the same $n$-digit frame. Decimal, 4 digits: $10^4 - 5470 = 4530$." },
  { kind: 'formula', name: "The (r-1)'s complement", latex: 'r^n - 1 - N', note: "The diminished radix complement: subtract $N$ from a string of nines - digit-wise, no borrows. Decimal, 4 digits: $9999 - 5470 = 4529$." },
  { kind: 'para', text: "The names now fall out by dialect, because the definition follows the radix $r$ and every base owns a pair: in binary the 1's and 2's complements, in octal the 7's and 8's, in decimal the 9's and 10's, in hexadecimal the 15's and 16's - one definition, four costumes, and the machine will eventually wear only the binary one. Why keep two complements when the subtraction trick needs only the radix one? Because they divide the labour. The diminished complement is the cheap one: no borrows anywhere, just $n$ independent digit flips - the kind of work a circuit does in parallel without thinking. The radix complement is the useful one, but by the identity you are about to verify it is only the cheap one plus a single increment of $1$ in the least significant position. That one-step bridge is the engine of everything this lesson computes, and in binary it compresses even further: flip every bit, add one." },
  { kind: 'derivation', title: 'The two complements differ by exactly one', statement: "Take the same $n$-digit number $N$ in base $r$ and subtract the diminished complement from the radix complement. The pinned decimal case to check at the end is $N = 5470$ in a 4-digit frame.", steps: [
    { label: 'Write the difference of the two definitions', formula: '(r^n - N) - (r^n - 1 - N)', explanation: "The radix complement minus the diminished radix complement, both taken over the same frame of $n$ digits." },
    { label: 'Expand and cancel', formula: 'r^n - N - r^n + 1 + N = 1', explanation: "The $r^n$ terms cancel, the $N$ terms cancel, and only the constant $+1$ survives. No property of $N$ was ever used - the identity is universal." },
    { label: 'Read the bridge', formula: 'r^n - N = (r^n - 1 - N) + 1', explanation: "The radix complement is the diminished complement plus one unit in the least significant digit position - an increment, not a new subtraction." },
    { label: 'Check on the pinned decimal', formula: '4529 + 1 = 4530', explanation: "For $N = 5470$: the 9's complement is $4529$ and the 10's complement is $4530$ - exactly one apart, as promised." },
  ], result: "For any $n$-digit $N$ in base $r$, the two complements differ by exactly $1$: the $r$'s complement is the $(r-1)$'s complement plus one in the last position. For $(5470)_{10}$: $4529 + 1 = 4530$." },
  { kind: 'table', caption: 'One definition, four dialects: the complement names follow the radix, never the machine.', head: ['Base $r$', "Diminished: the $(r-1)$'s complement", "Radix: the $r$'s complement"], rows: [
    ['$r = 2$ (binary)', "1's complement", "2's complement"],
    ['$r = 8$ (octal)', "7's complement", "8's complement"],
    ['$r = 10$ (decimal)', "9's complement", "10's complement"],
    ['$r = 16$ (hexadecimal)', "15's complement", "16's complement"],
  ] },

  /* ---------------- 2. The Decimal Complements ---------------- */
  { kind: 'heading', text: 'The Decimal Complements' },
  { kind: 'para', text: "Work the definition until it is reflex, because every subtraction later in this lesson stands on it. To take the 10's complement of a 4-digit number, subtract it from $10^4 = 10000$ - and notice the shape of the answer: $5470$ becomes $4530$, still four digits, still inside the frame, because you subtracted from a power of ten and the result sits below that power. The 9's complement is the digit-wise shadow of the same move: subtract from $9999$, which cannot borrow, so each digit answers on its own - and the derivation above says the 10's complement is that shadow plus one. Two habits are worth drilling now. First, keep the leading zeros: the 10's complement of $0025$ is $9975$, four digits, not $975$. Second, always state the frame - 'the 10's complement of 5470' means nothing until you have said four digits, against $10^4$." },
  { kind: 'example', title: "Illustration 1. The 10's complement of $(5470)_{10}$: complete to the next power of ten.", steps: [
    'Take the frame: $N = (5470)_{10}$ has $n = 4$ integer digits, so the radix reference is $10^4 = 10000$.',
    'So, apply the definition: $10^4 - 5470 = 10000 - 5470 = 4530$.',
    'Check by completing back: $5470 + 4530 = 10000$ exactly - the pair fills the frame with nothing left over.',
    "Hence the 10's complement of $(5470)_{10}$ is $(4530)_{10}$ - the same length as $N$, ready to be added by any 4-digit adder.",
  ], answer: "The 10's complement of $(5470)_{10}$ is $(4530)_{10}$." },
  { kind: 'example', title: "Illustration 2. The 9's complement of the same $(5470)_{10}$: complement every digit from 9.", steps: [
    'Take the diminished reference: $10^4 - 1 = 9999$, a string of four nines.',
    'So, subtract digit-wise, with no borrows anywhere: $9999 - 5470 = 4529$.',
    'Now, read the digits as independent partners: $5$ becomes $4$, $4$ becomes $5$, $7$ becomes $2$, $0$ becomes $9$ - the answer $4529$ falls out digit by digit.',
    "Check the bridge from the derivation: $4529 + 1 = 4530$, exactly the 10's complement of Illustration 1.",
    "Hence the 9's complement of $(5470)_{10}$ is $(4529)_{10}$, and the expensive complement is the cheap one plus $1$ in the last position.",
  ], answer: "The 9's complement of $(5470)_{10}$ is $(4529)_{10}$; the 10's complement follows as $4530$." },
  { kind: 'para', text: "Fractions do not disturb the machinery - they only discipline the bookkeeping. When a decimal number carries digits after the point, the exponent $n$ counts ONLY the integer digits: the frame is the next power of ten above the whole-number part, and the fractional tail rides along through the subtraction untouched. So for $(725.30)_{10}$ the frame is $10^3 = 1000$, not $10^5$, and the 10's complement is $1000.00 - 725.30$. The digit-wise shortcut also survives, with one honest amendment: complement every digit from 9 INCLUDING the fractional ones, then add one unit in the LEAST SIGNIFICANT position - which for two fractional digits means the hundredths column, $+0.01$, not $+1$. Get the position of that $+1$ wrong and the shortcut quietly produces a wrong answer, so say the frame out loud every time." },
  { kind: 'example', title: "Illustration 3. A fractional number: the 10's complement of $(725.30)_{10}$.", steps: [
    'Take the frame: the integer part $725$ has $n = 3$ digits, so the reference is $10^3 = 1000$, and the fraction rides along.',
    'So, apply the definition directly: $10^3 - 725.30 = 1000.00 - 725.30 = 274.70$.',
    'Now, confirm by the digit-wise route: complement every digit from 9, $999.99 - 725.30 = 274.69$, then add one unit in the hundredths position: $274.69 + 0.01 = 274.70$.',
    'Check by completing back: $725.30 + 274.70 = 1000.00$ exactly.',
    "Hence the 10's complement of $(725.30)_{10}$ is $(274.70)_{10}$ - the definition needed no new machinery, only an honest count of the integer digits.",
  ], answer: "The 10's complement of $(725.30)_{10}$ is $(274.70)_{10}$." },
  { kind: 'table', caption: 'The two decimal complements of the three numbers this lesson subtracts with.', head: ['$N$', "9's complement: $9999 - N$", "10's complement: $10000 - N$", 'where this lesson uses it'], rows: [
    ['5470', '4529', '4530', 'the pinned pair of this section'],
    ['4520', '5479', '5480', 'added to 8340 in Illustration 4'],
    ['8340', '1659', '1660', 'added to 4520 in Illustration 5'],
  ] },

  /* ---------------- 3. Subtraction by Ten's Complement ---------------- */
  { kind: 'heading', text: "Subtraction by Ten's Complement" },
  { kind: 'para', text: "Now assemble the machine. To compute $M - N$ in an $n$-digit frame, the machine never compares $M$ with $N$, never borrows, never subtracts: it forms $M + (10^n - N)$ - one complementation and one addition. The sum then falls into exactly one of two cases, and a single wire, the **end carry** out of the most significant digit, tells the machine which. If the end carry $1$ appears, the frame overflowed: the machine discards the carry and reads the remaining $n$ digits as the answer, which is positive. If no end carry appears, the sum stayed inside the frame - which can only happen when $M < N$ - and then the sum is not the answer but the 10's complement OF the answer: the machine complements it once more and attaches a minus sign. Both cases run on the same adder, in the same number of steps, with no branch except 'is there voltage on the carry wire?'." },
  { kind: 'para', text: "One line of algebra earns both cases. Write the machine's sum and regroup it: $M + (10^n - N) = 10^n + (M - N)$. The machine has secretly added an extra $10^n$ to whatever the true difference is. If $M \\ge N$, the true difference is a non-negative quantity below $10^n$, so the sum spills across the frame as $10^n + (M - N)$ - the spill IS the end carry, and discarding it removes exactly the $10^n$ the machine slipped in, leaving the honest difference. If $M < N$, the regrouped form is $10^n - (N - M)$: a quantity strictly between $0$ and $10^n$, which is precisely the definition of the 10's complement of the magnitude $N - M$ - so no carry rises, and complementing the sum hands back $N - M$, ready to be signed negative. Even the tie works: $4520 - 4520$ becomes $4520 + 5480 = 10000$, the carry appears, and the discarded remainder reads $0000$ - zero, honestly signed positive." },
  { kind: 'equation', latex: 'M + (10^n - N) = 10^n + (M - N) \\tag{1}', note: "The whole method in one line: adding the complement secretly adds an extra $10^n$ to the true difference. If $M \\ge N$ the extra walks out the front as the end carry; if $M < N$ it stays behind as the complement of the magnitude." },
  { kind: 'formula', name: "Subtraction with the r's complement", latex: 'M - N = M + (r^n - N)', note: "One complement, one addition, one wire. End carry → discard it, answer positive; no carry → answer is $-(r^n - \\text{sum})$, negative." },
  { kind: 'figure', caption: "Figure 1. The two-case decision diagram for subtraction with the $r$'s complement. Compute the sum $M + (r^n - N)$: an end carry out of the top digit means discard the carry and read the answer as positive - 8340 − 4520 becomes 8340 + 5480 = 13820, discard the 1, answer 3820; no carry means the sum is the complement of the answer - 4520 − 8340 becomes 4520 + 1660 = 6180, complement back to 10000 − 6180 = 3820, and attach the minus: −3820.", svg: cf13FlowSvg() },
  { kind: 'algorithm', title: "The 10's-complement subtraction procedure", lines: [
    { code: 'input: M, N - decimals framed in n digits (pad the shorter with leading zeros)', note: 'one common frame for both operands is what makes the reference $10^n$ well-defined' },
    { code: "C <- 10^n - N        -- the 10's complement of the subtrahend", note: "digit-wise 9's plus 1 in the last position, or one subtraction from $10^n$" },
    { code: 'S <- M + C           -- ONE addition; watch the carry out of digit n', note: 'the machine adds exactly as it adds anything else - no borrow logic exists' },
    { code: 'if S >= 10^n: answer = S - 10^n   (positive)', note: 'end carry 1 appeared: throwing the carry away removes the extra $10^n$' },
    { code: 'if S < 10^n:  answer = -(10^n - S) (negative)', note: 'no carry: the sum is itself a complement - complement it back and sign it negative' },
    { code: 'output: sign and magnitude of M - N', note: 'the comparison of M with N was never performed - the end carry decided everything' },
  ], note: 'Two complements, one addition, one test of a single wire - and the same procedure, word for word, will run binary subtraction later in this lesson with $2^n$ in place of $10^n$.' },
  { kind: 'example', title: 'Illustration 4. Subtraction that overflows: compute $8340 - 4520$ without subtracting.', steps: [
    'Take the frame: $M = 8340$ and $N = 4520$, both 4-digit decimals, so $n = 4$ and the reference is $10^4 = 10000$.',
    "So, complement the subtrahend: $10^4 - 4520 = 10000 - 4520 = 5480$ - Illustration 1's recipe on a new number.",
    'Now, add instead of subtracting: $8340 + 5480 = 13820$ - five digits, the frame overflowed, an end carry $1$ rises out of the top.',
    'Check the case rule: an end carry means the answer is positive - discard the carry and read the remaining four digits.',
    'Hence $8340 - 4520 = 3820$, computed with one complement and one addition - and the paper check agrees: $8340 - 3820 = 4520$.',
  ], answer: '$8340 - 4520 = 3820$ (end carry discarded, answer positive).' },
  { kind: 'example', title: 'Illustration 5. Subtraction that goes under: compute $4520 - 8340$ without subtracting.', steps: [
    'Take the same frame, $n = 4$, but now the smaller number sits first: $M = 4520$, $N = 8340$. No comparison is made - the machine just proceeds.',
    'So, complement the subtrahend: $10^4 - 8340 = 10000 - 8340 = 1660$.',
    'Now, add: $4520 + 1660 = 6180$ - four digits only, no end carry anywhere.',
    'Check the case rule: no carry means the sum is itself a complement - complement it back, $10000 - 6180 = 3820$, and attach the minus sign.',
    'Hence $4520 - 8340 = -3820$, and notice the symmetry with Illustration 4: the same magnitude $3820$, the opposite sign - only the carry wire knew the difference.',
  ], answer: '$4520 - 8340 = -3820$ (no end carry: complement the sum and negate).' },
  { kind: 'callout', tone: 'insight', title: 'The end carry is a sign bit the adder computes for free', text: "In everyday arithmetic the sign of $M - N$ is decided by a comparison: which number is bigger? The complement method deletes that comparison entirely. The sign is read off the carry wire out of the most significant digit - a piece of information the adder was already producing and usually throwing away. This is the first appearance of a pattern that runs the whole shelf: later in this lesson the same wire decides the signs inside every signed binary integer of real machines, and on the Computer Organization doorstep it grows into the machine's overflow logic. Watch it whenever an adder works - the leftover carry is never just leftover." },
  { kind: 'callout', tone: 'warn', title: 'Two slips that cost marks', text: "**Slip one: no carry, forgotten re-complement.** When no end carry appears, the sum is the complement of the answer, not the answer - reporting $6180$ for $4520 - 8340$ instead of $-3820$ is the classic error. **Slip two: wrong frame.** The complement must be taken against the same digit count as the operands: the 10's complement of $4520$ is $5480$ in a 4-digit frame, against $10^4$ - the whole method quietly assumes it. And keep the end carry out of the report: the answer to $8340 - 4520$ is $3820$, not $13820$. One habit cures all three: state the frame, add once, then obey the carry rule." },
]

// PATHS OK — /home/z/my-project/docs/research/dld-ch01-wip/part-dld13-a.ts | svg builder: cf13FlowSvg (Figure 1) | export: blocks13a (spec sections 1-3 of 8, Illustrations 1-5) | word estimate: ~2,600 (seat floor 7,500 spread over parts a+b+c)
