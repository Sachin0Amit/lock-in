import type { Block } from '../../../src/data/library/types'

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
    text: 'With the discipline guaranteed, the remaining cost of a file read is ceremony — and the modern API removes most of it. The modern name for a location is a Path: Path.of("data/roster.txt") names the roster inside the club’s data folder, and the operations on that name live in the Files class; the two together carry the NIO package that this whole generation of file code walks. The File class is the legacy door, the 1996 generation, and old club tools still hold it — nothing stops it opening — but new code names its files with Path and lets Files do the walking. The pair also splits the labor honestly: a Path is only a name, a handle on a location; Files is where the reading, the writing, the checking and the streaming live.',
  },
  {
    kind: 'para',
    text: 'The short doors are four, and each answers one standing question. Files.exists(path) answers "is the roster there?" without throwing at all — a question, priced as a question. Files.readString(path) returns the WHOLE file as one String — all five roster lines together, from Asha’s 34 to Esha’s 2400 — the right door when the file is small and you want all of it; Files.writeString(path, text) writes a whole String back in one call, the backup door. Files.lines(path) streams the file lazily, handing over one line at a time and never holding the whole file in memory — the doorstep chapter 6 receives, and the right door when the file is large or the walk is one pass. The choice is honest housekeeping: read it whole when it is small, stream it when it is not.',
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
    text: 'The printf census chapter 2 cashed rides the IO close unchanged, because a read that lands on numbers still has to report them. The comma-grouping specifier turns 10400 into 10,400 for the reader, and the platform-separator specifier ends the line the way the host system expects — both living inside code lines only, exactly as chapter 2 wrote them. The census tool therefore closes with the two pinned prints, one for the sum and one for the mean.',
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
    caption: 'The IO door census. Two families, four abstract roots: the byte doors InputStream and OutputStream carry raw 8-bit chunks — binary cargo, no charset — while the character doors Reader and Writer carry characters with the charset applied — text cargo. roster.txt reads walk the character family; a club photo walks the byte family.',
    svg: jav52DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'Where do the short doors sit in the census? On the character side, every one of them: readString, writeString and lines are text doors — the charset applied, the Reader and Writer families underneath — because their whole job is reading the club’s text. The byte doors are not retired; they are simply waiting for the cargo they were built for. When the club archives its Kalsubai photographs, no readString will do — that walk belongs to the InputStream family, raw 8-bit chunks, charset unapplied. So the census closes the way it opened: two families, four roots, and the choice is the cargo. A lesson that opened with a file of five lines ends with the whole map of Java’s doors in one figure.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1996 door and the modern name',
    text: 'The File class arrived with Java’s first generation in 1996 — a file was a path-shaped object, and the IO walks lived in java.io. The modern generation names a location with a Path, built by Path.of, and moved the operations to the Files class — the NIO package that carries this lesson’s short doors. The legacy door still opens everywhere — the club’s oldest tools hold it — but new code names its files with Path and lets Files do the walking. Two generations, one lesson: the discipline changed hands from the programmer to the compiler, and the ceremony from the loop to the one-line call.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exams — close order, the suppressed rider, door recognition',
    text: 'The OCA/OCP registers return to this lesson’s material in three standing shapes. The close-order question hands you a header with two or three resources and asks for the closing order — read the header right to left. The suppressed-exception trivia asks which exception propagates when the body and the close both throw — the body’s, always, with the close’s riding alongside at getSuppressed()[0]. The door-recognition item names a class and asks byte or character, read or write — two families, four roots; name the root and the cargo follows. And predict-the-compile rides the whole chapter: an unhandled IOException is a compile error — catch or declare — while the arm order must run subclass first.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc runs from failure doors to resource discipline to wiring, and this lesson was the discipline leg: the roster moved from memory to file, the file walked through its doors, and the close became a guarantee. The next lesson prices the wiring layer — the annotations that mark classes for tools to read — and chapter 6 receives what this lesson opened: Files.lines hands the collections chapter a lazily streamed roster, and the pipelines begin. Everything the club now owns is pinned and honest: five lines on disk, a fee sum of 10,400, an honest mean of 2,080, and a door that closes itself on every exit path there is.',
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
          'The close-order law is pinned: doors opened A then B then C are closed C then B then A — the closes run in the exact reverse of the header’s left-to-right order, so the last-opened door (the innermost, C) is released first and the first-opened (A) last. Option 0 reverses the law — same-order closing is precisely what Java does not do. Option 1 prices an outermost-first schedule, the exact opposite of the real one. Option 2 invents a middle-first rule that exists nowhere in the language. Option 4 is the law itself, stated in the two forms the exam uses. Option 3 is the standing trap: the order is not left to the JVM — the language fixes it, which is exactly why the question can be asked at all.',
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
          'The body’s throw happened first, so it is the primary — the exception that propagates to the caller. The header still runs the close (that is its whole guarantee), and when the close throws too, the exit machinery catches that second exception and attaches it to the primary as a SUPPRESSED exception — not lost, not the primary — reachable through ex.getSuppressed()[0]. Option 0 describes the old way’s masking, the exact failure the header form was built to remove. Option 1 is wrong twice over — nothing is swallowed, and a swallowed exception would be a bug rather than a feature. Option 2 invents a two-exception catch that the language does not have: one arm receives one primary. Option 4 contradicts the guarantee — the close runs on every exit path, the exception path included.',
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
          'In the hand-written finally, the second throw wins: the close’s exception replaces the body’s on the way out, the read’s story is masked away, and the caller diagnoses the close when the real failure was the read. This is the masked exception, the second of the old way’s three honest failures, and the reason the header form exists. Option 0 prices a queuing that does not exist — the old shape never lines exceptions up. Option 2 describes the try-with-resources machinery (the suppressed rider) that the hand-written finally precisely lacks. Option 3 — a finally swallows nothing unless it catches, and here it only throws. Option 4 is a compile-time fantasy — the shape compiles; it is the run time that loses the story.',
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
          'The short door reads the whole file into a single String in one call — all five roster lines, from Asha’s to Esha’s, in one object; that is the pinned behavior of Files.readString, and it is the right door when the file is small and the program wants all of it. Option 0 is the LAZY door — Files.lines, the ch. 6 doorstep, which streams one line at a time and never holds the whole file. Option 1 is the byte family’s cargo — an array of raw 8-bit chunks with no charset applied, right for a photo, wrong for text. Option 3 is the ch. 2 walk — the Scanner is the token-carving reader, and readString does not position anything. Option 4 invents a List — readString returns one String, not a collection; a line-per-entry walk is what Files.lines is for.',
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
              'Now, walk the four cargos: roster.txt is text — the character family, the Reader side for the read; the Kalsubai photo is pixels — binary, the byte family, the InputStream side to read it and the OutputStream side to write it.',
              'Check the other two: the club’s letterhead is text again — Reader and Writer; the zip of trail maps is compressed binary — the byte family on whichever side it flows.',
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
              'So, failure one — the close forgotten: nothing in the language forces the finally to exist, a hasty edit removes it, and the door stays open with an operating-system handle spent on it — the leak.',
              'Now, failure two — the close itself throws: the body throws an IOException on the read, the finally runs, the close throws its own, and the second exception replaces the first — the masked exception, the read’s diagnosis lost.',
              'Check failure three — the pyramid: a second resource means a second, nested try block, and every further door adds another layer of braces the compiler cannot check.',
              'Hence the header’s answer to all three: the close is generated instead of typed, guaranteed on every exit path, and the close’s throw rides alongside as suppressed rather than masking the body’s — and one header holds any number of doors without a single extra nesting.',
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
              'Take the walk in order: the door opens in the header, the body reads three lines and then throws — and because the body’s throw happened first, it is the PRIMARY, the one that will propagate.',
              'So, the exit machinery runs anyway: the block is leaving with an exception in hand, and the header still closes the door — the close is guaranteed even on the exception path.',
              'Now, the close throws its own exception; the old way would let it mask the primary, but the header catches it and attaches it alongside — SUPPRESSED, not discarded and not primary.',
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
