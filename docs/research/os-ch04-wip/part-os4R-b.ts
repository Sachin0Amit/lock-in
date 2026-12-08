import type { Block } from '../../../src/data/library/types'

// ==================== seat 4.R, part b ====================

function os4RToolLadderSvg(): string {
  // The four-tool ladder judged on the three requirements.
  const W = 760, H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The tool ladder recap: Peterson, the hardware atoms, the semaphores and mutexes, and the monitor, each judged on mutual exclusion, progress and bounded waiting">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the four-tool census, judged on the same three clauses</text>`
  s += `<text x="30" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the rung</text>`
  s += `<text x="250" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">exclusion</text>`
  s += `<text x="420" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">progress</text>`
  s += `<text x="590" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">bounded waiting</text>`
  const rows = [
    { name: 'Peterson (software)', c1: 'yes — turn + flags', c2: 'yes', c3: 'yes (two processes)', verdict: 'dies on weak memory models', color: '#d97706' },
    { name: 'TAS / CAS atoms', c1: 'yes — the swap', c2: 'yes', c3: 'NO — needs the exit walk', verdict: 'indivisibility only', color: '#ea580c' },
    { name: 'mutex / spinlock', c1: 'yes', c2: 'yes', c3: 'spin: luck · blocking: yes', verdict: 'the pairing is your job', color: '#16a34a' },
    { name: 'semaphore', c1: 'yes', c2: 'yes', c3: 'yes — FIFO queue', verdict: 'the pairing is your job', color: '#0d9488' },
    { name: 'monitor', c1: 'yes — the type\u2019s law', c2: 'yes — release-on-wait', c3: 'yes — entrance discipline', verdict: 'the pairing bugs die here', color: '#166534' },
  ]
  rows.forEach((r, i) => {
    const y = 70 + i * 44
    s += `<rect x="16" y="${y}" width="728" height="38" fill="#ffffff" opacity="${i % 2 === 0 ? '0.5' : '0.2'}"/>`
    s += `<text x="30" y="${y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="${r.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.name}</text>`
    s += `<text x="250" y="${y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.c1}</text>`
    s += `<text x="420" y="${y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.c2}</text>`
    s += `<text x="590" y="${y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.c3}</text>`
  })
  s += `<text x="${W / 2}" y="${70 + 5 * 44 + 26}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">each rung signs the same contract — the monitor is the only one where the contract is structural</text>`
  s += `</svg>`
  return s
}

function os4RCensusBarsSvg(): string {
  // The four flagships side by side.
  const W = 760, H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The four flagship censuses side by side: the 12-counter race (9/2/9), the S=2 semaphore dial (2 to -2), the monitor walk (6 free to 0), and the bounded-buffer triple (6,2,1)">`
  s += `<rect x="0" y="0" width="${W} ${H}".length ? "${W}" : "${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the four flagships, side by side</text>`
  // panel 1: race histogram mini
  s += `<text x="115" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">4.1 · the race census</text>`
  const mini = [[9, 11], [2, 12], [9, 13]]
  mini.forEach((m, i) => {
    const x = 50 + i * 44
    const h = m[0] * 9
    s += `<rect x="${x}" y="${190 - h}" width="34" height="${h}" rx="3" fill="${m[1] === 12 ? '#16a34a' : '#d97706'}" opacity="${m[1] === 12 ? '0.85' : '0.4'}"/>`
    s += `<text x="${x + 17}" y="${196 - h}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="${m[1] === 12 ? '#16a34a' : '#d97706'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${m[0]}</text>`
    s += `<text x="${x + 17}" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${m[1]}</text>`
  })
  s += `<text x="115" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">20 schedules · correct in 2</text>`
  s += `<text x="115" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">witness: P0 C0 P1 C1 C2 P2</text>`
  // panel 2: semaphore dial mini
  s += `<text x="335" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">4.2 · the semaphore census</text>`
  const dial = [2, 1, 0, -1, -2, -1, 0]
  dial.forEach((v, i) => {
    const x = 260 + i * 22
    const col = v < 0 ? '#dc2626' : '#16a34a'
    s += `<rect x="${x}" y="${140 - Math.abs(v) * 18}" width="16" height="${Math.max(Math.abs(v) * 18, 4)}" rx="3" fill="${col}" opacity="0.5"/>`
    s += `<text x="${x + 8}" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="9" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${v}</text>`
  })
  s += `<text x="335" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">S = 2 · four waiters · FIFO wake</text>`
  s += `<text x="335" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">−2 counts the queue</text>`
  // panel 3: monitor walk mini
  s += `<text x="560" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#0d9488" paint-order="stroke" stroke="#ffffff" stroke-width="3">4.3 · the monitor walk</text>`
  const walk = [6, 0, 0, 1, 1, 0]
  walk.forEach((v, i) => {
    const x = 480 + i * 28
    s += `<rect x="${x}" y="${176 - v * 18}" width="20" height="${Math.max(v * 18, 4)}" rx="3" fill="#0d9488" opacity="0.5"/>`
    s += `<text x="${x + 10}" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="9" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${v}</text>`
  })
  s += `<text x="560" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">8 slots · free: 6→0→0→1→1→0</text>`
  s += `<text x="560" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">release-on-wait · Mesa recheck</text>`
  // panel 4: bounded buffer triple
  s += `<text x="115" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">4.4 · the buffer census</text>`
  s += `<text x="335" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">4.4 · the readers census</text>`
  s += `<text x="560" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">4.4 · the five-cycle</text>`
  s += `<text x="115" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">(8,0,1) → (3,5,1) → (6,2,1)</text>`
  s += `<text x="335" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">(0,1,1) → (3,1,0) → (0,1,1)</text>`
  s += `<text x="560" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">5 held · 5 waiting · three cures</text>`
  s += `</svg>`
  return s
}

function os4RSelfTestPanelSvg(): string {
  // The self-test histogram: 20 → {18: 9, 24: 2, 26: 9}.
  const W = 760, H = 320
  const bars = [
    { label: 'count = 18', sub: 'T1\u2019s −2 store landed last', n: 9, color: '#d97706' },
    { label: 'count = 24', sub: 'the CORRECT value', n: 2, color: '#16a34a' },
    { label: 'count = 26', sub: 'T0\u2019s +6 store landed last', n: 9, color: '#d97706' },
  ]
  const scale = 150 / 9
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The self-test outcome panel: count starts at 20, T0 adds 6 and T1 subtracts 2, and the 20 interleavings produce 18 nine times, the correct 24 twice, and 26 nine times">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the self-test flagship: count = 20, T0 += 6 races T1 −= 2</text>`
  s += `<line x1="120" y1="56" x2="120" y2="244" stroke="#65a30d" stroke-width="1.6"/>`
  s += `<line x1="120" y1="244" x2="700" y2="244" stroke="#65a30d" stroke-width="1.6"/>`
  ;[3, 6, 9].forEach((g) => {
    const gy = 244 - g * scale
    s += `<line x1="116" y1="${gy}" x2="700" y2="${gy}" stroke="#5eead4" stroke-width="0.8" stroke-dasharray="3 4"/>`
    s += `<text x="110" y="${gy + 4}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">${g}</text>`
  })
  bars.forEach((b, i) => {
    const x = 160 + i * 180
    const h = b.n * scale
    const y = 244 - h
    s += `<rect x="${x}" y="${y}" width="120" height="${h}" rx="5" fill="${b.color}" opacity="${b.n === 2 ? '0.9' : '0.45'}"/>`
    s += `<rect x="${x}" y="${y}" width="120" height="${h}" rx="5" fill="none" stroke="${b.color}" stroke-width="1.6"/>`
    s += `<text x="${x + 60}" y="${y - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${b.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.n}</text>`
    s += `<text x="${x + 60}" y="${y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="${b.n === 2 ? '#166534' : '#ffffff'}">${b.n === 2 ? 'SAFE' : 'LOST DATA'}</text>`
    s += `<text x="${x + 60}" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.label}</text>`
    s += `<text x="${x + 60}" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.sub}</text>`
  })
  s += `<text x="${W / 2}" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">the same census shape as 4.1\u2019s flagship, independently computed: 9 / 2 / 9</text>`
  s += `</svg>`
  return s
}

// ==================== blocks4Rb ====================

export const blocks4Rb: Block[] = [
  { kind: 'heading', text: 'The Self-Test Flagship' },
  { kind: 'para', text: 'The review\u2019s drill is a fresh instance of the unit\u2019s core census — same machine, different numbers, computed independently before this prose existed. The setup: the shared count starts at **20**; thread T0 executes count += 6 (its three machine steps: load, add 6, store); thread T1 executes count -= 2 (load, subtract 2, store). The correct final value is 24. The engine enumerated all C(6,3) = 20 interleavings and sorted the outcomes: EXACTLY {18, 24, 26}, with the correct 24 arriving in **2 of the 20 schedules** (the two fully-serialized orders) and the lost-update tails at 18 (nine schedules — T1\u2019s store landed last, erasing T0\u2019s +6) and 26 (nine schedules — T0\u2019s store landed last, erasing T1\u2019s −2).' },
  { kind: 'figure', caption: 'The self-test outcome panel. The 20 interleavings of the 20-counter flagship produce 18 nine times, the correct 24 twice (the two full serializations), and 26 nine times — the same 9/2/9 census shape as seat 4.1\u2019s flagship, independently computed.', svg: os4RSelfTestPanelSvg() },
  { kind: 'para', text: 'Walk it cold once, because the drill\u2019s value is the speed you gain: both threads load 20 (P0, C0 in either order); T0 computes 26 in its register, T1 computes 18; the later store wins. The census\u2019s symmetry holds exactly as in seat 4.1 — the safe corner is the two serializations (T0\u2019s three steps before T1\u2019s load, or the mirror), and every overlapping schedule is a lost update. Then answer the second half of the drill: NAME the tool that would make 24 the only outcome. A mutex around each statement (the touch guard); a semaphore pair (though capacity does not apply here — the natural answer is the mutex); an atomic variable (the counter\u2019s increment as one CAS-backed step); a monitor owning the counter. All four sign the same contract — the unit\u2019s point in one drill.' },
  { kind: 'table', caption: 'The self-test\u2019s census at a glance (engine-enumerated, all 20 schedules)', head: ['final count', 'schedules', 'what it means'], rows: [
    ['18', '9 of 20', 'T1\u2019s −2 store landed last — T0\u2019s +6 was loaded before T1\u2019s store and erased'],
    ['24', '2 of 20', 'the two fully-serialized schedules — the only correct outcomes'],
    ['26', '9 of 20', 'T0\u2019s +6 store landed last — T1\u2019s −2 was erased'],
  ] },
  { kind: 'heading', text: 'Walking One Losing Schedule, by Hand' },
  { kind: 'para', text: 'The drill’s second half: pick the LOSING schedule that lands on 26 and walk it statement by statement \u2014 the skill the exam’s trace questions test. The pinned order: P0 (load: reg1 = 20), C0 (load: reg2 = 20), P1 (reg1 = 26), C1 (reg2 = 18), P2 (store: count = 26), C2 (store: count = 18 \u2014 wait: check the order). Walk carefully: for the outcome 26, P2’s store must land LAST \u2014 the order P0, C0, P1, C1, C2, P2 gives stores C2 (18) then P2 (26): final 26, T1\u2019s \u22122 erased. The mirror order P0, C0, P1, P2, C1, C2 gives stores P2 (26) then C2 (18): final 18. Both are the same disease in mirror image \u2014 both threads loaded 20 before either stored.' },
  { kind: 'example', title: 'Illustration 1. The 26-ending schedule, walked', steps: ['Take the pinned order: P0, C0, P1, C1, C2, P2 on count = 20.', 'So, P0 loads 20 into reg1; C0 loads 20 into reg2 \u2014 both threads now hold a stale copy of the truth.', 'Now, P1 computes reg1 = 26; C1 computes reg2 = 18; C2 stores first: count = 18; P2 stores LAST: count = 26 \u2014 T1’s \u22122 never touched the truth.', 'Check against the census: this is one of the nine 26-ending schedules; the mirror order lands on 18 with the same mechanism.', 'Hence the walk’s lesson, seconded: the diagnosis needs no runtime \u2014 the schedule’s shape (both loads before both stores) IS the diagnosis.'], answer: 'P0, C0, P1, C1, C2, P2 lands on 26 \u2014 T1\u2019s update erased; the shape is the diagnosis.' },
  { kind: 'heading', text: 'The Bridge Lines, Recited' },
  { kind: 'para', text: 'The unit\u2019s openers and closers stitched it to its neighbors, and the stitching is the review\u2019s connective tissue. From chapter 3: the close of seat 3.3 named the price of preemption \u2014 and seat 4.1 opened by cashing exactly that promise (the scheduler\u2019s interrupt points are where the six machine steps split). From chapter 2: the bounded buffer’s innocent integer count became the racing witness \u2014 the shared-memory model that chapter defined is what makes the race possible at all, and the blocking semaphore’s queue is the ready queue’s discipline borrowed (block() off the ready queue, wakeup() back \u2014 chapter 3\u2019s machinery doing chapter 4\u2019s bidding). To chapter 5: the deadlock preview’s cycle and the inversion’s tiers are that chapter’s opening picture and first diagnostic; the philosopher cures are its conditions in miniature. To the shelf beyond: the monitor’s law is the Java book\u2019s object monitor; the futex echo is the Linux book’s fast path; the Banker’s tables are chapter 5’s first worked example. A unit is finished when its bridges are named \u2014 this one’s are.' },
  { kind: 'heading', text: 'The Honest Ledger' },
  { kind: 'para', text: 'What the unit did NOT cover, stated plainly, because a review’s honesty is part of its value. The modern language half \u2014 async/await, structured concurrency, cancellation \u2014 belongs to the language books by name (Java Programming owns the executor and the java.util.concurrent toolkit; the web books own the event-loop model); this unit built the OS vocabulary those layers compile to. Lock-free data structures beyond the CAS nod \u2014 queues, stacks, the ABA problem \u2014 are a graduate course’s subject; the unit gave the atom and the verdict rule, not the structures. The kernel’s own synchronization internals beyond the echo paragraph (RCU, seqlocks, per-CPU variables) are Linux-kernel-development territory. And the performance craft \u2014 lock-free contention profiling, false sharing, cache-line discipline \u2014 the unit priced conceptually (the contention census) without the tooling. Each deferral is a DOOR, not a gap: the vocabulary this unit built is the entry ticket to all four rooms.' },
  { kind: 'para', text: 'The ledger’s second half \u2014 what the unit DID establish, as fixed points. The three requirements are the standing specification; the census shape (two safe schedules among twenty) is the standing evidence that correctness must be structural; the semaphore invariant (the sign is the state) is the standing trace-reader; the Mesa recheck is the standing discipline; and the classics are the standing drills. Five fixed points, one week’s plan, and a doorway \u2014 the review’s whole inventory.' },
  { kind: 'heading', text: 'The Four-Tool Census' },
  { kind: 'para', text: 'The ladder recap, one row per rung, all judged on the seat 4.1 contract. **Peterson\u2019s protocol** — the software answer: signs all three clauses for two processes, dies on weakly ordered architectures (the memory-model honesty), survives as the proof that the problem needs no hardware. **The hardware atoms** — TAS and CAS: indivisibility guaranteed, visibility via barriers, but bounded waiting left to the caller (the exit walk was the repair). **The mutex and the semaphore** — the OS tools: exclusion, progress and (with the blocking queue\u2019s FIFO discipline) bounded waiting all signed; the pairing discipline remains the programmer\u2019s, and the pairing census is where programs die. **The monitor** — the language type: all three signed STRUCTURALLY (the one-active law, release-on-wait, the entrance discipline); the pairing bugs are unrepresentable; the price is the object\u2019s granularity and the Mesa while-loops.' },
  { kind: 'figure', caption: 'The tool ladder recap. Five rungs from Peterson to the monitor, each judged on mutual exclusion, progress and bounded waiting — with the rung\u2019s characteristic cost italicized at the right edge.', svg: os4RToolLadderSvg() },
  { kind: 'figure', caption: 'The four flagships side by side: the race histogram\u2019s 9/2/9, the semaphore dial\u2019s 2-to-−2 walk, the monitor walk\u2019s free-slot census, and the 4.4 triple censuses — the unit\u2019s engine-verified numbers in one plate.', svg: os4RCensusBarsSvg() },
  { kind: 'para', text: 'The ladder\u2019s exam instinct: when a question names a TOOL, answer with the rung\u2019s cost; when it names a REQUIREMENT, answer with the clause\u2019s failure story; when it names a SCENARIO, answer with the classic\u2019s census. The three reflexes cover every question the unit can ask, because the unit\u2019s structure is exactly those three layers — specification, mechanism, apprenticeship — and the review\u2019s job is to keep all three within reach at once.' },
]