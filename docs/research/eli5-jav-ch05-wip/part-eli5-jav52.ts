import type { Block, Lesson } from '../../src/data/library/types'
export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster moves into a file',
  },
  {
    kind: 'para',
    text: 'For ten lessons the Sahyadri Trek Club kept its roster alive only inside a running program. Chapter 2 priced the roster’s columns with primitives. Chapter 3 bundled each row into a Member object. Lesson 5.1 walked the exception doors that swing open when a trip goes wrong. But a program’s memory is a campsite. The moment the program ends, the whole camp is struck and gone. So the 2026 committee did what real clubs do. It wrote the roster down into a **file** — a named box of bytes that stays on the disk after the program ends. A file named roster.txt now lies on the club’s disk. Every tool that needs the members reads them back from that one file — the fee collector, the trail assigner, the refund walker of lesson 5.1. This lesson owns the whole discipline of that read. How does Java open a file door? How does the compiler price the door’s failures? And — the heart of it — how does the door get closed no matter what goes wrong on the way out? Those are our three questions.',
  },
  {
    kind: 'para',
    text: 'Here is the grown-up definition, taken slowly. A file is a named sequence of bytes on a storage device that outlives the program that wrote it. In five-year-old words: a file is a lunchbox. You pack it, you close it, and tomorrow the food is still there. The club’s file is deliberately boring, and boring is good. roster.txt carries exactly five lines, one per member. Each line carries exactly five fields separated by single spaces — the name, the age, the home city, the tier letter, and the annual fee in rupees. There is no header row. No footer. No decoration of any kind. The first line is Asha 34 Pune G 2400. The fifth line is Esha 31 Delhi G 2400. Nothing in between is a surprise. The five members are the same five the whole book has walked — Asha, Bala, Chetan, Divya and Esha. So every number this lesson prints is a number the club already knows.',
  },
  {
    kind: 'table',
    caption: 'roster.txt as it lies on the club’s disk — five lines, one per member, five space-separated fields per line. Look closely: the file spells its fees plain (2400). Our prose adds the house comma (2,400) when it talks about them.',
    head: ['Line', 'name', 'age', 'home city', 'tier', 'annual fee'],
    rows: [
      ['1', 'Asha', '34', 'Pune', 'G', '2400'],
      ['2', 'Bala', '28', 'Nashik', 'T', '1800'],
      ['3', 'Chetan', '41', 'Pune', 'M', '2000'],
      ['4', 'Divya', '25', 'Delhi', 'T', '1800'],
      ['5', 'Esha', '31', 'Delhi', 'G', '2400'],
    ],
  },
  {
    kind: 'para',
    text: 'Reading a file back gives the club one honest test, and the lesson returns to it after every mechanism. Chapter 3 pinned the fee sum at 10,400 rupees — 2,400 for Asha, 1,800 for Bala, 2,000 for Chetan, 1,800 for Divya and 2,400 for Esha — and the honest mean at 2,080. A read that lands anywhere else is not a different opinion. It is a bug — a skipped line, a mis-parsed field, a door closed too early. So the read-back census is this lesson’s touchstone. The old try/finally walk must land on it. The try-with-resources walk must land on it. The modern Files short doors must land on it. Three very different programs, one pinned pair of numbers.',
  },
  {
    kind: 'derivation',
    title: 'The read-back census — the honest mean of the five fees',
    statement: 'Every mechanism in this lesson must land on the same two numbers when it reads the pinned file back: the fee sum and the honest mean.',
    steps: [
      {
        label: 'Sum the five fees',
        formula: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
        explanation: 'The fees as they lie in the file, one per line: Asha’s 2,400, Bala’s 1,800, Chetan’s 2,000, Divya’s 1,800 and Esha’s 2,400. Whatever walk is doing the reading, the five fees must land on this one total.',
      },
      {
        label: 'Count the lines',
        formula: '5',
        explanation: 'One member per line, and five members — Asha, Bala, Chetan, Divya and Esha. So the line count the walk lands on must be exactly five.',
      },
      {
        label: 'Divide for the mean',
        formula: '\\frac{10400}{5} = 2080',
        explanation: 'The honest mean — the fee sum spread evenly over the five members. It is the same 2,080 chapter 3 computed when the roster lived in an array of objects.',
      },
    ],
    result: 'The read-back census lands on the fee sum $10{,}400$ and the honest mean $2{,}080$ — the pair chapter 3 pinned, now riding a file.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400 = 5 \\times 2080',
    note: 'The census in one line: the five fees total 10,400. And that total is exactly five honest means — each member’s fee measured against the same 2,080 yardstick.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'File',
        def: 'A named sequence of bytes on a storage device that outlives the program that wrote it. In five-year-old words: the club’s lunchbox on the disk — packed one day, still good the next. roster.txt is the club’s file: five lines, one per member, lying on the disk between program runs.',
      },
      {
        term: 'Line',
        def: 'One row of a text file, ending at a line separator. roster.txt carries five lines — Asha 34 Pune G 2400 through Esha 31 Delhi G 2400 — one member per line.',
      },
      {
        term: 'Field',
        def: 'One value inside a line, separated from its neighbours by a **delimiter** — the little mark that says where one value ends and the next begins. In roster.txt the delimiter is a single space. Each line carries five fields: name, age, home city, tier letter and annual fee.',
      },
      {
        term: 'Resource',
        def: 'An object the program holds that the garbage collector cannot be trusted to tidy up promptly on its own — an open file door in this lesson. Releasing a resource means calling its close method, and the discipline of guaranteeing that call is the lesson’s center. In five-year-old words: a borrowed torch. The club expects it back, every single time.',
      },
      {
        term: 'Read-back census',
        def: 'The check that a file read lands on the numbers the club already knows: five lines, the fee sum 10,400, the honest mean 2,080. A walk that misses the census is a bug, not an interpretation.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The roster file plate. The file roster.txt lies on the club’s disk as five lines — one per member — each carrying the five fields name, age, home city, tier letter and annual fee. The read walk below opens the character door with a Scanner over Path.of("roster.txt") and walks it with hasNext and nextInt. The census strip lands on the pinned pair — the five fees total 10,400 and the honest mean is 2,080.',
    svg: jav52FileSvg(),
  },
  {
    kind: 'heading',
    text: 'The IO door census — two families, four roots',
  },
  {
    kind: 'para',
    text: 'Java never lets a program reach past itself and touch a disk directly. Every byte that moves, moves through a door. The census of those doors is small enough to memorise, and the whole book’s file work walks it. There are two families. The BYTE doors — **InputStream** for reading and **OutputStream** for writing — carry raw 8-bit chunks, the binary world. They are the right doors for photos, sounds and zip archives. The CHARACTER doors — **Reader** for reading and **Writer** for writing — carry characters, the text world. They are the doors for rosters, letters and logs. Two families, four abstract roots: every concrete file door in the JDK descends from one of the four. Name the root, and you know what the door carries.',
  },
  {
    kind: 'para',
    text: 'Why two families at all? Because a disk only holds numbers. Each **byte** is a value from 0 to 255. Text is an interpretation laid on top of those numbers. A **charset** is the agreed mapping that turns bytes into characters and back again — the club’s code book for turning numbers into letters. The character doors apply it on every pass. A club photo from the Kalsubai climb is not text under any charset. It is pixels, and it walks the byte doors unchanged. The five lines of roster.txt are text — the committee typed them as letters and digits. So they walk the character doors, where the charset is applied on the way in and the way out. Choosing the family is choosing the cargo: characters for text, bytes for everything else.',
  },
  {
    kind: 'table',
    caption: 'The IO door census — two families, four abstract roots. Name the root a door descends from, and you know what flows through it.',
    head: ['Family', 'Abstract roots', 'What flows through', 'Made for'],
    rows: [
      ['the BYTE doors', 'InputStream · OutputStream', 'raw 8-bit chunks — binary, no charset', 'photos, sounds, zip archives'],
      ['the CHARACTER doors', 'Reader · Writer', 'characters — the charset applied', 'rosters, letters, logs'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census law — name the root, know the cargo',
    text: 'Two families, four abstract roots: InputStream and OutputStream on the byte side, Reader and Writer on the character side. Every concrete file door in the JDK — the Scanner’s channel, BufferedReader, the Files short doors this lesson closes with — descends from one of the four. So the census never grows. The working rule is to choose by cargo: text is characters, and everything that is not text is bytes. When in doubt, ask what one read hands you. A byte is a number from 0 to 255. A character is a letter, a digit or a mark. The recognition question ("which family does this door walk?") is standing exam material, and it is really the cargo question in disguise. In five-year-old words: the club cupboard has two kinds of lunchboxes. The byte boxes carry marbles. The character boxes carry letters. Peek inside one box, and you know its family.',
  },
  {
    kind: 'para',
    text: 'Which family does the club’s roster read walk? The character family, without exception. The file is text. So the door is a Reader-side door with the charset applied, and the tool that carves it into fields is the **Scanner** — the reading tool chapter 2 cashed. That Scanner returns in the next section with its full ch. 2 equipment — hasNextLine, nextLine and nextInt — because the compiler has a verdict to deliver about every file door first. Why the detour? Because a file can fail before the first character is read. And the census pays forward: chapter 6’s collections will receive the roster through Files.lines, a character-side door that streams the file lazily — the doorstep this lesson’s last section opens.',
  },
  {
    kind: 'heading',
    text: 'The checked verdict — every file door declares IOException',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 established the verdict this lesson stands on: the compiler sorts every exception type into the checked and the unchecked. It demands catch-or-declare for the checked. It demands nothing for the unchecked. The club priced the divide on its own doors — RefundDeniedException checked, because the member can rebook; RatingBugException unchecked, because the fix is in the code. So where does a file failure sit? Squarely on the checked side. **IOException** — the file family’s failure name — is CHECKED, and every file door in the census declares it. The reasoning is the same as the refund’s. A missing file, a locked file, a full disk are conditions a program can sensibly plan around. So the compiler forces the planning. A method that opens a door either catches the failure or advertises it with a throws clause. There is no third option.',
  },
  {
    kind: 'para',
    text: 'The family has a face every trekker meets: **FileNotFoundException** — the failure for a file that is not on the disk — a subclass of IOException, thrown the day the club points a read at a file that is not there. Because it is a subclass, the arm order lesson 5.1 priced on the hierarchy applies exactly. Catch the FileNotFoundException arm first and the IOException arm after it. Reverse them, and the parent arm swallows every case — the subclass arm becomes unreachable, a compile error, not a warning. A missing roster.txt is caught by its own arm first. Every other file failure — the locked file, the cut stream, the unwritable disk — walks the parent arm. One family, one verdict, two honest arms.',
  },
  {
    kind: 'algorithm',
    title: 'The missing-file arms — the subclass caught first',
    lines: [
      { code: 'try (var in = new Scanner(Path.of("roster.txt"))) {', note: 'the open — a missing file fails HERE, in the header' },
      { code: '  while (in.hasNext()) {', note: 'the walk never starts if the open failed' },
      { code: '    // … the census walk, twenty-five tokens in five groups …', note: 'name, age, city, tier, fee — five tokens per member' },
      { code: '  }', note: 'the gate closes' },
      { code: '} catch (FileNotFoundException ex) {', note: 'the SUBCLASS arm — declared first, or it is unreachable' },
      { code: '  System.out.println("the roster file is missing: " + ex.getMessage());', note: 'the club’s honest message for the missing file' },
      { code: '} catch (IOException ex) {', note: 'the parent arm — every other failure in the family' },
      { code: '  System.out.println("the door failed: " + ex.getMessage());', note: 'locked, cut, full — the rest of the checked family' },
      { code: '}', note: 'the arm order is 5.1’s hierarchy law, cashed on the file doors' },
    ],
    note: 'The subclass arm must come first: reverse the two arms and the IOException arm catches everything, the FileNotFoundException arm catches nothing, and the compiler refuses the unreachable code. This snippet already shows the modern try-with-resources header — the form the middle of this lesson prices in full — carrying its own catch arms. What matters here is the verdict: the open declares a checked exception, and the program faces it or does not compile.',
  },
  {
    kind: 'para',
    text: 'Now the walk itself, with the chapter 2 equipment cashed and deepened. A Scanner over a **Path** — a disk location’s modern name — reads text. The constructor new Scanner(Path.of("roster.txt")) opens the character door, and it declares the checked IOException family we just priced. Two gates walk the file. The line gate — hasNextLine with nextLine — hands over whole members, one String per line, exactly as the plate shows them. The token gate — hasNext with next and nextInt — carves the file into fields. Why does the carving work? The Scanner’s default delimiter is whitespace, and the file’s single spaces already are whitespace: twenty-five tokens in five groups, the fee always the fifth token of its group. Chapter 2 used both gates on typed input. The only change on a file is where the characters come from.',
  },
  {
    kind: 'algorithm',
    title: 'The Scanner walk — the ch. 2 door, opened on a file',
    lines: [
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'the ch. 2 door, cashed — the open declares a checked exception' },
      { code: 'while (in.hasNextLine()) {', note: 'the line gate — five lines, one per member' },
      { code: '  var line = in.nextLine();', note: 'Asha 34 Pune G 2400 — a whole member in one String' },
      { code: '  System.out.println(line);', note: 'the plate prints, member by member' },
      { code: '}', note: 'the walk ends — but the tokens wait for the census' },
      { code: 'in.close();', note: 'the door closed — by hand, on nothing but discipline' },
    ],
    note: 'Two gates, two walks: the line gate hands over whole members, the token gate (hasNext with next and nextInt) carves each line into fields, and the default delimiter — whitespace — is exactly what the file’s single spaces already are. Either way, notice the last line: the close is written by hand, and it runs only because a disciplined programmer typed it. That fragility is the subject of the rest of the lesson.',
  },
  {
    kind: 'para',
    text: 'The walk works, and the census will land — but notice what the program never does: guarantee the close. The last line is in.close(), written by hand. In this straight-line shape it runs only if every line before it ran. If the read throws on the third line, the close is never reached at all. The door stays open while the exception flies past it. The garbage collector will eventually notice the abandoned object. But eventually is not a discipline; it is a hope. Java has given two real answers to exactly this problem. The old try/finally answer, with its three honest failures. And the modern **try-with-resources** answer — the form where the header itself writes the close. The next section prices them both, honestly, on this same roster read.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-jav52-b.ts
// ---------------------------------------------------------------------------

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
    title: 'Illustration 1. Read the roster file back and check the fee census',
    steps: [
      'Take the pinned file as the ground truth: five lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800 and Esha 31 Delhi G 2400. Open the character door with the Scanner chapter 2 cashed: the constructor over Path.of("roster.txt"). One rule for the walk: the door stays open until a hand-written close shuts it at the end.',
      'So, predict the token walk before running anything. The default delimiter is whitespace, so the file reads as twenty-five tokens in five groups — name, age, city, tier, fee. Each group walks next, nextInt, next, next and then nextInt again for the fee, the fifth token of every group.',
      'Now, accumulate the fees as the groups pass. 2,400 for Asha alone. 2,400 + 1,800 = 4,200 once Bala’s group lands. 4,200 + 2,000 = 6,200 with Chetan’s. 6,200 + 1,800 = 8,000 with Divya’s. And 8,000 + 2,400 = 10,400 with Esha’s — five members counted.',
      'Check the census against the pin: the fee sum is 10,400 rupees — the chapter 3 number riding the file unchanged — and the honest mean is $10{,}400 \\div 5 = 2{,}080$, exactly the pair the derivation priced.',
      'Hence the printed census lands in two lines — the fee census 10,400 and the honest mean 2,080. The comma-grouping and platform-separator specifiers do their chapter 2 work inside the code lines. Any other output means the walk skipped a line or mis-parsed a field.',
    ],
    answer:
      'The read-back census lands on the pinned pair: five lines read as twenty-five tokens in five groups, the fees totalling 10,400 rupees and the honest mean 2,080 — and the door was closed by hand, on nothing but discipline.',
  },
  {
    kind: 'para',
    text: 'The illustration’s walk worked because nothing threw. Its last line, the hand-written close, worked because somebody typed it. Both of those are hopes, not guarantees — and files do not run on hopes. An open file door is a real **resource** — a thing the program borrows and must give back. The operating system counts handles. A database connection holds a slot. A socket holds a port. The program that forgets to release them leaks. The garbage collector will eventually reclaim the abandoned objects. But eventually is a schedule, not a discipline, and a busy tool cannot wait for it. The rest of this lesson is about turning the close from a hope into a guarantee. First we price the honest old answer. Then we walk the modern one that the exams assume.',
  },
  {
    kind: 'heading',
    text: 'The old way priced — try, finally, and three honest failures',
  },
  {
    kind: 'para',
    text: 'Before the modern header existed, Java’s discipline was the **finally** clause — the little cleanup block that runs no matter how the try ends. Open the door. Do the work inside a try. Close the door in a finally that runs on every exit path. The shape is honest — the finally really does run on normal completion, on a thrown exception, even on an early return. For a generation it was the only discipline there was, so the club’s older tools are full of it. It is worth walking once on the roster read, because the modern form is easiest to price against it. Here is the old shape, doing the census honestly.',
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
    text: 'Failure one: the close forgotten. Nothing in the language forces a finally to exist. The compiler is entirely happy with an open, a read and a return — and the door simply stays open. An open door holds an operating-system handle, and handles are counted. A tool that leaks a door per report will eventually be refused new ones. And the refusal arrives far from the code that caused it. The leak never announces itself in a message. It just quietly spends the program’s allowance. This is the **leak** — the club’s borrowed torch, never given back. Every programmer who has written this shape has forgotten a finally at least once. That is precisely why the language grew a form where forgetting is impossible.',
  },
  {
    kind: 'para',
    text: 'Failure two: the close itself throws. Suppose the read fails mid-walk — the body throws an IOException on the third group. Then the finally runs in.close(), and the close throws its own exception too. Java must hand the caller one exception. In the hand-written shape it hands over the second. The close’s throw replaces the body’s, and the real failure — the read — vanishes from the story entirely. This is the **masked exception** — the second story covering the first. And it is not a rare corner. The Effective Java verdict on the whole pattern is blunt, priced on the confession that even the standard libraries got the manual close wrong most of the time before the modern form existed. When both throws happen, you want to see the first one — the one that started the trouble. The old shape destroys exactly that one.',
  },
  {
    kind: 'para',
    text: 'Failure three: the pyramid. The moment a task needs two doors — read one file, write another — the old shape needs two nested try blocks. The outer resource opens first. The inner try opens the second. Each resource gets its own finally. And the closes only come out in the right order if the nesting is right. Every additional resource adds another layer of braces. Each layer is another place to forget a close or to mask a throw. The discipline was learnable — generations learned it. But it was discipline the compiler could not check, and code the compiler cannot check is code that will eventually be written wrong. The census of the three failures is worth a ledger.',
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
    text: 'The three failures priced. A forgotten close is the **leak** — a handle per abandoned door. A throwing close is the **masked exception** — the second story replaces the first, and the first was the diagnosis. A second resource is the pyramid — a nested try per door, closing correctly only if the nesting is right. The modern header answers all three at once: the close is generated rather than typed, guaranteed on every exit path, and suppression-safe when both throws fire. The standing rule follows: if a class owns a resource that must be released, give the class **AutoCloseable** — the one-promise interface that lets the header own its close — and let the header do the closing. Hand-write a finally only for cleanup that is not a resource close. In five-year-old words: do not ask the tired hiker to remember the torch. Tape the torch to the tent door, so leaving the tent always returns it.',
  },
  {
    kind: 'heading',
    text: 'try-with-resources — the close moves into the header',
  },
  {
    kind: 'para',
    text: 'The modern answer moves the close into the statement itself. A try-with-resources statement declares the resource in the try’s own parentheses — try (var in = new Scanner(Path.of("roster.txt"))) — and the block that follows is just the body. When the block exits, however it exits, the close is called automatically: on normal completion, on a thrown exception, on an early return. The resource’s class must implement AutoCloseable — the one-method interface whose single close() the header now owns. Scanner implements it. So does every serious door in the JDK. Nobody in your club writes the close. The compiler writes it once, correctly, on every exit path. Forgetting it becomes impossible, because there is nothing to forget. In five-year-old words: you still pack the lunchbox. But the lunchbox now closes itself — every time, all by itself.',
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
    text: 'One header can declare more than one door, and that is where the law everyone quotes lives. The census tool wants a reader and a writer, so the header lists both — the read door first, the write door second, separated by a semicolon. The doors open left to right, in the order written: A, then B, then C if there is a third. On exit the closes run in the exact reverse order — C, then B, then A. And the reversal is not a quirk. It is an unwinding. C was opened last, knowing A and B were already open, so C is released first. A was opened first and is the foundation, so A is released last. The header winds the stack. The exit unwinds it, innermost first.',
  },
  {
    kind: 'figure',
    caption: 'The close-order stack. One try-with-resources header declares three doors A, B and C, opened left to right — A first, B second, C third and innermost. On exit the automatic close walk runs in the exact reverse: C first, B second, A last. That is the reverse of creation — the innermost resource released first.',
    svg: jav52CloseSvg(),
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE CLOSE-ORDER LAW',
    text: 'Resources opened A then B then C are closed C then B then A. The closes run in the exact reverse of the header’s left-to-right order: the last door opened is the first door closed, and the first door opened is the last door closed — the innermost resource is released first, the outermost last. Read the header left to right for the open order and right to left for the close order. And remember that the letters are positions, not names — a header declaring in, out and log closes log, then out, then in, whatever the doors are called. In five-year-old words: stack three plates — A at the bottom, C on top. Washing up always starts from the top. The last plate on is the first plate off.',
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
    text: 'Now the failure the old way could not survive: the body throws, and the close throws too. The header’s rule is already fixed — the body’s exception happened first, so it is the primary, and it is the one that propagates to the caller. The close still runs, because the guarantee does not pause for exceptions. And when the close throws, its exception is caught by the exit machinery and attached to the primary as a **suppressed exception** — a rider that travels beside the main story: not lost, not the primary, riding alongside. The caller catches one exception and can ask it for its riders with getSuppressed() — an array, with the first rider at index 0. Compare the two exits honestly. The old way’s masked exception had the second throw replace the first. The header’s suppressed rider has the first throw carry the second. That difference is the entire reason the form exists. In five-year-old words: the main story rides the bus. The close’s story rides in the seat behind it, on the same bus. getSuppressed()[0] is the ticket that finds it.',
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
    text: 'A try-with-resources statement may still carry its own catch arms — the missing-file walk earlier in this lesson already showed a header with two — and even a finally clause. All of them run after the closes, never before. That ordering is the last piece of the machinery: the exit walk owns the block’s border. The arms come after the border is crossed. The resources are never open while an arm is running. With the whole mechanism now on the table — the generated close, the reverse order, the suppressed rider — the second illustration walks a two-door census tool end to end.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a two-resource close order and name the suppressed exception',
    steps: [
      'Take the census tool’s shape: one header, two doors. The read door in — a Scanner over Path.of("roster.txt") — opens first. Then the write door out — a FileWriter for the report — opens second. So in is the A of the law, and out is the B, opened left to right as written.',
      'So, predict the close order by the law alone: opened A then B, closed B then A. The FileWriter releases first. The Scanner releases last. The innermost is released first and the outermost last — the exact reverse of the header’s order.',
      'Now, make the exit honest: the body throws an IOException on the read — say the third group fails. So the primary exception is the body’s. And the close of B, the FileWriter, throws its own IOException on the way out.',
      'Check what survives the exit: the primary propagates to the caller. The FileWriter’s close does not mask it — its exception rides alongside as suppressed, sitting at getSuppressed()[0]. And the read door A still closes afterwards, in its guaranteed last position.',
      'Hence the caller’s log carries both stories — read failed as the primary, close failed as the suppressed rider at index 0. And the close order was B then A all along, unchanged by the exception: the law holds on every exit path.',
    ],
    answer:
      'Closed B (the writer) then A (the reader) — the reverse of the header order; the body’s IOException is the primary and the writer’s close exception rides alongside as suppressed, carried by getSuppressed()[0] — nothing masked, nothing lost.',
  },
  {
    kind: 'para',
    text: 'The discipline is now complete on the mechanism side. The resource is declared in the header. The close is generated and guaranteed. The order is the reverse of creation. The double throw loses nothing. Priced against the ledger, all three old failures are answered — nothing to forget, nothing to mask, no pyramid to nest. What remains is ceremony, and Java has been quietly removing the ceremony too. The last section prices the modern short doors, where even the walk shrinks to a line and the roster file hands chapter 6 its doorstep.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-jav52-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE DOOR CENSUS: the two IO door families as four   */
/* door-shaped roots — the byte doors InputStream and OutputStream on   */
/* the left, the character doors Reader and Writer on the right — with  */
/* the text-vs-binary choice strip beneath.                            */
/* ------------------------------------------------------------------ */

function jav52DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The IO door census. Two families, four abstract roots. Left panel, the byte doors: InputStream, in, read raw 8-bit chunks; OutputStream, out, write raw 8-bit chunks — made for photos, sounds, zip archives; no charset, the bytes are just bytes. Right panel, the character doors: Reader, in, read characters; Writer, out, write characters — made for rosters, letters, logs; roster.txt reads walk this family. The law strip: two families, four abstract roots — choose by cargo, bytes for binary, characters for text.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the IO door census — two families, four abstract roots</text>`)
  // left panel — the byte doors
  parts.push(`<rect x="40" y="52" width="350" height="290" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE BYTE DOORS</text>`)
  parts.push(`<text x="215" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">raw 8-bit chunks — binary cargo</text>`)
  parts.push(`<rect x="100" y="118" width="230" height="56" rx="6" fill="#2563eb" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">InputStream</text>`)
  parts.push(`<text x="215" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">in · read raw 8-bit chunks</text>`)
  parts.push(`<circle cx="318" cy="146" r="3.5" fill="#d97706"/>`)
  parts.push(`<rect x="100" y="200" width="230" height="56" rx="6" fill="#2563eb" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">OutputStream</text>`)
  parts.push(`<text x="215" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">out · write raw 8-bit chunks</text>`)
  parts.push(`<circle cx="318" cy="228" r="3.5" fill="#d97706"/>`)
  parts.push(`<text x="215" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">made for — photos, sounds, zip archives</text>`)
  parts.push(`<text x="215" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no charset — the bytes are just bytes</text>`)
  // the divider
  parts.push(`<text x="400" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">vs</text>`)
  // right panel — the character doors
  parts.push(`<rect x="410" y="52" width="350" height="290" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE CHARACTER DOORS</text>`)
  parts.push(`<text x="585" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">text — the charset applied</text>`)
  parts.push(`<rect x="470" y="118" width="230" height="56" rx="6" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">Reader</text>`)
  parts.push(`<text x="585" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">in · read characters</text>`)
  parts.push(`<circle cx="688" cy="146" r="3.5" fill="#d97706"/>`)
  parts.push(`<rect x="470" y="200" width="230" height="56" rx="6" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">Writer</text>`)
  parts.push(`<text x="585" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">out · write characters</text>`)
  parts.push(`<circle cx="688" cy="228" r="3.5" fill="#d97706"/>`)
  parts.push(`<text x="585" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">made for — rosters, letters, logs</text>`)
  parts.push(`<text x="585" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">roster.txt reads walk this family</text>`)
  // the census strip
  parts.push(`<rect x="40" y="366" width="720" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">two families · four abstract roots — every file door descends from one of the four</text>`)
  parts.push(`<text x="400" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">choose by cargo — bytes for binary, characters for text</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SUPPRESSED-EXCEPTION TIMELINE: the body throws */
/* the primary, the automatic close runs anyway and throws too, and the */
/* close’s exception rides alongside as suppressed, carried out by     */
/* getSuppressed()[0]. Used inside an exercise solution.                */
/* ------------------------------------------------------------------ */

function jav52SuppressedSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 312" role="img" aria-label="The suppressed-exception timeline. Station 1: the body throws — IOException, read failed — the primary. Station 2: the automatic close runs anyway — guaranteed even on the exception path. Station 3: the close throws too — its exception rides alongside as suppressed. Station 4: getSuppressed()[0] carries it — not lost, not the primary. The strip: the primary is the body’s, the suppressed is the close’s — both stories reach the log.">`)
  parts.push(`<defs><marker id="jav52sArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the suppressed exception — one body, two throws, both survive</text>`)
  parts.push(`<line x1="50" y1="170" x2="706" y2="170" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav52sArrow)"/>`)
  const stations = [
    { x: 110, above: true, title: '1 · the body throws', detail: 'IOException — read failed', color: '#dc2626' },
    { x: 280, above: false, title: '2 · the close runs anyway', detail: 'automatic — even on exception', color: '#059669' },
    { x: 450, above: true, title: '3 · the close throws too', detail: 'rides ALONGSIDE — suppressed', color: '#d97706' },
    { x: 620, above: false, title: '4 · getSuppressed()[0]', detail: 'carries it — not the primary', color: '#7c3aed' },
  ]
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i]
    const boxY = s.above ? 96 : 196
    parts.push(`<rect x="${s.x - 75}" y="${boxY}" width="150" height="56" rx="8" fill="#e2e8f0" stroke="${s.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s.x}" y="${boxY + 23}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${s.color}">${s.title}</text>`)
    parts.push(`<text x="${s.x}" y="${boxY + 43}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.detail}</text>`)
    if (s.above) {
      parts.push(`<line x1="${s.x}" y1="152" x2="${s.x}" y2="163" stroke="${s.color}" stroke-width="1.5"/>`)
    } else {
      parts.push(`<line x1="${s.x}" y1="177" x2="${s.x}" y2="196" stroke="${s.color}" stroke-width="1.5"/>`)
    }
    parts.push(`<circle cx="${s.x}" cy="170" r="6" fill="${s.color}"/>`)
  }
  parts.push(`<rect x="40" y="268" width="680" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the PRIMARY is the body’s · the SUPPRESSED is the close’s — both stories reach the log</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE OLD-WAY LEAK LEDGER: the three honest         */
/* failures of the hand-written close, as a three-row ledger. Used      */
/* inside an exercise solution.                                        */
/* ------------------------------------------------------------------ */

function jav52LeakSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 336" role="img" aria-label="The old way’s leak ledger — three honest failures. Failure 1, the close forgotten: the door stays open and every open door holds an operating-system handle — the leak. Failure 2, the close itself throws: the finally’s throw replaces the body’s and the first story is lost — the masked exception. Failure 3, two resources: two nested try blocks — the try inside try finally pyramid. The strip: the modern header removes all three.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the old way — three honest failures, priced</text>`)
  const failures = [
    {
      y: 48, color: '#dc2626', title: 'failure 1 — the close forgotten · THE LEAK',
      detail: 'the door stays open; every open door holds an operating-system handle',
    },
    {
      y: 136, color: '#d97706', title: 'failure 2 — the close itself throws · THE MASKED EXCEPTION',
      detail: 'the finally’s throw replaces the body’s — the first story is lost',
    },
    {
      y: 224, color: '#7c3aed', title: 'failure 3 — two resources · TWO NESTED TRY BLOCKS',
      detail: 'the copy shape needs try inside try — the finally pyramid',
    },
  ]
  for (let i = 0; i < failures.length; i++) {
    const f = failures[i]
    parts.push(`<rect x="40" y="${f.y}" width="8" height="76" rx="2" fill="${f.color}"/>`)
    parts.push(`<rect x="48" y="${f.y}" width="672" height="76" rx="8" fill="#e2e8f0" stroke="${f.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="72" y="${f.y + 32}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${f.color}">${f.title}</text>`)
    parts.push(`<text x="72" y="${f.y + 58}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${f.detail}</text>`)
  }
  parts.push(`<text x="380" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the modern header — the close generated, guaranteed, suppression-safe — removes all three</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The modern short doors — Path and Files',
  },
  {
    kind: 'para',
    text: 'With the discipline guaranteed, the remaining cost of a file read is ceremony — and the modern API removes most of it. The modern name for a location is a **Path**: Path.of("data/roster.txt") names the roster inside the club’s data folder. The operations on that name live in the **Files** class. Together the two carry the NIO package that this whole generation of file code walks. The **File** class is the legacy door, the 1996 generation, and old club tools still hold it — nothing stops it opening. But new code names its files with Path and lets Files do the walking. The pair also splits the labor honestly. A Path is only a name, a handle on a location. Files is where the reading, the writing, the checking and the streaming live. In five-year-old words: Path is the label on the drawer. Files is the hand that opens it.',
  },
  {
    kind: 'para',
    text: 'The short doors are four, and each answers one standing question. Files.exists(path) answers "is the roster there?" without throwing at all — a question, priced as a question. Files.readString(path) returns the WHOLE file as one String — all five roster lines together, from Asha’s 34 to Esha’s 2400. That is the right door when the file is small and you want all of it. Files.writeString(path, text) writes a whole String back in one call — the backup door. Files.lines(path) streams the file lazily, handing over one line at a time and never holding the whole file in memory. That is the doorstep chapter 6 receives, and the right door when the file is large or the walk is one pass. The choice is honest housekeeping: read it whole when it is small, stream it when it is not.',
  },
  {
    kind: 'algorithm',
    title: 'The short doors — the roster census in the modern walk',
    lines: [
      { code: 'var rosterPath = Path.of("data/roster.txt");', note: 'the modern NAME — a Path, not the legacy 1996 File door' },
      { code: 'if (Files.exists(rosterPath)) {', note: 'the honest check — asking costs nothing and throws nothing' },
      { code: '  var roster = Files.readString(rosterPath);', note: 'the WHOLE file as ONE String — the five lines together' },
      { code: '  try (var lines = Files.lines(rosterPath)) {', note: 'the LAZY door — the ch. 6 doorstep, closed by the header' },
      { code: '    System.out.println("lines: " + lines.count());', note: 'prints lines: 5 — one line per member' },
      { code: '  }', note: 'the stream closed — the same discipline, a new door' },
      { code: '  Files.writeString(Path.of("backup.txt"), roster);', note: 'writes it back — the whole String in one call' },
      { code: '}', note: 'the short-door census: exists · readString · lines · writeString' },
    ],
    note: 'The lazy stream is itself AutoCloseable, so the header discipline rides along on the newest door too — Files.lines should sit in try-with-resources, exactly like the Scanner did. Notice also what the walk no longer contains: no Scanner, no loop, no token carving. When the census needs the fields rather than the lines, the token walk of this lesson’s first section still applies — but for whole-file reads and line counts, the short doors carry the whole load.',
  },
  {
    kind: 'para',
    text: 'The printf census chapter 2 cashed rides the IO close unchanged, because a read that lands on numbers still has to report them. The comma-grouping specifier turns 10400 into 10,400 for the reader. The platform-separator specifier ends the line the way the host system expects. Both live inside code lines only, exactly as chapter 2 wrote them. The census tool therefore closes with the two pinned prints, one for the sum and one for the mean.',
  },
  {
    kind: 'algorithm',
    title: 'The printed census — the ch. 2 specifiers on the pinned pair',
    lines: [
      { code: 'System.out.printf("the fee census %,d%n", 10400);', note: 'the fee census 10,400 — the grouping specifier at work' },
      { code: 'System.out.printf("the honest mean %,d%n", 2080);', note: 'the honest mean 2,080 — the same grouping ride' },
    ],
    note: 'Two lines, two pinned numbers, and both format specifiers staying inside the code lines where the Java-source law keeps them. The grouping separator is the locale’s own — the club’s rupee reports read 10,400 — and the line separator is the platform’s own, not a hard-coded one.',
  },
  {
    kind: 'table',
    caption: 'The printed census of the run — the grouping specifier and the platform separator at work on the two pinned numbers, plus the lazy door’s count.',
    head: ['The walk', 'The printed line'],
    rows: [
      ['the fee print — the thousands grouped', 'the fee census 10,400'],
      ['the mean print — the same grouping ride', 'the honest mean 2,080'],
      ['the count print — the lazy door walked', 'lines: 5'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The IO door census. Two families, four abstract roots. The byte doors InputStream and OutputStream carry raw 8-bit chunks — binary cargo, no charset. The character doors Reader and Writer carry characters with the charset applied — text cargo. roster.txt reads walk the character family; a club photo walks the byte family.',
    svg: jav52DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'Where do the short doors sit in the census? On the character side, every one of them. readString, writeString and lines are text doors — the charset applied, the Reader and Writer families underneath — because their whole job is reading the club’s text. The byte doors are not retired. They are simply waiting for the cargo they were built for. When the club archives its Kalsubai photographs, no readString will do. That walk belongs to the InputStream family — raw 8-bit chunks, charset unapplied. So the census closes the way it opened: two families, four roots, and the choice is the cargo. A lesson that opened with a file of five lines ends with the whole map of Java’s doors in one figure.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1996 door and the modern name',
    text: 'The File class arrived with Java’s first generation in 1996 — a file was a path-shaped object, and the IO walks lived in java.io. The modern generation names a location with a Path, built by Path.of, and moved the operations to the Files class — the NIO package that carries this lesson’s short doors. The legacy door still opens everywhere — the club’s oldest tools hold it. But new code names its files with Path and lets Files do the walking. Two generations, one lesson: the discipline changed hands from the programmer to the compiler, and the ceremony from the loop to the one-line call. In five-year-old words: Grandpa’s filing cabinet still works. But the new cabinet finds the folder for you, in one move.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exams — close order, the suppressed rider, door recognition',
    text: 'The OCA/OCP registers return to this lesson’s material in three standing shapes. The close-order question hands you a header with two or three resources and asks for the closing order — read the header right to left. The suppressed-exception trivia asks which exception propagates when the body and the close both throw — the body’s, always, with the close’s riding alongside at getSuppressed()[0]. The door-recognition item names a class and asks byte or character, read or write — two families, four roots; name the root and the cargo follows. And predict-the-compile rides the whole chapter: an unhandled IOException is a compile error — catch or declare — while the arm order must run subclass first.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc runs from failure doors to resource discipline to wiring, and this lesson was the discipline leg. The roster moved from memory to file. The file walked through its doors. The close became a guarantee. The next lesson prices the wiring layer — the annotations that mark classes for tools to read. And chapter 6 receives what this lesson opened: Files.lines hands the collections chapter a lazily streamed roster, and the pipelines begin. Everything the club now owns is pinned and honest: five lines on disk, a fee sum of 10,400, an honest mean of 2,080, and a door that closes itself on every exit path there is.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'One try-with-resources header declares three doors in left-to-right order — A, then B, then C. The block exits normally. In which order does Java close the three doors?',
        options: [
          'A, then B, then C — the same order in which they were created',
          'A, then C, then B — the outermost first, the newest last',
          'B, then A, then C — the middle door released first',
          'The order is undefined — the JVM chooses at run time',
          'C, then B, then A — the reverse of creation, the innermost released first',
        ],
        answer: 4,
        explain:
          'The close-order law is pinned: doors opened A then B then C are closed C then B then A. The closes run in the exact reverse of the header’s left-to-right order — so the last-opened door, the innermost C, is released first, and the first-opened A last. Option 0 reverses the law; same-order closing is precisely what Java does not do. Option 1 prices an outermost-first schedule — the exact opposite of the real one. Option 2 invents a middle-first rule that exists nowhere in the language. Option 4 is the law itself, stated in the two forms the exam uses. Option 3 is the standing trap: the order is not left to the JVM — the language fixes it, which is exactly why the question can be asked at all.',
      },
      {
        q: 'In a try-with-resources read of roster.txt, the body throws an IOException on the read, and the automatic close then throws an IOException of its own. What reaches the caller, and where is the other exception?',
        options: [
          'The close’s exception propagates and the body’s is discarded',
          'Neither propagates — the header swallows both on the way out',
          'Both propagate at once — the catch arm receives two exception objects in one go',
          'The body’s IOException propagates as the primary; the close’s rides alongside as suppressed, carried by getSuppressed()[0]',
          'The program halts at the first throw — the close never runs after a body throw',
        ],
        answer: 3,
        explain:
          'The body’s throw happened first, so it is the primary — the exception that propagates to the caller. The header still runs the close; that is its whole guarantee. And when the close throws too, the exit machinery catches that second exception and attaches it to the primary as a SUPPRESSED exception — not lost, not the primary — reachable through ex.getSuppressed()[0]. Option 0 describes the old way’s masking, the exact failure the header form was built to remove. Option 1 is wrong twice over — nothing is swallowed, and a swallowed exception would be a bug rather than a feature. Option 2 invents a two-exception catch that the language does not have: one arm receives one primary. Option 4 contradicts the guarantee — the close runs on every exit path, the exception path included.',
      },
      {
        q: 'The club reads roster.txt with new Scanner(Path.of("roster.txt")). Which family — and which root — does the text read walk?',
        options: [
          'The character family — the Reader side, the charset applied',
          'The byte family — the InputStream side, raw 8-bit chunks',
          'The byte family — the OutputStream side',
          'The character family — the Writer side',
          'Neither family — the Scanner is a fifth root of its own',
        ],
        answer: 0,
        explain:
          'The roster is text, and the text census walks the character family — the Reader side, where the charset is applied to turn raw bytes into characters. The Scanner is a client of that family: it reads characters and carves them into tokens with its whitespace delimiter, exactly as the ch. 2 census cashed. Option 1 prices the walk as binary — InputStream is the byte family’s read root, right for a photo from the Kalsubai climb, wrong for a roster. Option 2 is doubly wrong — OutputStream is the byte family’s WRITE root, and no read walks it. Option 3 picks the right family but the wrong root — Writer writes text, and nothing about reading roster.txt touches it. Option 4 breaks the census law — two families, four abstract roots; the Scanner descends from the character side rather than forming a fifth root.',
      },
      {
        q: 'The old way: the door is opened before the try, the read walk sits in the try, and in.close() sits in the finally. The read throws an IOException; the close in the finally then throws its own. What does the caller see?',
        options: [
          'The read’s IOException — the finally’s throw is queued behind it',
          'The close’s exception — the finally’s throw replaces the body’s, and the read’s story is lost',
          'Both — the read’s exception wrapped around the close’s, retrievable with getSuppressed()',
          'Neither — the finally swallows both throws',
          'A compile error — two throws from one try statement are illegal',
        ],
        answer: 1,
        explain:
          'In the hand-written finally, the second throw wins. The close’s exception replaces the body’s on the way out, the read’s story is masked away, and the caller diagnoses the close when the real failure was the read. This is the masked exception, the second of the old way’s three honest failures, and the reason the header form exists. Option 0 prices a queuing that does not exist — the old shape never lines exceptions up. Option 2 describes the try-with-resources machinery, the suppressed rider, that the hand-written finally precisely lacks. Option 3 — a finally swallows nothing unless it catches, and here it only throws. Option 4 is a compile-time fantasy — the shape compiles; it is the run time that loses the story.',
      },
      {
        q: 'What does Files.readString(Path.of("roster.txt")) return?',
        options: [
          'A lazily streamed sequence of the file’s lines, produced one at a time',
          'An array of bytes, one entry per character',
          'The whole file as one String — all five lines together',
          'A Scanner positioned at the file’s first line',
          'A List of String with one entry per line',
        ],
        answer: 2,
        explain:
          'The short door reads the whole file into a single String in one call — all five roster lines, from Asha’s to Esha’s, in one object. That is the pinned behavior of Files.readString, and it is the right door when the file is small and the program wants all of it. Option 0 is the LAZY door — Files.lines, the ch. 6 doorstep, which streams one line at a time and never holds the whole file. Option 1 is the byte family’s cargo — an array of raw 8-bit chunks with no charset applied, right for a photo, wrong for text. Option 3 is the ch. 2 walk — the Scanner is the token-carving reader, and readString does not position anything. Option 4 invents a List — readString returns one String, not a collection; a line-per-entry walk is what Files.lines is for.',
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
            q: 'Read roster.txt back and verify the fee census: write the walk with a try-with-resources header, then predict the printed lines before running anything.',
            solution: [
              'Take the pinned file as the ground: five lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800 and Esha 31 Delhi G 2400 — with the door declared in the header over Path.of("roster.txt").',
              'So, the default whitespace delimiter turns the file into twenty-five tokens in five groups; each group walks the name, the age, the city and the tier, and then the fee — the fifth token of every group — lands in the accumulator.',
              'Now, watch the sum build: 2,400 after Asha, 4,200 after Bala, 6,200 after Chetan, 8,000 after Divya and 10,400 after Esha, with the member count landing on five.',
              'Check the printed census against the pins: the fee line prints the fee census 10,400 — the comma-grouping specifier doing the thousands — and the mean line prints the honest mean 2,080, which is 10,400 over the five members.',
              'Hence any correct read lands on the same pair — fee sum 10,400, honest mean 2,080 — and a program printing anything else has skipped a line or mis-parsed a field, so the bug hunt starts at the walk.',
            ],
            answer:
              'The read-back census prints the fee census 10,400 and the honest mean 2,080 — five members, five fees, and the door closed by the header without a single hand-written close.',
          },
          {
            q: 'The door census: name the two families and the four abstract roots, then classify each cargo — roster.txt, a club photo from the Kalsubai climb, the club’s letterhead, and a zip of the trail maps.',
            solution: [
              'Take the census as the ground: two families, four abstract roots — the BYTE doors, InputStream and OutputStream, carrying raw 8-bit chunks with no charset; and the CHARACTER doors, Reader and Writer, carrying characters with the charset applied.',
              'So, classify by cargo rather than by name: text is characters, and everything that is not text is bytes.',
              'Now, walk the four cargos. roster.txt is text — the character family, the Reader side for the read. The Kalsubai photo is pixels — binary, the byte family, the InputStream side to read it and the OutputStream side to write it.',
              'Check the other two. The club’s letterhead is text again — Reader and Writer. The zip of trail maps is compressed binary — the byte family on whichever side it flows.',
              'Hence the census closes on its law: two families, four roots, choose by cargo — the roster’s five lines are characters, and nothing in the club’s data is binary except the photo and the zip.',
            ],
            answer:
              'Byte family — InputStream and OutputStream, raw 8-bit: the photo and the zip. Character family — Reader and Writer, the charset applied: roster.txt and the letterhead.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A census tool’s header declares two doors in order — the read door in, a Scanner over roster.txt, opened first; then the write door out, a FileWriter for the report. The body finishes normally. Name the close order, then predict what changes if the header is rewritten to list out before in.',
            solution: [
              'Take the pinned law as the ground: resources opened A then B then C are closed C then B then A — the reverse of creation, the innermost resource released first.',
              'So, with in opened first and out opened second, the close walk is out first and then in — the FileWriter releases before the Scanner, the reverse of the header’s order.',
              'Now, rewrite the header with out before in: the open order becomes out then in, and the close order reverses with it — in closes first and out last.',
              'Check the mechanism behind both answers: the closes are generated in the exact reverse of the header’s left-to-right order, whatever the doors are named — the A, B, C of the law are positions, not identifiers.',
              'Hence the exam rule: read the header left to right for the open order and right to left for the close order, and the letters never lie.',
            ],
            answer:
              'out closes first, then in; after the swap, in closes first, then out — the close order is always the exact reverse of the header order.',
          },
          {
            q: 'Price the old way on its three failures: the club’s legacy tool opened roster.txt with a Scanner before a try, read the walk inside the try, and closed the door in a finally. Name the three honest failures of that shape, and for each say what the try-with-resources header does instead.',
            solution: [
              'Take the old shape as it stood: the door opened before the try, the read walk inside, and the close written by hand in a finally that runs on every exit path — the discipline of a whole generation.',
              'So, failure one — the close forgotten: nothing in the language forces the finally to exist. A hasty edit removes it, and the door stays open with an operating-system handle spent on it — the leak.',
              'Now, failure two — the close itself throws: the body throws an IOException on the read, the finally runs, the close throws its own. The second exception replaces the first — the masked exception, the read’s diagnosis lost.',
              'Check failure three — the pyramid: a second resource means a second, nested try block, and every further door adds another layer of braces the compiler cannot check.',
              'Hence the header’s answer to all three: the close is generated instead of typed, guaranteed on every exit path. And the close’s throw rides alongside as suppressed rather than masking the body’s. One header holds any number of doors without a single extra nesting.',
            ],
            answer:
              'The leak (the forgotten close), the masked exception (the close’s throw replaces the body’s) and the nested-try pyramid (one more block per resource) — all three removed by declaring the resource in the try-with-resources header.',
            figures: [
              {
                caption:
                  'The old way’s leak ledger — the three honest failures of the hand-written close: the forgotten close leaks the door and its handle; the throwing close masks the body’s exception; every extra resource demands another nested try block. The modern header removes all three at once.',
                svg: jav52LeakSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A custom door RosterDoor implements AutoCloseable, and its close is priced to throw an IOException of its own. The body reads three lines fine and then throws an IOException on the read. Walk the exit: which exception is the primary, where does the other live, and what do the two printed lines of the catch arm say?',
            solution: [
              'Take the walk in order: the door opens in the header, the body reads three lines and then throws. Because the body’s throw happened first, it is the PRIMARY — the one that will propagate.',
              'So, the exit machinery runs anyway: the block is leaving with an exception in hand, and the header still closes the door — the close is guaranteed even on the exception path.',
              'Now, the close throws its own exception. The old way would let it mask the primary, but the header catches it and attaches it alongside — SUPPRESSED, not discarded and not primary.',
              'Check the catch arm’s two prints: the primary’s message prints first — read failed, the diagnosis — and the rider at getSuppressed()[0] prints second — close failed, the story that would have been lost.',
              'Hence both throws survive one exit: the primary diagnoses the read, the suppressed carries the close, and the caller loses neither — the exact opposite of the masked old way.',
            ],
            answer:
              'The body’s exception is the primary and propagates; the close’s rides alongside as suppressed — the arm prints read failed, then close failed via getSuppressed()[0].',
            figures: [
              {
                caption:
                  'The suppressed-exception timeline — the body throws the primary, the automatic close runs anyway and throws too, and the close’s exception rides alongside as suppressed, carried out to the caller by getSuppressed()[0]: not lost, not the primary.',
                svg: jav52SuppressedSvg(),
              },
            ],
          },
          {
            q: 'The short doors on the roster: a program checks Files.exists on Path.of("data/roster.txt"), reads the file with Files.readString, counts with Files.lines inside a try-with-resources header, and writes a backup with Files.writeString. Predict every printed line of the run.',
            solution: [
              'Take the file as pinned: data/roster.txt — the modern Path name, the legacy File class left behind in 1996 — carries the five lines, so Files.exists answers true and the check passes without a single exception.',
              'So, Files.readString returns the whole file as one String — all five lines together, from Asha’s 34 to Esha’s 2400 — not a stream, not a list, not an array of bytes.',
              'Now, the count walk: Files.lines opens the lazy stream — the ch. 6 doorstep — inside the header, and the count lands on 5, one line per member.',
              'Check the census prints against the pins: the fee line prints the fee census 10,400 — the grouping specifier at work — and the mean line prints the honest mean 2,080, which is 10,400 spread over the five members.',
              'Hence the run prints its lines — exists: true, then lines: 5, then the fee census 10,400, then the honest mean 2,080 — and backup.txt leaves the write door holding the same five lines the read door found.',
            ],
            answer:
              'exists: true · lines: 5 · the fee census 10,400 · the honest mean 2,080 — and backup.txt written back with the same five lines.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-jav53-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE NAMING-PATTERN LIE: the old DutyBoard's three   */
/* lead-spelled methods (two true intents, one housekeeping liar),     */
/* the old tool's startsWith scan that counted three, and the          */
/* re-spelled line that failed in silence.                             */
/* ------------------------------------------------------------------ */

function jav53LieSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 560" role="img" aria-label="The naming-pattern lie. The old DutyBoard class carries three methods spelled lead-something: leadKalsubai, which leads the Kalsubai day trek, a true lead duty; leadRajgad, which leads the Rajgad fort trek, a true lead duty; and leadCleanup, the litter patrol, housekeeping, not leading. The old roster tool scans getDeclaredMethods and keeps names starting with lead: its verdict is 3 lead duties, while the honest census is 2 — the cleanup line is the lie, and nobody is told. Below, the silent failure of a later season’s re-spelling: leadKalsubai, one s short, matches nothing — no error, no warning, and the Kalsubai leader line vanishes from the board. The law strip: the convention lies, 3 spelled against 2 meant, and the typo fails in silence.">`)
  parts.push(`<defs><marker id="jav53aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the old roster’s naming-pattern scan — 3 spelled, 2 meant</text>`)
  // the DutyBoard plate
  parts.push(`<rect x="40" y="48" width="420" height="300" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="250" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class DutyBoard — the 2016 board</text>`)
  const rows = [
    { y: 92, name: 'leadKalsubai()', verdict: 'leads the Kalsubai day trek — a true lead duty', color: '#059669' },
    { y: 164, name: 'leadRajgad()', verdict: 'leads the Rajgad fort trek — a true lead duty', color: '#059669' },
    { y: 236, name: 'leadCleanup()', verdict: 'the litter patrol — housekeeping, NOT leading', color: '#d97706' },
  ]
  for (const r of rows) {
    parts.push(`<rect x="60" y="${r.y}" width="380" height="64" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="250" y="${r.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${r.name}</text>`)
    parts.push(`<text x="250" y="${r.y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${r.color}">${r.verdict}</text>`)
  }
  parts.push(`<text x="250" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">three spellings — the scan counts names, not meanings</text>`)
  // the tool plate
  parts.push(`<rect x="520" y="48" width="260" height="300" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="650" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the old roster tool</text>`)
  parts.push(`<text x="650" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">scans DutyBoard.class</text>`)
  parts.push(`<text x="650" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">getDeclaredMethods()</text>`)
  parts.push(`<text x="650" y="144" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">keep startsWith("lead")</text>`)
  parts.push(`<rect x="540" y="164" width="220" height="76" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.0"/>`)
  parts.push(`<text x="650" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">scan verdict: 3 lead duties</text>`)
  parts.push(`<text x="650" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the honest census: 2</text>`)
  parts.push(`<text x="650" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the count over-reports by one —</text>`)
  parts.push(`<text x="650" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the cleanup line is the lie</text>`)
  parts.push(`<text x="650" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and nobody is told</text>`)
  // the scan arrows
  parts.push(`<line x1="464" y1="124" x2="516" y2="124" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53aArrow)"/>`)
  parts.push(`<line x1="464" y1="268" x2="516" y2="268" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53aArrow)"/>`)
  // the silent-failure lane
  parts.push(`<rect x="40" y="372" width="740" height="88" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="410" y="396" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the silent failure — a later season’s re-spelling</text>`)
  parts.push(`<text x="410" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">leadKalsubai — one s short — the scan finds nothing, and no tool complains</text>`)
  parts.push(`<text x="410" y="444" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no error · no warning · the Kalsubai leader line simply vanishes from the board</text>`)
  // the law strip
  parts.push(`<rect x="24" y="484" width="772" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="506" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the convention LIES — 3 spelled · 2 meant · the scan prints three</text>`)
  parts.push(`<text x="410" y="526" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and the typo fails in silence — a misspelled name just is not the pattern</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 5.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson52: Lesson = {
  id: 'jav-try-with-resources-io-census',
  number: '5.2',
  title: 'try-with-resources and the IO Census',
  concepts: [
    'the roster graduates to a file: roster.txt carries 5 lines, one per member; the read-back census: the fee sum 10,400, the honest mean 2,080; the IO door census: the BYTE doors (InputStream / OutputStream — raw 8-bit, binary) versus the CHARACTER doors (Reader / Writer — text, the charset applied)',
    'THE CHECKED IO VERDICT: IOException is checked — every file door declares it; FileNotFoundException its subclass (the missing roster.txt caught by its own arm first); the ch.2 Scanner cashed: new Scanner(Path.of("roster.txt")) walking hasNextLine / nextLine / nextInt',
    'THE OLD WAY PRICED: try { open } finally { close } — three honest failures: the close can be forgotten (the leak), the close itself throws (the masked exception), two resources need two nested try blocks; the leak walked on the roster read',
    'TRY-WITH-RESOURCES: the resource declared in the header, AutoCloseable implemented, the close called AUTOMATICALLY even on exception; THE CLOSE-ORDER LAW: opened A then B then C, closed C then B then A (the reverse of creation); THE SUPPRESSED EXCEPTION: the body throws the primary and the close throws too — the close’s exception rides alongside as suppressed; ex.getSuppressed()[0] carries it',
    'THE MODERN SHORT DOORS: Path.of the modern name (the File class the legacy door); Files.readString returns the WHOLE file as one String; Files.writeString writes it back; Files.lines streams it lazily (the ch.6 streams doorstep); Files.exists; the printf census cashed from ch.2',
  ],
  objectives: [
    'read the roster file back and check it against the fee census 10,400 / 2,080',
    'choose the byte or the character door for a given file and justify it',
    'price the old try/finally way’s three failures on the roster read',
    'walk a two-resource close order and name the suppressed exception',
    'route a roster read through the modern Files short doors',
  ],
  prerequisites: [
    'jav-checked-unchecked-priced',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks52a, ...blocks52b, ...blocks52c],
}

