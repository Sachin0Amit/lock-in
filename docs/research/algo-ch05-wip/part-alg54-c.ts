import type { Block } from '../../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part C: the honest model census (expected vs            */
/*  guaranteed, the adversarial price), the check-yourself quiz (key    */
/*  [1,3,4,2,0]), the twelve-exercise ladder (4 L1 + 4 L2 + 4 L3) with  */
/*  two solution figures (the m = 7 division walk strip and the h(3,0)  */
/*  universal evaluation strip), and the chapter close.                 */
/* ------------------------------------------------------------------ */

/* Solution figure — the division walk at m = 7 across the register:
   each key as q·7 + r, one slot per key, the perfect spread. */
function alg54DivisionWalkSvg(): string {
  let art = ''
  const rows: Array<[string, string, string]> = [
    ['7', '7 = 1·7 + 0', 'slot 0'],
    ['15', '15 = 2·7 + 1', 'slot 1'],
    ['23', '23 = 3·7 + 2', 'slot 2'],
    ['31', '31 = 4·7 + 3', 'slot 3'],
    ['39', '39 = 5·7 + 4', 'slot 4'],
    ['47', '47 = 6·7 + 5', 'slot 5'],
    ['55', '55 = 7·7 + 6', 'slot 6'],
  ]
  rows.forEach((r, i) => {
    const y = 56 + i * 38
    art += `<rect x="50" y="${y}" width="60" height="28" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="80" y="${y + 19}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${r[0]}</text>`
    art += `<text x="128" y="${y + 19}" font-size="12.5" font-weight="600" fill="#334155">${r[1]}</text>`
    art += `<line x1="300" y1="${y + 14}" x2="352" y2="${y + 14}" stroke="#059669" stroke-width="1.8"/>`
    art += `<polygon points="352,${y + 9} 362,${y + 14} 352,${y + 19}" fill="#059669"/>`
    art += `<rect x="372" y="${y}" width="92" height="28" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
    art += `<text x="418" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${r[2]}</text>`
  })
  art += `<rect x="560" y="56" width="280" height="164" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="700" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE CENSUS</text>`
  art += `<text x="700" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7 keys → 7 slots</text>`
  art += `<text x="700" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">0 collisions</text>`
  art += `<text x="700" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">remainders 0, 1, 2, 3, 4, 5, 6 —</text>`
  art += `<text x="700" y="188" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">the prime-table law, priced</text>`
  art += `<rect x="50" y="336" width="790" height="46" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="445" y="356" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the step obeys 8 ≡ 1 (mod 7) — each successive key advances exactly one slot</text>`
  art += `<text x="445" y="374" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">7, 15, 23, 31, 39, 47, 55 walk slots 0 through 6 in order: the same keys that piled at m = 8 fill cleanly here</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 400" role="img" aria-label="The division walk at the prime modulus m equals 7 across the register 7, 15, 23, 31, 39, 47, 55. Each row writes one key as quotient times 7 plus remainder: 7 equals 1 times 7 plus 0 into slot 0, 15 equals 2 times 7 plus 1 into slot 1, 23 equals 3 times 7 plus 2 into slot 2, 31 equals 4 times 7 plus 3 into slot 3, 39 equals 5 times 7 plus 4 into slot 4, 47 equals 6 times 7 plus 5 into slot 5, and 55 equals 7 times 7 plus 6 into slot 6. The census box records 7 keys into 7 slots with zero collisions, and the bottom strip explains that the step 8 is congruent to 1 modulo 7, so each successive key advances exactly one slot." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="880" height="400" fill="#ffffff"/>
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DIVISION WALK AT m = 7 — SEVEN KEYS, SEVEN SLOTS</text>
  ${art}
</svg>`
}

/* Solution figure — the h(3,0) evaluation strip on the witness keys
   [2, 5, 10, 14]: the mod-mod machine step by step, zero collisions. */
function alg54UniversalEvalSvg(): string {
  let art = ''
  const cols: Array<[string, string, string, string, string]> = [
    ['k = 2', '3k + b = 6', 'mod 17 → 6', 'mod 6 → 0', 'slot 0'],
    ['k = 5', '3k + b = 15', 'mod 17 → 15', 'mod 6 → 3', 'slot 3'],
    ['k = 10', '3k + b = 30', 'mod 17 → 13', 'mod 6 → 1', 'slot 1'],
    ['k = 14', '3k + b = 42', 'mod 17 → 8', 'mod 6 → 2', 'slot 2'],
  ]
  cols.forEach((c, i) => {
    const x = 60 + i * 200
    art += `<rect x="${x}" y="52" width="180" height="212" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
    art += `<rect x="${x + 30}" y="66" width="120" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 90}" y="86" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${c[0]}</text>`
    art += `<text x="${x + 90}" y="126" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[1]}</text>`
    art += `<text x="${x + 90}" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[2]}</text>`
    art += `<text x="${x + 90}" y="186" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[3]}</text>`
    art += `<rect x="${x + 40}" y="204" width="100" height="30" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
    art += `<text x="${x + 90}" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${c[4]}</text>`
  })
  art += `<rect x="60" y="286" width="760" height="44" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`
  art += `<text x="440" y="305" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">slots [0, 3, 1, 2] — all four distinct: ZERO collisions on the witness</text>`
  art += `<text x="440" y="322" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">one of the 112 collision-free members of the 272-function family (p = 17, m = 6)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 350" role="img" aria-label="The universal evaluation strip for the family member with a equals 3 and b equals 0, on the witness keys 2, 5, 10 and 14 with p equals 17 and m equals 6. Column one: k equals 2 gives 3k plus b equals 6, then 6 modulo 17 equals 6, then 6 modulo 6 equals 0, into slot 0. Column two: k equals 5 gives 15, then 15 modulo 17 equals 15, then 15 modulo 6 equals 3, into slot 3. Column three: k equals 10 gives 30, then 30 modulo 17 equals 13, then 13 modulo 6 equals 1, into slot 1. Column four: k equals 14 gives 42, then 42 modulo 17 equals 8, then 8 modulo 6 equals 2, into slot 2. The strip below totals slots 0, 3, 1, 2, all four distinct — zero collisions, one of the 112 collision-free members of the 272-function family." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="880" height="350" fill="#ffffff"/>
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">EVALUATING h(3, 0) ON THE WITNESS — a = 3, b = 0, p = 17, m = 6</text>
  ${art}
</svg>`
}

export const blocks54c: Block[] = [
  {
    kind: 'heading',
    text: 'The honest model census: expectation versus guarantee',
  },
  {
    kind: 'para',
    text: 'Everything the seat has priced now goes into one ledger, because the seat\'s final claim is a COMPARISON of models. On the expectation side sit the numbers this seat derived and the engine verified: chaining\'s 2.5 unsuccessful and 1.625 successful probes at n = 6, m = 4; the universal family\'s 12/17 = 0.705882 expected collision pairs, lawful for any register; the occupancy witness 2.408179012 at n = m = 6 and the frame it anchors. On the guarantee side sits one number family: the comparison floor $\\lceil \\lg(n+1) \\rceil$ — 10 at n = 1000 (lg(1001) = 9.967226), about 20 at 10⁶, about 30 at 10⁹ — the price seats 5.1 through 5.3 paid on every query, adversarial or friendly, no assumptions required. The table puts the two models at the same three sizes so the gap can be read without adjectives.',
  },
  {
    kind: 'table',
    caption: 'The ledger at three sizes: the sampled occupancy frame (an expectation) against the comparison floor (a guarantee).',
    head: ['n', 'E[max load] — sampled frame (expected)', 'comparison floor ⌈lg(n+1)⌉ (guaranteed)'],
    rows: [
      ['1000', '3.004472', '10 — lg(1001) = 9.967226'],
      ['10⁶', '4.610671', '20'],
      ['10⁹', '6.105410', '30'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the ledger as a price list, not a winner announcement. The expected column is cheaper at every size — about 3 probes against 10 comparisons at a thousand keys, about 6 against 30 at a billion — and the gap widens as n grows, because the frame\'s growth is glacial while the floor grows with lg n. But the two columns are not the same KIND of number. The frame is an average over a randomization: it is true of the model, and no particular table is promised anything. The floor is a certificate: some input forces it, and every input pays at most it. Hashing\'s O(1) is EXPECTED under the randomization; the comparison floor is GUARANTEED. That sentence, priced in six numbers, is the seat\'s whole contribution to the chapter.',
  },
  {
    kind: 'para',
    text: 'And the expectation has a price tag of its own, which is the honest way to say what hashing costs. The randomization must be LAWFUL — a hash family and a random draw, not a fixed function, because a fixed function can be defeated by a worst-case input constructed to its arithmetic (part A\'s register did it to m = 8 by accident; an adversary does it on purpose). Universal hashing is the randomized cure: drawing a and b at random from the p = 17, m = 6 family defeats ANY fixed register, with an expected collision bill of at most one pair per pair of keys — C(4, 2)/m = 1 on the four-key witness, realized as 12/17 = 0.705882 in the engine\'s census. The engineer\'s choice is therefore between two priced contracts: a guarantee that never varies, and an expectation that is cheaper on average but must be defended by keeping the randomization honest — fresh draws, a real family, and a load factor the table actually maintains.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the O(1) does not promise',
    text: 'An expected 2.5 probes is not a promise of 2.5 probes. A single unlucky draw of the family can hand the witness a two-pair member (32 of the 272 do); a single unlucky assignment can stack the max chain to 7; and a fixed function is defeatable outright by structure. If the application cannot tolerate a tail — hard latency deadlines, adversarial clients, audit trails — the balanced trees of seats 5.1 through 5.3 remain the right machinery, precisely because their lg(n+1)-shaped bills are certificates. Hashing buys the expected column because the application can afford to average. That is the whole trade, and now it is priced.',
  },
  {
    kind: 'para',
    text: 'The check yourself below probes the seat\'s pinned numbers; the exercises then walk every census on our own registers — the division walks at m = 8 and m = 7, the multiplicative evaluation, two members of the universal family evaluated digit by digit, the chaining expectations reconciled against the 4096-assignment census, the birthday pairs, and the three essays that assemble the universal bound, the adversarial argument, and the expected-versus-guaranteed ledger. Two of the exercises carry solution figures — the division walk strip and the universal evaluation strip — because these two walks are the ones the seat most wants you to be able to run by hand. Answer from the machines, not from memory: every number here is reachable by a walk you have already done once.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The division method h(k) = k mod 8 on the progression register [7, 15, 23, 31, 39, 47, 55] sends the seven keys where?',
        options: [
          'they spread evenly across slots 0 through 6',
          'every key lands in slot 7 — each key is 7 plus a multiple of 8, so all share the remainder 7',
          'they collapse into slot 0, since 8 divides every step of the progression',
          'four distinct slots with three pairs, exactly as the multiplicative method does',
          'each key lands in the slot numbered by its quotient',
        ],
        answer: 1,
        explain: 'Each register key has the form k = 7 + 8j, and 8j mod 8 = 0, so k mod 8 = 7 for all seven keys — the engine\'s seven-way collision, six slots left empty. Option 2 misreads the remainder (8 divides the STEP, not the key, and 7 survives the mod); option 4 keeps the quotient, which the method discards; the spread across 0 through 6 is the m = 7 cure, and the four-distinct-slot census belongs to the multiplicative method.',
      },
      {
        q: 'The multiplicative method with A = (√5 − 1)/2 = 0.6180339887498949 and m = 8 on the same register produces which census?',
        options: [
          'a perfect spread — one key per slot, like the prime modulus m = 7',
          'a seven-way collapse into one slot, inheriting the division method\'s failure',
          'six distinct slots with a single pair',
          'four distinct slots — [2, 2, 1, 1, 0, 0, 7], with pairs at slots 2, 1 and 0 and 55 alone at slot 7',
          'seven distinct slots — the golden-ratio constant never collides',
        ],
        answer: 3,
        explain: 'The engine\'s walk gives slots [2, 2, 1, 1, 0, 0, 7]: four distinct slots, three pairs, 55 alone at slot 7 — the honest census of part B. Option 0 awards the m = 7 cure to the wrong method; option 1 overstates the damage; option 4 is the folklore the census exists to correct — the golden constant spreads well on average and cures no fixed register.',
      },
      {
        q: 'Over ALL 272 functions of the universal family (p = 17, m = 6) on the witness keys [2, 5, 10, 14], what does the engine census record?',
        options: [
          'every function collides exactly one pair, making the expectation exactly 1',
          'no function collides — all 272 members are collision-free',
          'the expected pairs per function is 272/6 ≈ 45.33',
          'the family is universal only if every member is collision-free',
          'expected pairs per function = 12/17 = 0.705882, under the bound C(4,2)/m = 1; 112 of the 272 functions are collision-free and none collapses all four keys',
        ],
        answer: 4,
        explain: 'The census is exact, not sampled: 192 colliding pairs across 272 functions give 12/17 = 0.705882, the universal property verified with margin; the tiers are 112 collision-free, 128 one-pair, 32 two-pair, and zero collapses. Option 0 mistakes the BOUND 1 for the expectation; option 1 overcounts the collision-free tier; option 2 divides the family size by m for no probabilistic reason; option 3 invents a definition — universality caps the average, it does not demand perfection of every member.',
      },
      {
        q: 'Under simple uniform hashing with load factor α = n/m, the expected probe count for an UNSUCCESSFUL search under chaining is:',
        options: [
          'α alone — the null check costs nothing',
          '1 + α/2 — the same bill as a successful search',
          '1 + α — one probe per chain occupant plus the null check, with expected chain length α',
          'lg α — long chains are searched by halving',
          '2α − 1 — twice the load less the initial probe',
        ],
        answer: 2,
        explain: 'An unsuccessful walk pays one probe per stored key in its chain plus the final null check, and the expected chain length is α — so 1 + α, exactly 2.5 at n = 6, m = 4 across all 4⁶ = 4096 assignments. Option 1 quotes the SUCCESSFUL formula 1 + (n − 1)/(2m) ≈ 1 + α/2, which is cheaper because a found key stops mid-chain; unsuccessful searches cannot stop early, and chains are walked link by link, not halved.',
      },
      {
        q: 'At n = 10⁹ keys in m = 10⁹ slots, the occupancy frame prices the expected max load at 6.105410 while the comparison floor stands near 30 comparisons. What is the honest reading?',
        options: [
          'hashing expects about 6 probes in its worst slot against a guaranteed floor of about 30 — a real advantage, priced as an expectation over the model rather than a guarantee',
          'hashing beats comparisons in the worst case for every table',
          'the max load is exactly 6 in every balanced table',
          'the comparison floor falls to about 6 once the table is large enough',
          'the two numbers measure the same statistic, so the advantage is rounding error',
        ],
        answer: 0,
        explain: 'The frame E[max load] = Θ(lg n / lg lg n) is an expectation under simple uniform hashing — the sampled 6.105410 at 10⁹ averages over assignments — while the floor lg(n+1) ≈ 30 is a certificate no comparison machine can duck. Option 1 promotes the expectation to a worst-case win, which the tail forbids; option 3 demotes the floor, which no input can lower; option 2 confuses an expected maximum with a per-table constant; option 4 ignores that the two lines belong to different models entirely.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises: walk the censuses, price the expectations',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the division-method slots at m = 8 for the first three register keys: compute k mod 8 for k = 7, 15 and 23, and state the census the three remainders reveal.',
            solution: [
              'Take the three keys one at a time: 7 mod 8 = 7, because 7 = 0 × 8 + 7; 15 mod 8 = 7, because 15 = 1 × 8 + 7; 23 mod 8 = 7, because 23 = 2 × 8 + 7.',
              'Now, name the pattern: each key is 7 plus a multiple of the modulus, and 8j mod 8 = 0 for every j, so the remainder is pinned at 7 no matter how the quotient climbs.',
              'Hence the census: three divisions, three remainders of 7 — slot 7 holds all three, and the remaining register keys 31, 39, 47 and 55 continue the same pattern to the engine\'s full seven-way collision.',
            ],
            answer: '7, 7 and 7 — all three land in slot 7; the progression shares its remainder with the modulus.',
          },
          {
            q: 'Compute the load factor and the expected unsuccessful probe count for chaining at n = 7 keys in m = 7 slots, and again at n = 6 in m = 4.',
            solution: [
              'Take the definition α = n/m and read the first table: at n = 7, m = 7 the load is α = 7/7 = 1, the perfectly balanced table.',
              'Now, price the failed walk at 1 + α = 1 + 1 = 2 probes — one probe per expected chain occupant plus the final null check.',
              'Now, the second table: at n = 6, m = 4 the load is α = 6/4 = 1.5, so the expectation reads 1 + 1.5 = 2.5 — the engine\'s exact census over all 4⁶ = 4096 assignments, to the digit.',
              'Hence the pair of loads teaches one lesson from both sides: even the balanced α = 1 table averages 2 probes per failed lookup, and the crowded α = 1.5 table pays 2.5.',
            ],
            answer: 'α = 1 and 2 expected probes; α = 1.5 and 2.5 expected probes — the census value 2.5 confirmed exactly.',
          },
          {
            q: 'Verify the multiplicative slot for the register\'s last key by hand: with A = 0.6180339887498949 and m = 8, compute h(55) step by step.',
            solution: [
              'Take the product first: A × 55 = 0.6180339887498949 × 55 = 33.991869381244220, whose integer part 33 is discarded without ceremony.',
              'Now, keep the fractional part: frac(A·55) = 0.991869381244220 — a value that hugs 1 without ever reaching it, the golden-ratio constant\'s signature on this key.',
              'So, scale by the table size: 8 × 0.991869381244220 = 7.934955049953760, and floor it: h(55) = 7.',
              'Hence the engine\'s census closes its last entry: 55 alone occupies slot 7 while its six progression mates fill slots 2, 2, 1, 1, 0 and 0 — the honest four-distinct-slot bill [2, 2, 1, 1, 0, 0, 7].',
            ],
            answer: 'h(55) = ⌊8 × 0.991869381244220⌋ = ⌊7.934955049953760⌋ = 7.',
          },
          {
            q: 'State the size of the universal family built on p = 17 and m = 6, and read what universality promises about any ONE fixed pair of distinct keys.',
            solution: [
              'Take the family\'s construction: a member is indexed by a from 1 through p − 1 and b from 0 through p − 1, so the count is (p − 1) × p = 16 × 17 = 272 functions.',
              'Now, read the universal promise: for every fixed pair of distinct keys x and y, at most |H|/m members collide them — a collision probability of at most 1/6 under a uniform draw, whatever the keys happen to be.',
              'Hence the census measure: on the witness [2, 5, 10, 14] each of the six pairs collides in exactly 32 of the 272 functions — a probability of 32/272 = 2/17 ≈ 0.117647, under the promised 1/6 ≈ 0.166667 with room to spare.',
            ],
            answer: '272 functions; any fixed pair collides with probability at most 1/6 — the census reads 2/17 ≈ 0.117647 per pair.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the division method at the prime modulus m = 7 across the whole register [7, 15, 23, 31, 39, 47, 55], writing each key as q·7 + r, and confirm the cure. The solution figure is the division walk strip.',
            solution: [
              'Take the keys in order and divide by 7: 7 = 1·7 + 0, 15 = 2·7 + 1, 23 = 3·7 + 2 — the quotients climb and the remainders advance by exactly one each time.',
              'Now, continue the walk: 31 = 4·7 + 3, 39 = 5·7 + 4, 47 = 6·7 + 5, and 55 = 7·7 + 6 — seven keys, seven distinct remainders 0 through 6.',
              'So, the census is a perfect spread: every slot receives exactly one key and zero collisions occur, because the register\'s step obeys 8 ≡ 1 (mod 7) and each successive key advances exactly one slot around the table.',
              'Hence the prime-table law, priced on our own register: the same keys that piled seven-deep at m = 8 fill the table cleanly at the prime m = 7 — the cure was never the constant, it was the modulus.',
            ],
            answer: 'slots 0, 1, 2, 3, 4, 5, 6 — one key each, zero collisions at m = 7.',
            figures: [
              {
                caption: 'The division walk strip at m = 7: each register key as q·7 + r, the remainders 0 through 6, and the census 7 keys into 7 slots with zero collisions.',
                svg: alg54DivisionWalkSvg(),
              },
            ],
          },
          {
            q: 'Evaluate the family member h with a = 3, b = 0 on the witness keys [2, 5, 10, 14] — h(k) = ((3k + 0) mod 17) mod 6 — and classify the member within the 272-function census. The solution figure is the evaluation strip.',
            solution: [
              'Take the four keys through the mod-mod machine: k = 2 gives 3·2 = 6, then 6 mod 17 = 6, then 6 mod 6 = 0 — slot 0.',
              'Now, k = 5: 3·5 = 15, then 15 mod 17 = 15, then 15 mod 6 = 3 — slot 3; k = 10: 3·10 = 30, then 30 mod 17 = 13, then 13 mod 6 = 1 — slot 1.',
              'Now, k = 14: 3·14 = 42, then 42 mod 17 = 42 − 34 = 8, then 8 mod 6 = 2 — slot 2, completing the slot list [0, 3, 1, 2].',
              'So, all four slots are distinct — this member produces ZERO collisions on the witness, placing it among the 112 collision-free functions of the census, in contrast to the one-pair member with a = 3, b = 4 walked in part B.',
              'Hence the classification lesson: both members are lawful — the family bounds the AVERAGE at 12/17 = 0.705882 pairs per function, while individual members range over the 112 collision-free, the 128 one-pair and the 32 two-pair, and none collapses the witness.',
            ],
            answer: 'slots [0, 3, 1, 2] — zero collisions; one of the 112 collision-free members of the 272.',
            figures: [
              {
                caption: 'The evaluation strip for h(3, 0): the mod-mod machine on [2, 5, 10, 14], slots [0, 3, 1, 2], all distinct — a collision-free member.',
                svg: alg54UniversalEvalSvg(),
              },
            ],
          },
          {
            q: 'From the two chaining formulas, compute E[unsuccessful] and E[successful] at n = 6, m = 4, and reconcile both with the exact census over the 4⁶ = 4096 assignments.',
            solution: [
              'Take the unsuccessful formula first: 1 + α with α = 6/4 = 1.5 gives 2.5 probes, and the slot-average identity (n + m)/m = 10/4 confirms the same number from the loads themselves.',
              'Now, the successful formula: 1 + (n − 1)/(2m) = 1 + 5/8 = 1.625, each of the five other keys contributing 1/(2m) to the searched key\'s expected tail.',
              'So, reconcile with the engine: the census over all 4096 assignments averages every failed walk and every found key\'s walk and returns 2.5 and 1.625 — the two formulas to the digit.',
              'Hence the reading: the unsuccessful number is an identity in the loads and holds for every table; the successful number rests on the half-factor that models arrival order — and both are model averages, not promises about any single configuration.',
            ],
            answer: '2.5 unsuccessful and 1.625 successful — both matched exactly by the 4096-assignment census.',
          },
          {
            q: 'Compute the expected number of colliding pairs when 23 keys are hashed against 365 slots, and state precisely what quantity the engine pins.',
            solution: [
              'Take the pairs currency: 23 keys form C(23, 2) = 23 × 22/2 = 253 pairs, and under uniform hashing each fixed pair collides with probability 1/365.',
              'Now, multiply: the expected colliding pairs are 253 × (1/365) = 23 × 22/(2 × 365) = 0.693151 — the engine\'s pinned value, computed by linearity of expectation alone.',
              'So, read the magnitude honestly: at a load α = 23/365 ≈ 0.063 the table is nearly empty by the load-factor arithmetic, yet the expected pair count already clears one half — pairs multiply quadratically in n while slots grow linearly, so collisions arrive early.',
              'Hence the discipline: what the engine pins is the EXPECTED-PAIRS quantity 0.693151; the classic probability that some pair shares a birthday is a different statistic outside this seat\'s engine, and the census quotes only what the engine verifies.',
            ],
            answer: '0.693151 expected colliding pairs — the expected-pairs quantity is the pinned, quotable census.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the universal bound E[collision pairs for a fixed key set X] ≤ C(|X|, 2)/m, and verify it on the 272-function census of the p = 17, m = 6 family.',
            solution: [
              'Take the definition of universality as the single hypothesis: for every fixed pair of distinct keys x and y, at most |H|/m members of the family send them to the same slot, so a uniformly drawn h collides that pair with probability at most 1/m.',
              'Now, sum over the pairs: the number of colliding pairs is a sum of indicator variables, one per unordered pair in X, and linearity of expectation — which requires no independence whatever — prices the total at most C(|X|, 2) × (1/m).',
              'Now, verify on the census: X = [2, 5, 10, 14] has C(4, 2) = 6 pairs, so the bound reads E[pairs] ≤ 6/6 = 1, and the engine\'s exact enumeration returns 192/272 = 12/17 = 0.705882 — under the bound, the margin coming from the per-pair probability 2/17 sitting below its 1/6 allowance.',
              'Hence the essay\'s point: the argument consumes only the pairwise definition — no independence between keys, no assumption about the key distribution, no structure in X — which is precisely why an adversarial register inherits the same bound while a fixed function inherits none.',
            ],
            answer: 'E[pairs] ≤ C(|X|, 2)/m by definition plus linearity; the census verifies 12/17 = 0.705882 ≤ 1 on all 272 functions.',
          },
          {
            q: 'Argue why any ONE fixed hash function must eventually be defeated, and how drawing (a, b) at random from the universal family cures the defeat for ANY fixed register.',
            solution: [
              'Take the fixed function as a public partition: once h is committed, the universe U is carved into m fixed classes, and a worst-case register can be CONSTRUCTED that piles any chosen slot — our progression register achieved a seven-way pile-up at m = 8 without even trying, because its step shared the modulus.',
              'Now, the adversary\'s power is the point: knowing h, the adversary performs the same arithmetic we did and supplies exactly the keys that share a slot; no cleverness in the constant or the modulus removes this, it only relocates the weakness.',
              'Now, the cure\'s mechanism: drawing a from 1 through 16 and b from 0 through 16 uniformly at random makes the FUNCTION the random variable, and the universal property caps the collision probability of any fixed pair at 1/6 — the adversary may know the family perfectly and still cannot know the draw.',
              'So, the defeat is priced, not eliminated: against any fixed register the expected collision bill is at most one pair per pair of keys — C(4, 2)/m = 1 on the four-key witness, realized as 12/17 = 0.705882 in the engine\'s census — and a fresh draw re-randomizes the table whenever the input distribution shifts.',
              'Hence the honest summary: fixed functions are defeated by structure, universal families tax the structure at a bounded expected rate, and the tax — expected pairs under 1 per pair of keys — is the price of lawful randomness.',
            ],
            answer: 'A fixed h can be adversarially piled; a random (a, b) draw caps ANY fixed register at expected pairs ≤ C(|X|, 2)/m — 12/17 = 0.705882 on the witness.',
          },
          {
            q: 'Assemble the honest model census at n = 1000, n = 10⁶ and n = 10⁹: the sampled occupancy frame against the comparison floor, and state exactly what each number warrants.',
            solution: [
              'Take the frame\'s sampled values first: E[max load] = lg n / lg lg n reads 3.004472 at n = 1000, 4.610671 at n = 10⁶, and 6.105410 at n = 10⁹ — the expected worst-slot burden under simple uniform hashing, anchored by the exact witness 2.408179012 at n = m = 6.',
              'Now, the floor\'s values at the same sizes: the comparison machines of seats 5.1 through 5.3 pay ⌈lg(n+1)⌉ — 10 at n = 1000 with lg(1001) = 9.967226, about 20 at 10⁶, about 30 at 10⁹ — and that floor is GUARANTEED, which is its whole virtue and its whole price.',
              'So, price the gap: each thousandfold growth in n adds about 1.5 probes to the frame while adding 10 comparisons to the floor — the randomized advantage widens without bound, from roughly 7 comparisons at a thousand keys to roughly 24 at a billion.',
              'Hence the warrants: the frame warrants an EXPECTATION — a correct average over the model that no single table is promised; the floor warrants a GUARANTEE — paid on every query, adversarial or friendly. The honest engineer chooses the model of risk the application can afford, and the ledger makes the choice a priced one.',
            ],
            answer: 'frame 3.004472 / 4.610671 / 6.105410 expected against floors 10 / 20 / 30 guaranteed — expectation versus guarantee, priced at three sizes.',
          },
          {
            q: 'From the exact witness E[max load] = 2.408179012 at n = m = 6, explain the occupancy frame Θ(lg n / lg lg n): why the max load outruns the mean, why its growth is glacial, and what the frame is not.',
            solution: [
              'Take the witness as the anchor: six balls in six bins, over all 6⁶ = 46,656 assignments, average a maximum load of 2.408179012 — more than twice the mean load of 1 — because the maximum is a tail statistic: some slot must be last, and the last slot is usually crowded.',
              'Now, the tail mechanism: a bin collects t specified balls with probability (1/m) per ball, C(n, t) candidate sets bid for the event, and the union bound thins the tail rapidly in t — the classical balls-and-bins analysis locates the fullest bin near the saddle t ≈ lg n / lg lg n.',
              'So, sample the frame across the pinned sizes: 3.004472 at n = 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ — each thousandfold increase buys about 1.5 probes, because lg lg n crawls, and the frame would still be single-digit at a billion keys.',
              'Now, say what it is not: not a guarantee for any fixed table (a fixed function can be piled, as m = 8 showed), not a claim about the mean load (α = 1 everywhere in the witness), and not independence-free magic — it is the expectation under simple uniform hashing, lawful because universal families make the assumption stand.',
              'Hence the frame\'s honest role: it converts the fragile third census number — 2.818359375 at n = 6, m = 4 — from a curiosity into a law with an exact anchor and a sampled trajectory.',
            ],
            answer: 'E[max load] = Θ(lg n / lg lg n): exact 2.408179012 at n = m = 6, sampled 3.004472 / 4.610671 / 6.105410 — an expectation, not a guarantee.',
          },
        ],
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Chapter 5 closes: the floor, the balance, the augmentation, the hash',
    text: 'The four seats told one story, and now it is whole. Seat 5.1 named the machinery: the symbol table, the binary search tree, and the decision-tree floor ⌈lg(n+1)⌉ that every comparison search pays. Seat 5.2 made the guarantee survive reality: red-black recolorings and rotations holding the height to 2lg(n+1) under any insertion order. Seat 5.3 taught the structures to carry extra facts — subtree sizes for order statistics, max-ends for intervals — without surrendering the balance. And seat 5.4 attacked the comparison itself: computed addresses, the division method\'s failure and its prime cure, the multiplicative census [2, 2, 1, 1, 0, 0, 7], the universal family\'s lawful 272-function bill of 12/17 pairs, chaining\'s exact 2.5 and 1.625, and the occupancy frame that prices the worst slot at 2.408179012 and glides from there. The honest model census is the chapter\'s last lesson: hashing\'s O(1) is an expectation defended by randomization; the comparison floor is a guarantee paid unconditionally. The four seats are the search machinery, and chapter 6 — graphs — rides these structures as scaffolding: adjacency sets live in chained tables, shortest-path frontiers live in keyed structures, and every graph algorithm is this machinery moving in formation.',
  },
]
