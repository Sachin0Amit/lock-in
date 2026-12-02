import type { Block } from '../../../src/data/library/types'

// part-dld15-c.ts — CS RUN 17 swarm, seat 1.5, chunk-c: sections 6-8 (The
// Syndrome / Sphere-Packing / Reliability Math and the Doorstep) plus the
// quiz and exercises of lesson 1.5 'Error Detection and Correction: Parity,
// Hamming'. Solution-figure builders cf15SyndromeSvg, cf15CodewordGridSvg
// and cf15SpherePackSvg are defined in part-dld15-a.ts and referenced by name.

export const blocks15c: Block[] = [
  { kind: 'heading', text: 'The Syndrome: Locating the Error' },
  { kind: 'para', text: 'Section 5 built the code; this section makes it *usable*. A receiver never compares the arrived word against all sixteen codewords - it recomputes the three parity circles (circle 1: positions 1, 3, 5, 7; circle 2: positions 2, 3, 6, 7; circle 4: positions 4, 5, 6, 7) and stacks the results into one 3-bit number, the **syndrome**. If every circle sums even, the syndrome is 0; each broken circle sets one bit. The payoff for seating parity at positions 1, 2, 4 - the powers of two - is that this number is the *address of the wrong bit*.' },
  { kind: 'para', text: 'The law behind the walk: **an error at position $i$ gives syndrome exactly $i$**. Each position\'s circle memberships spell out its own binary name - position 6 is $110_2$, inside circles 2 and 4 and outside circle 1 - so a flip there breaks exactly those two checks. The pinned witnesses confirm the law end to end.' },
  { kind: 'list', items: [
    'flip at position 1 - syndrome $001_2 = 1$ (circle 1 alone breaks)',
    'flip at position 3 - syndrome $011_2 = 3$ (circles 1 and 2 break)',
    'flip at position 6 - syndrome $110_2 = 6$ (circles 2 and 4 break)',
  ] },
  { kind: 'equation', latex: 's_1 = b_1 \\oplus b_3 \\oplus b_5 \\oplus b_7, \\qquad s_2 = b_2 \\oplus b_3 \\oplus b_6 \\oplus b_7, \\qquad s_4 = b_4 \\oplus b_5 \\oplus b_6 \\oplus b_7', note: 'the syndrome read-off is $4 s_4 + 2 s_2 + s_1$ - an address, not an alarm' },
  { kind: 'example', title: 'Illustration 2. Walk a corrupted word back to its data.', steps: [
    'Take the received word $1101011$ - a single flip in flight of the pinned codeword $1101001$ (data $0001$, $=105$).',
    'So, recompute the circles: $s_1 = 1 \\oplus 0 \\oplus 0 \\oplus 1 = 0$; $s_2 = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$; $s_4 = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$ (covers 1,3,5,7; 2,3,6,7; 4,5,6,7).',
    'Now, the syndrome is $4 s_4 + 2 s_2 + s_1 = 110_2 = 6$ - it names position 6, exactly the pinned law.',
    'Check the address: flipping position 6 returns $1101001$ - the pinned codeword, all circles even again.',
    'Hence the corrected word is $1101001$ and the delivered data, read at positions 3, 5, 6, 7, is $0001$ - three XORs and one flip.',
  ], answer: 'syndrome $110_2 = 6$; corrected $1101001$; data $0001$' },
  { kind: 'para', text: 'One caveat keeps the walk honest. Syndrome 0 certifies the word only against *single* flips: two flips give the syndrome $i \\oplus j$ - a third position\'s address - and the walk will confidently "repair" the wrong bit, while three flips can even read clean. The escape is a fourth check bit - SEC-DED at $d = 4$ - which is where the doorstep lands.' },

  { kind: 'heading', text: 'Sphere-Packing: the Price List' },
  { kind: 'para', text: 'Correction is not free: every parity bit is a bit that does not carry data. A received word has $n + 1$ states that matter - clean, or wrong at any one of $n$ positions - and the decoder must tell them all apart. With $p$ parity bits there are $2^p$ syndromes, so single-error correction demands $2^p \\ge n + 1$ - the same claim as packing the codewords\' radius-1 spheres ($1 + n$ words each) disjointly into the $2^n$-word space.' },
  { kind: 'equation', latex: '2^p \\ge n + 1 \\quad\\Longleftrightarrow\\quad k \\le n - \\log_2(n+1)', note: '$p$ parity bits, $k$ data bits, $n = k + p$: the price list\'s law' },
  { kind: 'table', caption: 'The sphere-packing price list (pinned): parity p is the smallest count with 2^p at least n + 1; k = n - p rides as data.', head: ['word width n', 'parity bits p', 'data bits k', 'reading'], rows: [
    ['4', '3', '1', 'Hamming(4,1) padded'],
    ['7', '3', '4', 'Hamming(7,4) legal'],
    ['8', '4', '4', 'Hamming(8,4) padded'],
    ['12', '4', '8', 'Hamming(12,8) padded'],
    ['15', '4', '11', 'Hamming(15,11) legal'],
  ] },
  { kind: 'para', text: 'Read the table as two kinds of rows. When $n + 1$ is exactly a power of two - $8 = 2^3$ at $n = 7$, $16 = 2^4$ at $n = 15$ - every syndrome is spent and the code is *perfect*: the legal Hamming rows. Otherwise $p$ rounds *up*: $n = 4$ ($5$ between $2^2$ and $2^3$), $n = 8$ ($9$ just misses $8$) and $n = 12$ ($13$ needs 4 bits) ride padded - carrying syndromes no single error ever produces.' },
  { kind: 'para', text: 'The $n = 7$ row answers the design question directly: why is 3 the minimum for 4 data bits? Try $p = 2$: then $n = 6$ and $2^2 = 4 \\ge 7$ is false - four syndromes for seven outcomes. Try $p = 3$: then $n = 7$ and $2^3 = 8 \\ge 8$ - met exactly, nothing left over. Section 5\'s code therefore sits precisely on the bound: sixteen spheres of $1 + 7 = 8$ words tile all $16 \\times 8 = 128$ words of the space.' },

  { kind: 'heading', text: 'Reliability Math and the Doorstep' },
  { kind: 'para', text: 'Structure protects a physical channel, so the final price is paid in probability. The **bit error rate** (BER) $p$ is the chance any one bit flips in flight - seat 1.1 priced that risk per bit; a *word* fails if any of its bits does. At $p = 10^{-3}$, the raw 7-bit word error is $0.006979$ - about one word in 143.' },
  { kind: 'derivation', title: 'From per-bit risk to word risk', statement: 'Let $p = 10^{-3}$ per bit, flips independent, and ask what the code changes at the word level.', steps: [
    { label: 'The safe class', formula: '(1-p)^7 + 7p(1-p)^6', explanation: 'no bit wrong, or exactly one - the two classes Hamming(7,4) repairs' },
    { label: 'Evaluate it', formula: 'P(\\le 1\\ \\text{wrong}) = 0.999979', explanation: 'the safe class covers all but a whisker of the words' },
    { label: 'The residual', formula: 'P(2+\\ \\text{wrong}) = 2.093 \\times 10^{-5}', explanation: 'the complement - the class the code cannot rescue' },
    { label: 'The raw baseline', formula: 'P(\\text{word wrong}) = 0.006979', explanation: 'without the code, any single flip fails the word' },
  ], result: 'The code buys roughly $333\\times$: raw $0.006979$ falls to corrected residual $2.093 \\times 10^{-5}$.' },
  { kind: 'formula', name: 'Word reliability under single-error correction', latex: 'P(\\le 1\\ \\text{wrong}) = (1-p)^n + n\\,p\\,(1-p)^{n-1}', note: 'at $p = 10^{-3}$, $n = 7$: safe $0.999979$, residual $2.093 \\times 10^{-5}$, raw $0.006979$ - roughly $333\\times$ bought' },
  { kind: 'para', text: 'The doorstep belongs to two shelves. **Computer Organization and Architecture** grows this onto memory: real ECC DIMMs guard 64-bit words with SEC-DED check bits - the distance-4 capability of section 4 - so a stray flip is repaired invisibly and a double is flagged. **Computer Networks** swaps the goal: a CRC detects with overwhelming probability at a fraction of the overhead, because a link can afford to retransmit rather than repair. Both inherit the honesty above - a priced residual, never a promise of zero.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\'s error-correction questions come in three shapes: decode by the syndrome, size parity with $2^p \\ge n + 1$, or price a code with the BER arithmetic - all answerable from this lesson\'s pinned tables in under a minute.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A single flip hits a Hamming(7,4) word at position 6. What does the receiver read, and do?', options: ['syndrome $001_2 = 1$: flip position 1', 'syndrome $011_2 = 3$: flip position 3', 'syndrome $100_2 = 4$: flip position 4', 'syndrome $101_2 = 5$: flip position 5', 'syndrome $110_2 = 6$: flip position 6'], answer: 4, explain: 'Position 6 is $110_2$ - inside circles 2 and 4, outside circle 1 - so exactly those checks break and the read-off is $110_2 = 6$: the pinned witness. (a)-(d) are the position-1, 3, 4 and 5 patterns; each names a different address, and only the pattern that actually broke points at the right bit.' },
    { q: 'All three parity circles of a received 7-bit word check even. What follows, under the single-flip model?', options: ['the syndrome is 0 and the word is a legal codeword - accept it', 'at least two flips must have occurred', 'all 128 seven-bit words pass, so the check says nothing', 'the receiver must still flip one bit to be safe', 'the data bits broke but the parity bits survived'], answer: 0, explain: 'Zero flips leaves every circle even - and with only 16 of 128 words legal, passing all three circles is a real certificate. (b) is backwards: two distinct flips break at least one circle ($i \\oplus j \\ne 0$); (c) is the census confusion - 112 words fail; (d) would corrupt a good word; (e) confuses roles - the circles read all seven positions alike.' },
    { q: 'Why does an 8-bit word need 4 parity bits when a 7-bit word needs only 3?', options: ['because powers of two demand even parity counts', 'because 8 data bits would need 8 checks', 'because 9 outcomes - clean plus 8 error positions - exceed the 8 syndromes 3 bits provide', 'because Hamming codes only exist for widths 7 and 15', 'because one bit must be an overall parity'], answer: 2, explain: 'The bound is $2^p \\ge n + 1$: at $n = 8$ there are 9 outcomes and $2^3 = 8$ syndromes fall one short, so $p = 4$. (a) is numerology - the count decides, not the width\'s squareness; (b) miscounts - checks are indexed by syndrome bits, not per data bit; (d) is falsified by the padded rows themselves; (e) misreads the design - the fourth bit is a real circle covering position 8.' },
    { q: 'In the price list, the $n = 15$ row is legal and the $n = 12$ row padded. What distinguishes them?', options: ['padded rows cannot correct single errors', 'at $n = 15$, $n + 1 = 16 = 2^4$ exactly - all 16 syndromes spent; at $n = 12$, 3 of 16 idle', 'legality is granted by the designer, not arithmetic', '15 being odd spares a parity bit', 'the padded row spends idle syndromes on double-error detection'], answer: 1, explain: 'Perfect fit is the distinction: $16 = 2^4$ covers 15 error positions plus clean with none idle, while $n = 12$ needs only 13 of its 16. (a) is false - padded codes still correct every single error; (c) is false - legality is pure arithmetic; (d) is false - both widths need $p = 4$; (e) is false - idle syndromes are simply never produced by a single flip; double detection is the separate $d = 4$ upgrade.' },
    { q: 'At BER $p = 10^{-3}$, what does Hamming(7,4) change for a 7-bit word?', options: ['it drives the word error probability to zero', 'it improves the word error from 0.999979 to 2.093e-05', 'it leaves 0.006979 untouched but flags every bad word', 'it cuts raw 0.006979 to a residual 2.093e-05 - roughly 333x fewer wrong words', 'it improves each bit from $10^{-3}$ to $10^{-9}$'], answer: 3, explain: 'Raw $0.006979$ becomes residual $2.093 \\times 10^{-5}$ because the $\\le 1$-wrong class ($0.999979$) is repaired - a ratio of roughly 333. (a) overclaims - doubles still slip, and three flips can read clean; (b) quotes the good probability as an error rate; (c) describes detection, the CRC\'s job; (e) invents a per-bit improvement - the wire\'s $p$ never changes.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A Hamming(7,4) word arrives as $1000000$. Run the syndrome walk: locate the flip, restore the codeword, name the data.', solution: [
        'Take the layout: parity at 1, 2, 4; data at 3, 5, 6, 7; received $1000000$.',
        'So, the circles: $s_1 = 1 \\oplus 0 \\oplus 0 \\oplus 0 = 1$; $s_2 = 0$; $s_4 = 0$ (covers 1,3,5,7 / 2,3,6,7 / 4,5,6,7).',
        'Now, the syndrome is $001_2 = 1$ - the pinned position-1 witness.',
        'Check: flipping position 1 returns $0000000$, the pinned codeword for data $0000$.',
        'Hence corrected $0000000$, data $0000$ - one broken circle was the whole diagnosis.',
      ], answer: 'syndrome $1$; corrected $0000000$; data $0000$', figures: [{ caption: 'Syndrome walk on 1000000: only circle 1 breaks; the read-off 001 = 1 flips position 1 back to 0000000.', svg: cf15SyndromeSvg() }] },
    ] },
    { level: 'L2', questions: [
      { q: 'From the four pinned codewords $0000000$, $1101001$, $0110011$, $1111111$, confirm the minimum distance is 3 and state the capability it certifies.', solution: [
        'Take the weights: 0; 4 (ones at 1, 2, 4, 7); 4 (at 2, 3, 6, 7); 7.',
        'Now, the pairs: $d(0000000, 1101001) = 4$; $d(0000000, 0110011) = 4$; $d(0000000, 1111111) = 7$; $d(1101001, 0110011) = 4$; $d(1101001, 1111111) = 3$; $d(0110011, 1111111) = 3$.',
        'So, the census minimum is 3, as pinned - the close pairs differ at data 3, 5, 6 (circles cancel pairwise), or at parity 1, 4 plus data 5.',
        'Check the law: $d = 3 \\ge 2(1) + 1$ corrects 1; $d = 3 \\ge 2 + 1$ detects 2.',
        'Hence Hamming(7,4) is single-error-correcting, double-error-detecting - the $d = 3$ rung.',
      ], answer: 'minimum distance 3: corrects 1, detects 2', figures: [{ caption: 'The four pinned codewords: weights 0, 4, 4, 7; the closest pairs sit at distance 3 - the census minimum.', svg: cf15CodewordGridSvg() }] },
      { q: 'Show the counting that forbids guarding 4 data bits with 2 parity bits, and give the minimum that works.', solution: [
        'Take the outcome count: $p = 2$ makes $n = 6$, so $6 + 1 = 7$ outcomes must be distinguishable.',
        'Now, spend the syndromes: $2^2 = 4$ - three outcomes go unnamed, so some single flip is unidentifiable.',
        'So, raise to $p = 3$: $n = 7$ and $2^3 = 8 \\ge 8$ - every outcome named, none idle.',
        'Check the price list: the $n = 7$ row reads exactly 3 parity, 4 data.',
        'Hence 3 is the minimum, and section 5\'s code sits exactly on the bound.',
      ], answer: '$p = 3$ minimum; $2^2 = 4 < 7$ forbids 2' },
    ] },
    { level: 'L3', questions: [
      { q: 'For each price-list row ($n = 4, 7, 8, 12, 15$), compute the wasted syndromes $2^p - (n+1)$, and identify the perfect rows.', solution: [
        'Take each row\'s pool minus demand: $n = 4$: $8 - 5 = 3$; $n = 7$: $8 - 8 = 0$; $n = 8$: $16 - 9 = 7$; $n = 12$: $16 - 13 = 3$; $n = 15$: $16 - 16 = 0$.',
        'So, zero waste happens exactly when $n + 1 = 2^p$: $n = 7$ and $n = 15$.',
        'Now, padding\'s cost: $n = 4$ and $n = 8$ pay an extra parity bit ($9$ just misses $8$); $n = 12$ rides 4 bits with 3 idle.',
        'Check the pattern: perfect rows satisfy $n = 2^p - 1$.',
        'Hence wasted 3, 0, 7, 3, 0 - only Hamming(7,4) and Hamming(15,11) tile their outcome space exactly.',
      ], answer: 'wasted 3, 0, 7, 3, 0; perfect at $n = 7$ and $n = 15$', figures: [{ caption: 'Syndrome pool versus demand: the bars meet exactly at n = 7 and n = 15; the padded rows carry idle syndromes.', svg: cf15SpherePackSvg() }] },
      { q: 'Price a 7-bit word at BER $p = 10^{-3}$ with and without Hamming(7,4), and state honestly what the code buys.', solution: [
        'Take the raw word: $P(\\text{word wrong}) = 0.006979$ - about one in 143.',
        'Now, code it: every single flip is repaired, so $P(\\le 1\\ \\text{wrong}) = 0.999979$.',
        'So, the residual is the complement: $P(2+\\ \\text{wrong}) = 2.093 \\times 10^{-5}$.',
        'Check the buy: $0.006979 / 2.093 \\times 10^{-5} \\approx 333$ - roughly 333x fewer wrong words.',
        'Hence the failure class moves from any flip to two-plus flips - the doorstep is memory ECC (Computer Organization) and CRC detection (Networks).',
      ], answer: 'raw $0.006979$ falls to $2.093 \\times 10^{-5}$ - roughly $333\\times$' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-b2): enrichment appended after the quiz and
  // exercises blocks, per the part-dld11-c.ts canonical precedent. Pure
  // append - no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (SEAT 1.5 block; SEAT 1.6 only for the ASCII tie) or a
  // one-step derivation stated in prose. No figure blocks, no SVG builders,
  // no quiz/exercise items touched.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The XOR Identity: One Fold, Three Jobs' },
  { kind: 'para', text: 'The whole parity apparatus of Section 2 compresses into one identity. Chain every bit of a word through exclusive-OR - the operation worth naming the **XOR fold** - and the result is $1$ exactly when the word holds an odd number of ones, $0$ when it holds an even number. Generating even parity is therefore a single fold: the parity bit *is* the XOR of the data bits. Read the pinned table through that lens and every entry repeats one computation: $10100011$ folds to $0$ (four ones, even-parity bit $0$), $01001111$ folds to $1$ (five ones, parity bit $1$), $00001000$ folds to $1$ (one one, parity bit $1$), $11111111$ folds to $0$ (eight ones, parity bit $0$), and $00110101$ folds to $0$ (four ones, parity bit $0$). Five pinned rows, one operation.' },
  { kind: 'para', text: 'The check half is the identical fold, which is why parity costs almost nothing in hardware. If the sender appends the even-parity bit $p$ equal to the data fold, the nine-bit word folds to $p \\oplus p = 0$ by construction, and a single flip anywhere toggles exactly one input of the chain, turning the result to $1$: alarm. Odd parity is the same story with the endpoint moved - the sender appends the complement, the clean word folds to $1$, and anything else sounds off. Generate and check are one circuit seen from two sides; the receiver never builds anything the sender did not already use.' },
  { kind: 'para', text: 'The ruler of Section 4 turns out to be the same operation pointed across two words instead of down one. The **weight** of a bit string is its count of ones, and the identity $d(x,\\ y) = \\text{weight}(x \\oplus y)$ reads the Hamming distance between two words as the weight of their bitwise XOR - ones appear in exactly the columns where the words disagree. The pinned measurements confirm it in one step: $10100011 \\oplus 00100011 = 10000000$, whose weight is the pinned $d = 1$, and $1100 \\oplus 0110 = 1010$, whose weight is the pinned $d = 2$. Sentinel and ruler are one circuit: fold one word and you hold its parity; fold two and you hold their distance.' },
  { kind: 'para', text: 'Read through that identity, the two distance laws become statements about how many ones a codeword-to-codeword XOR may hold. Detection ($d \\ge t + 1$) says no such XOR carries $t$ or fewer ones; correction ($d \\ge 2t + 1$) says the halfway point of every such XOR is still guarded ground. The pinned capability ladder is then just the identity counted: at $d = 1$ - exactly the situation of the pinned pair $10100011$, $00100011$ - one flip turns a legal word into another legal word and nothing can be flagged; at $d = 2$ one flip is caught while two cancel; at $d = 3$ one flip is correctable and two detectable; at $d = 4$ the SEC-DED grade corrects singles and still flags doubles; at $d = 5$ two flips come correctable. One fold, and the ladder it climbs.' },

  { kind: 'heading', text: 'The Bill Settled: Overhead, Repair, and the Next Rung' },
  { kind: 'para', text: 'Section 7\'s price list rewards a second reading with the overhead computed per row. The bound $k \\le n - \\log_2(n+1)$ charges $\\log_2(n+1)$, rounded up, for parity and lets the remainder ride as data, so the **data fraction** is the honest price tag: the pinned $n = 7$ row carries $4$ data bits of $7$, a data fraction of $4/7 \\approx 0.571$, and the pinned $n = 15$ row carries $11$ of $15$, or $11/15 \\approx 0.733$. Width buys efficiency: from $n = 7$ to $n = 15$ the check bill grows from three bits to four while the payload grows from $4$ bits to $11$ - nearly three times ($11/4 = 2.75$). The padded rows price the rounding: $n = 8$ spends half its word on checks ($4$ parity for $4$ data), $n = 12$ spends $4$ for $8$, and $n = 4$ is the list\'s worst bargain, three check bits guarding one data bit.' },
  { kind: 'para', text: 'Section 8\'s reliability arithmetic is the same ledger in probability currency, and it is worth restating as what each check bit buys. At BER $p = 10^{-3}$ an unguarded 7-bit word fails with probability $0.006979$ - about one word in 143 - while under Hamming(7,4) the safe class $P(\\le 1\\ \\text{wrong}) = 0.999979$ is repaired outright and only the residual $2.093 \\times 10^{-5}$ slips through: roughly $333\\times$ fewer wrong words, bought with three check bits per seven. That exchange rate - structure traded against failure probability at a computable price - is the idea\'s passport. The fold is cheap, the geometry is principled, and the bill can be calculated before the first bit is sent.' },
  { kind: 'para', text: 'One more decoding pass earns its space because it exercises a flip class Illustration 2 never touched: a position watched by all three circles at once. Position 7 sits under covers 1, 2, and 4 - its index $111_2$ shares a 1 with every parity position - so a flip there breaks every check simultaneously, and the syndrome should come out all ones. The walkthrough below flips the last bit of the pinned codeword for data $1011$ and lets the law name the damage.' },
  { kind: 'example', title: 'Illustration 3. Walk a second pinned codeword through the syndrome with every circle broken.', steps: [
    'Take the pinned codeword $0110011$ (data $1011$, $= 51$) and let noise flip position 7, the bit under all three covers: the received word reads $0110010$.',
    'So, recompute the circles: $s_1 = 0 \\oplus 1 \\oplus 0 \\oplus 0 = 1$; $s_2 = 1 \\oplus 1 \\oplus 1 \\oplus 0 = 1$; $s_4 = 0 \\oplus 0 \\oplus 1 \\oplus 0 = 1$ (covers 1,3,5,7; 2,3,6,7; 4,5,6,7).',
    'Now, the read-off is $4s_4 + 2s_2 + s_1 = 111_2 = 7$ - every circle broken at once, yet the syndrome still names the one flipped position, as the law promises.',
    'Check the address: flipping position 7 restores $0110011$, the pinned codeword, all three circles even again.',
    'Hence the delivered data, read at positions 3, 5, 6, 7, is $1011$ - three XORs and one flip, no matter how many circles an error breaks.',
  ], answer: 'syndrome $111_2 = 7$; corrected $0110011$; data $1011$ ($= 51$)' },
  { kind: 'para', text: 'From here the idea leaves the chapter on two shelves, each inheriting the ledger habits above. The **storage** shelf - Computer Organization - upgrades the guard to SEC-DED: real ECC memory protects wide words with distance-4 check bits, so single flips are repaired invisibly and doubles are flagged, exactly the $d = 4$ grade the ladder named. Plain parity remains the cheapest guard underneath - the one-fold check of this seat, applied to the character codes seat 1.6 catalogues: $\'C\' = 1000011$ holds three ones, so its even-parity eighth bit is $1$. The **networks** shelf changes the trade instead: a link can afford to retransmit, so detection beats correction on overhead, and the scheme of choice is the **CRC** (Cyclic Redundancy Check) - the next rung past parity on the detection ladder, the same job done with a stronger fold. Its arithmetic belongs to the Networks book; what this seat supplies is the vocabulary it will spend: codewords, minimum distance, and a priced residual.' },
]
