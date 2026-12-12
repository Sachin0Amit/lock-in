import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ROSTER FILE PLATE: roster.txt as it lies on the  */
/* disk, five lines and one member per line; the read walk opening the  */
/* character door beneath it; and the census strip landing on the      */
/* pinned pair — the fee sum 10,400 and the honest mean 2,080.          */
/* ------------------------------------------------------------------ */

function jav52FileSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 500" role="img" aria-label="The roster file plate. The file roster.txt carries five lines, one per member, five fields per line — name, age, home city, tier letter, annual fee. Line 1: Asha 34 Pune G 2400. Line 2: Bala 28 Nashik T 1800. Line 3: Chetan 41 Pune M 2000. Line 4: Divya 25 Delhi T 1800. Line 5: Esha 31 Delhi G 2400. The read walk opens the door with a Scanner over Path.of('roster.txt'), walking hasNext and nextInt, and the door stays open until someone closes it. The census strip totals the fees — 2,400 plus 1,800 plus 2,000 plus 1,800 plus 2,400 equals 10,400 — and the honest mean is 10,400 divided by 5, which is 2,080.">`)
  parts.push(`<defs><marker id="jav52aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the roster graduates to a file — roster.txt on the club’s disk</text>`)
  // the file plate
  parts.push(`<rect x="60" y="44" width="680" height="224" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">roster.txt — five lines, one per member</text>`)
  parts.push(`<text x="84" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">line</text>`)
  parts.push(`<text x="122" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">name · age · home city · tier · annual fee</text>`)
  const rows = [
    { n: '1', row: 'Asha · 34 · Pune · G · 2400' },
    { n: '2', row: 'Bala · 28 · Nashik · T · 1800' },
    { n: '3', row: 'Chetan · 41 · Pune · M · 2000' },
    { n: '4', row: 'Divya · 25 · Delhi · T · 1800' },
    { n: '5', row: 'Esha · 31 · Delhi · G · 2400' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 122 + i * 26
    parts.push(`<text x="84" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">${rows[i].n}</text>`)
    parts.push(`<text x="122" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${rows[i].row}</text>`)
  }
  // the read walk strip
  parts.push(`<line x1="400" y1="272" x2="400" y2="290" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav52aArrow)"/>`)
  parts.push(`<rect x="60" y="296" width="680" height="96" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the read walk — the door opens</text>`)
  parts.push(`<text x="400" y="342" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">var in = new Scanner(Path.of("roster.txt"));    while (in.hasNext()) { … in.nextInt(); }</text>`)
  parts.push(`<text x="400" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">the door is open — and it stays open until someone closes it</text>`)
  // the census strip
  parts.push(`<rect x="60" y="408" width="680" height="72" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="436" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the read-back census — 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400</text>`)
  parts.push(`<text x="400" y="460" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the honest mean — 10,400 ÷ 5 = 2,080</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster graduates to a file',
  },
  {
    kind: 'para',
    text: 'For ten lessons the Sahyadri Trek Club kept its roster alive only inside a running program. Chapter 2 priced the roster’s columns with primitives, chapter 3 bundled each row into a Member object, and lesson 5.1 walked the exception doors that swing open when a trip goes wrong. But a program’s memory is a campsite — the moment the program ends, everything is struck and gone. The 2026 committee therefore did what real clubs do: it wrote the roster down. A file named roster.txt now lies on the club’s disk, and every tool that needs the members — the fee collector, the trail assigner, the refund walker of lesson 5.1 — reads them back from that one file. This lesson owns the whole discipline of that read: how Java opens a file door, how the compiler prices the door’s failures, and — the heart of it — how the door gets closed no matter what goes wrong on the way out.',
  },
  {
    kind: 'para',
    text: 'A file is a named sequence of bytes on a storage device that outlives the program that wrote it. The club’s file is deliberately boring, and boring is good: roster.txt carries exactly five lines, one per member, and each line carries exactly five fields separated by single spaces — the name, the age, the home city, the tier letter, and the annual fee in rupees. There is no header row, no footer, no decoration of any kind. The first line is Asha 34 Pune G 2400 and the fifth line is Esha 31 Delhi G 2400, and nothing in between is a surprise. The five members are the same five the whole book has walked — Asha, Bala, Chetan, Divya and Esha — so every number this lesson prints is a number the club already knows.',
  },
  {
    kind: 'table',
    caption: 'roster.txt as it lies on the club’s disk — five lines, one per member, five space-separated fields per line. The file spells its fees plain (2400); our prose adds the house comma (2,400) when it talks about them.',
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
    text: 'Reading a file back gives the club one honest test, and the lesson returns to it after every mechanism. Chapter 3 pinned the fee sum at 10,400 rupees — 2,400 for Asha, 1,800 for Bala, 2,000 for Chetan, 1,800 for Divya and 2,400 for Esha — and the honest mean at 2,080. A read that lands anywhere else is not a different opinion; it is a bug — a skipped line, a mis-parsed field, a door closed too early. So the read-back census is this lesson’s touchstone: the old try/finally walk must land on it, the try-with-resources walk must land on it, and the modern Files short doors must land on it. Three very different programs, one pinned pair of numbers.',
  },
  {
    kind: 'derivation',
    title: 'The read-back census — the honest mean of the five fees',
    statement: 'Every mechanism in this lesson must land on the same two numbers when it reads the pinned file back: the fee sum and the honest mean.',
    steps: [
      {
        label: 'Sum the five fees',
        formula: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
        explanation: 'The fees as they lie in the file, one per line: Asha’s 2,400, Bala’s 1,800, Chetan’s 2,000, Divya’s 1,800 and Esha’s 2,400, accumulated by whatever walk is doing the reading.',
      },
      {
        label: 'Count the lines',
        formula: '5',
        explanation: 'One member per line and five members — Asha, Bala, Chetan, Divya and Esha — so the line count the walk lands on must be exactly five.',
      },
      {
        label: 'Divide for the mean',
        formula: '\\frac{10400}{5} = 2080',
        explanation: 'The honest mean — the fee sum spread evenly over the five members, the same 2,080 chapter 3 computed when the roster lived in an array of objects.',
      },
    ],
    result: 'The read-back census lands on the fee sum $10{,}400$ and the honest mean $2{,}080$ — the pair chapter 3 pinned, now riding a file.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400 = 5 \\times 2080',
    note: 'The census in one line: the five fees total 10,400, and the total is exactly five honest means — each member’s fee measured against the same 2,080 yardstick.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'File',
        def: 'A named sequence of bytes on a storage device that outlives the program that wrote it. roster.txt is the club’s file: five lines, one per member, lying on the disk between program runs.',
      },
      {
        term: 'Line',
        def: 'One row of a text file, ending at a line separator. roster.txt carries five lines — Asha 34 Pune G 2400 through Esha 31 Delhi G 2400 — one member per line.',
      },
      {
        term: 'Field',
        def: 'One value inside a line, separated from its neighbours by a delimiter — single spaces in roster.txt. Each line carries five fields: name, age, home city, tier letter and annual fee.',
      },
      {
        term: 'Resource',
        def: 'An object the program holds that the garbage collector cannot be trusted to reclaim promptly on its own — an open file door in this lesson. Releasing a resource is done by calling its close method, and the discipline of guaranteeing that call is the lesson’s center.',
      },
      {
        term: 'Read-back census',
        def: 'The verification that a file read lands on the numbers the club already knows: five lines, the fee sum 10,400, the honest mean 2,080. A walk that misses the census is a bug, not an interpretation.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The roster file plate. The file roster.txt lies on the club’s disk as five lines — one per member — each carrying the five fields name, age, home city, tier letter and annual fee; the read walk below opens the character door with a Scanner over Path.of("roster.txt") and walks it with hasNext and nextInt; the census strip lands on the pinned pair — the five fees total 10,400 and the honest mean is 2,080.',
    svg: jav52FileSvg(),
  },
  {
    kind: 'heading',
    text: 'The IO door census — two families, four roots',
  },
  {
    kind: 'para',
    text: 'Java never lets a program reach past itself and touch a disk directly; every byte that moves, moves through a door. The census of those doors is small enough to memorise, and the whole book’s file work walks it. There are two families. The BYTE doors — InputStream for reading and OutputStream for writing — carry raw 8-bit chunks, the binary world, and they are the right doors for photos, sounds and zip archives. The CHARACTER doors — Reader for reading and Writer for writing — carry characters, the text world, and they are the doors for rosters, letters and logs. Two families, four abstract roots: every concrete file door in the JDK descends from one of the four, and naming the root tells you what the door carries.',
  },
  {
    kind: 'para',
    text: 'Why two families at all? Because a disk only holds numbers — each byte is a value from 0 to 255 — and text is an interpretation laid on top of those numbers. A charset is the agreed mapping that turns bytes into characters and back again, and the character doors apply it on every pass. A club photo from the Kalsubai climb is not text under any charset; it is pixels, and it walks the byte doors unchanged. The five lines of roster.txt are text — the committee typed them as letters and digits — so they walk the character doors, where the charset is applied on the way in and the way out. Choosing the family is choosing the cargo: characters for text, bytes for everything else.',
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
    text: 'Two families, four abstract roots: InputStream and OutputStream on the byte side, Reader and Writer on the character side. Every concrete file door in the JDK — the Scanner’s channel, BufferedReader, the Files short doors this lesson closes with — descends from one of the four, so the census never grows. The working rule is to choose by cargo: text is characters, and everything that is not text is bytes. When in doubt, ask what one read hands you — a byte is a number from 0 to 255, while a character is a letter, a digit or a mark. The recognition question ("which family does this door walk?") is standing exam material, and it is really the cargo question in disguise.',
  },
  {
    kind: 'para',
    text: 'Which family does the club’s roster read walk? The character family, without exception: the file is text, so the door is a Reader-side door with the charset applied, and the tool that carves it into fields is the Scanner chapter 2 cashed. That Scanner returns in the next section with its full ch. 2 equipment — hasNextLine, nextLine and nextInt — because the compiler has a verdict to deliver about every file door first. And the census pays forward: chapter 6’s collections will receive the roster through Files.lines, a character-side door that streams the file lazily — the doorstep this lesson’s last section opens.',
  },
  {
    kind: 'heading',
    text: 'The checked verdict — every file door declares IOException',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 established the verdict this lesson stands on: the compiler sorts every exception type into the checked and the unchecked, demanding catch-or-declare for the checked and nothing for the unchecked. The club priced the divide on its own doors — RefundDeniedException checked, because the member can rebook; RatingBugException unchecked, because the fix is in the code. So where does a file failure sit? Squarely on the checked side: IOException is CHECKED, and every file door in the census declares it. The reasoning is the same as the refund’s — a missing file, a locked file, a full disk are conditions a program can sensibly plan around, so the compiler forces the planning. A method that opens a door either catches the failure or advertises it with a throws clause; there is no third option.',
  },
  {
    kind: 'para',
    text: 'The family has a face every trekker meets: FileNotFoundException, a subclass of IOException, thrown the day the club points a read at a file that is not on the disk. Because it is a subclass, the arm order lesson 5.1 priced on the hierarchy applies exactly: catch the FileNotFoundException arm first and the IOException arm after it, or the parent arm swallows every case and the subclass arm becomes unreachable — a compile error, not a warning. A missing roster.txt is caught by its own arm first; every other file failure — the locked file, the cut stream, the unwritable disk — walks the parent arm. One family, one verdict, two honest arms.',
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
    text: 'Now the walk itself, with the chapter 2 equipment cashed and deepened. A Scanner over a Path reads text: the constructor new Scanner(Path.of("roster.txt")) opens the character door, and it declares the checked IOException family we just priced. Two gates walk the file. The line gate — hasNextLine with nextLine — hands over whole members, one String per line, exactly as the plate shows them. The token gate — hasNext with next and nextInt — carves the file into fields, because the Scanner’s default delimiter is whitespace, and the file’s single spaces already are whitespace: twenty-five tokens in five groups, the fee always the fifth token of its group. Chapter 2 used both gates on typed input; the only change on a file is where the characters come from.',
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
    text: 'The walk works, and the census will land — but notice what the program never does: guarantee the close. The last line is in.close(), written by hand, and in this straight-line shape it runs only if every line before it ran. If the read throws on the third line, the close is never reached at all — the door stays open while the exception flies past it. The garbage collector will eventually notice the abandoned object, but eventually is not a discipline; it is a hope. Java has given two real answers to exactly this problem — the old try/finally answer with its three honest failures, and the modern try-with-resources answer — and the next section prices them both, honestly, on this same roster read.',
  },
]
