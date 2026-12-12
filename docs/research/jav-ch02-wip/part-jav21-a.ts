import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO-WORLDS PANEL: the value world (a variable   */
/* holding 412 itself) beside the reference world (a variable holding */
/* an address that names a heap object). Bottom strip: the law.        */
/* ------------------------------------------------------------------ */

function jav21WorldsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="The two worlds. Left panel, the value world: a primitive variable of type int named km holds the number 412 directly — the bits of the value sit in the variable itself — and the census of the eight primitive types, byte, short, int, long, float, double, char, boolean, is its whole country. Right panel, the reference world: a reference variable of type String named trail holds an address, and the address names an object, the string Kalsubai, which lives on the heap; assignment copies the address, never the object. The bottom strip states the law: a primitive variable holds its value directly; a reference variable holds the address of an object — the object lives on the heap.">`)
  parts.push(`<defs><marker id="jav21wViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two worlds — what a variable actually holds</text>`)
  // left card — the value world
  parts.push(`<rect x="24" y="52" width="364" height="272" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="206" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE VALUE WORLD</text>`)
  parts.push(`<text x="206" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a primitive variable holds its value</text>`)
  parts.push(`<text x="206" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the declaration: int km</text>`)
  parts.push(`<rect x="136" y="138" width="140" height="56" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="206" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">412</text>`)
  parts.push(`<text x="206" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the number itself sits inside the variable</text>`)
  parts.push(`<text x="206" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">its whole country — the eight primitive types:</text>`)
  parts.push(`<text x="206" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">byte · short · int · long · float · double</text>`)
  parts.push(`<text x="206" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">char · boolean — no ninth exists</text>`)
  // right card — the reference world
  parts.push(`<rect x="412" y="52" width="364" height="272" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="594" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">THE REFERENCE WORLD</text>`)
  parts.push(`<text x="594" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a reference variable holds an address</text>`)
  parts.push(`<text x="511" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the declaration: String trail</text>`)
  parts.push(`<rect x="436" y="126" width="150" height="56" rx="6" fill="#334155"/>`)
  parts.push(`<text x="511" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">address</text>`)
  parts.push(`<line x1="560" y1="182" x2="664" y2="194" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav21wViolet)"/>`)
  parts.push(`<text x="546" y="216" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the reference names the object</text>`)
  parts.push(`<text x="679" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the object — on the heap</text>`)
  parts.push(`<rect x="604" y="196" width="150" height="56" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="679" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">Kalsubai</text>`)
  parts.push(`<text x="594" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">assignment copies the address — never the object</text>`)
  parts.push(`<text x="594" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">every type beyond the eight lives here</text>`)
  // centre divider
  parts.push(`<text x="400" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#94a3b8">vs</text>`)
  // bottom law strip
  parts.push(`<rect x="24" y="344" width="752" height="62" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="369" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a primitive variable holds its value directly</text>`)
  parts.push(`<text x="400" y="391" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a reference variable holds the address of an object — the object lives on the heap</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks21a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster arrives as data',
  },
  {
    kind: 'para',
    text: 'Chapter 1 built the machine and read its contract: the compiler promises bytecode, the class file promises neutrality, the JVM promises to run anything valid — and the club’s banner printed identically on three kinds of processor. Now the book turns to the language itself, and a language is first of all a way of holding facts. The Sahyadri Trek Club’s facts are small and honest — five members, three trails, one season of walking — and this chapter walks the whole of Java’s fundamental structures on those facts alone. Lesson by lesson the roster becomes a program: types in this lesson, decisions next, then strings, then arrays, then the algorithms that walk them. It begins with the club’s own data, exactly as Divya keeps it.',
  },
  {
    kind: 'para',
    text: 'Here is the 2026 roster, six columns wide. The columns were not decoration when Divya designed the ledger, and they will not be decoration when the roster becomes a program either — every column is a decision.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster of the Sahyadri Trek Club — five members, six columns, and every column a type decision.',
    head: ['Member', 'Age', 'Home city', 'Tier', 'Annual fee (rupees)', 'km logged in 2026'],
    rows: [
      ['Asha', '34', 'Pune', 'G', '2,400', '412'],
      ['Bala', '28', 'Nashik', 'T', '1,800', '265'],
      ['Chetan', '41', 'Pune', 'M', '2,000', '388'],
      ['Divya', '25', 'Delhi', 'T', '1,800', '154'],
      ['Esha', '31', 'Delhi', 'G', '2,400', '301'],
    ],
  },
  {
    kind: 'para',
    text: 'Walk the columns one at a time, because they do not all hold the same kind of thing. Age is a whole number of years — 34, 28, 41, 25, 31 — and so is the annual fee in rupees (1,800 to 2,400) and the distance each member logged (154 to 412 kilometres): three columns of whole counts, none of them fractional, none of them negative. The member and city columns hold text — Asha, Pune, Nashik, Delhi — sequences of characters, not numbers, and nobody would add two names. The tier column is different again: exactly one letter per member, drawn from a three-letter alphabet, G for guide, T for trekker, M for maintenance. So the six columns fall into three kinds: whole numbers, text, and single letters. Three kinds — and Java will insist on knowing which is which.',
  },
  {
    kind: 'para',
    text: 'A type is the kind of value a variable may hold, together with the operations that make sense on it. Whole counts can be added and averaged; single letters can be compared; text can be searched and joined. Java is a strongly typed language, which means every variable must be declared with a type before it is used, and the compiler checks every assignment against that declaration before the program ever runs. When the roster becomes a program, the club must price every column with a type first — and that pricing is not bureaucracy. It decides what the arithmetic does, what comparisons mean, and where the surprises live.',
  },
  {
    kind: 'para',
    text: 'So this lesson asks the smallest question in the chapter and answers it slowly: when a program says a variable holds 412, or holds "Pune", what does the variable actually hold? Java’s answer splits the entire universe of values into two worlds. A variable of a primitive type holds its value directly — the number is in the box, full stop. A variable of a reference type holds the address of an object; the value lives elsewhere, in a region of memory called the heap, and the variable holds its location. Eight primitive types carry the first world; everything else in the language — String, arrays, every class you will ever write — carries the second. The split is the single most load-bearing fact in Java: the equals-versus-double-equals surprise on strings, aliasing, the null failure — all of them trace back to this one distinction.',
  },
  {
    kind: 'figure',
    caption: 'The two worlds. Left: a primitive variable — int km holds the value 412 itself, and the eight primitive types are its entire country. Right: a reference variable — String trail holds an address, and the address names an object, Kalsubai, that lives on the heap. The bottom strip states the law the whole lesson keeps returning to.',
    svg: jav21WorldsSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Primitive type',
        def: 'One of the eight value types — byte, short, int, long, float, double, char, boolean. A variable of such a type holds its value directly; there is no object and no address between the variable and its bits.',
      },
      {
        term: 'Reference type',
        def: 'Every type that is not primitive. A variable of such a type holds the address of an object on the heap — or the special value null, which names no object at all.',
      },
      {
        term: 'Heap',
        def: 'The JVM’s pool of objects, the memory region ch. 1 met as the garbage collector’s beat. Objects live there; variables hold addresses that name them; the collector reclaims any object no reference names.',
      },
      {
        term: 'Variable',
        def: 'A named slot a program reads and writes. In Java every variable has one fixed type, written at its declaration, that governs what it may hold forever after.',
      },
      {
        term: 'Declaration',
        def: 'The statement that brings a variable into being: a type, a name, an optional initializer, a semicolon — as in int km — and nothing else.',
      },
      {
        term: 'Literal',
        def: 'A value written directly in source: 34, 2400, the letter G in single quotes, the word "Pune" in double quotes. Literals are the raw material declarations are paid with.',
      },
      {
        term: 'Strongly typed language',
        def: 'A language in which every variable has a declared type and the compiler checks every use against it before the program runs. Java is one; the check is the seatbelt this lesson leans on again and again.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The DLD echo — two worlds all the way down',
    text: 'This shelf’s Digital Logic volume draws the same honesty for circuits: some values are levels present on a wire, in place, right there; others are addresses into memory, naming a place rather than holding a thing. Java’s split is that distinction returned at the level of variables. The value world is the wire — the number is where the variable is. The reference world is the address — the variable names a place, and the thing lives there. Once you see the two worlds, you cannot unsee them: every surprising Java behaviour in the next four lessons is one of these two worlds behaving exactly as advertised.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price every roster column as a type',
    steps: [
      'Take the six columns in order — member, age, city, tier, fee, km — and ask of each the same two questions: what kind of value lives here, and what must the program be able to do with it?',
      'So, the three count columns price as int: age in whole years (34, 28, 41, 25, 31), fee in whole rupees (1,800 to 2,400), km in whole kilometres (154 to 412) — none needs a fraction, none goes negative, and none comes within a factor of a million of int’s ceiling.',
      'Now, the two text columns — member and city — hold names like Asha and Pune, and names are sequences of characters rather than numbers: they price as String, our first reference type, met properly two sections below.',
      'Check the tier column: exactly one letter per member, from the three-letter alphabet G, T, M — which is precisely what the char type exists to hold: one 16-bit character, stored as the code unit 71 for G, 84 for T, 77 for M.',
      'Hence the roster in one breath: three int columns, two String columns, one char column — with the honest mean questions (31.8 years, 304.0 km) quietly waiting for the double world further down.',
    ],
    answer: 'Age, fee and km are int; member and city are String; tier is char — six columns, three types, two worlds.',
  },
  {
    kind: 'algorithm',
    title: 'The roster priced in Java — one declaration per column',
    lines: [
      { code: 'int age = 34;', note: 'a whole number of years — the value world' },
      { code: 'String member = "Asha";', note: 'text — the reference world, met below' },
      { code: 'String city = "Pune";', note: 'text again — an address naming an object' },
      { code: "char tier = 'G';", note: 'one letter, single quotes — a value, not a String' },
      { code: 'int fee = 2400;', note: 'whole rupees — 2,400 written without its comma' },
      { code: 'int km = 412;', note: 'whole kilometres, the year’s log' },
    ],
    note: 'Every column got a type before it got a value. That ordering is not ceremony — it is the strongly typed law, and it is what lets the compiler catch a city in an age column before the program ever runs.',
  },
  {
    kind: 'heading',
    text: 'The primitive world: eight types, fixed widths',
  },
  {
    kind: 'para',
    text: 'The value world has exactly eight citizens, and their names are worth reciting as a census: byte, short, int, long — four integer kinds; float, double — two floating-point kinds; char — the character kind; boolean — the truth kind. No ninth primitive exists. Everything else in the language is a reference type, and the boundary between the eight and everything else is the boundary between the two worlds. Each primitive is a fixed number of bits wide, and the widths matter: they decide the ranges, the ranges decide what fits, and what fits decides whether the club’s arithmetic comes out honest.',
  },
  {
    kind: 'table',
    caption: 'The primitive census — four integer kinds, two floating-point kinds, one character kind, one truth kind. The widths are fixed by the language, not by the machine.',
    head: ['Type', 'Kind', 'Width', 'What it holds'],
    rows: [
      ['byte', 'integer', '8 bits', '−128 to 127'],
      ['short', 'integer', '16 bits', '−32,768 to 32,767'],
      ['int', 'integer', '32 bits', '−2,147,483,648 to 2,147,483,647'],
      ['long', 'integer', '64 bits', '±(2⁶³ − 1), the widest whole-number room'],
      ['float', 'floating-point', '32 bits', 'about 6–7 significant digits'],
      ['double', 'floating-point', '64 bits', 'the default fraction type — about twice the digits'],
      ['char', 'character', '16 bits', 'one UTF-16 code unit — 0 to 65,535'],
      ['boolean', 'truth', '—', 'exactly true or false — no width is promised'],
    ],
  },
  {
    kind: 'para',
    text: 'Why fixed widths? Because ch. 1’s write-once promise runs all the way down to the bits. In C and C++ the size of an int depends on the target processor — a program that runs correctly on a 32-bit machine can overflow on a 16-bit one, because the language let the machine choose. Java chose instead: every width is fixed in the language specification, so 2,400 means 2,400 — the same 32 bits, the same range — on Asha’s Linux laptop, Bala’s Windows desktop and Chetan’s ARM handheld. In practice int is the workhorse type; long serves counts too wide for int, such as a planet’s population; byte and short exist for specialised work — low-level file handling, or very large arrays where storage is at a premium. The club’s ledger will never need either one, and this book will rarely say their names again.',
  },
  {
    kind: 'para',
    text: 'Values are written as literals, and Java gives the club more than one way to write a large one. A plain 2400 is decimal. A long literal takes the suffix L, as in 4000000000L. Hexadecimal literals carry the prefix 0x — the class file’s magic number 0xCAFEBABE from ch. 1 is exactly such a literal — and binary literals carry 0b. The language also allows underscores inside numeric literals, so the int maximum may be written 2_147_483_647 and read at a glance: the underscores are for human eyes only, and the compiler simply removes them. On the floating side, a literal like 3.14 is a double by default; asking for float means writing the suffix F, as in 3.14F. And the two quote shapes are two different worlds: G in single quotes is a char value, while "G" in double quotes is a String — a reference naming an object that happens to contain one letter.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The width census is standing exam trivia',
    text: 'AP CS A asks which type can hold what; the OCA and OCP registers ask the ranges and the cast rules. Recite the ladder until it is automatic: the integers 8, 16, 32, 64 bits (byte, short, int, long), the fractions 32 and 64 (float, double), and char at 16 — a Unicode code unit, which is also the answer to "what exactly does char hold?" boolean is the odd one out: the language does not promise it a width at all, only its two values. Every one of these numbers has appeared as a multiple-choice option on some exam paper; the trap is usually byte at 8 and char at 16 — the two people guess wrong.',
  },
  {
    kind: 'para',
    text: 'Meet the workhorse properly. An int is 32 bits read in two’s complement — the encoding in which the top bit acts as the sign, so half the room is negative — and its range is therefore −2,147,483,648 to 2,147,483,647. That is a room of about 4.29 billion codes, half of them negative, and it dwarfs the club’s data: Asha’s 412 logged kilometres uses the same int that a national census would. The ages (25 to 41), the fees (1,800 to 2,400), the kilometres (154 to 412) — every count the club keeps fits with two billion of room to spare. The lesson of the room is not that it is small; it is that it is a room — with walls, exactly located.',
  },
  {
    kind: 'equation',
    latex: '\\left(2^{31} - 1\\right) + 1 = -2^{31}',
    note: 'The int odometer: the maximum 2,147,483,647 plus one lands at the minimum −2,147,483,648. No exception is raised and no warning printed — the arithmetic simply wraps.',
  },
  {
    kind: 'para',
    text: 'And here is the first hard edge of the value world: the wrap. Push the maximum past itself and the value does not saturate, does not error, does not warn — it falls to the minimum, like a car odometer at 999,999 rolling one more kilometre to 000,000. Count up through 2,147,483,645, 2,147,483,646, 2,147,483,647, and the next step reads −2,147,483,648. The bits are honest — 31 ones plus a carried one into the sign position is exactly the minimum’s pattern — but the meaning is lost, silently. The club will never walk four billion kilometres; a program totalling a season’s distance across ten thousand members still would not come close. The wrap matters anyway, because it is the same law that the cast law below demonstrates at eight bits, where 200 does overflow — and both walks are standing exam questions.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Overflow is silent',
    text: 'The compiler does not warn about the wrap, and the JVM does not stop it — integer overflow in Java is defined, quiet behaviour, not an error. If a ledger would rather fail loudly than wrap silently, the Math class sells loudness: methods such as Math.addExact and Math.multiplyExact raise an exception instead of returning a wrapped result. The club’s rule of thumb: ordinary counts use plain arithmetic; totals that must be provably right use the exact variants.',
  },
  {
    kind: 'para',
    text: 'The second hard edge is the slash. When both operands of / are integers, Java performs integer division: the fractional part is truncated — cut off toward zero, never rounded. So 7 / 2 is 3, not 3.5 and not 4; the remainder operator % reports what truncation discarded, and 7 % 2 is 1. Change one operand to a double and the whole arithmetic widens: 7.0 / 2 is 3.5. Price this on the roster immediately. The five ages sum to $34 + 28 + 41 + 25 + 31 = 159$; divide in int and 159 / 5 is 31 — the honest mean, 31.8, discarded by the slash. The program that wants the honest mean must ask for the double world by name: 159.0 / 5 is 31.8. Truncation is not rounding — 31.8 would truncate to 31, and so would 31.99; the cast law below repeats this at (int) 3.99 = 3.',
  },
  {
    kind: 'table',
    caption: 'The three divisions — one slash, three honest answers, and the roster’s mean question priced both ways.',
    head: ['Expression', 'Value', 'The law'],
    rows: [
      ['7 / 2', '3', 'int over int truncates toward zero — never rounds'],
      ['7 % 2', '1', 'the remainder — exactly what truncation discarded'],
      ['7.0 / 2', '3.5', 'one double operand widens the arithmetic'],
      ['159 / 5', '31', 'the ages mean, truncated — 31.8 discarded'],
      ['159.0 / 5', '31.8', 'the honest mean — the double world asked for by name'],
    ],
  },
  {
    kind: 'para',
    text: 'That is the integer country: exact, whole, and unforgiving about fractions — a world where the remainder exists precisely because the fraction is not allowed to. What the club’s means want (31.8 years, 304.0 kilometres) lives in the next country over: the binary floating-point world, whose arithmetic is honest in a stranger way and whose famous trap — 0.1 + 0.2 failing to equal 0.3 — is a standing exam question. That walk continues below: first double, then char, then boolean, then the cast law that moves a value between rooms by force.',
  },
]
