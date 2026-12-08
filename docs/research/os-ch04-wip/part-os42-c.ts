import type { Block } from '../../../src/data/library/types'

// ==================== seat 4.2, part c ====================

function os42JWalkRingSvg(): string {
  // The bounded-waiting exit walk: a 3-slot ring, T0 releasing, T1 inheriting.
  const W = 760, H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The bounded-waiting exit walk on a ring of three threads: T0 releases and walks the waiting array from its successor, finds T1 waiting, clears its flag and hands it the key">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534">the exit walk: T0 releases, the ring is searched, T1 inherits</text>`
  const cx = 380, cy = 158, r = 92
  const nodes = [
    { label: 'T0', angle: -90, color: '#16a34a', tag: 'releasing' },
    { label: 'T1', angle: 30, color: '#ea580c', tag: 'waiting[1] = true' },
    { label: 'T2', angle: 150, color: '#0d9488', tag: 'waiting[2] = true' },
  ]
  // ring
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#65a30d" stroke-width="1.6" stroke-dasharray="6 5"/>`
  nodes.forEach((n) => {
    const nx = cx + r * Math.cos((n.angle * Math.PI) / 180)
    const ny = cy + r * Math.sin((n.angle * Math.PI) / 180)
    s += `<circle cx="${nx}" cy="${ny}" r="30" fill="${n.color}" opacity="0.14"/>`
    s += `<circle cx="${nx}" cy="${ny}" r="30" fill="none" stroke="${n.color}" stroke-width="1.8"/>`
    s += `<text x="${nx}" y="${ny + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${n.color}">${n.label}</text>`
    const tx = cx + (r + 52) * Math.cos((n.angle * Math.PI) / 180)
    const ty = cy + (r + 52) * Math.sin((n.angle * Math.PI) / 180)
    s += `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="${n.color}">${n.tag}</text>`
  })
  // the walk arrows
  const j1 = { x: cx + r * Math.cos((30 * Math.PI) / 180), y: cy + r * Math.sin((30 * Math.PI) / 180) }
  const t0 = { x: cx + r * Math.cos((-90 * Math.PI) / 180), y: cy + r * Math.sin((-90 * Math.PI) / 180) }
  s += `<path d="M ${t0.x + 14} ${t0.y + 18} A ${r + 14} ${r + 14} 0 0 1 ${j1.x - 30} ${j1.y - 20}" fill="none" stroke="#ea580c" stroke-width="1.8" marker-end="url(#arr42c1)"/>`
  s += `<text x="${cx + 118}" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ea580c">j = (0+1) % 3 = 1 →</text>`
  s += `<text x="${cx + 118}" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ea580c">first waiter found</text>`
  s += `<text x="${cx + 4}" y="${cy - r - 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#16a34a">exit: lock = false</text>`
  s += `<text x="${cx + 4}" y="${cy - r - 28}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#65a30d">then the walk starts</text>`
  s += `<text x="${cx + 4}" y="${cy + 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#0f766e">waiting[1] = false — T1 wakes with the key</text>`
  s += `<text x="${W / 2}" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c">every waiter is reached within one full turn of the j-cycle — bounded waiting, signed</text>`
  s += `<defs><marker id="arr42c1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#ea580c"/></marker></defs>`
  s += `</svg>`
  return s
}

function os42DeadlockCycleSvg(): string {
  // P0 holds A wants B; P1 holds B wants A — the wait-for cycle.
  const W = 760, H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The deadlock preview: P0 holds resource A and waits for B; P1 holds B and waits for A; the wait-for edges form a cycle nobody can break">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534">the deadlock preview: two locks, taken in opposite orders</text>`
  const px = [200, 560], py = [80, 80]
  ;[['P0', '#16a34a'], ['P1', '#0d9488']].forEach((p, i) => {
    s += `<rect x="${px[i] - 70}" y="${py[i]}" width="140" height="60" rx="8" fill="${p[1]}" opacity="0.12"/>`
    s += `<rect x="${px[i] - 70}" y="${py[i]}" width="140" height="60" rx="8" fill="none" stroke="${p[1]}" stroke-width="1.6"/>`
    s += `<text x="${px[i]}" y="${py[i] + 26}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${p[1]}">${p[0]}</text>`
    s += `<text x="${px[i]}" y="${py[i] + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${p[1]}">${i === 0 ? 'wait(A); wait(B)' : 'wait(B); wait(A)'}</text>`
  })
  // resources
  const rx = [380], ry = [230]
  ;(([['resource A', '#16a34a', 300], ['resource B', '#0d9488', 460]] as [string, string, number][])).forEach((r, i) => {
    s += `<rect x="${r[2] - 62}" y="212" width="124" height="46" rx="8" fill="${r[1]}" opacity="0.12"/>`
    s += `<rect x="${r[2] - 62}" y="212" width="124" height="46" rx="8" fill="none" stroke="${r[1]}" stroke-width="1.6"/>`
    s += `<text x="${r[2]}" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="${r[1]}">${r[0]}</text>`
  })
  // hold edges (solid) and wait edges (dashed)
  s += `<line x1="180" y1="140" x2="268" y2="212" stroke="#16a34a" stroke-width="1.7" marker-end="url(#arr42c2)"/>`
  s += `<text x="180" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#16a34a">holds A</text>`
  s += `<line x1="220" y1="140" x2="418" y2="208" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="6 4" marker-end="url(#arr42c3)"/>`
  s += `<text x="268" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">waits for B</text>`
  s += `<line x1="580" y1="140" x2="492" y2="212" stroke="#0d9488" stroke-width="1.7" marker-end="url(#arr42c4)"/>`
  s += `<text x="520" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#0f766e">holds B</text>`
  s += `<line x1="540" y1="140" x2="342" y2="208" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="6 4" marker-end="url(#arr42c3)"/>`
  s += `<text x="452" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">waits for A</text>`
  s += `<text x="${W / 2}" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626">the dashed edges close a cycle — each waits for a signal only the other can give</text>`
  s += `<defs>`
  s += `<marker id="arr42c2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>`
  s += `<marker id="arr42c3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>`
  s += `<marker id="arr42c4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0d9488"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

function os42PathfinderLadderSvg(): string {
  // Priority inversion on Pathfinder: high (bc dist) blocked on mutex held by
  // low (ASI/MET), medium tasks preempt the holder; inheritance fixes it.
  const W = 760, H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The Pathfinder priority inversion: the high-priority bus task waits on a mutex held by the low-priority meteorological task, which medium-priority tasks keep preempting; with priority inheritance the holder is boosted above the medium tasks and releases the lock">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534">the Pathfinder inversion, as a ladder</text>`
  // three priority tiers
  const tiers = [
    { name: 'HIGH — "bc dist" (the bus manager)', y: 52, color: '#dc2626', note: 'waits forever on the mutex' },
    { name: 'MEDIUM — the communications tasks', y: 122, color: '#d97706', note: 'keep the holder off the CPU' },
    { name: 'LOW — "ASI/MET" (the meteorological thread)', y: 192, color: '#16a34a', note: 'holds the mutex it cannot run to release' },
  ]
  tiers.forEach((tr) => {
    s += `<rect x="30" y="${tr.y}" width="400" height="46" rx="7" fill="${tr.color}" opacity="0.12"/>`
    s += `<rect x="30" y="${tr.y}" width="400" height="46" rx="7" fill="none" stroke="${tr.color}" stroke-width="1.5"/>`
    s += `<text x="44" y="${tr.y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="${tr.color}">${tr.name}</text>`
    s += `<text x="44" y="${tr.y + 36}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${tr.color}">${tr.note}</text>`
  })
  // the mutex edge from low to high
  s += `<line x1="330" y1="192" x2="330" y2="104" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr42b1)"/>`
  s += `<text x="338" y="140" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#dc2626">waits on the mutex</text>`
  s += `<line x1="310" y1="104" x2="310" y2="188" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#arr42b2)"/>`
  s += `<text x="196" y="158" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#16a34a">held by</text>`
  // medium preemption arrows onto the low tier
  s += `<line x1="230" y1="168" x2="230" y2="188" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr42b3)"/>`
  s += `<text x="130" y="286" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">preempted by — the inversion: HIGH effectively waits on MEDIUM</text>`
  // the fix box
  s += `<rect x="480" y="52" width="260" height="186" rx="9" fill="#16a34a" opacity="0.08"/>`
  s += `<rect x="480" y="52" width="260" height="186" rx="9" fill="none" stroke="#16a34a" stroke-width="1.6"/>`
  s += `<text x="610" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="#16a34a">the cure: PRIORITY INHERITANCE</text>`
  s += `<text x="610" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534">while it holds the lock, the LOW</text>`
  s += `<text x="610" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534">task inherits the waiter\u2019s HIGH</text>`
  s += `<text x="610" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534">priority — now above MEDIUM,</text>`
  s += `<text x="610" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534">it runs and releases; the resets</text>`
  s += `<text x="610" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534">stopped the day the flag flipped</text>`
  s += `<text x="610" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#0f766e">VxWorks mutexes take the flag at creation;</text>`
  s += `<text x="610" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#0f766e">Pathfinder\u2019s was FALSE — the uploaded patch set TRUE</text>`
  s += `<text x="${W / 2}" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#ea580c">1997: the theory (Sha-Rajkumar-Lehoczky 1990) was already on the shelf — the flag was just off</text>`
  s += `<defs>`
  s += `<marker id="arr42b1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>`
  s += `<marker id="arr42b2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>`
  s += `<marker id="arr42b3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#d97706"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

function os42SemaphoreDialSolSvg(): string {
  // S = 2, four waiters; the value walks 2→1→0→−1→−2, then two signals wake FIFO.
  const W = 760, H = 350
  const steps = [
    { label: 'open', who: '', val: 2, act: 'S = 2 — two permits' },
    { label: 'W1 wait', who: 'W1', val: 1, act: '1 ≥ 0: W1 enters' },
    { label: 'W2 wait', who: 'W2', val: 0, act: '0 ≥ 0: W2 enters' },
    { label: 'W3 wait', who: 'W3', val: -1, act: '−1 < 0: W3 BLOCKS' },
    { label: 'W4 wait', who: 'W4', val: -2, act: '−2 < 0: W4 BLOCKS' },
    { label: 'W1 signal', who: 'W1', val: -1, act: 'wakes the queue head: W3' },
    { label: 'W2 signal', who: 'W2', val: 0, act: 'wakes the queue head: W4' },
  ]
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The counting-semaphore census: S starts at 2, four waiters drive the value to negative 2, and two signals wake the queue head FIFO — W3 then W4">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534">the S = 2 census: four waiters, FIFO wakeup</text>`
  steps.forEach((st, i) => {
    const x = 20 + i * 106
    const neg = st.val < 0
    const wake = st.act.startsWith('wakes')
    const col = wake ? '#0f766e' : neg ? '#dc2626' : '#16a34a'
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="${col}" opacity="0.10"/>`
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="none" stroke="${col}" stroke-width="1.4"/>`
    s += `<text x="${x + 48}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#166534">${st.label}</text>`
    s += `<text x="${x + 48}" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="800" fill="${col}">${st.val}</text>`
    s += `<text x="${x + 48}" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d">${st.act}</text>`
    if (i < steps.length - 1) {
      s += `<line x1="${x + 98}" y1="88" x2="${x + 104}" y2="88" stroke="#65a30d" stroke-width="1.2" marker-end="url(#arr42as)"/>`
    }
  })
  // the waiter queue
  s += `<rect x="60" y="212" width="420" height="70" rx="9" fill="#dc2626" opacity="0.07"/>`
  s += `<rect x="60" y="212" width="420" height="70" rx="9" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 4"/>`
  s += `<text x="78" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#dc2626">the semaphore\u2019s wait queue (FIFO)</text>`
  ;[['W3', 240], ['W4', 330]].forEach(([w, wx]) => {
    s += `<rect x="${wx}" y="228" width="60" height="38" rx="6" fill="#dc2626" opacity="0.14"/>`
    s += `<rect x="${wx}" y="228" width="60" height="38" rx="6" fill="none" stroke="#dc2626" stroke-width="1.3"/>`
    s += `<text x="${Number(wx) + 30}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#dc2626">${w}</text>`
  })
  s += `<text x="510" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d">−2 counts the TWO waiters;</text>`
  s += `<text x="510" y="268" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d">nonnegative counts free permits</text>`
  s += `<text x="${W / 2}" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e">signals wake the HEAD of the queue — FIFO gives bounded waiting for free</text>`
  s += `<defs><marker id="arr42as" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#65a30d"/></marker></defs>`
  s += `</svg>`
  return s
}

// ==================== blocks42c ====================

export const blocks42c: Block[] = [
  { kind: 'heading', text: 'The Pathfinder Witness' },
  { kind: 'para', text: 'Every abstraction in this seat earns its keep by preventing a failure, but one production failure teaches more than the rest — because it happened with the CORRECT cure already implemented, merely switched off. In 1997, NASA\u2019s Mars Pathfinder landed on Mars carrying the Sojourner rover. Shortly after the rover began operating, its onboard computer started resetting itself — frequent, total computer resets, each re-initializing hardware and software including communications; the mission\u2019s science would have been lost if the pattern had held. The diagnosis became one of the most-read incident reports in systems engineering, and its mechanism is the seat\u2019s own vocabulary at work.' },
  { kind: 'para', text: 'The mechanism, pinned: the rover\u2019s high-priority **bc dist** task (the bus manager, distributing data on the spacecraft\u2019s information bus) needed a shared resource guarded by a mutex — a mutex currently held by the lower-priority **ASI/MET** task (the meteorological data thread). Between them sat the MEDIUM-priority communications tasks, which kept preempting the low-priority mutex holder: the holder could not run to RELEASE the lock, the high-priority waiter could not run without the lock, and the waits stacked until the watchdog task **bc sched** concluded the system was wedged and reset the box. This is **priority inversion** in its textbook form — a HIGH-priority task waits on a lock held by a LOW-priority task that a MEDIUM-priority task keeps preempting; the high task effectively waits on the medium one, inverting the entire priority scheme the scheduler so carefully maintains.' },
  { kind: 'figure', caption: 'The Pathfinder inversion as a ladder: HIGH (bc dist) waits on the mutex held by LOW (ASI/MET), which MEDIUM (the communications tasks) keeps preempting. The cure — priority inheritance — boosts the holder above MEDIUM while it holds the lock, so it runs and releases; the resets stopped when the flag was flipped.', svg: os42PathfinderLadderSvg() },
  { kind: 'para', text: 'The cure was already in the box. The rover ran the VxWorks real-time operating system, whose mutexes accept a **priority inheritance** flag at creation: ON, the low-priority holder temporarily inherits the priority of the highest-priority task blocked on it — the holder jumps above the medium tasks, runs to the release, and the inversion dissolves. Pathfinder\u2019s mutex had been created with the flag FALSE (the engineers had judged the bus task too time-critical to spend on inheritance — the account calls that judgment exactly wrong). The fix shipped as a short C program uploaded to the spacecraft that flipped the flag to TRUE; the resets stopped. The theory behind the cure was twenty years old by then — Sha, Rajkumar and Lehoczky\u2019s priority-inheritance protocols, IEEE Transactions on Computers, vol. 39, pp. 1175-1185, September 1990.' },
  { kind: 'callout', tone: 'historical', title: 'What the story actually teaches', text: 'Not "priorities are dangerous" — that synchronization tools carry POLICY inside them, and the policy must match the system\u2019s scheduling regime. A blocking tool on a priority scheduler invites inversion; the inheritance (or priority-ceiling) option exists precisely to restore the scheduler\u2019s intent across the lock boundary. The exam-grade lesson: when asked what priority inversion is, name all THREE tiers and the edge between them; when asked for the cure, say priority inheritance and one sentence of mechanism. And when a real system misbehaves only under load, remember that the JPL team found it by reproducing the failure on the lab replica with tracing enabled — diagnosis needs the trace, not the hunch.' },
  { kind: 'para', text: 'The story\u2019s afterlife is part of the pin. The JPL team reproduced the failure on the exact spacecraft replica in the lab only by running with VxWorks\u2019s event tracing enabled — hours of tracing, and the reset finally appeared early one morning with all but one engineer gone home; the trace showed the inversion sequence plainly. The account\u2019s engineering lessons have aged well: black-box diagnosis was impossible (the failure needed the trace); leaving the debugging interpreter aboard saved the mission (the fix shipped as an uploaded C program flipping the flag); and the initial instinct — \u201cthe bus task is too time-critical to pay for inheritance\u201d — was exactly backwards, because it is precisely the time-critical paths where correctness must outrun cost. Note what the fix did NOT do: nobody rewrote the tasks, rescheduled priorities by hand, or widened the watchdog. The policy flag was flipped, and the scheduler\u2019s intent held across the lock boundary.' },
  { kind: 'para', text: 'One more liveness vocabulary item, because the exam pairs it with inversion: the distinction between STRUCTURAL and POLICY failures. Deadlock is structural — the wait-for graph has closed, and no scheduler policy can rescue a cycle. Inversion (and starvation) is arithmetic — the tiers and the timing never sum up to progress, and a policy change alone cures it. A system can be free of cycles and still wedge: Pathfinder wedged with no cycle anywhere, only tiers and timing. When an exam question describes a hung system, the first diagnostic question is therefore: is there a cycle (deadlock) or a tier problem (inversion, starvation)? The cures live on different shelves, and chapter 5 stocks both.' },
  { kind: 'heading', text: 'Liveness: When Correct Tools Go Wrong' },
  { kind: 'para', text: 'The three requirements of seat 4.1 are guarantees about ENTRY; **liveness** is the umbrella term for the guarantees that a system\u2019s processes MAKE PROGRESS at all. The tools of this seat can fail liveness in two distinct ways, and the distinction matters because the cures differ. The first failure: a process waits INDEFINITELY for an event that never comes — a liveness failure by starvation or deadlock, violating the progress and bounded-waiting clauses. The second failure: the tool works correctly but the caller misuses it — and the misuse wedges the system. Both are named here because both recur in chapter 5; the preview is worth the vocabulary.' },
  { kind: 'para', text: 'The **deadlock** preview is two semaphores taken in opposite orders. P0 runs wait(A) then wait(B); P1 runs wait(B) then wait(A). Suppose P0 completes wait(A) (holding A, S_A now 0) and the scheduler interleaves P1\u2019s wait(B) (holding B). Now P0\u2019s wait(B) blocks — B is held — and P1\u2019s wait(A) blocks — A is held. Each waits for a signal() only the other can issue, and neither can issue it because each is blocked. The wait-for graph — processes as nodes, "waits for" as edges — has closed a cycle. Nobody moves; the event both need is held hostage by both. The five-philosopher census of seat 4.4 builds the same cycle with five chairs, and chapter 5 derives the four conditions that make such cycles possible and the algorithms that detect or prevent them.' },
  { kind: 'figure', caption: 'The deadlock preview. P0 holds A and waits for B; P1 holds B and waits for A — the dashed wait-for edges close a cycle. The solid edges are holds. Chapter 5 takes this picture seriously: the four conditions, the Banker\u2019s algorithm, detection and recovery.', svg: os42DeadlockCycleSvg() },
  { kind: 'para', text: 'The second liveness trap is subtler and more common in production: the tool is fine, the USAGE inverts it. A wait() without its matching signal() on the same semaphore leaks a permit — after enough iterations, every permit is gone and every caller blocks forever, a deadlock grown by attrition. A signal() without wait() mints permits the resource never had — the guard turns to fog. The monitor discipline of seat 4.3 exists precisely because these pairing bugs are so easy to write and so hard to find: it moves the acquire/release pair into the type, where the compiler enforces it. Keep both failures in mind as the ladder climbs — the next rung is not a better semaphore, it is a better WAY OF WRITING the same discipline.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE radar for this seat', text: 'The exam lines run straight through this seat: the memory-model census (strongly vs weakly ordered; what a barrier guarantees); the TAS/CAS semantics (what the call RETURNS — the old value — and what that return means); the bounded-waiting exit walk; the semaphore arithmetic (a negative S counts waiters; wait blocks on negative; signal wakes FIFO); binary versus counting; priority inversion\u2019s three tiers and its cure; and the two-lock reversal as the minimal deadlock. The Pathfinder story is the exam-grade witness for the inversion question — three task names, one flag, one fix.' },
  { kind: 'terms', items: [
    { term: 'memory model', def: 'the architecture\u2019s promise about when memory modifications become visible to other processors — strongly ordered (immediately visible) or weakly ordered (may not be).' },
    { term: 'memory barrier (fence)', def: 'an instruction forcing all prior loads and stores to complete before any subsequent load or store — the visibility cure for reordering.' },
    { term: 'test_and_set', def: 'an atomic primitive that stores true into a lock cell and returns the OLD value — one thread per episode sees false.' },
    { term: 'compare_and_swap (CAS)', def: 'an atomic primitive that swaps a new value in only if the cell still reads the expected value, returning the original — the verdict of every lock-free retry loop.' },
    { term: 'spinlock', def: 'a mutex whose acquire busy-waits — wasteful on one core, honest on multicore for brief holds.' },
    { term: 'semaphore', def: 'an integer S with atomic wait(S) (decrement; block if negative) and signal(S) (increment; wake one waiter) — Dijkstra\u2019s P and V, 1965.' },
    { term: 'counting / binary semaphore', def: 'a semaphore ranging over the domain (counting a finite resource) versus one restricted to 0 and 1 — the binary form equals a mutex in power.' },
    { term: 'priority inversion', def: 'a HIGH-priority task waiting on a lock held by a LOW-priority task that a MEDIUM-priority task keeps preempting — the high task effectively waits on the medium one.' },
    { term: 'priority inheritance', def: 'the cure: the lock holder temporarily inherits the highest waiter\u2019s priority, runs above the medium tier, and releases — the Pathfinder fix.' },
    { term: 'liveness', def: 'the family of properties ensuring processes make progress; its named failures here are deadlock and the indefinite wait — both violating progress and bounded waiting.' },
  ] },
  { kind: 'formula', name: 'The semaphore invariant', latex: 'S < 0 \\Rightarrow |S| = \\text{number of blocked waiters}', note: 'the negative magnitude counts the queue; the nonnegative value counts free permits — read any trace instantly.' },
  { kind: 'formula', name: 'The CAS verdict', latex: '\\text{returned} = \\text{expected} \\Rightarrow \\text{swap fired}', note: 'compare_and_swap returns the ORIGINAL value; equality with the expectation is the win condition of every lock-free loop.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'T0 and T1 both call test_and_set on a lock that currently reads false. What happens?', options: ['Both receive false and both enter — TAS is unreliable under contention', 'One atomic swap returns false (that thread enters); the other\u2019s swap returns true and it spins', 'The hardware serializes them so both see false in turn', 'The second call blocks in the kernel until the lock frees', 'The lock cell becomes undefined until released'], answer: 1, explain: 'The swap is atomic — read-old-value and write-true cannot be split — so exactly ONE of the two calls observes false and takes the lock; the other observes true and spins. "Both see false" contradicts atomicity; "serialized so both see false" is impossible because the FIRST swap already stored true; TAS is a pure user-space instruction, not a kernel blocking primitive; and the cell holds true (well-defined) until the holder exits.' },
    { q: 'On the pinned census, S = 2 with four waiters W1..W4 arriving in order. After W3 and W4 both call wait(S), the value of S is −2. What does the −2 count?', options: ['two free permits remaining', 'the two processes still INSIDE the guarded region', 'the two processes BLOCKED on the semaphore\u2019s queue', 'an error state — semaphores never go negative', 'the number of signal() calls needed to saturate'], answer: 2, explain: 'The invariant: when S is negative, its absolute value counts the blocked waiters — W3 and W4 are the queue\u2019s two occupants, while W1 and W2 are the two permit-holders (they consumed the nonnegative 2 and 1 states). "Free permits" is what a nonnegative S counts; "inside the region" conflates permit-holders with waiters; semaphores are DEFINED over negative values precisely to count the queue; and while two signals would drain the queue, −2 itself is the waiter census, not a saturation forecast.' },
    { q: 'Pathfinder\u2019s resets stopped after JPL uploaded a patch. What exactly did the patch change?', options: ['the scheduler\u2019s time slice', 'the meteorological task\u2019s priority to HIGH', 'the mutex\u2019s priority-inheritance flag from FALSE to TRUE', 'the watchdog\u2019s reset threshold', 'the bus manager\u2019s data rate'], answer: 2, explain: 'The cure was already implemented in VxWorks — mutexes take a priority-inheritance boolean at creation — and the offending mutex had been created with it FALSE. The uploaded C program flipped that flag to TRUE, enabling inheritance: the low-priority holder then ran at the high waiter\u2019s priority, above the medium tasks, and released promptly. Changing task priorities by hand treats the symptom; the watchdog threshold hides the failure; and the time slice or data rate are unrelated to the inversion\u2019s mechanism.' },
    { q: 'Which sequence produces the deadlock preview\u2019s cycle?', options: ['P0: wait(A), signal(A); P1: wait(A), signal(A)', 'P0: wait(A) then wait(B); P1: wait(B) then wait(A), interleaved so each holds one', 'P0: wait(S) twice with S = 2', 'P1 signals A before waiting on B', 'P0 and P1 both call wait(A) — a double wait on one semaphore'], answer: 1, explain: 'The cycle needs a HOLD and a WAIT in opposite directions: P0 holds A and waits for B while P1 holds B and waits for A — which only happens when the two locks are taken in opposite orders and the interleaving lets each complete its first wait. The shared single lock (option A) serializes harmlessly; wait(S) twice with S = 2 just consumes both permits; signaling before waiting never blocks; and a double wait by one process is a different (self-)deadlock, not the two-process cycle the preview walks.' },
    { q: 'A weakly ordered architecture can break Peterson\u2019s software protocol because…', options: ['the flags overflow after many iterations', 'loads and stores may be observed out of program order, so the peer can see the flag raised before the critical write lands', 'the turn variable requires 64 bits on modern CPUs', 'Peterson\u2019s algorithm assumes three or more processes', 'the protocol uses more memory than the cache holds'], answer: 1, explain: 'The protocol\u2019s correctness argument assumes program-order visibility: my peer must observe "flag raised" only after my preceding store is visible. A weakly ordered memory model permits stores (and loads) to complete out of order, so the peer\u2019s read can observe a reordered view — and both processes can conclude they may enter. The failure has nothing to do with flag widths, cache capacity, or process count (the two-process version is what fails); the cure is the memory barrier, which forces visibility order at the protocol\u2019s edges.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State what test_and_set(lock) returns and what it stores, and explain why "atomic" is the entire ballgame.', solution: ['Take the semantics: TAS returns the OLD value of lock and stores true — the read and the write are ONE indivisible step.', 'So, the returned old value is the whole verdict: false means "you are the one who took it"; true means "someone beat you to it".', 'Now, why atomicity is everything: if the read and write could be split, two threads could both read false (both "the taker") — the census\u2019s double-load disease applied to the lock itself.', 'Check against the witness: T0\u2019s swap and T1\u2019s swap cannot overlap, so exactly one false is ever issued per lock episode.', 'Hence mutual exclusion falls out of one indivisible instruction — the hardware did the hard part.'], answer: 'Returns the old value, stores true; atomicity guarantees exactly one false per episode.' },
      { q: 'A binary semaphore and a mutex: state the correspondence and one practical difference in intent.', solution: ['Take the structures: a binary semaphore takes values 0 and 1 with wait/signal; a mutex takes an available boolean with acquire/release.', 'So, map them: binary S = 1 is "available", S = 0 is "held"; wait = acquire, signal = release — the two tools have equal POWER.', 'Now, the intent difference: a mutex names OWNERSHIP — its holder is expected to release it (the Pathfinder story depends on the holder\u2019s identity for inheritance); a semaphore names AVAILABILITY — any passerby may signal it.', 'Check the consequence: the ownership notion is what lets priority inheritance attach to a mutex; a counting semaphore\u2019s signal may even come from a different thread than any waiter expects.', 'Hence: equal power, different contract — and the exam usually asks for exactly that sentence.'], answer: 'A binary semaphore equals a mutex in power; the mutex adds the ownership notion.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Walk the pinned semaphore census (S = 2; W1..W4 wait in order; then W1 and W2 signal) and give S and the queue contents after every operation.', solution: ['Take the open state: S = 2, queue empty — two free permits.', 'W1 waits: S 2 → 1 (nonnegative) — W1 enters holding a permit; queue empty.', 'W2 waits: S 1 → 0 — W2 enters; queue still empty.', 'W3 waits: S 0 → −1 (negative) — W3 BLOCKS, joins the queue; the queue now holds W3.', 'W4 waits: S −1 → −2 — W4 blocks behind W3; the queue holds W3, W4 (head to tail).', 'W1 signals: S −2 → −1; a waiter is queued, so wake the HEAD — W3 re-enters; the queue holds W4.', 'W2 signals: S −1 → 0; wake the head — W4 re-enters; the queue is empty, S = 0 with two holders again.', 'Check the invariant: the negative magnitudes (−1, −2) matched the queue lengths exactly; hence the census closes with S = 0 and no waiters — the same shape it opened with, two holders, two permits spoken for.'], answer: 'S: 2→1→0→−1→−2→−1→0; queue: empty→empty→W3→W3,W4→W4→empty.', figures: [{ caption: 'This census panel shows the exercise\u2019s trace: the dial from 2 to −2 and back to 0, with W3 and W4 queued mid-walk and woken FIFO — exactly the figure\u2019s walk the exercise re-prices.', svg: os42SemaphoreDialSolSvg() }] },
      { q: 'A thread executes CAS(value, 10, 12) on a cell that reads 11. State the return value, the cell\u2019s new value, and what the caller should do.', solution: ['Take the semantics: CAS reads the cell, compares with the expectation, swaps only on equality — and returns the ORIGINAL value either way.', 'So, the cell reads 11, the expectation is 10 — no match, no swap.', 'Now, the return: the original value 11 (NOT the expectation, NOT the intended new value) — equality of returned and expected would have meant success.', 'The cell\u2019s new value: unchanged — it still reads 11.', 'Hence the caller\u2019s move (the lock-free pattern): re-read the cell, recompute the intended update, and RETRY the CAS — the lost race is not an error, it is the loop\u2019s normal air.'], answer: 'Returns 11, cell stays 11; retry the read-compute-CAS loop.' },
      { q: 'Explain why the bounded-waiting TAS repair satisfies bounded waiting, and what property of the j-walk does the work.', solution: ['Take the failure the repair fixes: the naive TAS spin has no memory of WHO waited, so wins are arbitrary.', 'So, the repair adds waiting[i] flags and — the key piece — an EXIT walk instead of a plain release.', 'Now, the walk: the releaser starts at its own successor (j = (i+1) mod n) and circles the ring, skipping non-waiters, stopping at the first waiter to clear its flag and hand over the key.', 'Check the bound: a waiter at ring-distance k is reached within k skipped slots — at most ONE full turn of the ring — which IS the bound the third requirement demands.', 'Hence the walk\u2019s ring order is the work: it turns the implicit hardware arbitration into an explicit, deterministic queue — the same move the FIFO semaphore queue makes.'], answer: 'The releaser\u2019s ring walk reaches any waiter within one turn — the requirement\u2019s bound.', figures: [{ caption: 'This ring panel walks the exercise\u2019s answer: T0\u2019s exit starts the j-cycle at T1, finds waiting[1] true, and T1 inherits the key — one turn of the ring bounds every waiter\u2019s delay.', svg: os42JWalkRingSvg() }] },
      { q: 'Name the three tiers of priority inversion on Pathfinder, draw the two edges that make it pathological, and give the one-line mechanism of the cure.', solution: ['Take the tiers: HIGH — the bc dist bus manager, blocked; LOW — the ASI/MET meteorological thread, holding the mutex; MEDIUM — the communications tasks, preempting the holder.', 'So, the pathological edges: HIGH waits on the mutex LOW holds (a normal edge — waits happen), AND MEDIUM keeps LOW off the CPU (the edge that breaks the scheme).', 'Now, why it inverts: HIGH\u2019s progress depends on LOW\u2019s release, which depends on outrunning MEDIUM — but LOW is the lowest tier, so MEDIUM wins forever: HIGH effectively waits on MEDIUM.', 'Check the census\u2019s arithmetic: this is NOT deadlock — every tier could run; the wedge is purely priority arithmetic, which is why the watchdog (bc sched) reset the box instead of a deadlock detector firing.', 'Hence the cure in one line: while holding the lock, LOW inherits HIGH\u2019s priority — now above MEDIUM — runs to release, and the inversion dissolves.'], answer: 'HIGH bc dist / LOW ASI-MET / MEDIUM comms; the waits-on + preempted-by edges; inheritance boosts the holder above MEDIUM.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Design the witness: show an interleaving of P0\u2019s wait(A); wait(B) and P1\u2019s wait(B); wait(A) that deadlocks, and one that does not. What does the pair of walks teach about the word "interleaving"?', solution: ['Take the deadlocking walk: P0 completes wait(A) (holding A); THEN P1 completes wait(B) (holding B); now P0\u2019s wait(B) blocks (B held) and P1\u2019s wait(A) blocks (A held).', 'So, mark the cycle: P0 →waits→ B →held-by→ P1 →waits→ A →held-by→ P0 — closed; neither signal() can ever issue.', 'Now, the safe walk: P0 runs wait(A); wait(B) to completion BEFORE P1\u2019s wait(B) — P1 then blocks on B only until P0 finishes and signals; no cycle ever closes.', 'Check the lesson: same two statements, same locks, opposite fates — the deadlock is a property of the SCHEDULE, exactly like the census\u2019s lost update was a property of the schedule.', 'Hence the word that matters: interleaving — chapter 5\u2019s whole apparatus (the four conditions, the Banker\u2019s algorithm, detection) is the systematic study of which interleavings wedge, and how to forbid them.'], answer: 'A-hold-then-B-hold interleave cycles; full serialization of one thread first does not — deadlock is schedule-dependent.', figures: [{ caption: 'This wait-for panel marks the exercise\u2019s cycle: P0 holds A and waits for B while P1 holds B and waits for A — the dashed edges close the loop that the safe interleaving never lets form.', svg: os42DeadlockCycleSvg() }] },
      { q: 'A colleague proposes implementing wait(S)/signal(S) with a plain TAS lock guarding a counter and a sleep list. Walk the design, name what it gets right, and identify the subtle bug class it must avoid.', solution: ['Take the shape: S\u2019s decrement, the negativity test and the enqueue all happen inside a TAS-protected region; a releasing thread does the mirror — lock, increment, dequeue-and-wake, unlock.', 'So, what it gets right: every read-modify-write on S is now atomic (the lock covers the census\u2019s window), the sleep list implements block()/wakeup() without busy waiting, and FIFO ordering of the list gives bounded waiting.', 'Now, the subtle bug class: the WAKE-AND-RECHECK race — a woken thread must re-test the condition (the semaphore\u2019s sign) AFTER reacquiring the lock, because between its dequeue and its resume another thread may have consumed the newly freed permit.', 'Check the consequence: a wake-up that blindly proceeds without rechecking produces "spurious success" — a thread inside the guarded region with no permit — the exact disease the monitor\u2019s Mesa recheck (next seat) formalizes.', 'Hence the design is sound ONLY with the recheck discipline: wake is a hint, the condition is the truth — the sentence this whole chapter is building toward.'], answer: 'Lock-guarded counter plus sleep list works; the wake-then-recheck discipline is the subtlety.' },
      { q: 'On a multicore system, a critical section lasts 40 microseconds; a context switch costs 8 microseconds on each side (16 total). Compare spin-waiting versus blocking for a single contending waiter, and state the boundary the arithmetic suggests.', solution: ['Take the two columns. SPIN: the waiter burns CPU cycles on another core while the holder runs — total wasted CPU ≈ the hold time (40 microseconds of spinning).', 'So, blocking: the waiter sleeps (two context switches ≈ 16 microseconds of overhead) and consumes no CPU while asleep.', 'Now, compare: for THIS hold time, spinning wastes 40 microseconds of CPU but the waiter resumes INSTANTLY at release (no 16-microsecond re-entry cost); blocking wastes only 16 but delays resumption.', 'Check the crossover: spin wins when the expected wait is shorter than the context-switch round trip (here ~16 microseconds); blocking wins when waits routinely exceed it. With a 40-microsecond hold, blocking is the honest choice — the waiter\u2019s spin would cost 2.5 context-switch equivalents.', 'Hence the boundary rule the census prices: spin for very short holds, block for long ones — and design the data so holds stay short.'], answer: 'Spin ≈ 40 µs of CPU vs blocking ≈ 16 µs of overhead — beyond ~16 µs of expected wait, block.', figures: [{ caption: 'This ladder panel frames the exercise\u2019s arithmetic: the three-tier priority story is the blocking tool\u2019s dark side on priority schedulers — the same blocking choice this exercise prices has a POLICY cost the spin avoids but the fairness needs.', svg: os42PathfinderLadderSvg() }] },
    ] },
  ] },
]
