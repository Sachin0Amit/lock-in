import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the close, the terms census, the pinned quiz, and the      */
/*  thirteen exercises with solution figures).                         */
/* ------------------------------------------------------------------ */

/* Solution figure — the census cross-over strip: n lg n never passes
   n², and 2ⁿ passes n³ near n = 10, the decisive panel at n = 16
   where 65,536 dwarfs 4,096. */
function alg23CrossoverStripSvg(): string {
  const bar = (y: number, label: string, w: number, color: string, val: string): string =>
    `<text x="86" y="${y + 17}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${label}</text>` +
    `<rect x="100" y="${y}" width="${w}" height="26" rx="4" fill="${color}" opacity="0.14"/>` +
    `<rect x="100" y="${y}" width="${w}" height="26" rx="4" fill="none" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="${106 + w}" y="${y + 18}" font-size="12" font-weight="700" fill="${color}">${val}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 380" role="img" aria-label="The cross-over strip. At n equal 1,000: the n lg n bar 9,966 sits far below the n squared bar 1,000,000 — n lg n never passes n squared at any size. At n equal 10 the exponential 2 to the tenth is 1,024 against the cubic 1,000 — the crossover sits right there. At n equal 16 the decisive panel: 65,536 against 4,096, the exponential sixteen times past the cubic and pulling away forever." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CROSS-OVER STRIP — who passes whom, and who never will</text>
  <text x="470" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 1,000 — n lg n against n²: never, at any size</text>
  ${bar(78, 'n lg n', 44, '#d97706', '9,966')}
  ${bar(112, 'n²', 300, '#dc2626', '1,000,000')}
  <text x="470" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 10 — 2ⁿ meets n³: the crossover sits right here</text>
  ${bar(196, 'n³', 132, '#dc2626', '1,000')}
  ${bar(230, '2ⁿ', 136, '#64748b', '1,024 — already past')}
  <text x="470" y="298" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 16 — the decisive panel: 2ⁿ sixteen times past n³</text>
  ${bar(314, 'n³', 66, '#dc2626', '4,096')}
  ${bar(348, '2ⁿ', 300, '#64748b', '65,536 — and pulling away forever')}
</svg>`
}

/* Solution figure — the gap narrowing: the methods' ratio n/lg n at
   the thousand register (~100) against the million register
   (50,171.7) — the better method's advantage growing with the input. */
function alg23GapNarrowingSvg(): string {
  const bar = (y: number, label: string, w: number, color: string, val: string, sub: string): string =>
    `<text x="96" y="${y + 17}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${label}</text>` +
    `<rect x="110" y="${y}" width="${w}" height="30" rx="5" fill="${color}" opacity="0.14"/>` +
    `<rect x="110" y="${y}" width="${w}" height="30" rx="5" fill="none" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${118 + w}" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${val}</text>` +
    `<text x="700" y="${y + 20}" font-size="11.5" fill="#64748b">${sub}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The gap between the two methods of chapter 1, growing with the input. At the thousand register the quadratic bill 1,000,000 against the n lg n bill 9,966 — a ratio of about one hundred. At the million register the trillion against 19,931,569 — the ratio 50,171.7. The ratio is the input size divided by its own log, so the better method's advantage grows without limit as the input grows." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE GAP GROWS — the methods priced at two register sizes</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">the ratio is n / lg n — the input size divided by its own halving count</text>
  ${bar(74, 'n = 1,000', 62, '#d97706', '≈ 100×', '1,000,000 / 9,966')}
  ${bar(140, 'n = 10⁶', 300, '#dc2626', '50,171.7×', '1,000,000,000,000 / 19,931,569')}
  <line x1="110" y1="228" x2="880" y2="228" stroke="#64748b" stroke-width="1.3"/>
  <text x="470" y="256" text-anchor="middle" font-size="12" fill="#64748b">method choice is not a constant-factor preference — the advantage of the better family</text>
  <text x="470" y="274" text-anchor="middle" font-size="12" fill="#64748b">grows with the input, because n outgrows its own logarithm without limit</text>
</svg>`
}

/* Solution figure — the field-test panel: the five doubling verdicts
   as one identification card, each family's multiplier voice. */
function alg23FieldTestSvg(): string {
  const verdicts = [
    { heard: 'the work gains +1', family: 'logarithmic — lg n', color: '#7c3aed' },
    { heard: 'the work doubles', family: 'linear — n', color: '#2563eb' },
    { heard: 'the work ×2.2', family: 'linearithmic — n lg n', color: '#d97706' },
    { heard: 'the work quadruples', family: 'quadratic — n²', color: '#dc2626' },
    { heard: 'the work octuples', family: 'cubic — n³', color: '#dc2626' },
  ]
  let rows = ''
  for (let i = 0; i < verdicts.length; i++) {
    const y = 84 + i * 44
    rows += `<rect x="70" y="${y}" width="320" height="34" rx="6" fill="#e2e8f0"/>`
    rows += `<text x="230" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${verdicts[i].heard}</text>`
    rows += `<path d="M 398 ${y + 17} L 452 ${y + 17}" stroke="#64748b" stroke-width="1.5"/>`
    rows += `<path d="M 452 ${y + 12} L 462 ${y + 17} L 452 ${y + 22} Z" fill="#64748b"/>`
    rows += `<rect x="472" y="${y}" width="398" height="34" rx="6" fill="${verdicts[i].color}" opacity="0.14"/>`
    rows += `<rect x="472" y="${y}" width="398" height="34" rx="6" fill="none" stroke="${verdicts[i].color}" stroke-width="1.4"/>`
    rows += `<text x="671" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${verdicts[i].color}">${verdicts[i].family}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The field-test identification card: hearing that the work gains one under doubling names the logarithmic family; hearing doubles names linear; hearing the multiplier 2.2 names linearithmic; hearing quadruples names quadratic; hearing octuples names cubic. Two timings and the card name the family." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FIELD-TEST CARD — what you hear, what it names</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">double the input, read the multiplier, name the family</text>
  ${rows}
</svg>`
}

export const blocks23c: Block[] = [
  {
    kind: 'heading',
    text: 'The census in hand',
  },
  {
    kind: 'para',
    text: 'Take stock of the four instruments this lesson built. The **census table**: six families priced at six real input sizes, every cell computed — with the $\\lg$ and $n \\lg n$ rows quoted digit for digit, because those rows carry this book\'s methods. The **doubling census**: the field test that names a family from two timings, robust to machines, compilers and noise. The **one-second census**: four capacity numbers that turn a family into a job size at $10^8$ operations per second. And the **monotonicity census**: the quiet guarantee that makes every "for all $n \\ge n_0$" promise cashable. Together they convert the previous lesson\'s symbols into arithmetic you can carry.',
  },
  {
    kind: 'para',
    text: 'The census also sharpens the chapter\'s honest warning. The exponential row left the table at $n = 100$, and the factorial column never reached the page — those families are not "slow" in the way the quadratic family is slow; they are *a different kind of object*, methods whose bills cannot be paid at any meaningful size at all. When later chapters meet a proposed method whose bill is exponential, the census is the verdict: at the thousand register the bill already needs three hundred digits. The lesson\'s close hands its slowest-growing star — the $\\lg$ row, three to twenty while the input grew a hundred-thousandfold — to the next seat, which prices the logarithm\'s laws, its base-change identity, and the halving census that makes it the honest cost of every divide-and-discard method in the book.',
  },
  {
    kind: 'para',
    text: 'And the doorstep to the next seat is already drawn inside the table. Every halving hunt this book has priced — sixteen titles in five looks, a million titles in twenty — walked the same ladder, and the ladder\'s rung count is the $\\lg$ row itself: floor(lg n) + 1, the exact worst-case census of any method that halves and discards. The next lesson owns that row outright: the three laws of logarithms priced on worked numbers, the base-change identity that makes the base invisible inside $\\Theta$, the halving census doubled and doubled again, and the exponential asymmetry that keeps the factorial honest. The star of this census — the slowest-growing useful function in computing — gets the seat of honour.',
  },
  {
    kind: 'para',
    text: 'For the bench, the census is the single most-quoted object in the whole subject: growth-order identification questions are direct marks on GATE CSE and UGC NET every year, and nearly all of them resolve to *a row, a cell, or a doubling verdict* from this table. The five-line working kit below compresses the lesson to what an objective paper actually prices.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The two load-bearing rows, digit for digit: lg n = 3, 7, 10, 13, 17, 20 and n lg n = 33, 664, 9,966, 132,877, 1,660,964, 19,931,569 across the six sizes.',
      'The one-second quartet at 10⁸ operations per second: 100,000,000 / about 4.5 million / 10,000 / 464 — with 465³ already over the line.',
      'The doubling voices: +1, ×2, ×2.2, ×4, ×8 — and the exponential answering “squared”, the one bar no panel can draw.',
      'The technology ratio: n / lg n — about 100 at the thousand register, 50,171.7 at the million, growing without limit.',
      'The monotonicity licence: the families only ever grow past a start, which is what lets every “for all n ≥ n₀” promise stand.',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'the growth census', def: 'The six families priced at n = 10 through 10⁶: lg n rounds to 3, 7, 10, 13, 17, 20; √n floors to 3, 10, 32, 100, 316, 1,000; n lg n rounds to 33, 664, 9,966, 132,877, 1,660,964, 19,931,569; the polynomial rows scale by their degree; the exponential and factorial families leave the table early.' },
      { term: 'the doubling census', def: 'The field test: doubling the input adds one to lg work, doubles linear work, multiplies n lg n work by just over two (exactly 2.2 at n = 2¹⁰: 22,528/10,240), quadruples quadratic work, octuples cubic work — and squares the exponential.' },
      { term: 'the one-second census', def: 'On a 10⁸-operations-per-second machine, one second buys: linear work on 100,000,000 items, n lg n work on about 4.5 million, quadratic work on 10,000, cubic work on 464 — 464³ = 99,897,344 fits and 465³ does not.' },
      { term: 'the technology ratio', def: 'The methods’ gap at the million register: 10¹² / 19,931,569 = 50,171.7 — exactly n / lg n, the input size divided by its own halving count, growing without limit as n grows.' },
      { term: 'monotonically increasing', def: 'A function f with m ≤ n implying f(m) ≤ f(n); strictly increasing when m < n implies f(m) < f(n) — the eventual property of every census family that lets threshold claims promise “for all n ≥ n₀”.' },
      { term: 'eventually monotone', def: 'The honest phrase for functions that may wiggle at small n but only grow past a start — the licence behind every n₀-based bound.' },
      { term: 'the estimation craft', def: 'Naming the family, pulling the census row, taking one root or one division — the skill GATE numerical questions price.' },
      { term: 'linearithmic', def: 'The n lg n family — the workhorse of this book\'s better methods, doubling to a little more than twice the work under input doubling.' },
      { term: 'the cross-over strip', def: 'The census\'s passing verdicts: n lg n never passes n² at any size; 2ⁿ passes n³ near n = 10 and dwarfs it by n = 16 (65,536 against 4,096).' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'At n = 1,000,000, the rounded census prices the n lg n family at —',
        options: [
          '19,931,569 charged operations.',
          '1,660,964 charged operations.',
          '132,877 charged operations.',
          '1,000,000 charged operations.',
          '20 charged operations.',
        ],
        answer: 0,
        explain: 'The census row, digit for digit: at the million-key register the $n \\lg n$ bill rounds to 19,931,569 — option A, the number chapter 1 rounded to nineteen million and raced to victory. B is the census cell one column left — the $10^5$ register\'s bill of 1,660,964. C is two columns left, the thousand register\'s 9,966\'s neighbour 132,877 at $10^4$. D is the linear bill — the input itself, the family that copies the column heading. E is the $\\lg$ row\'s cell — the halving count at the million register, not the $n \\lg n$ bill.',
      },
      {
        q: 'The practitioner\'s field test doubles the input from n = 2¹⁰ to 2¹¹ and re-times a method. The work multiplies by exactly 2.2. Which family?',
        options: [
          'The linear family — n.',
          'The linearithmic family — n lg n.',
          'The quadratic family — n².',
          'The logarithmic family — lg n.',
          'The cubic family — n³.',
        ],
        answer: 1,
        explain: 'The pinned verdict: at $n = 2^{10} = 1{,}024$ the $n \\lg n$ bill is $1{,}024 \\times 10 = 10{,}240$; at $2^{11} = 2{,}048$ it is $2{,}048 \\times 11 = 22{,}528$; and $22{,}528 / 10{,}240 = 2.2$ — the linearithmic signature, option B. A would answer exactly 2, the linear voice. C answers 4 and E answers 8, the polynomial voices of their degrees. D answers "+1", not a multiplier at all — the logarithm gains a single look under doubling, the quietest voice on the panel.',
      },
      {
        q: 'On the 10⁸-operations-per-second machine, the largest input a cubic method finishes in one second is —',
        options: [
          '100,000,000.',
          '10,000.',
          '1,000.',
          '464.',
          '465.',
        ],
        answer: 3,
        explain: 'One second buys $10^8$ operations; the cubic family bills $n^3$ of them; the largest $n$ with $n^3 \\le 10^8$ is 464, because $464^3 = 99{,}897{,}344$ fits and $465^3 = 100{,}544{,}625$ does not — option D. A is the *linear* one-second census — a hundred million items at one operation each. B is the quadratic cell: $\\sqrt{10^8} = 10^4$. C is a cube root taken to the nearest thousand — too crude by half; the census does not round up, and 1,000³ is a thousand times past the second. E is the trap one unit up: the machine does not accept 465\'s bill, and neither does the census.',
      },
      {
        q: 'Chapter 1\'s two methods at the million-key register — the trillion-step quadratic bill against the 19,931,569-step n lg n bill. The gap, priced exactly, is —',
        options: [
          'about 50 times.',
          'about 500 times.',
          'about 5,000 times.',
          'about 500,000 times.',
          '50,171.7 times.',
        ],
        answer: 4,
        explain: 'The division, to the digit: $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — option E, and the identity $n / \\lg n = 10^6 / 19.93$ explains the shape. A is "about fifty" — the right order of magnitude for the *thousands* word but a thousandfold short of the actual gap. B and C each miss by the next power of ten. D overshoots by a factor of ten. The census moral: the gap is the input size discounted by its own halving count — and it grows without limit as the register grows.',
      },
      {
        q: 'A hidden method\'s work quadruples every time the input doubles. The census names its family —',
        options: [
          'quadratic — n².',
          'linear — n.',
          'logarithmic — lg n.',
          'linearithmic — n lg n.',
          'cubic — n³.',
        ],
        answer: 0,
        explain: 'Doubling the input multiplies $n^2$ by four — $(2n)^2 = 4n^2$ — the quadratic voice, option A. B doubles under doubling, the linear voice. C gains a single unit — the quietest voice on the panel. D answers 2.2, slightly over two, the pinned linearithmic signature. E octuples — $(2n)^3 = 8n^3$ — the cubic voice, twice the multiplier this question heard.',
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
            q: 'Recite the census table\'s two load-bearing rows digit for digit — the lg row and the n lg n row — at all six input sizes.',
            solution: [
              'Take the lg row first, rounded to the nearest integer: $3, 7, 10, 13, 17, 20$ at $n = 10, 100, 1{,}000, 10^4, 10^5, 10^6$.',
              'So, the halving count at the million register is twenty — the input grew a hundred-thousandfold, the look count grew seventeen.',
              'Now, the n lg n row, rounded: $33, 664, 9{,}966, 132{,}877, 1{,}660{,}964, 19{,}931{,}569$ at the same six sizes.',
              'Check the two anchors the chapter quotes most: 9,966 at the thousand register — the doubling illustration\'s neighbour — and 19,931,569 at the million — the better method\'s exact bill.',
              'Now, name the rounding honestly: the floored twins of the two rows read [3, 6, 9, 13, 16, 19] and [33, 664, 9,965, 132,877, 1,660,964, 19,931,568] — the census keeps both conventions on record, because the exercises sometimes ask for the last register a bill *fits under*, and fitting is a floor question, not a rounding one.',
              'Hence the two rows the exams price: twenty looks at a million keys; nineteen million, nine hundred thirty-one thousand, five hundred sixty-nine steps of work at the same register.',
            ],
            answer: 'lg: 3, 7, 10, 13, 17, 20. n lg n: 33, 664, 9,966, 132,877, 1,660,964, 19,931,569.',
          },
          {
            q: 'Verify the linearithmic doubling verdict from its raw counts: at n = 2¹⁰ = 1,024 the bill is 10,240; at n = 2¹¹ = 2,048 it is 22,528. Compute the multiplier and say what the census generalises it to.',
            solution: [
              'Take the two bills as given: $1{,}024 \\times 10 = 10{,}240$ and $2{,}048 \\times 11 = 22{,}528$ — the halving count moved from 10 to 11 while the register doubled.',
              'So, form the ratio: $22{,}528 / 10{,}240 = 2.2$ exactly — the multiplier this family answers the field test with.',
              'Now, generalise: the halving count climbs by exactly one per doubling, so the multiplier is $2(k+1)/k$ at $n = 2^k$ — here $2 \\times 11/10 = 2.2$.',
              'Check the limit: as $k$ grows the multiplier slides toward 2 — the family is "a little over linear" under doubling, and the overshoot shrinks as the register grows.',
              'Check the census tie: the multiplier $2(k+1)/k$ is the linearithmic family\'s fingerprint precisely because the halving count rises by one per doubling — the same law that keeps the census row within a factor of the linear row while the register explodes.',
              'Hence the census verdict: the $n \\lg n$ work slightly more than doubles on doubling — 2.2 at the thousand-scale register — and that signature names the family in the field.',
            ],
            answer: '22,528 / 10,240 = 2.2 exactly; the multiplier 2(k+1)/k slides toward 2 as k grows.',
          },
          {
            q: 'Verify the cubic one-second census at the digit: show 464 fits and 465 does not, then state the quadratic and linear cells of the same census.',
            solution: [
              'Take the cubic family at the machine\'s one-second budget of $10^8$ operations: the question is the largest $n$ with $n^3 \\le 10^8$.',
              'So, price 464: $464^3 = 99{,}897{,}344 \\le 100{,}000{,}000$ — fits, with 102,656 operations to spare.',
              'Now, price 465: $465^3 = 100{,}544{,}625 > 10^8$ — over the budget by more than half a million operations; the census does not round up.',
              'Check the other cells: the quadratic one-second input is $\\sqrt{10^8} = 10{,}000$, and the linear cell is the rate itself, $100{,}000{,}000$ items.',
              'Hence the census quartet — 100,000,000 / about 4.5 million / 10,000 / 464 — with the cubic cell honest to the digit and the linearithmic cell an honest bracket.',
            ],
            answer: '464³ = 99,897,344 ≤ 10⁸; 465³ = 100,544,625 > 10⁸. Quadratic: 10,000. Linear: 100,000,000.',
          },
          {
            q: 'The √n row is floored, not rounded. Verify the first three cells by bounding each between consecutive squares, and say why the census floors this row.',
            solution: [
              'Take the first cell: $3^2 = 9 \\le 10 < 16 = 4^2$, so the true $\\sqrt{10}$ sits between 3 and 4 and the floored value is 3.',
              'So, the second cell: $10^2 = 100 \\le 100 < 121 = 11^2$ — an exact hit, the floor and the value agree at 10.',
              'Now, the third: $31^2 = 961 \\le 1{,}000 < 1{,}024 = 32^2$, so the floored cell is 32 — the last register size whose square fits.',
              'Check the census\'s next cells the same way: 100 at $10^4$ exactly, 316 at $10^5$ ($316^2 = 99{,}856 \\le 10^5 < 317^2$), 1,000 at $10^6$ exactly.',
              'Hence the row reads $3, 10, 32, 100, 316, 1{,}000$ — floored because the square root of a power of ten is exact only on every second column, and an honest census prints what the family actually attains, never a rounded-up promise.',
            ],
            answer: '3² = 9 ≤ 10 < 16; 10² = 100 ≤ 100 < 121; 31² = 961 ≤ 1,000 < 32² = 1,024 — the row: 3, 10, 32, 100, 316, 1,000.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Chapter 1\'s losing method cost 100,000,000 steps at n = 10,000 and 1,000,000,000,000 at n = 1,000,000. Price the family from these two bills, showing the census read that names it.',
            solution: [
              'Take the two bills and the two sizes: the input grew a hundredfold, from $10^4$ to $10^6$.',
              'So, form the bill ratio: $10^{12} / 10^8 = 10{,}000$ — the work grew ten-thousandfold on a hundredfold input.',
              'Now, read the census: a hundredfold input multiplying the work ten-thousandfold is exactly $100^2$ — the quadratic voice, $(100n)^2 = 10{,}000 \\cdot n^2$.',
              'Check against the census row: the quadratic family bills $10^8$ at $n = 10^4$ and $10^{12}$ at $n = 10^6$ — both bills sit on the row to the digit.',
              'Hence the family is quadratic — named from two bills and one ratio, the census read of the field test.',
            ],
            answer: 'The ratio 10¹² / 10⁸ = 10,000 = 100² on a 100× input — the quadratic family, confirmed on the census row at both sizes.',
          },
          {
            q: 'Show that the n lg n family never passes n² at any census size — and beyond the table, at any size at all — using one inequality the whole book banks.',
            solution: [
              'Take the two bills at any column: $n \\lg n$ against $n^2$ — and factor the comparison: $n \\lg n < n^2$ exactly when $\\lg n < n$.',
              'So, the census rows already vouch for the table\'s sizes: 3 < 10, 7 < 100, 10 < 1,000, through 20 < 1,000,000 — every column agrees.',
              'Now, beyond the table: $\\lg n < n$ holds for every positive $n$ — the halving count of any register is smaller than the register itself, the fact the halving ladder keeps proving.',
              'Check the moral for families: multiplying by $n$ preserves the order, so $n \\lg n$ stays under $n^2$ wherever $\\lg n$ stays under $n$ — which is everywhere.',
              'Now, price the method-choice consequence: the strip says the linearithmic family is not merely cheaper than the quadratic — it is cheaper by a factor that grows without bound, so no constant-factor tuning of a quadratic method ever catches an honest $n \\lg n$ one.',
              'Hence the strip\'s first verdict: $n \\lg n$ passes $n^2$ never — at no census size, and at no size at all.',
            ],
            answer: 'n lg n < n² exactly when lg n < n — true at every census column and at every size; the linearithmic family never passes the quadratic.',
          },
          {
            q: 'The one-second census quotes the n lg n cell as “about 4.5 million”. Why does this cell have no exact value, and how does the census bracket it honestly?',
            solution: [
              'Take the equation the cell must satisfy: the largest $n$ with $n \\lg n \\le 10^8$ — unlike $n^2 = 10^8$ or $n^3 = 10^8$, this one has no closed form to solve.',
              'So, the honest method is the squeeze: try $n = 4.4$ million — its bill is $4{,}400{,}000 \\times \\lg(4{,}400{,}000)$, and with $\\lg \\approx 22.07$ the product is about 97.1 million — still under the budget.',
              'Now, try $n = 4.6$ million: $\\lg \\approx 22.13$, and the product is about 101.8 million — over the budget; the solution sits between 4.4 and 4.6 million, and the census quotes "about four and a half million" as the honest bracket.',
              'Check the census\'s wording discipline: the linear cell is exact, the quadratic is one square root, the cubic is pinned to the digit at 464 — and the linearithmic cell is the one honest bracket, because the arithmetic cannot be closed.',
              'Hence the estimation craft\'s honesty rule: when you cannot solve exactly, squeeze between two adjacent values and *say so* — the bracket is the answer.',
            ],
            answer: 'n lg n = 10⁸ has no closed-form solution; the census squeezes it between 4.4 and 4.6 million and quotes the bracket honestly.',
          },
          {
            q: 'The technology ratio at the million register is n / lg n = 50,171.7. Price the same ratio at the thousand register, and explain what the two numbers together teach about method choice.',
            solution: [
              'Take the identity first: the quadratic bill over the linearithmic bill is $n^2 / (n \\lg n) = n / \\lg n$ — the input size discounted by its own halving count.',
              'So, at the thousand register: $1{,}000 / 9.966 \\approx 100$ — or by the raw bills, $1{,}000{,}000 / 9{,}966 \\approx 100$.',
              'Now, place the two ratios side by side: about one hundred at the thousand register, 50,171.7 at the million.',
              'Check the lesson: the better method\'s advantage *grows with the input* — fifty times more valuable at the million register than at the thousand — because $n$ outgrows $\\lg n$ without limit.',
              'Hence method choice is a growing bet, not a preference — the two-register gap panel below draws the pair of bars.',
            ],
            answer: 'About 100× at the thousand register against 50,171.7× at the million — the advantage grows with the input, without limit.',
            figures: [
              {
                caption: 'The gap grows: the methods\' ratio about 100 at the thousand register against 50,171.7 at the million — the ratio is n / lg n, so the better family\'s advantage grows without limit.',
                svg: alg23GapNarrowingSvg(),
              },
            ],
          },
          {
            q: 'A hidden method answers the doubling test with these five voices in order: +1, ×2, ×2.2, ×4, ×8. Name each family, and say which voice no multiplier panel can draw at all.',
            solution: [
              'Take the card one voice at a time, as the field test hears it when the input doubles.',
              'So, the quiet voice: the work gains exactly one — the logarithmic family, one extra look per doubling.',
              'Now, the middle voices: exactly two — linear; slightly over two, the pinned 2.2 — linearithmic; four — quadratic; eight — cubic.',
              'Check the voice the panel cannot draw: the exponential answers "squared" — its bill under doubling is the old bill times itself, a multiplier that itself grows without bound, which is why the doubling panel\'s last bar runs off the page.',
              'Check the one voice that hides its family: ×2.2 answers both "a little over linear" and "an implementation of linear with poor constants" — the census separates it by running the doubling at a larger register, where the true $n \\lg n$ multiplier slides toward 2 while a constant-heavy linear method stays pinned at exactly 2.',
              'Hence the identification card — +1, ×2, ×2.2, ×4, ×8, and "squared" — is the census\'s field voice, drawn below.',
            ],
            answer: '+1 logarithmic; ×2 linear; ×2.2 linearithmic; ×4 quadratic; ×8 cubic — and the exponential answers “squared”, which no multiplier bar can draw.',
            figures: [
              {
                caption: 'The field-test card: what you hear under input doubling, and the family each voice names — with the exponential\'s “squared” running off every panel.',
                svg: alg23FieldTestSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the census inequality lg n < n for every positive n by the doubling argument, and use it to conclude that the n lg n family never passes n².',
            solution: [
              'Take the base case: at $n = 1$, $\\lg 1 = 0 < 1$ — the claim holds at the smallest register.',
              'So, take the inductive step through doubling: if $\\lg n < n$ at some $n \\ge 1$, then $\\lg (2n) = \\lg n + 1 < n + 1 \\le 2n$ — the log gains one while the register doubles, so the gap only widens.',
              'Now, run the ladder: every positive register is reached from 1 by a chain of doublings and the inequality survives each rung — $\\lg n < n$ everywhere.',
              'Check the conclusion: $n \\lg n < n \\cdot n = n^2$ — multiplying the honest inequality by $n$ preserves it, so the linearithmic bill stays under the quadratic bill at every size.',
              'Check the base case against a banked witness: the sixteen-title shelf of chapter 1 needed at most five looks — $\\lg 16 = 4$, plus the one look that examines the survivor — and $4 < 16$ is the inequality doing its work at the smallest register the book ever priced.',
              'Hence the cross-over strip\'s first verdict is a theorem, not an observation: $n \\lg n$ passes $n^2$ never, at any register on earth.',
            ],
            answer: 'lg 1 = 0 < 1; doubling adds 1 to the log and doubles n, so lg n < n survives every rung; multiplying by n gives n lg n < n² everywhere.',
          },
          {
            q: 'A census machine runs at 5 × 10⁷ operations per second — half the chapter\'s laptop. Re-derive the one-second census quartet for this slower machine, showing one honest step per cell.',
            solution: [
              'Take the new budget: one second now buys $5 \\times 10^7 = 50{,}000{,}000$ operations — half the original.',
              'So, the linear cell halves with the rate: $50{,}000{,}000$ items.',
              'Now, the quadratic cell: $n^2 = 5 \\times 10^7$ gives $n = \\sqrt{5 \\times 10^7} \\approx 7{,}071$ — the square root halves the input only by the factor $\\sqrt{2} \\approx 1.41$, not by two.',
              'Check the cubic cell: the largest $n$ with $n^3 \\le 5 \\times 10^7$ is 368 — $368^3 = 49{,}836{,}032 \\le 5 \\times 10^7$ while $369^3$ crosses past it — the cube root shrinks the input only by about $\\sqrt[3]{2} \\approx 1.26$.',
              'Now, name the law the two cells obey: halving the budget scales the quadratic input by $1/\\sqrt{2} \\approx 0.707$ and the cubic input by $1/\\sqrt[3]{2} \\approx 0.794$ — the roots of the halving factor, which is why 7,071 is about 71% of 10,000 and 368 about 79% of 464.',
              'Hence the craft\'s punchline: halving the machine does not halve any polynomial job — the slower laptop loses about 29% of the quadratic input and 21% of the cubic, never half — the roots, not the rates, decide.',
            ],
            answer: 'Linear 50,000,000; quadratic ≈ 7,071 (√(5×10⁷)); cubic 368 (368³ = 49,836,032 ≤ 5×10⁷); the n lg n cell re-squeezes near 2.2 million — halving the machine never halves a polynomial job.',
          },
          {
            q: 'The exponential 2ⁿ meets the cubic n³ near n = 10, and the panel at n = 16 is decisive. Price both meetings from the engine\'s numbers, and explain why the strip draws n = 16 as the decisive panel.',
            solution: [
              'Take the meeting at $n = 10$: $2^{10} = 1{,}024$ against $10^3 = 1{,}000$ — the exponential is already past the cubic, by 24 steps, the crossing sitting right at the register\'s edge.',
              'So, the meeting is honest but narrow: 1,024 against 1,000 is a 2.4% lead — visible on the strip, but hardly decisive.',
              'Now, price the decisive panel at $n = 16$: $2^{16} = 65{,}536$ against $16^3 = 4{,}096$ — the exponential is sixteen times past the cubic, and the multiple itself doubles at every further doubling of $n$.',
              'Check why the strip draws this panel: near the crossing the two families are indistinguishable to the eye, but by $n = 16$ the ratio 65,536 / 4,096 = 16 is a verdict no chart can argue with — and it compounds.',
              'Hence the strip\'s lesson in two panels: the exponential family is *catchable* only at the smallest registers, and within one doubling it is gone for good — the census\'s whole warning about that row, priced.',
            ],
            answer: 'At n = 10: 1,024 vs 1,000 — past by 2.4%. At n = 16: 65,536 vs 4,096 — sixteen times past, compounding at every further doubling.',
            figures: [
              {
                caption: 'The cross-over strip: n lg n never passing n²; 2ⁿ meeting n³ at n = 10 (1,024 against 1,000); the decisive panel at n = 16 (65,536 against 4,096) — and pulling away forever.',
                svg: alg23CrossoverStripSvg(),
              },
            ],
          },
          {
            q: 'The two-laptops census priced the quadratic method at 1,000 s (the 10⁹-steps/s machine) against the n lg n method at 0.0199 s, both at the million register. Show the census identity that makes the *ratio* of the two methods machine-independent, and price it.',
            solution: [
              'Take the two bills as step counts first: $10^{12}$ against $19{,}931{,}569$ — the census rows, not the stopwatch.',
              'So, divide the bills before any machine enters: $10^{12} / 19{,}931{,}569 = 50{,}171.7$ — and the same division is exactly $n / \\lg n = 10^6 / 19.93$.',
              'Now, bring the machines in: each machine multiplies *both* run times by the same reciprocal rate, so the ratio of run times equals the ratio of bills — machine-independent by construction.',
              'Check against the priced seconds: $1{,}000 / 0.0199 \\approx 50{,}251$ — the census division again, to within rounding of the three-significant-figure seconds.',
              'Hence the census identity: the methods\' gap is $n / \\lg n$, a property of the *families*, not of any machine — the technology argument\'s final form, immune to hardware races.',
            ],
            answer: 'The ratio is n / lg n = 50,171.7 — both machines multiply the two run times by the same constant, so the gap is machine-independent: the families decide.',
          },
        ],
      },
    ],
  },
]
