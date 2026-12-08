import type { Block } from '../../../src/data/library/types'

// ==================== seat 4.4, part b ====================

function os44PhilosopherTableSvg(): string {
  // The five-cycle deadlock witness + the asymmetric cure beside it.
  const W = 760, H = 380
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The dining philosophers: on the left all five grab their left chopstick and the wait-for graph closes into a five-cycle — deadlock; on the right the asymmetric order lets even-numbered philosophers grab right first, breaking the cycle">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">five philosophers, five chopsticks, two fates</text>`
  // LEFT: the deadlock table
  const cxL = 210, cyL = 200, r = 108
  s += `<text x="${cxL}" y="60" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">all grab LEFT → the five-cycle</text>`
  s += `<circle cx="${cxL}" cy="${cyL}" r="${r}" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 5"/>`
  for (let i = 0; i < 5; i++) {
    const ang = (-90 + i * 72) * Math.PI / 180
    const px = cxL + r * Math.cos(ang), py = cyL + r * Math.sin(ang)
    s += `<circle cx="${px}" cy="${py}" r="20" fill="#dc2626" opacity="0.13"/>`
    s += `<circle cx="${px}" cy="${py}" r="20" fill="none" stroke="#dc2626" stroke-width="1.5"/>`
    s += `<text x="${px}" y="${py + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P${i}</text>`
    // the chopstick between Pi and P(i+1)
    const ang2 = (-90 + (i + 0.5) * 72) * Math.PI / 180
    const sx = cxL + (r - 34) * Math.cos(ang2), sy = cyL + (r - 34) * Math.sin(ang2)
    s += `<rect x="${sx - 9}" y="${sy - 3}" width="18" height="6" rx="3" fill="#d97706" opacity="0.7" transform="rotate(${(i + 0.5) * 72} ${sx} ${sy})"/>`
  }
  s += `<text x="${cxL}" y="${cyL + 6}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">5 held, 5 waiting</text>`
  s += `<text x="${cxL}" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">each waits for the right chopstick</text>`
  s += `<text x="${cxL}" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">held by the left neighbor — the cycle closes</text>`
  // RIGHT: the asymmetric cure
  const cxR = 550, cyR = 200
  s += `<text x="${cxR}" y="60" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">odd/even order → the cycle cannot close</text>`
  s += `<circle cx="${cxR}" cy="${cyR}" r="${r}" fill="none" stroke="#16a34a" stroke-width="1.5"/>`
  for (let i = 0; i < 5; i++) {
    const ang = (-90 + i * 72) * Math.PI / 180
    const px = cxR + r * Math.cos(ang), py = cyR + r * Math.sin(ang)
    const even = i % 2 === 0
    s += `<circle cx="${px}" cy="${py}" r="20" fill="${even ? '#0d9488' : '#16a34a'}" opacity="0.13"/>`
    s += `<circle cx="${px}" cy="${py}" r="20" fill="none" stroke="${even ? '#0d9488' : '#16a34a'}" stroke-width="1.5"/>`
    s += `<text x="${px}" y="${py + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="${even ? '#0f766e' : '#16a34a'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">P${i}</text>`
    s += `<text x="${px}" y="${py + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${even ? '#0f766e' : '#16a34a'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${even ? 'right first' : 'left first'}</text>`
    const ang2 = (-90 + (i + 0.5) * 72) * Math.PI / 180
    const sx = cxR + (r - 34) * Math.cos(ang2), sy = cyR + (r - 34) * Math.sin(ang2)
    s += `<rect x="${sx - 9}" y="${sy - 3}" width="18" height="6" rx="3" fill="${i === 0 ? '#ea580c' : '#d97706'}" opacity="0.75" transform="rotate(${(i + 0.5) * 72} ${sx} ${sy})"/>`
  }
  s += `<text x="${cxR}" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">P0 and P2 grab in opposite senses around</text>`
  s += `<text x="${cxR}" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">their shared chopstick — one of them always wins it</text>`
  s += `</svg>`
  return s
}

function os44TripleLedgerSvg(): string {
  // The full nine-step semaphore-triple walk ledger.
  const W = 760, H = 400
  const rows = [
    { who: 'open', e: 8, f: 0, m: 1, note: '8 slots empty, none filled, guard open' },
    { who: 'P1 places', e: 7, f: 1, m: 1, note: 'mutex squeezed 1→0→1 inside the step' },
    { who: 'P2 places', e: 6, f: 2, m: 1, note: 'empty + full stays 8 — the partition invariant' },
    { who: 'P3 places', e: 5, f: 3, m: 1, note: 'guard open between placements' },
    { who: 'P4 places', e: 4, f: 4, m: 1, note: 'half full' },
    { who: 'P5 places', e: 3, f: 5, m: 1, note: 'the mid-walk census (3, 5, 1)' },
    { who: 'C1 consumes', e: 4, f: 4, m: 1, note: 'the accounting mirrors: full down, empty up' },
    { who: 'C2 consumes', e: 5, f: 3, m: 1, note: 'a consumer never touches empty before full' },
    { who: 'C3 consumes', e: 6, f: 2, m: 1, note: 'final census (6, 2, 1)' },
  ]
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The nine-step semaphore-triple ledger: empty walks 8 to 3 and back to 6, full walks 0 to 5 and back to 2, and mutex is 1 at every row boundary — the guard squeezed and released inside each step">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the (empty, full, mutex) ledger, step by step</text>`
  s += `<text x="40" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">step</text>`
  s += `<text x="230" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">empty</text>`
  s += `<text x="330" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">full</text>`
  s += `<text x="430" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">mutex</text>`
  s += `<text x="540" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">note</text>`
  rows.forEach((r, i) => {
    const y = 70 + i * 34
    s += `<rect x="16" y="${y}" width="728" height="29" fill="#ffffff" opacity="${i % 2 === 0 ? '0.5' : '0.2'}"/>`
    s += `<text x="40" y="${y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="${i === 0 ? '700' : '500'}" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.who}</text>`
    s += `<text x="230" y="${y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.e}</text>`
    s += `<text x="330" y="${y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.f}</text>`
    s += `<text x="430" y="${y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="${r.m === 0 ? '#dc2626' : '#d97706'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.m}</text>`
    s += `<text x="540" y="${y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.note}</text>`
  })
  s += `<text x="${W / 2}" y="${70 + 9 * 34 + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">the invariant holds on every row: empty + full = 8, mutex = 1 at every boundary</text>`
  s += `</svg>`
  return s
}

function os44ReadersGateSvg(): string {
  // Reader counter + wrt gate; W1 queued; first-in/last-out edges highlighted.
  const W = 760, H = 340
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The readers-writers gate: three readers raise the shared readcount 0 to 3 and the first reader closes the wrt gate to writers; W1 waits at the gate; the last reader out signals wrt and W1 writes alone">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the readers-writers gate</text>`
  // readcount dial
  s += `<rect x="40" y="58" width="180" height="120" rx="9" fill="#0d9488" opacity="0.08"/>`
  s += `<rect x="40" y="58" width="180" height="120" rx="9" fill="none" stroke="#0d9488" stroke-width="1.5"/>`
  s += `<text x="130" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">readcount (shared!)</text>`
  ;[0, 1, 2, 3].forEach((v, i) => {
    s += `<circle cx="${70 + i * 40}" cy="118" r="14" fill="${i <= 3 && i > 0 ? '#0d9488' : '#5eead4'}" opacity="${i === 0 ? '0.4' : '0.55'}"/>`
    s += `<text x="${70 + i * 40}" y="123" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="${i === 0 ? '#0f766e' : '#ffffff'}">${v}</text>`
  })
  s += `<text x="130" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">0 → 1 → 2 → 3 as R1, R2, R3 enter</text>`
  // wrt gate
  s += `<rect x="280" y="58" width="170" height="120" rx="9" fill="#16a34a" opacity="0.08"/>`
  s += `<rect x="280" y="58" width="170" height="120" rx="9" fill="none" stroke="#16a34a" stroke-width="1.5"/>`
  s += `<text x="365" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">wrt — the writer gate</text>`
  s += `<text x="365" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">1 → 0 (R1 first-in)</text>`
  s += `<text x="365" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">R2, R3 walk past on readcount &gt; 0</text>`
  s += `<text x="365" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">0 → 1 (the LAST reader out)</text>`
  // W1 waiting
  s += `<rect x="510" y="58" width="210" height="120" rx="9" fill="#dc2626" opacity="0.07"/>`
  s += `<rect x="510" y="58" width="210" height="120" rx="9" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>`
  s += `<text x="615" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">W1 — arrives mid-walk</text>`
  s += `<rect x="540" y="100" width="150" height="46" rx="7" fill="#dc2626" opacity="0.14"/>`
  s += `<text x="615" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">waits on wrt (= 0)</text>`
  s += `<text x="615" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">then writes ALONE, then exits</text>`
  // the race box
  s += `<rect x="40" y="200" width="680" height="104" rx="9" fill="#ffedd5" opacity="0.5"/>`
  s += `<rect x="40" y="200" width="680" height="104" rx="9" fill="none" stroke="#d97706" stroke-width="1.5"/>`
  s += `<text x="380" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">the reader-count race: readcount is itself a shared variable</text>`
  s += `<text x="380" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the first-in test (readcount++ == 1 → wait on wrt) and the last-out test (readcount-- == 0 → signal wrt)</text>`
  s += `<text x="380" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">are read-modify-writes — they need their own mutex, or two readers can both see 0 and both miss the gate</text>`
  s += `<text x="380" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">the solution\u2019s own honesty: the guard needs guarding</text>`
  s += `<text x="${W / 2}" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">census triple after W1 exits: (readcount, mutex, wrt) = (0, 1, 1) — quiet again</text>`
  s += `</svg>`
  return s
}

// ==================== blocks44b ====================

export const blocks44b: Block[] = [
  { kind: 'heading', text: 'The Buffer, Solved Again: the Monitor Version' },
  { kind: 'para', text: 'Seat 4.3 already solved this problem in its own vocabulary, and the honest comparison is part of the apprenticeship \u2014 the same skeleton in two tools’ clothes. The monitor version carries ONE piece of state the conditions read (a freeSlots count, or equivalently an item count), TWO condition variables (notFull for producers, notEmpty for consumers \u2014 the per-reason rule), and procedures insert(item) and remove(). The producer\u2019s procedure: while (freeSlots == 0) notFull.wait(); place the item; decrement freeSlots; notEmpty.signal(); \u2014 and the type’s law carries the exclusion that the semaphore version spends its mutex on. The consumer mirrors: while (freeSlots == capacity) notEmpty.wait(); remove; increment freeSlots; notFull.signal().' },
  { kind: 'para', text: 'The census’s terms: what the semaphore version calls empty, the monitor calls the freeSlots the notFull condition reads; what it calls full, the notEmpty condition reads; and what it calls mutex, the monitor’s own one-active law IS. The partition invariant (empty + full = capacity) survives as the arithmetic between the count and the buffer’s truth, but nothing is LEFT TO THE PROGRAMMER \u2014 no ordering trap exists because there is no explicit mutex to misorder; the wait-inside-the-guard deadlock cannot be written because wait() releases by law. The comparison’s verdict, priced honestly: the semaphore version is the EXAM’S arithmetic (three dials, an invariant, an ordering question \u2014 all gradeable) and remains the portable answer across languages without monitors; the monitor version is the CRAFT’s answer (one field, two conditions, zero explicit guards). Learn both; the seat 4.3 census showed the walk, and this census showed the dials \u2014 they are the same walk in different units.' },
  { kind: 'callout', tone: 'insight', title: 'The translation dictionary', text: 'The two solutions intertranslate mechanically, and the dictionary is worth memorizing as the exam’s synthesis tool. empty \u2194 the notFull condition’s freeSlots; full \u2194 the notEmpty condition’s item count; mutex \u2194 the one-active law; wait(outside the guard) \u2194 x.wait() (the release is built in); the ordering discipline \u2194 compiled away. Every semaphore solution to every classic has a monitor shadow \u2014 and translating between them is how you check a solution’s honesty: if the translation requires extra state or a second guard, the original was carrying hidden assumptions.' },
  { kind: 'heading', text: 'The Readers-Writers, Solved' },
  { kind: 'para', text: 'The problem: one shared data object; any number of READERS may consult it simultaneously, but a WRITER needs it ALONE — no reader mid-read, no other writer. The resource rule is asymmetric, and the solution\u2019s asymmetry is the lesson. Two tools do the work: **wrt**, a binary semaphore guarding the object itself (writers wait on it; the FIRST reader locks it), and **readcount**, an integer tracking how many readers are currently inside. The reader\u2019s protocol: wait(mutex) — guard the counter; increment readcount; if this made readcount == 1, wait(wrt) — the FIRST reader in closes the door on writers; signal(mutex); read. Exiting: wait(mutex); decrement readcount; if readcount == 0, signal(wrt) — the LAST reader out opens the door; signal(mutex).' },
  { kind: 'para', text: 'The pinned census, walked: at open the triple is (readcount, mutex, wrt) = (0, 1, 1). R1 enters: readcount 0 → 1 — the first-in test fires and wrt drops 1 → 0 (the object is closed to writers). R2 enters: readcount → 2, and — the design\u2019s point — wrt is UNTOUCHED: R2\u2019s first-in test fails (readcount was already positive), so R2 walks straight in. R3 enters: readcount → 3. W1 arrives mid-walk and waits on wrt — which reads 0, held by R1\u2019s first-in. The three readers finish; each decrements, and the LAST one out (readcount 1 → 0) fires the last-out test and signals wrt: W1 wakes, writes ALONE, exits. The census triple after W1 exits: **(0, 1, 1)** — quiet again.' },
  { kind: 'figure', caption: 'The readers-writers gate. The readcount dial climbs 0 → 3 as R1, R2, R3 enter (only R1\u2019s first-in closes wrt), W1 waits at the gate, and the last reader\u2019s last-out signals it open. The lower panel names the census\u2019s own honesty: readcount is itself shared and needs its mutex.', svg: os44ReadersGateSvg() },
  { kind: 'para', text: 'The census\u2019s own honesty is the seat\u2019s best-camouflaged lesson: **readcount is itself a shared variable** — incremented and tested by every entering reader — so the counter\u2019s read-modify-write is exactly the seat 4.1 census\u2019s disease. Without the mutex around it, two readers could both see readcount = 0 and BOTH wait on wrt (the object locks with no reader inside — deadlock by attrition), or interleave so no one takes the first-in branch while a writer slips past. The guard needs guarding: the solution\u2019s mutex exists not for the DATA (wrt does that) but for the COUNTER that implements the first-in/last-out logic. This recursion — shared metadata needing its own smaller guard — is one of the most common structures in real systems, and the exam\u2019s favorite "why is mutex here?" question.' },
  { kind: 'para', text: 'Now the honest cost, the one the title promises: the solution as written gives readers PRIORITY, and writers pay for it. Walk the starvation: W1 waits on wrt; while it waits, R4 arrives, sees readcount > 0 (R1..R3 still inside), and ENTERS — no wait at all; R5, R6 follow. As long as readers keep arriving at a rate faster than they finish, readcount never reaches 0, the last-out signal never fires, and W1 waits forever — bounded waiting violated for the writer, starvation as a service. The reference census names the variants honestly: the writer-preference design adds a second gate (a binary semaphore the writer takes FIRST, blocking new readers behind it) so an arriving writer stops the reader inflow; real systems pick a side of this trade — reader-priority for read-heavy caches, writer-priority for consistency-critical stores, and the fully-fair designs queue both classes explicitly.' },
  { kind: 'example', title: 'Illustration 1. The readers gate re-censused with the preference variant', steps: ['Take the writer-preference walk: (readcount, wrt, request) = (0, 1, 1) at open; R1, R2 arrive (readcount 2, wrt 0); W1 arrives and takes the request gate (request 0).', 'So, R3 arrives and must pass the request gate \u2014 BLOCKED behind W1 (the inflow stops); R1 and R2 finish (readcount 0), the last-out signals wrt.', 'Now, W1 wakes, writes alone (readcount stays 0), exits, releases wrt AND the request gate \u2014 R3 passes, readcount 1, takes wrt (first-in), reads.', 'Check the bound: W1\u2019s delay was exactly the drain of the readers INSIDE at its arrival \u2014 two readers’ service time, not the unbounded inflow the reader-priority walk suffered.', 'Hence the variant’s price, made visible: R3 waited behind a writer it never needed to wait for \u2014 the starvation trade, moved from the writer to the reader.'], answer: 'The gate bounds W1\u2019s delay to the in-house drain; R3 pays by queueing behind a writer.' },
  { kind: 'heading', text: 'The Dining Philosophers, Solved' },
  { kind: 'para', text: 'The problem, stated with its teaching intent visible: five philosophers sit around a table with five chopsticks placed between adjacent plates; each philosopher alternates thinking and eating, and eating requires BOTH neighboring chopsticks simultaneously. The problem is Dijkstra\u2019s — the same mind as the semaphore — and it was designed as a TEACHING TOY for resource allocation, not a restaurant simulation: the chopsticks are any exclusive resources acquired pairwise, the philosophers are any processes that hold one resource while requesting another, and the table\u2019s ring topology is why the failure below is so clean.' },
  { kind: 'para', text: 'The naive protocol — each philosopher grabs the left chopstick, then the right — walks straight into the seat\u2019s deadlock witness. Run the schedule: P0 grabs left; P1 grabs left; P2, P3, P4 grab left. Now the table\u2019s state: five chopsticks held, five philosophers each waiting for the RIGHT chopstick — which is held by the left neighbor, who is waiting too. The wait-for graph is a five-cycle: every philosopher waits for an event (a neighbor\u2019s release) that the neighbor\u2019s own waiting prevents. Nobody moves; nobody eats; the census\u2019s word for it is deadlock, and the five-cycle is its canonical image. Note the cruelty of the schedule: each philosopher SUCCEEDED at the first grab — the failure is not one philosopher\u2019s error but the ORDER of five correct-looking halves.' },
  { kind: 'figure', caption: 'The dining philosophers. Left: all five grab left simultaneously — five chopsticks held, five waiters, the wait-for graph closes into a five-cycle. Right: the asymmetric cure — even-numbered philosophers grab right-first, odd grab left-first — so no wrap-around ordering can close the cycle.', svg: os44PhilosopherTableSvg() },
  { kind: 'para', text: 'The three cures, pinned, each attacking a different joint of the cycle. (a) **Cap the table at four**: allow at most four philosophers to hold a chopstick at once — with four seated and five chopsticks, at least one philosopher\u2019s pair must be complete (the pigeonhole: four left-grabs leave at least one chopstick free, and THAT chopstick\u2019s right-owner can complete their pair). The deadlock\u2019s necessary condition — everyone holding while waiting — becomes unreachable. (b) **The monitor\u2019s both-or-none**: a pickup(i) procedure (seat 4.3\u2019s toolkit) that tests BOTH chopsticks and eats only if available[i] AND available[(i+1) % 5] — a philosopher never holds one while waiting for the other, so the hold-and-wait edge never forms. (c) **The asymmetric order**: odd-numbered philosophers grab left-then-right, even-numbered grab right-then-left — around the shared chopstick between P0 and P1, the two neighbors grab in OPPOSITE senses, so one of them always completes; the ring cannot close because the ordering is no longer uniform. Chapter 5 will name the underlying conditions; here the three cures are the preview.' },
  { kind: 'para', text: 'The honest framing to close the classic: the philosophers\u2019 lesson is not how to run a dinner party but what a deadlock LOOKS LIKE from inside — five correct processes, five correct tool uses, one wedged system, and the cause invisible in any single process\u2019s code. Every cure removes one edge from the cycle\u2019s formation: the cap removes the population, the monitor removes the hold-and-wait, the asymmetry removes the uniform order. When chapter 5 derives the four necessary conditions (mutual exclusion, hold-and-wait, no preemption, circular wait), you will recognize each cure as the removal of a condition — the toy was the theory\u2019s first sketch.' },
]