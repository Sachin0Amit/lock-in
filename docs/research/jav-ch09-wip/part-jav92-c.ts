import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE REGISTER MAP: the book’s nine chapters priced   */
/* by three exams — the OCA lane over chs 1-6, the OCP lane over       */
/* chs 4-8, the AP CS A lane over chs 1-4, the double-billed span      */
/* chs 4-6 bracketed, and ch.9 standing outside all three registers.   */
/* ------------------------------------------------------------------ */

function jav92RegisterSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 384" role="img" aria-label="The register map: the book’s nine chapters priced by three exams. The Java SE Programmer I lane, the OCA, spans chs 1-6. The Programmer II lane, the OCP, spans chs 4-8. The AP CS A lane spans chs 1-4. The chapter ruler below lists ch.1 platform, ch.2 structures, ch.3 objects, ch.4 types, ch.5 robustness, ch.6 library, ch.7 concurrency, ch.8 craft, ch.9 synthesis. The span chs 4-6 is bracketed as billed on two registers. The footer states: the Java SE Programmer I, the OCA, covers chs 1-6; the Programmer II, the OCP, covers chs 4-8; the AP CS A units ride chs 1-4; ch.9, the synthesis, is the book’s own unit — no register bills it, all three are served by it.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the register map — the book’s chapters priced by three exams</text>`)

  // dashed chapter guides (drawn first, the lanes cover the crossings)
  for (let k = 0; k <= 9; k++) {
    const x = 60 + k * 76
    parts.push(`<line x1="${x}" y1="44" x2="${x}" y2="200" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="3 3"/>`)
  }

  // the three register lanes
  parts.push(`<rect x="60" y="48" width="456" height="36" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="288" y="71" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">Java SE Programmer I — the OCA · chs 1-6</text>`)
  parts.push(`<rect x="288" y="96" width="380" height="36" rx="8" fill="#059669"/>`)
  parts.push(`<text x="478" y="119" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">Programmer II — the OCP · chs 4-8</text>`)
  parts.push(`<rect x="60" y="144" width="304" height="36" rx="8" fill="#7c3aed"/>`)
  parts.push(`<text x="212" y="167" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">AP CS A units · chs 1-4</text>`)

  // the chapter ruler
  parts.push(`<line x1="60" y1="200" x2="744" y2="200" stroke="#334155" stroke-width="1.5"/>`)
  const names = ['platform', 'structures', 'objects', 'types', 'robustness', 'library', 'concurrency', 'craft', 'synthesis']
  for (let k = 0; k < 9; k++) {
    const cx = 60 + (k + 0.5) * 76
    parts.push(`<text x="${cx}" y="222" text-anchor="middle" ${F} font-size="12" fill="#1e293b">ch.${k + 1}</text>`)
    parts.push(`<text x="${cx}" y="240" text-anchor="middle" ${F} font-size="12" fill="#64748b">${names[k]}</text>`)
  }

  // the double-billed bracket
  parts.push(`<rect x="288" y="258" width="228" height="30" rx="6" fill="none" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="402" y="278" text-anchor="middle" ${F} font-size="12" fill="#d97706">chs 4-6 — billed on two registers</text>`)

  // the law strip
  parts.push(`<rect x="20" y="308" width="760" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="332" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the Java SE Programmer I — the OCA — covers chs 1-6 · the Programmer II — the OCP — covers chs 4-8</text>`)
  parts.push(`<text x="400" y="354" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the AP CS A units ride chs 1-4 · ch.9 — the synthesis — no register bills it; all three are served by it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONSTRUCTOR-ORDER TRACE: the ladder for one   */
/* Guide construction (the static rung once, the super rung first,     */
/* the child rung last) beside the shared counter’s walk 0 → 5.        */
/* ------------------------------------------------------------------ */

function jav92TraceSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 344" role="img" aria-label="The constructor-order trace. Left panel, the ladder for one Guide construction, new Guide with Asha, 34, Pune, 2,400, 412: rung one, static, once at class load, the shared count starts 0; rung two, super, the Member body runs first, count incremented, printing member Asha born; rung three, child, the Guide body runs last, leadCount 3, printing guide Asha certified. Right panel, the shared counter — one class-level copy, five constructions: Asha through the Guide door lifts 0 to 1; Bala through the Member door 1 to 2; Chetan 2 to 3; Divya 3 to 4; Esha through the Guide door 4 to 5. The verdict chip reads count 5. The law strip: the super rung prints first — the parent body before the child body; five constructions, five increments — the one room lifts the count to 5.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the constructor-order trace — the super rung first, the shared counter to 5</text>`)

  // left panel — the ladder
  parts.push(`<rect x="24" y="40" width="380" height="214" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="214" y="62" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#2563eb">the ladder — new Guide("Asha", 34, "Pune", 2400, 412)</text>`)
  const rungs = [
    { chip: 'STATIC · once', color: '#2563eb', l1: 'class load — the shared count starts 0', l2: 'one copy at class level, not in any object' },
    { chip: 'SUPER', color: '#059669', l1: 'Member body runs FIRST — count++', l2: 'prints member Asha born' },
    { chip: 'CHILD', color: '#7c3aed', l1: 'Guide body runs LAST — leadCount 3', l2: 'prints guide Asha certified' },
  ]
  for (let i = 0; i < rungs.length; i++) {
    const y = 78 + i * 58
    parts.push(`<rect x="36" y="${y}" width="96" height="20" rx="4" fill="${rungs[i].color}"/>`)
    parts.push(`<text x="84" y="${y + 14}" text-anchor="middle" ${F} font-size="12" fill="#ffffff">${rungs[i].chip}</text>`)
    parts.push(`<text x="142" y="${y + 8}" ${F} font-size="12" fill="#1e293b">${rungs[i].l1}</text>`)
    parts.push(`<text x="142" y="${y + 26}" ${F} font-size="12" fill="#334155">${rungs[i].l2}</text>`)
  }

  // right panel — the counter walk
  parts.push(`<rect x="428" y="40" width="348" height="214" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="602" y="62" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#059669">the shared counter — five constructions</text>`)
  const walk = [
    'Asha — Guide door · 0 → 1',
    'Bala — Member door · 1 → 2',
    'Chetan — Member door · 2 → 3',
    'Divya — Member door · 3 → 4',
    'Esha — Guide door · 4 → 5',
  ]
  for (let i = 0; i < walk.length; i++) {
    parts.push(`<text x="446" y="${88 + i * 24}" ${F} font-size="12" fill="#1e293b">${walk[i]}</text>`)
  }
  parts.push(`<rect x="444" y="208" width="316" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="602" y="230" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">count reads 5</text>`)

  // the law strip
  parts.push(`<rect x="24" y="270" width="752" height="54" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="292" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the super rung prints FIRST — the parent body before the child body</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" ${F} font-size="13" fill="#ffffff">five constructions, five increments — the one room lifts the count to 5</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE LOST-UPDATE TRACE: the tiny walk — the        */
/* counter at 41, both desks reading 41, both writing 42, one sign-up   */
/* lost, the honest 43 struck through and never arriving.              */
/* ------------------------------------------------------------------ */

function jav92LostSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 312" role="img" aria-label="The lost-update trace. Top centre, the shared counter reads 41. Desk A, Pune, in three chips: read 41, add 1, write 42. Desk B, Nashik, in three chips: read the same stale 41, add 1, write 42 — desk B read the 41 before desk A’s write landed. Bottom left, the law strip: read, modify, write — three steps, not one; at scale, each desk 1,000, the honest 2,000. Bottom right, the honest 43 struck through — never arrives. The verdict: two sign-ups happened, the counter holds 42, one increment is lost.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the lost update — the tiny walk 41 → 42 / 42</text>`)

  // the shared counter
  parts.push(`<rect x="310" y="38" width="180" height="38" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="62" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#dc2626">the shared counter · 41</text>`)

  // desk lanes
  const lanes = [
    { label: 'desk A — Pune', y: 94, color: '#2563eb' },
    { label: 'desk B — Nashik', y: 162, color: '#7c3aed' },
  ]
  const chips = ['read · 41', 'add 1', 'write · 42']
  for (const lane of lanes) {
    parts.push(`<text x="36" y="${lane.y + 23}" ${F} font-size="12" font-weight="600" fill="#1e293b">${lane.label}</text>`)
    for (let i = 0; i < chips.length; i++) {
      const x = 150 + i * 190
      parts.push(`<rect x="${x}" y="${lane.y}" width="140" height="36" rx="8" fill="none" stroke="${lane.color}" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 70}" y="${lane.y + 23}" text-anchor="middle" ${F} font-size="12" fill="#334155">${chips[i]}</text>`)
    }
  }
  parts.push(`<text x="400" y="216" text-anchor="middle" ${F} font-size="12" fill="#64748b">desk B read the SAME 41 — before desk A’s write landed</text>`)

  // the three-step census strip
  parts.push(`<rect x="24" y="232" width="460" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="254" y="256" text-anchor="middle" ${F} font-size="13" fill="#ffffff">read → modify → write — three steps, not one</text>`)
  parts.push(`<text x="254" y="276" text-anchor="middle" ${F} font-size="13" fill="#ffffff">at scale: each desk 1,000 — the honest 2,000</text>`)

  // the honest 43, struck
  parts.push(`<rect x="504" y="232" width="272" height="64" rx="8" fill="none" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="640" y="258" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#dc2626">the honest 43</text>`)
  parts.push(`<line x1="592" y1="254" x2="688" y2="254" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="640" y="282" text-anchor="middle" ${F} font-size="12" fill="#dc2626">never arrives</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92c: Block[] = [
  {
    kind: 'heading',
    text: 'The recognition battery and the census table',
  },
  {
    kind: 'para',
    text: 'The third bench changes the dialect again, more quietly than the second. A recognition card neither runs a program nor fixes a fragment — it hands you a line, a signature or a name and asks which law governs it. There is nothing to compute and nothing to repair; the answer is a citation, delivered in one line, from memory. The registers love these cards because they are cheap to ask and expensive to fake: either the law is on your bench or it is not. Six families cover the census, and every one of them was shipped in a unit of this book.',
  },
  {
    kind: 'para',
    text: 'The first two families are the oldest recognition questions in the language, and they sit together because both are decided by one inspection. Override versus overload is decided by the signature — the method name plus the parameter types, in order: an identical signature in a subclass is an override, the child version replacing the parent plate in the dispatch table, and the @Override annotation verifies it at compile time; anything different in the parameter list is an overload, a new door beside the old one, never a replacement. Checked versus unchecked is decided by the family tree: a checked exception extends Exception outside RuntimeException — IOException is the book’s standing example — and the compiler enforces catch or declare on every call; an unchecked exception extends RuntimeException, and the compiler stays silent — NullPointerException, IllegalStateException and ConcurrentModificationException all live there.',
  },
  {
    kind: 'list',
    items: [
      'override — same name, same parameter types, in order, in a subclass: the parent plate is replaced; @Override asks the compiler to verify',
      'overload — same name, a different parameter list: a new door beside the old; the return type alone never decides it',
      'checked — extends Exception but not RuntimeException: the compiler enforces catch or declare on every path (IOException)',
      'unchecked — extends RuntimeException: no compiler enforcement; the program fails at run time if the case ever arises (NullPointerException, ConcurrentModificationException)',
    ],
  },
  {
    kind: 'para',
    text: 'The third family is the O-table — the cost census of the structures chapter, and the most-quoted recognition table on any register. The book’s roster lived in an ArrayList because indexed get answers in O(1); the guides were counted through a HashSet because contains answers in O(1) — the hash lands the question directly in one bucket; the sorted trail walk rode a TreeMap because contains, get and put all answer in O(log n) on the sorted keys. The contrast row is the list that the array beat: a LinkedList answers indexed get in O(n), walking node by node from the head. Recognition here is pure recall — the structure is named, the operation is named, and the cell of the table is the answer.',
  },
  {
    kind: 'table',
    caption: 'The O-table — the cost census of the structures, as the recognition battery asks it: structure, question, answer.',
    head: ['The structure', 'The question', 'The answer'],
    rows: [
      ['ArrayList', 'indexed get', 'O(1)'],
      ['ArrayList', 'middle insert', 'O(n)'],
      ['HashSet', 'contains', 'O(1)'],
      ['TreeMap', 'contains · get · put', 'O(log n)'],
      ['LinkedList', 'indexed get', 'O(n)'],
    ],
  },
  {
    kind: 'para',
    text: 'The fourth family is PECS, the generics mnemonic of the type-machinery chapter: producer extends, consumer super. The question a parameter asks is direction — does it feed you values, or receive them from you? A parameter that produces T for your code is declared with extends, and the whole DayTrip-plus-Expedition family of lists is accepted through it; a parameter that consumes the values you write is declared with super. The mnemonic prices both directions in four letters, and the register asks it as a fill-the-boundary card: given a copy helper, which wildcard belongs on which parameter. The fifth family is the five happens-before rules of the concurrency chapter — the memory discipline that restores order between threads: program order within a thread; an unlock before every subsequent lock of the same monitor; a volatile write before every subsequent read of that field; Thread.start before every action in the started thread; and all actions in a thread before the join that returns. The rules chain transitively — a before-edge that piggy-backs through a common action still orders the ends.',
  },
  {
    kind: 'list',
    items: [
      'program order — every action in a thread happens-before every later action in that same thread',
      'monitor order — an unlock happens-before every subsequent lock of the same monitor',
      'volatile order — a volatile write happens-before every subsequent read of that field',
      'start order — Thread.start happens-before every action in the started thread',
      'join order — all actions in a thread happen-before the join that returns from it',
    ],
  },
  {
    kind: 'para',
    text: 'The sixth family is the three concurrent collections — the library’s answer to the traps the plain collections set. ConcurrentHashMap is the lock-striped map: no full-table lock, get is lock-free, putIfAbsent is atomic, and iteration is weakly consistent — it does not throw ConcurrentModificationException. CopyOnWriteArrayList answers the fail-fast trap directly: every iteration walks a snapshot, so removal during iteration is safe. BlockingQueue is the producer-consumer handoff: put blocks when the queue is full, take blocks when it is empty, and the two desks of the club’s ledger never race the counter again. Name the three, cite the one-line law of each, and the sixth family is owned.',
  },
  {
    kind: 'list',
    items: [
      'ConcurrentHashMap — the lock-striped map: no full-table lock, atomic putIfAbsent, weakly consistent iteration',
      'CopyOnWriteArrayList — the snapshot iterate: every reader walks an immutable copy; remove-during-iteration is safe',
      'BlockingQueue — the handoff: put blocks when full, take blocks when empty — the producer-consumer queue',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Recognition is the fastest point on the register — and the cheapest to keep',
    text: 'The six families answer in one line each: the signature decides; catch or declare; the O-table cell; producer extends, consumer super; the five happens-before rules; the three collections. That is roughly thirty seconds of recall for six marks, and the same recall reappears inside the other two batteries — the for-each remove trap is answered by the fail-fast law, the lost update by the happens-before rules, the erasure verdict by the generics discipline. Drill the census table until the one-line answers come without the walk; the walk is for the cards that compute.',
  },
  {
    kind: 'para',
    text: 'Now assemble the board. The census table is the whole lesson on one page: eight question shapes, eight find-the-bug traps, six recognition families — twenty-two rows, every row carrying its unit and its pinned witness. The table is the register’s-eye view of the book: each row is a question a register has asked or will ask, each unit chip is the chapter that shipped the answer, and each witness is the number or verdict the club’s own programs already produced there. Nothing in the table is new; that is the point of a census.',
  },
  {
    kind: 'equation',
    latex: '8 + 8 + 6 = 22',
    note: 'The census arithmetic — eight question shapes, eight find-the-bug traps, six recognition families: twenty-two rows on the board, every one carrying its unit and its pinned witness.',
  },
  {
    kind: 'table',
    caption: 'THE CENSUS TABLE — the 22 rows of the craft census, every row carrying its unit and its pinned witness.',
    head: ['#', 'The census row', 'Unit', 'The pinned witness'],
    rows: [
      ['1', 'the constructor order', 'ch.3-4', 'the static counter to 5 — the super rungs first'],
      ['2', 'the dispatch', 'ch.4', 'a Member variable holding a Guide answers 1,920'],
      ['3', 'the erasure verdict', 'ch.4', 'both lists are java.util.ArrayList at run time'],
      ['4', 'the close order + suppressed', 'ch.5', 'opened A, B — closed B, A; the rider at getSuppressed()[0]'],
      ['5', 'the pipeline laziness', 'ch.6', 'a filter without a terminal does nothing'],
      ['6', 'the lost update', 'ch.7', 'the tiny walk 41 → 42/42 — the honest 43 never arrives'],
      ['7', 'the Integer cache', 'ch.8', '−128 to 127: 100 true, 200 false'],
      ['8', 'the boxed comparison', 'ch.8', '== on boxed values compares references, not numbers'],
      ['9', 'the empty catch', 'ch.5', 'the counsel’s item 77 — never ignore an exception'],
      ['10', 'the forgotten close', 'ch.5', 'the leak — the header owns the close'],
      ['11', 'the for-each remove', 'ch.6', 'ConcurrentModificationException — removeIf is the fix'],
      ['12', 'the mutable key', 'ch.6', 'the mutated key is stranded in its old bucket'],
      ['13', 'the this-escape', 'ch.7', 'this published mid-construction — the half-built read'],
      ['14', 'the blind Optional get', 'ch.8', 'NoSuchElementException on the empty'],
      ['15', 'the null-returning find', 'ch.8', 'the caller’s NullPointerException — empty, never null'],
      ['16', 'the exposure bug', 'ch.8', 'the caller’s 4th trail corrupts the census: 3 + 1 = 4'],
      ['17', 'override vs overload', 'ch.4', 'the signature decides — identical replaces, different adds a door'],
      ['18', 'checked vs unchecked', 'ch.5', 'IOException checked — catch or declare'],
      ['19', 'the O-table', 'ch.6', 'ArrayList get O(1) · HashSet contains O(1) · TreeMap O(log n)'],
      ['20', 'PECS', 'ch.4', 'producer extends, consumer super'],
      ['21', 'the five happens-before rules', 'ch.7', 'program order · monitor · volatile · start · join'],
      ['22', 'the three concurrent collections', 'ch.7', 'ConcurrentHashMap · CopyOnWriteArrayList · BlockingQueue'],
    ],
  },
  {
    kind: 'para',
    text: 'The census closes with its own arithmetic — the two pipelines that carried the book’s numbers through the library spine. The ratings pipeline is the shorter one: the five post-trek ratings, one per member, recited from the robustness chapter and streamed through the library chapter’s terminals. The whole-roster pipeline is the fee census the book has totalled since its second chapter — count, sum, mean — answered by three terminals on one source. Both pipelines are pinned; both are asked cold.',
  },
  {
    kind: 'derivation',
    title: 'The ratings average, cold',
    statement: 'The five ratings {4, 5, 4, 5, 3} ride the pipeline mapToInt, sum and average — derive the honest mean one terminal at a time.',
    steps: [
      {
        label: 'The source',
        formula: '4 + 5 + 4 + 5 + 3',
        explanation: 'Five ratings, one per member — the post-trek scores the club filed in the robustness chapter, carried unchanged into the census.',
      },
      {
        label: 'The map',
        explanation: 'mapToInt converts each rating to an int and hands the pipeline an IntStream — the intermediate is a recipe, built lazily and run only when a terminal pulls.',
      },
      {
        label: 'The sum',
        formula: '4 + 5 + 4 + 5 + 3 = 21',
        explanation: 'The sum terminal pulls the pipeline once, and the five ratings total 21 — the pinned witness of the ratings census.',
      },
      {
        label: 'The average',
        formula: '21 / 5 = 4.2',
        explanation: 'The count of ratings is 5, and 21 over 5 lands at 4.2 — the honest mean, carried in one line.',
      },
    ],
    result: 'The ratings pipeline answers 4.2 — mapToInt on the five ratings, sum 21, average 4.2 — the whole derivation one pull of a terminal.',
  },
  {
    kind: 'table',
    caption: 'The census arithmetic — the two pipelines recited, their sources, terminals and verdicts, every number pinned.',
    head: ['The pipeline', 'The source', 'The terminals', 'The verdict'],
    rows: [
      ['the ratings pipeline', 'the five ratings {4, 5, 4, 5, 3}', 'mapToInt · sum · average', 'sum 21 — average 4.2'],
      ['the whole-roster terminals', 'the five filed fees', 'count · sum · average', 'count 5 · sum 10,400 · mean 2,080'],
    ],
  },
  {
    kind: 'formula',
    name: 'The whole-roster mean',
    latex: '10400 / 5 = 2080',
    note: 'The fee census the book has totalled since ch. 2 — five members, 10,400 rupees filed, the honest mean 2,080 — answered by three terminals on one roster stream.',
  },
  {
    kind: 'heading',
    text: 'The registers and the doorstep to the review',
  },
  {
    kind: 'para',
    text: 'Name the registers, because the census serves three of them and weights none of them. The Java SE Programmer I exam — the OCA — covers chs 1-6 of this book: the platform through the library spine. The Java SE Programmer II exam — the OCP — covers chs 4-8: the type machinery through the effective craft. The AP Computer Science A course rides chs 1-4: the platform through the type machinery. One book, three bills of lading, one census that serves all three — the rows are simply weighted differently by each register: the AP course never asks the lost update; the OCP leans on the recognition families and the traps; the OCA asks the constructor order, the close order and the laziness verdicts.',
  },
  {
    kind: 'para',
    text: 'Read the map and notice the double billing: chs 4-6 sit on two registers at once, the type machinery, the robustness machinery and the library spine being the ground both professional exams price. Chapter 9 stands outside all three — the synthesis is the book’s own unit, billed by no register and serving every one of them. That asymmetry is the honest last word on the book’s shape: the registers price the material, the synthesis prices the understanding, and the reader who owns both can sit any exam the platform’s ecosystem sets — the same doorsteps lesson 9.1 named: Backend Engineering’s Spring ecosystem beyond, the JVM’s language family beside, and the shelf’s next book waiting.',
  },
  {
    kind: 'figure',
    caption: 'The register map — the book’s nine chapters priced by three exams. The OCA lane spans chs 1-6, the OCP lane spans chs 4-8, the AP CS A lane spans chs 1-4; the bracket marks chs 4-6 as billed on two registers, and ch.9 — the synthesis — stands outside all three, serving each of them.',
    svg: jav92RegisterSvg(),
  },
  {
    kind: 'para',
    text: 'The study method is the one the eight reviews shipped and this census completes: one unit per week, one seat per day, the map redrawn on the middle day, the doorstep marked on the last. Walk a chapter’s lessons; re-run its worked programs on paper; drill its pinned numbers cold; rest before the next week begins. The final week is this board: cover the unit chips, read each row’s name, and recite its witness from memory — then uncover the chip and confirm the unit. Twenty-two rows at thirty seconds a row is eleven minutes a day for a week, and at the end of it the census is not revision any more; it is reflex.',
  },
  {
    kind: 'para',
    text: 'One doorstep remains inside the book. The next lesson is 9.R — the whole-book review, the last lesson of the last chapter: the platform recited one final time with every witness on one page, the four poles’ provenance cashed, and the reader handed to the doors — the server ecosystem of Backend Engineering, where the dependency injection of ch. 8 and the annotations of ch. 5 become a living framework; the JVM’s modern language family; and the shelf’s resumption, the DBMS book standing at 2 of 10. This census is the review’s drill book: 9.R will ask the rows one last time, and the reader who owns this lesson answers from reflex, not from recall.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census stands',
    text: 'The book taught nine chapters in thirty-eight lessons, and the registers will price that material in three dialects — predict, find, recognize — forever. The census is the standing answer: 8 shapes + 8 traps + 6 families, 22 rows, every row carrying its unit and its pinned witness. Learn the rows and you do not need the book to pass the registers; own the walks and you do not need the rows. Both, and the platform is yours for a career — which was the point of the whole book.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The card hands over the two classes — Member with a static counter incremented in its constructor, Guide extending Member and printing a second line after its super call — and five constructions in roster order: Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. What does the console show for the two Guide constructions, and what does count read at the end?',
        options: [
          'guide Asha certified, then member Asha born — the child body prints first — and count ends at 5.',
          'member Asha born only — the Guide body never runs — and count ends at 3.',
          'member Asha born, then guide Asha certified — but count ends at 3, because the Guide constructions dodge the increment.',
          'member Asha born, then guide Asha certified — the super rung first — and count ends at 5: five constructions, one increment each, in the one room.',
          'member Asha born, then guide Asha certified — but each Guide construction pays the increment twice, so count ends at 7.',
        ],
        answer: 3,
        explain: 'Option 3 is the honest walk: the super rung runs the Member body before the Guide body — the compiler inserts the free super(name, fee) call even when none is written — so member Asha born precedes guide Asha certified, and five constructions pay five increments in the one room, landing count at 5. Option 0 reverses the ladder: the child body cannot run before the parent body it extends. Option 1 invents a silent child body — the Guide body runs after the super rung — and drops the two Guide increments, two errors in one option. Option 2 gets the printing right but invents a dodged increment: the Guide door’s super call walks straight into the one room where the increment lives. Option 4 invents a double increment — a Guide construction is one construction; the super rung is where the increment lives, not an extra fee on top of it.',
      },
      {
        q: 'A Member variable holds a Guide — Member m = new Guide("Asha", 34, "Pune", 2400, 412) — and the Guide overrides annualFee() to return the 80 percent guide discount, while Member’s version returns the filed fee. What does System.out.println(m.annualFee()) print?',
        options: [
          '1,920 — the compiler checks the call against Member, but dispatch prices it on the Guide object on the heap: the override answers.',
          '2,400 — the variable’s declared type is Member, so the parent method answers.',
          '1,920 only after an explicit cast to Guide; through a Member variable the parent method answers.',
          'The program does not compile — a Member variable cannot name a Guide object.',
          '4,800 — the call runs both bodies, parent then child, and the answers add.',
        ],
        answer: 0,
        explain: 'Option 0 states the two-sided law: the declared type decides what COMPILES — annualFee() must exist on Member — while the heap object decides what RUNS, so the Guide override answers 1,920, the pinned discount $2,400 \\times 0.8 = 1,920$. Option 1 prices the call by the variable — the classic error this card exists to catch; the override replaced the parent plate in the dispatch table the moment it compiled. Option 2 invents a cast requirement: through a parent variable an override answers directly — a cast is needed only for child-only methods, which annualFee() is not. Option 3 invents a compile failure: a Guide IS-A Member, so the assignment is legal by the substitution the whole inheritance ladder built. Option 4 invents double dispatch — Java runs exactly one version, chosen by the dynamic type; the parent body is replaced, not stacked.',
      },
      {
        q: 'The card declares an ArrayList of Trail and an ArrayList of Member, then prints trails.getClass() == members.getClass(). What does the console show?',
        options: [
          'true — at run time both objects are java.util.ArrayList; the type argument is erased.',
          'false — each list carries its element type into run time.',
          'The program does not compile — == cannot compare two unrelated List references.',
          'true only while both lists are empty; add elements and it prints false.',
          'false — one side is ArrayList and the other is a compiler-generated List-of-Trail class.',
        ],
        answer: 0,
        explain: 'Option 0 is the erasure verdict: both getClass() calls answer the one raw class java.util.ArrayList, so the Class objects are identical and == prints true — the element types were compile-time labels, struck through before run time. Option 1 describes reification, the design Java does not use: the runtime carries no memory of the type argument. Option 2 invents a compile error — the comparison is between two Class objects, which is perfectly legal. Option 3 invents state-dependent types — emptiness changes nothing; the class of a list is settled at construction, not by its contents. Option 4 invents a compiler-generated class per type argument — that is exactly what erasure prevents; there is one ArrayList class, not a family of them.',
      },
      {
        q: 'The tiny walk: the shared counter holds 41. Desk A reads 41, adds one and writes 42. Desk B — holding the same stale 41 it read before A’s write landed — adds one and writes 42 too. What does the counter hold, and what never arrives?',
        options: [
          '43 — the second write builds on the first, so both increments land.',
          '42 — both desks wrote 42 from the same stale 41: one sign-up is lost, and the honest 43 never arrives.',
          '44 — each desk adds one to the counter it last saw, and the increments double.',
          'The program throws IllegalStateException — the language detects the collision at the second write.',
          'Either 42 or 43 — the outcome is random, so no honest prediction exists.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned tiny walk: the read-modify-write is three steps, not one; desk B read the 41 that desk A was about to replace, so B’s write lands 42 over A’s 42 — two sign-ups, one lost, the honest 43 never arrives. Option 0 assumes the writes compose — they do not; the second write clobbers the first, it does not build on it. Option 2 double-counts — only one increment per desk ever happens, and both desks wrote 42. Option 3 invents language-level collision detection — the race is silent by design, which is precisely the trap. Option 4 is half honest and wholly wrong for this card: other interleavings can indeed reach 43, which is why the race is dangerous, but the walk as printed — both desks holding 41, both writing 42 — deterministically holds 42, and that is the verdict the register asks for.',
      },
      {
        q: 'The card boxes four ints — Integer a = 100, Integer b = 100, Integer c = 200, Integer d = 200 — then prints a == b and c == d. What do the two lines show?',
        options: [
          'true and true — == on two boxed values always compares the numbers inside.',
          'false and false — == on two references never compares numbers.',
          'true and false — the cache serves −128 to 127, so the two boxed 100s are one shared object, while the two boxed 200s are two distinct objects.',
          'false and true — the cache compiles fresh objects for the small values and shares the large ones.',
          'The program does not compile — == cannot be applied to Integer references.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned cache verdict: the Integer cache hands back one shared object for every value from −128 to 127, so the two boxed 100s are the same object and == prints true; 200 stands outside the cache, so the two boxing conversions stamp two distinct objects and == prints false. Option 0 describes unboxing semantics — if one side of the comparison were the primitive int, the boxed side would unbox and the numbers would compare; between two Integer references, == is identity, not arithmetic. Option 1 overstates — within the cache the two references genuinely are one object, so true is not merely possible there but guaranteed. Option 3 inverts the cache bounds — the small values are shared, the large values fresh. Option 4 invents a compile error — == is legal on references; it compares identities, which is exactly why the register sets the card on it.',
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
            q: 'The close-order card, cold: a try-with-resources header opens roster.txt (A) then audit.txt (B); the body throws IOException("ledger torn"); on the way out B’s close throws IOException("log jam") and A’s close is clean. (a) In which order do the closes run? (b) Which exception does the caller catch, and which role does the other play? (c) How is the second one carried out?',
            solution: [
              'Take the header as the law: resources are closed in the REVERSE of their creation order, so A then B at creation means B then A at the close — audit.txt’s writer closes first, the roster reader closes second.',
              'So, the body’s throw is the primary: ledger torn is the exception that propagates to the caller’s arm — the body’s story is always the leading one.',
              'Now, B’s close throws on the way out: because a primary is already in flight, log jam is not lost and not primary — it is attached as a suppressed exception, riding alongside.',
              'Check the close that follows: A’s close runs second and is clean, so no third story is added — one primary, one rider, both preserved.',
              'Hence the caller catches ledger torn, and log jam is carried out by ex.getSuppressed()[0] — the reverse close order and the suppressed rider, both on one card.',
            ],
            answer: 'Closed B then A — the reverse of creation; the caller catches the primary ledger torn; log jam rides alongside as suppressed, carried out by getSuppressed()[0].',
          },
          {
            q: 'The laziness card, cold: the desk writes roster.stream().filter(m -> m.getTier() == \'G\') and stops — no terminal anywhere. (a) What runs when that statement executes? (b) How many passes over the roster happen? (c) What changes when .count() is appended? (d) What does the count answer, and what would the two survivors’ fees total?',
            solution: [
              'Take the fragment exactly as written: a source, one intermediate operation, and no terminal — the pipeline is a recipe, assembled and never cooked.',
              'So, nothing runs: intermediates are lazy, and a filter without a terminal does nothing — the pinned laziness verdict.',
              'Now, append .count(): the terminal is the tap — it pulls the source once, and only then does the filter’s test run, member by member, in one pass.',
              'Check the roster the filter walks: five members, two of tier G — Asha and Esha — so count answers 2.',
              'Hence the verdicts: 0 passes with no terminal, one pass with it; the count is 2, and the two guides’ filed fees total 2,400 + 2,400 = 4,800 — the guides filter of the census.',
            ],
            answer: 'Nothing runs and zero passes happen with no terminal; with .count() appended, one pass runs, count answers 2 (Asha and Esha), and the two guides’ fees total 4,800.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The find-the-bug card: the desk wants Chetan — the one maintenance-tier member — off the roster copy, and writes for (Member m : roster) { if (m.getTier() == \'M\') roster.remove(m); }. (a) Name the trap. (b) Why does the very next iteration throw ConcurrentModificationException? (c) Write the one-line fix. (d) How many members remain, and why does the fixed line not throw?',
            solution: [
              'Take the fragment as the register hands it over: an enhanced for over roster, with a structural remove from the same roster inside the loop body.',
              'So, name the trap: the for-each remove — a standing row of the census’s trap bench, unit ch.6.',
              'Now, why it throws: the enhanced for walks a hidden iterator, and that iterator expects the list it was handed; the structural change invalidates it, and the very next hasNext or next ask detects the change and throws ConcurrentModificationException.',
              'Check the fix, one line: roster.removeIf(m -> m.getTier() == \'M\'); — the library’s own door removes every match in a single managed pass.',
              'Hence the outcome: Chetan removed, 4 of the 5 members remain, and no exception — removeIf makes its structural changes on its own terms, never under an iterator’s feet.',
            ],
            answer: 'The trap is the for-each remove; the hidden iterator detects the mid-loop structural change and throws on the next ask; the fix is roster.removeIf(m -> m.getTier() == \'M\'); and 4 of 5 members remain.',
          },
          {
            q: 'The constructor-order card, restored to the full doors: Member declares private static int count = 0, its 6-arg room increments it, and its six fields are assigned there; Guide extends Member, confers the G tier itself through a 5-fact door, and its body adds leadCount 3. The desk constructs the roster in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door — and each construction prints its rung lines as in Illustration 1. (a) Trace new Guide("Asha", 34, "Pune", 2400, 412) rung by rung and predict all seven fields of the newborn. (b) Give the console order. (c) What does count read at the end?',
            solution: [
              'Take the ladder in order: the static rung ran once at class load — count set to 0 — and Asha’s construction then climbs rung by rung, the super rung first.',
              'So, the super call is super("Asha", 34, "Pune", \'G\', 2400, 412): the Guide class confers the guide tier itself, and the Member room assigns all six parent fields — name Asha, age 34, city Pune, tier G, fee 2,400, km 412 — then increments count 0 → 1 and prints member Asha born.',
              'Now, the child rung runs last: the Guide body adds leadCount 3 and prints guide Asha certified — seven fields on the newborn, the parent half complete before the child half began.',
              'Check the remaining constructions: Bala, Chetan and Divya walk the plain 6-arg door — count 2, 3, 4 — and Esha’s Guide door lifts the counter to 5, printing her member line then her guide line.',
              'Hence the console: member Asha born, guide Asha certified, member Bala born, member Chetan born, member Divya born, member Esha born, guide Esha certified — and count reads 5, one increment per construction in the one room.',
            ],
            answer: 'Asha’s newborn carries name Asha, age 34, city Pune, tier G, fee 2,400, km 412, leadCount 3 — the six parent fields assigned in the Member room before the Guide body ran. The console prints the two Guide constructions parent-line-first; count ends at 5.',
            figures: [
              {
                caption: 'The constructor-order trace: the ladder for one Guide construction — the static rung once at class load, the super rung (the Member body) running first with the increment, the child rung (the Guide body) running last — beside the shared counter’s walk 0 → 5 across the five roster constructions.',
                svg: jav92TraceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The lost-update card, cold: the shared registration counter holds 41; desk A in Pune reads 41; desk B in Nashik reads 41 before A’s write lands; A adds one and writes 42; B adds one and writes 42. (a) Name the three-step census that failed. (b) What does the counter hold, and what happened to the honest 43? (c) Name the two doors that restore honesty, and state the broken counter at scale — the two-desk 1,000-each walk and its honest total.',
            solution: [
              'Take the walk as printed: read — modify — write, three separate steps; the language never promised that the three-step sequence was atomic, and the two desks interleaved inside it.',
              'So, both desks held the same stale 41: A’s write of 42 landed first, then B’s write of 42 landed on top of it — the second write clobbers, it does not compose.',
              'Now, the verdict: the counter holds 42; two sign-ups happened; one is lost; the honest 43 never arrives — the pinned tiny walk of the census.',
              'Check the two doors that restore honesty: the lock door — synchronized makes the read-modify-write one indivisible step per desk, so each desk’s 1,000 lands whole and the total is the honest 2,000; the CAS door — the compare-and-swap write retries when the expected value has moved underneath it, so desk B cannot write 42 over 42 unnoticed.',
              'Hence the card’s lesson: the race is silent — no exception, no log, just a wrong number — which is exactly why the concurrency census bills it as the standing trap, and why the two doors are drilled until they are reflex.',
            ],
            answer: 'The failed sequence is the non-atomic read-modify-write; the counter holds 42 with the honest 43 never arriving; the lock door and the CAS door both restore honesty, and at scale the two desks’ 1,000-each totals land as the honest 2,000.',
            figures: [
              {
                caption: 'The lost-update trace: the shared counter at 41, both desks reading the same 41, both writing 42 — the three-step read → modify → write census on the left strip, the honest 43 struck through on the right, never arriving.',
                svg: jav92LostSvg(),
              },
            ],
          },
          {
            q: 'The census arithmetic, cold. (a) State the census table’s row count and its three bands. (b) The ratings pipeline: give the source, the sum and the average. (c) The whole-roster terminals: give the count, the sum and the mean. (d) Name the register that bills chs 4-8, and the span that is billed on two registers at once.',
            solution: [
              'Take the board band by band: 8 question shapes + 8 find-the-bug traps + 6 recognition families — the census table carries 22 rows, every row with its unit and its pinned witness.',
              'So, the ratings pipeline: the five ratings {4, 5, 4, 5, 3} ride mapToInt, the sum terminal answers 21, and the average is $21 / 5 = 4.2$.',
              'Now, the whole-roster terminals on the five filed fees: count answers 5, sum answers 10,400, and the mean is $10,400 / 5 = 2,080$.',
              'Check the registers: the Java SE Programmer II — the OCP — bills chs 4-8; the OCA bills chs 1-6 and the AP CS A units ride chs 1-4, so the span billed on two registers at once is chs 4-6.',
              'Hence the arithmetic and the map in one recitation: 8 + 8 + 6 = 22 rows; 21 and 4.2 on the ratings pipeline; 5, 10,400 and 2,080 on the whole roster; the OCP over chs 4-8; chs 4-6 double-billed.',
            ],
            answer: '8 + 8 + 6 = 22 rows. The ratings: {4, 5, 4, 5, 3}, sum 21, average 4.2. The whole roster: count 5, sum 10,400, mean 2,080. The OCP bills chs 4-8; the OCA chs 1-6; the AP units chs 1-4 — so chs 4-6 are billed on two registers at once.',
          },
        ],
      },
    ],
  },
]
