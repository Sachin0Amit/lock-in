import type { Block } from '../../../src/data/library/types'

// part-dld17-c — seat 1.7 'Digital Electronics: Analog and Digital Circuits', LAST THIRD:
// 'Interfacing Families' + 'The Analog Shadow' + 'The Doorstep', then quiz + exercises.
// The solution-figure builders cf17NoiseMarginSvg(), cf17CounterWrapSvg() and
// cf17InterfaceSvg() are defined in part-dld17-a.ts and referenced here by name.

export const blocks17c: Block[] = [
  { kind: 'heading', text: 'Interfacing Families' },
  { kind: 'para', text: 'Real boards are rarely one-family: an older TTL board may feed a newer CMOS device, a low-power CMOS gate may drive a TTL peripheral. Interfacing families means checking, at *both* levels, whether the driver\'s guaranteed output satisfies the load\'s required input — $V_{OL(max)}$ below the load\'s $V_{IL(max)}$, $V_{OH(min)}$ above its $V_{IH(min)}$. Voltage is half the audit; current is the other half.' },
  { kind: 'para', text: 'TTL driving CMOS at 5 V is the classic one-sided failure. The low side is comfortable: TTL guarantees $V_{OL(max)} = 0.4$ V and the CMOS input (CD4000 datasheet, 10% rails) accepts anything below $V_{IL(max)} = 1.5$ V — a margin of $1.5 - 0.4 = 1.1$ V. The high side collapses: TTL\'s $V_{OH(min)} = 2.4$ V must clear the CMOS $V_{IH(min)} = 3.5$ V and falls 1.1 V short, landing in the indeterminate band between 1.5 V and 3.5 V. The repair is a **pull-up resistor** to +5 V: when the TTL output releases the line, the resistor lifts the node toward 5 V, while the low level is untouched — the TTL output actively pulls down and wins.' },
  { kind: 'callout', tone: 'warn', title: 'The 1.1 V that breaks TTL → CMOS', text: 'Keep the direction of failure straight. TTL to CMOS at 5 V: low fine — $V_{OL(max)}$ 0.4 V vs $V_{IL(max)}$ 1.5 V, a 1.1 V margin; high broken — $V_{OH(min)}$ 2.4 V vs $V_{IH(min)}$ 3.5 V, a 1.1 V deficit. Without a pull-up resistor the CMOS input judges an illegal 2.4 V; a board that "works in the morning and glitches after lunch" is often this interface, drifting with temperature.' },
  { kind: 'para', text: 'The reverse direction, CMOS driving TTL, fails in the opposite currency. The voltage margins are magnificent: CMOS $V_{OL(max)} = 0.05$ V clears TTL\'s $V_{IL(max)} = 0.8$ V by 0.75 V, and CMOS $V_{OH(min)} = 4.95$ V clears TTL\'s $V_{IH(min)} = 2.0$ V by 2.95 V. But TTL inputs draw real current, and a CMOS output is a small transistor pair with finite *sourcing* capability; hang enough TTL inputs on one output and the current budget runs out before any voltage margin does. Each direction fails precisely where the other passed — voltage one way, current the other.' },
  { kind: 'example', title: 'Illustration 3. Diagnose a TTL-to-CMOS interface and repair it with one resistor.', steps: [
    'Take the datasheet sides: TTL output $V_{OL(max)} = 0.4$ V, $V_{OH(min)} = 2.4$ V; CMOS input $V_{IL(max)} = 1.5$ V, $V_{IH(min)} = 3.5$ V.',
    'So, the low level passes: 0.4 V ≤ 1.5 V, with a margin of $1.5 - 0.4 = 1.1$ V.',
    'Now, the high level fails: 2.4 V < 3.5 V — $3.5 - 2.4 = 1.1$ V short, inside the CMOS indeterminate band.',
    'Check the repair: a pull-up to +5 V lifts the released node toward 5 V, above 3.5 V, while the TTL output still pulls low to 0.4 V — the low margin survives.',
    'Hence, one resistor fixes the only failing level: the interface now clears both CMOS thresholds.',
  ], answer: 'Low passes (margin 1.1 V); high fails by 1.1 V; a pull-up resistor to +5 V repairs it.' },

  { kind: 'heading', text: 'The Analog Shadow' },
  { kind: 'para', text: 'Seat 1.1 promised two clean levels; the noise margins are the contract that keeps the promise — signed, though, over analog reality. Start with the quantization tie-back: a voltage is not born digital. An 8-bit ADC over a 5 V swing divides it into $2^8 = 256$ levels, so the smallest change it notices is $5/256$ V = **19.531 mV** — seat 1.1\'s ladder steps 312.500 mV at 16 levels and 1.221 mV at 4,096. Everything between the steps — sensor drift, thermal noise — stays analog.' },
  { kind: 'para', text: 'Two more intrusions ride along. **Rise time**: a real edge does not leap from 0.4 V to 2.4 V instantly; it climbs through the indeterminate region, and a gate sampling mid-climb sees ambiguity — fast clocks sample too early. **Ground bounce**: when many outputs switch at once, their return currents lift the shared, non-ideal ground, and a quiet gate sees its thresholds shift. Neither appears in a truth table; both are the daily weather of real hardware.' },
  { kind: 'para', text: 'The deepest leak is **metastability: the flip-flop\'s forbidden window**. A flip-flop requires its input stable for a setup time before the clock edge and a hold time after; change it *inside* that window and the internal cross-coupled structure can land balanced between 0 and 1 — the output hovers, then resolves unpredictably. Seat 1.1 priced misreads of clean levels at about $3.091 \\times 10^{-5}$ per boundary; metastability is different — the signal arrived at the decision edge itself, and no margin can exclude the outcome, only lengthen the odds. That is the honest boundary: digital works because margins (0.4 V per level for TTL, 1.45 V for CMOS) and timing windows were engineered *around* the physics. Push past them, and the physics resumes the conversation.' },
  { kind: 'terms', items: [
    { term: 'Pull-up resistor', def: 'A resistor from a node to the +5 V rail that lifts a released node toward the rail, raising a TTL high above the CMOS $V_{IH(min)}$ of 3.5 V.' },
    { term: 'Rise time', def: 'The time an edge takes to climb through the receiver\'s indeterminate band.' },
    { term: 'Ground bounce', def: 'A momentary lift of the local ground reference from simultaneous switching currents through shared, non-ideal ground.' },
    { term: 'Metastability', def: 'A flip-flop trapped between 0 and 1 by an input change inside the setup/hold window; the output hovers, then resolves unpredictably.' },
  ] },

  { kind: 'heading', text: 'The Doorstep' },
  { kind: 'para', text: 'Everything this lesson built is the raw stock of the computer. Computer Organization assembles the datapath from exactly these parts: adders from the XOR (0110) and AND (0001) gates, registers from the flip-flops whose forbidden window we just met, ALUs that select between them — priced as you now can: 12 gates × 8 ns = 96 ns inside the 500 ns micro-cycle of a 2 MHz clock, and a 16-bit counter at 1 MHz ticking out 65.536 ms timebases for timers and baud-rate dividers.' },
  { kind: 'para', text: 'Chapter 2, **"Boolean Algebra and Logic Gates"**, makes the algebra official. The six truth tables — AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001 — become axioms; identities, De Morgan\'s laws, and the universality of NAND and NOR become theorems you can prove and exploit.' },
  { kind: 'para', text: 'You can now read a logic-family datasheet and compute its noise margins, price a gate-chain delay and a counter wrap, weigh TTL against CMOS on fan-out and static power, and state where the analog world still leaks in. The quiz checks the numbers; the exercises put them to work.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A TTL 74xx output drives a CD4000-series CMOS input, both at 5 V. Which statement is correct?',
      options: [
        'Both levels pass: VOH 2.4 V clears VIH 3.5 V.',
        'The low level fails: VOL 0.4 V exceeds VIL 1.5 V.',
        'A pull-up is needed because VOL 0.4 V sits too far below VIL 1.5 V.',
        'CMOS driving TTL fails identically, so the interface is hopeless either way.',
        'Low passes (VOL 0.4 V vs VIL 1.5 V) but high fails (VOH 2.4 V vs VIH 3.5 V) until a pull-up lifts it toward 5 V.',
      ],
      answer: 4,
      explain: 'The low level passes: 0.4 V is below 1.5 V with 1.1 V to spare. The high level fails: 2.4 V is 1.1 V short of 3.5 V, in the indeterminate band; a pull-up to +5 V repairs it. Option 0: 2.4 V does not clear 3.5 V. Option 1: 0.4 V is below, not above, 1.5 V. Option 2: wrong failing level — the pull-up fixes the high side. Option 3: the reverse direction passes on voltage (0.75 V, 2.95 V), limited only in current.',
    },
    {
      q: 'A 74HC CMOS output drives TTL 74xx inputs; the voltage margins are generous. What limits the fan-out?',
      options: [
        'Voltage: VOHmin 4.95 V is below the TTL VIHmin 2.0 V.',
        'Voltage: VOLmax 0.05 V is above the TTL VILmax 0.8 V.',
        'Current: margins pass (0.75 V low, 2.95 V high), but the CMOS output\'s limited sourcing current runs out over many TTL inputs.',
        'Power: each TTL input burns about 10 mW static, overheating the driver.',
        'Timing: the 8 ns per-gate delay accumulates past 12 loads.',
      ],
      answer: 2,
      explain: 'The voltage audit passes both ways — 0.8 − 0.05 = 0.75 V, 4.95 − 2.0 = 2.95 V — so the cap is current: TTL inputs draw current the small CMOS output stage cannot supply indefinitely. Option 0: 4.95 V clears 2.0 V by 2.95 V. Option 1: 0.05 V is far below 0.8 V. Option 3: the ~10 mW is a TTL gate\'s own dissipation, not a load. Option 4: chain delay (12 × 8 ns = 96 ns) is not fan-out.',
    },
    {
      q: 'An 8-bit ADC spans a 5 V swing. What is its quantization step in seat 1.1\'s resolution ladder?',
      options: [
        '19.531 mV — 5 V divided by 2^8 = 256 levels.',
        '312.500 mV — the step of an 8-bit converter.',
        '1.221 mV — the smallest step an 8-bit ADC can reach.',
        '0.500 V — the universal step of any 5 V converter.',
        '2.500 V — the step between the two logic levels.',
      ],
      answer: 0,
      explain: 'An 8-bit converter divides 5 V into 256 levels: 5/256 V = 19.531 mV. Option 1: 312.500 mV is the 4-bit step (16 levels). Option 2: 1.221 mV is the 12-bit step (4,096 levels). Option 3: the step depends on resolution — 0.500 V belongs to 10 levels. Option 4: 2.500 V is seat 1.1\'s two-level logic spacing, not an ADC step.',
    },
    {
      q: 'A flip-flop\'s data input changes inside the setup/hold window around the clock edge. What can happen?',
      options: [
        'Nothing: it holds its old value forever.',
        'Nothing: it cleanly captures the new value, slightly late.',
        'The gate burns about 10 mW of extra static power while deciding.',
        'The output may hover at an intermediate voltage for an unpredictable time before resolving to 0 or 1 — metastability, the forbidden window.',
        'The counter fed by it wraps every 65.536 ms.',
      ],
      answer: 3,
      explain: 'Inside the window the cross-coupled structure can land balanced between levels: the output hovers, then resolves unpredictably — metastability, mitigated but never excluded. Option 0: it does resolve, just unpredictably. Option 1: clean capture is guaranteed only outside the window. Option 2: the ~10 mW is TTL static dissipation, unrelated. Option 4: the 65.536 ms wrap is the 2^16 counter\'s period at 1 MHz — a timing fact, not this failure.',
    },
    {
      q: 'From the TTL datasheet-typical levels VOHmin 2.4 V and VIHmin 2.0 V, what is the high-level noise margin NM_H?',
      options: [
        '1.45 V',
        '0.4 V',
        '0.8 V',
        '2.4 V',
        '2.95 V',
      ],
      answer: 1,
      explain: 'NM_H = VOHmin − VIHmin = 2.4 − 2.0 = 0.4 V, the same margin TTL guarantees low-side (NM_L = 0.8 − 0.4). Option 0: 1.45 V is the CMOS margin (4.95 − 3.5). Option 2: 0.8 V is TTL\'s VILmax, a threshold. Option 3: 2.4 V is VOHmin itself. Option 4: 2.95 V is the CMOS-driving-TTL high margin (4.95 − 2.0).',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'From the TTL 5 V datasheet-typical levels — VILmax 0.8 V, VIHmin 2.0 V, VOLmax 0.4 V, VOHmin 2.4 V — compute both noise margins, and compare them with the CD4000 CMOS set (VILmax 1.5 V, VIHmin 3.5 V, VOLmax 0.05 V, VOHmin 4.95 V).',
          solution: [
            'Take the gap definitions: $NM_L = V_{IL(max)} - V_{OL(max)}$ and $NM_H = V_{OH(min)} - V_{IH(min)}$.',
            'So, TTL: $NM_L = 0.8 - 0.4 = 0.4$ V and $NM_H = 2.4 - 2.0 = 0.4$ V.',
            'Now, CMOS: $NM_L = 1.5 - 0.05 = 1.45$ V and $NM_H = 4.95 - 3.5 = 1.45$ V.',
            'Check: both families pass at both levels, but 1.45 V is about 3.6× TTL\'s 0.4 V — the thresholds sit symmetrically on CMOS\'s rail-hugging levels.',
            'Hence, TTL guards each level with 0.4 V; CMOS carries 1.45 V per level, the reserve that let it take over TTL\'s markets.',
          ],
          answer: 'TTL: NM_L = NM_H = 0.4 V; CMOS: NM_L = NM_H = 1.45 V.',
          figures: [
            { caption: 'Noise-margin panels for TTL and CMOS: each margin is the gap between a driver\'s guaranteed output and the load\'s required input.', svg: cf17NoiseMarginSvg() },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'A 2^16 counter is fed by a 1 MHz clock. How often does it wrap, and why is that interval useful?',
          solution: [
            'Take the two facts: $2^{16} = 65{,}536$ counts, and a 1 MHz clock has a period of 1 µs.',
            'So, one full sweep costs 65,536 × 1 µs = 65,536 µs.',
            'Now, convert: 65,536 µs = 0.065536 s = 65.536 ms.',
            'Check: one count per clock period gives 65,536 × 1 µs = 65.536 ms — the pinned wrap of 0.065536 s.',
            'Hence, a free 65.536 ms timebase — how counters become timers and baud-rate dividers.',
          ],
          answer: 'It wraps every 65.536 ms (0.065536 s).',
          figures: [
            { caption: 'The 2^16 counter wrap timeline: 65,536 counts of 1 µs each, one full sweep every 65.536 ms.', svg: cf17CounterWrapSvg() },
          ],
        },
        {
          q: 'A TTL 74xx output drives a CD4000 CMOS input at 5 V. Which level passes, which fails, and what single component repairs the failure?',
          solution: [
            'Take the two datasheet sides: TTL out — 0.4 V low, 2.4 V high; CMOS in — 1.5 V low, 3.5 V high.',
            'So, the low level passes: 0.4 V ≤ 1.5 V, margin $1.5 - 0.4 = 1.1$ V.',
            'Now, the high level fails: 2.4 V < 3.5 V — $3.5 - 2.4 = 1.1$ V short, inside the indeterminate band.',
            'Check the repair: a pull-up to +5 V lifts the released node above 3.5 V; the TTL output still pulls low to 0.4 V, so the low margin survives.',
            'Hence, one pull-up resistor fixes the failing high level; the interface then clears both CMOS thresholds.',
          ],
          answer: 'Low passes (margin 1.1 V); high fails by 1.1 V; a pull-up resistor to +5 V repairs it.',
          figures: [
            { caption: 'TTL to CMOS: the high level fails at 2.4 V vs 3.5 V until the pull-up resistor lifts it toward 5 V.', svg: cf17InterfaceSvg() },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'A board is built from 10,000 gates. Compare total static power in TTL (~10 mW per gate) versus CMOS (~10 nW per gate), and state the same-family fan-outs (TTL 74xx: 10 inputs; 74HC: 50 inputs).',
          solution: [
            'Take the per-gate static powers and the gate count of 10,000.',
            'So, the TTL board idles at 10,000 × 10 mW = 100,000 mW = 100 W.',
            'Now, the CMOS board idles at 10,000 × 10 nW = 100,000 nW = 0.1 mW = 100 µW.',
            'Check: 10 mW / 10 nW = $10^6$ — a million-to-one — and 100 W vs 100 µW preserves it; fan-outs are 10 and 50.',
            'Hence, CMOS wins static power by a million-to-one and fan-out by 50 to 10 — why CMOS took the world.',
          ],
          answer: 'TTL ≈ 100 W vs CMOS ≈ 100 µW static (million-to-one); fan-out 10 vs 50.',
        },
        {
          q: 'CMOS drives TTL: compute both voltage margins (CMOS VOLmax 0.05 V, VOHmin 4.95 V; TTL VILmax 0.8 V, VIHmin 2.0 V) and explain why the fan-out is nonetheless limited.',
          solution: [
            'Take the driver\'s output levels and the load\'s input thresholds for CMOS to TTL.',
            'So, $NM_L = 0.8 - 0.05 = 0.75$ V and $NM_H = 4.95 - 2.0 = 2.95$ V — both generous.',
            'Now, the catch: TTL inputs draw current, and the CMOS output\'s sourcing capability is finite — enough loads exhaust the current budget before any voltage margin.',
            'Check the symmetry: TTL to CMOS failed on voltage (2.4 V vs 3.5 V) and passed on current; CMOS to TTL passes on voltage and fails on current.',
            'Hence, 0.75 V and 2.95 V do not by themselves license a large fan-out; the sourcing current decides it.',
          ],
          answer: 'NM_L = 0.75 V and NM_H = 2.95 V; fan-out is capped by the CMOS output\'s current sourcing, not by voltage.',
        },
      ],
    },
  ] },
]
