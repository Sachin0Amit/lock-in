import type { Block } from '../../../src/data/library/types'

// ==================== seat 4.1, part b ====================

function os41OutcomeHistogramSvg(): string {
  // The 20-schedule census: outcomes 11 (9 schedules), 12 (2 schedules),
  // 13 (9 schedules). Bar heights scaled: 9 -> 150 px.
  const W = 760, H = 340
  const bars = [
    { label: 'count = 11', sub: 'the increment lost', n: 9, color: '#d97706' },
    { label: 'count = 12', sub: 'the CORRECT value', n: 2, color: '#16a34a' },
    { label: 'count = 13', sub: 'the decrement lost', n: 9, color: '#d97706' },
  ]
  const scale = 150 / 9
  const x0 = 150, bw = 120, gap = 110
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram of the 20 interleaving schedules: 9 schedules end at 11, only 2 preserve the correct value 12, and 9 end at 13">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the 20-schedule census: count starts at 12, count++ races count--</text>`
  // axes
  s += `<line x1="110" y1="60" x2="110" y2="260" stroke="#65a30d" stroke-width="1.6"/>`
  s += `<line x1="110" y1="260" x2="700" y2="260" stroke="#65a30d" stroke-width="1.6"/>`
  // y gridlines at 3, 6, 9
  ;[3, 6, 9].forEach((g) => {
    const gy = 260 - g * scale
    s += `<line x1="106" y1="${gy}" x2="700" y2="${gy}" stroke="#5eead4" stroke-width="0.8" stroke-dasharray="3 4"/>`
    s += `<text x="100" y="${gy + 4}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">${g}</text>`
  })
  bars.forEach((b, i) => {
    const x = x0 + i * (bw + gap)
    const h = b.n * scale
    const y = 260 - h
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="5" fill="${b.color}" opacity="${b.n === 2 ? '0.9' : '0.45'}"/>`
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="5" fill="none" stroke="${b.color}" stroke-width="1.6"/>`
    s += `<text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${b.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.n}</text>`
    s += `<text x="${x + bw / 2}" y="${y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="${b.n === 2 ? '#166534' : '#ffffff'}">${b.n === 2 ? 'SAFE' : 'LOST DATA'}</text>`
    s += `<text x="${x + bw / 2}" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.label}</text>`
    s += `<text x="${x + bw / 2}" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.sub}</text>`
  })
  s += `<text x="${W / 2}" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">18 of 20 interleavings corrupt the count — the race is the NORM, not the exception</text>`
  s += `</svg>`
  return s
}

function os41SerializedPanelSvg(): string {
  // The only two safe schedules: all-producer-then-all-consumer and its mirror.
  const W = 760, H = 248
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The only two schedules of the census that preserve the correct count: the producer's three steps run to completion before the consumer's begin, or the mirror image">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the only two schedules that land on 12</text>`
  const lanes = [
    { y: 56, name: 'P0 P1 P2 | C0 C1 C2', detail: 'producer finishes first (count = 13 → consumer sees 13, lands 12)', color: '#16a34a' },
    { y: 148, name: 'C0 C1 C2 | P0 P1 P2', detail: 'consumer finishes first (count = 11 → producer sees 11, lands 12)', color: '#0d9488' },
  ]
  lanes.forEach((ln, li) => {
    s += `<text x="24" y="${ln.y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">schedule ${li + 1}</text>`
    s += `<rect x="140" y="${ln.y}" width="480" height="44" rx="8" fill="${ln.color}" opacity="0.10"/>`
    s += `<rect x="140" y="${ln.y}" width="480" height="44" rx="8" fill="none" stroke="${ln.color}" stroke-width="1.5"/>`
    ln.name.split(' | ').forEach((half, hi) => {
      const hx = 152 + hi * 236
      half.split(' ').forEach((st, si) => {
        const sx = hx + si * 28
        s += `<rect x="${sx}" y="${ln.y + 10}" width="22" height="24" rx="4" fill="${hi === 0 ? '#ea580c' : '#0f766e'}" opacity="0.75"/>`
        s += `<text x="${sx + 11}" y="${ln.y + 26}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="700" fill="#ffffff">${st}</text>`
      })
    })
    s += `<text x="${W / 2}" y="${ln.y + 62}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${ln.detail}</text>`
  })
  s += `<line x1="380" y1="40" x2="380" y2="188" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 4"/>`
  s += `<text x="640" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">statement boundary</text>`
  s += `<text x="${W / 2}" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">both are FULLY SERIALIZED — correctness here is bought by giving up all overlap</text>`
  s += `</svg>`
  return s
}

// ==================== blocks41b ====================

export const blocks41b: Block[] = [
  { kind: 'heading', text: 'The Census, Priced' },
  { kind: 'para', text: 'Twenty schedules is small enough to enumerate completely, so the engine did exactly that before this chapter was written. Every one of the C(6,3) = 20 interleavings was executed against the same start (count = 12), and the final values sorted into a histogram with three bars. The result deserves a slow read, because it kills the most comfortable folk belief about races — that they are rare accidents needing bad luck. The truth is the opposite: on this census, the CORRECT answer is the rare outcome.' },
  { kind: 'table', caption: 'The complete interleaving census (engine-enumerated, all 20 schedules executed)', head: ['final count', 'schedules', 'what was lost'], rows: [
    ['11', '9 of 20', 'the producer\u2019s increment (both loaded 12, the consumer\u2019s store landed last)'],
    ['12', '2 of 20', 'nothing — the two fully-serialized schedules'],
    ['13', '9 of 20', 'the consumer\u2019s decrement (both loaded 12, the producer\u2019s store landed last)'],
  ] },
  { kind: 'para', text: 'The census’s symmetry is itself a finding worth a paragraph. The 9-2-9 split is perfectly balanced: losing the increment and losing the decrement are equally likely outcomes, because the mechanism does not care which thread’s store lands last — only that both threads loaded before either stored. This is the quiet refutation of the folk debugging instinct that races favor "the fast thread". On this census there is no fast thread; there are only schedules, and the schedule space treats both racers identically. What a real system adds is skew — different arrival times, different burst lengths, different interrupt timings — which shifts probability mass across the bars but does not move the safe corner: the two serialized schedules survive, everything overlapping loses.' },
  { kind: 'para', text: 'The two-of-twenty figure also corrects a second folk belief: that adding threads merely adds delay. Walk the census once more and notice that nothing in the losing schedules is SLOW — every schedule completes in the same six steps. The cost of a race is not time; it is TRUTH. A system can run a racing program at full speed, forever, and simply be wrong — which is the most dangerous failure mode computing offers, because every performance instrument reports health while the data rots. This is why the critical-section contract of the next section is a correctness specification rather than a performance one, and why every tool ahead pays its performance price willingly for the correctness it buys.' },
  { kind: 'figure', caption: 'The outcome histogram of the 20-schedule census: nine schedules end at 11, nine end at 13, and only the two fully-serialized schedules preserve the correct 12. The safe region of the schedule space is ten percent of it.', svg: os41OutcomeHistogramSvg() },
  { kind: 'para', text: 'Read the middle bar again: 2 of 20. In eighteen schedules out of twenty, at least one of the two updates is silently discarded. And the shape of the histogram is not an accident of the numbers 12, +1 and −1 — it is the shape of ANY read-modify-write racing ANY other read-modify-write. When both threads load before either stores, the second store erases the first update; that structural failure mode has its own name: a **lost update**. The census shows the lost update is not the unlucky corner case — it is nine tenths of the schedule space.' },
  { kind: 'para', text: 'Which schedules survive? Exactly two, and they share a shape: the producer\u2019s three machine steps run to completion BEFORE the consumer\u2019s load begins (or the mirror image). Then the second thread loads the already-updated value — 13 or 11 — and its own arithmetic lands on 12. The moment any load happens BEFORE a foreign store, both threads have seen 12, and doom is sealed. Figure and census say the same thing from two sides: correctness requires that the load-modify-store pair never straddle a foreign store — and no amount of hoping will arrange that.' },
  { kind: 'figure', caption: 'The only two safe schedules. Both are fully serialized: one statement\u2019s three machine steps finish before the other statement\u2019s load begins. Every schedule that overlaps the two statements lands on 11 or 13.', svg: os41SerializedPanelSvg() },
  { kind: 'para', text: 'The two safe schedules suggest a brutal fix: forbid interleaving entirely — run each statement to completion, atomically. That is precisely what the rest of the chapter builds, layer by layer, but the naive version is already priced in the figure: full serialization gives up ALL overlap between the two statements, and a system that serialized everything would give up the throughput that motivated scheduling in the first place. The engineering problem, stated honestly, is: protect the minimum necessary region, as cheaply as possible, while keeping the progress guarantees a busy system needs. That problem statement is the next section\u2019s starting line.' },
  { kind: 'para', text: 'One more property of the census deserves its own paragraph because it shapes everything the tools will do: the safe schedules are the two FULL SERIALIZATIONS \u2014 not \u201cthe schedules where the producer goes first\u201d in some loose sense, but exactly the two orders where one statement\u2019s three machine steps complete before the other\u2019s load begins. Partial serialization does not survive: a schedule that runs P0, P1, then interleaves C0 (the consumer loads 13 \u2014 the producer\u2019s update visible), then C1, C2 (stores 12), then P2 (stores 13 again) \u2014 walk it and the answer is 13, wrong: the consumer\u2019s decrement landed BETWEEN the producer\u2019s add and store and was erased by the store’s stale register. The lesson generalizes: correctness on shared read-modify-write regions is all-or-nothing \u2014 either the regions never overlap, or the census\u2019s arithmetic applies. There is no \u201cmostly exclusive\u201d, which is precisely why the tools ahead are absolute rather than advisory.' },
  { kind: 'heading', text: 'The Shape of the Failure' },
  { kind: 'para', text: 'Not every racing pair is equally dangerous, and the taxonomy is worth one section because it tells you where to spend your fear. The BENIGN race: two threads both READ a shared variable — no one writes — and no matter how the reads interleave, every thread sees the same true value. Reading is idempotent; overlap is harmless. The MALIGNANT race — the census’s kind — has at least one write, and every additional writer multiplies the schedule space of possible corruptions. The census’s arithmetic generalizes immediately: a 2-step read racing a 3-step write gives fewer interleavings than two 3-step read-modify-writes, and three racing threads (say C(9,3) = 84 schedules for three identical 3-step statements) corrupt more of them. Danger grows with the number of writers and the length of the write span — which is why the coming tools emphasize short critical sections: the discipline is not only correctness, it is shrinking the exposed region.' },
  { kind: 'para', text: 'The second axis of danger is what the racing variable CONTROLS. The census corrupted a counter — data. But the identical mechanism corrupts control: if the shared variable is a lock’s state, a race does not merely produce a wrong number, it produces a wrong DECISION — two processes both conclude the lock is free and both proceed into regions designed for one. The corrupted-counter failure is embarrassing; the corrupted-control failure is a security incident, a double-allocation, a file system handing the same block to two files. The critical-section contract of the next section exists precisely because the race’s blast radius depends on what the variable guards, and the protocol must be correct for the worst case, not the median one.' },
  { kind: 'para', text: 'The third axis is frequency. A race between two threads that touch the shared variable once a day is a theoretical disease; the same race in a producer-consumer loop executed ten thousand times a second is a condition the system lives in continuously. The census’s 18-of-20 corruption rate applied at high frequency means the buffer’s count drifts essentially immediately under load — and the drift compounds with every miscounted slot. This is why production races often hide in LOW-frequency paths (startup, configuration, error handling) where testing rarely reaches, and why the tools ahead are designed to make the correct discipline CHEAP — an uncontended lock is one atomic operation — so that guarding even rare paths costs nothing worth avoiding.' },
  { kind: 'heading', text: 'Naming the Disease' },
  { kind: 'heading', text: 'Naming the Disease' },
  { kind: 'para', text: 'The census now lets the definition land with weight. A **race condition** is the situation in which several processes access and manipulate the same data concurrently, and the outcome depends on the specific order in which the accesses interleave. Our buffer\u2019s count is racing: the final value depends on the schedule, not on the program\u2019s logic. The situation where two (or more) streams manipulate shared data and the result varies with timing is sometimes called a **data race** in the language-rules sense; the operating-systems census treats the terms as the same disease and we will not fuss over the seam.' },
  { kind: 'para', text: 'The race condition\u2019s reach goes beyond arithmetic gone slightly wrong. In the reference census\u2019s own framing, races sit behind real system failures: two processes both believing they hold a resource; a kernel structure\u2019s count drifting from the truth it tracks; a file system\u2019s free-block bitmap claiming the same block twice. When the racing variable is a LOCK rather than a counter, the race does not merely corrupt data — it can corrupt CONTROL, letting two processes into regions designed for one. That is the failure class the critical-section problem formalizes.' },
  { kind: 'para', text: 'The vocabulary now in hand — critical section, entry and exit, mutual exclusion, progress, bounded waiting — is the chapter’s working language, and the coming seats speak it fluently. Seat 4.2 builds the hardware’s answers and the operating system’s tools (the test-and-set and compare-and-swap primitives, the mutex locks and the semaphores with their arithmetic); seat 4.3 raises the discipline into the language itself with monitors; seat 4.4 drills the tools on the classic problems until the walks are automatic. Each seat closes with the same three clauses on the table. That is deliberate: the requirements are the fixed point, the tools are the moving parts, and the reader who holds the fixed point steady can absorb any number of moving parts without losing the thread.' },
  { kind: 'para', text: 'Worth pausing on why this is an operating-systems problem at all, and not merely a programmer\u2019s inconvenience. The scheduler — the OS\u2019s own module from chapter 3 — is what creates the interleavings; the memory system the OS manages is what makes the shared variable shared; the process model the OS defines is what puts two independent execution streams in front of one data structure. The operating system handed out the concurrency; it owes the discipline that makes concurrency safe. That debt is what the next section turns into a specification.' },
]