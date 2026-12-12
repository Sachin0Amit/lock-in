import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE RELEASE TIMELINE: Oak 1991, Java 1995,        */
/* Java 9 (2017) the module break, the six-month cadence since 2018,  */
/* the LTS line 8 / 11 / 17 / 21 / 25 (25 current, Sept 2025).       */
/* ------------------------------------------------------------------ */

function jav12TimelineSvg(): string {
  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 398" role="img" aria-label="The release timeline: Oak 1991, the Java launch 1995, Java 9 in 2017 as the module-system break, the six-month cadence since 2018, and the LTS line 8, 11, 17, 21, 25 with Java 25 the current LTS in the club year 2026">`
  )
  parts.push(
    `<text x="440" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">The release ledger — Oak to the club year</text>`
  )
  parts.push(
    `<text x="868" y="26" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">spacing not to scale</text>`
  )
  parts.push(`<line x1="70" y1="190" x2="842" y2="190" stroke="#334155" stroke-width="2"/>`)
  parts.push(`<polygon points="842,184 856,190 842,196" fill="#334155"/>`)

  const ticks = [100, 240, 380, 520, 660, 790]
  ticks.forEach((x) => {
    parts.push(`<line x1="${x}" y1="176" x2="${x}" y2="204" stroke="#64748b" stroke-width="2"/>`)
  })

  // 1991 — below the axis
  parts.push(
    `<text x="100" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">1991</text>`
  )
  parts.push(
    `<text x="100" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Oak — Gosling, Sun</text>`
  )
  parts.push(
    `<text x="100" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the consumer-devices seed</text>`
  )

  // 1995 — above the axis
  parts.push(
    `<text x="240" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">renamed Java —</text>`
  )
  parts.push(
    `<text x="240" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the SunWorld launch</text>`
  )
  parts.push(
    `<text x="240" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">1995</text>`
  )

  // 2017 — below the axis
  parts.push(
    `<text x="380" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2017</text>`
  )
  parts.push(
    `<text x="380" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Java 9 —</text>`
  )
  parts.push(
    `<text x="380" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the module-system break</text>`
  )

  // 2018 — above the axis
  parts.push(
    `<text x="520" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the cadence begins —</text>`
  )
  parts.push(
    `<text x="520" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a release every six months</text>`
  )
  parts.push(
    `<text x="520" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2018</text>`
  )

  // 2025 — below the axis
  parts.push(
    `<text x="660" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2025</text>`
  )
  parts.push(
    `<text x="660" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Java 25 — September,</text>`
  )
  parts.push(
    `<text x="660" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the new LTS</text>`
  )

  // 2026 — above the axis
  parts.push(
    `<text x="790" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the club year runs</text>`
  )
  parts.push(
    `<text x="790" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">on Java 25 — current LTS</text>`
  )
  parts.push(
    `<text x="790" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2026</text>`
  )

  // the 4-year bracket between 1991 and 1995
  parts.push(`<line x1="108" y1="282" x2="232" y2="282" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<line x1="108" y1="277" x2="108" y2="287" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<line x1="232" y1="277" x2="232" y2="287" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(
    `<text x="170" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">4 years — Oak to Java</text>`
  )

  // the LTS strip
  parts.push(
    `<text x="12" y="322" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#334155">the LTS line — every third release</text>`
  )
  parts.push(`<line x1="240" y1="348" x2="795" y2="348" stroke="#94a3b8" stroke-width="1.5"/>`)
  const lts: { x: number; label: string; current: boolean }[] = [
    { x: 260, label: '8', current: false },
    { x: 400, label: '11', current: false },
    { x: 540, label: '17', current: false },
    { x: 680, label: '21', current: false },
    { x: 810, label: '25', current: true },
  ]
  lts.forEach((n) => {
    const fill = n.current ? '#059669' : '#334155'
    parts.push(`<circle cx="${n.x}" cy="348" r="15" fill="${fill}"/>`)
    parts.push(
      `<text x="${n.x}" y="353" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">${n.label}</text>`
    )
  })
  parts.push(
    `<text x="810" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#059669">current LTS</text>`
  )
  parts.push(
    `<text x="440" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Java 25 (September 2025) is the current LTS as the club year 2026 runs</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE GC LEAK LEDGER: the same 12-record season  */
/* priced under C (12 malloc, 9 free, 3 leaked) and under Java        */
/* (12 objects, 0 free calls, 3 reclaimed by the collector).          */
/* ------------------------------------------------------------------ */

function jav12GcLeakSvg(): string {
  const abandoned = new Set([3, 7, 11])
  const chipRow = (x0: number, y0: number, danger: string, dangerText: string, safeStroke: string): string[] => {
    const out: string[] = []
    for (let i = 1; i <= 12; i++) {
      const col = (i - 1) % 4
      const row = Math.floor((i - 1) / 4)
      const x = x0 + col * 48
      const y = y0 + row * 34
      if (abandoned.has(i)) {
        out.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="4" fill="${danger}"/>`)
        out.push(
          `<text x="${x + 20}" y="${y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">T${i}</text>`
        )
      } else {
        out.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="4" fill="#e2e8f0" stroke="${safeStroke}" stroke-width="1"/>`)
        out.push(
          `<text x="${x + 20}" y="${y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">T${i}</text>`
        )
      }
    }
    void dangerText
    return out
  }

  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 350" role="img" aria-label="The GC leak ledger: under C, 12 allocations with 9 frees and 3 leaked; under Java, 12 objects with 0 free calls and the 3 abandoned records reclaimed by the collector">`
  )
  parts.push(`<rect x="12" y="14" width="420" height="322" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<rect x="448" y="14" width="420" height="322" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)

  // left — C, the manual ledger
  parts.push(
    `<text x="222" y="40" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">C — the manual ledger</text>`
  )
  parts.push(
    `<text x="222" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2026 season: 12 trip records</text>`
  )
  parts.push(...chipRow(130, 76, '#dc2626', '', '#94a3b8'))
  parts.push(
    `<text x="130" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">9 freed — free() called, discipline held</text>`
  )
  parts.push(
    `<text x="130" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">3 leaked — abandoned, never returned</text>`
  )
  parts.push(`<rect x="42" y="236" width="360" height="26" rx="4" fill="#334155"/>`)
  parts.push(
    `<text x="222" y="253" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">12 malloc · 9 free · 3 leaked</text>`
  )
  parts.push(
    `<text x="222" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every block must be returned exactly once —</text>`
  )
  parts.push(
    `<text x="222" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one missed free is a leak that outlives the trip</text>`
  )

  // right — Java, the collector's ledger
  parts.push(
    `<text x="658" y="40" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Java — the collector’s ledger</text>`
  )
  parts.push(
    `<text x="658" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the same season: 12 trip records</text>`
  )
  parts.push(...chipRow(566, 76, '#059669', '', '#2563eb'))
  parts.push(
    `<text x="566" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">9 live — a reference still reaches them</text>`
  )
  parts.push(
    `<text x="566" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">3 abandoned — reclaimed by the collector</text>`
  )
  parts.push(`<rect x="478" y="236" width="360" height="26" rx="4" fill="#059669"/>`)
  parts.push(
    `<text x="658" y="253" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">12 objects · 0 free calls · 3 reclaimed</text>`
  )
  parts.push(
    `<text x="658" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no free call exists — reachability is the only signal,</text>`
  )
  parts.push(
    `<text x="658" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and the collector reclaims on its own schedule</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE BUZZWORD CENSUS PLATE: the 11 words in the */
/* Horstmann order, each with its owner; the three priced here ticked. */
/* ------------------------------------------------------------------ */

function jav12BuzzSvg(): string {
  const words: { n: number; word: string; status: string; priced: boolean }[] = [
    { n: 1, word: 'Simple', status: 'priced here — removals', priced: true },
    { n: 2, word: 'Object-Oriented', status: '→ ch.3 + the OOP book', priced: false },
    { n: 3, word: 'Distributed', status: '→ the library chapters', priced: false },
    { n: 4, word: 'Robust', status: 'priced here ✓', priced: true },
    { n: 5, word: 'Secure', status: '→ lesson 1.1 · the verifier', priced: false },
    { n: 6, word: 'Architecture-Neutral', status: '→ lesson 1.1 · bytecode', priced: false },
    { n: 7, word: 'Portable', status: '→ ch.2 · the fixed int', priced: false },
    { n: 8, word: 'Interpreted', status: '→ lesson 1.1 · the interpreter', priced: false },
    { n: 9, word: 'High-Performance', status: '→ lesson 1.1 · the JIT tiers', priced: false },
    { n: 10, word: 'Multithreaded', status: 'priced here ✓ the threads bet', priced: true },
    { n: 11, word: 'Dynamic', status: '→ ch.5 · runtime types', priced: false },
  ]

  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 436" role="img" aria-label="The buzzword census plate: the eleven white-paper words in the Horstmann order, each with its owning seat — Simple, Robust and Multithreaded priced in this lesson, the other eight forwarded">`
  )
  parts.push(
    `<text x="440" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">The buzzword census — 11 words, the Horstmann order</text>`
  )
  parts.push(
    `<text x="440" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 1995 Sun white paper — each word a design bet</text>`
  )
  parts.push(`<line x1="40" y1="62" x2="840" y2="62" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<line x1="440" y1="70" x2="440" y2="366" stroke="#94a3b8" stroke-width="1"/>`)

  words.forEach((w, i) => {
    const left = i < 6
    const yc = left ? 92 + i * 52 : 92 + (i - 6) * 52
    const cx = left ? 60 : 466
    const wx = left ? 82 : 488
    const sx = left ? 248 : 654
    parts.push(`<circle cx="${cx}" cy="${yc}" r="14" fill="#334155"/>`)
    parts.push(
      `<text x="${cx}" y="${yc + 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">${w.n}</text>`
    )
    parts.push(
      `<text x="${wx}" y="${yc + 4}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${w.word}</text>`
    )
    const color = w.priced ? '#059669' : '#2563eb'
    parts.push(
      `<text x="${sx}" y="${yc + 4}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${color}">${w.status}</text>`
    )
  })

  parts.push(
    `<text x="440" y="400" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">three of the eleven priced in full here — Simple, Robust, Multithreaded</text>`
  )
  parts.push(
    `<text x="440" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the other eight forwarded to their owning chapters and seats</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Lesson 1.2 — The Design Bets Priced — last third: the release       */
/* ledger, the close, the quiz and the exercises.                      */
/* ------------------------------------------------------------------ */

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'The release ledger — pricing that never stops',
  },
  {
    kind: 'para',
    text: 'A language’s bets are not priced once; Java keeps a release ledger, and two breaks in it matter for reading any version number you will meet. The first is Java 9, in 2017 — the module-system break: the platform, which had grown into a single monolith, was split into modules, self-contained units of code with declared boundaries, a redesign that changed how large applications are organized and how the platform itself is shipped. The second is the cadence: since 2018, a release ships every six months, in March and September. The cadence changed what a version number means — no single release is allowed to be an occasion anymore. Features arrive in the release that is ready, and the world stops bracing for them.',
  },
  {
    kind: 'para',
    text: 'Not every release is meant to be lived on. Every third release is designated a long-term-support release — the LTS line reads 8, 11, 17, 21, 25 — and the designation is a promise about maintenance, not about features: an LTS release receives fixes for years, while the six-month releases between the LTS stops serve as the proving ground where features mature in public. The arithmetic of the line follows from the cadence: with a release every six months and every third one designated, two non-LTS releases stand between consecutive LTS stops. As the club year 2026 runs, the current LTS is Java 25, from September 2025. The club’s own tooling policy, which Esha the archivist enforces every January, is to pin the season’s tools to the current LTS and let the proving-ground releases prove things on somebody else’s machine — and in December 2026, when this chapter was priced, that policy still said 25.',
  },
  {
    kind: 'figure',
    caption:
      'The release ledger: Oak 1991, the rename and the 1995 SunWorld launch, Java 9 (2017) the module-system break, the six-month cadence since 2018 (March · September), and the LTS line 8 · 11 · 17 · 21 · 25 — every third release — with Java 25, from September 2025, the current LTS as the club year 2026 runs. Spacing not to scale.',
    svg: jav12TimelineSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'cadence',
        def: 'the fixed release rhythm: since 2018, a Java release every six months, shipping in March and September.',
      },
      {
        term: 'LTS (long-term support)',
        def: 'the every-third-release designation for versions meant to be built on and maintained for years; the line is 8, 11, 17, 21, 25.',
      },
      {
        term: 'module',
        def: 'a self-contained unit of code with declared boundaries; Java 9, in 2017, reorganized the platform around them.',
      },
    ],
  },
  {
    kind: 'list',
    items: [
      'No pointer arithmetic — solves: memory cannot be walked off an array; charges: address-level tricks are gone.',
      'No operator overloading — solves: every operator means one thing; charges: the String + exception must be remembered.',
      'No unsigned types — solves: one honest signed world; charges: unsigned arithmetic lives in library methods.',
      'No goto — solves: structured control flow only; charges: a reserved word the grammar never uses.',
      'No header files — solves: one declaration, no drifting copy; charges: the compiler reads whole compiled units.',
      'No malloc / free — solves: no forgotten returns; charges: allocation control surrendered.',
      'Garbage collection — solves: leaks, dangling pointers, double frees; charges: pauses, overhead, reachability-only usefulness.',
      'Interfaces — solve: the diamond of state cannot form; charge: indirection on every promised call.',
      'Checked exceptions — solve: the compiler demands a recovery list; charge: ceremony on every caller, with RuntimeException and Error as the priced escape.',
    ],
  },
  {
    kind: 'para',
    text: 'This lesson priced the bets; the next seat cashes them. Lesson 1.3 walks the first program through the real toolchain — javac the compiler, java the launcher, and the banner the club prints — and every promise priced here becomes a command you can run. Beyond the unit, chapter 2 begins the language proper: types, operators, control flow, strings, arrays — the AP CS A ground, and the place where the removals stop being history and start being the shape of every program you write. The reading discipline to carry forward is the ledger itself: when a Java program surprises you, ask which bet’s price column you have just met, and the surprise becomes a receipt.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the registers want from this lesson',
    text: 'OCA and OCP trivia ground: the eleven buzzwords and their order, the six removals, the one sanctioned overloading, the single-inheritance rule, and the cadence-LTS line — all standing multiple-choice fare. AP CS A does not quiz the history; it silently assumes the consequences, and predict-the-output items from ch.2 onward reward exactly the removals priced here. The find-the-bug spine begins in ch.3, when you will be handed fragments whose bug is a bet’s price misread as a defect — a String + that surprised someone, an interface call that cost indirection, a checked exception someone tried to ignore. Price the bug before you fix it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The 1995 Sun white-paper overview listed Java’s design goals as a census of buzzwords. Which statement is exactly right?',
        options: [
          'The census has nine buzzwords, with Simple first and Dynamic ninth.',
          'The census has ten buzzwords, with Architecture-Neutral sixth and Dynamic tenth.',
          'The census has eleven buzzwords, with Architecture-Neutral first and Simple sixth.',
          'The census has eleven buzzwords, with Simple first, Architecture-Neutral sixth and Dynamic eleventh.',
          'The census has twelve buzzwords, with Portable eleventh and Dynamic twelfth.',
        ],
        answer: 3,
        explain:
          'The white-paper census is eleven words in the Horstmann order, and the anchors are the ones to memorise: Simple first, Architecture-Neutral sixth, Dynamic eleventh. Option 0 undercounts (nine) and misplaces Dynamic; option 1 undercounts (ten); option 2 has the count right but swaps the anchors — Architecture-Neutral is sixth, not first, and Simple is first, not sixth; option 4 overcounts (twelve) and puts Portable where Dynamic belongs.',
      },
      {
        q: 'Which statement prices the one sanctioned overloading exception exactly right?',
        options: [
          'Every operator in Java can be overloaded by a class, so + is nothing special.',
          'No operator can be overloaded — Java even refuses to join String values with +.',
          'Only the comparison operators can be overloaded, to order club records.',
          'The cast operator is the sanctioned exception, because every type change goes through it.',
          'Operator overloading is removed, with one sanctioned exception: + concatenates String values — "Kalsubai" + " trail" gives "Kalsubai trail".',
        ],
        answer: 4,
        explain:
          'The removal is general — no class may redefine any operator — and the single exception belongs to the language, not to any class: + joins String values, so "Kalsubai" + " trail" is "Kalsubai trail". Option 0 invents a license nobody has; option 1 denies the exception every banner program uses; option 2 invents a comparison license that does not exist; option 3 confuses casting (a conversion between types) with overloading (redefining an operator’s meaning).',
      },
      {
        q: 'The club’s season ledger holds 12 trip records in memory, and 3 of them are abandoned — no reference reaches them. Under Java’s GC bet, how many free calls does the ledger need, and what happens to the 3 abandoned records?',
        options: [
          '12 free calls, one per record — the collector only watches.',
          '0 free calls — the language has none; the collector finds the 3 abandoned records unreachable and reclaims them.',
          '3 free calls, one per abandoned record; the 9 live records free themselves.',
          '9 free calls — the collector demands frees for the live records only.',
          '1 free call at season’s end, releasing the whole ledger at once.',
        ],
        answer: 1,
        explain:
          'The bet deletes the call, not the bookkeeping: Java has no free, so the honest count is 0 free calls, and the collector’s reachability walk reclaims exactly the 3 abandoned records while the 9 live ones stay. Option 0 prices the collector as a spectator; option 2 invents a per-abandonment call and a self-freeing trick; option 3 restores C’s discipline halfway, and the bet does not work halfway; option 4 invents a bulk release call that does not exist.',
      },
      {
        q: 'Why can the diamond of state not form in Java?',
        options: [
          'Because a class may have many superclasses but only one interface, so state cannot multiply.',
          'Because Java bans interfaces, forcing every design through a single class.',
          'Because a class has one superclass — state arrives on exactly one path — and interfaces carry no state, so contracts multiply without duplicating fields.',
          'Because goto is reserved, so control flow cannot jump between parents.',
          'Because the garbage collector reclaims the second parent’s fields before the diamond can close.',
        ],
        answer: 2,
        explain:
          'The rule is one superclass, many interfaces: state flows down a single path, and interfaces are contracts with no instance fields, so however many a class implements, no field can arrive twice — and “which headcount?” can never be asked. Option 0 inverts the rule; option 1 bans the very mechanism that solves the problem; option 3 drags in a control-flow removal that has nothing to do with inheritance; option 4 invents a collector duty — the collector reclaims unreachable objects, it does not referee inheritance.',
      },
      {
        q: 'Which line of the release ledger is exactly right?',
        options: [
          'Since 2018 a release ships every six months (March and September); every third release is LTS — the line is 8, 11, 17, 21, 25 — and Java 25, from September 2025, is the current LTS as the club year 2026 runs.',
          'Since 2018 a release ships every three years, so every release is an LTS by default.',
          'Since 2010 a release ships yearly, and only Java 9 (2017) and Java 25 (2025) are LTS.',
          'Java 9 (2017) began the six-month cadence; the LTS line is 9, 11, 13, 17, 19, 21, 23, 25.',
          'The LTS line is 8, 11, 17, 21, 25, and Java 21 is the current LTS in 2026.',
        ],
        answer: 0,
        explain:
          'Three pinned facts compose the correct line: the cadence (since 2018, every six months, March and September), the every-third designation (the LTS line 8, 11, 17, 21, 25), and the current LTS (Java 25, from September 2025) as 2026 runs. Option 1 turns the six months into three years; option 2 invents a yearly cadence since 2010 and the wrong LTS pair; option 3 puts the cadence’s start at Java 9 — the module break was 2017, the cadence is since 2018 — and lists odd-numbered stops; option 4 has the line right but the current LTS wrong — 25, not 21.',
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
            q: 'Recite the white-paper census: list the eleven buzzwords in the Horstmann order, and mark the ones this lesson prices in full.',
            solution: [
              'Take the census as pinned: eleven words, in the Horstmann order, with Simple first, Architecture-Neutral sixth, and Dynamic eleventh.',
              'So, write the line: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic.',
              'Now, check each word against the pricing map: this lesson priced Simple (the removal ledger), Robust (the pointer removal, the GC bet, checked exceptions) and Multithreaded (the threads bet) in full.',
              'The other eight forward out: Object-Oriented to ch.3 and the OOP book, Distributed to the library chapters, Secure, Architecture-Neutral, Interpreted and High-Performance to lesson 1.1’s platform ground, Portable to ch.2’s fixed-size types, and Dynamic to ch.5’s runtime types.',
              'Hence 3 of the 11 are priced here and 8 are forwarded — and every forward reference is a receipt, not a shrug.',
            ],
            answer: 'priced here: Simple, Robust, Multithreaded — 3 of the 11; the other 8 forwarded to their owning seats.',
            figures: [
              {
                caption:
                  'The buzzword census plate: the eleven white-paper words in the Horstmann order, each with its owning seat — the three priced in this lesson ticked in emerald.',
                svg: jav12BuzzSvg(),
              },
            ],
          },
          {
            q: 'State the removal census — the six deletions priced against C++ — and give each one’s problem column in a phrase.',
            solution: [
              'Take the simple bet as pinned: six removals priced against C++ — pointers, overloading, unsigned, goto, headers, malloc/free.',
              'So, the six: no pointer arithmetic; no operator overloading (one sanctioned exception, + on String); no unsigned types; no goto; no header files; no manual memory management.',
              'Now, phrase the problem column of each: pointers — a reference cannot be walked off an array; overloading — every operator means exactly one thing; unsigned — one honest signed world, no silent flavor switch; goto — structured control flow, one way in and one way out; headers — one declaration, no drifting copy; malloc/free — no forgotten returns, no manual bookkeeping.',
              'Check the count: six removals, matching the pinned census.',
              'Hence the pattern: every removal deletes a failure mode and pairs with something the platform does instead — bounds checks, one fixed meaning, library methods, structured statements, the class file, the collector.',
            ],
            answer:
              'six removals: pointer arithmetic, operator overloading (except + on String), unsigned types, goto, header files, manual memory management.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the GC bet on the season ledger: 12 trip records, 3 abandoned. Give the C walk and the Java walk, with every count named.',
            solution: [
              'Take the census: 12 trip records in memory — the club’s 12 trips over its 3 trails — and 3 abandoned, no reference reaching them, so 9 records stay live.',
              'So, the C walk owes 12 malloc calls and demands 12 free calls; the abandoned 3 cannot be freed once their last references are gone, and the honest tired-Friday exit is 9 frees and 3 leaks.',
              'Now, the Java walk: 12 objects on the heap and 0 free calls, because the language has no free to forget.',
              'Check the collector’s side: the reachability walk finds the 3 abandoned records unreachable and reclaims them; the 9 live records are still referenced and stay.',
              'Hence the two columns: solved — leaks, dangling pointers and double frees become unwriteable because the failing call does not exist; charged — pauses, the collector’s overhead, and reachability-only usefulness, since the collector cannot read intent.',
            ],
            answer: 'C: 12 malloc, 9 free, 3 leaked. Java: 12 objects, 0 free calls, 3 reclaimed, 9 kept.',
            figures: [
              {
                caption:
                  'The leak ledger priced both ways: C — 12 allocations, 9 frees, 3 leaked; Java — 12 objects, 0 free calls, the 3 abandoned reclaimed by the collector.',
                svg: jav12GcLeakSvg(),
              },
            ],
          },
          {
            q: 'Walk the diamond both ways for a ClubEvent that must be both a guided walk and a fund-raiser. Why can the diamond of state not form in Java, and what does the answer charge?',
            solution: [
              'Take the club’s event: one ClubEvent that must carry a headcount limit and collect donations — both roles plausibly want a headcount.',
              'So, the C++ walk lets ClubEvent inherit GuidedWalk and FundRaiser, each carrying its own headcount field, and the event holds two headcounts — the diamond of state; C++’s own repair, virtual inheritance, is priced as extra mechanism with subtle rules.',
              'Now, the Java walk: ClubEvent extends TrailEvent — the one superclass, which owns headcount exactly once — and implements GuidedWalk and FundRaiser, two contracts that carry no state.',
              'Check the paths: state arrives on exactly one path, so no field can arrive twice; the promises arrive on two paths, so the contracts multiply freely.',
              'Hence the rule and its price: one superclass, many interfaces — the diamond of state cannot form, and the charge is indirection, since every promised call is honored by way of the contract.',
            ],
            answer:
              'one superclass (TrailEvent, owning headcount once) + many interfaces (GuidedWalk, FundRaiser) — zero ambiguity; the price is indirection.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The release ledger, reasoned out: given that Java 9 shipped in 2017, the cadence since 2018 is a release every six months in March and September, and every third release is designated LTS — derive the LTS spacing and name the current LTS for the club year 2026.',
            solution: [
              'Take the pinned facts: Java 9 in 2017 was the module-system break; since 2018, a release every six months, March and September; every third release is LTS, and the LTS line is 8, 11, 17, 21, 25.',
              'So, the designation arithmetic: if every third release is LTS, then exactly two non-LTS releases — the proving-ground releases — stand between consecutive LTS stops.',
              'Now, walk the line: after 8 come two intermediate releases, then 11; the pattern repeats to 17, then 21, then 25.',
              'Check the calendar shape: two releases per year, every March and September, with the LTS stop landing every third release — the proving ground never closes.',
              'Hence the current LTS for the club year: Java 25, from September 2025 — the one Esha pins the club tools to, still current as December 2026 closes.',
            ],
            answer:
              'two non-LTS releases between consecutive LTS stops; Java 25 (September 2025) is the current LTS in the club year 2026.',
          },
          {
            q: 'Price the applet bet honestly: what died, what stayed, and why does the census keep them apart?',
            solution: [
              'Take the 1995 launcher: the applet — a program shipped inside a web page and executed by the browser’s plug-in machinery, needing no installation on the visitor’s machine.',
              'So, when browser vendors removed the plug-ins after years of security incidents, the delivery channel died with them — the applet bet failed with its launcher.',
              'Now, the platform bets — bytecode, garbage collection, memory safety — never depended on the browser: they live in the JVM, which servers and desktops run regardless of what browsers do.',
              'Check the lesson of the split: the eleven-buzzword census is a list of design goals, not market positions — the goals priced in this lesson survived the launcher’s death.',
              'Hence the honesty rule: keep the dead launcher and the living platform apart — the applet is history, the bets are the language — and confusing the two is the classic exam trap.',
            ],
            answer:
              'the applet died with the browser plug-ins; the platform bets (bytecode, GC, safety) stayed, because they live in the JVM, not the browser.',
          },
        ],
      },
    ],
  },
]
