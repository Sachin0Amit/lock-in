
/**
 * part-dld13-a.ts — lesson 1.3 'Complements and Signed Representation', FIRST THIRD.
 * Seat agent DLD13-a (CS RUN 16 swarm). Content: spec sections 1-3:
 *   1 'Subtraction Without Subtracting'  2 'The Decimal Complements'  3 'Subtraction by Ten's Complement'
 * Self-contained: the one SVG builder used in this stretch (cf13FlowSvg) lives here.
 * Every number is pinned in pins-dld1.txt (seat 1.3) or one honest step from it.
 * Figure 1 of the lesson is the two-case decision diagram; Illustrations 1-5 number per lesson.
 */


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
  { kind: 'heading', text: 'Taking Away Without Taking Away' },
  { kind: 'para', text: "Can you take away without ever taking away? It sounds like a magic trick. But you already do it with pocket money. A toy costs 7 and you hand the shopkeeper 10. He does not subtract. He hands back 3 as change. The change completes 7 up to 10. Now for the machine's side of the story. On paper, subtraction is a second operation: borrow, cross out, carry the debt leftward. For a machine, every second operation is a second circuit. And a subtracting circuit is not a small cousin of the adding one. A borrow is a debt that can ripple across the whole word. The machine must detect it, delay it and settle it. So the designers priced the problem honestly and found a better deal. Let numbers live in a fixed frame of $n$ digits, like eggs in a fixed carton. Then each number $N$ has a partner, called its **complement** - the amount that completes $N$ to a clean boundary of the frame. $N$ plus its partner lands exactly on that boundary. If the partner can be produced cheaply, $M - N$ becomes $M$ plus the partner of $N$. Subtraction turns into one addition. The subtractor circuit is never built at all. Mechanical calculators were doing this generations before electronics, with geared wheels that held nines' complements. The electronic machine inherited the trick and made it the spine of its arithmetic. This lesson builds the trick from the ground up. First in decimal, where you can check every digit by hand. Then in binary, where real machines actually live." },
  { kind: 'terms', items: [
    { term: 'complement', def: "the amount that must be added to a number $N$ to land exactly on a chosen reference - in this lesson, a power of the radix such as $10^4 = 10000$. It is the shopkeeper's change: it completes the price to the whole note." },
    { term: "radix complement (r's complement)", def: "for an $n$-digit number $N$ in base $r$: the value $r^n - N$ - the amount that completes $N$ to the next power of the radix, like change completing a price to a whole note. In decimal this is the 10's complement; in binary, the 2's complement." },
    { term: "diminished radix complement ((r-1)'s complement)", def: "the value $r^n - 1 - N$ - one less than the radix complement's reference. You complete from one step below the boundary: from all-nines instead of from the power itself. In decimal, the 9's complement; in binary, the 1's complement." },
    { term: 'end carry', def: "the carry that escapes past the most significant digit - the leftmost digit - when an addition overflows the $n$-digit frame, like a coin popping out of a full piggy bank. In complement subtraction its presence or absence IS the sign of the answer." },
  ] },
  { kind: 'callout', tone: 'definition', title: "Definition — the r's complement", text: "For an unsigned $n$-digit number $N$ in base $r$, the **$r$'s complement** (the **radix complement**) is said to be $r^n - N$: the amount that completes $N$ to the next power of the radix. Symbolically, in a 4-digit decimal frame the radix is $r = 10$ and the reference is $10^4 = 10000$, so the 10's complement of $(5470)_{10}$ is $10000 - 5470 = 4530$ - and indeed $5470 + 4530 = 10000$ exactly. In five-year-old words: it is the shopkeeper's change. Price 5470, paid with a 10000 note: the change back is 4530, and price plus change fills the note exactly." },
  { kind: 'callout', tone: 'definition', title: "Definition — the (r-1)'s complement", text: "For the same $N$, the **$(r-1)$'s complement** (the **diminished radix complement**) is said to be $r^n - 1 - N$: one less than the radix reference. Its practical virtue is that $r^n - 1$ is a string of $n$ digits each equal to $r - 1$ - in a 4-digit decimal frame, $9999$ - so the subtraction never borrows: each digit is complemented on its own. The 9's complement of $(5470)_{10}$ is $9999 - 5470 = 4529$, digit by digit: $5$ becomes $4$, $4$ becomes $5$, $7$ becomes $2$, $0$ becomes $9$. In five-year-old words: it is the change made the easy way. Subtract each digit from 9 on its own - no borrowing anywhere - then remember that the radix complement is this answer plus one." },
  { kind: 'formula', name: "The r's complement", latex: 'r^n - N', note: "The radix complement: the change that completes $N$ to the next power of the radix, in the same $n$-digit frame. Decimal, 4 digits: $10^4 - 5470 = 4530$." },
  { kind: 'formula', name: "The (r-1)'s complement", latex: 'r^n - 1 - N', note: "The diminished radix complement: subtract $N$ from a string of nines. Digit by digit, no borrows - each digit answers on its own. Decimal, 4 digits: $9999 - 5470 = 4529$." },
  { kind: 'para', text: "The definition follows the radix $r$, and every base owns a pair of names. In binary: the 1's and 2's complements. In octal: the 7's and 8's. In decimal: the 9's and 10's. In hexadecimal: the 15's and 16's. One definition, four costumes. The machine will eventually wear only the binary one. Why keep two complements when the subtraction trick needs only the radix one? Because they split the work, like helpers in a kitchen. The diminished complement is the cheap helper: no borrows anywhere, just $n$ independent digit flips. That is the kind of work a circuit does in parallel without thinking. The radix complement is the useful helper. And the derivation below shows it is only the cheap one plus a single increment of $1$ in the least significant position. That one-step bridge powers everything this lesson computes. In binary it squeezes even smaller: flip every bit, add one." },
  { kind: 'derivation', title: 'The two complements differ by exactly one', statement: "Take the same $n$-digit number $N$ in base $r$ and subtract the diminished complement from the radix complement. We will check the decimal case $N = 5470$ in a 4-digit frame at the end.", steps: [
    { label: 'Write the difference of the two definitions', formula: '(r^n - N) - (r^n - 1 - N)', explanation: "The radix complement minus the diminished complement. Both live in the same frame of $n$ digits." },
    { label: 'Expand and cancel', formula: 'r^n - N - r^n + 1 + N = 1', explanation: "The $r^n$ terms cancel. The $N$ terms cancel. Only the constant $+1$ survives. Notice: no property of $N$ was ever used. The identity is true for every number." },
    { label: 'Read the bridge', formula: 'r^n - N = (r^n - 1 - N) + 1', explanation: "The radix complement is just the diminished complement plus one unit in the last digit position. One tiny increment - not a new subtraction." },
    { label: 'Check on the decimal case', formula: '4529 + 1 = 4530', explanation: "For $N = 5470$: the 9's complement is $4529$, the 10's complement is $4530$. Exactly one apart, as promised." },
  ], result: "For any $n$-digit $N$ in base $r$, the two complements differ by exactly $1$: the $r$'s complement is the $(r-1)$'s complement plus one in the last position. For $(5470)_{10}$: $4529 + 1 = 4530$." },
  { kind: 'table', caption: 'One definition, four costumes: the complement name follows the base, never the machine.', head: ['Base $r$', "Diminished: the $(r-1)$'s complement", "Radix: the $r$'s complement"], rows: [
    ['$r = 2$ (binary)', "1's complement", "2's complement"],
    ['$r = 8$ (octal)', "7's complement", "8's complement"],
    ['$r = 10$ (decimal)', "9's complement", "10's complement"],
    ['$r = 16$ (hexadecimal)', "15's complement", "16's complement"],
  ] },

  /* ---------------- 2. The Decimal Complements ---------------- */
  { kind: 'heading', text: 'The Decimal Complements, by Hand' },
  { kind: 'para', text: "Now work the definition until your hands know it. Every subtraction later in this lesson stands on it. To take the 10's complement of a 4-digit number, subtract it from $10^4 = 10000$. Watch the shape of the answer: $5470$ becomes $4530$. Still four digits. Still inside the frame. You subtracted from a power of ten, so the result sits below that power. The 9's complement is the digit-wise shadow of the same move. Subtract from $9999$, which cannot borrow, so each digit answers on its own. And the derivation above says the 10's complement is that shadow plus one. Two habits are worth drilling now. First, keep the leading zeros. The 10's complement of $0025$ is $9975$ - four digits, not $975$. Second, always state the frame. 'The 10's complement of 5470' means nothing until you have said: four digits, against $10^4$. Can you guess the 9's complement of $0025$ before reading on?" },
  { kind: 'example', title: "Illustration 1. The 10's complement of $(5470)_{10}$: complete to the next power of ten.", steps: [
    'Take the frame: $N = (5470)_{10}$ has $n = 4$ integer digits. So the radix reference is $10^4 = 10000$.',
    'So, apply the definition: $10^4 - 5470 = 10000 - 5470 = 4530$.',
    'Check by completing back: $5470 + 4530 = 10000$ exactly. The pair fills the frame with nothing left over - like price plus change filling the note.',
    "Hence the 10's complement of $(5470)_{10}$ is $(4530)_{10}$. Same length as $N$ - ready for any 4-digit adder.",
  ], answer: "The 10's complement of $(5470)_{10}$ is $(4530)_{10}$." },
  { kind: 'example', title: "Illustration 2. The 9's complement of the same $(5470)_{10}$: complement every digit from 9.", steps: [
    'Take the diminished reference: $10^4 - 1 = 9999$. A string of four nines - one step below the boundary.',
    'So, subtract digit-wise, with no borrows anywhere: $9999 - 5470 = 4529$.',
    'Now, read the digits as independent partners: $5$ becomes $4$, $4$ becomes $5$, $7$ becomes $2$, $0$ becomes $9$ - the answer $4529$ falls out digit by digit.',
    "Check the bridge from the derivation: $4529 + 1 = 4530$, exactly the 10's complement of Illustration 1.",
    "Hence the 9's complement of $(5470)_{10}$ is $(4529)_{10}$, and the expensive complement is the cheap one plus $1$ in the last position.",
  ], answer: "The 9's complement of $(5470)_{10}$ is $(4529)_{10}$; the 10's complement follows as $4530$." },
  { kind: 'para', text: "Do fractions break the machine? No - they only tidy the bookkeeping. When a decimal number carries digits after the point, the exponent $n$ counts ONLY the integer digits. The frame is the next power of ten above the whole-number part. The fractional tail rides along through the subtraction untouched, like a little brother holding your hand. So for $(725.30)_{10}$ the frame is $10^3 = 1000$, not $10^5$. The 10's complement is $1000.00 - 725.30$. The digit-wise shortcut also survives, with one honest amendment. Complement every digit from 9 INCLUDING the fractional ones. Then add one unit in the LEAST SIGNIFICANT position. With two fractional digits, that is the hundredths column: $+0.01$, not $+1$. Put the $+1$ in the wrong column and the shortcut quietly gives you a wrong answer. So say the frame out loud, every time." },
  { kind: 'example', title: "Illustration 3. A fractional number: the 10's complement of $(725.30)_{10}$.", steps: [
    'Take the frame: the integer part $725$ has $n = 3$ digits. So the reference is $10^3 = 1000$, and the fraction rides along.',
    'So, apply the definition directly: $10^3 - 725.30 = 1000.00 - 725.30 = 274.70$.',
    'Now, confirm by the digit-wise route. Complement every digit from 9: $999.99 - 725.30 = 274.69$. Then add one in the hundredths position: $274.69 + 0.01 = 274.70$.',
    'Check by completing back: $725.30 + 274.70 = 1000.00$ exactly.',
    "Hence the 10's complement of $(725.30)_{10}$ is $(274.70)_{10}$ - the definition needed no new machinery, only an honest count of the integer digits.",
  ], answer: "The 10's complement of $(725.30)_{10}$ is $(274.70)_{10}$." },
  { kind: 'table', caption: 'The two decimal complements of the three numbers this lesson subtracts with. Meet them here once; they return in the illustrations.', head: ['$N$', "9's complement: $9999 - N$", "10's complement: $10000 - N$", 'where this lesson uses it'], rows: [
    ['5470', '4529', '4530', 'the pair we drill in this section'],
    ['4520', '5479', '5480', 'added to 8340 in Illustration 4'],
    ['8340', '1659', '1660', 'added to 4520 in Illustration 5'],
  ] },

  /* ---------------- 3. Subtraction by Ten's Complement ---------------- */
  { kind: 'heading', text: "Subtracting by Adding: the Ten's Complement" },
  { kind: 'para', text: "Now assemble the machine. To compute $M - N$ in an $n$-digit frame, the machine never compares $M$ with $N$. It never borrows. It never subtracts. It forms $M + (10^n - N)$: one complementation and one addition. Then the sum falls into exactly one of two cases. A single wire tells the machine which: the **end carry**, the bit that spills past the most significant digit. If the end carry $1$ appears, the frame overflowed. The machine throws the carry away and reads the remaining $n$ digits as the answer. That answer is positive. If no end carry appears, the sum stayed inside the frame - which can only happen when $M < N$. Then the sum is not the answer. It is the 10's complement OF the answer. The machine complements it once more and attaches a minus sign. Both cases run on the same adder, in the same number of steps. The only question the machine ever asks is: is there voltage on the carry wire?" },
  { kind: 'para', text: "One line of algebra earns both cases. Write the machine's sum and regroup it: $M + (10^n - N) = 10^n + (M - N)$. The machine has secretly added an extra $10^n$ to the true difference. Like paying with a note bigger than the price - the extra walks back out as change. If $M \\ge N$, the true difference is a non-negative quantity below $10^n$. So the sum spills across the frame as $10^n + (M - N)$. The spill IS the end carry. Discarding it removes exactly the $10^n$ the machine slipped in. What is left is the honest difference. If $M < N$, the regrouped form is $10^n - (N - M)$: a quantity strictly between $0$ and $10^n$. That is precisely the definition of the 10's complement of the magnitude $N - M$. So no carry rises. Complementing the sum hands back $N - M$, ready to be signed negative. Even the tie works: $4520 - 4520$ becomes $4520 + 5480 = 10000$. The carry appears. The discarded remainder reads $0000$ - zero, honestly signed positive." },
  { kind: 'equation', latex: 'M + (10^n - N) = 10^n + (M - N) \\tag{1}', note: "The whole method in one line: adding the complement secretly adds an extra $10^n$ to the true difference. If $M \\ge N$, the extra walks out the front as the end carry. If $M < N$, it stays behind - and the sum is the complement of the magnitude." },
  { kind: 'formula', name: "Subtraction with the r's complement", latex: 'M - N = M + (r^n - N)', note: "One complement, one addition, one wire. End carry → discard it, answer positive; no carry → answer is $-(r^n - \\text{sum})$, negative." },
  { kind: 'figure', caption: "Figure 1. The two-case decision diagram for subtraction with the $r$'s complement. Follow the sum $M + (r^n - N)$ and watch one wire. An end carry out of the top digit means: discard the carry, read the answer as positive - 8340 − 4520 becomes 8340 + 5480 = 13820, discard the 1, answer 3820. No carry means the sum is the complement of the answer - 4520 − 8340 becomes 4520 + 1660 = 6180, complement back to 10000 − 6180 = 3820, and attach the minus: −3820.", svg: cf13FlowSvg() },
  { kind: 'algorithm', title: "The 10's-complement subtraction procedure", lines: [
    { code: 'input: M, N - decimals framed in n digits (pad the shorter with leading zeros)', note: 'both operands must share one frame of $n$ digits - that is what makes the reference $10^n$ well-defined' },
    { code: "C <- 10^n - N        -- the 10's complement of the subtrahend", note: "the cheap helper's work: digit-wise 9's plus 1 in the last position, or one subtraction from $10^n$" },
    { code: 'S <- M + C           -- ONE addition; watch the carry out of digit n', note: 'just one addition, the same adder it always uses - no borrow logic exists anywhere' },
    { code: 'if S >= 10^n: answer = S - 10^n   (positive)', note: 'the end carry appeared: throwing it away removes the extra $10^n$ the machine slipped in' },
    { code: 'if S < 10^n:  answer = -(10^n - S) (negative)', note: 'no carry: the sum is itself a complement - flip it back and sign it negative' },
    { code: 'output: sign and magnitude of M - N', note: 'M was never compared with N - the end carry decided everything' },
  ], note: 'One complement, one addition, one test of a single wire. The same procedure, word for word, will run binary subtraction later in this lesson with $2^n$ in place of $10^n$.' },
  { kind: 'example', title: 'Illustration 4. Subtraction that overflows: compute $8340 - 4520$ without subtracting.', steps: [
    'Take the frame: $M = 8340$ and $N = 4520$, both 4-digit decimals. So $n = 4$ and the reference is $10^4 = 10000$.',
    "So, complement the **subtrahend** - the number being taken away: $10^4 - 4520 = 10000 - 4520 = 5480$. Illustration 1's recipe, new number.",
    'Now, add instead of subtracting: $8340 + 5480 = 13820$. Five digits - the frame overflowed. An end carry $1$ rises out of the top, like a coin popping out of a full piggy bank.',
    'Check the case rule: an end carry means the answer is positive. Discard the carry. Read the remaining four digits.',
    'Hence $8340 - 4520 = 3820$, with one complement and one addition. The paper check agrees too: $8340 - 3820 = 4520$.',
  ], answer: '$8340 - 4520 = 3820$ (end carry discarded, answer positive).' },
  { kind: 'example', title: 'Illustration 5. Subtraction that goes under: compute $4520 - 8340$ without subtracting.', steps: [
    'Take the same frame, $n = 4$. Now the smaller number sits first: $M = 4520$, $N = 8340$. No comparison is made - the machine just proceeds, trusting the wire.',
    'So, complement the subtrahend: $10^4 - 8340 = 10000 - 8340 = 1660$.',
    'Now, add: $4520 + 1660 = 6180$. Four digits only. No end carry anywhere.',
    'Check the case rule: no carry means the sum is itself a complement. Complement it back, $10000 - 6180 = 3820$, and attach the minus sign.',
    'Hence $4520 - 8340 = -3820$. Notice the symmetry with Illustration 4: the same magnitude $3820$, the opposite sign. Only the carry wire knew the difference.',
  ], answer: '$4520 - 8340 = -3820$ (no end carry: complement the sum and negate).' },
  { kind: 'callout', tone: 'insight', title: 'The end carry is a sign bit the adder computes for free', text: "In everyday arithmetic, the sign of $M - N$ comes from a comparison: which number is bigger? The complement method throws that comparison away. The sign is read off the carry wire out of the most significant digit. The adder was already making that bit - and usually throwing it away. Free information! Keep an eye on this pattern; it runs the whole shelf. Later in this lesson, the same wire decides the signs inside every signed binary integer of real machines. On the Computer Organization doorstep, it grows into the machine's overflow logic. So watch it whenever an adder works. The leftover carry is never just leftover." },
  { kind: 'callout', tone: 'warn', title: 'Two slips that cost marks', text: "**Slip one: no carry, forgotten re-complement.** When no end carry appears, the sum is the complement of the answer, not the answer. Reporting $6180$ for $4520 - 8340$ instead of $-3820$ is the classic error. **Slip two: wrong frame.** The complement must be taken against the same digit count as the operands. The 10's complement of $4520$ is $5480$ in a 4-digit frame, against $10^4$ - the whole method quietly assumes it. And keep the end carry out of the report: the answer to $8340 - 4520$ is $3820$, not $13820$. One habit cures all three: state the frame, add once, then obey the carry rule." },
]


// part-dld13-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 4-6 of lesson 1.3 'Complements and Signed Representation'.

function cf13InvertAdd1Svg(): string {
  const W = 620, H = 150
  const rows = [
    ['the byte +6', '00000110', '#2563eb'],
    ['invert every bit (1\'s complement)', '11111001', '#d97706'],
    ['add exactly 1 (2\'s complement)', '11111010  =  0xFA', '#dc2626'],
  ] as [string, string, string][]
  const rowH = 38, top = 24
  const bars = rows.map(([label, bits, color], i) => {
    const y = top + i * rowH
    const cells = bits.split('').slice(0, 8).map((b, j) =>
      `<rect x="${250 + j * 26}" y="${y - 12}" width="22" height="24" rx="3" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.8"/>` +
      `<text x="${261 + j * 26}" y="${y + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${b}</text>`
    ).join('')
    return `<text x="240" y="${y + 5}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${label}</text>` + cells +
      (bits.length > 8 ? `<text x="${466}" y="${y + 5}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="${color}">${bits.slice(9)}</text>` : '')
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Invert and add one: 00000110 becomes 11111001 then 11111010, the two's complement byte for minus six">` + bars + `</svg>`
}

function cf13NumLineSvg(): string {
  const W = 620, H = 130
  const y = 70
  const axis = `<line x1="40" y1="${y}" x2="580" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  const marks: [string, string, string][] = [
    ['0x80', '-128', '#dc2626'], ['0x81', '-127', '#64748b'], ['', '', ''], ['0xFF', '-1', '#64748b'],
    ['0x00', '0', '#1e293b'], ['0x01', '1', '#64748b'], ['', '', ''], ['0x7E', '126', '#64748b'], ['0x7F', '+127', '#059669'],
  ]
  const ticks = marks.filter(m => m[0]).map(([hx, val, color], i) => {
    const x = 50 + i * 62
    return `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 8}" stroke="${color}" stroke-width="1.5"/>` +
      `<text x="${x}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${hx}</text>` +
      `<text x="${x}" y="${y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${val}</text>`
  }).join('')
  const tmin = `<text x="50" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">TMin = -2⁷</text>`
  const tmax = `<text x="508" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">TMax = 2⁷ - 1</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The 8-bit signed number line from minus 128 at 0x80 to plus 127 at 0x7F, asymmetric around zero">` + axis + ticks + tmin + tmax + `</svg>`
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Binary Complements, Even Easier' },
  { kind: 'para', text: 'Binary has the same complements as decimal, with one extra gift: flipping bits is easy. The two\u2019s complement of an $n$-bit byte is $2^n - N$, and the one\u2019s complement is $2^n - 1 - N$ - which in bits is simply **every bit flipped**. Flip every little switch: each 1 becomes a 0, each 0 becomes a 1. That makes the one\u2019s complement free for the machine - one tiny gate per bit. The two\u2019s complement costs that, plus one increment more. And the recipe every programmer carries is: **invert every bit, then add exactly 1.** Try it on the byte $(10110100)_2$, which is 180 unsigned. The two\u2019s complement is $256 - 180 = 76 = (01001100)_2$, and the one\u2019s complement is $255 - 180 = 75 = (01001011)_2$. The two results differ by exactly 1 - the definitions promised, and they kept their word.' },
  { kind: 'figure', caption: 'Watch the recipe run on the byte for +6. 00000110 flips to 11111001. Adding 1 gives 11111010 - the two\u2019s-complement byte 0xFA, which the signed machine will read as -6.', svg: cf13InvertAdd1Svg() },
  { kind: 'example', title: 'Illustration 3. Take the two\u2019s complement of $(10110100)_2$ two ways, and demand that they agree.', steps: [
    'Take the recipe: flip every bit, $(10110100)_2 \\to (01001011)_2$, then add 1: $(01001011)_2 + 1 = (01001100)_2$.',
    'Now, the slow arithmetic way: the byte is $128 + 32 + 16 + 4 = 180$; $2^8 - 180 = 256 - 180 = 76$.',
    'So, check the recipe\u2019s result as an unsigned byte: $(01001100)_2 = 64 + 8 + 4 = 76$. The two roads agree.',
    'Check the one\'s complement too: $255 - 180 = 75 = (01001011)_2$, exactly one less than the two\'s complement.',
    'Hence the two\'s complement of $(10110100)_2$ is $(01001100)_2$ ($76$), and the one\'s complement is $(01001011)_2$ ($75$).',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The +1 is not optional', text: 'The most common slip in this chapter: stopping after the flip. A flip alone gives the one\u2019s complement, which is off by exactly 1. One tiny miss can turn a correct subtraction into an off-by-one bug. Say the recipe out loud if you must: invert, THEN add one. The two\u2019s complement is the one the hardware keeps.' },

  { kind: 'heading', text: 'Subtracting by Adding: the Two\u2019s Complement' },
  { kind: 'para', text: 'Now the payoff - the treat after all that work. In $n$-bit unsigned arithmetic, the machine computes $M - N$ as $M + (2^n - N)$, which gives $M - N + 2^n$. One wire tells the two cases apart. When $M \\ge N$ the sum exceeds $2^n$: the carry out of the top bit carries the $+2^n$ away, and what remains is exactly $M - N$. When $M < N$ no carry appears: the sum sitting in the register is $2^n - (N - M)$ - the two\u2019s complement of a negative answer. One adder, two cases, told apart by nothing but the carry bit. You just saw the same two cases in decimal. Same story, smaller digits. So the machine\u2019s subtractor is just an adder wearing a new name tag - the economy that made this lesson\u2019s title possible.' },
  { kind: 'table', caption: 'The two cases, side by side, both on 8-bit bytes. One wire - the end carry - is the entire difference, and the entire answer.', head: ['case', 'computation', 'end carry?', 'read the result'], rows: [
    ['$84 - 67$', '$84 + (256 - 67) = 84 + 189 = 273$', 'yes', 'discard it: $273 - 256 = 17 = (00010001)_2$'],
    ['$67 - 84$', '$67 + (256 - 84) = 67 + 172 = 239$', 'no', 'no carry: answer is $-(256 - 239) = -17$; negate the byte for its magnitude $(00010001)_2$'],
  ] },
  { kind: 'example', title: 'Illustration 4. Run the negative case in full bits, and watch the minus sign arrive by itself.', steps: [
    'Take $67 = (01000011)_2$ and $84 = (01010100)_2$. The two\u2019s complement of 84: flip every bit to $(10101011)_2$, then add 1 $\\to (10101100)_2 = 172$.',
    'So, add: $(01000011)_2 + (10101100)_2 = (11101111)_2 = 239$. Eight bits, no carry out - no coin popped out of the piggy bank.',
    'Now, read honestly: no end carry says the answer is negative, and $2^8 - 239 = 17$ gives its magnitude.',
    'Check: $67 - 84 = -17$, and the magnitude byte $(00010001)_2$ is 17. Everything agrees.',
    'Hence the register holds $(11101111)_2$, which the signed machine reads as $-17$. The whole subtraction hid inside one addition.',
  ] },

  { kind: 'heading', text: 'Signed Machines: Three Costumes' },
  { kind: 'para', text: 'A byte has 256 patterns. The signed machine must decide which patterns mean negative numbers. Three answers were invented long ago, and the whole shelf still speaks all three - so we must learn to tell them apart, like triplets. **Sign-magnitude** (the top bit is the sign; the rest of the bits hold the size): $-6$ is $10000110$. **One\u2019s complement** (to negate, flip every bit): $-6$ is $11111001$. **Two\u2019s complement** (to negate, flip every bit, then add 1): $-6$ is $11111010 = \\text{0xFA}$. On positive numbers all three agree - $(00000110)_2$ is +6 in all three. They split apart only on the negatives, and that is exactly where the design differences live.' },
  { kind: 'table', caption: 'The three costumes for the negatives that matter, on 8 bits. Only two\u2019s complement reaches -128, and only two\u2019s complement owns one zero.', head: ['value', 'sign-magnitude', 'one\'s complement', 'two\'s complement'], rows: [
    ['-1', '10000001', '11111110', '11111111 = 0xFF'],
    ['-6', '10000110', '11111001', '11111010 = 0xFA'],
    ['-127', '11111111', '10000000', '10000001'],
    ['-128', 'unreachable (|N| > 127)', 'unreachable (range -127..+127)', '10000000 = 0x80'],
    ['zero', '00000000 and 10000000', '00000000 and 11111111', '00000000 only'],
  ] },
  { kind: 'para', text: 'Look at the table\u2019s last two rows - they are the two\u2019s complement\u2019s whole sales pitch. Sign-magnitude and one\u2019s complement both double-book zero. The patterns $10000000$ and $11111111$ are zeros wearing different costumes. That wastes a pattern, and worse: every adder must treat those zeros as special cases. Two\u2019s complement has exactly one zero. It spends the saved pattern on $-128$, and plain addition stays correct across the sign boundary. That is why every modern machine - x86, ARM, RISC-V - stores signed integers in two\u2019s complement. It is also why this book names the ranges the way Bryant & O\u2019Hallaron do: $\\text{UMax}_w = 2^w - 1$, $\\text{TMin}_w = -2^{w-1}$, $\\text{TMax}_w = 2^{w-1} - 1$. The ranges are pinned for the four widths this shelf uses:' },
  { kind: 'table', caption: 'Signed and unsigned ranges by width. The asymmetry is built in: two\u2019s complement spends one more pattern below zero than above.', head: ['width w', 'TMin', 'TMax', 'UMax', 'patterns'], rows: [
    ['4', '-8', '7', '15', '16'],
    ['8', '-128', '127', '255', '256'],
    ['16', '-32,768', '32,767', '65,535', '65,536'],
    ['32', '-2,147,483,648', '2,147,483,647', '4,294,967,295', '4,294,967,296'],
  ] },
  { kind: 'figure', caption: 'The 8-bit signed number line: TMin -128 at 0x80, zero at 0x00, TMax +127 at 0x7F. One more negative than positive. Seat 1.4 will meet the same wobble again in floating-point ranges.', svg: cf13NumLineSvg() },
  { kind: 'callout', tone: 'insight', title: 'Why the asymmetry is not a bug', text: 'Can $2^w$ patterns split into two equal teams? Zero spends one pattern first. That leaves $2^w - 1$ nonzero values - an odd number, so it cannot split evenly into positives and negatives. Two\u2019s complement gives the extra one to the negative side: $|\\text{TMin}| = \\text{TMax} + 1$. The same wobble returns in seat 1.4 as floating-point\u2019s widest-versus-smallest gap. A system that looks symmetric can still hide a jagged edge, and honest engineers name the edge.' },
  { kind: 'heading', text: 'One Pattern, Four Readings' },
  { kind: 'para', text: 'Everything in this lesson squeezes into one discipline: a byte is a pattern, and the reading is the contract - the agreement about what the pattern means. Take the pinned pattern $(10110100)_2$ and read it four ways, like four people looking at the same cloud. Unsigned: $128 + 32 + 16 + 4 = 180$. Sign-magnitude: the sign bit is 1 and the magnitude is $(0110100)_2 = 52$, so $-52$. One\u2019s complement: invert to $(01001011)_2 = 75$, so $-75$. Two\u2019s complement: $256 - 180 = 76$, so $-76$. One pattern, four readings, four different values. Every sign-handling bug this shelf will ever see starts by mixing two of them in one sentence. So what does a real machine pick? Its contract is set at design time: two\u2019s complement for signed integers, unsigned for everything else. The other two encodings survive in textbooks, and in one little corner: one\u2019s complement lives on in old network checksum arithmetic, where the end-around carry is the point.' },
  { kind: 'example', title: 'Illustration 5. Take the unsigned byte 180, read it signed, then negate it back - the full round trip.', steps: [
    'Take the unsigned read: $(10110100)_2 = 180$.',
    'So, the signed read (top bit 1 means negative): $2^8 - 180 = 76$ magnitude, value $-76$.',
    'Now, negate back by recipe: invert $(10110100)_2 \\to (01001011)_2$, add 1 $\\to (01001100)_2 = 76$.',
    'Check: the recipe\u2019s output $(01001100)_2$ is the magnitude byte, and re-negating it brings back $(10110100)_2$. The round trip closes - like walking to school and back home again.',
    'Hence $(10110100)_2$ is $180$ unsigned, $-76$ signed; its negation is $(01001100)_2$. The two bytes sum to $256$ - the complement identity at work.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why the round trip is the drill', text: 'Negate twice, and you must land back where you started. If your recipe misses that on a fresh byte, you grabbed the one\u2019s complement by mistake. The drill takes ten seconds and catches the single most common exam slip in this chapter. The exercises below run it on four fresh bytes.' },
  { kind: 'heading', text: 'Width Planning: Picking a Carton That Fits' },
  { kind: 'para', text: 'The range table is not trivia. It is the tool a designer reaches for when a contract - a promise about how big a number may get - names a bound. The drill: find the largest magnitude the value can ever reach. Then choose the width whose $\\text{TMax}$ clears it with room, and check the unsigned twin separately. Three pinned cases. A volume slider that stores each step in a byte, 256 steps: 8 unsigned bits exactly ($\\text{UMax} = 255$, steps 0-255). A bank ledger counted in whole paise that must reach $\\pm 90$ lakh rupees ($9 \\times 10^9$ paise): 32 signed bits only if the ceiling stays under $2^{31} - 1 = 2{,}147{,}483{,}647$ paise - about $\\text{Rs}\\ 21.4$ lakh rupees - so the honest answer is NO: 32 bits cannot hold 90 lakh rupees in paise, and the contract needs 64 bits ($\\text{TMax} = 9{,}223{,}372{,}036{,}854{,}775{,}807$). A 16-bit audio sample, signed: $\\pm 32{,}767$ around zero - exactly the width every WAV file uses. Each case is the same three moves: find the bound, compare with $\\text{TMax}$ (or $\\text{UMax}$), pick the width that clears it.' },
  { kind: 'example', title: 'Illustration 6. Judge the 32-bit paise ledger, and find the exact rupee ceiling it does allow.', steps: [
    'Take the bound: $90$ lakh rupees = $9{,}000{,}000\\,\\times\\,100 = 9\\times 10^8$ paise.',
    'Now, compare: $\\text{TMax}_{32} = 2{,}147{,}483{,}647$ paise $\\approx 2.147\\times 10^9$ paise.',
    'So, $9\\times 10^8 < 2.147\\times 10^9$ - the bound FITS: 32 signed bits holds up to about Rs 2.14 crore in paise.',
    'Check the honest edge: an earlier draft said 90 LAKH. But 90 lakh paise would be Rs 90,000 - a units slip, and the compare catches it at once.',
    'Hence 32 bits clears Rs 90 lakh in paise, with headroom up to Rs 2.14 crore. Beyond that, 64 bits. And the rule is always compare, never guess.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The units slip is the trap', text: 'The Illustration above quietly shows how real projects get hurt: lakh vs crore vs paise vs rupees. Width planning is easy arithmetic. But the inputs are contracts written in human units. Convert them to the ledger\u2019s smallest unit first. Then compare. Every overflow incident this shelf will study (the Cryptography and Operating Systems books both carry cases) began as a units slip, not a bit-math slip.' },
]


// part-dld13-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.3 'Complements and Signed
// Representation'.

function cf13ExFlowSvg(): string {
  const W = 620, H = 240
  const box = (x: number, y: number, w: number, h: number, label: string, color: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${label}</text>`
  const arr = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#ar13)"/>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Flow of subtraction by two's complement: compute complement of subtrahend, add, then branch on the end carry">` +
    `<defs><marker id="ar13" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker></defs>` +
    box(180, 16, 260, 34, 'to compute M - N on n bits', '#2563eb') +
    box(120, 70, 380, 34, 'add M + (2ⁿ - N)  (one adder, no subtractor)', '#7c3aed') +
    box(60, 130, 220, 40, 'end carry 1?', '#d97706') +
    arr(310, 50, 310, 66) + arr(240, 104, 170, 126) + arr(300, 104, 420, 150) +
    box(40, 186, 260, 40, 'YES: discard carry -> M - N', '#059669') +
    box(330, 186, 260, 40, 'NO: register holds -(N - M)', '#dc2626') +
    arr(170, 170, 170, 182) + arr(460, 150, 460, 182) +
    `<text x="170" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">84+189=273 -> 17</text>` +
    `<text x="460" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">67+172=239 -> -17</text>` +
    `</svg>`
}

function cf13ExWeightSvg(): string {
  const W = 620, H = 150
  const bits = '11011010'.split('')
  const weights = [-128, 64, 32, 16, 8, 4, 2, 1]
  const x0 = 50, cw = 62, y = 46
  const cells = bits.map((b, i) => {
    const x = x0 + i * cw
    const on = b === '1'
    return `<rect x="${x}" y="${y}" width="52" height="30" rx="4" fill="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}" fill-opacity="${on ? 0.16 : 0.08}" stroke="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}"/>` +
      `<text x="${x + 26}" y="${y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>` +
      `<text x="${x + 26}" y="${y - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}">${weights[i]}</text>`
  }).join('')
  const sum = `<text x="${x0}" y="${y + 62}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">signed value = -128 (sign bit) + 64 + 16 + 8 + 2 = -128 + 90 = -38</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weighted sum of the signed byte 11011010: minus 128 plus 64, 16, 8 and 2 equals minus 38">` + cells + sum + `</svg>`
}

function cf13ExOverflowMapSvg(): string {
  const W = 620, H = 170
  const box = (x: number, y: number, w: number, h: number, label: string, color: string, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${label}</text>` +
    (sub ? `<text x="${x + w / 2}" y="${y + 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${sub}</text>` : '')
  const arr = (x1: number, y1: number, x2: number, y2: number, label = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#ar13o)"/>` +
    (label ? `<text x="${(x1 + x2) / 2}" y="${y1 - 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${label}</text>` : '')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Overflow trap map: adding 64 and 64 gives byte 0x80 which the signed machine reads as minus 128">` +
    `<defs><marker id="ar13o" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker></defs>` +
    box(30, 30, 150, 40, '64 = 0x40', '#2563eb') + box(230, 30, 150, 40, '+ 64 = 0x40', '#2563eb') +
    box(440, 30, 150, 40, 'true sum: 128', '#1e293b') +
    arr(180, 50, 226, 50) + arr(380, 50, 436, 50) +
    box(200, 100, 220, 46, 'byte register: 0x80', '#d97706', 'fits - but lies') +
    arr(470, 70, 400, 96) +
    box(30, 100, 140, 46, 'signed read: -128', '#dc2626') +
    arr(196, 123, 174, 123) +
    `<text x="330" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">pos + pos = neg: the overflow signature</text>` +
    `</svg>`
}

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'Widening Numbers: Sign Extension and the Weighted Sum' },
  { kind: 'para', text: 'Two closing skills make the signed machine handy. The first is **sign extension** - growing a signed value from $w$ bits into more bits without changing what it means. How? Copy the sign bit into every new position, like cloning the leftmost switch. The value $-5$ on 4 bits is $(1011)_2$; extended to 8 bits it is $(11111011)_2$, and both spellings read $-5$ under the weighted rule. Why does copying work? The chapter\u2019s deepest identity says so: a signed byte\u2019s value is $b_7 \\times (-128) + b_6 \\times 64 + \\cdots + b_1 \\times 2 + b_0 \\times 1$. That is the ordinary weighted sum, with one swap - the top weight is negative. Everything two\u2019s complement does - extension, addition, the carry rule - falls out of that one substitution.' },
  { kind: 'example', title: 'Illustration 5. Read $(11011010)_2$ as a signed byte, using the weighted identity.', steps: [
    'Take the weights: $b_7 = 1$ contributes $-128$; the remaining bits $1011010$ contribute $64 + 0 + 16 + 8 + 0 + 2 + 0$.',
    'So, the unsigned tail sums to $64 + 16 + 8 + 2 = 90$.',
    'Now, apply the identity: $-128 + 90 = -38$.',
    'Check by negation: the two\u2019s complement of $(11011010)_2$ is $(00100110)_2 = 38$. So the byte is indeed $-38$.',
    'Hence $(11011010)_2$ reads $-38$ signed (and $218$ unsigned). One byte, two readings, both exact.',
  ] },
  { kind: 'formula', name: 'The weighted identity of two\'s complement', latex: 'B2T_w(b) = -b_{w-1}\\,2^{w-1} + \\sum_{i=0}^{w-2} b_i\\,2^i', note: 'the one equation behind sign extension, signed addition, and the carry rule - named B2T by Bryant & O\u2019Hallaron' },
  { kind: 'callout', tone: 'insight', title: 'Why arithmetic "just works"', text: 'With the top weight negated, adding two signed bytes is plain column addition. The columns never stop to ask about signs. Sign extension works for the same reason: filling with 1s adds $-2^w + 2^{w-1} + \\cdots$ sums that cancel exactly when the original sign bit was set. The identity is the machine. Everything else is tidying up.' },

  { kind: 'heading', text: 'Overflow: When the Answer Lies' },
  { kind: 'para', text: 'A register is honest about bits, but it knows nothing about meaning. And 8 bits cannot hold every sum. When two positive signed bytes add to a value above $\\text{TMax} = 127$, the true answer needs a ninth bit. The byte keeps its low eight, and the machine reads the result as a negative number. That is **overflow** - the answer lies. The addition did not fail; the truth simply no longer fits in the box. The signature gives it away every time. Two positives summing to a negative, or two negatives summing to a positive - that is overflow for sure. And mixed-sign addition can never overflow, because the true sum sits between the two operands.' },
  { kind: 'example', title: 'Illustration 6. Walk through the classic overflow $64 + 64$, and one near-miss beside it.', steps: [
    'Take $64 = (01000000)_2 = \\text{0x40}$; compute $0\\text{x}40 + 0\\text{x}40 = 0\\text{x}80$ in 8 bits.',
    'So, the byte is $(10000000)_2$. The signed machine reads it as $\\text{TMin} = -128$.',
    'Now, diagnose: $64 + 64 = 128 > 127 = \\text{TMax}$. The true sum left the range. Two positives made a negative - overflow, caught by its signature.',
    'Check the near-miss: $100 + 27 = 127$ sits exactly on $\\text{TMax}$. The byte $(01111111)_2$ is correct - no overflow, though it misses by zero.',
    'Hence $64 + 64$ lies ($-128$ instead of $128$), and $100 + 27$ does not. The boundary is real. The carry rule is not the same as the overflow rule.',
  ] },
  { kind: 'para', text: 'Now run the negative side too, just to be fair: $-128 + -128$ should be $-256$, impossible on 8 bits. The byte arithmetic gives $0\\text{x}80 + 0\\text{x}80 = 0\\text{x}00$ - two negatives "summing" to zero, the mirror signature. And the mixed case confirms the rule: $-100 + -27 = -127$ fits inside the range (its byte is $(10000001)_2$). Two negatives summing to a negative is the expected sign, not a symptom - so no overflow. Here is the lesson for the whole shelf: the hardware sets its carry and overflow flags every single time. It is the programmer\u2019s contract to look at them. Chapter 4\u2019s arithmetic units will wire those flags into the machine. And the Cryptography book downstream forbids signed arithmetic entirely - its integers are exact, modular, and unsigned, precisely to keep overflow out of the threat model.' },
  { kind: 'callout', tone: 'exam', title: 'GATE\'s favourite trap', text: 'Exam questions in the Digital Logic section love the pair {carry, overflow}. They ask which one fires on a given sum, or ask you to spot the overflow signature among four byte patterns. Memorize the signature pair - pos+pos=neg and neg+neg=pos mean overflow - and remember that an end carry out of an unsigned add is not overflow. The two flags answer different questions.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Take the two\u2019s-complement recipe on $(10110100)_2$. Which byte comes out?', options: ['(01001011)2', '(01001100)2', '(10101011)2', '(01001001)2'], answer: 1, explain: 'Flip (10110100)2 -> (01001011)2, then add exactly 1 -> (01001100)2 (= 76 = 256 - 180). Option (a) stops after the flip - the one\u2019s complement, the classic forgot-the-plus-one slip. (c) flips the wrong bits. (d) loses the carry of the +1.' },
    { q: 'On 8 bits, the signed range runs:', options: ['-127 to +127', '-128 to +128', '-128 to +127', '-255 to +255'], answer: 2, explain: 'TMin = -2⁷ = -128 (the byte 0x80) and TMax = 2⁷ - 1 = 127 (0x7F): one more negative than positive, because zero spends one of the 256 patterns. (a) is the one\u2019s-complement range. (b) leans the wrong way - +128 has no byte. (d) is an unsigned-flavored guess.' },
    { q: 'Which encoding represents -128 on 8 bits?', options: ['sign-magnitude: 10000000', 'one\'s complement: 01111111', 'two\'s complement: 10000000', 'none can'], answer: 2, explain: 'Two\u2019s complement reaches -128 at 0x80 because the negated top weight makes the pattern -128 exactly. Sign-magnitude cannot: its top bit is pure sign, so 10000000 reads -0 (|N| would need 128 > 127). One\u2019s complement cannot either: its range stops at -127. And (b)\u2019s pattern 01111111 is +127 in every encoding.' },
    { q: 'The three encodings of -6 are, respectively:', options: ['10000110 / 11111001 / 11111010', '10000110 / 11111010 / 11111001', '11111010 / 11111001 / 10000110', '10000110 / 11111001 / 11111111'], answer: 0, explain: 'Sign-magnitude keeps the magnitude 0000110 and sets the sign bit: 10000110. One\u2019s complement flips +6 (00000110): 11111001. Two\u2019s complement adds 1 to that: 11111010 = 0xFA. (b) swaps one\u2019s and two\u2019s. (c) reverses the order entirely. (d) mistakes -1\u2019s two\u2019s-complement pattern for -6\u2019s.' },
    { q: 'On 8 signed bits, which addition overflows?', options: ['-100 + -27', '100 + 27', '64 + 64', '-100 + 100'], answer: 2, explain: '64 + 64 = 128 > TMax 127. The byte lands on 0x80 and reads -128 - two positives making a negative, the overflow signature. (a) gives -127, inside the range. (b) gives exactly 127 = TMax, touching the boundary without crossing. (d) gives 0 - mixed-sign sums can never overflow.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'On 8 bits, compute $84 - 67$ and $67 - 84$ by two\u2019s complement. For each, say whether the end carry appears.', solution: [
        'Take the complements: $256 - 67 = 189 = (10111101)_2$; $256 - 84 = 172 = (10101100)_2$.',
        'Now, the first: $84 + 189 = 273 = (1\\,00010001)_2$ - nine bits, end carry 1.',
        'So, discard the carry: $(00010001)_2 = 17$, and $84 - 67 = 17$ exact.',
        'Check the second: $67 + 172 = 239 = (11101111)_2$. Eight bits, no end carry.',
        'Hence no carry means negative: $2^8 - 239 = 17$ magnitude, so the byte reads $-17$, and $67 - 84 = -17$ exact.',
      ], answer: '17 with carry; -17 without', figures: [{ caption: 'The two-case flow of subtraction by complement: 84-67 takes the discard-carry branch; 67-84 takes the negate branch.', svg: cf13ExFlowSvg() }] },
      { q: 'Write the 8-bit two\u2019s-complement byte for $-1$, and explain why it is all ones.', solution: [
        'Take the recipe from $+1 = (00000001)_2$: invert $\\to (11111110)_2$, add 1 $\\to (11111111)_2$.',
        'Now, read by weights: $-128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = -128 + 127 = -1$.',
        'So, the all-ones byte is $-1$ in every signed width: 16-bit $\\text{0xFFFF}$, 32-bit $\\text{0xFFFFFFFF}$. Sign extension fills with ones.',
        'Check the arithmetic view: $2^8 - 1 = 255$ unsigned; $255 - 256 = -1$. The same byte, read two ways.',
        'Hence $-1$ is $(11111111)_2 = \\text{0xFF}$, and "all ones means minus one" is a two\u2019s-complement constant worth knowing by heart.',
      ], answer: '(11111111)2 = 0xFF' },
      { q: 'Extend $-5$ from 4 bits to 8 bits, and check both spellings with the weighted identity.', solution: [
        'Take the 4-bit byte: $-5 = (1011)_2$ (check: $-8 + 2 + 1 = -5$).',
        'Now, extend: copy the sign bit, giving $(11111011)_2$.',
        'So, read the wide byte: $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -128 + 123 = -5$.',
        'Check by recipe: $+5 = (00000101)_2$; invert to $(11111010)_2$, add 1 $\\to (11111011)_2$. Agreement.',
        'Hence $(1011)_2 \\to (11111011)_2$, both reading $-5$. Extension copies the sign; the identity does the rest.',
      ], answer: '(11111011)2' },
    ] },
    { level: 'L2', questions: [
      { q: 'Read $(11011010)_2$ as a signed byte (weighted identity) and as an unsigned byte. Then negate it signed.', solution: [
        'Take the signed read: $-128 + 64 + 16 + 8 + 2 = -128 + 90 = -38$.',
        'Now, the unsigned read: $128 + 64 + 16 + 8 + 2 = 218$.',
        'So, relate them: $218 = 256 - 38$ - exactly the complement identity $N + (2^8 - N) = 256$.',
        'Check the negation: invert $(00100101)_2$, add 1 $\\to (00100110)_2 = 38$, the magnitude of $-38$.',
        'Hence signed $-38$, unsigned $218$, negated byte $(00100110)_2$.',
      ], answer: 'signed -38, unsigned 218', figures: [{ caption: 'The weighted-sum strip for 11011010: the sign bit\u2019s weight -128, plus the set-tail weights 64+16+8+2 = 90.', svg: cf13ExWeightSvg() }] },
      { q: 'On 8 signed bits, diagnose $64 + 64$ and $-100 + -27$: which one overflows, which one does not, and what byte does each leave behind?', solution: [
        'Take $64 + 64 = 128$: that needs 9 bits. The byte keeps $(10000000)_2 = \\text{0x80}$.',
        'So, the signed read is $-128$. Pos + pos = neg: overflow - the answer lies.',
        'Now, $-100 + -27 = -127$: inside the range. Its byte $(10000001)_2$ reads $-127$ honestly. Neg + neg = neg is the expected sign, so no overflow.',
        'Check the mirror signature, neg + neg = pos: $0\\text{x}80 + 0\\text{x}80 = 0\\text{x}00$ shows it for $-128 + -128$.',
        'Hence $64 + 64$ overflows to a lying $-128$; $-100 + -27$ fits and reports $-127$ truthfully.',
      ], answer: '64+64 overflows; -100+-27 fits', figures: [{ caption: 'The overflow trap map: 0x40 + 0x40 lands on 0x80, which the signed machine reads as -128.', svg: cf13ExOverflowMapSvg() }] },
      { q: 'A 16-bit register holds $\\text{0xFFFC}$. What signed value does it carry? And what would the same bits mean unsigned?', solution: [
        'Take the top bit: 1, so the value is negative. Unsigned read first: $\\text{0xFFFC} = 65{,}532$.',
        'Now, signed: $2^{16} - 65{,}532 = 65{,}536 - 65{,}532 = 4$, so the byte\'s magnitude is 4 and the value is $-4$.',
        'So, by weights: $-32{,}768 + 32{,}764 = -4$. The identity agrees.',
        'Check by recipe from $+4 = \\text{0x0004}$: invert to $\\text{0xFFFB}$, add 1 $\\to \\text{0xFFFC}$. Agreement.',
        'Hence $\\text{0xFFFC}$ carries $-4$ signed, $65{,}532$ unsigned. One pattern, two readings - and the contract decides.',
      ], answer: 'signed -4, unsigned 65,532' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-a2): enrichment appended after the quiz and
  // exercises blocks, per the part-dld12-c.ts canonical precedent and the
  // part-dld11-c.ts top-up. Pure append - no existing block touched.
  // PIN LAW: every number below is in pins-dld1.txt (seat 1.3, plus the
  // seat 1.2 / 1.6 lines named in prose) or one honest step from it.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'One Zero, Two Flags: The Corners Read Aloud' },
  { kind: 'para', text: 'The sharpest disagreement among the three encodings sits not on the negatives but at zero. Reading that corner honestly settles the design question this lesson has been circling. Sign-magnitude spends two patterns on zero - $(00000000)_2$ and $(10000000)_2$ both mean nothing - and one\u2019s complement follows with $(00000000)_2$ and $(11111111)_2$. Two\u2019s complement owns exactly one zero, $(00000000)_2$. One zero is not just tidy; it is saved hardware. A test against zero becomes one gate check for "all bits clear", with no scrubbing of a negative zero first. The recipe even guarantees the agreement. Negate zero: invert $(00000000)_2$ to $(11111111)_2$, add $1$, and you get $(1\\,00000000)_2$. The end carry falls off the edge, and $(00000000)_2$ stands there again. And the pattern the double-zero designs wasted? It is exactly the pattern two\u2019s complement spends on $\\text{TMin} = -128 = \\text{0x80}$. The range widens by one at the bottom precisely because zero stopped paying rent twice. That is the honest elegance argument: not that two\u2019s complement looks nicer, but that it is the only one of the three with one zero, one negation rule, and no special cases in the adder.' },
  { kind: 'para', text: 'Read the corners aloud once, slowly. Every later seat will grab them by reflex. On 8 bits: $\\text{TMin} = -128$ at $\\text{0x80}$, $\\text{TMax} = 127$ at $\\text{0x7F}$, $\\text{UMax} = 255$ at $\\text{0xFF}$, with $256$ patterns in the frame - all pinned. Two one-step relations tie the corners together. First: $|\\text{TMin}| = \\text{TMax} + 1$, since $128 = 127 + 1$. Second: $\\text{UMax} = 2\\,\\text{TMax} + 1$, since $255 = 2 \\times 127 + 1$. The corners also misbehave, in a predictable way. Add $1$ to $\\text{TMax}$: $127 + 1 = 128$, and the byte holding the low eight bits of $128$ is $\\text{0x80}$. The machine wraps from the top corner to the bottom one - pos + pos = neg - so the overflow flag fires while the carry stays clear. Now negate $\\text{TMin}$: invert $(10000000)_2$ to $(01111111)_2$, add $1$, and the byte returns to $(10000000)_2$. Minus negated minus 128 is minus 128 - the one signed value whose negation has nowhere to land.' },
  { kind: 'para', text: 'The wider widths repeat the same sentence with bigger numbers. Saying them aloud is the drill. Sixteen bits: $\\text{TMin} = -32{,}768$, $\\text{TMax} = 32{,}767$, $\\text{UMax} = 65{,}535$, $65{,}536$ patterns - the frame seat 1.1 first met as $2^{16}$. Thirty-two bits: $\\text{TMin} = -2{,}147{,}483{,}648$, $\\text{TMax} = 2{,}147{,}483{,}647$, $\\text{UMax} = 4{,}294{,}967{,}295$, $4{,}294{,}967{,}296$ patterns. Watch what stays the same while the numbers grow: one zero at the center, one pattern of asymmetry, a wrap at each corner. The width-planning section already leaned on these fences once. The 16-bit audio contract touches $\\text{TMax} = 32{,}767$ exactly and leaves one pattern of room below zero. The paise ledger measured its headroom against $\\text{TMax}_{32} = 2{,}147{,}483{,}647$. Corners are not decoration. They are the fence every contract is checked against.' },
  { kind: 'para', text: 'The overflow signature earns a second look too, because it is a test you can run like a machine - no feelings, just a verdict, every time. The rule: overflow happens exactly when two operands of the same sign produce a result of the other sign. Mixed-sign sums sit between their operands, so they can never leave the range. Run it on the four pinned 8-bit additions. $64 + 64$: two positives, byte $\\text{0x80}$ reads $-128$, a negative - the signature fires. $-128 + -128$: two negatives, byte $\\text{0x00}$ reads $0$, positive - the signature fires. $100 + 27 = 127$: two positives, byte $(01111111)_2$ reads $+127$, positive - the signature stays silent, even though the sum sits exactly on $\\text{TMax}$. And $-100 + -27 = -127$: two negatives, byte $(10000001)_2$ reads negative - silent again. Four additions, one mechanical test, four correct verdicts. The signature is a checklist, not a feeling.' },
  { kind: 'para', text: 'On the Computer Organization doorstep, the whole lesson squeezes into one sentence, in the spirit of Bryant and O\u2019Hallaron: the machine computes bits, and signedness is a reading, not a wire. An assembly-level adder runs the same addition whether its operands were declared signed or unsigned. Every byte pattern is a two\u2019s-complement value and an unsigned value at once, and the register never announces which one is meant. The flag pair from the overflow section sorts the readings. The **carry flag** answers the unsigned question - did the frame overflow upward past $\\text{UMax}$? The **overflow flag** answers the signed question - did same-sign operands produce an other-sign result? One addition can set one, both, or neither. Watch $255 + 1$: the unsigned reading wraps with a carry, while the signed reading $-1 + 1 = 0$ is a quiet zero - identical bits, two stories. The Illustration below reads one addition twice, exactly as an assembly programmer must.' },
  { kind: 'example', title: 'Illustration 7. Read one addition two ways: $\\text{0xFF} + \\text{0x01} = \\text{0x00}$.', steps: [
    'Take the bits: $(11111111)_2 + (00000001)_2 = (1\\,00000000)_2$ - nine bits, an end carry $1$, and the byte register keeps $(00000000)_2$.',
    'So, the unsigned reading: $255 + 1 = 256$, one past $\\text{UMax} = 255$. The frame wraps to $256 - 256 = 0$, and the carry flag fires.',
    'Now, the signed reading: $(11111111)_2$ is $-1$ ($\\text{0xFF}$, pinned). So the sum is $-1 + 1 = 0$ exactly. Mixed-sign addition cannot overflow, and the overflow flag stays silent.',
    'Check that the machine did both at once: one adder, one set of bits $(00000000)_2$, one carry out. The flags merely answer the two contracts\u2019 separate questions.',
    'Hence every pattern is signed and unsigned at once. The addition was one event; the readings were two; the contract picks.',
  ], answer: 'unsigned: $255 + 1$ wraps to $0$ with carry; signed: $-1 + 1 = 0$ with no overflow - the same bits $(00000000)_2$.' },

  { kind: 'heading', text: 'Second Looks and the Bridge to the Code Seats' },
  { kind: 'para', text: 'Sign extension earns one more look, because its honest subtlety is the contract, not the mechanics. The mechanics are one move: copy the sign bit into every new position. The pins show it at two scales. $-5$ widens from $(1011)_2$ to $(11111011)_2$. And $-1$ widens from $(11111111)_2 = \\text{0xFF}$ to sixteen ones, $\\text{0xFFFF} = 65{,}535$ - the all-ones word seat 1.6 meets again in its register when it wants $-1$ in sixteen bits. Now the subtlety. Extension preserves "value". But seat 1.6\u2019s register transfer copies "patterns" between registers of the same width. The two agree only when the widths match, or when the value is non-negative. Take seat 1.6\u2019s register byte $(10110101)_2$. Read unsigned, it is $181$; widening it unsigned just pads zeros - $(0000000010110101)_2$, still $181$. Read signed, it is $-(256 - 181) = -75$; widening it signed pads ones - $(1111111110110101)_2$, still $-75$. Same starting byte, two widenings, two different sixteen-bit results, both honest. And the contract, as always, decides.' },
  { kind: 'example', title: 'Illustration 8. The tie: compute $84 - 84$ by two\u2019s complement, and watch the one-and-only zero arrive.', steps: [
    'Take the complement: $2^8 - 84 = 172 = (10101100)_2$ - the same complement byte the no-carry case of $67 - 84$ used.',
    'So, add instead of subtracting: $84 + 172 = 256 = 2^8$. The sum fills the frame and one more, and an end carry $1$ rises.',
    'Now, obey the case rule: a carry means discard. The byte reads $(00000000)_2$ - zero, signed positive, no re-complement step needed.',
    'Check the one-zero guarantee: negate the result - invert, add $1$, discard the carry - and $(00000000)_2$ comes back. No negative zero lurks for a comparator to trip over.',
    'Hence the tie is the cleanest subtraction of all: one complement, one carry, one zero - and the discarded $2^8$ is exactly the $+2^n$ the method secretly added.',
  ], answer: '$84 - 84 = 0$ via $84 + 172 = 256$, end carry discarded.' },
  { kind: 'para', text: 'One bridge leads out of this lesson and into seat 1.6\u2019s territory. It is worth crossing slowly, because it shows complement thinking surviving outside pure binary arithmetic. Seat 1.6 will table **BCD** (binary-coded decimal - a code that spends four bits on each decimal digit): $(0000)_2$ through $(1001)_2$ for $0$ through $9$, with the six patterns $(1010)_2$ to $(1111)_2$ left invalid. Beside it lives an old companion called **excess-3**, formed by adding $(0011)_2$ to each BCD group. The pinned census makes the relationship visible on the digits of $279$: BCD spells 0010 0111 1001, excess-3 spells 0101 1010 1100, and indeed $0010 + 0011 = 0101$, $0111 + 0011 = 1010$, $1001 + 0011 = 1100$ - group by group, one little addition per digit. Now the payoff, which is this lesson\u2019s 9\u2019s complement in disguise. Invert every bit of the excess-3 code for $2$: $(0101)_2 \\to (1010)_2$, and the result is the excess-3 code for $7$. Invert the code for $9$: $(1100)_2 \\to (0011)_2$, and the result is the code for $0$. Since $9 - 2 = 7$ and $9 - 9 = 0$, bitwise inversion computes the 9\u2019s complement digit-wise - the diminished radix complement of this lesson\u2019s opening, running as one gate per bit with no subtraction anywhere.' },
  { kind: 'callout', tone: 'insight', title: 'The complement idea outlives the binary frame', text: 'Carry the bridge in one breath. The radix complement completed a number to the next power of the base. The diminished complement did it digit-wise, with no borrows. Excess-3 builds the digit-wise move into the code itself, so a 9\u2019s complement becomes a bitwise NOT. Early decimal-arithmetic machines chose excess-3 for exactly that reason: subtraction hardware without a subtractor - this lesson\u2019s economy wearing a decimal costume. Seat 1.6 will table BCD, excess-3, Gray, and ASCII side by side. When it does, read the code table the way this lesson taught you to read a complement: ask what each encoding makes cheap. That habit - representations are designs, and designs have prices - is the through-line this chapter has been paying off since the division ladder.' },
]
export const lesson13: Lesson = {
  id: 'dld-complements-and-signed-representation',
  number: '1.3',
  title: 'Complements and Signed Representation',
  concepts: ['r\'s and (r-1)\'s complements', 'two\'s-complement subtraction', 'TMin/TMax/UMax ranges', 'three signed encodings', 'sign extension', 'overflow detection'],
  objectives: ['compute complements in any base and subtract by adding', 'read signed and unsigned bytes honestly', 'detect overflow by its signature'],
  prerequisites: ['dld-number-base-conversions'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2'],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}
