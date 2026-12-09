import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Seat 5.4 — Detection and Recovery (part A). Figure builder: the     */
/* single-instance detector (the wait-for ring repriced). Self-        */
/* contained; no imports beyond the types.                             */
/* ------------------------------------------------------------------ */

function os54WaitForRingSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 780 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-instance detection on the wait-for ring: P1 waits for P2, P2 for P3 and P3 for P1, so the deadlocked set is P1, P2 and P3; P4 waits for nobody and stands outside every ring, merely hungry. Three trigger policies price when the check runs: on every unsatisfied request, on a timer, or when CPU utilization sags." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os54wf-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the single-instance detector — the ring of 5.2, repriced as a check</text>
<rect x="78" y="66" width="222" height="204" rx="14" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6,5"/>
<text x="189" y="58" text-anchor="middle" font-size="11.5" font-weight="600" fill="#dc2626">frozen — deadlocked {P1, P2, P3}</text>
<circle cx="120" cy="130" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<circle cx="255" cy="105" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<circle cx="185" cy="235" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="120" y="134.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P1</text>
<text x="255" y="109.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P2</text>
<text x="185" y="239.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P3</text>
<line x1="146" y1="125" x2="229" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<line x1="242.5" y1="128" x2="197.5" y2="212" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<line x1="171.5" y1="213" x2="134" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<text x="187" y="99" text-anchor="middle" font-size="11" fill="#0d9488">waits for</text>
<text x="252" y="174" font-size="11" fill="#0d9488">waits for</text>
<text x="100" y="187" text-anchor="end" font-size="11" fill="#0d9488">waits for</text>
<text x="189" y="296" text-anchor="middle" font-size="11.5" fill="#166534">rings convict: {P1, P2, P3} is the frozen set</text>
<text x="170" y="330" text-anchor="middle" font-size="11.5" fill="#0f766e">the sweep is 5.2's depth-first walk</text>
<text x="170" y="347" text-anchor="middle" font-size="11.5" fill="#0f766e">mark, recurse, unmark — circles only</text>
<text x="170" y="370" text-anchor="middle" font-size="11.5" fill="#0d9488">each arrow — the waiter points at the</text>
<text x="170" y="387" text-anchor="middle" font-size="11.5" fill="#0d9488">holder it waits on — rectangles are gone</text>
<circle cx="348" cy="332" r="20" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<text x="348" y="336.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P4</text>
<text x="348" y="372" text-anchor="middle" font-size="11.5" fill="#0d9488">waits for nobody —</text>
<text x="348" y="389" text-anchor="middle" font-size="11.5" font-weight="600" fill="#16a34a">merely hungry, on no ring</text>
<text x="588" y="56" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">when does the detector run?</text>
<rect x="420" y="76" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="98" font-size="12.5" font-weight="600" fill="#166534" ${halo}>1 · on every unsatisfied request</text>
<text x="436" y="118" font-size="11.5" fill="#0f766e" ${halo}>a refused ask adds an edge, a granted or</text>
<text x="436" y="135" font-size="11.5" fill="#0f766e" ${halo}>ended wait deletes one — the picture stays</text>
<text x="436" y="152" font-size="11.5" fill="#0f766e" ${halo}>current, and the cycle sweep runs at once</text>
<rect x="420" y="182" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="204" font-size="12.5" font-weight="600" fill="#166534" ${halo}>2 · on a timer</text>
<text x="436" y="224" font-size="11.5" fill="#0f766e" ${halo}>cheap and steady — but between ticks lies</text>
<text x="436" y="241" font-size="11.5" fill="#0f766e" ${halo}>the damage window: waits pile up behind</text>
<text x="436" y="258" font-size="11.5" fill="#0f766e" ${halo}>the ring, and late detection costs more</text>
<rect x="420" y="288" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="310" font-size="12.5" font-weight="600" fill="#166534" ${halo}>3 · when CPU utilization sags</text>
<text x="436" y="330" font-size="11.5" fill="#0f766e" ${halo}>frozen processes do no work — idling</text>
<text x="436" y="347" font-size="11.5" fill="#0f766e" ${halo}>processors are the disease's shadow on</text>
<text x="436" y="364" font-size="11.5" fill="#0f766e" ${halo}>the meters; the symptom summons the walk</text>
<rect x="420" y="394" width="336" height="34" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
<text x="588" y="415" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534" ${halo}>in this world, the cycle IS the verdict</text>
</svg>`
}

export const blocks54a: Block[] = [
  { kind: 'para', text: '5.3 priced the two careful families, and the prices were honest. Prevention breaks one of the four conditions by law, and pays in idle units, starved processes or global discipline — the staircase being the one door whose only bill is obedience. Avoidance hears every request and grants only what keeps the state inside the safe region, and pays in declared maximum claims, a safety walk per request, and the refusal of affordable grants. 5.3 also named the posture most systems actually take: the ostrich algorithm — ignore deadlocks and pretend they never occur — because deadlock is rare, the cures are constant, and a reboot is cheap. This seat is the ostrich\u2019s honest sequel. When neither price is paid in advance, the system\u2019s remaining move is to let the deadlock happen, notice it, and clean up afterwards.' },
  { kind: 'para', text: 'The confession has two acts, and each needs its name at first use. **Detection** is the diagnosis: the system takes a **snapshot** — the allocation and request tables frozen at one instant — and asks the diagnostician\u2019s question: is some set of processes frozen forever, and exactly which set? **Recovery** is the treatment: having convicted the frozen set, the system breaks it, by aborting processes or by preempting resources from chosen victims. The acts are separable — a system may detect and simply report to a human operator, who picks the victims by hand — but they are usually bought together. Notice the tense, because it is the whole architecture: avoidance was a doorman, ruling on requests before granting them; detection is an auditor, ruling on waits after they have formed.' },
  { kind: 'para', text: 'The price must be stated before anything else, because it is the seat\u2019s defining honesty. Detection prevents nothing: not one deadlock is avoided by running the detection walk, for the freeze has already happened by the time the auditor begins. What detection buys is information with a deadline — the name of the frozen set, delivered in time to act, instead of a machine that simply stops making progress. And the form of that information depends on the world the resources live in. With one instance per resource type, the disease is a picture — the wait-for graph of 5.2 — and detection is cycle-hunting. With several instances per type, the picture runs out of honesty, and detection becomes arithmetic on tables: the twin of 5.3\u2019s safety walk, wearing current requests where the banker wore declared maxima. This seat owns both worlds, in that order.' },
  { kind: 'para', text: 'Who buys this family? Mostly, systems whose state is recoverable and whose operators can be patient. The database world is the classic tenant, and 5.3 already said why: transactions declare their lock intents, so the tables the detector reads are exactly the tables the lock manager keeps; and a transaction can be rolled back to its beginning without anyone mourning the intermediate work. Batch systems tolerate recovery better than interactive ones — a payroll job restarts cleanly, while an interactive session loses the user\u2019s sitting work. The kernel itself, when it ostriches, is betting the other way: the tables exist, but no victim is cheap enough to justify the audit. This lesson runs the audit anyway, on our own tables, because the arithmetic is a repeat mark every examination asks and every operator should understand.' },
  { kind: 'terms', items: [
    { term: 'detection', def: 'The diagnostician\u2019s act: run an algorithm on a snapshot of the allocation and request tables and decide whether — and exactly which — processes are deadlocked.' },
    { term: 'recovery', def: 'The treatment that follows a conviction: break the deadlock by aborting processes or by preempting resources from chosen victims.' },
    { term: 'snapshot', def: 'The tables frozen at one instant: what each process holds (Allocation) and what it is asking for right now (Request).' },
    { term: 'deadlocked set', def: 'The processes the detection walk convicts — the ones whose Finish flag stays false when the walk stalls.' },
    { term: 'trigger', def: 'The policy that decides when the detector runs: on every unsatisfied request, on a timer, or when CPU utilization sags.' },
  ] },

  { kind: 'heading', text: 'The Single-Instance World: The Ring, Repriced' },
  { kind: 'para', text: 'In the single-instance world the detector has already been built; 5.2 drew it, and this seat merely changes its office. The **wait-for graph** is 5.2\u2019s projection: delete the resource rectangles, and re-point every request at the unique holder of the instance it names — legal exactly because a single-instance resource has one holder, so the re-pointing loses nothing. What survives is the pure sociology of blocking: an edge Pi → Pj is drawn precisely when Pi waits for something only Pj can release, and detection in this world is the search for cycles in that picture. The search itself is 5.2\u2019s depth-first walk — mark, recurse, unmark — and its cost is a single sweep over circles and arrows. Nothing new is needed; what is new is the policy wrapped around the sweep.' },
  { kind: 'para', text: 'Run the walk on the pinned ring and the census is exactly the one 5.2 produced. P1 waits for P2, P2 waits for P3, P3 waits for P1 — a closed three-ring — and P4 waits for nobody. The sweep starts at P1, marks P1, P2, P3 in visit order, and closes the ring when P3\u2019s edge returns to the marked P1: the deadlocked set is {P1, P2, P3}. The outer sweep then reaches P4, finds no outgoing edge at all, and unmarks it clean. In 5.1\u2019s vocabulary the ring is a frozen set — every member waits forever for a release only another member could perform — while P4 is merely hungry: it may want resources, but it waits on the world, not on itself, and whatever it needs can still arrive from outside. Rings convict; non-rings merely pity.' },
  { kind: 'example', title: 'Illustration 1. Run the single-instance detector on the ring.', steps: [
    'Take the pinned wait-for graph: P1 → P2, P2 → P3, P3 → P1 — and P4 with no outgoing edge, the projection of a single-instance world onto its circles.',
    'So, seed the depth-first sweep at P1: mark P1, and its single edge leads to P2 — unmarked, so mark it and recurse.',
    'Now P2\u2019s edge leads to P3 — unmarked again; mark it, and the current path reads P1 · P2 · P3.',
    'Check P3\u2019s edge: it returns to P1, which is marked and on the current path — the walk has closed the ring P1 → P2 → P3 → P1.',
    'So, the verdict: every member of the ring is deadlocked — the set {P1, P2, P3} — because each waits for a release only another member could perform.',
    'Now unwind: P3, P2, P1 are popped and unmarked, all finished; and the outer sweep reaches P4, which has no edge to follow at all.',
    'Hence the census: deadlocked {P1, P2, P3}; P4 hungry — outside every ring, never convicted.',
  ], answer: 'the walk closes P1 → P2 → P3 → P1 and convicts {P1, P2, P3}; P4, with no outgoing edge, is merely hungry.' },
  { kind: 'figure', caption: 'Single-instance detection, repriced as a running check. The wait-for ring P1 → P2 → P3 → P1 is the deadlocked set {P1, P2, P3}; P4 waits for nobody and stands outside every ring — merely hungry. The right panel prices the three triggers: the eager sweep on every unsatisfied request, the periodic timer with its damage window, and the utilization trigger that lets the meters summon the walk.', svg: os54WaitForRingSvg() },
  { kind: 'para', text: 'The wait-for picture is cheap to keep because it is a living document. When a request is refused, one edge appears — from the asker to the holder; when the wait is granted or the asker gives up, the edge disappears; when a process finishes, its outgoing edges vanish and the instances it held become free for re-pointing. The kernel that already refuses and grants requests maintains the graph as a by-product of decisions it was making anyway. That is the deepest reason the eager trigger — run the check on every unsatisfied request — is affordable in this world: the picture is always current, and the sweep over it costs time proportional to the circles and arrows it touches.' },
  { kind: 'list', marker: 'decimal', items: [
    'The eager trigger — run the cycle sweep every time a request cannot be granted. The verdict arrives with the wait that caused it: the deadlocked set is named the moment it closes, and no recruit joins unnoticed. The bill is the sweep\u2019s cost, paid on every wait.',
    'The periodic trigger — run the sweep on a timer. The bill per tick is identical, but the amortized cost is far lower. The price is the **damage window**: between ticks, units held by frozen processes stay out of circulation, and processes that wait on frozen holders pile up behind the ring — late detection means a longer queue of collateral victims and a bigger eventual bill.',
    'The utilization trigger — summon the sweep when CPU utilization sags. Frozen processes do no work, so idling processors are the disease\u2019s shadow on the meters; but idleness has other causes, so the symptom only summons — the walk itself decides.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The window is the difference — detection is not prevention', text: 'However often the detector runs, it cannot un-happen a deadlock; it can only shorten the gap between the freeze and the news. The eager trigger narrows the window to nearly nothing and pays on every wait; the timer spends less and admits more victims; the utilization trigger spends almost nothing until the disease is systemic. What no trigger changes is the verdict\u2019s honesty: in the single-instance world, a cycle in the wait-for graph IS the deadlock — 5.2\u2019s first law — so the check, once run, never convicts an innocent process. The single-instance detector\u2019s only failure mode is being late.' },

  { kind: 'heading', text: 'The Multiple-Instance World: The Arithmetic the Graph Cannot Do' },
  { kind: 'para', text: 'The picture\u2019s honesty ends where 5.2 said it did: at the second dot. With several instances of a resource type, a cycle in the resource-allocation graph is necessary but not sufficient — the same ring shape can be frozen solid or perfectly thawable, and the deciding fact is the dot-count: how many instances of each type remain unheld. The wait-for projection is worse than inconclusive there; it deletes the rectangles and with them the count, so it is not even legal input for a verdict. 5.2 met the case concretely: one resource, two instances, two processes each holding one and each asking for another — the projected picture shows a two-cycle, yet either process can be served by the spare unit the picture never drew, and the ring is thawable. In the multiple-instance world, the verdict needs the tables.' },
  { kind: 'para', text: 'Fortunately the tables are the ones the kernel keeps anyway — the same pair 5.1\u2019s system model tracked and 5.3\u2019s banker priced. **Allocation** says what each process holds, class by class; **Request** says what each process is asking for right now — the unsatisfied asks, not the promised ceilings. And the algorithm that reads them is this chapter\u2019s great repeat, which this seat now names precisely: the detection walk is the safety walk\u2019s twin. The same two variables — Work, the running pool of reclaimed units, and Finish, the flag that marks a process the walk has freed. The same single move — a row whose want fits Work finishes, and its holdings join the pool. What changes is the clothing: which column is read at the gate, which tense the question is asked in, and what the answer is called. The clothing is the entire point, so it gets the next section.' },
  { kind: 'table', caption: 'The two detection worlds — one picture, one arithmetic; swapping them is the classic examination error.', head: ['The world', 'The detector', 'The verdict rests on', 'The honest price'], rows: [
    ['one instance per resource type', 'a cycle hunt on the wait-for graph', 'shape — a closed ring is the deadlock', 'a single depth-first sweep over circles and arrows'],
    ['several instances per type', 'the detection walk on Allocation and Request', 'arithmetic — the Finish flags when the walk stalls', 'm×n² work in the worst case — the safety walk\u2019s own price'],
  ] },
  { kind: 'para', text: 'The census explains why the tools must never be swapped. Run the arithmetic where the picture would do, and you waste work — sweeping circles costs less than walking tables. Run the picture where dots have multiplied, and you convict the innocent: the thawable two-cycle above would read as frozen, and an operator acting on that reading would abort a process whose deadlock existed only in the projection. The honesty gap cuts both ways — the shortcut is too weak for its verdict to be trusted, and the walk is too expensive to be run for pleasure. The engineering rule falls out: one instance per type, keep the picture; several instances, pay for the walk.' },
  { kind: 'para', text: 'One distinction deserves the last word of the section, because it is the one examinations love to test. The banker asked: could everyone still finish, if they behave and request no more than their declared claims? — a question about futures, answered from the Need column, claim minus allocation. The detector asks: can anyone finish as they stand? — a question about the present, answered from the Request column, the asks that exist right now. Same Work, same Finish, same admission move; different column, different tense, different verdict. A safe state was a promise-keeping forecast; a deadlocked set is an arithmetic fact about a photograph. The next section runs the twin on our own tables — twice, once for each future.' },
]
