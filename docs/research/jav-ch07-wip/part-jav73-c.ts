import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE THREE TREATMENTS: the mutable-state census as    */
/* three paths away from one problem node — confine, guard, remove —   */
/* and the third, immutability, is the best of them.                   */
/* ------------------------------------------------------------------ */

function jav73TreatmentsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="Shared mutable state — the three treatments. The problem node: shared mutable state, two desks and one writable ledger, the race of 7.1 — both desks read 41 and both write 42, so the honest 43 never arrives. Treatment 1, confine: thread-local or one thread — the desk’s own notepad, and ThreadLocal gives every thread its own copy; the state stops being shared. Treatment 2, guard: locks — 7.1’s synchronized door, one desk at a time, the serialised total 2,000 exact, taxed on every access. Treatment 3, remove: immutability — the recipe seals the state at construction, so no write exists to race with; the best is the third. Bottom law: the best is the third — a state that cannot change has no race to run and no visibility to lose.">`)
  parts.push(`<defs><marker id="jav73cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">shared mutable state — the three treatments</text>`)
  // the problem node
  parts.push(`<rect x="24" y="150" width="224" height="140" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="136" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">THE PROBLEM</text>`)
  parts.push(`<text x="136" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">shared MUTABLE state</text>`)
  parts.push(`<text x="136" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">two desks · one writable ledger</text>`)
  parts.push(`<text x="136" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the race of 7.1 — 41 → 42 / 42</text>`)
  parts.push(`<text x="136" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the honest 43 never arrives</text>`)
  // the three treatment cards
  const cards = [
    {
      y: 48, color: '#2563eb', title: 'TREATMENT 1 · CONFINE',
      l1: 'one thread — the desk’s own notepad; ThreadLocal:', l2: 'every thread its own copy — the sharing is removed',
    },
    {
      y: 164, color: '#d97706', title: 'TREATMENT 2 · GUARD',
      l1: 'locks — 7.1’s synchronized door, one desk at a time;', l2: 'the serialised total 2,000 exact — taxed on every access',
    },
    {
      y: 280, color: '#059669', title: 'TREATMENT 3 · REMOVE — the best',
      l1: 'immutability — the recipe seals the state at construction;', l2: 'no write exists to race with: no locks, one truth forever',
    },
  ]
  for (const c of cards) {
    parts.push(`<rect x="316" y="${c.y}" width="460" height="96" rx="8" fill="#e2e8f0" stroke="${c.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="336" y="${c.y + 28}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${c.color}">${c.title}</text>`)
    parts.push(`<text x="336" y="${c.y + 52}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${c.l1}</text>`)
    parts.push(`<text x="336" y="${c.y + 74}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${c.l2}</text>`)
  }
  // the arrows from the problem to each treatment
  parts.push(`<line x1="248" y1="176" x2="316" y2="96" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<line x1="248" y1="212" x2="316" y2="212" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<line x1="248" y1="248" x2="316" y2="328" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<text x="280" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">not shared?</text>`)
  parts.push(`<text x="282" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">must share</text>`)
  parts.push(`<text x="272" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">can be sealed</text>`)
  // the law strip
  parts.push(`<rect x="24" y="388" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the best is the third — a state that cannot change has no race to run and no visibility to lose</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE THIS-ESCAPE TIMELINE: the constructor         */
/* publishing its listener, the event thread calling back before the   */
/* ink dries, and the read of the half-built default.                  */
/* ------------------------------------------------------------------ */

function jav73EscapeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 360" role="img" aria-label="The this-escape timeline. The constructor thread, desk A opens: the constructor starts with deskName null at its default; registerListener is called and this escapes here; the constructor is still running; then deskName is assigned the value desk A — the ink dries, too late. The event thread, the source fires: the source holds the new listener; the event fires immediately, on the event thread; stamp runs and reads deskName as null — a half-built read, before the assignment lands. A dashed red arrow marks the leak: this is published half-built. The fix — a private constructor plus a factory: build completely, then register — the ink dries before the stamp.">`)
  parts.push(`<defs><marker id="jav73dRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the this-escape — the stamp before the ink dries</text>`)
  // lane 1 — the constructor thread
  parts.push(`<text x="400" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE CONSTRUCTOR THREAD — desk A opens</text>`)
  parts.push(`<rect x="24" y="66" width="752" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  const ctor = [
    { x: 36, t: 'constructor starts', b: 'deskName = null (default)' },
    { x: 214, t: 'registerListener(...)', b: 'this escapes HERE', red: true },
    { x: 392, t: 'the constructor', b: 'is still running…' },
    { x: 570, t: 'deskName = "desk A"', b: 'the ink dries — late' },
  ]
  for (const c of ctor) {
    const stroke = c.red ? '#dc2626' : 'none'
    const sw = c.red ? 1.5 : 0
    parts.push(`<rect x="${c.x}" y="84" width="172" height="64" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${c.x + 86}" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${c.t}</text>`)
    parts.push(`<text x="${c.x + 86}" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.b}</text>`)
  }
  // lane 2 — the event thread
  parts.push(`<text x="400" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">THE EVENT THREAD — the source fires</text>`)
  parts.push(`<rect x="24" y="200" width="752" height="104" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  const fire = [
    { x: 125, t: 'the source holds', b: 'the new listener' },
    { x: 303, t: 'the event fires now', b: 'on the event thread' },
    { x: 481, t: 'stamp(e) runs — reads', b: 'null — HALF-BUILT', red: true },
  ]
  for (const f of fire) {
    const stroke = f.red ? '#dc2626' : 'none'
    const sw = f.red ? 1.5 : 0
    parts.push(`<rect x="${f.x}" y="218" width="172" height="64" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${f.x + 86}" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${f.t}</text>`)
    parts.push(`<text x="${f.x + 86}" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${f.b}</text>`)
  }
  // the leak arrow
  parts.push(`<line x1="300" y1="150" x2="389" y2="214" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#jav73dRed)"/>`)
  parts.push(`<text x="345" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">the leak — this published half-built</text>`)
  // the law strip
  parts.push(`<rect x="24" y="316" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="337" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">the fix — private constructor + factory: build completely, THEN register — the ink dries before the stamp</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SNAPSHOT MERGE: two confined 1,000-row         */
/* notepads sealed with List.of, merged into one fresh immutable of    */
/* 2 entries and 2,000 rows — no lock anywhere.                         */
/* ------------------------------------------------------------------ */

function jav73MergeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The snapshot merge. Desk A, its own thread: a local draft of 1,000 rows on the notepad, confined because locals are never shared, sealed with List.of into batch A — 1,000 rows, immutable. Desk B, its own thread: the same — batch B, 1,000 rows, sealed and immutable. The merge: List.of(batchA, batchB) — a fresh immutable, 2 entries, 2,000 rows total, locks used zero. Bottom law: 1,000 plus 1,000 equals 2,000 exact on every run — not enforced by a lock, guaranteed by having nothing to race with.">`)
  parts.push(`<defs><marker id="jav73eArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the snapshot merge — 2,000 rows, no lock anywhere</text>`)
  // desk A card
  parts.push(`<rect x="24" y="44" width="360" height="118" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">DESK A — its own thread</text>`)
  parts.push(`<text x="204" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">local draft: 1,000 rows on the notepad</text>`)
  parts.push(`<text x="204" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">confined — locals are never shared</text>`)
  parts.push(`<text x="204" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">sealed: List.of — batch A, 1,000 rows, immutable</text>`)
  // desk B card
  parts.push(`<rect x="416" y="44" width="360" height="118" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">DESK B — its own thread</text>`)
  parts.push(`<text x="596" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">local draft: 1,000 rows on the notepad</text>`)
  parts.push(`<text x="596" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">confined — no lock needed</text>`)
  parts.push(`<text x="596" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">sealed: List.of — batch B, 1,000 rows, immutable</text>`)
  // the merge arrows
  parts.push(`<line x1="204" y1="166" x2="348" y2="206" stroke="#64748b" stroke-width="2" marker-end="url(#jav73eArrow)"/>`)
  parts.push(`<line x1="596" y1="166" x2="452" y2="206" stroke="#64748b" stroke-width="2" marker-end="url(#jav73eArrow)"/>`)
  // the merge node
  parts.push(`<rect x="24" y="210" width="752" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE MERGE — List.of(batchA, batchB)</text>`)
  parts.push(`<text x="400" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a fresh immutable · 2 entries · 2,000 rows total · locks used: 0</text>`)
  // the law strip
  parts.push(`<rect x="24" y="288" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="309" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">1,000 + 1,000 = 2,000 exact on every run — not enforced by a lock, guaranteed by nothing to race with</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73c: Block[] = [
  {
    kind: 'heading',
    text: 'The craft close: confine, guard, or remove',
  },
  {
    kind: 'para',
    text: 'Collect everything the chapter has built and one census falls out. A piece of shared mutable state — the thing 7.1 broke the counter with, the thing 7.2 explained the reordering of — has exactly three treatments available. Confine it: keep it inside one thread, so the sharing is removed at the source. Guard it: put it behind a lock, so the desks take turns. Remove it: redesign so the state cannot change after construction at all. The three are not equals, and the craft is not shy about ranking them. The best is the third, because a state that cannot change has no race to run and no visibility to lose — the lock tax of 7.1 never even gets a chance to be owed.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'CONFINE — thread-local or one thread: the desk’s own notepad. The state stops being shared, so it stops being a concurrency problem; the language confines locals for free, and ThreadLocal confines fields on demand.',
      'GUARD — locks: 7.1’s synchronized door. One desk at a time, the serialised total 2,000 exact — correct, and taxed on every access, read or write alike.',
      'REMOVE — immutability: the recipe of this lesson. State fixed at construction, no write door anywhere, thread-safe by construction — the best treatment, whenever the design allows it.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The three treatments of shared mutable state. The problem node is the race of 7.1 — two desks, one writable ledger, the lost update where both read 41 and both write 42. Treatment 1 confines the state to one thread — the desk’s own notepad, or a ThreadLocal copy per thread. Treatment 2 guards it with locks — one desk at a time, the tax on every access, the serialised 2,000 exact. Treatment 3 removes the mutability — the recipe seals the state at construction, and no write is left to race with. The best is the third.',
    svg: jav73TreatmentsSvg(),
  },
  {
    kind: 'para',
    text: 'The confining treatment has a platform door worth naming, because the exam registers ask for it by name. ThreadLocal gives every thread its OWN copy of a variable: each desk that reads the thread-local gets the value its own thread last wrote there, never another desk’s. The club could give each desk its own scratch notepad this way — one shared declaration, one private copy per thread, no sharing at all, and therefore no locking at all. The door is honest about what it is: a confining door, not a synchronising one. It removes the sharing; it does not discipline the sharing.',
  },
  {
    kind: 'algorithm',
    title: 'ThreadLocal — every thread its own copy',
    lines: [
      { code: 'class Notepads {', note: 'one declaration — one copy per thread' },
      { code: '  private static final ThreadLocal<List<String>> rows =', note: 'a ThreadLocal of a List of String' },
      { code: '      ThreadLocal.withInitial(() -> new ArrayList<>());', note: 'each desk’s first read builds its own notepad' },
      { code: '  static void note(String row) { rows.get().add(row); }', note: 'my notepad, only mine — no lock, no race' },
      { code: '}', note: 'withInitial builds the per-thread value on first use' },
    ],
    note: 'No desk ever touches another desk’s rows, because no desk ever can: the get in one thread returns that thread’s copy and nothing else. What ThreadLocal does NOT do is make shared state safe — it makes it unshared, which is a different and stronger thing, and only when unshared is what the design actually wanted.',
  },
  {
    kind: 'para',
    text: 'The misuse is common enough to price, because the door tempts the weary. If two desks fight over a shared total, making the total thread-local stops the fighting — by stopping the total. Two per-desk copies are not one shared number; the club’s honest 2,000 arrives only if some other mechanism merges the notepads, and a genuinely shared thing is useless split into per-thread shadows. An application-wide cache turned thread-local is no longer a cache, because no other desk can read it; the club’s own roster would be pointless as two private copies. The craft’s verdict: ThreadLocal is for state that is legitimately per-thread — a scratch buffer, a formatting notepad — never a hiding place for state that is really shared but awkward to guard.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ThreadLocal honesty',
    text: 'ThreadLocal gives every thread its own copy — the confining door, named. Priced honestly: a shared total turned thread-local is no longer a total; an application-wide cache turned thread-local is no longer a cache. Carrying genuinely shared mutable state inside a ThreadLocal does not make the sharing safe — it hides the coupling, and the hidden bug resurfaces at the merge. Confine what is legitimately per-thread; never confine what is shared by design.',
  },
  {
    kind: 'para',
    text: 'Set the three treatments side by side and the pricing is quick. Confinement costs a promise — the reference must never escape, and locals earn that promise from the language while fields earn it only from discipline. Guarding costs the tax — every access pays, read or write, and the deadlock warning of the next lesson waits for the careless lock order. Removal costs a little copying at construction and a habit of building new values instead of editing old ones — and pays back total freedom: no locks, no queues, no races, publication through any safe door. When the state can be designed immutable, the third treatment wins, and the club’s year-end paperwork shows exactly how far that win stretches.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the treatment — three club states, three justified choices',
    steps: [
      'Take the three states one at a time and ask the census question first: must this state be shared, and must it change? The answers choose the treatment; the treatment never chooses itself.',
      'So, the running sign-up total — the number both desks must see and both desks must grow as sign-ups land. It must be shared and it must change, so removal is impossible: a total that cannot change is not a total. The honest treatment is GUARD — the synchronized door or the CAS door of 7.1, both of which pinned the honest 2,000.',
      'Now, the three-trail roster for the club year — Kalsubai, Harishchandragad, Rajgad, fixed the day the year opened. It must be shared, but it need never change, so REMOVE it: the recipe seals it at construction, List.of carries it, and every desk reads the same truth forever with no lock anywhere.',
      'Check the per-desk draft rows — the 1,000 sign-up lines each desk collects before publishing. They need not be shared at all until the moment of publication, so CONFINE them: local variables on the desk’s own notepad, safe by the local-variable verdict, sealed only when the desk chooses to publish.',
      'Hence the census earns its keep: guard what must change and be shared, remove what can be frozen, confine what need never leave one thread — and the choice is made by the state’s needs, never by the programmer’s habits.',
    ],
    answer: 'The running total: guard — it must change and it must be shared. The year roster: remove — shared but never changing, so the recipe seals it. The draft rows: confine — not shared until publication, and locals are never shared at all.',
  },
  {
    kind: 'para',
    text: 'The year-end walk that closes the lesson uses all three treatments in one page of code, and it is the chapter’s quiet masterpiece. Each desk builds its own 1,000-row batch on its own notepad — confinement. Each desk then seals the batch with List.of — removal — and publishes it exactly once, through any safe door. The club then merges the two sealed batches with List.of again, and the merge is itself a fresh immutable. No desk ever locks anything, and more strikingly, no desk ever could need to.',
  },
  {
    kind: 'algorithm',
    title: 'The snapshot walk — 2,000 rows, no lock anywhere',
    lines: [
      { code: '// one desk thread — the notepad is local, confined by the language', note: 'confinement: locals are never shared' },
      { code: 'List<String> draftA = new ArrayList<>();' },
      { code: 'for (int i = 1; i <= 1000; i++) {' },
      { code: '  draftA.add("sign-up " + i + " — desk A");', note: '1,000 rows written with no lock at all' },
      { code: '}' },
      { code: 'List<String> batchA = List.of(draftA.toArray(new String[0]));', note: 'removal: sealed — no mutation doors from here on' },
      { code: '// the other desk thread does the same — batchB, 1,000 rows, sealed' },
      { code: 'List<List<String>> club = List.of(batchA, batchB);', note: 'the merge — a fresh immutable: 2 entries, 2,000 rows total' },
    ],
    note: 'The only shared things are the two published references and the merged list, and all three are immutable objects. Publication goes through any safe door — a volatile field, a concurrent collection, or the executor handoff the next lesson builds. The 2,000-row census arrives exact on every run, with zero locks, because no interleaving exists that could make it anything else.',
  },
  {
    kind: 'table',
    caption: 'The snapshot census — the year-end merge, priced against 7.1’s shared counter.',
    head: ['The walk', 'What it holds', 'The treatment', 'Locks used'],
    rows: [
      ['desk A’s batch', '1,000 rows, sealed with List.of', 'confine the local draft, then remove — sealed at publication', 'none — locals are never shared'],
      ['desk B’s batch', '1,000 rows, sealed with List.of', 'confine, then remove', 'none'],
      ['the merge', 'List.of(batchA, batchB) — 2 entries, 2,000 rows total', 'remove — a fresh immutable', 'none — nothing can change'],
      ['7.1’s shared counter', 'one mutable count, both desks writing', 'none in the draft — the bug', '2,000 exact only WITH the lock; fewer without, varying run to run'],
    ],
  },
  {
    kind: 'para',
    text: 'Ask why no lock is needed and the answer is the whole lesson in one breath. A race requires two conflicting accesses — at least one a write — unordered by happens-before; the snapshot walk arranges that after publication there is nothing but reads of objects with no write door. The merge builds a NEW immutable instead of editing an old mutable one — the functional shape the record world made natural in chapter 3, where every operation returned a fresh value rather than editing an old one. The total $1{,}000 + 1{,}000 = 2{,}000$ is exact not because a lock enforced it but because no interleaving exists that could make it anything else: the desks cannot fight over a state that neither can change.',
  },
  {
    kind: 'equation',
    latex: '1000 + 1000 = 2000',
    note: 'The snapshot merge’s census: two sealed 1,000-row batches, one fresh immutable merge, 2,000 rows total — exact on every run, with zero locks, because the only shared objects have no mutation doors at all.',
  },
  {
    kind: 'para',
    text: 'The next lesson turns this design freedom into an architecture. The executors own the craft of tasks, not threads: the club submits its registration work to a pool of 2, and the values come back as Futures — the Kalsubai DayTrip cost 6,000 and the Harishchandragad Expedition cost 7,000 arriving as two receipts that merge to 13,000. Every handoff in that machinery is a safe publication — the executor’s internal synchronisation is the lock-guarded door bought off the shelf — and every value worth carrying across it is a record or a sealed list, because this lesson’s recipe is what makes the handoff safe to stop thinking about. Beyond the chapter, the effective-craft book ahead returns to the recipe with the creation idioms and the immutability playbook; the foundations are all here.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'The exam registers price this lesson as recognition questions. The immutable recipe: which rule is broken in a given class — no setters, all fields final, the class final or private constructors plus factories, defensive copies for any mutable interior. The four doors: which publication idiom is safe, and what exactly a plain non-volatile, non-final field fails to guarantee. The this-escape: find-the-bug in a constructor that registers a listener or starts a thread — the fix is always the private constructor plus the factory. The three treatments: confine, guard, remove — and the best is the third.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Safe publication',
        def: 'Publishing an object so the reading thread is guaranteed the state as constructed — through the static initializer, a volatile field, a final field of a properly constructed object, or a lock-guarded field.',
      },
      {
        term: 'This-escape',
        def: 'Publishing this — or an inner instance carrying a hidden reference to this — from inside the constructor, leaking a half-built object. The classic bug is listener registration in a constructor; the cure is the private constructor plus the factory.',
      },
      {
        term: 'Thread confinement',
        def: 'Keeping a piece of state reachable from exactly one thread, so no synchronisation is needed at all. Locals and parameters are confined by the language; objects are confined by discipline.',
      },
      {
        term: 'ThreadLocal',
        def: 'The platform’s confining door: every thread its own copy of the variable. For state that is legitimately per-thread — never a hiding place for state that is shared by design.',
      },
      {
        term: 'Snapshot publication',
        def: 'Publishing state as immutable batches: build locally, seal with List.of, publish once. The merge of two sealed batches is a fresh immutable — 2,000 rows across two 1,000-row batches, no lock anywhere.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Why is a properly constructed immutable object thread-safe without a single lock anywhere in the program?',
        options: [
          'Because its state cannot change after construction, there is no conflicting write for any reader to interleave with — the race has nothing to race with, and every desk reads the same truth forever.',
          'Because the compiler silently wraps every accessor of an immutable class in a synchronized block — the lock is still there, only hidden from the source.',
          'Because immutable objects are allocated in a special read-only heap region that the JVM keeps consistent across all threads.',
          'Because every field read on an immutable object is compiled as a volatile read, which supplies visibility without the cost of locking.',
          'Because the JVM forbids two threads from holding references to the same immutable object at once, so no two accesses ever overlap.',
        ],
        answer: 0,
        explain: 'Option 0 is the immutable verdict: no write after construction means no conflicting access, so the data-race definition of 7.2 — two conflicting accesses, at least one a write — can never be assembled, and the invariants set by the constructor hold forever. Option 1 invents hidden locks: the compiler adds nothing to an immutable class, and the whole point is that immutability removes the NEED for locks rather than hiding them. Option 2 invents a special heap region: immutable objects live on the ordinary heap beside every other object, and their safety comes from having no mutation doors, not from a privileged address. Option 3 misprices 7.2’s final-field guarantee: the JMM promise is that a properly constructed object is SEEN with its final fields set, even through a data race on the publication — a publication-time guarantee, not a volatile barrier attached to every later read. Option 4 invents an access rule that would defeat the purpose: immutable objects are exactly the ones any number of threads may reference and read concurrently, freely and forever.',
      },
      {
        q: 'The club seals its trip ledger. Which option lists the four rules of the immutability recipe exactly — the recipe the effective-craft ground states and this lesson cashes for the concurrency craft?',
        options: [
          'Make every field private, make every method synchronized, expose no constructors at all, and document the class as thread-safe.',
          'No setters; all fields final; the class final, or the constructors private with public factories; defensive copies for any mutable interior.',
          'All fields static; the class abstract so it can be instantiated only once; one builder object for all mutations; no constructors at all.',
          'Annotate the class as immutable, annotate every field as final, annotate the package as thread-safe, and run the static analyzer until it is quiet.',
          'Mark every field volatile; confine the object to one thread with ThreadLocal; publish only through a static initializer; never call wait or notify.',
        ],
        answer: 1,
        explain: 'Option 1 is the recipe census, rule by rule: rule 1 removes the mutator, rule 2 binds every field once and carries the final-field guarantee, rule 3 closes the subclass door either by the final class or by private constructors plus factories, and rule 4 copies mutable components at the boundary so no alias survives. Option 0 smuggles the lock tax of 7.1 into the recipe — synchronized is a treatment for mutable state, not a rule of the seal — and a class with no constructors at all cannot be constructed. Option 2 misprices static (one copy per CLASS has nothing to do with immutability) and abstract (an abstract class exists to be subclassed, the exact door rule 3 exists to close). Option 3 trusts annotations that do not enforce anything in the language — documentation is worth having, but the compiler enforces the four rules only because each is written in real declarations. Option 4 confuses the recipe — how to BUILD the immutable — with the publication doors and the confinement treatment: volatile fields and static initializers publish objects safely, and ThreadLocal confines state, but none of them seals a class.',
      },
      {
        q: 'Find the bug. The desk’s draft constructor calls source.registerListener, passing a listener whose callback reads the desk’s own fields; one field assignment sits on the line AFTER the registration. The source fires an event on another thread almost immediately. What is the classic bug, and what is the fix?',
        options: [
          'There is no bug — nothing can see the desk until the constructor returns, so the callback cannot possibly run before construction ends.',
          'A compile-time error — the language forbids creating a listener or calling any method from inside a constructor.',
          'A deadlock — the registration acquires the source’s lock while the constructor holds the desk’s lock, and each waits for the other forever.',
          'Only a memory leak — the source retains the listener forever, and nothing beyond that retention can go wrong.',
          'The listener carries a hidden reference to the enclosing half-built desk, so the event thread can call back before the constructor finishes — reading a default instead of the assigned value; the fix is a private constructor plus a factory that registers only after construction returns.',
        ],
        answer: 4,
        explain: 'Option 4 names the this-escape: publishing this — or an inner instance that hides an enclosing reference — from inside the constructor leaks a half-built object, the desk stamping the ledger before the ink dries; the cure is the recipe’s rule 3 turned inside out, the private constructor plus the factory that registers only after construction is complete. Option 0 gets visibility backwards: registering the listener PUBLISHES it, and with it the enclosing this, to whatever thread fires the events — publication happens at the registration, not at the constructor’s return, and even making the registration the last line would not fix it. Option 1 invents a rule — constructors may freely create objects and call methods; the bug is a design bug, not a compile error. Option 2 names the wrong disease entirely — nothing here waits in a cycle; the failure is the silent half-built read, 7.2’s improper publication revisited from inside the constructor, and like the lost update it may not strike on every run. Option 3 underprices a real but minor cost: retention is true, yet the classic bug is the callback racing the constructor’s remaining lines.',
      },
      {
        q: 'Which one of the following, on its own, does NOT safely publish a freshly constructed object to another thread?',
        options: [
          'Storing the reference in a static initializer — the JVM’s class-initialization machinery carries the safety.',
          'Storing the reference in a volatile field, whose write happens-before every subsequent read of that field.',
          'Storing the reference in a plain, non-volatile, non-final instance field that one thread writes and the other reads whenever it likes.',
          'Storing the reference in a final field of a properly constructed object — the JMM guarantee that 7.2 established.',
          'Storing the reference in a field that every access guards with the same lock — the unlock happens-before the next lock.',
        ],
        answer: 2,
        explain: 'Option 2 is the improper publication of 7.2: a plain field carries no ordering edge at all, so the reading desk may see the reference while the state behind it is still half-built — the default of a field observed before the constructor’s write ever lands. Options 0, 1, 3 and 4 are the four doors, each with its own authority: the static initializer rides the JVM’s class-initialization synchronisation; the volatile write happens-before every subsequent read of the field; the final-field guarantee holds even through a data race on the publication itself; and the lock-guarded field carries everything the writer did before the release, across the unlock-lock edge. Four doors, four guarantees — and the plain field is the gap between them.',
      },
      {
        q: 'The craft census names three treatments for shared mutable state. Which statement prices the treatments honestly?',
        options: [
          'The three treatments are locking, volatile and the atomic classes — and volatile is the best, because it never blocks.',
          'The three treatments are confine, guard and remove — and removal is best, but only for objects whose fields are all primitives.',
          'The three treatments are confine it (thread-local or one thread), guard it (locks), or remove it (immutability) — and the best is the third, because a state that cannot change has no race to run and no visibility to lose.',
          'ThreadLocal is the universal treatment — every shared mutable field should become a thread-local copy, which makes sharing safe automatically.',
          'Guarding is the only honest treatment; confinement merely hides the sharing inside one thread, and immutability merely postpones it to the next replacement object.',
        ],
        answer: 2,
        explain: 'Option 2 is the mutable-state census: confine, guard, or remove — and removal is the best, because an immutable object has no write door for a race to interleave with and no newer truth for a stale read to miss. Option 0 swaps in 7.1’s mechanisms — locks, volatile and the atomic CAS classes are the doors you reach for WHEN you guard, and the volatile verdict already priced their limit: visibility yes, atomicity never, so a volatile counter++ still breaks. Option 1 gets the census right and then invents a primitive-only restriction — the sealed trip ledger is a List of String carried by List.of, and records carry components of any reference type; what rule 4 demands is defensive copies for mutable interiors, whatever the fields’ types. Option 3 prices the ThreadLocal misuse: a thread-local copy is not shared state at all but a different value per thread, so a shared total or an application-wide cache turned thread-local stops being a total or a cache — the sharing is not made safe, it is made invisible. Option 4 dismisses the two treatments the craft ranks above guarding: confinement is real safety — locals and parameters are never shared, and the language itself confines them — and removal is not postponement but elimination, since the sealed object never needs a successor for the state it already froze.',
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
            q: 'The club’s first draft of the trip ledger is a mutable class: a plain field holding a List of String, an addTrail method, a getter returning the field itself, and a class open to subclassing. Apply the four rules of the immutability recipe rule by rule, and say what each rule removes.',
            solution: [
              'Take the draft’s doors in order, as the audit checklist demands: the addTrail method is a mutator — a setter in all but name; the getter returns the interior List itself, so every caller holds a second reference; the plain field can be reassigned; and the open class invites a subclass to add doors back.',
              'So, rule 1 — no setters: delete addTrail. What it removes is the explicit mutation door, so after construction no method call on the ledger can change what it holds — and 7.1’s lost-update walk loses its first step.',
              'Now, rule 2 — all fields final: mark the List field final. What it removes is reassignment — the field is bound once, in the one room of the constructor — and the final declaration also carries 7.2’s guarantee: a properly constructed object is seen with its final fields set, even through a data race.',
              'Check rule 3 — the class final, or the constructors private with public factories: what it removes is the subclass door, so no future extension can reintroduce a mutator the class refused to write; and rule 4 — defensive copies: what it removes is the aliasing door, the caller’s second reference into the interior.',
              'Hence the sealed ledger passes the audit — no setters, all fields final, a final class, a defensive copy at the boundary — and with the four doors closed, the ledger is thread-safe by construction: no locks needed, no races possible.',
            ],
            answer: 'Rule 1 removes the mutator (the front door); rule 2 removes reassignment and carries the final-field guarantee; rule 3 removes the subclass door; rule 4 removes the aliasing door. All four closed — the ledger is thread-safe by construction.',
          },
          {
            q: 'The club seals the year roster as a TripLedger built from List.of("Kalsubai 1,646 m", "Harishchandragad 1,422 m", "Rajgad 1,318 m"). (a) What happens if a desk later calls the add method on the list the ledger’s accessor returns? (b) What do the three trail heights total? (c) Why does no desk need a lock to read the roster?',
            solution: [
              'Take the accessor first: it returns the interior list, and the interior was built with List.of — Java 9 — which returns a list with no mutation doors.',
              'So, (a) the add call throws UnsupportedOperationException at run time: the List.of list refuses the mutation rather than applying it — and a null element would have been refused outright at construction with NullPointerException.',
              'Now, (b) the height census: 1,646 + 1,422 + 1,318 = 4,386 m of summit across the three trails — one arithmetic, one answer.',
              'Check (c) against the verdict: the roster’s state cannot change after construction, so there is no conflicting write for any reader to interleave with — the data race of 7.2 cannot be assembled, and the lost update of 7.1 has no write step to lose.',
              'Hence both desks may read the roster at the same moment, all year, with no lock, no queue and no race — every desk reads the same 4,386 m of truth forever.',
            ],
            answer: '(a) UnsupportedOperationException — the List.of list refuses every mutation attempt. (b) 4,386 m. (c) The roster is immutable, so no conflicting write exists: thread-safe by construction, no lock needed.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The local-variable verdict, priced. For each item, say whether it is safe by confinement alone, and why: (a) a local int count inside a method run by one desk; (b) a local ArrayList of String built inside the desk’s run method and never stored anywhere shared; (c) the same local ArrayList stored into a shared static field while the desk is still filling it; (d) a parameter String name.',
            solution: [
              'Take the verdict first: locals and parameters are never shared — each thread runs its methods on its own stack, and no other thread can even name a local variable. The desk’s own notepad is safe by confinement.',
              'So, (a) the local int is safe absolutely: a primitive local lives on the one thread’s stack, and the language offers no way for another thread to reach it at all.',
              'Now, (b) the local ArrayList is safe while it stays local — the VARIABLE is confined by the language, and the OBJECT is confined by discipline; this draft never escapes the method, so no second reference exists and no race can start.',
              'Check (c): the moment the list is stored into a shared static field, confinement is broken — the object is reachable from both desks while still being filled, a shared mutable state with a race window between any two adds, exactly 7.1’s territory.',
              'Hence (d) the parameter: the variable is a confined copy of the reference, and the String it names is itself immutable — no mutation door — so both the variable and the object are safe. The verdict holds with its honesty clause: confining the variable is free, confining the object is discipline.',
            ],
            answer: '(a) Safe absolutely — a primitive local cannot be reached from another thread. (b) Safe — the variable is language-confined, the object discipline-confined while it never escapes. (c) Not safe — publication through the shared field breaks confinement and opens the race window. (d) Safe — a confined reference to an immutable object.',
          },
          {
            q: 'Choose the door. For each situation, name which of the four safe-publication doors the club should use, and what that door guarantees: (a) the three-trail roster, fixed once at class load and read by every desk all year; (b) the current sealed batch — a reference the desks replace wholesale with a newer immutable snapshot; (c) a genuinely mutable running total that must also be read; (d) handing the roster to another desk through a concurrent collection’s queue.',
            solution: [
              'Take the four doors down from the census: the static initializer, a volatile field, a final field of a properly constructed object, and a lock-guarded field — each carrying its own happens-before authority.',
              'So, (a) the year roster is door 1, the static initializer: it is set once at class initialisation, and the JVM’s class-initialization machinery guarantees every thread sees it fully built — the easiest door for anything statically constructible.',
              'Now, (b) the replaceable snapshot is door 2, the volatile field: the write of the new reference happens-before every subsequent read of that field, so whichever snapshot a desk reads, it reads whole — while the immutable object behind the reference needs no internal synchronisation of its own.',
              'Check (c) the mutable running total: door 4, the lock-guarded field — every access inside the same lock, so the unlock happens-before the next lock and carries every prior write; the concurrent collections 7.4 will census are this door bought off the shelf, their internal synchronisation doing the guarding.',
              'Hence (d) the queue handoff is door 4 as well: placing an element in a concurrent collection safely publishes it to every thread that retrieves it — the collection’s own lock is the authority, which is exactly why the executor machinery of the next lesson is safe to use without thinking.',
            ],
            answer: '(a) Door 1 — the static initializer; the JVM’s class-init machinery carries the safety. (b) Door 2 — a volatile field; the write happens-before every subsequent read. (c) Door 4 — the lock-guarded field; the unlock-lock edge carries every prior write. (d) Door 4 again — the collection’s internal synchronisation is the lock.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Find the bug and fix it. The desk’s draft ends its constructor with source.registerListener, passing a listener whose callback reads the desk’s own fields, and the desk’s fee field is assigned on the line AFTER the registration. The source fires an event from another thread almost immediately. (a) What can the callback read, and why? (b) Name the bug. (c) Rewrite the fix using the recipe’s rule 3.',
            solution: [
              'Take the order of events literally: the constructor registers the listener — publishing it — and only THEN assigns the fee field; the source is free to fire the moment the registration returns, on another thread entirely.',
              'So, the callback can run while the constructor is still between its own two lines, and it reads the fee field’s DEFAULT — the value before the assignment — the desk stamped the ledger before the ink dried.',
              'Now, name the bug: the this-escape — the listener captures a hidden reference to the enclosing instance, so registering it from inside the constructor leaks a half-built object; even making the registration the LAST line would not fix it, because this escapes at the registration, not at the constructor’s return.',
              'Check the fix by rule 3: make the constructor private, let a public static factory construct the desk completely, and register the listener only after construction has returned — the ink dries first, the stamp lands second.',
              'Hence the timeline runs clean: constructor completes → the factory publishes a fully built desk → the event thread’s callback reads assigned values — the half-built read is impossible, because no reference to the desk existed before it was finished.',
            ],
            answer: '(a) The default — the fee field’s pre-assignment value — because the callback can run between the constructor’s lines. (b) The this-escape: the listener’s hidden enclosing reference leaks a half-built object. (c) Private constructor plus factory: construct completely, then register.',
            figures: [
              {
                caption: 'The this-escape timeline: the constructor thread registers the listener — this escapes there — and the event thread fires immediately, running the callback while the constructor is still running; the stamp reads the default before the ink of the assignment dries. The fix runs along the bottom: build completely, then register.',
                svg: jav73EscapeSvg(),
              },
            ],
          },
          {
            q: 'The snapshot walk, priced against 7.1. Each of the two desks builds its own 1,000-row sign-up batch as a local list, seals it with List.of, and publishes it once; the club then merges with List.of(batchA, batchB). (a) Why does the merge need no lock anywhere? (b) What does the merged census read? (c) Contrast it with 7.1’s shared counter — why did that break while this cannot?',
            solution: [
              'Take the sharing census first: the only shared things in the walk are the two published references and the merged list, and every one of them is an immutable object — the drafts that were mutable never left the desks’ own notepads.',
              'So, (a) no lock is needed because there is no shared mutable state left: a race needs two conflicting accesses with at least one a write, and after publication every access is a read of an object with no write door.',
              'Now, (b) the merged census: batch A holds 1,000 rows, batch B holds 1,000 rows, and the merge — List.of(batchA, batchB) — is a fresh immutable of 2 entries covering 2,000 rows total, the same 2,000 for every desk that ever reads it.',
              'Check (c) against 7.1: the shared counter++ was three operations — read, add, write — on one mutable field both desks raced to update, so the honest 2,000 could shrink to fewer, varying run to run; the snapshot walk has no such field, because each desk’s 1,000 rows were born confined on its own notepad and sealed before publication.',
              'Hence the lock-free total: 1,000 + 1,000 = 2,000 exact on every run — not because a lock enforced it, but because no interleaving exists that could make it anything else: confine the drafting, remove the mutability, and the race has nowhere to live.',
            ],
            answer: '(a) No shared mutable state survives publication — only reads of immutables remain, so no conflict, no race. (b) 2 entries, 2,000 rows total, identical for every reader. (c) The counter was one mutable field raced by both desks — the walk publishes only sealed batches, so there is no write left to lose an update with.',
            figures: [
              {
                caption: 'The snapshot merge: each desk confines its 1,000-row local draft, seals it with List.of into an immutable batch, and the merge List.of(batchA, batchB) builds a fresh immutable of 2 entries and 2,000 rows — locks used: 0.',
                svg: jav73MergeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
