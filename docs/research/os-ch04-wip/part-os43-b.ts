import type { Block } from '../../../src/data/library/types'

// ==================== seat 4.3, part b ====================

function os43WalkLedgerSvg(): string {
  const W = 760, H = 344
  const HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const rows = [
    { state: '1. open', free: 6, who: 'P1 enters alone', note: 'the monitor law: no one else in' },
    { state: '2. P1 produces x6', free: 0, who: 'P1 exits', note: 'buffer FULL; 6 slots filled' },
    { state: '3. P2 arrives', free: 0, who: 'P2 calls notFull.wait()', note: 'suspends; the monitor OPENS' },
    { state: '4. C1 consumes', free: 1, who: 'C1 signals notFull, exits', note: '1 slot freed; P2 re-competes' },
    { state: '5. P2 resumes', free: 1, who: 'P2 RECHECKS (while loop)', note: 'the Mesa recheck law' },
    { state: '6. P2 produces, exits', free: 0, who: 'buffer FULL again', note: 'final census: 0 free, 8 full' },
  ]
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The monitor walk ledger: an 8-slot buffer starts with 6 free, P1 fills all six and exits, P2 waits on the notFull condition queue, C1 consumes one and signals, P2 rechecks and produces, ending with the buffer full">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the monitor walk: an 8-slot bounded buffer inside one monitor</text>`
  s += `<text x="30" y="56" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">state</text>`
  s += `<text x="200" y="56" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">free slots</text>`
  s += `<text x="316" y="56" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">who acts</text>`
  s += `<text x="548" y="56" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the law at work</text>`
  rows.forEach((r, i) => {
    const y = 66 + i * 42
    s += `<rect x="16" y="${y}" width="728" height="36" fill="#ffffff" opacity="${i % 2 === 0 ? '0.5' : '0.2'}"/>`
    s += `<text x="30" y="${y + 22}" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.state}</text>`
    const fc = r.free === 0 ? '#dc2626' : '#16a34a'
    s += `<g transform="translate(200 ${y + 6})">`
    for (let k = 0; k < 8; k++) {
      const filled = k < (8 - r.free)
      s += `<rect x="${k * 13}" y="0" width="10" height="24" rx="2" fill="${filled ? fc : '#5eead4'}" opacity="${filled ? '0.55' : '0.5'}"/>`
    }
    s += `</g>`
    s += `<text x="316" y="${y + 22}" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="${i === 2 ? '#dc2626' : '#166534'}" font-weight="${i === 2 || i === 4 ? '700' : '400'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.who}</text>`
    s += `<text x="548" y="${y + 22}" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r.note}</text>`
  })
  s += `<text x="${W / 2}" y="330" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">the recheck in step 5 is the Mesa law — a signal is a hint, the while loop is the truth</text>`
  s += `</svg>`
  return s
}

function os43JavaEchoSvg(): string {
  const W = 760, H = 288
  const HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Every Java object carries a monitor: the object's lock and wait set, with synchronized methods guarded by the lock and wait, notify and notifyAll as the condition operations">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the Java echo: every object already is a monitor</text>`
  s += `<rect x="60" y="60" width="300" height="180" rx="10" fill="#16a34a" opacity="0.08"/>`
  s += `<rect x="60" y="60" width="300" height="180" rx="10" fill="none" stroke="#16a34a" stroke-width="1.7"/>`
  s += `<text x="210" y="88" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">a Java object</text>`
  s += `<rect x="84" y="102" width="252" height="52" rx="7" fill="#ea580c" opacity="0.12"/>`
  s += `<rect x="84" y="102" width="252" height="52" rx="7" fill="none" stroke="#ea580c" stroke-width="1.4"/>`
  s += `<text x="210" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">its lock (the monitor\u2019s mutex)</text>`
  s += `<text x="210" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">guarded by every synchronized method</text>`
  s += `<rect x="84" y="166" width="252" height="52" rx="7" fill="#0d9488" opacity="0.12"/>`
  s += `<rect x="84" y="166" width="252" height="52" rx="7" fill="none" stroke="#0d9488" stroke-width="1.4"/>`
  s += `<text x="210" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">its wait set (the condition queue)</text>`
  s += `<text x="210" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait() parks here, notify() wakes one</text>`
  const calls = [
    { y: 66, color: '#16a34a', name: 'synchronized', note: 'the compiler inserts the guard' },
    { y: 138, color: '#0f766e', name: 'wait()', note: 'release the lock, park, recheck later' },
    { y: 210, color: '#ea580c', name: 'notify() / notifyAll()', note: 'wake ONE / ALL parked threads' },
  ]
  calls.forEach((c) => {
    s += `<rect x="430" y="${c.y}" width="300" height="56" rx="8" fill="${c.color}" opacity="0.10"/>`
    s += `<rect x="430" y="${c.y}" width="300" height="56" rx="8" fill="none" stroke="${c.color}" stroke-width="1.4"/>`
    s += `<text x="446" y="${c.y + 24}" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.name}</text>`
    s += `<text x="446" y="${c.y + 42}" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.note}</text>`
  })
  s += `<text x="215" y="268" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">Java chose Mesa — the recheck is always</text>`
  s += `</svg>`
  return s
}

function os43DisciplinesPanelSvg(): string {
  const W = 760, H = 330
  const HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The two signaling disciplines: signal-and-wait suspends the signaler until the resumed process leaves or waits again; signal-and-continue lets the signaler proceed and the resumed process rechecks in a while loop">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">two disciplines for one signal</text>`
  s += `<text x="30" y="60" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#16a34a" paint-order="stroke" stroke="#ffffff" stroke-width="3">signal-and-wait (Hoare)</text>`
  s += `<rect x="30" y="72" width="700" height="86" rx="8" fill="#16a34a" opacity="0.07"/>`
  s += `<rect x="30" y="72" width="700" height="86" rx="8" fill="none" stroke="#16a34a" stroke-width="1.3"/>`
  ;(([['signaler runs', 44, 128, '#16a34a'], ['x.signal()', 190, 108, '#ea580c'], ['signaler SUSPENDS', 316, 148, '#dc2626'], ['resumed process runs', 482, 148, '#16a34a'], ['signaler resumes', 648, 76, '#16a34a']] as [string, number, number, string][])).forEach(([t, x, w, c], i) => {
    s += `<rect x="${x}" y="92" width="${w}" height="40" rx="6" fill="${c}" opacity="0.14"/>`
    s += `<rect x="${x}" y="92" width="${w}" height="40" rx="6" fill="none" stroke="${c}" stroke-width="1.3"/>`
    s += `<text x="${x + w / 2}" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="${c}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${t}</text>`
  })
  s += `<text x="30" y="150" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the condition HOLDS at the instant of resume — no recheck needed</text>`
  s += `<text x="30" y="196" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#0d9488" paint-order="stroke" stroke="#ffffff" stroke-width="3">signal-and-continue (Brinch Hansen / Mesa)</text>`
  s += `<rect x="30" y="208" width="700" height="86" rx="8" fill="#0d9488" opacity="0.07"/>`
  s += `<rect x="30" y="208" width="700" height="86" rx="8" fill="none" stroke="#0d9488" stroke-width="1.3"/>`
  ;(([['signaler runs', 44, 128, '#0d9488'], ['x.signal()', 190, 108, '#ea580c'], ['signaler CONTINUES', 316, 148, '#16a34a'], ['resumed LATER', 482, 120, '#0d9488'], ['WHILE recheck', 620, 110, '#dc2626']] as [string, number, number, string][])).forEach(([t, x, w, c], i) => {
    s += `<rect x="${x}" y="228" width="${w}" height="40" rx="6" fill="${c}" opacity="0.14"/>`
    s += `<rect x="${x}" y="228" width="${w}" height="40" rx="6" fill="none" stroke="${c}" stroke-width="1.3"/>`
    s += `<text x="${x + w / 2}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="${c}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${t}</text>`
  })
  s += `<text x="30" y="286" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">the condition may be CONSUMED between signal and resume — the while-loop recheck is the law</text>`
  s += `<text x="${W / 2}" y="316" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">Hoare is elegant and costly; Mesa is practical — and every real language chose Mesa</text>`
  s += `</svg>`
  return s
}

// ==================== blocks43b ====================

export const blocks43b: Block[] = [
  { kind: 'heading', text: 'The Two Disciplines' },
  { kind: 'para', text: 'x.signal() wakes one suspended process — but WHO runs next, the signaler or the signaled? The question splits the monitor family in two, and the split is worth knowing precisely because every real language answered it the same way. **Signal-and-wait** (Hoare\u2019s formulation): at the moment of the signal, the SIGNALER suspends and the signaled process runs immediately — so the condition the signaler just announced HOLDS, exactly, at the instant of resume. **Signal-and-continue** (Brinch Hansen\u2019s practice, and the Mesa language\u2019s): the signaler CONTINUES running; the signaled process is moved back toward the entrance and resumes only later — and between the signal and the resume, any number of other processes may have entered and CONSUMED the condition.' },
  { kind: 'figure', caption: 'The two disciplines side by side. Signal-and-wait (Hoare) suspends the signaler so the resumed process finds the condition true; signal-and-continue (Brinch Hansen / Mesa) keeps the signaler inside and hands the resumed process a possibility, not a promise — hence the while-loop recheck.', svg: os43DisciplinesPanelSvg() },
  { kind: 'para', text: 'The practical consequence is the seat\u2019s sharpest sentence: under signal-and-continue, the resumed process MUST RECHECK the condition in a while loop — never an if. The signal is a HINT that the condition may now hold; the while loop is the only way to make it a PROMISE. Write `if (buffer is full) notFull.wait()` and a Mesa monitor can resume you into a buffer that filled again while you were parked — you would produce into a full buffer, and the census\u2019s disease returns wearing a monitor\u2019s clothes. Write `while (buffer is full) notFull.wait()` and the resumption re-tests before acting: safe under any interleaving between signal and resume.' },
  { kind: 'para', text: 'Why did every real system choose Mesa? Because signal-and-wait\u2019s elegance costs a context switch per signal (the signaler parks, runs zero code, resumes later) and forces the implementation to maintain the condition-true-at-resume guarantee — extra machinery in the hot path. Signal-and-continue costs the programmer one while loop and gives the implementation the freedom to run the signaler to completion; the trade is disciplined code for fast code, and fast code won. Hoare\u2019s discipline survives in the literature and in the exam\u2019s compare-the-two questions; Mesa\u2019s discipline survives in every line of production Java, C++ and Go you will ever read.' },
  { kind: 'callout', tone: 'theorem', title: 'The Mesa recheck law', text: 'In a signal-and-continue monitor, the condition wait is ALWAYS written as while (condition not yet true) x.wait(); — after any resumption, the condition is retested because the monitor makes no promise that it still holds. The if-form is not a style nit; it is a correctness bug under Mesa semantics.' },
  { kind: 'para', text: 'The recheck law also explains the discipline\u2019s quiet dependency: the CONDITION must be stateless to test — readable from the monitor\u2019s own data at any resumption, never from parameters that may have gone stale. `while (free slots == 0) notFull.wait()` reads the buffer\u2019s live count; a condition like `while (myRequestNumber != nextToServe)` reads the queue\u2019s live head — both re-testable. The antipattern is a condition captured at call time (`while (slotCountAtEntry == 0)`) — the resumption tests a photograph, not the room. When an exam question shows a monitor bug, check the condition\u2019s freshness before anything else: stale conditions and if-form waits are the two standard Mesa diseases, and both are cured by the same sentence — test the live state on every resumption.' },
  { kind: 'callout', tone: 'warn', title: 'The nested-monitor hazard, named honestly', text: 'One monitor calling another\u2019s procedure while holding its own exclusion is the classic deadlock factory (the literature\u2019s nested-monitor problem): the inner monitor\u2019s wait releases the INNER exclusion but not the OUTER one, so the process that could satisfy the inner condition may be blocked at the outer door. The rule this book teaches: keep monitors DISJOINT or strictly layered — never call inward while holding outward unless the layering order is fixed and acyclic. The full treatment is chapter 5\u2019s deadlock machinery; here the naming is the point: the monitor removed the pairing bugs, not the design bugs.' },
  { kind: 'heading', text: 'The Monitor Walk' },
  { kind: 'para', text: 'Now the seat\u2019s flagship, the pinned walk: a bounded buffer of 8 slots wrapped in a monitor, with two condition variables — notFull (the producer\u2019s wait) and notEmpty (the consumer\u2019s). The walk opens with 6 of 8 slots free. P1 calls insert() and is ADMITTED ALONE (the monitor law — nobody else inside); it produces six items, filling every free slot, and exits. P2 arrives with a seventh item, is admitted, finds the buffer full — the while loop sees no free slot — and calls notFull.wait(): P2 suspends on the condition queue AND THE MONITOR OPENS (the release-on-wait law in action).' },
  { kind: 'figure', caption: 'The monitor walk ledger. Six states of the 8-slot buffer: P1 fills the six free slots and exits; P2 suspends on notFull (the monitor opens); C1 consumes one and signals; P2 resumes, RECHECKS with the while loop, produces, and exits with the buffer full again.', svg: os43WalkLedgerSvg() },
  { kind: 'para', text: 'C1 is admitted into the now-open monitor, calls remove(), consumes one item (one slot free), and — the signaling half — calls notFull.signal() before exiting: P2 is moved from the condition queue back toward the entrance. The monitor opens again; P2 is admitted, and here is the Mesa moment: P2\u2019s while loop RECHECKS — a slot is indeed free (C1\u2019s consumption survived; nobody consumed it meanwhile) — so the loop exits and P2 produces, restoring the buffer to 0 free / 8 full. Every state of the walk is pinned in the ledger figure; every transition is one of the three laws (the admission discipline, the release-on-wait, the Mesa recheck) doing its job.' },
  { kind: 'para', text: 'Replay the walk once more, watching the QUEUES rather than the slots: P1 inside; P1 exits, entrance queue empty; P2 admitted, then parks on notFull\u2019s queue (condition queue length 1, entrance 0, nobody inside); C1 admitted (inside = 1), signals (P2 leaves the condition queue), exits (inside = 0); P2 re-admitted, produces, exits. Three queues, three laws, zero spin locks, zero hand-written signal pairs — the programmer declared the data, the procedures and the conditions, and the type carried the discipline. That is the monitor\u2019s whole value proposition, demonstrated on the same bounded buffer the chapter has raced since seat 4.1.' },
  { kind: 'para', text: 'The walk also prices what the monitor SAVES in arithmetic. The seat 4.4 census will solve the same bounded buffer with three semaphores (empty, full, mutex) — and that solution works, but it asks the programmer to keep three counters and two guard disciplines in mind simultaneously, and the census\u2019s pairing bug (signaling the wrong accounting semaphore, waiting inside the mutex) is one typo away. The monitor version carries ONE piece of state (the free-slot count the conditions read), ONE waiting rule per population, and zero explicit guards — the exclusion is the type\u2019s. Same correctness, less state in the programmer\u2019s head: that ratio is the monitor\u2019s reason to exist, and the reason the classic problems of the next seat are taught in BOTH vocabularies — the semaphore walk for the exam\u2019s arithmetic, the monitor walk for the craft.' },
  { kind: 'heading', text: 'The Java Echo' },
  { kind: 'para', text: 'The monitor\u2019s ideas escaped the research literature into the most widely deployed runtime in history, and the mapping is one-to-one (pinned): every Java object carries an associated monitor; a method marked **synchronized** is guarded by that monitor\u2019s lock; and the condition operations are the object\u2019s own **wait()**, **notify()** and **notifyAll()** — park on the object\u2019s wait set, wake one parked thread, wake all of them. Java chose the Mesa discipline: notify() is a hint, and the awakened thread\u2019s canonical form is the while loop around wait(). The runtime even separates the entrance (the lock\u2019s contention list) from the wait set, exactly the two-queue picture of this seat.' },
  { kind: 'figure', caption: 'The Java echo. One object, one lock (guarded by synchronized methods), one wait set (wait/notify/notifyAll) — the monitor house in runtime clothing, with Java\u2019s Mesa choice marked.', svg: os43JavaEchoSvg() },
  { kind: 'para', text: 'The craft of USING Java\u2019s monitor — which conditions deserve their own objects, when notifyAll() beats notify(), how the wait-set semantics interact with thread interruption — belongs to the Java Programming book by name; this seat\u2019s contract is the MAPPING, so that when that book says "the object\u2019s monitor", you see this seat\u2019s house: the entrance queue, the one-active law, the condition queue with its release-on-wait, and the while loop that makes Mesa\u2019s hint into a promise. The exam\u2019s Java-flavored questions (wait outside synchronized, notify without a waiter, the lost-wakeup) are all this seat\u2019s laws wearing Java syntax.' },
]