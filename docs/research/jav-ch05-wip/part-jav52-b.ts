import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE CLOSE-ORDER STACK: one try-with-resources       */
/* header declaring three doors A, B, C — opened left to right in the  */
/* left panel, closed in the exact reverse C, B, A in the right panel  */
/* — with the law strip carrying the pinned close-order law.          */
/* ------------------------------------------------------------------ */

function jav52CloseSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 460" role="img" aria-label="The close-order stack. A try-with-resources header declares three resources. The open walk, left panel: A opened first, then B, then C — C is the innermost. The close walk, right panel, is automatic and runs in the exact reverse: C closed first, then B, then A last. The law strip: opened A then B then C, closed C then B then A — the reverse of creation, the innermost resource released first.">`)
  parts.push(`<defs><marker id="jav52bOpen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav52bClose" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the close-order law — three resources, one header, two walks</text>`)
  // left panel — the open walk
  parts.push(`<rect x="40" y="56" width="340" height="310" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the open walk — the try header</text>`)
  const openBoxes = [
    { y: 96, label: 'A — opened first' },
    { y: 180, label: 'B — opened second' },
    { y: 264, label: 'C — opened third · innermost' },
  ]
  for (let i = 0; i < openBoxes.length; i++) {
    parts.push(`<rect x="90" y="${openBoxes[i].y}" width="240" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="210" y="${openBoxes[i].y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${openBoxes[i].label}</text>`)
  }
  parts.push(`<line x1="210" y1="146" x2="210" y2="176" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav52bOpen)"/>`)
  parts.push(`<line x1="210" y1="230" x2="210" y2="260" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav52bOpen)"/>`)
  parts.push(`<text x="210" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">winding — one door at a time, left to right</text>`)
  // right panel — the close walk
  parts.push(`<rect x="420" y="56" width="340" height="310" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the close walk — automatic</text>`)
  const closeBoxes = [
    { y: 96, label: 'A — closed last' },
    { y: 180, label: 'B — closed second' },
    { y: 264, label: 'C — closed FIRST · innermost first' },
  ]
  for (let i = 0; i < closeBoxes.length; i++) {
    parts.push(`<rect x="470" y="${closeBoxes[i].y}" width="240" height="48" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="590" y="${closeBoxes[i].y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${closeBoxes[i].label}</text>`)
  }
  parts.push(`<line x1="590" y1="262" x2="590" y2="232" stroke="#059669" stroke-width="1.5" marker-end="url(#jav52bClose)"/>`)
  parts.push(`<line x1="590" y1="178" x2="590" y2="148" stroke="#059669" stroke-width="1.5" marker-end="url(#jav52bClose)"/>`)
  parts.push(`<text x="590" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">unwinding — the reverse, on every exit path</text>`)
  // the law strip
  parts.push(`<rect x="40" y="386" width="720" height="54" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE CLOSE-ORDER LAW — opened A → B → C · closed C → B → A</text>`)
  parts.push(`<text x="400" y="430" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the reverse of creation — the innermost resource is released first</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks52b: Block[] = [
  {
    kind: 'example',
    title: 'Illustration 1. Read the roster file back and verify the fee census',
    steps: [
      'Take the pinned file as the ground truth: five lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800 and Esha 31 Delhi G 2400 — and open the character door with the Scanner chapter 2 cashed: the constructor over Path.of("roster.txt"), the door to stay closed by hand at the end.',
      'So, predict the token walk before running anything: the default delimiter is whitespace, so the file reads as twenty-five tokens in five groups — name, age, city, tier, fee — and each group walks next, nextInt, next, next and then nextInt again for the fee, the fifth token of every group.',
      'Now, accumulate the fees as the groups pass: 2,400 for Asha alone; 2,400 + 1,800 = 4,200 once Bala’s group lands; 4,200 + 2,000 = 6,200 with Chetan’s; 6,200 + 1,800 = 8,000 with Divya’s; and 8,000 + 2,400 = 10,400 with Esha’s — five members counted.',
      'Check the census against the pin: the fee sum is 10,400 rupees — the chapter 3 number riding the file unchanged — and the honest mean is $10{,}400 \\div 5 = 2{,}080$, exactly the pair the derivation priced.',
      'Hence the printed census lands in two lines — the fee census 10,400 and the honest mean 2,080 — with the comma-grouping and platform-separator specifiers doing their chapter 2 work inside the code lines; any other output means the walk skipped a line or mis-parsed a field.',
    ],
    answer:
      'The read-back census lands on the pinned pair: five lines read as twenty-five tokens in five groups, the fees totalling 10,400 rupees and the honest mean 2,080 — and the door was closed by hand, on nothing but discipline.',
  },
  {
    kind: 'para',
    text: 'The illustration’s walk worked because nothing threw — and its last line, the hand-written close, worked because somebody typed it. Both of those are hopes, not guarantees, and files do not run on hopes. An open file door is a real resource: the operating system counts handles, a database connection holds a slot, a socket holds a port, and the program that forgets to release them leaks. The garbage collector will eventually reclaim the abandoned objects, but eventually is a schedule, not a discipline, and a busy tool cannot wait for it. The rest of this lesson is about turning the close from a hope into a guarantee — first by pricing the honest old answer, then by walking the modern one that the exams assume.',
  },
  {
    kind: 'heading',
    text: 'The old way priced — try, finally, and three honest failures',
  },
  {
    kind: 'para',
    text: 'Before the modern header existed, Java’s discipline was the finally clause: open the door, do the work inside a try, and close the door in a finally that runs on every exit path. The shape is honest — the finally really does run on normal completion, on a thrown exception, even on an early return — and for a generation it was the only discipline there was, so the club’s older tools are full of it. It is worth walking once on the roster read, because the modern form is easiest to price against it. Here is the old shape, doing the census honestly.',
  },
  {
    kind: 'algorithm',
    title: 'The old way — the close written by hand in a finally',
    lines: [
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'the door opens BEFORE the try — if the open throws, nothing is protected yet' },
      { code: 'int total = 0;', note: 'the fee accumulator, starting at zero' },
      { code: 'try {', note: 'the body — the read walk' },
      { code: '  while (in.hasNext()) {', note: 'the honest gate — twenty-five tokens, five groups' },
      { code: '    in.next(); in.nextInt(); in.next(); in.next();', note: 'name, age, city, tier — walked past on purpose' },
      { code: '    total += in.nextInt();', note: 'the fee — the fifth token of every group' },
      { code: '  }', note: 'five groups: 2400 + 1800 + 2000 + 1800 + 2400' },
      { code: '} finally {', note: 'runs on EVERY exit path — normal, thrown, returned' },
      { code: '  in.close();', note: 'the close — written by hand, and only if someone remembered' },
      { code: '}', note: 'the old shape — honest, and priced below' },
    ],
    note: 'The open happens before the try because the resource must exist before any body can run; the finally carries the close so that a throw mid-walk still passes through it. This is the exact pattern the try-with-resources statement was built to replace — the compiler generates the same guarantee and adds one the hand-written shape cannot match.',
  },
  {
    kind: 'para',
    text: 'Failure one: the close forgotten. Nothing in the language forces a finally to exist — the compiler is entirely happy with an open, a read and a return, and the door simply stays open. An open door holds an operating-system handle, and handles are counted: a tool that leaks a door per report will eventually be refused new ones, and the refusal arrives far from the code that caused it. The leak never announces itself in a message; it just quietly spends the program’s allowance. Every programmer who has written this shape has forgotten a finally at least once, which is precisely why the language grew a form where forgetting is impossible.',
  },
  {
    kind: 'para',
    text: 'Failure two: the close itself throws. Suppose the read fails mid-walk — the body throws an IOException on the third group — and then the finally runs in.close(), and the close throws its own exception too. Java must hand the caller one exception, and in the hand-written shape it hands over the second: the close’s throw replaces the body’s, and the real failure — the read — vanishes from the story entirely. This is the masked exception, and it is not a rare corner; the Effective Java verdict on the whole pattern is blunt, priced on the confession that even the standard libraries got the manual close wrong most of the time before the modern form existed. When both throws happen, you want to see the first one — the one that started the trouble — and the old shape destroys exactly that one.',
  },
  {
    kind: 'para',
    text: 'Failure three: the pyramid. The moment a task needs two doors — read one file, write another — the old shape needs two nested try blocks: the outer resource opens first, the inner try opens the second, each resource gets its own finally, and the closes only come out in the right order if the nesting is right. Every additional resource adds another layer of braces, and each layer is another place to forget a close or to mask a throw. The discipline was learnable — generations learned it — but it was discipline the compiler could not check, and code the compiler cannot check is code that will eventually be written wrong. The census of the three failures is worth a ledger.',
  },
  {
    kind: 'table',
    caption: 'The old way’s three honest failures — each one a way the hand-written close goes wrong, each verified on the roster read.',
    head: ['The failure', 'What happens', 'The price'],
    rows: [
      ['the close forgotten', 'no finally is written; the door stays open', 'the LEAK — an operating-system handle spent and never returned'],
      ['the close itself throws', 'the body throws, then the close throws too', 'the MASKED exception — the close’s story replaces the read’s'],
      ['two resources needed', 'try nested inside try, two finally blocks', 'the PYRAMID — one more layer per resource, nothing checked'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ledger — never hand-write the close',
    text: 'The three failures priced: a forgotten close is the leak (a handle per abandoned door); a throwing close is the masked exception (the second story replaces the first, and the first was the diagnosis); a second resource is the pyramid (a nested try per door, closing correctly only if the nesting is right). The modern header answers all three at once — the close is generated rather than typed, guaranteed on every exit path, and suppression-safe when both throws fire. The standing rule follows: if a class owns a resource that must be released, give the class AutoCloseable and let the header do the closing. Hand-write a finally only for cleanup that is not a resource close.',
  },
  {
    kind: 'heading',
    text: 'try-with-resources — the close moves into the header',
  },
  {
    kind: 'para',
    text: 'The modern answer moves the close into the statement itself. A try-with-resources statement declares the resource in the try’s own parentheses — try (var in = new Scanner(Path.of("roster.txt"))) — and the block that follows is just the body. When the block exits, however it exits, the close is called automatically: on normal completion, on a thrown exception, on an early return. The resource’s class must implement AutoCloseable — the one-method interface whose single close() the header now owns — and Scanner implements it, as does every serious door in the JDK. Nobody in your club writes the close; the compiler writes it once, correctly, on every exit path, and forgetting it becomes impossible because there is nothing to forget.',
  },
  {
    kind: 'algorithm',
    title: 'The modern way — the same census walk, the close generated',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, as before' },
      { code: 'try (var in = new Scanner(Path.of("roster.txt"))) {', note: 'the resource declared IN the header — the whole move' },
      { code: '  while (in.hasNext()) {', note: 'the same honest gate' },
      { code: '    in.next(); in.nextInt(); in.next(); in.next();', note: 'name, age, city, tier — the same walk' },
      { code: '    total += in.nextInt();', note: 'the fee — the census accumulates to 10,400' },
      { code: '  }', note: 'five groups — five members' },
      { code: '}', note: 'the close is called HERE — automatically, on every exit path' },
    ],
    note: 'No close() appears anywhere in the source — that absence is the entire point. The header’s resource must belong to a class implementing AutoCloseable, and the compiler writes the close walk for you: generated, guaranteed, and — as the next paragraphs price — correct even when both the body and the close throw. The census lands on the same 10,400 and 2,080 as the old way’s walk; only the discipline changed.',
  },
  {
    kind: 'list',
    items: [
      'Normal completion — the body runs to its last line: the close runs.',
      'A throw — the body throws mid-walk: the close runs, then the exception continues on its way out.',
      'An early return — the body leaves ahead of schedule: the close runs before the method actually leaves.',
      'A throw AND a throwing close — the body’s exception is the primary, the close’s rides alongside as suppressed; nothing masks anything.',
    ],
  },
  {
    kind: 'para',
    text: 'One header can declare more than one door, and that is where the law everyone quotes lives. The census tool wants a reader and a writer, so the header lists both — the read door first, the write door second, separated by a semicolon — and the doors open left to right, in the order written: A, then B, then C if there is a third. On exit the closes run in the exact reverse order — C, then B, then A — and the reversal is not a quirk but an unwinding. C was opened last, knowing A and B were already open, so C is released first; A was opened first and is the foundation, so A is released last. The header winds the stack; the exit unwinds it, innermost first.',
  },
  {
    kind: 'figure',
    caption: 'The close-order stack. One try-with-resources header declares three doors A, B and C, opened left to right — A first, B second, C third and innermost. On exit the automatic close walk runs in the exact reverse: C first, B second, A last — the reverse of creation, the innermost resource released first.',
    svg: jav52CloseSvg(),
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE CLOSE-ORDER LAW',
    text: 'Resources opened A then B then C are closed C then B then A. The closes run in the exact reverse of the header’s left-to-right order: the last door opened is the first door closed, and the first door opened is the last door closed — the innermost resource is released first, the outermost last. Read the header left to right for the open order and right to left for the close order, and remember that the letters are positions, not names — a header declaring in, out and log closes log, then out, then in, whatever the doors are called.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'try-with-resources statement',
        def: 'A try that declares one or more resources in its header parentheses — try (var in = new Scanner(Path.of("roster.txt"))) — and calls close automatically on every exit path: normal completion, a throw, an early return.',
      },
      {
        term: 'AutoCloseable',
        def: 'The one-method interface a resource class must implement for the header to own its close. The close is declared to throw Exception; the JDK’s file doors narrow that to IOException, which is why every file door declares it.',
      },
      {
        term: 'Close-order law',
        def: 'Resources opened A then B then C are closed C then B then A — the reverse of creation. The innermost resource, opened last, is released first; the outermost, opened first, is released last.',
      },
      {
        term: 'Leak',
        def: 'A resource left open because the close was never called — the old way’s first failure. An open file holds an operating-system handle, and a program that leaks handles is eventually refused new ones.',
      },
      {
        term: 'Masked exception',
        def: 'The old way’s second failure: the body throws, then the hand-written close in the finally throws too, and the second exception replaces the first — the real diagnosis vanishes from the story.',
      },
      {
        term: 'Suppressed exception',
        def: 'The header’s answer to the same situation: the body’s throw is the primary and propagates, while the close’s throw is caught by the exit machinery and attached alongside — not lost, not the primary — carried by getSuppressed()[0].',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Now the failure the old way could not survive: the body throws, and the close throws too. The header’s rule is already fixed — the body’s exception happened first, so it is the primary, and it is the one that propagates to the caller. The close still runs, because the guarantee does not pause for exceptions, and when the close throws, its exception is caught by the exit machinery and attached to the primary as a suppressed exception: not discarded, not the primary, riding alongside. The caller catches one exception and can ask it for its riders with getSuppressed() — an array, with the first rider at index 0. Compare the two exits honestly: the old way’s masked exception had the second throw replace the first, while the header’s suppressed rider has the first throw carry the second. That difference is the entire reason the form exists.',
  },
  {
    kind: 'algorithm',
    title: 'The suppressed walk — both throws survive the exit',
    lines: [
      { code: 'class RosterDoor implements AutoCloseable {', note: 'OUR prop door — built to price the double throw honestly' },
      { code: '  RosterDoor(String file) throws IOException {', note: 'the open — succeeds here' },
      { code: '  }', note: 'a real door would hold a handle from the open' },
      { code: '  public void close() throws IOException {', note: 'the one method of AutoCloseable' },
      { code: '    throw new IOException("close failed");', note: 'the close priced to fail — on purpose' },
      { code: '  }', note: 'this door closes badly, by construction' },
      { code: '}', note: 'the prop built' },
      { code: 'try (var door = new RosterDoor("roster.txt")) {', note: 'the header — the close now guaranteed' },
      { code: '  throw new IOException("read failed");', note: 'the body throws FIRST — this is the primary' },
      { code: '} catch (IOException ex) {', note: 'one arm, one primary — and the closes ran before it' },
      { code: '  System.out.println(ex.getMessage());', note: 'read failed — the primary, the diagnosis' },
      { code: '  System.out.println(ex.getSuppressed()[0].getMessage());', note: 'close failed — the rider at index 0' },
      { code: '}', note: 'both stories survive the exit' },
    ],
    note: 'The catch arm runs after the closes, not before — the header finishes the exit walk first, so by the time the arm sees the exception, the suppressed rider is already attached. The primary is read failed and the rider is close failed; the caller prints both and loses neither. An exception with no riders gives back an empty array, so asking is always safe.',
  },
  {
    kind: 'para',
    text: 'A try-with-resources statement may still carry its own catch arms — the missing-file walk earlier in this lesson already showed a header with two — and even a finally clause; all of them run after the closes, never before. That ordering is the last piece of the machinery: the exit walk owns the block’s border, the arms come after the border is crossed, and the resources are never open while an arm is running. With the whole mechanism now on the table — the generated close, the reverse order, the suppressed rider — the second illustration walks a two-door census tool end to end.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a two-resource close order and name the suppressed exception',
    steps: [
      'Take the census tool’s shape: one header, two doors — the read door in, a Scanner over Path.of("roster.txt"), opened first; then the write door out, a FileWriter for the report, opened second — so in is the A of the law and out is the B, opened left to right as written.',
      'So, predict the close order by the law alone: opened A then B, closed B then A — the FileWriter releases first and the Scanner last, the innermost released first and the outermost last, the exact reverse of the header’s order.',
      'Now, make the exit honest: the body throws an IOException on the read — say the third group fails — so the primary exception is the body’s, and the close of B, the FileWriter, throws its own IOException on the way out.',
      'Check what survives the exit: the primary propagates to the caller; the FileWriter’s close does not mask it — its exception rides alongside as suppressed, sitting at getSuppressed()[0]; and the read door A still closes afterwards, in its guaranteed last position.',
      'Hence the caller’s log carries both stories — read failed as the primary, close failed as the suppressed rider at index 0 — and the close order was B then A all along, unchanged by the exception: the law holds on every exit path.',
    ],
    answer:
      'Closed B (the writer) then A (the reader) — the reverse of the header order; the body’s IOException is the primary and the writer’s close exception rides alongside as suppressed, carried by getSuppressed()[0] — nothing masked, nothing lost.',
  },
  {
    kind: 'para',
    text: 'The discipline is now complete on the mechanism side: the resource is declared in the header, the close is generated and guaranteed, the order is the reverse of creation, and the double throw loses nothing. Priced against the ledger, all three old failures are answered — nothing to forget, nothing to mask, no pyramid to nest. What remains is ceremony, and Java has been quietly removing the ceremony too: the last section prices the modern short doors, where even the walk shrinks to a line and the roster file hands chapter 6 its doorstep.',
  },
]
