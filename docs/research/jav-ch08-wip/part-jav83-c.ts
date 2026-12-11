import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TEST CYCLE: the red-green-refactor loop with     */
/* the arrange-act-assert phases of a single test inside — and the     */
/* two honesties of the census pinned in the bottom strip.             */
/* ------------------------------------------------------------------ */

function jav83TestSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 448" role="img" aria-label="The test census — the red-green-refactor cycle. Node 1, RED: write the failing test, watch it fail first. Node 2, GREEN: make it pass, the simplest honest code. Node 3, REFACTOR: clean the design, run the tests again. The return arrow runs from refactor back to red: run again — every new behaviour rides the cycle. Inside, the three phases of one test: arrange — build the world the test needs, the roster, the inputs, the expected answer; act — call the behaviour under test, the one line that does the work; assert — compare the verdict with assertEquals, assertTrue, assertThrows. Bottom strip: @Test marks the method as a test — the frame finds it and runs it; coverage measures what ran, not what was checked — the honest test fails when the code breaks.">`)
  parts.push(`<defs><marker id="jav83cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the test census — the red-green-refactor cycle</text>`)
  const nodes = [
    { x: 24, cx: 134, t: '1 · RED', c: '#dc2626', s1: 'write the failing test', s2: 'watch it fail first' },
    { x: 290, cx: 400, t: '2 · GREEN', c: '#059669', s1: 'make it pass', s2: 'the simplest honest code' },
    { x: 556, cx: 666, t: '3 · REFACTOR', c: '#7c3aed', s1: 'clean the design', s2: 'run the tests again' },
  ]
  for (const n of nodes) {
    parts.push(`<rect x="${n.x}" y="56" width="220" height="80" rx="10" fill="#e2e8f0" stroke="${n.c}" stroke-width="2"/>`)
    parts.push(`<text x="${n.cx}" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="${n.c}">${n.t}</text>`)
    parts.push(`<text x="${n.cx}" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.s1}</text>`)
    parts.push(`<text x="${n.cx}" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.s2}</text>`)
  }
  parts.push(`<line x1="246" y1="96" x2="286" y2="96" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<line x1="512" y1="96" x2="552" y2="96" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<polyline points="666,136 666,166 134,166 134,142" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<text x="400" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">run again — every new behaviour rides the cycle</text>`)
  // the three phases of one test
  parts.push(`<rect x="24" y="204" width="752" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">inside one test — the three phases</text>`)
  const phases = [
    { y: 242, c: '#2563eb', t: 'arrange', s: 'build the world the test needs — the roster, the inputs, the expected answer' },
    { y: 276, c: '#059669', t: 'act', s: 'call the behaviour under test — the one line that does the work' },
    { y: 310, c: '#d97706', t: 'assert', s: 'compare the verdict — assertEquals, assertTrue, assertThrows' },
  ]
  for (const p of phases) {
    parts.push(`<rect x="44" y="${p.y}" width="92" height="26" rx="13" fill="${p.c}"/>`)
    parts.push(`<text x="90" y="${p.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${p.t}</text>`)
    parts.push(`<text x="152" y="${p.y + 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${p.s}</text>`)
  }
  parts.push(`<rect x="24" y="370" width="752" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">@Test marks the method as a test — the frame finds it and runs it</text>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">coverage measures what ran, not what was checked — the honest test fails when the code breaks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CACHE PLATE: the boxed-comparison mechanism   */
/* drawn as two panels — the shared cached 100 (== true) and the two  */
/* fresh 200s (== false) — the fix riding in the bottom strip.         */
/* ------------------------------------------------------------------ */

function jav83BoxPlateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 368" role="img" aria-label="The cache plate — why two boxed 100s print true and two boxed 200s print false. Left panel, two boxed 100s: two variables, seatsA and seatsB, both point to one shared box holding 100 — the cached object, because 100 lives inside the Integer cache from minus 128 to 127 — so == prints true, one object, two references. Right panel, two boxed 200s: two variables, feeA and feeB, point to two separate fresh boxes each holding 200 — 200 sits outside the cache, every box is fresh — so == prints false, two objects, two references. Bottom law: == on boxes compares references — equals compares values; the cache shares one object for minus 128 to 127, the shared 100 and the fresh 200s.">`)
  parts.push(`<defs><marker id="jav83dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the cache plate — two boxed 100s true, two boxed 200s false</text>`)
  // left panel — the shared cached 100
  parts.push(`<rect x="24" y="44" width="372" height="240" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">two boxed 100s</text>`)
  parts.push(`<rect x="44" y="100" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="104" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">seatsA = 100</text>`)
  parts.push(`<rect x="44" y="170" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="104" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">seatsB = 100</text>`)
  parts.push(`<rect x="250" y="120" width="110" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`)
  parts.push(`<text x="305" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">100</text>`)
  parts.push(`<text x="305" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the cached object</text>`)
  parts.push(`<line x1="166" y1="115" x2="246" y2="138" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<line x1="166" y1="185" x2="246" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<rect x="90" y="214" width="240" height="30" rx="15" fill="#059669"/>`)
  parts.push(`<text x="210" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== true — one object, two references</text>`)
  parts.push(`<text x="210" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">100 lives inside the cache −128 … 127</text>`)
  // right panel — the two fresh 200s
  parts.push(`<rect x="404" y="44" width="372" height="240" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">two boxed 200s</text>`)
  parts.push(`<rect x="424" y="100" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="484" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">feeA = 200</text>`)
  parts.push(`<rect x="424" y="170" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="484" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">feeB = 200</text>`)
  parts.push(`<rect x="610" y="94" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="665" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">200</text>`)
  parts.push(`<text x="665" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">fresh</text>`)
  parts.push(`<rect x="610" y="166" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="665" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">200</text>`)
  parts.push(`<text x="665" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">fresh</text>`)
  parts.push(`<line x1="546" y1="115" x2="606" y2="116" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<line x1="546" y1="185" x2="606" y2="188" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<rect x="460" y="218" width="260" height="30" rx="15" fill="#dc2626"/>`)
  parts.push(`<text x="590" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== false — two objects, two references</text>`)
  parts.push(`<text x="590" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">200 sits outside the cache — every box is fresh</text>`)
  parts.push(`<rect x="24" y="304" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">== on boxes compares references — equals compares values</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cache shares one object for −128 … 127 — the shared 100, the fresh 200s</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONCATENATION LADDER: the cumulative cost of   */
/* the += draft (0, 1, 3, 6, 10, 15 line-copies — the square gathering) */
/* against the builder's straight line (1, 2, 3, 4, 5, 6 writes).        */
/* ------------------------------------------------------------------ */

function jav83ConcatLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 408" role="img" aria-label="The concatenation ladder — the copies gather with the square. Left ladder, the += path, cumulative line-copies after each append: after 1 append 0 copies, after 2 appends 1, after 3 appends 3, after 4 appends 6, after 5 appends 10, after 6 appends 15 — the bars accelerate, the square gathering. Right ladder, the StringBuilder, cumulative line-writes after each append: 1, 2, 3, 4, 5, 6 — the straight line. Verdict: at 5,000 appends the += path pays 0 + 1 + … + 4,999 = 12,497,500 line-copies while the builder writes 5,000; the copies grow with the square of the appends, the builder climbs a straight line. Bottom law: quadratic — the growing buffer re-copied at every append; linear — each line written once.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the concatenation ladder — the copies gather with the square</text>`)
  parts.push(`<text x="206" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the += path — line-copies so far</text>`)
  parts.push(`<text x="596" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the StringBuilder — line-writes so far</text>`)
  const leftVals = [0, 1, 3, 6, 10, 15]
  const rightVals = [1, 2, 3, 4, 5, 6]
  for (let i = 0; i < 6; i++) {
    const lx = 64 + i * 50
    const h = leftVals[i] * 11
    if (h > 0) {
      parts.push(`<rect x="${lx}" y="${260 - h}" width="34" height="${h}" fill="#dc2626"/>`)
    }
    parts.push(`<text x="${lx + 17}" y="${260 - h - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${leftVals[i]}</text>`)
    parts.push(`<text x="${lx + 17}" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i + 1}</text>`)
    const rx = 454 + i * 50
    const rh = rightVals[i] * 11
    parts.push(`<rect x="${rx}" y="${260 - rh}" width="34" height="${rh}" fill="#059669"/>`)
    parts.push(`<text x="${rx + 17}" y="${260 - rh - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${rightVals[i]}</text>`)
    parts.push(`<text x="${rx + 17}" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i + 1}</text>`)
  }
  parts.push(`<text x="206" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">appends so far — k</text>`)
  parts.push(`<text x="596" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">appends so far — k</text>`)
  parts.push(`<line x1="400" y1="56" x2="400" y2="300" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">at 5,000 appends: 0 + 1 + … + 4,999 = 12,497,500 line-copies — the builder writes 5,000</text>`)
  parts.push(`<text x="400" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the copies grow with the square of the appends — the builder climbs a straight line</text>`)
  parts.push(`<rect x="24" y="356" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="381" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">quadratic — the growing buffer re-copied at every append · linear — each line written once</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks83c: Block[] = [
  {
    kind: 'heading',
    text: 'The test census: JUnit and the honest door',
  },
  {
    kind: 'para',
    text: 'Lesson 5.3 named @Test as a doorstep — an ecosystem annotation the club would meet later — and this is where the door opens. JUnit is the standard test frame of the Java world: a library that finds the marked methods, runs them, and reports each one as a pass or a fail. The mark is the 5.3 annotation cashed: @Test on a method says “this method is a test”, and the frame does the finding and the running — no main method anywhere, no hand-rolled report. What the census adds is the discipline inside the marked method, and the honesty about what testing can and cannot prove.',
  },
  {
    kind: 'algorithm',
    title: 'Two JUnit tests — the frame finds the marked methods',
    lines: [
      { code: '@Test', note: '5.3’s annotation — the method is a test' },
      { code: 'void firstGuideIsAsha() {', note: 'a plain method name, behaviour-shaped' },
      { code: '  List<Member> roster = List.of(asha, bala, chetan, divya, esha);', note: 'ARRANGE — the 2026 roster, in roster order' },
      { code: '  Optional<Member> first = firstGuide(roster);', note: 'ACT — the 6.3 findFirst walk, one line of work' },
      { code: '  assertEquals("Asha", first.orElseThrow().name());', note: 'ASSERT — Asha is the first guide, or the test fails' },
      { code: '}', note: 'one behaviour, one test' },
      { code: '', note: 'and the empty census under test:' },
      { code: '@Test', note: 'the mark again — the frame collects it too' },
      { code: 'void guidesEmptyWhenNoneMatch() {', note: 'the behaviour named in the method name' },
      { code: '  List<Member> trekkers = List.of(bala, divya);', note: 'ARRANGE — Bala and Divya, no guides in the cast' },
      { code: '  List<Member> guides = guidesIn(trekkers);', note: 'ACT — the guidesIn call from this lesson' },
      { code: '  assertTrue(guides.isEmpty());', note: 'ASSERT — the 0-row census, never null' },
      { code: '}', note: 'the empty answer is asserted, not assumed' },
    ],
    note: 'The two tests are the lesson’s first two sections under the frame: the Optional find of 6.3 and the empty-return census of this morning’s review, each one behaviour, each verdict compared by the frame. The members are the club’s five — the roster order holds, so the first guide is Asha, exactly as 6.3 walked.',
  },
  {
    kind: 'para',
    text: 'The assertion census has three workhorses, and their names are their contracts. assertEquals takes the expected value and the actual one, and fails the test with a report that shows both when they differ. assertTrue takes a condition and fails when it is false. assertThrows takes an exception class and a block of code, and passes only when the block throws that exception — the loud-refusal verdict of 8.2, made into a test. Between the three, every behaviour the club owns can be asked one honest question.',
  },
  {
    kind: 'algorithm',
    title: 'The exception assertion — the 8.2 refusal under test',
    lines: [
      { code: '@Test', note: 'the mark — this is a test too' },
      { code: 'void fourthTrailRefused() {', note: 'the exposure bug’s fix, verified forever' },
      { code: '  TripLedger ledger =', note: 'ARRANGE — the sealed itinerary' },
      { code: '      new TripLedger(kalsubai, harishchandragad, rajgad);', note: 'the three pinned trails — the construction pins 3' },
      { code: '  assertThrows(UnsupportedOperationException.class,', note: 'ASSERT — the refusal is the contract' },
      { code: '      () -> ledger.trails().add(fourthTrail));', note: 'ACT — the 4th trail, attempted inline' },
      { code: '}', note: 'the silent corruption of 8.2, made impossible and proven' },
    ],
    note: 'This is 8.2’s defensive-copy verdict turned into a permanent witness: the ledger exposes an immutable list, the caller’s fourth trail is refused loudly, and the test will fail the day anyone changes the list back to a mutable one. The loud refusal is no longer a design claim — it is a checked behaviour.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read a JUnit test and name its three phases',
    steps: [
      'Take the fourthTrailRefused test line by line, the way the discipline reads every test. The first statement constructs the TripLedger from the three pinned trails — Kalsubai, Harishchandragad, Rajgad — building exactly the world the behaviour needs: a sealed ledger whose trail census is fixed at three.',
      'So, name the phase: this is the ARRANGE step — the roster, the inputs and the expected situation, assembled before anything is touched. Nothing is verified here; the world is merely built, and if it cannot be built the test fails honestly at the construction itself.',
      'Now, find the ACT: the attempt to add the fourth trail, wrapped inside the assertThrows call — the one line that does the work under test. The lambda carries the action so the frame can watch it throw, which is the assertThrows door acting as the stage for the act.',
      'Check the ASSERT: assertThrows names the class — UnsupportedOperationException, the 8.2 loud refusal — and passes only if the attempted add throws exactly that exception. The test passes when the wrong behaviour is refused, and would fail if the add silently succeeded and corrupted the census to four.',
      'Hence the three phases named in one breath: arrange the sealed ledger, act by attempting the forbidden fourth trail, assert the refusal with its class — and the @Test mark above the method is the only wiring the frame needed to find and run it all.',
    ],
    answer: 'Arrange — build the TripLedger from the three pinned trails; act — attempt the fourth trail inside the lambda; assert — assertThrows demands the UnsupportedOperationException, the 8.2 refusal. The @Test mark is what makes the frame run the whole witness.',
  },
  {
    kind: 'para',
    text: 'The three phases have a name — arrange, act, assert — and the discipline is worth its own sentence. A test that mixes the phases reads as noise: the reader cannot tell the world-building from the work from the verdict, and when it fails, the report points nowhere. A test that separates them reads as a sentence, and a failing one points at its own broken clause — the arrangement could not be built, the action misbehaved, or the verdict disagreed. One behaviour per test completes the discipline: when the fourth-trail refusal fails, no other test needs to be read.',
  },
  {
    kind: 'para',
    text: 'The phases live inside a cycle, and the cycle is the professional’s daily weather. Red: write the failing test first, and watch it fail — a test that has never failed proves nothing, because it may be passing by accident, or not checking anything at all. Green: make it pass with the simplest honest code, no cleverness ahead of need. Refactor: clean the design — name a method, remove a duplication — with the tests green, because the green suite is the ground under the cleanup. Then around again: every new behaviour enters the loop as a red test before it exists as code.',
  },
  {
    kind: 'figure',
    caption: 'The test census: the red-green-refactor cycle — write the failing test, make it pass, clean the design, run again — with the three phases of a single test inside: arrange the world, act on the behaviour, assert the verdict. The bottom strip pins the two honesties: @Test marks the method as a test, and coverage measures what ran, not what was checked.',
    svg: jav83TestSvg(),
  },
  {
    kind: 'para',
    text: 'One boundary remains, and the census draws it firmly. Java has its own assert keyword — a checked belief that throws when the belief is false — and it is a debug door, not a test door: it is disabled by default, and runs only when the JVM is started with the -ea flag. Assertions written for production validation simply vanish in ordinary runs, which is the exact opposite of what validation needs. The honest doors are elsewhere: the exception doors of 5.1 for validation the user must meet, and the test frame for behaviour the club must verify. The frame’s assertions — assertEquals and its siblings — are always armed when the tests run, which is what makes them the honest door.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'assert is a debug door, not a validation door',
    text: 'The misuse writes a real check with the wrong keyword: assert the fee is positive, the reasoning goes, and the invalid fee will be caught. It will not — the check is compiled but gated behind the -ea flag, and in an ordinary run the invalid fee walks straight through. Validation belongs to the exception doors of 5.1, thrown always, caught honestly; the assert keyword keeps its honest job as the developer’s private invariant-check under the debug flag.',
  },
  {
    kind: 'para',
    text: 'The tour’s last honesty is about the number every toolchain dangles: coverage. Coverage measures what ran — which lines, which branches, which methods the test suite executed — and it is a useful map of the unvisited code. But coverage does not measure what was checked: a suite of tests that executes every line and asserts nothing at all reports perfect coverage and proves nothing. The vanity number is the one printed in the hallway; the working number is the count of tests that fail when the code breaks. The honest question to ask of any test — and of any suite — is not “did it run?” but “what breaks if the behaviour changes?”.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What coverage counts — and what it cannot',
    text: 'Coverage counts execution: the lines the suite visited, the branches it took. It cannot count intention: whether the visiting test compared anything, whether the comparison was the right one, whether the expected value was derived from the behaviour or copied from the code under test. The discipline the census pins: use coverage to find the code no test visits, never as the certificate that the visited code is correct. The honest test is the one that fails when the code breaks.',
  },
  {
    kind: 'para',
    text: 'The chapter closes here, and the three lessons read as one arc. Lesson 8.1 priced the creation doors — the factory, the builder, the telescoping constructor refused — and 8.2 sealed what comes out of them; this lesson collected the six traps that survive even good design, then stepped outside the language to the toolchain a professional actually works in: the two build doors, the coordinates triple, the test frame and its honesties. The unit review recites the census; chapter 9 receives the synthesis — the whole platform on one page, the craft at exam level, and the doorsteps beyond, from the Spring ecosystem to the JVM’s modern language family. The traps are now a bench you can name in one breath, and the toolchain is a pair of doors you can open without translation: that is the professional’s floor.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'Two rows of this lesson’s bench are standing exam material. The boxed comparison: given the four-line rehearsal, predict the output — false, then true — and the explanation must name the reference comparison and the cache from −128 to 127. The null-versus-empty recognition: given a method returning a collection, choose the honest empty answer — the 0-row list, never null — and given the single-value find, choose the Optional door. The ecosystem tour is recognition as well: the pom.xml names Maven, the build.gradle names Gradle, and the triple names the dependency.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Maven',
        def: 'The 2004 standard build door: the pom.xml project file and convention over configuration — the tool assumes the agreed layout, and the author configures only the differences.',
      },
      {
        term: 'Gradle',
        def: 'The 2012 standard build door: the build.gradle script, incremental builds that re-run only what changed, and the Kotlin / Groovy DSL for describing the build in code.',
      },
      {
        term: 'Dependency coordinates',
        def: 'The group / artifact / version triple — who made it, which thing it is, which release — the one address every library arrives by.',
      },
      {
        term: 'JUnit',
        def: 'The standard test frame: @Test marks a method as a test, the frame discovers and runs the marked methods, and the report names each pass and fail.',
      },
      {
        term: 'Arrange-act-assert',
        def: 'The three phases of one honest test: build the world the behaviour needs, call the behaviour once, compare the verdict — in that order, one behaviour per test.',
      },
      {
        term: 'Red-green-refactor',
        def: 'The test cycle: write the failing test and watch it fail, make it pass with the simplest honest code, refactor with the suite green — then around again.',
      },
      {
        term: 'Coverage (the honesty)',
        def: 'The measure of what ran — never of what was checked; the honest test is the one that fails when the code breaks.',
      },
      {
        term: 'The assert debug door',
        def: 'The assert keyword: compiled but disabled by default, armed only with the -ea flag — the developer’s private invariant door, never the validation or test door.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s guidesIn method returns every member of a given tier. What must it return when no member matches, and why?',
        options: [
          'An empty list — 0 rows — a real object the caller’s for-each walks zero times; the return type stays honest and no caller ever needs a null check.',
          'null — the cheapest possible answer, since allocating an empty list for the nothing case wastes memory.',
          'A one-element list holding null, so the caller can see the emptiness in the size.',
          'An exception, thrown for the no-match case, since finding nothing is an error.',
          'The full roster when nothing matches, so the caller always has some data to work with.',
        ],
        answer: 0,
        explain: 'Option 0 is the empty-return census: the 0-row list is a value — the for-each rides it in zero iterations, every caller writes the same loop for 0 rows and for a full roster, and the absence is handled once, at the return, instead of being delegated to every caller. Option 1 prices a saving the ground already refused: the empty allocation is trivial, and a shared immutable empty list exists if measurement ever demands it — null buys the 3.3 NPE for a saving nobody can measure. Option 2 turns one trap into two: the caller must now check the size and the element, and a null inside a list breaks every honest iteration. Option 3 misprices absence as error — a search that legitimately finds nothing is not a failure, and the exception door belongs to the broken contract, not the empty answer (the single missing value has its own door, the Optional of 6.3). Option 4 lies with data: returning the unfiltered rows silently corrupts every caller that trusted the filter.',
      },
      {
        q: 'The club boxes the trail fee 200 into two Integer variables and compares them with ==; it then boxes the seat count 100 into two Integer variables and compares those the same way. What prints, and why?',
        options: [
          'True then true — == on objects always compares the values inside them.',
          'False then false — == on objects is always a reference comparison, and two variables are always two objects.',
          'True then false — the cache serves fresh objects for the small values and shared ones for the large.',
          'False then true — 200 sits outside the cache, so two fresh objects and two references; 100 sits inside the cache (−128 to 127), so one shared object under both variables.',
          'A compile-time error — == cannot be applied to boxed types at all.',
        ],
        answer: 3,
        explain: 'Option 3 is the cache verdict walked forward from 8.1: == on two boxes compares references, and the autoboxing factory serves small values — −128 to 127 — from one shared cached object, so both 100 variables name the same box and == prints true, while 200 is outside the cache, each assignment builds a fresh box, and == prints false. Option 0 ignores identity entirely — == never looks inside objects, which is exactly the trap. Option 1 is half right and overreaches: the reference comparison is real, but the cache makes the two boxed 100s the same reference — the honest general rule is equals for boxes, which would print true both times. Option 2 inverts the cache — it shares the small values and allocates fresh for the large, not the other way round. Option 4 invents a rule — the comparison compiles and runs; it is the semantics, not the syntax, that trap.',
      },
      {
        q: 'A draft builds the club’s 5,000-row report by appending with += onto one String inside a loop. What is the cost verdict, and what is the fix?',
        options: [
          'Linear — each += writes exactly one row, so 5,000 appends cost 5,000 writes.',
          'Constant — the String is extended in place whenever the append fits.',
          'Logarithmic — the buffer doubles like a growing array-backed list, so the appends amortise.',
          'Five thousand copies — one fresh String per append and nothing more.',
          'Quadratic — each += re-copies the whole buffer so far: 0 + 1 + … + 4,999 = 12,497,500 line-copies, about 2,500 times the builder’s 5,000 writes; the StringBuilder is the fix.',
        ],
        answer: 4,
        explain: 'Option 4 is the concatenation verdict: a String is immutable — 8.2’s seal — so every += builds a fresh String and copies everything collected so far into it; the cost is the series of buffer lengths, the square of the appends in the making, while the StringBuilder keeps one growable buffer and writes each row once, linearly. Option 0 prices the builder, not the draft: the += cannot write one row, it must re-house the whole report each time. Option 1 contradicts the immutability verdict — nothing is extended in place, the fresh String is the mechanism, and the copy is the cost. Option 2 borrows the growth story of the array-backed list, where appending at the end amortises — the String has no such machinery, and the builder’s doubling is about capacity, not about dodging the copy law the += pays. Option 3 counts the objects but not the work: 5,000 fresh Strings is true, and each carries a re-copy of everything before it — 12,497,500 line-copies, not 5,000.',
      },
      {
        q: 'Which statement prices the two standard build doors of the ecosystem honestly?',
        options: [
          'Maven, born 2012, reads the build.gradle; Gradle, born 2004, reads the pom.xml — two tools, one convention, freely interchanged.',
          'Maven, born 2004, reads the pom.xml and bets on convention over configuration; Gradle, born 2012, reads the build.gradle and adds incremental builds with the Kotlin / Groovy DSL — and every dependency arrives by the group / artifact / version triple.',
          'Both doors read the same pom.xml, differ only in speed, and the dependency triple is optional — most builds hard-code library paths.',
          'Neither door manages dependencies: the classpath is always assembled by hand from the file system, exactly as chapter 1 did.',
          'Gradle replaced Maven long ago; a professional today meets only Gradle, and the pom.xml is a retired format.',
        ],
        answer: 1,
        explain: 'Option 1 is the build census as pinned: Maven 2004 with the pom.xml and the convention-over-configuration bet — the tool assumes the agreed layout; Gradle 2012 with the build.gradle, incremental builds that re-run only what changed, and the DSL choice — and the group / artifact / version triple as the one address every library arrives by. Option 0 swaps every fact — the years, the files and the doors all cross-pair — which is precisely the recognition the exam-style questions trade on. Option 2 erases the real difference between the doors — two project files, two philosophies — and the triple is not optional: it is the addressing system both doors run on. Option 3 returns to chapter 1’s hand-built classpath, the exact labour the build doors exist to retire — declaring the triple once is what replaces the manual hunt. Option 4 declares a retirement that never happened: the census names two living standard doors, and the professional reads both.',
      },
      {
        q: 'What does the assert keyword do in production code, and what is the honest door for the club’s behaviour checks?',
        options: [
          'It runs everywhere by default and throws in front of the user — the right tool for validating input.',
          'It is a debug door — disabled by default, armed only when the JVM is started with the -ea flag — and the honest door for behaviour checks is the test frame, whose assertions are always armed when the tests run.',
          'It is faster than the frame’s assertions, so performance-critical validation belongs to it.',
          'A 100% coverage number proves every behaviour was checked, so the assert statements are then unnecessary.',
          'The compiler strips the statements entirely, so they can never run at all in any build.',
        ],
        answer: 1,
        explain: 'Option 1 is the assert verdict: the checks are compiled but gated behind the flag — off in ordinary production runs, on only when the developer asks — which is why they can never be the validation door, and why the test frame, with assertEquals, assertTrue and assertThrows always armed, is the honest door for behaviour. Option 0 gets the default backwards: the whole danger is that the checks silently vanish in production, exactly when they would have mattered. Option 2 prices a speed difference nobody measured — and even a free check that does not run protects nothing. Option 3 is the coverage lie the census prices: coverage measures what ran, not what was checked — a suite of empty tests can light every line green and prove nothing; the honest test is the one that fails when the code breaks. Option 4 invents a removal that does not happen — the statements are compiled and wait behind the flag; unarmed by default is not nonexistent.',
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
            q: 'The club’s draft of findByCity returns null when the city matches no member, and the caller prints the found member’s name. (a) What happens the day the city is Mumbai — no member is from Mumbai? (b) Name the census trap. (c) Give the fix for the single-value case, and the fix for the collection case.',
            solution: [
              'Take the call literally: the caller holds the null the find handed back and dereferences it — the print asks a reference to nothing for a name.',
              'So, (a) the program dies with the NullPointerException — chapter 3’s crash, arriving months after the review, in the one case the demo never showed, because Pune always had an answer.',
              'Now, (b) the census trap: the null return — the method delegated the missing case to every caller’s memory, and one caller forgot.',
              'Check the single-value fix: return an Optional of Member — the value in a box when found, the empty box when not — so the absence is carried in the type and the caller must open the box through the 6.3 census, with orElse, orElseThrow or ifPresent.',
              'Hence the collection fix: the method that returns many values returns the empty list — 0 rows — never null, and the caller’s for-each rides the 0-row list cleanly with no check at all.',
            ],
            answer: '(a) The NPE — the dereference of the null. (b) The null-return pitfall. (c) Optional for the single value; the empty list, never null, for the collection.',
          },
          {
            q: 'The club rehearses the exam classic: two Integer variables each holding 200, compared with ==; two Integer variables each holding 100, compared the same way. (a) Predict both prints. (b) Explain both verdicts through the cache. (c) State the honest comparison rules, and the one refinement about a box met with a primitive.',
            solution: [
              'Take the two cases as the machine sees them: == on two boxes is a reference comparison — it asks whether the two variables name the same object, and never what the objects hold.',
              'So, (a) the two 200s print false and the two 100s print true — the exact reversal a value-comparison reading predicts wrongly.',
              'Now, (b) the cache from 8.1: the autoboxing factory serves every value from −128 to 127 from one shared object, so both 100 variables name the one cached box — true; 200 sits outside the cache, so each assignment builds a fresh box — two objects, two references, false.',
              'Check the honest rules: == belongs to the primitives — the chapter 2 value world — and equals is for boxes, comparing the values inside; the refinement is that a box met with a primitive in == is unboxed to a value comparison, so the trap fires only between two boxes.',
              'Hence the discipline: the club’s fee arithmetic runs on int primitives, and the day a fee must ride in a box, every comparison goes through equals.',
            ],
            answer: '(a) false, then true. (b) The cache −128 to 127 shares the one object for 100; 200 is fresh twice — two objects. (c) == for primitives, equals for boxes; a box against a primitive unboxes to a value comparison.',
            figures: [
              {
                caption: 'The cache plate: the two boxed 100s both name the one cached object — one object, two references, == prints true; the two boxed 200s each name a fresh box — two objects, two references, == prints false. The fix rides in the strip: == on boxes compares references, equals compares values.',
                svg: jav83BoxPlateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The 5,000-row report, priced twice. (a) Price the += draft’s line-copies. (b) Price the StringBuilder’s line-writes. (c) Name the growth law of each, and what doubling the rows does to the draft.',
            solution: [
              'Take the draft’s mechanism: a String is immutable — 8.2’s seal — so every += builds a fresh String, copying all the rows collected so far and then writing the new one.',
              'So, (a) the copies form the series 0 + 1 + 2 + … + 4,999 — the first append copies nothing, the second copies one row, the last copies 4,999.',
              'Now, close the series: 0 + 1 + … + 4,999 = 4,999 × 5,000 / 2 = 12,497,500 line-copies for the 5,000 appends.',
              'Check (b) the builder: one growable buffer, each row written once at the end and nothing re-copied — 5,000 line-writes, plus one final copy out at toString.',
              'Hence (c) the growth laws: the draft’s cost is quadratic — it grows with the square of the rows, so doubling the rows quadruples the work, and at 5,000 rows the draft already pays about 2,500 times the builder’s work — while the builder’s cost is linear, doubling only when the rows double.',
            ],
            answer: '(a) 12,497,500 line-copies. (b) 5,000 line-writes. (c) Quadratic against linear — the StringBuilder is the fix; doubling the rows quadruples the draft’s work.',
            figures: [
              {
                caption: 'The concatenation ladder: after each append the += path’s cumulative line-copies accelerate — 0, 1, 3, 6, 10, 15 — the square gathering; the StringBuilder’s writes climb one at a time — 1, 2, 3, 4, 5, 6 — the straight line. At 5,000 appends: 12,497,500 copies against 5,000 writes.',
                svg: jav83ConcatLadderSvg(),
              },
            ],
          },
          {
            q: 'The itinerary ledger, priced in two worlds: the trail fee 500 across 12 seats plus the guide fee 2,400. (a) Total it in whole rupees as the int ledger. (b) Show the binary-fraction echo that bans the double ledger. (c) The season needs paise precision — name the honest doors.',
            solution: [
              'Take the arithmetic as 8.1 pinned it: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400.',
              'So, (a) the int ledger totals 6,000 + 2,400 = 8,400 rupees — exact, on every run, because whole rupees are whole numbers and int arithmetic is exact for them.',
              'Now, (b) the chapter 2 echo: 0.1 + 0.2 prints 0.30000000000000004 — the binary fraction cannot say one tenth exactly — so a double ledger carries invisible drift into every sum, and a total that happens to land is luck, not law.',
              'Check (c) the honest doors: price in paise — integers again, the same 8,400 rupees as 840,000 paise — or reach for the exact decimal class the ground names, BigDecimal, when the point must travel with the number; the pinned rule stands, integers for the ledger.',
              'Hence the discipline holds on the with-pattern too: the 14-seat itinerary, 500 × 14 + 2,400 = 9,400, is exact in int on every run — and never tested with == in double.',
            ],
            answer: '(a) 8,400 rupees — 6,000 + 2,400, exact. (b) 0.1 + 0.2 = 0.30000000000000004 — never exactly 0.3. (c) Paise as integers, or the exact decimal class — never double.',
          },
          {
            q: 'Three declarations from the club’s drafts: (i) a roster variable declared as the array-backed list type; (ii) the same variable declared as a List of Member; (iii) a trail name variable declared as a String. (a) Which wears the interface honestly? (b) What does the discipline buy when the implementation changes? (c) Why does (iii) stand exactly as it is?',
            solution: [
              'Take the verdict of 6.1 as a declaration law: the variable wears the interface, and the constructor names the implementation — the collections census cashed into the declaration discipline.',
              'So, (a) (ii) is the honest form — the List of Member in front, the array-backed construction behind it; (i) wears the implementation on the sleeve, and every line that touches it now believes in the array-backed details.',
              'Now, (b) the buy: the day the measurement says the ends-friendly linked implementation rides the sign-up queue better, (ii) changes one word at the construction and every caller is untouched — they only ever believed in the List contract; (i) drags every dependent line into the change, and may not even compile.',
              'Check the honest caveat: the swap is safe only while the code depends on the contract alone — not on an implementation’s extra behaviour, such as an iteration-order promise not every implementation makes.',
              'Hence (c): String is a value class — no interface behind it to prefer — so the String declaration is the honest form, and the discipline has the sense to stop where the interface runs out.',
            ],
            answer: '(a) (ii). (b) One word changes at the construction; every caller, having believed only the List contract, is untouched. (c) String is a value class with no interface to prefer — the declaration stands.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The test census, read cold. A JUnit test builds a roster from Bala and Divya alone, calls the guidesIn method on it, and asserts that the result is empty. (a) Name the three phases, line by line. (b) What does the @Test annotation do? (c) Why is the production assert keyword the wrong door for this check?',
            solution: [
              'Take the test apart as the discipline reads it: the world built first, the behaviour called second, the verdict compared third.',
              'So, (a) the phases: arrange — the roster from Bala and Divya, two trekkers with no guides in the cast; act — the guidesIn call, the one line that does the work under test; assert — the empty verdict, claimed with assertTrue against the 0-row census.',
              'Now, (b) @Test is the 5.3 annotation cashed: it marks the method as a test, and the JUnit frame finds the marked methods, runs them and reports each verdict — no main method anywhere in the file.',
              'Check (c): the assert keyword is a debug door — disabled by default, armed only with the -ea flag — so a check written as an assert vanishes in ordinary production runs; validation belongs to the 5.1 exception doors, and behaviour checks belong to the frame, whose assertions are always armed when the tests run.',
              'Hence the two doors never stand in for each other: assert for the developer’s private invariants under the flag, the JUnit assertions for the club’s shared behaviour — always on, always reported.',
            ],
            answer: '(a) Arrange the two-trekker roster; act with the guidesIn call; assert the empty verdict. (b) It marks the method as a test for the frame to find and run. (c) assert is gated behind the -ea flag — off in production — the frame is the always-armed door.',
          },
          {
            q: 'The club’s totalMeters takes a varargs int parameter — zero or more trail heights. (a) What is allocated when it is called with the three pinned heights 1,646, 1,422 and 1,318, and what does it return? (b) What is allocated when it is called with no arguments at all? (c) The method lands on the performance-critical path — name the fix pattern, and the pattern for a method that requires at least one height.',
            solution: [
              'Take the mechanism first: a varargs parameter is an array in disguise — the call site fills one, and the method receives it as an ordinary array.',
              'So, (a) the three-height call allocates and fills a three-element array — 1,646, 1,422, 1,318 — and returns their total, 4,386, the pinned summit census in meters.',
              'Now, (b) the zero-argument call still allocates: an empty array of length 0, built and passed — the allocation is the calling convention, not a consequence of the data.',
              'Check (c) the hot-path fix: the overloading ladder — plain methods for the common arities, zero through three ordinary parameters, no array at all — and the varargs version kept only for the calls that genuinely exceed the fixed arities, so the hidden array is paid only where the flexibility is truly taken.',
              'Hence the one-or-more pattern for the required height: an ordinary first parameter — minHeight(int first, int... rest) — the required argument standing in the open where the compiler enforces it, the varargs behind it for the rest; on the pinned walk the answer is 1,318, Rajgad, the lowest of the three.',
            ],
            answer: '(a) A three-element array; the total 4,386. (b) An empty array — the allocation happens anyway. (c) The overloading ladder for the hot path; the required-parameter-first pattern for one-or-more.',
          },
        ],
      },
    ],
  },
]
