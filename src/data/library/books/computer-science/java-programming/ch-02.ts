import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 2 "The Fundamental Structures" (the
 * language's vocabulary chapter, whole-chapter 6-of-6: CS RUN 47,
 * 2026-12-10). The pins engine ALL GREEN 85/85 before any prose: the
 * trek-club world gets its numbers (the roster Asha 34 Pune G 2,400 412,
 * Bala 28 Nashik T 1,800 265, Chetan 41 Pune M 2,000 388, Divya 25
 * Delhi T 1,800 154, Esha 31 Delhi G 2,400 301; the km array {412, 265,
 * 388, 154, 301} with sum 1,520 / mean 304.0 / max 412 / min 154; the
 * trips matrix 3 trails x 2 years {{7, 5}, {2, 4}, {2, 3}} holding
 * ch.1's 2026 pin of 12 with 2025 at 11, rows 12/6/5, grand 23). The
 * two worlds (8 primitives with their widths, the 32-bit wrap, 0.1 + 0.2
 * = 0.30000000000000004, the references and the pool); the control-flow
 * census (5 selection forms, 4 loop forms, the short-circuit, the
 * ternary, the fee sum 10,400 traced); strings' immutability discipline
 * (the chain, the pool, == vs equals, the method census on the trail
 * names, the builder); arrays, 2D arrays and the IO census (the index
 * law, the fence, the grid read both ways, Scanner and printf); and the
 * algorithmic spine in Java (linear 3 comparisons, binary 1 probe and
 * the 20-probe bound on a million, selection sort 4 passes 3 swaps, the
 * recursive 5-call sum, 5! = 120, the base-case law) with the theory
 * owned by the Algorithms shelf. The palette is the DLD slate scheme
 * authored from the start - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1 ch.3
 * 'Fundamental Programming Structures in Java' - the jav-src extract) +
 * cs-jav-ap-csa (the AP CS A unit census: types Units 1-2, control Units
 * 3-4, strings Unit 2, arrays Units 6-7 incl. 2D, recursion Unit 10; the
 * OCA/OCP registers). STUDY-NEVER-REPRODUCE absolute: every roster,
 * program, output, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_jav2.py and closed per-lesson by the Z
 * census (verify-cs-jav-ch02.ts).
 */
// ---------------------------------------------------------------------------
// seat 21 part part-jav21-a.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 21 part part-jav21-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WRAP CIRCLE: the 32-bit int odometer (max + 1   */
/* falls to min) on the left; the same law at eight bits, the          */
/* (byte) 200 = −56 walk, in the right inset.                          */
/* ------------------------------------------------------------------ */

function jav21WrapSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="The wrap, the odometer honesty at two widths. Left: the 32-bit int odometer — a circle of counting positions; going up through 2,147,483,645, 2,147,483,646, 2,147,483,647, the maximum, one more step over the top lands at the minimum, minus 2,147,483,648; counting continues through minus 2,147,483,647, down to minus 1, then 0, then 1, and around again. Right inset, the same law at eight bits: 200 written in binary as 1100 1000, the leading 1 marking the negative half of the byte room of minus 128 to 127, so the value read back is 200 minus 256, which is minus 56 — the pinned verdict, and no exception is raised: the wrap is defined behaviour.">`)
  parts.push(`<defs><marker id="jav21wRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the wrap — the odometer honesty, at 32 bits and at 8</text>`)
  // left: the circle of values
  parts.push(`<circle cx="232" cy="238" r="132" fill="none" stroke="#334155" stroke-width="2"/>`)
  parts.push(`<circle cx="232" cy="106" r="5" fill="#dc2626"/>`)
  parts.push(`<text x="232" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">2,147,483,647 — max</text>`)
  parts.push(`<circle cx="325" cy="145" r="5" fill="#dc2626"/>`)
  parts.push(`<text x="338" y="140" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">−2,147,483,648 — min</text>`)
  parts.push(`<path d="M 240 101 Q 292 76 326 136" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#jav21wRed)"/>`)
  parts.push(`<text x="296" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">+1</text>`)
  parts.push(`<text x="380" y="242" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">−2,147,483,647</text>`)
  parts.push(`<circle cx="325" cy="331" r="4" fill="#94a3b8"/>`)
  parts.push(`<text x="336" y="336" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">−1</text>`)
  parts.push(`<text x="232" y="396" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0</text>`)
  parts.push(`<circle cx="139" cy="331" r="4" fill="#94a3b8"/>`)
  parts.push(`<text x="128" y="336" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">1</text>`)
  parts.push(`<text x="92" y="242" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">2,147,483,645</text>`)
  parts.push(`<text x="128" y="140" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">2,147,483,646</text>`)
  parts.push(`<text x="232" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the 32-bit odometer</text>`)
  parts.push(`<text x="232" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">max + 1 lands at min</text>`)
  parts.push(`<text x="232" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">count upward past the top and the sign bit flips — no warning</text>`)
  // right inset: the byte wrap
  parts.push(`<rect x="470" y="52" width="306" height="364" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="623" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">THE SAME LAW AT EIGHT BITS</text>`)
  parts.push(`<text x="623" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">(byte) 200 = −56</text>`)
  parts.push(`<text x="623" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the bits of 200, eight wide</text>`)
  const bits = ['1', '1', '0', '0', '1', '0', '0', '0']
  const weights = ['128', '64', '32', '16', '8', '4', '2', '1']
  for (let k = 0; k < 8; k++) {
    const bx = 495 + k * 32
    if (bits[k] === '1') {
      parts.push(`<rect x="${bx}" y="138" width="30" height="32" rx="4" fill="#1e293b"/>`)
      parts.push(`<text x="${bx + 15}" y="159" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${bits[k]}</text>`)
    } else {
      parts.push(`<rect x="${bx}" y="138" width="30" height="32" rx="4" fill="none" stroke="#94a3b8" stroke-width="1"/>`)
      parts.push(`<text x="${bx + 15}" y="159" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">${bits[k]}</text>`)
    }
    parts.push(`<text x="${bx + 15}" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${weights[k]}</text>`)
  }
  parts.push(`<text x="623" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the top bit is the sign — 1100 1000 reads negative</text>`)
  parts.push(`<text x="623" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the value read back: 200 − 256 = −56</text>`)
  parts.push(`<text x="623" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the byte’s room: −128 to 127 · 200 does not fit</text>`)
  parts.push(`<rect x="494" y="288" width="218" height="20" rx="4" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<line x1="724" y1="284" x2="724" y2="312" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="494" y="326" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">−128</text>`)
  parts.push(`<text x="712" y="326" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">127</text>`)
  parts.push(`<text x="750" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">200</text>`)
  parts.push(`<text x="623" y="352" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the 8-bit room — 200 sits past the edge, and wraps</text>`)
  parts.push(`<text x="623" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no exception — the wrap is defined behaviour</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks21b: Block[] = [
  {
    kind: 'para',
    text: 'Fractions live in the binary floating-point world, and Java keeps two doors into it: float at 32 bits and double at 64. The name double means double precision — twice the bits, roughly twice the trustworthy digits, and float’s 6–7 significant digits are simply not enough for most work, so the language makes double the default: a literal such as 3.14 is a double unless you write the F suffix and ask for float. Every floating-point computation in Java follows the IEEE 754 specification, the same standard the world’s numerical software is built on — the arithmetic is not sloppy, and it is not machine-dependent; it is a precisely defined approximation discipline. The club’s means (31.8 years, 304.0 kilometres) and every average this book computes live here.',
  },
  {
    kind: 'para',
    text: 'The honesty of this world is strange at first meeting, and it deserves to be met head on. One-tenth has no finite binary expansion — for exactly the reason one-third has no finite decimal expansion — so the literal 0.1 cannot be stored exactly; it is stored as the nearest double, a hair off the mark. The literal 0.2 is likewise the nearest double to two-tenths. Add the two approximations and the pinned engine verdict is 0.1 + 0.2 == 0.30000000000000004 — a value a fraction of a hair away from three-tenths. Meanwhile the literal 0.3 is the nearest double to three-tenths, which is a different bit pattern from the sum. So the test 0.1 + 0.2 == 0.3 compares two unequal doubles and answers false. The arithmetic never lies about what it did; it merely did what it said on a number line made of powers of two.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never test doubles with ==',
    text: 'The 0.1 + 0.2 trap is a standing exam question on AP papers and OCA-style registers alike, and the discipline it teaches is house law: never test computed doubles with ==. If the club asks whether two results agree, it asks how close they are — a tolerance, in words — rather than whether they are the same bits. And money that must be exact does not live in double at all: keep it in int paisa (one fee of 2,400 rupees is 240,000 paisa) or use the BigDecimal class, which the language provides precisely for computations that cannot tolerate roundoff. Whole rupees happen to be exactly representable, which is why the club’s int ledger has never met this trap — it meets it the moment fractions of a rupee enter the books.',
  },
  {
    kind: 'para',
    text: 'The char type is the census’s quiet surprise: a char is a 16-bit UTF-16 code unit — one building block of the Unicode text encoding — which means a char is a number you can see. The letter G in single quotes is the code unit 71; T is 84; M is 77. The tier column is therefore an int column in costume: char values compare and even add like the small whole numbers they are, so G + 1 is 72, the letter H. This is why the two quote shapes matter so much: G in single quotes is a char value in the primitive world, while "G" in double quotes is a String reference — an address naming an object that contains one letter. Same glyph, different worlds, and confusing them is the classic beginner type error.',
  },
  {
    kind: 'table',
    caption: 'The tier column decoded — one char, one number, one duty. The code units are pinned: G is 71, T is 84, M is 77.',
    head: ['Tier', 'Code unit', 'Meaning', 'Members'],
    rows: [
      ['G', '71', 'guide', 'Asha, Esha'],
      ['T', '84', 'trekker', 'Bala, Divya'],
      ['M', '77', 'maintenance', 'Chetan'],
    ],
  },
  {
    kind: 'para',
    text: 'One chapter of history explains why char is 16 bits wide and slightly uneasy about it. Unicode was designed when 16 bits — 65,536 values — looked like more than enough for every character in every language, and Java was built on that bet from the start, which was a genuine advance over the 8-bit characters of its contemporaries. Then Unicode grew past 65,536, driven above all by the large character sets of Chinese, Japanese and Korean, and the honest consequence is terminology: a code point is a character’s true number in the Unicode standard, while a code unit — what char holds — is one 16-bit block of its UTF-16 encoding. Characters beyond the original 65,536 are encoded as two code units working in pairs. The practical counsel follows: treat text as String, not as char arithmetic, and let the library classes do the encoding work; the club’s tiers G, T and M are plain ASCII and occupy one char each, which is exactly why they are honest data for this lesson.',
  },
  {
    kind: 'para',
    text: 'The boolean type is the census’s smallest room and its strictest: exactly two values, true and false, and no others. There are no 1/0 aliases — boolean is not a numeric type, and no numeric type converts to it. Java inherited this strictness deliberately. In C and C++, numbers and even pointers stand in for truth: zero is false, anything nonzero is true, and a whole family of accidents follows. The classic one is writing if (x = 0) when if (x == 0) was meant — in C++ the single equals assigns, the 0 is false, and the test always fails silently. In Java the same line does not compile at all: x = 0 is an int expression, an int is not a boolean, and the compiler refuses the mismatch before the program ever runs. The type system, used as a seatbelt, catches the accident the language designers knew programmers would write.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The C honesty — truth was a number once',
    text: 'In C, truth was any number: zero meant false and everything else meant true, a rule cheap on hardware that had no separate boolean type to spare. Java’s designers cut that inheritance from the first release: boolean got its own two values and a hard wall against the numbers. The wall is what turns a typo into a compile error instead of a silently wrong branch. When an exam asks "is 1 true in Java?", the answer is the wall: 1 is an int, true is a boolean, and neither converts to the other by any cast.',
  },
  {
    kind: 'para',
    text: 'Moving values between the primitive rooms is governed by one law: widening is free, narrowing must be demanded. Widening — a value moving into a wider room, as byte to short, short to int, int to long, or int to double — loses nothing, so the compiler inserts it silently: an int flows into a double variable without ceremony, and every int fits a double exactly. Narrowing may lose information, so Java insists you sign for it, in writing, with the target type in parentheses: the cast. And the cast never rounds: it truncates toward zero, discarding the fraction. The pinned witness is (int) 3.99 = 3 — not 4, never 4; rounding is a different operation entirely (Math.round would send 3.99 to 4). The cast is a permission slip with the risk printed on it: the programmer tells the compiler I know this may lose information; do it anyway.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the (byte) 200 wrap arithmetic',
    steps: [
      'Take the room first: a byte is 8 bits in two’s complement, so its values run −128 to 127 — and the candidate value, 200, does not fit.',
      'So, write 200 in binary: $200 = 128 + 64 + 8$, the pattern 1100 1000 — the literal 0b11001000, with a 1 sitting in the sign position.',
      'Now, narrowing to byte keeps the low eight bits of that pattern, and a leading 1 in two’s complement names the negative half of the room: the value read back is $200 - 256$.',
      'Check the arithmetic: $256 - 200 = 56$, so the stored value is $-56$ — and the pinned engine verdict agrees: (byte) 200 is −56.',
      'Hence the law, stated once for every width: the cast does not fail and does not warn — the byte’s odometer wrapped exactly as int’s maximum-plus-one wrapped to its minimum. Narrowing casts are the wrap made small enough to watch, which is why this walk is beloved by examiners.',
    ],
    answer: '(byte) 200 = −56 — 200 is the eight-bit pattern 1100 1000; the sign bit is set, the value read back is 200 − 256 = −56. The same odometer law as the int wrap, eight bits small.',
  },
  {
    kind: 'figure',
    caption: 'The wrap circle. Left: the 32-bit int odometer — counting up through 2,147,483,645 and 2,147,483,646 to the maximum 2,147,483,647, then one more step over the top lands at the minimum −2,147,483,648, and the count continues. Right: the same law at eight bits — 200 as the pattern 1100 1000, the sign bit set, the value read back as −56 because 200 sits past the room’s edge at 127.',
    svg: jav21WrapSvg(),
  },
  {
    kind: 'para',
    text: 'The full cast law in one paragraph, then the bench that proves it. Widening conversions are inserted by the compiler where needed, without loss. Narrowing conversions require the parenthesised type: (int) 3.99 is 3, (byte) 200 is −56, and every one truncates rather than rounds. char and int convert in both directions — (int) tier on the letter T yields 84, and (char) 84 yields T again — because a char is a code unit, a small whole number wearing a glyph. And boolean converts to nothing: no cast exists between boolean and any numeric type, which is the same seatbelt that rejected if (x = 0), worn on the other wrist.',
  },
  {
    kind: 'algorithm',
    title: 'The cast bench — narrowing demands the parenthesised type',
    lines: [
      { code: 'int km = 412;', note: 'fits — no cast needed' },
      { code: 'double wide = km;', note: 'widening: free, silent, nothing lost' },
      { code: 'int cut = (int) 3.99;', note: 'narrowing: explicit — cut is 3, the fraction discarded, never rounded' },
      { code: 'byte wrapped = (byte) 200;', note: 'the 8-bit wrap — wrapped is -56, from the pattern 1100 1000' },
      { code: "char tier = 'T';", note: 'one code unit, single quotes' },
      { code: 'int code = tier;', note: 'a char IS a number — code is 84, widening is free' },
      { code: "boolean isGuide = tier == 'G';", note: 'false — T is not G; no cast makes this numeric' },
    ],
    note: 'No line of this bench compiles with boolean in it: no cast exists between boolean and any numeric type — the wall again.',
  },
  {
    kind: 'para',
    text: 'One more piece of notation, and the primitive tour is complete. Since Java 10, a local variable whose type is obvious from its initializer may be declared with var instead of the type name — the compiler reads the initializer and writes the type in. The bench below pins the witness: the fee line there is exactly fifteen characters of source, and by the end of that line fee is an int. This is local type inference, and the crucial word is local: var works only for local variables with an initializer, never for fields, never for parameters, never without a right-hand side. And the type is still THERE — var is not dynamic typing. Once inferred, int is fee’s type forever; a later attempt to store "Pune" in it does not compile. The compiler merely relieves the writer of typing what it can already read.',
  },
  {
    kind: 'algorithm',
    title: 'var — the compiler still writes a type',
    lines: [
      { code: 'var fee = 2400;', note: 'the compiler infers int — the pin is 15 characters long' },
      { code: 'var km = 412;', note: 'int again — a whole-kilometre count' },
      { code: 'var trail = "Kalsubai";', note: 'String — a reference type, inferred from the literal' },
      { code: 'var mean = 1520.0 / 5;', note: 'double — 304.0, the honest km mean' },
    ],
    note: 'Static typing intact: each variable keeps its inferred type for life. var saves the writer’s fingers, never the program’s discipline.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'var is a filled-in blank, not a blank cheque',
    text: 'Read var as a signature the compiler completes from the initializer’s type: the blank is real, the completion is fixed. If the club writes a var declaration whose initializer is the whole-rupee literal 2400, the machine writes int; if the initializer is the quoted trail name, the machine writes String — and from that line onward the two variables behave exactly as if the club had written the types out. The rule of thumb in this book: use var when the right-hand side announces the type at a glance (a literal, a constructor), and write the type out when the reader would otherwise have to hunt for it. Java did not become dynamically typed; it became less repetitive.',
  },
  {
    kind: 'para',
    text: 'The primitive census now stands complete, with both hard edges walked honestly: eight types, fixed widths, exact whole-number arithmetic, and two traps set in plain sight — the silent wrap and the binary fraction. What none of the eight can hold is everything else the roster is made of. A trail name like Kalsubai is not a number; a member’s row is not a single value; a ledger of five members is a structure. These live as objects on the heap, and the variables that name them are of reference types — citizens of the second world. That world is next, and its law is already on the table: a reference variable holds the address of an object, and everything surprising about ==, aliasing and null follows from that one sentence.',
  },
]

// ---------------------------------------------------------------------------
// seat 21 part part-jav21-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE ROSTER AS TYPES: the 5-member table with each   */
/* column typed (String / int / String / char / int / int).            */
/* ------------------------------------------------------------------ */

function jav21RosterSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 336" role="img" aria-label="The roster as types. The five-member club table: columns Member, Age, Home city, Tier, Annual fee, km 2026, each column carrying its Java type on a band under the header — String, int, String, char, int, int. The rows read Asha 34 Pune G 2,400 412; Bala 28 Nashik T 1,800 265; Chetan 41 Pune M 2,000 388; Divya 25 Delhi T 1,800 154; Esha 31 Delhi G 2,400 301. Under the table: the four value columns age, tier, fee and km hold their values in the row itself; the two text columns member and city hold addresses naming String objects on the heap; and the means wait for the double world — 159.0 divided by 5 is 31.8 years, and 1,520.0 divided by 5 is 304.0 kilometres.">`)
  const cols = [
    { x: 90, w: 120, head: 'Member', type: 'String' },
    { x: 210, w: 70, head: 'Age', type: 'int' },
    { x: 280, w: 120, head: 'Home city', type: 'String' },
    { x: 400, w: 60, head: 'Tier', type: 'char' },
    { x: 460, w: 130, head: 'Annual fee', type: 'int' },
    { x: 590, w: 120, head: 'km 2026', type: 'int' },
  ]
  const rows = [
    ['Asha', '34', 'Pune', 'G', '2,400', '412'],
    ['Bala', '28', 'Nashik', 'T', '1,800', '265'],
    ['Chetan', '41', 'Pune', 'M', '2,000', '388'],
    ['Divya', '25', 'Delhi', 'T', '1,800', '154'],
    ['Esha', '31', 'Delhi', 'G', '2,400', '301'],
  ]
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the roster as types — every column priced</text>`)
  parts.push(`<rect x="90" y="48" width="620" height="188" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<rect x="90" y="48" width="620" height="30" fill="#1e293b"/>`)
  for (const c of cols) {
    parts.push(`<text x="${c.x + c.w / 2}" y="67" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${c.head}</text>`)
  }
  parts.push(`<rect x="90" y="78" width="620" height="28" fill="#059669" fill-opacity="0.12"/>`)
  for (const c of cols) {
    parts.push(`<text x="${c.x + c.w / 2}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">${c.type}</text>`)
  }
  for (let r = 0; r < rows.length; r++) {
    const y = 106 + r * 26
    for (let k = 0; k < cols.length; k++) {
      parts.push(`<text x="${cols[k].x + cols[k].w / 2}" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${rows[r][k]}</text>`)
    }
  }
  for (const c of cols) {
    parts.push(`<line x1="${c.x}" y1="48" x2="${c.x}" y2="236" stroke="#94a3b8" stroke-width="1"/>`)
  }
  parts.push(`<line x1="710" y1="48" x2="710" y2="236" stroke="#94a3b8" stroke-width="1"/>`)
  for (let r = 0; r <= rows.length; r++) {
    const y = 106 + r * 26
    parts.push(`<line x1="90" y1="${y}" x2="710" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`)
  }
  parts.push(`<text x="400" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the value columns — age, tier, fee, km — hold their values in the row itself</text>`)
  parts.push(`<text x="400" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">member and city hold addresses — each cell names a String object on the heap</text>`)
  parts.push(`<text x="400" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">and the means wait for double: 159.0 / 5 = 31.8 years · 1,520.0 / 5 = 304.0 km</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE BINARY LADDER: why 0.1 + 0.2 fails == 0.3.  */
/* ------------------------------------------------------------------ */

function jav21FloatSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 300" role="img" aria-label="The binary ladder, why 0.1 plus 0.2 fails the equality test. Left card, the decimal hope: 0.1 one-tenth, plus 0.2 two-tenths, should sum to 0.3 exactly — but one-tenth has no finite binary expansion, just as one-third has no finite decimal one. Right card, the binary honesty: the literal 0.1 is stored as the nearest double to one-tenth; the literal 0.2 as the nearest double to two-tenths; their honest sum is 0.30000000000000004. The bottom strip: the literal 0.3 is stored as the nearest double to three-tenths — a different bit pattern from the sum — so the test 0.1 plus 0.2 equals 0.3 compares two unequal doubles and answers false.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">why 0.1 + 0.2 fails the equality test — the binary ladder</text>`)
  parts.push(`<rect x="24" y="52" width="350" height="170" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="199" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE DECIMAL HOPE</text>`)
  parts.push(`<text x="199" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.1 — one tenth</text>`)
  parts.push(`<text x="199" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.2 — two tenths</text>`)
  parts.push(`<text x="199" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">sum: 0.3 exactly — or so the ledger hopes</text>`)
  parts.push(`<text x="199" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">but 1/10 in binary is infinite — as 1/3 is in decimal</text>`)
  parts.push(`<rect x="426" y="52" width="350" height="170" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="601" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">THE BINARY HONESTY</text>`)
  parts.push(`<text x="601" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.1 → the nearest double to one-tenth</text>`)
  parts.push(`<text x="601" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.2 → the nearest double to two-tenths</text>`)
  parts.push(`<text x="601" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">0.1 + 0.2 → 0.30000000000000004</text>`)
  parts.push(`<text x="601" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the machine adds the two approximations it actually stored</text>`)
  parts.push(`<rect x="24" y="244" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="269" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the literal 0.3 → the nearest double to three-tenths — a different bit pattern — so 0.1 + 0.2 == 0.3 is false</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE POOL PLATE: two literal variables naming    */
/* ONE interned object; new String pointing elsewhere; null pointing  */
/* nowhere.                                                            */
/* ------------------------------------------------------------------ */

function jav21PoolSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 332" role="img" aria-label="The string pool plate. Five reference variables in a row: a, b, c, d, e. The variables a, b and d point at one interned object, the pooled string Kalsubai, inside the interned pool box — two literals and one copied address, one object. The variable c, built with new String, points at a second object holding the same letters outside the pool, because new never interns. The variable e holds null and points nowhere. The verdict strip: a equals-equals b is true, one interned object; a equals-equals c is false, new built a second object; equals-equals compares addresses, and the letters belong to equals, the next lesson’s business.">`)
  parts.push(`<defs><marker id="jav21pBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav21pViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the string pool — two literals, one object; new makes another</text>`)
  parts.push(`<rect x="210" y="60" width="380" height="110" rx="10" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE INTERNED POOL</text>`)
  parts.push(`<rect x="330" y="94" width="140" height="52" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">"Kalsubai"</text>`)
  parts.push(`<text x="691" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">new — never interns</text>`)
  parts.push(`<rect x="616" y="94" width="150" height="52" rx="6" fill="#1e293b" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="691" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">"Kalsubai"</text>`)
  const vars = [
    { x: 40, name: 'String a', val: 'address', arrow: 'blue' },
    { x: 190, name: 'String b', val: 'address', arrow: 'blue' },
    { x: 340, name: 'String c', val: 'address', arrow: 'violet' },
    { x: 490, name: 'String d', val: 'address', arrow: 'blue' },
    { x: 640, name: 'String e', val: 'null', arrow: 'none' },
  ]
  for (const v of vars) {
    parts.push(`<rect x="${v.x}" y="210" width="120" height="50" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>`)
    parts.push(`<text x="${v.x + 60}" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${v.name}</text>`)
    const valFill = v.val === 'null' ? '#dc2626' : '#64748b'
    parts.push(`<text x="${v.x + 60}" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${valFill}">${v.val}</text>`)
  }
  parts.push(`<line x1="100" y1="208" x2="352" y2="148" stroke="#2563eb" stroke-width="2" marker-end="url(#jav21pBlue)"/>`)
  parts.push(`<line x1="250" y1="208" x2="382" y2="148" stroke="#2563eb" stroke-width="2" marker-end="url(#jav21pBlue)"/>`)
  parts.push(`<line x1="550" y1="208" x2="448" y2="148" stroke="#2563eb" stroke-width="2" marker-end="url(#jav21pBlue)"/>`)
  parts.push(`<line x1="440" y1="208" x2="664" y2="148" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav21pViolet)"/>`)
  parts.push(`<text x="700" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">points nowhere</text>`)
  parts.push(`<rect x="24" y="276" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a == b is true — one interned object · a == c is false — new built a second object</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== compares addresses — the letters belong to equals, lesson 2.3’s business</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks21c: Block[] = [
  {
    kind: 'heading',
    text: 'The reference world: addresses into the heap',
  },
  {
    kind: 'para',
    text: 'Everything in Java that is not one of the eight primitives is a reference type, and its variables obey the second world’s law: a reference variable holds the address of an object, and the object itself lives on the heap — ch. 1’s memory region, the garbage collector’s beat. A variable of type String does not hold the letters of a name; it holds the address of an object that holds the letters. The distinction sounds philosophical until the first time it decides a program’s behaviour, which in this chapter it does three times: in what == compares, in what assignment copies, and in what null means. Each of those is a different outfit on the same fact.',
  },
  {
    kind: 'para',
    text: 'Divya’s route book gives the club its metaphor. Each line in the book names a trailhead — Kalsubai via Bari, Rajgad from the Pabal side — but the line is not the mountain. Copying the line gives you a second name for the same peak, not a second peak. Two members may hold lines naming the same trailhead, and neither of them owns anything. Erase a line and no mountain disappears — but once the last line naming a peak is erased, the club has lost the peak, and the collector may reclaim it. So it is with references: assignment copies the line, never the mountain; two variables may name one object; and an object no reference names is garbage. This one metaphor prices all three surprises at once.',
  },
  {
    kind: 'para',
    text: 'The first reference type every Java program meets is String, because string literals are built into the language itself: the quoted text "Kalsubai" is a String object. And the moment literals exist, the language makes a cost-saving promise called the string pool: identical literals are interned — kept as one shared object — so two occurrences of "Kalsubai" in a program name ONE object, not two. The new operator, by contrast, is an explicit demand: new String("Kalsubai") builds a fresh object with the same letters, outside the pool, every time it runs. Three variables can therefore hold the letters of Kalsubai with only two objects in play — and which variable points where decides what == says.',
  },
  {
    kind: 'algorithm',
    title: 'The pool bench — one pooled object, one fresh one, one nowhere',
    lines: [
      { code: 'String a = "Kalsubai";', note: 'a literal — interned in the pool' },
      { code: 'String b = "Kalsubai";', note: 'the SAME pooled object — a == b is true' },
      { code: 'String c = new String("Kalsubai");', note: 'a distinct object — new never interns' },
      { code: 'String d = a;', note: 'assignment copies the ADDRESS — d names the pooled object' },
      { code: 'String e = null;', note: 'a reference that points nowhere' },
    ],
    note: 'Five declarations, two objects, and every == below is decided by which address each variable holds.',
  },
  {
    kind: 'para',
    text: 'What == really compares, then, depends entirely on the world its operands live in. On primitives, == compares values — 412 == 412 is true because both sides hold the same number, and there is nothing else to compare. On references, == compares addresses: a == b is true because both variables hold the address of the one pooled object, while a == c is false because new built a second object at a different address. Neither verdict is about the letters, and that is the point — == is honest address comparison, nothing more. When the club wants to ask do these two hold the same letters, it calls equals instead; that method, and the discipline of overriding it, is lesson 2.3’s opening business. The Object-Oriented Programming volume owns the concept; chapter 3 of this book builds it in Java.',
  },
  {
    kind: 'para',
    text: 'Every reference type also has one special value: null — a reference that points nowhere. Holding null is legal (assigning it, testing against it — e == null answers true); using it is not: calling a method on null fails at run time with NullPointerException, the error of asking a nameless trailhead for its trail. Java polices the road to null in two stages. A local variable must be initialized before it is read — the compiler enforces that, so an unattached local cannot sneak into a program; but a variable explicitly set to null, or a class field left unset (fields get defaults: zero for the numeric kinds, false for boolean, null for references — locals get nothing), can reach the failure at run time. The exception is honest: ch. 1 promised the JVM’s runtime diagnostics would name the trouble, and this one names the exact line.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Aliasing — assignment copies the address',
    text: 'Assign one reference variable to another — d receiving a — and no second string comes into existence: d receives a’s address, and two names now alias one object. Aliasing is harmless while objects cannot change under you — and String objects cannot, a property called immutability that lesson 2.3 walks in full. It is not harmless in general: an array of int holds values, but an array of String holds references (lesson 2.4’s census), and objects that change state — chapter 3’s business — show every change through every alias. When a program "mysteriously" changes a value it never touched, the two-worlds law is the first suspect: ask which world the variable lives in, and whether the address was copied.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Object',
        def: 'A bundle of state on the heap, created at run time. Strings, arrays and every instance of every class are objects; variables never hold objects, only addresses of them.',
      },
      {
        term: 'String pool',
        def: 'The JVM’s area of interned string literals: each distinct literal is kept as one shared object, so two occurrences of "Kalsubai" in a program name ONE object.',
      },
      {
        term: 'Interning',
        def: 'The act of putting a string into the pool so it is shared. Literals are interned automatically; the new operator never interns — new String("Kalsubai") always builds a fresh object.',
      },
      {
        term: 'Aliasing',
        def: 'Two or more variables holding the address of one object, so that each name "sees" the same state. Assignment between reference variables creates aliases; it never copies objects.',
      },
      {
        term: 'null',
        def: 'The one value a reference variable may hold that points to no object at all — legal to assign, legal to compare against, and a NullPointerException at the moment of dereference.',
      },
      {
        term: 'Dereference',
        def: 'To use a reference to reach its object — calling a method on it, reading a field through it. Dereferencing null is the run-time failure null exists to make visible.',
      },
      {
        term: 'Type inference',
        def: 'The compiler’s practice of deducing a local variable’s type from its initializer when var is written — static typing unchanged, the type merely written by the machine.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The roster priced as types',
  },
  {
    kind: 'para',
    text: 'Now the spine of the lesson: the whole roster, walked as arithmetic, every answer typed before it is computed. The ages are 34, 28, 41, 25, 31 — their sum is $34 + 28 + 41 + 25 + 31 = 159$, an int answer to an int question. But the mean divides, and the slash is world-bound: 159 / 5 in int truncates to 31, so the honest mean of 31.8 must be asked for in double, 159.0 / 5. The fees are 2,400, 1,800, 2,000, 1,800, 2,400 — sum $10{,}400$ rupees, int, exact, and even the mean 10,400 / 5 = 2,080 lands whole, so this column never meets the truncation. The kilometres are 412, 265, 388, 154, 301 — sum $1{,}520$, mean 304.0 in double, maximum 412 (Asha’s year), minimum 154 (Divya’s). One table now carries the whole discipline.',
  },
  {
    kind: 'figure',
    caption: 'The roster as types. Each column carries its Java type on the band under the header — int for the three count columns, String for the two text columns, char for the tier letters. The value columns hold their contents in the row itself; the two String columns hold addresses naming objects on the heap; and the mean questions wait for the double world.',
    svg: jav21RosterSvg(),
  },
  {
    kind: 'table',
    caption: 'The roster aggregates — every answer typed before it is computed, and the one truncation trap named.',
    head: ['Quantity', 'Computation', 'Type', 'Value'],
    rows: [
      ['ages sum', '34 + 28 + 41 + 25 + 31', 'int', '159'],
      ['ages mean, truncated', '159 / 5', 'int', '31 — the trap'],
      ['ages mean, honest', '159.0 / 5', 'double', '31.8'],
      ['fees sum', '2,400 + 1,800 + 2,000 + 1,800 + 2,400', 'int', '10,400'],
      ['fees mean', '10,400 / 5', 'int', '2,080 — lands whole'],
      ['km sum', '412 + 265 + 388 + 154 + 301', 'int', '1,520'],
      ['km mean', '1,520.0 / 5', 'double', '304.0'],
      ['km maximum', 'the largest of the five', 'int', '412 — Asha'],
      ['km minimum', 'the smallest of the five', 'int', '154 — Divya'],
    ],
  },
  {
    kind: 'para',
    text: 'What breaks if the fee ledger goes double? Whole rupees happen to sit exactly on the double number line — 2,400 and the 10,400 total are stored without error — so the club’s totals would still print, as 10,400.0. The break arrives with any fraction of a rupee. A levy of 0.1 plus a levy of 0.2 sums to 0.30000000000000004, which fails the test against the literal 0.3; a ledger that checks its own lines with == begins disagreeing with itself by a paisa’s shadow, one line at a time. This is why the 0.1 + 0.2 witness is priced on money: exact money belongs to int paisa or BigDecimal, never to == on doubles, and a fee ledger in double is a program that is wrong only occasionally — the worst kind of wrong.',
  },
  {
    kind: 'para',
    text: 'The tier column closes the spine with the char world’s quiet lesson. G is 71, M is 77, T is 84 — so if the club sorts tiers as chars, guide sorts before maintenance, which sorts before trekker, an ordering nobody chose and nobody can argue with, inherited straight from Unicode’s number line. The ordering is honest arithmetic — 71 comes before 77 before 84 — and that is precisely the caution: a char is a number you can see, so comparisons believe the number, not the meaning the club attached to the letter. And when the club wants the fifteenth character of "Harishchandragad", it is indexing code units — lesson 2.3 will have to say what that means for letters that need two of them.',
  },
  {
    kind: 'algorithm',
    title: 'The aggregates — three int sums, two double means',
    lines: [
      { code: 'int agesSum = 34 + 28 + 41 + 25 + 31;', note: '159 — int over int, exact' },
      { code: 'double agesMean = agesSum / 5.0;', note: '31.8 — the .0 asks for the double world' },
      { code: 'int feesSum = 2400 + 1800 + 2000 + 1800 + 2400;', note: '10400 — whole rupees, exact in int' },
      { code: 'int kmSum = 412 + 265 + 388 + 154 + 301;', note: '1520 — the year of walking' },
      { code: 'double kmMean = kmSum / 5.0;', note: '304.0 — printed with its .0, the double world’s honesty' },
      { code: 'var fee = 2400;', note: '15 characters — the compiler writes int' },
    ],
    note: 'Write agesSum / 5 without the .0 and the mean answers 31: the truncation is not an error, it is the slash keeping its side of the two-worlds law.',
  },
  {
    kind: 'heading',
    text: 'The two-worlds discipline',
  },
  {
    kind: 'para',
    text: 'Collect the lesson into one discipline, because the rest of the chapter stands on it. Eight primitive types hold values directly; every other type holds addresses naming objects on the heap. From that single sentence the surprises unfold in order: == on strings surprises because == on references compares addresses (2.3); the pool makes two literals one object, so a == b can be true while a == c is false (the exercises below); aliasing surprises because assignment copies the address, never the object (2.4’s arrays, chapter 3’s objects); null surprises because a reference may legally point nowhere, and the failure arrives only at the moment of use. Every one of these is the two-worlds law behaving exactly as advertised — the surprise is ours, not the language’s.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Predict-the-output craft: type first, value second',
    text: 'This chapter’s signature exam genre — AP CS A and the OCA/OCP registers both — is the predict-the-output question, and the two-worlds law is its method. When a question prints x / y, first ask the operands’ types: int over int truncates, one double widens. When it compares with ==, first ask which world: primitives compare values, references compare addresses. When it casts, first ask the direction: widening is free, narrowing truncates or wraps — (int) 3.99 is 3, (byte) 200 is −56. When it prints a char, remember you are looking at a code unit: G is 71. The value is the last thing you compute, not the first; the type decides the arithmetic before any number moves.',
  },
  {
    kind: 'para',
    text: 'Forward, then. The club’s data now has a place to live — ages in int, tiers in char, names in String references — and living data is only useful if the program can act on it. Lesson 2.2 gives the club its decisions: if, else, switch, the ternary, and the four loop forms that walk the roster member by member. From there the chapter map runs as the AP census lists it — types, control flow, strings, arrays, then the searching, sorting and recursion seats, where the Algorithms shelf owns the theory and this book owns the Java. The two worlds travel with every step, so fix them now: the value world holds its numbers in place; the reference world holds lines that name mountains. Everything else this chapter says is commentary on those two sentences.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'According to the two-worlds law, what does a variable of reference type actually hold?',
        options: [
          'The address of an object on the heap — the object itself lives elsewhere, and the variable names it.',
          'The object itself, copied whole into the variable’s slot.',
          'The value of the object’s first field, with the remaining fields stored nearby.',
          'A small whole number — so references are really primitives wearing another name.',
          'It depends on the object’s size: small objects live inside the variable, large ones on the heap.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned law: a primitive variable holds its value; a reference variable holds the address of an object, and the object lives on the heap — assignment, == and null all follow from that. Option 1 describes the value world and would make aliasing impossible; objects are never copied into variables. Option 2 invents a field-splitting scheme no Java implementation offers. Option 3 confuses an implementation detail with the language’s law — the language says address, and no cast converts a reference to a number for you. Option 4 invents a size rule — the one you must refuse — no object, however small, ever lives inside a variable.',
      },
      {
        q: 'The club sums the five ages — 34, 28, 41, 25, 31 — into an int variable, then divides by the int member count 5. What is that division’s value, and why?',
        options: [
          '31.8, because division always widens to double when the result is not whole.',
          '32, because int division rounds 31.8 to the nearest integer.',
          '31.0 — the same truncated answer, but the compiler types it double.',
          '31, because both operands are int, and int division truncates toward zero, discarding the .8.',
          'The program does not compile, because 159 is not evenly divisible by 5.',
        ],
        answer: 3,
        explain: 'Option 3 is the law: int over int truncates toward zero, so 159 / 5 is 31, with the honest mean 31.8 discarded — the .8 must be asked for by name, as 159.0 / 5. Option 0 fails because widening needs a double operand: 7.0 / 2 is 3.5 only because the left side is double; both-int operands keep the arithmetic whole. Option 1 fails because int division never rounds — 7 / 2 is 3, not 4, and 7 % 2 is 1, the discarded part made visible. Option 2 fails because an int/int expression is an int — no silent double typing appears after truncation. Option 4 fails because divisibility is not a requirement: 159 % 5 is 4, the remainder the division lawfully discards.',
      },
      {
        q: 'What does the expression 0.1 + 0.2 == 0.3 evaluate to, and why?',
        options: [
          'false — 0.1 and 0.2 are stored as their nearest doubles, their honest sum is 0.30000000000000004, and that is a different bit pattern from the literal 0.3, so the comparison fails.',
          'true — Java rounds the sum to one decimal digit before comparing.',
          'true, because both sides are decimal literals and the compiler compares their written forms.',
          'The expression does not compile: == is not defined for double values.',
          'It depends on the machine — true on some processors, false on others.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned trap in its full form: one-tenth has no finite binary expansion, so 0.1 + 0.2 lands on 0.30000000000000004, a bit pattern different from the nearest double to the literal 0.3, and the test answers false — the standing witness behind the rule never to test doubles with ==. Option 1 fails because no silent rounding exists anywhere in this family — the cast law’s sibling (int) 3.99 = 3 shows truncation, never rounding. Option 2 fails because the compiler compares stored doubles, not written decimals — the writing is gone by run time. Option 3 fails because == on doubles is defined and perfectly legal; it simply answers false. Option 4 fails because Java’s floating-point follows IEEE 754 with fixed widths, so the answer is the same on every machine.',
      },
      {
        q: 'The tier column stores char values. What is (int) tier for Chetan, whose tier letter is M?',
        options: [
          'The string "M" — casting a char to int produces a one-character string.',
          '76 — M sits just below its true code unit.',
          '78 — M sits just above its true code unit.',
          'It does not compile: a char cannot be converted to int without an explicit cast.',
          '77 — a char is a UTF-16 code unit, and M is code unit 77.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census: G is 71, T is 84, M is 77 — a char is a code unit, a small whole number wearing a glyph, and the widening char to int is free, silent and exact. Option 0 fails because a cast to int never produces text; strings are the other world, made with double quotes. Options 1 and 2 are the off-by-one traps the exam plants: 76 is L’s code unit and 78 is N’s, one step on either side of M’s 77. Option 3 inverts the law — narrowing needs the parenthesised type, but widening from char to int is inserted by the compiler, as the cast bench showed with tier reading 84 for T.',
      },
      {
        q: 'The club declares a and b with the literal "Kalsubai", and declares c with new String("Kalsubai"). Which statement is true?',
        options: [
          'a == b is false, because == never compares two references at all.',
          'a == c is true, because both objects spell the same letters.',
          'a == b is true and a == c is true — all three variables name one object.',
          'The program does not compile: two variables may not be assigned equal literals.',
          'a == b is true — the two literals are one interned object — while a == c is false, because new built a distinct object.',
        ],
        answer: 4,
        explain: 'Option 4 is the pool law: literals are interned, so two occurrences of "Kalsubai" name ONE pooled object (a == b is true), while new never interns — new String built a second object at a different address, so a == c is false. Option 0 fails because == does compare references — that is the only thing it does compare on the reference side. Option 1 fails because == on references ignores the letters entirely: same spelling at two addresses is still two addresses, and asking about the letters is equals’ business, lesson 2.3’s first move. Option 2 fails by half: the first clause is right and the second ignores what new means — a fresh object, every time. Option 3 fails because assigning equal literals to two variables is ordinary, legal, everyday Java.',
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
            q: 'Price each column of the 2026 roster with its Java type — member, age, city, tier, fee, km — then compute the fee total and the ages total by hand. Which columns live in the value world, and which in the reference world?',
            solution: [
              'Take the six columns in order and ask of each what kind of value it holds: names are text, ages and fees and kilometres are whole counts, a tier is one letter.',
              'So, the text columns price as String — member and city hold sequences of characters — while the count columns price as int and the single-letter column prices as char.',
              'Now, the fee total by hand: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — an int answer, exact.',
              'Check the ages the same way: 34 + 28 + 41 + 25 + 31 = 159 years — int again, and every total stayed whole, so int truncated nothing.',
              'Hence four columns live in the value world — age, tier, fee, km, holding their values directly — and two in the reference world — member and city, each cell holding an address that names a String object on the heap.',
            ],
            answer: 'member and city are String (references); age, fee, km are int; tier is char. Fee total 10,400 rupees; ages total 159; four value columns, two reference columns.',
          },
          {
            q: 'Predict each expression and name the law behind it: 159 / 5, 159 % 5, 159.0 / 5, and the trio 7 / 2, 7 % 2, 7.0 / 2. Why does the roster program print 31 for the mean age unless it asks for the double world?',
            solution: [
              'Take the operands’ types first — the two-worlds discipline: every slash below sees two int operands unless a .0 appears on one side.',
              'So, 159 / 5 is int division truncating toward zero: 31, with the honest mean’s .8 discarded — never rounded.',
              'Now, the discarded part is exactly what % reports: 159 % 5 is 4, because 159 = 31 × 5 + 4.',
              'Check the double world and the pinned trio: 159.0 / 5 is 31.8, just as 7 / 2 is 3 while 7.0 / 2 is 3.5, with 7 % 2 = 1 showing what the first slash threw away.',
              'Hence the program prints 31 because sum / n is int over int; the honest mean must be asked for by name — sum / 5.0, or a cast — and the .0 is the asking.',
            ],
            answer: '159 / 5 = 31, 159 % 5 = 4, 159.0 / 5 = 31.8; 7 / 2 = 3, 7 % 2 = 1, 7.0 / 2 = 3.5. Int over int truncates toward zero; the double world must be asked for by name.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club experiments with a double fee ledger. (a) Show why 0.1 + 0.2 fails the test == 0.3, and state what the sum actually is. (b) Why do the whole-rupee totals stay exact anyway? (c) What is the counsel for money that must be exact?',
            solution: [
              'Take the two worlds’ honesty first: a double stores a binary fraction, and one-tenth has no finite binary expansion — exactly as one-third has no finite decimal one.',
              'So, the literal 0.1 becomes the nearest double to one-tenth, and 0.2 the nearest double to two-tenths; the machine adds those two approximations and gets 0.30000000000000004 — the pinned engine verdict.',
              'Now, compare: the literal 0.3 is itself the nearest double to three-tenths — a different bit pattern from the sum — so 0.1 + 0.2 == 0.3 compares two unequal doubles and answers false.',
              'Check the whole-rupee side: 2,400 is an integer, and integers well inside double’s whole-number room are stored exactly, so 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 is still exact — the ledger only drifts when fractions of a rupee appear.',
              'Hence the counsel: never test doubles with ==; money that must be exact lives in int paisa (240,000 for a 2,400-rupee fee) or in BigDecimal — and 0.1 + 0.2 stands as the standing warning, never as a ledger line.',
            ],
            answer: '(a) The sum is 0.30000000000000004, one bit pattern away from the literal 0.3 — the test is false. (b) Whole rupees are exactly representable in double, so the totals stay exact. (c) Keep int paisa or BigDecimal, and compare with a tolerance in words, never ==.',
            figures: [
              {
                caption: 'The binary ladder: the decimal one-tenth and two-tenths are stored as the nearest doubles; their honest sum is 0.30000000000000004 — a different bit pattern from the nearest double to the literal 0.3, so the equality test answers false.',
                svg: jav21FloatSvg(),
              },
            ],
          },
          {
            q: 'A program declares five String variables: a and b are each assigned the literal "Kalsubai"; c is assigned new String("Kalsubai"); d is assigned a; e is assigned null. (a) How many String objects exist? (b) What do a == b, a == c and a == d evaluate to, and why? (c) What happens if the program calls e.length()?',
            solution: [
              'Take the creation events one by one: the literal "Kalsubai" is interned — one object in the pool — whether it is written twice or twenty times.',
              'So, a and b both name that single pooled object; new String("Kalsubai") demands a fresh object outside the pool — the second object; d = a copies an address and creates nothing; e = null creates nothing either.',
              'Now, count: two String objects exist, named by four references — a, b and d on the pooled one, c on the new one — while e names none.',
              'Check the comparisons: a == b is true (one pooled address); a == c is false (new never interns — two addresses); a == d is true (assignment copied the address, so both name the pooled object).',
              'Hence e.length() is the one failure: e points nowhere, and asking a nowhere for its length fails at run time with NullPointerException — while the question do a and c spell the same letters belongs to equals, lesson 2.3’s first order of business.',
            ],
            answer: '(a) 2 objects — the pooled literal and the new one. (b) a == b is true, a == c is false, a == d is true — == compares addresses. (c) NullPointerException at run time: null dereferenced.',
            figures: [
              {
                caption: 'The pool plate: the literal variables a and b — and d, which copied a’s address — point at ONE interned object; c, built with new, points at a second object with the same letters; e holds null and points nowhere.',
                svg: jav21PoolSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the wrap arithmetic completely, both widths. (a) Start from the int maximum 2,147,483,647 and show what +1 produces and why. (b) Then narrow the same law to eight bits: what is (byte) 200, worked from first principles? (c) Why does neither wrap raise an exception?',
            solution: [
              'Take the room first: int is 32 bits in two’s complement, so the values run from −2,147,483,648 to 2,147,483,647 — half the room negative, half minus one positive, the sign in the top bit.',
              'So, the maximum is $2^{31} - 1$: in binary, 31 ones. Adding one carries a 1 through all of them into the sign position, producing the minimum’s pattern, $-2^{31}$ — which reads −2,147,483,648, the odometer over the top.',
              'Now, the byte: its room is −128 to 127, and 200 = 128 + 64 + 8, the pattern 1100 1000 — a 1 in the sign position.',
              'Check the read-back: a leading 1 in two’s complement names the negative half, so the stored value is 200 − 256 = −56 — the pinned verdict, the same law eight bits smaller.',
              'Hence neither wrap raises anything because both are defined behaviour, not errors: the language fixed the widths and fixed the wrap, the bits stay honest and only the meaning is lost — silently, which is why examiners love the walk and why Math.addExact exists for ledgers that would rather fail loudly.',
            ],
            answer: '(a) 2,147,483,647 + 1 = −2,147,483,648 — the carry lands in the sign bit. (b) (byte) 200 = −56, since 200 is 1100 1000 in eight bits and 200 − 256 = −56. (c) The wrap is defined behaviour: exact bits, silent meaning.',
          },
          {
            q: 'The 2026 season ledger wants one line per aggregate: ages sum and mean, fees sum and mean, km sum, mean, maximum and minimum. Give each answer its type before its value, and say where each truncation would hide. (Roster: ages 34, 28, 41, 25, 31; fees 2,400, 1,800, 2,000, 1,800, 2,400; km 412, 265, 388, 154, 301.)',
            solution: [
              'Take the columns one at a time and price each answer’s type before computing anything — the discipline that says the type decides the arithmetic.',
              'So, the ages: 34 + 28 + 41 + 25 + 31 = 159, an int sum; the int mean 159 / 5 truncates to 31, so the honest mean is the double 159.0 / 5 = 31.8.',
              'Now, the fees: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, an int sum, and the mean 10,400 / 5 = 2,080 lands whole — the one column where the truncation trap is empty.',
              'Check the km: 412 + 265 + 388 + 154 + 301 = 1,520, an int sum; the int mean would be exactly 304, but the honest ledger asks for double and prints 1,520.0 / 5 = 304.0 — means belong to the double world even when they land whole; the maximum 412 is Asha’s year and the minimum 154 is Divya’s, both int picks.',
              'Hence the ledger reads: ages 159 and 31.8; fees 10,400 and 2,080; km 1,520, 304.0, max 412, min 154 — with exactly one live truncation trap (the ages mean) and one mean that lands whole by luck (the fees), which is precisely why the .0 habit is worth keeping.',
            ],
            answer: 'ages: int 159, double 31.8 (the int mean would truncate to 31 — the trap); fees: int 10,400, int 2,080 exact; km: int 1,520, double 304.0, int max 412 (Asha), int min 154 (Divya).',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-jav22-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE DECISION TREE: the roster walking the          */
/* age >= 30 branch, both outcomes populated with names.              */
/* ------------------------------------------------------------------ */

function jav22TreeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 448" role="img" aria-label="The decision tree of the threshold walk. A roster plate carries the five members with their ages: Asha 34, Bala 28, Chetan 41, Divya 25, Esha 31. One arrow leads down to a single diamond that asks the boolean question age >= 30. The true arm leads right to the senior cohort box holding Asha 34, Chetan 41 and Esha 31 — 3 of 5. The false arm leads left to the under-30 box holding Bala 28 and Divya 25 — 2 of 5. Every member lands in exactly one arm.">`)
  parts.push(`<defs><marker id="jav22trGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22trGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the decision tree — the roster walks one branch, and both arms come back populated</text>`)
  parts.push(`<rect x="155" y="44" width="550" height="110" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="430" y="66" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the roster — 5 members, the age column</text>`)
  const chips: { x: number; label: string }[] = [
    { x: 170, label: 'Asha · 34' },
    { x: 274, label: 'Bala · 28' },
    { x: 378, label: 'Chetan · 41' },
    { x: 482, label: 'Divya · 25' },
    { x: 586, label: 'Esha · 31' },
  ]
  for (const c of chips) {
    parts.push(`<rect x="${c.x}" y="78" width="98" height="34" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="${c.x + 49}" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.label}</text>`)
  }
  parts.push(`<line x1="430" y1="154" x2="430" y2="198" stroke="#64748b" stroke-width="2" marker-end="url(#jav22trGrey)"/>`)
  parts.push(`<polygon points="430,204 558,242 430,280 302,242" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="430" y="247" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">age >= 30 ?</text>`)
  parts.push(`<text x="430" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one boolean question — exactly two honest answers, never 1 or 0</text>`)
  parts.push(`<line x1="558" y1="242" x2="650" y2="322" stroke="#059669" stroke-width="2" marker-end="url(#jav22trGreen)"/>`)
  parts.push(`<text x="616" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">true</text>`)
  parts.push(`<line x1="302" y1="242" x2="210" y2="322" stroke="#64748b" stroke-width="2" marker-end="url(#jav22trGrey)"/>`)
  parts.push(`<text x="248" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">false</text>`)
  parts.push(`<rect x="510" y="326" width="320" height="84" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="670" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the senior cohort — 3 of 5</text>`)
  parts.push(`<text x="670" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Asha 34 · Chetan 41 · Esha 31</text>`)
  parts.push(`<text x="670" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">count: 3 — the if arm</text>`)
  parts.push(`<rect x="30" y="326" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="190" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the under-30 group — 2 of 5</text>`)
  parts.push(`<text x="190" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Bala 28 · Divya 25</text>`)
  parts.push(`<text x="190" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">count: 2 — the else arm</text>`)
  parts.push(`<text x="430" y="436" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the census: 3 + 2 = 5 — every member lands in exactly one arm, nobody twice, nobody nowhere</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22a: Block[] = [
  {
    kind: 'heading',
    text: 'The ledger asks new questions',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club closed its 2026 books with the data in place, and lesson 2.1 turned that data into Java: five members, each carried by an int age, a String home city, a char tier — G for guide, M for maintenance, T for trekker — an int annual fee, and an int of kilometres walked in the season. The roster is honest, but as a set of nouns it is also passive: it stores, and it does not decide. The new season asks exactly the questions storage cannot answer. Who is senior enough to lead a walk? Who needs a training winter? What does the fee column sum to when the treasurer files the season report? None of these is a declaration; each is a verb, and the verbs of a program are decisions and repetitions.',
  },
  {
    kind: 'para',
    text: 'Control flow is the answer to both verbs, and it deserves a definition at first use. Control flow is the order in which a program’s statements execute. Left alone, Java runs a method top to bottom, one statement at a time — that is the default flow, the straight line. Control statements bend the line: a selection statement chooses between paths, skipping some statements entirely; an iteration statement — a loop — walks a path again and again while a condition holds. This lesson is the control-flow census of the club: five selection forms and four loop forms, each walked on the five-member roster, and every count pinned before it was printed.',
  },
  {
    kind: 'para',
    text: 'The census sits exactly between two neighbours. Behind us, lesson 2.1 built the nouns — the eight primitive types, the two worlds of values and references, the operators that compare them. Ahead, lesson 2.3 makes strings the material the machine moves, and lesson 2.4 hands the loops a whole array to walk, two dimensions included. The control-flow census is also the examination spine of the book: the AP Computer Science A course numbers this ground as Unit 3 — Boolean expressions and if statements — and Unit 4 — iteration; the OCA register’s predict-the-output questions live almost entirely on these constructs. Learn to walk a loop on paper, one variable at a time, and you can walk any question an exam sets about one.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a census, and not a tour',
    text: 'A tour shows you constructs; a census counts them and visits every one. The point of counting is honesty about coverage: five selection forms — if, if/else, the else-if chain, the switch, and the ternary — and four loop forms — while, do-while, the classic for, and the for-each. When this census ends, nothing in the language’s control flow has been left unvisited, and each of the nine forms has been run on the club’s own roster with its output counted. That is what a census promises: complete, counted, witnessed.',
  },
  {
    kind: 'table',
    caption: 'the standing roster — the trek club’s 2026 census, every example of this lesson walked on these five rows',
    head: ['Member', 'Age', 'City', 'Tier', 'Annual fee', 'km walked'],
    rows: [
      ['Asha', '34', 'Pune', 'G', '2,400', '412'],
      ['Bala', '28', 'Nashik', 'T', '1,800', '265'],
      ['Chetan', '41', 'Pune', 'M', '2,000', '388'],
      ['Divya', '25', 'Delhi', 'T', '1,800', '154'],
      ['Esha', '31', 'Delhi', 'G', '2,400', '301'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Control flow',
        def: 'The order in which a program’s statements execute. The default flow is the straight line — top to bottom, one statement at a time; control statements bend it by selecting and by repeating.',
      },
      {
        term: 'Selection statement',
        def: 'A control statement that chooses between paths. Java’s census: if, if/else, the else-if chain, the switch, and the ternary operator — five forms.',
      },
      {
        term: 'Iteration statement (loop)',
        def: 'A control statement that repeats a body while a condition governs it. Java’s census: while, do-while, the classic for, and the for-each — four forms.',
      },
      {
        term: 'Condition',
        def: 'A boolean expression — an expression whose type is boolean, exactly true or false — placed in parentheses where a decision is made. Numbers never stand in as conditions in Java.',
      },
      {
        term: 'Block (compound statement)',
        def: 'A group of statements between braces, treated as one statement by any control form. A block also defines scope: a variable declared inside it lives only to its closing brace.',
      },
      {
        term: 'Accumulator',
        def: 'A variable that starts at zero (or empty) and grows by absorbing one value per pass of a loop, so that after the last pass it holds the aggregate of everything walked.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Start with the question that ends the season: what does the fee column sum to? The treasurer’s five fees are pinned in roster order — Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400 — and the sum can be written out by hand, one line per member. That program is correct, and it is already wrong in shape: it states the same pattern five times, and it grows one line for every new member the club admits. The fix is repetition stated once — a loop — and here is the whole idea in one trace before the census explains any part of it.',
  },
  {
    kind: 'algorithm',
    title: 'the fee ledger summed by hand — correct, and already the wrong shape',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator — a variable that grows by absorbing one fee per line' },
      { code: 'total = total + 2400;   // Asha', note: 'after the line, total holds the first fee: 2,400' },
      { code: 'total = total + 1800;   // Bala', note: '2,400 + 1,800 = 4,200' },
      { code: 'total = total + 2000;   // Chetan', note: '4,200 + 2,000 = 6,200' },
      { code: 'total = total + 1800;   // Divya', note: '6,200 + 1,800 = 8,000' },
      { code: 'total = total + 2400;   // Esha', note: '8,000 + 2,400 = 10,400 — the season total' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the honest number, no decoration' },
    ],
    note: 'five additions written out by hand: the pattern is stated five times, once per member — correct, and already too long',
  },
  {
    kind: 'algorithm',
    title: 'the same sum stated once — the loop (the destination preview of section 4)',
    lines: [
      { code: 'int[] fees = {2400, 1800, 2000, 1800, 2400};', note: 'the fee column as one array — the array itself is lesson 2.4’s census, borrowed here because the ledger is a list of five' },
      { code: 'int total = 0;', note: 'the accumulator starts at zero, before any member is visited' },
      { code: 'for (int fee : fees) {', note: 'for each fee in the fee ledger — the for-each shape, censused properly in section 4' },
      { code: '    total = total + fee;', note: 'the body: the ONE statement of the pattern, stated once' },
      { code: '}', note: 'the loop closes; control continues past it' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the same total, from five lines of pattern collapsed to one' },
    ],
    note: 'the loop states the pattern once and lets the machine do the repeating — at 5 members or 500, this program is the same six lines',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the fee-sum loop, variable by variable',
    steps: [
      'Take the ledger’s fee column in roster order — 2,400 · 1,800 · 2,000 · 1,800 · 2,400 — and the accumulator total, which is 0 before any member is visited. Each pass of the loop reads exactly one fee and adds it; nothing else happens anywhere in the program.',
      'So, pass 1 reads Asha’s 2,400: total becomes $0 + 2{,}400 = 2{,}400$. After one pass, total holds the first fee — the smallest possible honest summary of what has been walked so far.',
      'Now, pass 2 reads Bala’s 1,800: total becomes $2{,}400 + 1{,}800 = 4{,}200$. Pass 3 reads Chetan’s 2,000: $4{,}200 + 2{,}000 = 6{,}200$. Pass 4 reads Divya’s 1,800: $6{,}200 + 1{,}800 = 8{,}000$.',
      'Check pass 5, the last: it reads Esha’s 2,400, and total becomes $8{,}000 + 2{,}400 = 10{,}400$. The ledger is now exhausted, the loop’s condition finds no sixth member, and the loop leaves.',
      'Hence the printed line is 10,400 — and the invariant held at every boundary: after pass k, total carried exactly the sum of the first k fees. That invariant, stated once, is worth more than any list of intermediate numbers.',
    ],
    answer: 'The loop prints 10,400 — five passes, five additions, one accumulator, and the invariant held at every pass boundary.',
  },
  {
    kind: 'table',
    caption: 'the loop table — the fee-sum trace, one row per pass (the table the treasurer files)',
    head: ['Pass', 'Member read', 'Fee added', 'total before', 'total after'],
    rows: [
      ['start', '—', '—', '—', '0'],
      ['1', 'Asha', '2,400', '0', '2,400'],
      ['2', 'Bala', '1,800', '2,400', '4,200'],
      ['3', 'Chetan', '2,000', '4,200', '6,200'],
      ['4', 'Divya', '1,800', '6,200', '8,000'],
      ['5', 'Esha', '2,400', '8,000', '10,400'],
    ],
  },
  {
    kind: 'para',
    text: 'Hold the two programs side by side and the lesson’s economy is already visible. The by-hand version repeats its pattern once per member, so its length is the roster’s length. The loop version states the pattern once and hands the repetition to the machine; whether the club admits five members or five hundred, the loop body stays one line. Nothing about the arithmetic changed — the trace reaches the same 10,400 through the same five additions — only the shape of the stating changed. That trade, pattern stated once and repeated by machine, is the entire subject of the loop census later in this lesson.',
  },
  {
    kind: 'para',
    text: 'The fee question needed repetition. The season’s other questions need decisions, and decisions are where the census begins, because every loop above already hid one decision inside itself — the loop’s own condition. Before any of that, though, the club must be able to ask a single question and branch on the answer: who leads, who trains, who is senior. That is the selection census, and it has five forms.',
  },
  {
    kind: 'heading',
    text: 'The selection census: five ways to choose',
  },
  {
    kind: 'para',
    text: 'The smallest selection form is the if statement: the keyword if, a condition in parentheses, and a statement — usually a block — that runs only when the condition is true. The condition must be a boolean expression: an expression whose type is boolean, exactly true or false. This is a Java honesty that programmers arriving from C must relearn, and lesson 2.1 pinned it: the boolean world admits no 1/0 aliases. Writing if (age) does not compile, because age is an int and if demands a boolean; the honest form asks the question out loud — if (age >= 30) — and it is the comparison operator >= that produces the boolean the if needs.',
  },
  {
    kind: 'para',
    text: 'Walk the threshold test age >= 30 down the roster and count. Asha is 34, so 34 >= 30 is true — the if arm runs for her. Bala is 28, so the test is false — the arm is skipped. Chetan is 41 — true. Divya is 25 — false. Esha is 31 — true, because >= includes the boundary. The census of the walk: three members pass, two do not, and the count is 3 of 5. In code the same walk uses a counting accumulator — the fee trace’s idea, counting ones instead of adding fees — and it is worth noticing that a loop has already crept in to carry the walk. Selection and iteration are rarely apart for long.',
  },
  {
    kind: 'algorithm',
    title: 'the threshold walk — if (age >= 30) over the roster',
    lines: [
      { code: 'int seniors = 0;', note: 'a counting accumulator — the fee trace’s idea, counting 1s instead of adding fees' },
      { code: 'int[] age = {34, 28, 41, 25, 31};', note: 'the age column of the roster, walked in roster order' },
      { code: 'for (int a : age) {', note: 'each member’s age arrives as a, one per pass — the array is 2.4’s ground, previewed' },
      { code: '    if (a >= 30) {', note: 'the condition in parentheses, boolean, comparing two ints' },
      { code: '        seniors = seniors + 1;', note: 'runs for 34, 41 and 31 — never for 28 or 25' },
      { code: '    }', note: 'the if arm closes' },
      { code: '}', note: 'the loop closes — seniors is 3' },
    ],
    note: 'the threshold census: 3 of 5 pass — the branch census’s pinned walk',
  },
  {
    kind: 'figure',
    caption: 'The decision tree of the threshold walk. The roster plate carries all five members with their ages; a single diamond asks one boolean question — age >= 30 — and the two labelled arrows are its only answers. The true arm collects the senior cohort (Asha 34, Chetan 41, Esha 31 — 3 of 5); the false arm collects the rest (Bala 28, Divya 25 — 2 of 5). Every member lands in exactly one arm.',
    svg: jav22TreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the tree once more as a rule about counting. One boolean question splits any roster into exactly two groups whose sizes must sum to the roster — here 3 and 2 summing to 5 — because every member answers the question and nobody answers it twice. That is why a census of a branch is checkable: count both arms, add, and demand the roster’s size. The two-worlds honesty of lesson 2.1 rides along: the ages are ints in the value world, compared by value, so the tree sorts on data, never on addresses.',
  },
  {
    kind: 'para',
    text: 'The if alone can only include or skip. When the club needs the other outcome written down — a label for those who fail as well as those who pass — the if/else form gives the second arm a home: if (condition) block else block, and exactly one of the two arms runs, never both and never neither. The club’s fitness line is the standing example: a member is fit for a lead walk when the season’s km column reads 300 or more. Walk it down the roster: Asha’s 412 passes, Bala’s 265 fails, Chetan’s 388 passes, Divya’s 154 fails, Esha’s 301 passes — three fit, two in training.',
  },
  {
    kind: 'algorithm',
    title: 'the fitness test — the two-arm form, if/else',
    lines: [
      { code: 'if (km >= 300) {', note: 'the gate: 300 km is the club’s fitness line for a lead walk' },
      { code: '    status = "fit";', note: 'the then arm — Asha (412), Chetan (388), Esha (301)' },
      { code: '} else {', note: 'the other arm — reached only when the condition is false' },
      { code: '    status = "training";', note: 'Bala (265) and Divya (154) land here' },
      { code: '}', note: 'exactly one arm ran — never both, never neither' },
    ],
    note: 'the two-arm census: 3 fit, 2 training — the ternary later in this section collapses this exact shape into an expression',
  },
  {
    kind: 'para',
    text: 'When a decision has more than two outcomes, chain if/else into the else-if form: a ladder of conditions read top to bottom, where the first true test claims the member and the rest of the ladder is never consulted. The club’s training groups are the standing example: age 40 and over joins the veteran group, 30 to 39 the core group, and everyone else the newcomer group. Walk it: Chetan’s 41 passes the first test — 1 veteran; Asha’s 34 and Esha’s 31 fail the first, pass the second — 2 core; Bala’s 28 and Divya’s 25 fall to the else — 2 newcomers. One plus two plus two is five: the ladder claims every member exactly once, which is the checkable law of the chain.',
  },
  {
    kind: 'algorithm',
    title: 'the training-group ladder — the else-if chain',
    lines: [
      { code: 'if (age >= 40) {', note: 'the first test — only Chetan (41) can pass it' },
      { code: '    group = "veteran";', note: 'Chetan alone — 1 of 5' },
      { code: '} else if (age >= 30) {', note: 'reached only when the first test already failed — Asha (34), Esha (31)' },
      { code: '    group = "core";', note: 'Asha and Esha — 2 of 5' },
      { code: '} else {', note: 'the honest remainder — nobody over 29 is left unclaimed' },
      { code: '    group = "newcomer";', note: 'Bala (28) and Divya (25) — 2 of 5' },
      { code: '}', note: 'the chain ends: 1 + 2 + 2 = 5' },
    ],
    note: 'the chain reads top-down and stops at the first true test — flip the first two tests and Chetan lands in core, because 41 >= 30 never bothers to ask about 40',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The else belongs to the nearest if — brace everything',
    text: 'A chain that mixes braced and unbraced arms invites the dangling-else trap: an else always groups with the closest if above it, not with the one your indentation suggests. The old exam line — if (a) if (b) x = 1; else x = 2; — puts the else with the inner if, no matter how the line is spaced. The cure is the block discipline this chapter uses everywhere: give every arm braces, even one-line arms, so the grouping is visible in the text and not merely legal in the grammar. Braces cost two lines and buy back the entire class of misreading.',
  },
  {
    kind: 'para',
    text: 'When many outcomes hang on one expression, the switch form reads better than any ladder. The club’s tier field is the standing case: one char, three values in use, and a duty for each. A switch takes the expression in parentheses — switch (tier) — and offers case labels for the values it knows: case ’G’ for the guides, case ’M’ for maintenance, case ’T’ for the trekkers, and a default for everything else — the honest else, present even when the roster promises it will never be needed, because rosters change. Since Java 14 the arrow form is the preferred dress: each arm writes case label -> statement, no break needed, no fall-through possible, one arm runs and the switch ends.',
  },
  {
    kind: 'algorithm',
    title: 'the duty roster — the switch in its arrow form',
    lines: [
      { code: `switch (tier) {`, note: 'one expression — the char tier — tested against many constant labels' },
      { code: `    case 'G' -> duty = "guide duty";`, note: 'Asha and Esha — the guides census, 2 of 5' },
      { code: `    case 'M' -> duty = "maintenance";`, note: 'Chetan — 1 of 5' },
      { code: `    case 'T' -> duty = "trekker";`, note: 'Bala and Divya — 2 of 5' },
      { code: `    default -> duty = "unassigned";`, note: 'the honest else — nobody in this roster lands here, and it is here anyway' },
      { code: `}`, note: 'the arrow form: no break to forget, no fall-through to price' },
    ],
    note: 'the duty census: G 2 · M 1 · T 2 · default 0 — every member placed, one line per arm',
  },
  {
    kind: 'table',
    caption: 'the switch census — who lands in which arm',
    head: ['Case', 'Duty', 'Members', 'Count'],
    rows: [
      ['G — the guide tier', 'guide duty', 'Asha, Esha', '2'],
      ['M — the maintenance tier', 'maintenance', 'Chetan', '1'],
      ['T — the trekker tier', 'trekker', 'Bala, Divya', '2'],
      ['default — the honest else', 'unassigned', 'nobody in this roster', '0'],
    ],
  },
  {
    kind: 'para',
    text: 'The classic form of the switch — colon labels, legal since Java 1.0 and inherited from C — behaves differently, and the difference is priced honestly here because the OCA examiners love it. In the classic form, execution starts at the matching case label and continues downward until a break or the end of the switch — not just through the matched arm. Each arm must therefore end in break; omit one and execution falls through into the next arm, re-assigning the variable and moving on. The compiler can warn about it — compile with the -Xlint:fallthrough flag and it reports every arm that does not end in a break — and the warning is worth switching on, because fall-through errors are silent at run time.',
  },
  {
    kind: 'algorithm',
    title: 'the classic switch — colon labels, every break present',
    lines: [
      { code: `switch (tier) {`, note: 'the classic form — C’s old switch, legal since Java 1.0' },
      { code: `    case 'G':`, note: 'execution STARTS at the matching label' },
      { code: `        duty = "guide duty";`, note: 'the guide’s assignment' },
      { code: `        break;`, note: 'the exit — without it, execution falls straight down into the next arm' },
      { code: `    case 'M':`, note: 'reached only by a matching M — or by a fall-through from above' },
      { code: `        duty = "maintenance";`, note: 'the maintainer’s assignment' },
      { code: `        break;`, note: 'the exit' },
      { code: `    case 'T':`, note: 'the trekker’s label' },
      { code: `        duty = "trekker";`, note: 'the trekker’s assignment' },
      { code: `        break;`, note: 'even the last arm gets its break — the default is not a wall' },
      { code: `    default:`, note: 'the honest else, in colon dress' },
      { code: `        duty = "unassigned";`, note: 'the unknown tier’s home' },
      { code: `}`, note: 'every arm exited — the switch behaves exactly like the arrow form above' },
    ],
    note: 'with every break present, the classic form prints what the arrow form prints — the table below prices the breaks you forget',
  },
  {
    kind: 'table',
    caption: 'the fall-through census — the classic switch priced, one break at a time',
    head: ['Walk', 'Arms entered', 'Final duty', 'The cost'],
    rows: [
      ['tier G, every break present', 'one arm — G', 'guide duty', 'the honest result'],
      ['tier G, the break after case G missing', 'three arms — G, then M, then T', 'trekker', 'three assignments, one honest — the guide silently re-labelled'],
      ['tier M, the break after case M missing', 'two arms — M, then T', 'trekker', 'the maintainer re-labelled by one missing word'],
      ['tier T, the break after case T missing', 'two arms — T, then default', 'unassigned', 'the trekker erased — the default is not a wall either'],
    ],
  },
  {
    kind: 'para',
    text: 'The fifth form is the ternary operator — the conditional operator — and it differs from the other four in one load-bearing way: it is an expression, not a statement. Where an if/else chooses which statement to run, the ternary chooses which value an expression has: condition ? first : second evaluates to first when the condition is true and to second when it is false. Because it yields a value, the ternary can sit on the right side of an assignment, inside a println, anywhere an expression is legal. The club’s fitness test collapses into it exactly: the two-arm if/else walked above and the one-line ternary below are the same decision in two dresses.',
  },
  {
    kind: 'algorithm',
    title: 'the fitness label as an expression — the ternary',
    lines: [
      { code: 'String status = (km >= 300) ? "fit" : "training";', note: 'the ternary: the condition, a question mark, the true arm, a colon, the false arm — the whole right side evaluates to one of the two strings' },
      { code: 'System.out.println(name + " - " + status);', note: 'prints, for example: Asha - fit, then Bala - training' },
    ],
    note: 'the pinned pair: Asha fit at 412, Bala training at 265 — the if/else above, collapsed into a value',
  },
  {
    kind: 'table',
    caption: 'the ternary census — the fitness label walked over all five members',
    head: ['Member', 'km', 'km >= 300', 'status'],
    rows: [
      ['Asha', '412', 'true', 'fit'],
      ['Bala', '265', 'false', 'training'],
      ['Chetan', '388', 'true', 'fit'],
      ['Divya', '154', 'false', 'training'],
      ['Esha', '301', 'true', 'fit'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The == inside a condition — the two-worlds bridge',
    text: 'Every condition so far compared ints and chars, which live in the value world, and == compares values there honestly: tier == ’G’ compares two char code units — 71 against 71 — and the answer is sound. Strings do not live in that world. A String variable is a reference, and == on references asks "same object?", never "same letters?". Lesson 2.1 pinned the demonstration: new String("Kalsubai") == "Kalsubai" is false — two objects, equal letters. So a condition like city == "Pune" is the wrong question wearing the right syntax, and the honest form is "Pune".equals(city) — compare the letters, and put the literal first so a null city cannot crash the test. Lesson 2.3 owns the full string census; the condition census needs only this bridge, walked again in the city count of section 5.',
  },
  {
    kind: 'algorithm',
    title: 'the trap priced — == against equals inside a condition',
    lines: [
      { code: 'String home = new String("Pune");', note: 'a NEW object — deliberately built, not lifted from the literal pool' },
      { code: 'if (home == "Pune") {', note: 'FALSE — == on references asks "same object?", and this is not the same object' },
      { code: '    // this arm never runs', note: 'the letters are equal; the references are not — the two worlds of lesson 2.1' },
      { code: '}', note: 'the block closes unread' },
      { code: 'if ("Pune".equals(home)) {', note: 'TRUE — equals asks "same letters?", which is the question the club meant' },
      { code: '    // this arm runs', note: 'the honest form: literal first, equals, and the letters compared' },
      { code: '}', note: 'the statement ends' },
    ],
    note: 'the pinned law: == compares references, equals compares letters — inside a condition or anywhere else',
  },
  {
    kind: 'para',
    text: 'The selection census is now complete: if, if/else, the else-if chain, the switch in two dresses, and the ternary — five forms, every one walked on the roster, every count checked. But notice what every one of them turned on: a condition, a boolean expression sitting in the parentheses. The census has treated that expression as a given. The next section opens it up — because the condition is not merely the fuel of selection; it is a value with its own type, its own operators, and one behaviour — the short-circuit — that decides what your program even evaluates.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'if statement',
        def: 'The one-arm selection form: if (condition) statement — the statement runs only when the condition is true; otherwise it is skipped entirely.',
      },
      {
        term: 'if/else',
        def: 'The two-arm form: exactly one of the two arms runs — never both, never neither. The else is optional in the language and usually wise in the prose.',
      },
      {
        term: 'else-if chain',
        def: 'A ladder of if/else forms read top to bottom; the first true test claims the value and the rest of the ladder is never consulted. The arms must partition the roster — their counts sum to the whole.',
      },
      {
        term: 'switch statement',
        def: 'A selection over one expression against many constant labels. The arrow form (case label -> statement, since Java 14) cannot fall through; the classic colon form can, and each arm must end in break.',
      },
      {
        term: 'Case label',
        def: 'A constant of type char, byte, short, int, an enum constant, or a String literal, against which the switch expression is compared. Several may share one arm when separated by commas.',
      },
      {
        term: 'Default clause',
        def: 'The switch’s honest else — the arm that runs when no case label matches. Present even when the current roster promises it will never be needed.',
      },
      {
        term: 'Fall-through',
        def: 'The classic switch’s behaviour of continuing from a matched label into the arms below until a break or the end — silent at run time, and the reason for the -Xlint:fallthrough flag.',
      },
      {
        term: 'Ternary operator',
        def: 'The conditional expression condition ? first : second — evaluates to first when the condition is true, to second otherwise. The fifth selection form, and the only one that is an expression rather than a statement.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-jav22-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE LOOP CENSUS PLATE: four loop shapes side by   */
/* side (while / do-while / for / for-each), each with its one-line   */
/* honesty and a small flow glyph.                                    */
/* ------------------------------------------------------------------ */

function jav22LoopsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 372" role="img" aria-label="The loop census plate: four loop shapes side by side. While — the test diamond at the top gates the body, which may run zero times. Do-while — the body runs first, the test sits at the bottom, so the body runs at least once. For — init, test and update gathered into one header, the counted walk. For-each — no index, the five km values 412, 265, 388, 154, 301 each visited once.">`)
  parts.push(`<defs><marker id="jav22loGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22loGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="440" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the loop census — four shapes of repetition, one honesty each</text>`)
  const panels: { x: number; name: string; shape: string }[] = [
    { x: 24, name: 'while', shape: 'while (test) body' },
    { x: 236, name: 'do-while', shape: 'do body while (test);' },
    { x: 448, name: 'for', shape: 'for (init; test; update)' },
    { x: 660, name: 'for-each', shape: 'for (type v : array)' },
  ]
  for (const p of panels) {
    parts.push(`<rect x="${p.x}" y="44" width="196" height="272" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${p.x + 98}" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">${p.name}</text>`)
    parts.push(`<text x="${p.x + 98}" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${p.shape}</text>`)
  }
  parts.push(`<polygon points="122,112 168,136 122,160 76,136" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="122" y="141" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">test</text>`)
  parts.push(`<line x1="122" y1="160" x2="122" y2="184" stroke="#059669" stroke-width="2" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="136" y="178" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="87" y="190" width="70" height="26" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="122" y="207" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">body</text>`)
  parts.push(`<path d="M 122,216 V 232 H 46 V 136 H 74" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="84" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">repeat</text>`)
  parts.push(`<line x1="168" y1="136" x2="192" y2="136" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<text x="181" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">false</text>`)
  parts.push(`<rect x="299" y="106" width="70" height="26" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="334" y="123" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">body</text>`)
  parts.push(`<line x1="334" y1="132" x2="334" y2="152" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<polygon points="334,156 380,180 334,204 288,180" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="334" y="185" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">test</text>`)
  parts.push(`<path d="M 288,180 H 270 V 119 H 297" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="334" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true — the body repeats</text>`)
  parts.push(`<line x1="380" y1="180" x2="404" y2="180" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<text x="392" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">false</text>`)
  parts.push(`<text x="334" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the body ran BEFORE any test</text>`)
  parts.push(`<text x="477" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">once</text>`)
  parts.push(`<rect x="507" y="104" width="74" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="544" y="121" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">init</text>`)
  parts.push(`<line x1="544" y1="128" x2="544" y2="148" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<polygon points="544,152 586,174 544,196 502,174" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="544" y="179" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">test</text>`)
  parts.push(`<line x1="544" y1="196" x2="544" y2="214" stroke="#059669" stroke-width="2" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="558" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="509" y="218" width="70" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="544" y="235" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">body</text>`)
  parts.push(`<line x1="544" y1="242" x2="544" y2="256" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<rect x="507" y="260" width="74" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="544" y="277" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">update</text>`)
  parts.push(`<path d="M 507,272 H 472 V 174 H 500" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="472" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">repeat</text>`)
  parts.push(`<line x1="586" y1="174" x2="610" y2="174" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<text x="598" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">false</text>`)
  parts.push(`<text x="544" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">update runs after each pass</text>`)
  parts.push(`<text x="758" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km ledger — 5 values</text>`)
  const cells: { x: number; v: string }[] = [
    { x: 675, v: '412' },
    { x: 709, v: '265' },
    { x: 743, v: '388' },
    { x: 777, v: '154' },
    { x: 811, v: '301' },
  ]
  for (const c of cells) {
    parts.push(`<rect x="${c.x}" y="140" width="30" height="24" rx="3" fill="#1e293b"/>`)
    parts.push(`<text x="${c.x + 15}" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.v}</text>`)
  }
  parts.push(`<line x1="675" y1="184" x2="839" y2="184" stroke="#059669" stroke-width="2" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="758" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the walk — one pass per value</text>`)
  parts.push(`<text x="758" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no index, no update slot</text>`)
  const honesty: { x: number; a: string; b: string }[] = [
    { x: 122, a: 'test at the top', b: 'the body may run zero times' },
    { x: 334, a: 'test at the bottom', b: 'the body runs at least once' },
    { x: 544, a: 'init · test · update', b: 'the counted walk' },
    { x: 758, a: 'no index at all', b: 'every element, once' },
  ]
  for (const h of honesty) {
    parts.push(`<text x="${h.x}" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${h.a}</text>`)
    parts.push(`<text x="${h.x}" y="356" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${h.b}</text>`)
  }
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'The boolean craft: the condition as a value',
  },
  {
    kind: 'para',
    text: 'Every one of the five selection forms turned on a condition, and the condition deserves to be opened. A condition is not syntax sugar — it is an expression of type boolean, and boolean is a full citizen of the type system: it has literals (true, false), it has operators, and it can be stored. The comparison age >= 30 is itself an expression whose value is true or false, which means it can sit on the right side of an assignment. Carrying a condition in a named boolean variable is the first craft move of this section, because a well-named condition reads like the question the club actually asks.',
  },
  {
    kind: 'algorithm',
    title: 'the condition carried by a variable — the honest form',
    lines: [
      { code: 'boolean isSenior = age >= 30;', note: 'the condition is a value — of type boolean — and a variable can carry it' },
      { code: `boolean isGuide = (tier == 'G');`, note: 'the same craft: the comparison’s result, stored under a name that says what it means' },
      { code: 'if (isSenior) {', note: 'honest — the parentheses already hold a boolean, exactly what if demands' },
      { code: '    seniors = seniors + 1;', note: 'the arm runs when the variable is true — same walk, better named' },
      { code: '}', note: 'the statement ends' },
    ],
    note: 'never write if (isSenior == true) — comparing a boolean to true produces exactly the boolean you already had',
  },
  {
    kind: 'para',
    text: 'Two operators combine conditions, and one negates them. The logical and, written &&, is true only when both sides are true; the logical or, written ||, is false only when both sides are false; the negation, written !, flips true to false and back. The truth table is small enough to hold in one look, and the club uses it constantly — a lead walk needs a guide AND a fit guide; a season meeting happens for Pune members OR any guide. Notice that these operators work on boolean values only; the arithmetic world of lesson 2.1 is a different country, and Java will not let you mix them by accident.',
  },
  {
    kind: 'table',
    caption: 'the truth table — && and || over every combination of two booleans',
    head: ['a', 'b', 'a && b', 'a || b'],
    rows: [
      ['true', 'true', 'true', 'true'],
      ['true', 'false', 'false', 'true'],
      ['false', 'true', 'false', 'true'],
      ['false', 'false', 'false', 'false'],
    ],
  },
  {
    kind: 'para',
    text: 'The table shows values; the language adds an evaluation order, and that order is the section’s load-bearing fact. The && and || operators are short-circuit operators: && stops the moment its left side is false — the whole is already decided false, so the right side is never evaluated; || stops the moment its left side is true — the whole is already true, so the right side is never evaluated. This is not an optimisation you may ignore; it is a guarantee you can build on. The classic guard pattern exploits it directly: a test like index != length && fees[index] > 2000 can never crash, because when index equals length the left side is false and the right side — the one that would read past the array — never runs.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the short-circuit on the guides census',
    steps: [
      'Take the club’s leader test — a lead walk needs a guide who is fit: tier == ’G’ && km > 350 — and walk it over all five members, evaluating the left side first, always, because that is what && promises.',
      'So, Asha first: her tier is G, so the left side is true and the right side must be evaluated — 412 > 350 is true. Both sides true: the whole && is true. Asha leads.',
      'Now, the middle three. Bala’s tier is T — the left side is false, so the whole is already false and the km side is never even evaluated; his 265 sits unread. Chetan (M) and Divya (T) fall the same way, their kilometres never consulted.',
      'Check Esha, the interesting case: her tier is G — the left side is true — so the right side does run, and 301 > 350 is false. The whole && is false: she passed the gate and failed the fitness, and both sides were honestly evaluated.',
      'Hence the census: the whole condition is true for exactly one member — Asha — and the right-hand test actually ran exactly twice, for Asha and for Esha. Three members of this roster never have their kilometres read at all.',
    ],
    answer: 'True for Asha alone — 1 of 5; the right-hand side runs exactly twice (Asha, Esha) and never at all for Bala, Chetan or Divya.',
  },
  {
    kind: 'table',
    caption: 'the short-circuit walk — who evaluates what, member by member',
    head: ['Member', 'Tier', 'tier == ’G’ ?', 'km > 350 evaluated?', 'the whole &&'],
    rows: [
      ['Asha', 'G', 'true', 'yes — 412 > 350 is true', 'true'],
      ['Bala', 'T', 'false', 'never — the gate closed', 'false'],
      ['Chetan', 'M', 'false', 'never — the gate closed', 'false'],
      ['Divya', 'T', 'false', 'never — the gate closed', 'false'],
      ['Esha', 'G', 'true', 'yes — 301 > 350 is false', 'false'],
    ],
  },
  {
    kind: 'para',
    text: 'The || side of the census walks the same way with the mirror rule: stop at the first true. The season-meeting invitation — a member attends if they live in Pune or hold the guide tier — evaluates city first, and any Pune member’s tier is never consulted. Walk it: Asha is Pune, so the left side is true and her tier is unread; Chetan is Pune, same; Bala is Nashik and tier T — false, false; Divya is Delhi and T — false, false; Esha is Delhi but tier G — the left side fails and the right side saves her. The union: Asha, Chetan and Esha, 3 of 5. An unlabelled union would count Asha twice — once per test — and the short-circuit, stopping at the first true, is exactly what makes the union honest.',
  },
  {
    kind: 'algorithm',
    title: 'the invitation test — the || census',
    lines: [
      { code: 'if (city.equals("Pune") || tier == \'G\') {', note: 'the honest string test on the left, the char test on the right — remember the == bridge' },
      { code: '    invite = name;', note: 'the union: Asha, Chetan, Esha — 3 of 5, no member counted twice' },
      { code: '}', note: 'the statement ends' },
    ],
    note: '|| stops at the first true: Asha is Pune, so her tier is never even asked — the census counts her once',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA register: side effects on the un-evaluated side',
    text: 'The certification question-writers’ favourite short-circuit trick hides a side effect on the right-hand side: a method call that increments a counter, or a comparison that would crash. The program’s output then depends on how many times the right side actually ran — which the short-circuit decides. The defence is to walk the condition as Illustration 2 did: list each member, mark the left side’s value, and only then ask whether the right side ran at all. The AP exam leans on the same craft from the other side — given the condition, predict which evaluations happen — and the answer is always the pinned order: left first, right only if the left did not decide.',
  },
  {
    kind: 'para',
    text: 'The negation operator ! completes the craft, and it comes with a readability law. Negating a condition is always legal: !(km >= 300) is true exactly for the members in training. But the direct comparison says the same thing without the negation — km < 300 — and the direct form is easier to read and harder to mis-type. The house rule: when a negated comparison has a direct twin, write the twin. De Morgan’s law lets you push negations through compound conditions — not (a and b) becomes (not a) or (not b) — and it is occasionally the honest way to simplify a condition; but the exam craft remains the same in every dress: evaluate the left, ask whether the right runs, and only then combine values.',
  },
  {
    kind: 'para',
    text: 'One bridge closes the section. A boolean variable carries a condition; a condition powers a selection; and the same condition, asked again and again, powers the loop. That is the next census: four shapes of repetition, every one of which is a boolean question asked many times — asked before each pass in three of the shapes, and asked after each pass in the fourth, which changes everything.',
  },
  {
    kind: 'heading',
    text: 'The loop census: four shapes of repetition',
  },
  {
    kind: 'para',
    text: 'A loop repeats a body while a condition holds, and one full execution of that body is called a pass — or an iteration, the word the exam boards prefer. The first shape is the while loop: while (condition) body, with the test at the top, before every pass including the first. The test’s position is the whole personality of the form: if the condition is false at the outset, the body runs zero times, and that is sometimes exactly right. The while also manages nothing for you — the index variable, if you use one, is initialised before the loop and updated inside the body, by hand, and the fee-sum walk shows the three jobs separated in space.',
  },
  {
    kind: 'algorithm',
    title: 'the fee sum as a while — three jobs, three places',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, declared before the loop — it must survive past the loop’s end' },
      { code: 'int i = 0;', note: 'the index, initialised by hand — the while header manages nothing for you' },
      { code: 'while (i < 5) {', note: 'the gate — checked BEFORE every pass, including the first' },
      { code: '    total = total + fees[i];', note: 'visit member i: 2,400, then 1,800, then 2,000, then 1,800, then 2,400' },
      { code: '    i++;', note: 'the update — by hand, inside the body; forget this line and the loop never ends' },
      { code: '}', note: 'when i reaches 5 the gate refuses entry — the loop leaves with total at 10,400' },
    ],
    note: 'the while’s honesty: init, test and update are three jobs you perform yourself, written in three different places',
  },
  {
    kind: 'para',
    text: 'The second shape moves the test to the bottom, and the move changes the form’s guarantee. The do-while loop — do body while (condition); — runs the body first and only then asks the question, repeating while the answer is true. Because the first pass happens before any test, the do-while guarantees the body runs at least once, always. The club’s standing picture is the trek that starts before the weather check: the group sets out at dawn, walks one segment, and only at the checkpoint reads the sky — by then the segment is walked, whatever the sky says. Had the same dawn been checked at the top, a bad sky would have meant zero segments; the do-while walks one before it asks. Choose it exactly when the body must happen at least once — ask the user once, then re-ask while the answer is bad — and choose the while when zero passes is a legitimate outcome.',
  },
  {
    kind: 'algorithm',
    title: 'the weather trek — the body-first honesty of do-while',
    lines: [
      { code: 'int segments = 0;', note: 'the segment count, before anything' },
      { code: 'boolean skyClear = true;', note: 'the weather flag — the checkpoint will set it' },
      { code: 'do {', note: 'the body begins — no test has been consulted yet' },
      { code: '    segments = segments + 1;', note: 'one trail segment walked — this line runs no matter what the sky holds' },
      { code: '    skyClear = readTheSky();', note: 'the weather is read AFTER the segment, at the checkpoint — readTheSky() stands for the field reading, a helper method' },
      { code: '} while (skyClear && segments < 3);', note: 'the bottom test: continue only while the sky holds and the route is unfinished' },
    ],
    note: 'the pinned honesty: even a dawn that is already bad leaves one segment walked — the test at the bottom cannot un-walk the body',
  },
  {
    kind: 'para',
    text: 'The third shape gathers the while’s three jobs into one header. The classic for loop — for (init; test; update) body — runs the init once, before anything; tests before every pass; and runs the update after every pass. Read the header as three labelled slots and the loop stops being mysterious: it is the while of the fee sum with the bookkeeping gathered where the eye finds it. The fee sum in for dress traces to the identical 10,400 — the same five additions, the same accumulator — and the declared index has a bonus honesty: a variable declared in the header lives only inside the loop, so two consecutive loops may each declare their own i without a word of complaint from the compiler.',
  },
  {
    kind: 'algorithm',
    title: 'the fee sum as a for — three slots, one header',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator — still declared outside, because the loop must leave it behind' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'three slots: init once · test before each pass · update after each pass' },
      { code: '    total = total + fees[i];', note: 'the body — the visit: i walks 0, 1, 2, 3, 4' },
      { code: '}', note: 'i dies here — declared in the header, scoped to the loop; a second for may declare its own i' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the while’s walk, collapsed into one header' },
    ],
    note: 'the for is the while with the bookkeeping in one place — the counted walk, and the form every exam trace uses',
  },
  {
    kind: 'figure',
    caption: 'The loop census plate: the four loop shapes side by side. The while tests at the top — the gate is checked before every pass, so the body may run zero times. The do-while runs its body before its bottom test — at least once, always. The classic for gathers init, test and update into one header — the counted walk. The for-each drops the index entirely and visits each of the five km values (412 · 265 · 388 · 154 · 301) once. Each panel carries the syntax shape above its flow glyph and its one-line honesty below.',
    svg: jav22LoopsSvg(),
  },
  {
    kind: 'para',
    text: 'The fourth shape owns the walking so you can own the visiting. The for-each loop — for (type v : array) body — walks every element of an array in order, handing each to the body as v, with no index anywhere: no init, no test, no update, no off-by-one to commit. It is the natural reader of the club’s columns, and the km walk is its census: the loop visits 412, then 265, then 388, then 154, then 301 — five passes, one value per pass, and not a counter in sight. Lesson 2.4 owns arrays whole, including the two-dimensional trips matrix this form cannot reach; the census here needs only the promise that when you have no index-work to do, the form without the index is the honest choice.',
  },
  {
    kind: 'algorithm',
    title: 'the km walk — the for-each, no index in sight',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the km column — the distances walked in the 2026 season' },
      { code: 'for (int k : km) {', note: 'read it aloud: for each int k in km — no counter, no test, no update' },
      { code: '    System.out.println(k);', note: 'prints 412, then 265, then 388, then 154, then 301 — five passes' },
      { code: '}', note: 'the loop ends when the elements run out' },
    ],
    note: 'the for-each owns the walking, you own the visiting — when you need the index or want to change the element, fall back to the classic for',
  },
  {
    kind: 'table',
    caption: 'the loop census — the four forms compared on the honest axes',
    head: ['Form', 'Test position', 'Minimum runs', 'Index', 'The honest use'],
    rows: [
      ['while', 'top — before each pass', '0', 'you manage it, by hand', 'repeat while some state holds'],
      ['do-while', 'bottom — after each pass', '1', 'you manage it, by hand', 'the body must happen once — ask, then re-ask'],
      ['for', 'top — before each pass', '0', 'the header manages it', 'the counted walk'],
      ['for-each', 'before each element', '0', 'none — no index at all', 'every element of an array, once'],
    ],
  },
  {
    kind: 'para',
    text: 'Two statements interrupt a loop from inside, and both are exam favourites. The break statement exits the loop entirely — control lands on the first statement after the loop, mid-pass, no questions asked. The continue statement skips the rest of the current pass: in a while it jumps straight back to the test, and in a for it jumps to the update slot first — a small difference that changes every trace. The club’s early find shows break at work: walk the km column looking for the first member past the fitness line, and the loop stops after one test, because Asha’s 412 is first. The guides count shows continue: skip every member who is not a guide, and count the rest.',
  },
  {
    kind: 'algorithm',
    title: 'break — exit the loop at the first hit',
    lines: [
      { code: 'int found = -1;', note: 'the not-found sentinel — an index that cannot be honest' },
      { code: 'for (int i = 0; i < km.length; i++) {', note: 'the counted walk over the km column — km.length is 5' },
      { code: '    if (km[i] > 350) {', note: 'the first member past the fitness line' },
      { code: '        found = i;', note: 'Asha — index 0, km 412' },
      { code: '        break;', note: 'exit NOW — the remaining members are never visited' },
      { code: '    }', note: 'the if closes' },
      { code: '}', note: 'one test, one pass — found is 0' },
    ],
    note: 'break leaves the loop entirely; the search stops at the first hit — the Algorithms shelf owns the searching theory, this chapter owns the Java of it',
  },
  {
    kind: 'algorithm',
    title: 'continue — skip the pass, not the loop',
    lines: [
      { code: 'int guides = 0;', note: 'the counting accumulator' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the counted walk over the roster' },
      { code: `    if (tier[i] != 'G') {`, note: 'not a guide — this member’s pass is over' },
      { code: '        continue;', note: 'jump to the update (i++), then the next pass — the rest of this body is skipped' },
      { code: '    }', note: 'the if closes' },
      { code: '    guides = guides + 1;', note: 'reached only by guides — Asha and Esha' },
      { code: '}', note: 'guides is 2 — the pinned census' },
    ],
    note: 'continue leaves the pass, break leaves the loop — one word of difference, an entire trace of difference',
  },
  {
    kind: 'para',
    text: 'Inside a nest, an unlabelled break leaves only the innermost loop, and sometimes that is not enough. Java’s answer is the labeled break: name an outer loop with an identifier and a colon, then write break with that label to leave both loops at once. The club’s pair walk — every member against every trail, the walk section 5 traces — is the standing case: the moment some pair is impossible, say a storm has closed a trail for a member, the walk is over entirely, not merely the inner pass. Chapter 1 priced the design bet behind this: goto is reserved in the grammar and never used — no jumps into blocks, ever — and the labeled break is the one sanctioned door out of a nest, one that can only jump forward and only out, never in.',
  },
  {
    kind: 'algorithm',
    title: 'the labeled break — the nested escape',
    lines: [
      { code: 'outer:', note: 'the label — a name for the whole nested structure, followed by a colon' },
      { code: 'for (int m = 0; m < 5; m++) {', note: 'the members walk — the outer loop, named' },
      { code: '    for (int t = 0; t < 3; t++) {', note: 'the trails walk — the inner loop, unnamed' },
      { code: '        if (blocked(m, t)) {', note: 'this pair is impossible — blocked() stands for the trail-closure check, a helper method' },
      { code: '            break outer;', note: 'leave BOTH loops — an unlabelled break would only leave the inner' },
      { code: '        }', note: 'the if closes' },
      { code: '        System.out.println(name[m] + " - " + trail[t]);', note: 'the pair prints — until the block, if one comes' },
      { code: '    }', note: 'the inner loop closes' },
      { code: '}', note: 'control lands HERE after break outer — the nested escape' },
    ],
    note: 'the one sanctioned multi-loop exit — the no-goto bet of chapter 1, kept, with one honest door',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The infinite loop, and the floating-point test that feeds it',
    text: 'An infinite loop is a loop whose condition never turns false, and the commonest cause is the smallest: a forgotten update, or an update that moves the wrong variable. The second cause is subtler and pinned by lesson 2.1: testing doubles with ==. A loop written for (double x = 0; x != 10; x += 0.1) may never end, because 0.1 has no exact binary representation — the arithmetic drifts, and x never equals 10 exactly. The binary honesty is pinned: 0.1 + 0.2 evaluates to 0.30000000000000004, not 0.3 — so never test doubles with == in a loop condition. Count with ints; when you must walk with doubles, test with < or <= against a bound, and even then expect the last step to be approximate.',
  },
  {
    kind: 'para',
    text: 'The census is counted: four loop forms, two interruption statements, one labeled escape — and every form walked on the club’s own numbers. What remains is to run the whole spine end to end: the fee ledger traced variable by variable, the city census that puts a selection inside a loop, the pair walk that nests two loops into fifteen lines, and the two traps — off-by-one and the crash after a correct sum — that an honest chapter has to price.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Short-circuit evaluation',
        def: 'The guarantee that && stops at its first false operand and || stops at its first true operand — the remaining side is never evaluated. A promise to build guards on, not an optimisation to ignore.',
      },
      {
        term: 'Guard',
        def: 'A condition placed on the left of && so that the unsafe test on the right runs only when it is safe — the pattern that keeps bounds checks and null checks honest.',
      },
      {
        term: 'Negation (!)',
        def: 'The boolean operator that flips true to false and back. Readability law: when a negated comparison has a direct twin (km < 300 for !(km >= 300)), write the twin.',
      },
      {
        term: 'Pass (iteration)',
        def: 'One full execution of a loop’s body. The exam traces of this chapter count passes; the loop table of Illustration 1 is one row per pass.',
      },
      {
        term: 'Index variable',
        def: 'The counter a loop uses to address array slots. In a while you manage it by hand; in a for the header manages it; in a for-each it does not exist.',
      },
      {
        term: 'Infinite loop',
        def: 'A loop whose condition never turns false — the commonest causes are a forgotten update and an == test on doubles, whose binary arithmetic never lands exactly.',
      },
      {
        term: 'Labeled break',
        def: 'break prefixed with the label of an enclosing loop, leaving all the loops the label names — the one sanctioned multi-loop exit in a language with no goto.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-jav22-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE FEE-SUM LOOP TABLE: the accumulator traced    */
/* pass by pass (0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400).        */
/* ------------------------------------------------------------------ */

function jav22TraceSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 328" role="img" aria-label="The fee-sum loop traced pass by pass. A start plate shows total at 0 before pass 1. Five columns follow, one per pass: pass 1 Asha adds 2,400, total 2,400; pass 2 Bala adds 1,800, total 4,200; pass 3 Chetan adds 2,000, total 6,200; pass 4 Divya adds 1,800, total 8,000; pass 5 Esha adds 2,400, total 10,400 — the last box highlighted in green. The invariant: after pass k, total holds the sum of the first k fees.">`)
  parts.push(`<defs><marker id="jav22feGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22feGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="440" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the fee-sum loop — one accumulator, five passes, five additions</text>`)
  parts.push(`<rect x="24" y="56" width="88" height="96" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="68" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">total</text>`)
  parts.push(`<text x="68" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">0</text>`)
  parts.push(`<text x="68" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the start</text>`)
  parts.push(`<line x1="112" y1="104" x2="126" y2="104" stroke="#64748b" stroke-width="2" marker-end="url(#jav22feGrey)"/>`)
  const passes: { x: number; n: string; m: string; fee: string; tot: string }[] = [
    { x: 128, n: 'pass 1', m: 'Asha', fee: '+ 2,400', tot: '2,400' },
    { x: 272, n: 'pass 2', m: 'Bala', fee: '+ 1,800', tot: '4,200' },
    { x: 416, n: 'pass 3', m: 'Chetan', fee: '+ 2,000', tot: '6,200' },
    { x: 560, n: 'pass 4', m: 'Divya', fee: '+ 1,800', tot: '8,000' },
    { x: 704, n: 'pass 5', m: 'Esha', fee: '+ 2,400', tot: '10,400' },
  ]
  for (let i = 0; i < passes.length; i++) {
    const p = passes[i]
    const cx = p.x + 66
    parts.push(`<text x="${cx}" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${p.n}</text>`)
    parts.push(`<text x="${cx}" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${p.m}</text>`)
    parts.push(`<rect x="${p.x}" y="88" width="132" height="28" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="107" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${p.fee}</text>`)
    parts.push(`<line x1="${cx}" y1="116" x2="${cx}" y2="132" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22feGrey)"/>`)
    const last = i === passes.length - 1
    parts.push(`<rect x="${p.x}" y="136" width="132" height="44" rx="6" fill="${last ? '#059669' : '#1e293b'}"/>`)
    parts.push(`<text x="${cx}" y="155" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">total after</text>`)
    parts.push(`<text x="${cx}" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">${p.tot}</text>`)
    if (i < passes.length - 1) {
      parts.push(`<line x1="${p.x + 132}" y1="158" x2="${p.x + 143}" y2="158" stroke="#059669" stroke-width="2" marker-end="url(#jav22feGreen)"/>`)
    }
  }
  parts.push(`<text x="440" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the invariant — after pass k, total holds the sum of the first k fees</text>`)
  parts.push(`<text x="440" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400</text>`)
  parts.push(`<text x="440" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">five passes, five additions, one variable — the loop leaves when the roster is exhausted</text>`)
  parts.push(`<text x="440" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the printed line: 10,400 — the fee ledger summed</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SHORT-CIRCUIT GATE: the && as a gate that   */
/* closes early; the right side runs only when the left is true.      */
/* ------------------------------------------------------------------ */

function jav22GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 330" role="img" aria-label="The and-gate on the guides census. Every member enters on a track from the left. Gate 1 asks tier equals G: Bala, Chetan and Divya fall here — their km test never runs. Gate 2 asks km greater than 350: Esha passed gate 1 but falls here, because 301 is not above 350. Only Asha passes both gates — 412 km — so the whole condition is true for exactly one member, and the right-hand test ran exactly twice.">`)
  parts.push(`<defs><marker id="jav22gaAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="jav22gaGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="430" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the &amp;&amp; gate — the right-hand side runs only when the left is true</text>`)
  parts.push(`<line x1="90" y1="120" x2="688" y2="120" stroke="#94a3b8" stroke-width="2" marker-end="url(#jav22gaGreen)"/>`)
  parts.push(`<text x="90" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">each member enters</text>`)
  parts.push(`<text x="395" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true — continue</text>`)
  parts.push(`<text x="648" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="250" y="86" width="16" height="68" fill="#2563eb"/>`)
  parts.push(`<text x="258" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#2563eb">gate 1 — tier == 'G' ?</text>`)
  parts.push(`<rect x="520" y="86" width="16" height="68" fill="#2563eb"/>`)
  parts.push(`<text x="528" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#2563eb">gate 2 — km &gt; 350 ?</text>`)
  parts.push(`<rect x="694" y="94" width="150" height="52" rx="8" fill="#059669"/>`)
  parts.push(`<text x="769" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the whole &amp;&amp; is true</text>`)
  parts.push(`<text x="769" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Asha · 412 km</text>`)
  parts.push(`<line x1="258" y1="154" x2="258" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#jav22gaAmber)"/>`)
  parts.push(`<text x="272" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">false</text>`)
  parts.push(`<line x1="528" y1="154" x2="528" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#jav22gaAmber)"/>`)
  parts.push(`<text x="542" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">false</text>`)
  parts.push(`<text x="258" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">fell at gate 1 — the whole is false</text>`)
  parts.push(`<text x="258" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Bala (T) · Chetan (M) · Divya (T)</text>`)
  parts.push(`<text x="258" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km test never runs for these three</text>`)
  parts.push(`<text x="528" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">passed gate 1, fell at gate 2</text>`)
  parts.push(`<text x="528" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Esha (G) · 301 km</text>`)
  parts.push(`<text x="528" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km test did run — 301 is not above 350</text>`)
  parts.push(`<text x="430" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the census: the right-hand side runs exactly twice — Asha and Esha; the whole is true exactly once — Asha</text>`)
  parts.push(`<text x="430" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">short-circuit honesty — &amp;&amp; stops at the first false; || stops at the first true</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE NESTED-LOOP GRID: 5 rows × 3 columns = 15    */
/* cells walked row-major.                                             */
/* ------------------------------------------------------------------ */

function jav22GridSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 424" role="img" aria-label="The nested pair walk as a grid: 5 member rows by 3 trail columns, 15 cells numbered in the order the nested loops print them — row-major. The highlighted cell is Bala times Rajgad, the 6th line: Asha’s 3 lines finish first, then Rajgad is Bala’s third trail, 3 plus 3 equals 6.">`)
  parts.push(`<text x="390" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the nested walk — 5 members × 3 trails = 15 lines, row-major</text>`)
  const members = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']
  const trails = ['Kalsubai', 'Harishchandragad', 'Rajgad']
  const colX = [120, 328, 536]
  const rowY = [62, 114, 166, 218, 270]
  for (let c = 0; c < 3; c++) {
    parts.push(`<text x="${colX[c] + 100}" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${trails[c]}</text>`)
  }
  for (let r = 0; r < 5; r++) {
    parts.push(`<text x="68" y="${rowY[r] + 27}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${members[r]}</text>`)
    for (let c = 0; c < 3; c++) {
      const n = 3 * r + c + 1
      const hot = r === 1 && c === 2
      if (hot) {
        parts.push(`<rect x="${colX[c]}" y="${rowY[r]}" width="200" height="44" rx="6" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="2"/>`)
      } else {
        parts.push(`<rect x="${colX[c]}" y="${rowY[r]}" width="200" height="44" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
      }
      parts.push(`<text x="${colX[c] + 100}" y="${rowY[r] + 19}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="${hot ? '#1e293b' : '#2563eb'}">${n}</text>`)
      parts.push(`<text x="${colX[c] + 100}" y="${rowY[r] + 37}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${members[r]} × ${trails[c]}</text>`)
    }
  }
  parts.push(`<text x="390" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the outer loop fixes the member (the row), the inner loop walks its 3 trails</text>`)
  parts.push(`<text x="390" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">5 rows × 3 columns = 15 lines — the inner body runs 15 times</text>`)
  parts.push(`<text x="390" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the highlighted cell is line 6 — Asha’s 3 lines finish first, then Rajgad is Bala’s 3rd: 3 + 3 = 6</text>`)
  parts.push(`<text x="390" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2D census preview — lesson 2.4 walks the trips matrix exactly this way</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'The worked spine: the census end to end',
  },
  {
    kind: 'para',
    text: 'A census counted in pieces still has to run as one program, and this section runs the club’s whole spine end to end: the fee ledger traced variable by variable, the city census that puts a selection inside a loop, and the pair walk that nests two loops into fifteen printed lines. Each walk is small, but each is the full grammar of the lesson in motion — a loop carrying a condition, a selection inside a repetition, a repetition inside a repetition. The chapter’s standing rule applies with full force here: every number below is pinned, and every count can be checked by adding the arms.',
  },
  {
    kind: 'figure',
    caption: 'The fee-sum loop traced pass by pass. The accumulator total starts at 0 before the first pass; each pass reads one fee — 2,400 · 1,800 · 2,000 · 1,800 · 2,400 — and the running total climbs 2,400 → 4,200 → 6,200 → 8,000 → 10,400, the final box highlighted. The invariant holds at every pass boundary: after pass k, total carries the sum of the first k fees.',
    svg: jav22TraceSvg(),
  },
  {
    kind: 'para',
    text: 'The trace deserves one more reading, because it is the same walk in three costumes. The for-each version of the opening — traced in Illustration 1 — states the pattern once and lets the loop manage the walking. The while version of the loop census manages the index by hand across three separate places. The for version gathers the same three jobs into one header. All three reach the identical 10,400 through the identical five additions, because the accumulator’s invariant belongs to the walk, not to the costume: after pass k, total holds the sum of the first k fees. When an exam hands you a loop in any of the three dresses, the loop table — one row per pass, total before and after — is the trace that answers it.',
  },
  {
    kind: 'para',
    text: 'The city census is the spine’s next vertebra, and it is the shape that runs every honest count in the book: a selection inside an iteration. For each member, ask which city, and add one to that city’s counter. The condition carries the lesson’s bridge law — cities are strings, so the test is equals, never == — and the chain carries the else-if law: exactly one arm per member. Walk it and count: Asha is Pune and Chetan is Pune — two; Divya is Delhi and Esha is Delhi — two; Bala is Nashik — one. The three counters sum to five, the roster’s size, which is the checkable law of any census.',
  },
  {
    kind: 'algorithm',
    title: 'the city census — selection inside iteration',
    lines: [
      { code: 'int pune = 0, delhi = 0, nashik = 0;', note: 'three counting accumulators — the census in three variables' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the counted walk over the roster — five passes, one per member' },
      { code: '    if (city[i].equals("Pune")) { pune++; }', note: 'the honest string test — equals, never == (the 2.1 bridge)' },
      { code: '    else if (city[i].equals("Delhi")) { delhi++; }', note: 'the chain — reached only when the first test failed' },
      { code: '    else { nashik++; }', note: 'the honest remainder — Bala alone' },
      { code: '}', note: 'the loop leaves: pune 2 · delhi 2 · nashik 1' },
    ],
    note: 'the census: Pune 2 (Asha, Chetan) · Delhi 2 (Divya, Esha) · Nashik 1 (Bala) — 2 + 2 + 1 = 5',
  },
  {
    kind: 'table',
    caption: 'the city census — the program’s output, filed by the roster keeper',
    head: ['City', 'Members', 'Count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The pair walk nests one loop inside another, and the census it produces is the chapter’s bridge to two dimensions. The club plans a season survey: every member rates every trail, so the program must print every member–trail pair. The outer loop fixes the member; the inner loop walks all three trails; the body prints one pair. The order is row-major — the inner loop runs to completion for each outer pass — and the count is the multiplication the census loves: 5 members × 3 trails = 15 pairs, 15 lines, the inner body running 15 times while the outer runs 5. Lesson 2.4 walks the trips matrix — three trails by two years, the 23-trip census of chapter 1 — in exactly this shape; here the walk is earned on names first.',
  },
  {
    kind: 'algorithm',
    title: 'the pair walk — two loops nested, fifteen lines',
    lines: [
      { code: 'String[] name = {"Asha", "Bala", "Chetan", "Divya", "Esha"};', note: 'the member column' },
      { code: 'String[] trail = {"Kalsubai", "Harishchandragad", "Rajgad"};', note: 'the trail column — the club’s three, carried from chapter 1' },
      { code: 'for (int m = 0; m < 5; m++) {', note: 'the outer loop picks the member — the row' },
      { code: '    for (int t = 0; t < 3; t++) {', note: 'the inner loop walks the trails — the columns' },
      { code: '        System.out.println(name[m] + " - " + trail[t]);', note: 'one pair per line — 15 lines in all' },
      { code: '    }', note: 'the inner loop closes — the outer advances' },
      { code: '}', note: '5 × 3 = 15 — the 2D census that lesson 2.4 walks on the trips matrix' },
    ],
    note: 'the inner loop runs to completion for EACH outer pass — 3 lines per member, row-major, the order the grid numbers show',
  },
  {
    kind: 'table',
    caption: 'the pair walk’s output — all 15 lines, row-major',
    head: ['Line', 'Pair', 'Line', 'Pair'],
    rows: [
      ['1', 'Asha — Kalsubai', '9', 'Chetan — Rajgad'],
      ['2', 'Asha — Harishchandragad', '10', 'Divya — Kalsubai'],
      ['3', 'Asha — Rajgad', '11', 'Divya — Harishchandragad'],
      ['4', 'Bala — Kalsubai', '12', 'Divya — Rajgad'],
      ['5', 'Bala — Harishchandragad', '13', 'Esha — Kalsubai'],
      ['6', 'Bala — Rajgad', '14', 'Esha — Harishchandragad'],
      ['7', 'Chetan — Kalsubai', '15', 'Esha — Rajgad'],
      ['8', 'Chetan — Harishchandragad', '—', '—'],
    ],
  },
  {
    kind: 'para',
    text: 'Every census must price its traps, and the loop census owns two that the exams never tire of. The first is the off-by-one: a 5-slot ledger offers exactly the indices 0 through 4, and a loop that lets the index reach 5 reads one slot past the end. Java does not guess at the sixth fee — it throws ArrayIndexOutOfBoundsException, the run-time honesty that polices the index law, and lesson 2.1’s two-worlds lecture is worth one more recitation here: the array knows its own length, and the honest loop asks it. The second trap is quieter: a semicolon placed immediately after a for header gives the loop an empty body — the header runs its full count doing nothing, and the intended body executes exactly once, after the loop is over. The compiler accepts both traps; only the reading catches them.',
  },
  {
    kind: 'algorithm',
    title: 'the off-by-one, priced — one character of difference',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, honest as ever' },
      { code: 'for (int i = 0; i <= 5; i++) {', note: 'THE TRAP: i <= 5 on a 5-slot ledger — the index runs one too far' },
      { code: '    total = total + fees[i];', note: 'passes 0 to 4 are honest — 10,400 is already reached; pass 5 reads fees[5]' },
      { code: '}', note: 'fees[5] throws ArrayIndexOutOfBoundsException — after the sum was already correct' },
    ],
    note: 'the fix is one character: i < 5 — or better, i < fees.length, the form lesson 2.4 owns',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The trap census: how to catch an off-by-one before the machine does',
    text: 'Walk the boundary by hand before you run the loop: what is the first index, what is the last index the test admits, and does the array offer that last one? On five slots, i < 5 admits 0 through 4 — honest; i <= 5 admits 0 through 5 — one too many, and the crash comes after the sum is already correct, which is the trap’s cruelty. The semicolon trap yields to the same discipline: read the for header aloud and ask what its body is — if the answer is "the empty statement", the brace you meant to open is being eaten by a semicolon. Both traps are invisible to the compiler and obvious on paper, which is why the exam boards love them.',
  },
  {
    kind: 'para',
    text: 'The spine closes, and the club’s ledger can now do everything the season asked: it decides who guides (the switch), who trains (the ternary), who leads (the short-circuit), and it sums the fees (the loop, traced), counts the cities (the census), and prints the survey pairs (the nest). Lesson 2.3 takes the machine’s favourite material in hand: strings — the immutability law, equals against ==, the literal pool, substring and indexOf, and the builder that spares the loop its discarded temporaries. The door is already visible from here: every loop this lesson printed used string concatenation inside a println, and lesson 2.3 will show exactly what that line costs and how the builder makes the pair walk honest.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP and OCA lens, recited for this seat',
    text: 'AP Computer Science A rides this seat as Unit 3 — Boolean expressions and if statements — and Unit 4 — iteration: the if/else chains, the compound conditions with their short-circuit, the while and for traces, and the 2D array walks that Unit 4 hands to this chapter’s lesson 2.4. The OCA register’s predict-the-output set lives on three constructions from this lesson: the loop with the off-by-one boundary, the switch with a missing break, and the compound condition whose right-hand side never runs. The standing craft for all three: draw the loop table, one row per pass, total before and after; list the case arms in order and mark which breaks exist; evaluate the left side, then ask whether the right side even runs. The census took the trouble to pin every one of those numbers; the exam simply asks you to walk them.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The clerk walks the threshold test if (age >= 30) over the roster ages 34 · 28 · 41 · 25 · 31. Which members does the if arm count, and how many are they?',
        options: [
          'Asha (34), Chetan (41) and Esha (31) — 3 of 5.',
          'Asha (34) and Chetan (41) — 2 of 5, because the test reads age > 30 strictly and Esha’s 31 misses it.',
          'All five — every member is 25 or older, so every test is true.',
          'Chetan alone — 1 of 5, because only he is past 40.',
          'Bala (28) and Divya (25) — 2 of 5, because these are the members the condition claims.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned census: >= includes the boundary, so 34, 41 and 31 all pass and the if arm counts exactly 3 of 5. Option 1 misreads the operator — the test is >=, not >, so Esha’s 31 is included, not excluded. Option 2 changes the threshold: being 25 or older is not being 30 or older; Bala and Divya fail the actual test. Option 3 swaps in a different census — past 40 is the veteran band of the else-if ladder, not this condition, and Asha and Esha pass the threshold too. Option 4 counts the complement: Bala and Divya are the members the test rejects — the else arm’s population, not the if arm’s.',
      },
      {
        q: 'Bala’s km is 265. What does the line String status = (km >= 300) ? "fit" : "training"; place in status, and why?',
        options: [
          'It places "fit", because the ternary tests km > 0 and every walker is above 0.',
          'It places "training", because 265 >= 300 is false, and a false condition yields the ternary’s second arm.',
          'It places "fit", because the ternary rounds 265 up to 300 before comparing.',
          'It places neither — a ternary is a statement here, not an expression, so it cannot assign a value.',
          'The line does not compile, because a ternary must sit inside an else-if chain.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned pair: 265 fails the test and the false arm "training" becomes the value — Bala is the pinned training member. Option 0 invents a different condition: the test is km >= 300, and only that test decides. Option 2 invents rounding: comparisons never round, and 265 stays 35 short of the line. Option 3 confuses the forms: the ternary is the fifth selection form precisely because it IS an expression — it yields a value, which is exactly why the assignment works. Option 4 inverts the truth: the ternary stands alone wherever an expression is legal, and needs no else-if chain around it.',
      },
      {
        q: 'The compound condition tier == ’G’ && km > 350 is evaluated for Bala (tier T, km 265). What does Java actually do?',
        options: [
          'Both sides are evaluated, left then right, and the whole is false.',
          'Both sides are evaluated, and the whole is true, because 265 is greater than 0.',
          'The left side is true, so the right side is evaluated, and the whole is false.',
          'The comparison tier == ’G’ throws an error, because a char cannot be compared with ==.',
          'The left side is false, so the right side is never evaluated — the whole is false, and the 265 is never even read.',
        ],
        answer: 4,
        explain: 'Option 4 is the short-circuit guarantee: tier == ’G’ is false for Bala, && stops at the first false, and the km side never runs — the pinned walk of the guides census. Option 0 gets the value but misses the mechanism: both sides do NOT run; evaluation stops at the left, which is the entire point the examiners test. Option 1 doubles the error by inventing a comparison with 0 that appears nowhere in the condition. Option 2 misstates the left side: Bala’s tier is T, not G, so the left is false and the right side has nothing to save. Option 3 invents a rule: char is a primitive that holds its value — code 84 against 71 — and == compares it honestly.',
      },
      {
        q: 'Which loop form guarantees that its body runs at least once, and why?',
        options: [
          'while — the test sits at the top and opens the gate for the body each time.',
          'for — the init slot runs before anything, and the body follows it.',
          'do-while — the test sits at the bottom, so the body has already run before any test is consulted.',
          'for-each — every array has at least one element, so there is always one pass.',
          'All four — every Java loop runs its body at least once by law.',
        ],
        answer: 2,
        explain: 'Option 2 is the body-first honesty: do runs the body, then while asks — one pass is guaranteed before the first question, the trek that starts before the weather check. Option 0 names the form whose honesty is the opposite: while tests first, so a false condition at the outset means zero passes. Option 1 confuses the init with the body: the init slot runs once, but the test still gates the body, which may run zero times. Option 3 invents a guarantee arrays do not make — an array can be empty, and a for-each over it runs zero passes. Option 4 contradicts the census: while, for and for-each can all run zero passes; only do-while cannot.',
      },
      {
        q: 'The clerk traces the fee-sum loop over the ledger 2,400 · 1,800 · 2,000 · 1,800 · 2,400, starting the accumulator at 0. What is printed?',
        options: [
          '8,000 — the total after only four passes, the off-by-one walk that robs the last fee.',
          '10,000 — the rounded total, because the accumulator rounds to the nearest thousand.',
          '12,000 — five fees of 2,400 each.',
          '1,520 — the sum of the km column.',
          '10,400 — 2,400 + 1,800 + 2,000 + 1,800 + 2,400, the five passes of the loop table.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned sum: the accumulator absorbs all five fees in order — 2,400, then 4,200, then 6,200, then 8,000, then 10,400 — and the loop prints 10,400. Option 0 is the honest price of stopping one pass early: the first four fees sum to 8,000, robbing Esha — but the loop walks all five. Option 1 invents rounding: integer addition is exact, and no accumulator rounds anything. Option 2 assumes an even ledger: only Asha and Esha pay 2,400; the other three pay 1,800, 2,000 and 1,800. Option 3 reads the wrong column: 1,520 is the km column’s famous sum — the fee column is the one being walked here.',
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
            q: 'Write the threshold test that decides the senior cohort (age >= 30), walk it over the roster ages 34 · 28 · 41 · 25 · 31, and give the census: who is counted, who is not, and how many of each.',
            solution: [
              'Take the five pinned ages in roster order — Asha 34, Bala 28, Chetan 41, Divya 25, Esha 31 — with the condition a >= 30 asked once per member.',
              'So, Asha: 34 >= 30 is true — counted. Bala: 28 >= 30 is false — skipped.',
              'Now, Chetan: 41 >= 30 is true — counted. Divya: 25 >= 30 is false — skipped. Esha: 31 >= 30 is true, because >= includes the boundary — counted.',
              'Check the two arms against each other: the if arm holds Asha, Chetan and Esha — 3 of 5; the members the test rejects, Bala and Divya, are the else arm’s population — 2 of 5.',
              'Hence the census: 3 of 5 senior and 2 of 5 under thirty, and 3 + 2 = 5 — every member answers the question exactly once, the checkable law of a branch.',
            ],
            answer: 'The senior cohort: Asha (34), Chetan (41), Esha (31) — 3 of 5; under 30: Bala (28), Divya (25) — 2 of 5.',
          },
          {
            q: 'The clerk labels every member with String status = (km >= 300) ? "fit" : "training";. Walk the km column 412 · 265 · 388 · 154 · 301, give each member’s label, and give the census of the two labels.',
            solution: [
              'Take the condition first: km >= 300 — a boolean expression, so the ternary yields its first arm ("fit") when it is true and its second arm ("training") when it is false.',
              'So, Asha: 412 >= 300 is true — "fit". Bala: 265 >= 300 is false — "training", the pinned pair.',
              'Now, Chetan: 388 >= 300 is true — "fit". Divya: 154 >= 300 is false — "training".',
              'Check Esha, the boundary case: 301 >= 300 is true — "fit", by a single kilometre over the line.',
              'Hence the census: fit — Asha, Chetan, Esha (3 of 5); training — Bala, Divya (2 of 5); and 3 + 2 = 5 — the ternary chose an arm for every member in one expression.',
            ],
            answer: 'Asha fit · Bala training · Chetan fit · Divya training · Esha fit — 3 fit, 2 training.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the compound condition tier == ’G’ && km > 350 over all five members. For each member, say whether the right-hand side is evaluated at all; then give the census — how many members make the whole condition true, and how many times does the right-hand test actually run?',
            solution: [
              'Take the left side first, always: tier == ’G’ — a char comparison, honest for primitives — because && evaluates its left side before anything else can happen.',
              'So, Asha (G): the left side is true, so the right side RUNS — 412 > 350 is true, and the whole && is true.',
              'Now, Bala (T), Chetan (M) and Divya (T): the left side is false for each — the gate closes, the whole is already false, and their kilometres are never read: three members, zero right-hand evaluations.',
              'Check Esha (G): the left side is true, so the right side RUNS — 301 > 350 is false, and the whole is false: she passed the gate and failed the fitness.',
              'Hence the census: the whole is true for exactly one member — Asha — and the right-hand test ran exactly twice, for Asha and Esha, never at all for the other three.',
            ],
            answer: 'True for Asha alone (1 of 5); the right-hand side runs exactly twice — for Asha and Esha.',
            figures: [
              {
                caption: 'The && gate on the guides census: every member enters on the track; Bala, Chetan and Divya fall at gate 1 (tier is not G) and their km test never runs; Esha passes gate 1 but falls at gate 2 (301 is not above 350); only Asha (412) passes both gates.',
                svg: jav22GateSvg(),
              },
            ],
          },
          {
            q: 'The Rajgad walk comes in two dresses: a while version that checks the sky before setting out, and a do-while version that sets out before checking. The dawn sky is already bad — the condition is false at the start. How many trail segments does each version walk, and what does the difference teach about the two forms?',
            solution: [
              'Take the two shapes honestly: the while tests at the top — the gate is checked before every pass including the first; the do-while runs the body first and tests at the bottom.',
              'So, the while version: the condition is false before the first pass, the gate never opens, and the body runs zero times — 0 segments walked.',
              'Now, the do-while version: the body runs BEFORE any test — the club sets out — so one segment is walked; only then does the bottom test see the bad sky and end the loop.',
              'Check the guarantee: the do-while’s minimum is one execution of the body, by construction — the pinned body-first honesty — while the while’s minimum is zero.',
              'Hence: while walks 0 segments, do-while walks exactly 1 — and the lesson is the choice rule: use do-when the body must happen at least once (ask once, then re-ask), and while when zero passes is a legitimate outcome.',
            ],
            answer: 'The while walks 0 segments; the do-while walks exactly 1 — the test’s position decides, and that is each form’s guarantee.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The pair walk nests two classic for loops: the outer runs over the 5 members (Asha, Bala, Chetan, Divya, Esha), the inner over the 3 trails (Kalsubai, Harishchandragad, Rajgad), printing one line per pair. How many lines print, in what order, and which line number is Bala × Rajgad?',
            solution: [
              'Take the shape: for each member the inner loop walks all 3 trails before the outer loop advances — the row-major order, rows by members, columns by trails.',
              'So, the count: 5 members × 3 trails = 15 pairs = 15 lines — the inner body runs 15 times, the outer 5.',
              'Now, the order into Bala’s row: Asha’s three lines print first — Kalsubai (line 1), Harishchandragad (line 2), Rajgad (line 3) — then Bala × Kalsubai prints as line 4 and Bala × Harishchandragad as line 5.',
              'Check Bala × Rajgad: 3 lines complete Asha’s row, and Rajgad is Bala’s third trail — 3 + 3 = 6 — the 6th line printed.',
              'Hence: 15 lines in row-major order, and the highlighted pair sits at line 6 — the same nested shape that will carry lesson 2.4’s trips matrix, 3 trails by 2 years.',
            ],
            answer: '15 lines, row-major; Bala × Rajgad is line 6 — 3 + 3 = 6.',
            figures: [
              {
                caption: 'The nested walk as a grid: 5 member rows × 3 trail columns = 15 cells numbered in print order, row-major; the highlighted cell is Bala × Rajgad — line 6, because Asha’s 3 lines finish first and Rajgad is Bala’s 3rd trail.',
                svg: jav22GridSvg(),
              },
            ],
          },
          {
            q: 'A clerk sums the fee ledger with for (int i = 0; i <= 5; i++) { total = total + fees[i]; } over the 5-slot fee array (2,400 · 1,800 · 2,000 · 1,800 · 2,400), starting total at 0. What happens on the sixth pass, what is the honest fix, and what would the fixed loop print?',
            solution: [
              'Take the loop’s test honestly: i <= 5 lets the index reach 5 — but a 5-slot array offers exactly the indices 0 through 4, and index 5 is one past the end.',
              'So, the five honest passes run first: i = 0 through 4 read 2,400, 1,800, 2,000, 1,800, 2,400 — the total reaches 10,400 with all five fees absorbed.',
              'Now, the sixth pass: i = 5 still satisfies 5 <= 5, so the loop does not leave — it reads fees[5], and the array throws ArrayIndexOutOfBoundsException.',
              'Check the fix: stop at the last honest index — i < 5 — or, better, i < fees.length, the form that asks the array for its own size, which lesson 2.4 owns.',
              'Hence the fixed loop prints 10,400 — the pinned sum — and the trap’s price is now named: an off-by-one is not a wrong total, it is a crash that arrives after the total is already correct.',
            ],
            answer: 'The sixth pass reads fees[5] and throws ArrayIndexOutOfBoundsException; the fix is i < 5 (or i < fees.length); the fixed loop prints 10,400.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-jav23-a.ts
// ---------------------------------------------------------------------------

function jav23ChainSvg(): string {
  const stations = [
    { x: 70, w: 190, label: '.substring(0, 5)' },
    { x: 320, w: 190, label: '"Kalsu" + "bai"' },
    { x: 570, w: 200, label: '.toUpperCase()' },
  ]
  const outputs = [
    { x: 85, w: 160, label: 'Kalsu' },
    { x: 335, w: 160, label: 'Kalsubai' },
    { x: 585, w: 170, label: 'KALSUBAI' },
  ]
  const stationBoxes = stations
    .map(
      (s) =>
        `<rect x="${s.x}" y="190" width="${s.w}" height="38" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${s.x + s.w / 2}" y="213" text-anchor="middle" fill="#1e293b">${s.label}</text>`
    )
    .join('')
  const outputPlates = outputs
    .map(
      (o) =>
        `<rect x="${o.x}" y="280" width="${o.w}" height="36" rx="8" fill="#2563eb"/>` +
        `<text x="${o.x + o.w / 2}" y="303" text-anchor="middle" fill="#ffffff" font-size="14">${o.label}</text>`
    )
    .join('')
  const dropArrows = outputs
    .map(
      (o) =>
        `<line x1="${o.x + o.w / 2}" y1="230" x2="${o.x + o.w / 2}" y2="276" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>`
    )
    .join('')
  const flowArrows = [
    { x1: 260, x2: 316 },
    { x1: 510, x2: 566 },
  ]
    .map(
      (a) =>
        `<line x1="${a.x1}" y1="209" x2="${a.x2}" y2="209" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>`
    )
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 400" role="img" aria-label="The immutable chain: the original string Kalsubai passes through substring, concatenation and toUpperCase stations; each station returns a new string object; the original object never changes.">
  <defs>
    <marker id="jav23cArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="148" y="24" text-anchor="middle" fill="#64748b">the original object</text>
    <rect x="48" y="38" width="200" height="46" rx="8" fill="#1e293b"/>
    <text x="148" y="67" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <rect x="110" y="96" width="76" height="22" rx="6" fill="#d97706"/>
    <text x="148" y="112" text-anchor="middle" fill="#ffffff" font-size="12">immutable</text>
    <path d="M 238 88 C 290 130, 230 160, 180 186" fill="none" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>
    ${stationBoxes}
    ${flowArrows}
    ${dropArrows}
    ${outputPlates}
    <text x="415" y="334" text-anchor="middle" fill="#dc2626" font-size="12">same characters as the original — a different object</text>
    <line x1="60" y1="344" x2="790" y2="344" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="425" y="366" text-anchor="middle" fill="#64748b" font-size="12">each call returns a NEW String object — the original plate never changes</text>
  </g>
</svg>`
}

export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'The Contract: a String Never Changes',
  },
  {
    kind: 'para',
    text: 'The trek club runs on names. Chapter 1 pinned the three trails on its ledger — Kalsubai at 1,646 m, Harishchandragad at 1,422 m, Rajgad at 1,318 m — and every one of those names is a piece of text. In Java, text lives in the **String** class: a String object holds an ordered sequence of characters, and every quoted stretch of source text, like "Kalsubai", is such an object. The roster rides on strings too — Asha, Bala, Chetan, Divya, Esha — along with every line those programs have ever printed. Strings have been quietly carrying this entire book, and this is the lesson where the book finally inspects them.',
  },
  {
    kind: 'para',
    text: 'The inspection matters because strings are almost too convenient. They print, they join, they slice, they compare, and nothing ever visibly breaks — which is exactly how their discipline escapes notice. Underneath all that convenience sits a rule the language’s designers chose deliberately and enforced absolutely: an object of class String, once created, can never be changed. Not one character, not ever, not by any method in the class — and the class carries close to a hundred of them. The word for this property is *immutable*. This lesson has one mission: to make that contract impossible to unsee, because every classic string question on the AP CS A exam and the OCA register is this contract wearing a different disguise.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The immutability contract',
    text: 'An object of the class String is immutable: once created, none of its characters can ever be modified. Every String method that looks like a change — toUpperCase, substring, concat, replace — instead manufactures and returns a brand-new String object, and the object the method was called on comes away untouched. There is no editing method anywhere in the class; the contract has no exceptions.',
  },
  {
    kind: 'para',
    text: 'Seat 2.1 drew the two worlds, and strings live entirely in the second one. A primitive variable holds its value directly; a String variable is a *reference variable* — it holds the address of an object living on the heap, not the characters themselves. That split is what makes the contract coherent, because it separates two things a beginner tends to blur into one. The variable can be repointed, assigned a new address, as often as you like. The object it points at can never be edited. When a program appears to change a string, it is always the first event and never the second — and telling those two apart is the exact skill this lesson trains.',
  },
  {
    kind: 'para',
    text: 'So what does a programmer do when a string genuinely must be "updated"? You repoint the variable at a new object. Say the club wants its tallest peak’s name in capitals: take the variable holding "Kalsubai", call toUpperCase() on it, and assign the returned address back into the same variable. Only the assignment moves; the original object stands untouched on the heap, and a second object now exists beside it.',
  },
  {
    kind: 'algorithm',
    title: 'The reassignment — the only "change" there is',
    lines: [
      { code: 'String peak = "Kalsubai";', note: 'a literal — an object built from the source text' },
      { code: 'peak = peak.toUpperCase();', note: 'the call returns a NEW object; the assignment repoints peak' },
      { code: 'System.out.println(peak);', note: 'prints KALSUBAI' },
    ],
    note: 'The variable changed; no object did.',
  },
  {
    kind: 'table',
    head: ['Moment', 'What peak refers to'],
    rows: [
      ['before the call', 'the "Kalsubai" object'],
      ['after the call', 'the "KALSUBAI" object'],
      ['the "Kalsubai" object', 'untouched — the contract held'],
    ],
  },
  {
    kind: 'para',
    text: 'Read that table twice, because "changed" lives in it twice with two different meanings. The variable changed — it swapped one address for another. The objects did not — "Kalsubai" was never in any danger, and "KALSUBAI" was manufactured, not modified. This repoint-and-replace pattern is the honest way to speak of updating a string in Java, and the traps later in this lesson are all built from believing an edit happened when only a repoint did.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'String',
        def: 'the standard-library class whose objects hold ordered sequences of characters; all Java text lives in it.',
      },
      {
        term: 'immutable',
        def: 'the guarantee that an object’s contents can never be modified after creation; String carries this guarantee absolutely.',
      },
      {
        term: 'string literal',
        def: 'a quoted run of characters written directly in the source, like "Rajgad"; each literal is a String object.',
      },
      {
        term: 'reference variable',
        def: 'a variable that holds the address of an object on the heap rather than a value; every String variable is one.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Begin the work with a census the club already knows. The three trail names have three lengths, and the length() method counts them out: "Kalsubai" holds 8 characters, "Rajgad" holds 6, "Harishchandragad" holds 16. Those three numbers — 8, 6, 16 — are pinned in the club’s ledger, and they will carry every example in this lesson. It is worth printing them from an actual program before anything tests the contract, because a number you have watched a machine produce is a number you can defend on an exam.',
  },
  {
    kind: 'algorithm',
    title: 'The trail-name census',
    lines: [
      { code: 'String kalsubai = "Kalsubai";' },
      { code: 'String rajgad = "Rajgad";' },
      { code: 'String harishchandragad = "Harishchandragad";' },
      { code: 'System.out.println(kalsubai + " " + kalsubai.length());' },
      { code: 'System.out.println(rajgad + " " + rajgad.length());' },
      { code: 'System.out.println(harishchandragad + " " + harishchandragad.length());' },
    ],
    note: 'The + joins pieces of text into one output line — the census rides on it.',
  },
  {
    kind: 'table',
    head: ['Trail name', 'length()'],
    rows: [
      ['"Kalsubai"', '8'],
      ['"Rajgad"', '6'],
      ['"Harishchandragad"', '16'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the census the way the compiler does. Each quoted name is a literal, so each names a String object; each variable stores that object’s address; length() walks the object’s characters and reports the count — 8, 6, 16. Two small details earn exam points. First, length() is a method, written with parentheses; the .length you will meet on arrays in seat 2.4 is a field, written without them, and the asymmetry is a standing trick question. Second, nothing in this program attempts a change, so the contract has not yet been tested. The test comes next, and it is the whole lesson.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The C world’s editable text',
    text: 'Before Java, the working language of text was the C char array — a block of characters you could overwrite freely. That freedom bred a family of bugs with a name of their own: one function edits a string in place while a second pointer into the same block reads it mid-edit. Java’s designers priced that history and inverted the default — text became read-only, and the overwrite bug became unwritable. A C programmer feels the loss ("how do I change a character?"), but the loss is the feature: code that cannot edit what it did not build is code you can read without fear.',
  },
  {
    kind: 'heading',
    text: 'The Immutability Walk',
  },
  {
    kind: 'para',
    text: 'Here is the walk that gives the lesson its name. Take "Rajgad", call toUpperCase() on it, and print three lines: the original, the returned value, then the original again. The third line is the entire lesson in miniature. Predict all three before reading on — predict-the-output is this chapter’s signature discipline, both the AP and OCA registers lean on it, and strings are its favorite stage.',
  },
  {
    kind: 'algorithm',
    title: 'The Rajgad walk — call, catch, check',
    lines: [
      { code: 'String t = "Rajgad";' },
      { code: 'String u = t.toUpperCase();', note: 'the call RETURNS a new string — t itself cannot be edited' },
      { code: 'System.out.println(t);' },
      { code: 'System.out.println(u);' },
      { code: 'System.out.println(t);', note: 'the proof line — the original, printed again' },
    ],
  },
  {
    kind: 'table',
    head: ['Printed line', 'Output'],
    rows: [
      ['t — before anything else', 'Rajgad'],
      ['u — the caught return', 'RAJGAD'],
      ['t — after the call', 'Rajgad'],
    ],
  },
  {
    kind: 'para',
    text: 'The third line prints Rajgad, and that is the contract holding. When toUpperCase() ran, it did not reach into the object t refers to and overwrite letters — it could not, by design. It manufactured a brand-new object holding "RAJGAD" elsewhere on the heap and handed back the new object’s address; the declaration caught that address into u. Two objects now exist, "Rajgad" and "RAJGAD", and t and u hold one address each. Even the length is preserved — "RAJGAD" still counts 6 characters, because changing case swaps code units and never adds or removes one.',
  },
  {
    kind: 'para',
    text: 'The walk generalizes to every method the class owns. substring returns a new string; concat returns a new string; replace returns a new string; the + operator is a concatenation in disguise and returns a new string every time it runs. Picture each call as a station on a factory line: the original object slides in, is read, and slides out untouched, while a fresh object rolls off the side onto a rail of returns. No station in this factory owns editing machinery — the factory was built without any, on purpose, and the figure below draws the assembly line.',
  },
  {
    kind: 'figure',
    caption:
      'The immutable chain. The original "Kalsubai" object sits locked at the head of the line; substring(0, 5) returns the new object "Kalsu"; the + joins "Kalsu" and "bai" into a further new object that happens to spell "Kalsubai" again; toUpperCase returns "KALSUBAI". Three calls, four objects — the original plate never changed.',
    svg: jav23ChainSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure slowly, because its middle station hides the sharpest edge of the whole chapter. The join of "Kalsu" and "bai" spells "Kalsubai" — the same 8 characters as the original object at the head of the line — yet it is a different object, manufactured fresh by the +. Identical text, separate objects. That distinction is invisible to the eye and decisive to the == operator, and it detonates in the next section. For now, keep the picture: calls read the original, return the new, and the chain grows sideways off a locked plate.',
  },
  {
    kind: 'para',
    text: 'Notice the shape of every station: receiver.method(arguments). The receiver is read, a value comes back, and whoever catches the return owns it. That frame explains why a bare call can accomplish nothing. Writing city.toUpperCase(); on its own line addresses the object and runs the station — the new object really is manufactured — but the returned address falls uncaptured. Java does not warn you, because discarding a return value is perfectly legal; the fresh object is simply garbage almost at birth. The discipline this lesson drills: a String method’s result is a gift — assign it, print it, pass it to another method — or it is lost.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ignored return',
    text: 'A bare call changes nothing. Given String city = "pune"; followed by the lone statement city.toUpperCase();, a later println of city still prints pune, not PUNE. The call really ran, and the fresh "PUNE" object really was manufactured — but no variable caught the returned address, so city still refers to the original. Discarding a return value is legal, so the compiler stays silent: the bug is invisible to the tools and obvious only to someone who knows the contract.',
  },
  {
    kind: 'para',
    text: 'The + operator earns its own paragraph because it is the only operator Java ever overloaded for programmer-facing work. Chapter 1’s ledger recorded the bet: + between numbers adds; + with a String on either side joins the two into one; and Java permits no other operator overloading anywhere in the language — the designers shut that door on purpose and opened exactly this one window. The club’s tallest peak can even be spelled by the machine itself: join "Kalsu" with "bai" and out comes "Kalsubai", all 8 characters of it. But this lesson’s law rides even here: at runtime, the + manufactures a new object and never edits its operands.',
  },
  {
    kind: 'algorithm',
    title: 'The concat chain — the sanctioned overload',
    lines: [
      { code: 'String first = "Kalsu";' },
      { code: 'String second = "bai";' },
      { code: 'String full = first + second;', note: 'the one sanctioned overload — at runtime it manufactures a new object' },
      { code: 'System.out.println(full);' },
      { code: 'System.out.println(full.length());' },
    ],
  },
  {
    kind: 'table',
    head: ['Expression', 'Value'],
    rows: [
      ['first + second', '"Kalsubai"'],
      ['full.length()', '8'],
    ],
  },
  {
    kind: 'para',
    text: 'Why would a language choose a rule so inconvenient? Because immutability is not a limitation bolted onto strings — it is a design bet, placed on purpose, and it pays three separate dividends: a pool of shared literals, aliasing without fear, and hash codes computed once. It also carries one honest price: assembling a string piece by piece inside a loop manufactures throwaway objects by the handful. The next section cashes the dividends and names the trap that rides along with the first one — the equality trap that has caught a generation of candidates — and the final section pays the price honestly and introduces the class built to avoid it.',
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-jav23-b.ts
// ---------------------------------------------------------------------------

function jav23PoolSvg(): string {
  const vars = [
    { y: 56, name: 'String a', decl: '= "Kalsubai"' },
    { y: 170, name: 'String b', decl: '= "Kalsubai"' },
    { y: 280, name: 'String c', decl: '= new String("Kalsubai")' },
  ]
  const varBoxes = vars
    .map(
      (v) =>
        `<rect x="40" y="${v.y}" width="176" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="128" y="${v.y + 21}" text-anchor="middle" fill="#1e293b">${v.name}</text>` +
        `<text x="128" y="${v.y + 39}" text-anchor="middle" fill="#334155" font-size="12">${v.decl}</text>`
    )
    .join('')
  const verdicts = [
    { y: 360, text: 'a == b → true — one pooled object, two references', color: '#059669' },
    { y: 380, text: 'a == c → false — the heap copy is a second object', color: '#dc2626' },
    { y: 400, text: 'a.equals(c) → true — equals compares the 8 characters', color: '#059669' },
    { y: 420, text: '"kalsubai".equalsIgnoreCase("Kalsubai") → true — case forgiven', color: '#059669' },
  ]
  const verdictLines = verdicts
    .map((v) => `<text x="70" y="${v.y}" fill="${v.color}">${v.text}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 444" role="img" aria-label="The pool plate: the variables a and b both point at one interned Kalsubai object in the string pool; the variable c points at a separate heap object made by new String; the verdicts read a equals equals b true, a equals equals c false, a equals c true, and equalsIgnoreCase true.">
  <defs>
    <marker id="jav23pArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/>
    </marker>
    <marker id="jav23pArr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="420" y="26" text-anchor="middle" fill="#64748b">the string pool and the equality trap</text>
    ${varBoxes}
    <rect x="250" y="50" width="250" height="120" rx="12" fill="none" stroke="#2563eb" stroke-width="2"/>
    <text x="375" y="72" text-anchor="middle" fill="#2563eb">the string pool</text>
    <rect x="285" y="84" width="180" height="44" rx="8" fill="#1e293b"/>
    <text x="375" y="111" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <text x="375" y="156" text-anchor="middle" fill="#64748b" font-size="12">interned literal — ONE object</text>
    <line x1="216" y1="80" x2="281" y2="100" stroke="#059669" stroke-width="1.8" marker-end="url(#jav23pArr)"/>
    <line x1="216" y1="194" x2="281" y2="118" stroke="#059669" stroke-width="1.8" marker-end="url(#jav23pArr)"/>
    <rect x="560" y="276" width="200" height="44" rx="8" fill="#dc2626"/>
    <text x="660" y="303" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <text x="660" y="266" text-anchor="middle" fill="#dc2626" font-size="12">new String — never interned</text>
    <line x1="216" y1="304" x2="556" y2="298" stroke="#64748b" stroke-width="1.8" marker-end="url(#jav23pArr2)"/>
    <rect x="48" y="340" width="744" height="92" rx="8" fill="#e2e8f0"/>
    ${verdictLines}
  </g>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'para',
    text: 'The last section ended on the natural complaint: if strings never change, how is anything ever built? The answer begins by asking why the designers accepted the inconvenience. Strings in real programs are mostly read, compared, and passed around — the club prints its ledger far more often than it renames a trail — and for a thing that is mostly read, being unchangeable is nearly free. For the rarer job of assembly, the language simply provides a different tool, and that tool is section five’s story. The bet, in one line: make strings immutable, and buy three dividends with the change you no longer need to fear.',
  },
  {
    kind: 'list',
    items: [
      '**The pool can exist** — literals that never change can be shared: one "Kalsubai" object serves every place the name is written.',
      '**Aliasing is safe** — a hundred variables may point at one string, and not one of them can spoil it for the others.',
      '**Hash codes cache** — a value that cannot change can have its hash code computed once and remembered for life.',
    ],
  },
  {
    kind: 'para',
    text: 'The first dividend is the deepest. A string literal is pinned in the source text — the compiler sees every "Kalsubai" the program will ever contain — and because the object it names can never change, identical literals can be manufactured once and shared. Java does exactly this: literals are *interned*, a term that means pooled and reused. Write the literal "Kalsubai" in a hundred places and one object serves all hundred, because no place can damage it. The club’s ledger prints the trail names in half its programs; interning means that memory is paid for once, not per program, not per line.',
  },
  {
    kind: 'para',
    text: 'The second dividend is aliasing without fear. To *alias* is to hold a second reference to the same object, and with editable objects aliasing is a hazard: two references, one edit, one surprised reader. With immutable objects the hazard is unwritable. If the club hands the string "Kalsubai" to a method, the method may read it, copy it, shout it to the console — but it cannot modify it, so the caller’s string is guaranteed to come back exactly as it went in. That guarantee is why passing strings through a large program is safe by default, and it is the same guarantee that legalizes the pool in the first place: the pool is just aliasing with the compiler doing the aliasing.',
  },
  {
    kind: 'para',
    text: 'The third dividend is efficiency of a quieter kind. A *hash code* is a number derived from an object’s contents, used to file objects into hash tables — the machinery arrives properly with the collections, and chapter 3 will prove equals and hashCode inseparable. Take the arithmetic point now: a hash code is computed from the characters, so for an editable object it would have to be recomputed after every edit. A String cannot be edited, so its hash code can be computed once, cached, and reused for the object’s whole life — and the String class does precisely that. Immutability turned a recurring cost into a one-time cost.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bet’s ledger',
    text: 'Immutability is a trade, not a virtue. What was sold: in-place editing, which real programs rarely do to text. What was bought: a pool of shared literals, aliasing without fear, and hash codes that cache. What it cost: assembly — building a string piece by piece now means manufacturing a chain of new objects, each slightly more complete than the last, with the early ones thrown away. The cost is real, it is priced in section five, and it is the single reason the StringBuilder class exists.',
  },
  {
    kind: 'para',
    text: 'Hold that cost in view for one paragraph, because it is the thread connecting this lesson’s two halves. The + operator manufactures a new object per runtime join — you watched "Kalsu" + "bai" leave a brand-new "Kalsubai" on the heap. One join is nothing. A program that joins inside a loop, pass after pass, manufactures a string object per pass and discards the previous one each time. The garbage collector reclaims every discard — Java has no leak here, only churn — but the churn is wasted work. First, though, the trap: the pool’s first dividend has a sting in its tail, and the sting has a name.',
  },
  {
    kind: 'heading',
    text: 'The Pool and the Equality Trap',
  },
  {
    kind: 'para',
    text: 'The sting is this: **== does not compare strings — it compares references**. The == operator asks "do these two variables hold the same address?" and never looks at characters at all. Because literals are interned, two variables both assigned the literal "Kalsubai" hold the same address, so == between them happens to return true. That accident is the bait: the test seems to work, so the programmer keeps using it — until one day one side of the comparison is not a literal, the addresses differ, and the program is suddenly, inexplicably wrong.',
  },
  {
    kind: 'para',
    text: 'Force the accident on demand with the new operator. The expression new String("Kalsubai") deliberately manufactures a fresh copy of the text on the heap, outside the pool — **new String never interns**. The copy holds exactly the same 8 characters, in exactly the same order, and it is still a different object at a different address. Now the two tests genuinely disagree: == says false, because the addresses differ; equals says true, because the characters match. Every string question on an exam is, at bottom, asking which of those two questions you think you are asking.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'string pool',
        def: 'the region where the runtime keeps interned literals; identical literals are one shared object inside it.',
      },
      {
        term: 'interning',
        def: 'the act of placing a string into the pool so it can be shared; literals are interned automatically, results of runtime operations are not.',
      },
      {
        term: '== (reference equality)',
        def: 'the operator that compares stored addresses; on strings it asks "same object?", never "same characters?".',
      },
      {
        term: 'equals (content equality)',
        def: 'the String method that compares characters in order; it asks "same text?" and is the correct test for string content.',
      },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The pool program — three variables, two objects',
    lines: [
      { code: 'String a = "Kalsubai";', note: 'a literal — interned, one pooled object' },
      { code: 'String b = "Kalsubai";', note: 'the SAME pooled object — the pool reuses it' },
      { code: 'String c = new String("Kalsubai");', note: 'a deliberate heap copy — new String never interns' },
      { code: 'System.out.println(a == b);' },
      { code: 'System.out.println(a == c);' },
      { code: 'System.out.println(a.equals(c));' },
      { code: 'System.out.println("kalsubai".equalsIgnoreCase(a));' },
    ],
  },
  {
    kind: 'table',
    head: ['Test', 'Verdict', 'Why'],
    rows: [
      ['a == b', 'true', 'both variables hold the ONE pooled object’s address'],
      ['a == c', 'false', 'c holds a separate heap copy — a second object'],
      ['a.equals(c)', 'true', 'equals compares characters — the same 8 in both objects'],
      ['"kalsubai".equalsIgnoreCase(a)', 'true', 'case forgiven — the characters otherwise match'],
    ],
  },
  {
    kind: 'figure',
    caption:
      'The pool plate. The variables a and b both point at the single interned "Kalsubai" object in the string pool; the variable c points at the separate heap copy made by new String("Kalsubai"). Verdicts: a == b true — one object, two references; a == c false — two objects; a.equals(c) true — identical characters; equalsIgnoreCase true — case forgiven.',
    svg: jav23PoolSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the plate left to right. Two arrows, a and b, converge on one dark plate inside the pool — that single object is what interning bought, and it is why a == b is true: the operator found the same address in both variables. The third arrow, c, ends at a separate plate on the heap — a real, separate object with a real, separate address — and == compares that address against the pooled one and reports false. Nothing about the text differs; the two plates hold identical characters. The bottom panel is the resolution: equals compares what is written on the plates, == compares which plate you are pointing at, and only one of those is ever the question you meant to ask.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The trap walked: a runtime join in the pool',
    steps: [
      'Take the two variables from the concat chain — first holds "Kalsu" and second holds "bai" — and join them at runtime into a third: d = first + second.',
      'So, the + manufactures a brand-new object holding the 8 characters "Kalsubai" — the same text as the pooled literal, at a fresh address, because only literals are interned and this object was built, not written.',
      'Now, ask the two questions: d == "Kalsubai" compares the fresh object’s address against the pooled literal’s address — different objects, so false; d.equals("Kalsubai") compares the characters — 8 against 8, in order, so true.',
      'Check the count: "Kalsubai" has length 8 by the census, and d spells the same 8 characters, so the equals verdict could not have gone the other way.',
      'Hence the classic pattern every AP and OCA candidate must walk without flinching: literal == literal is true, runtime-built == literal is false, and equals is true whenever the characters match — content and address are different questions.',
    ],
    answer: 'd == "Kalsubai" is false and d.equals("Kalsubai") is true — the runtime join built a new object, and only equals compares text.',
  },
  {
    kind: 'para',
    text: 'Content equality has a case-forgiving sibling. The method equalsIgnoreCase compares characters while ignoring upper and lower case, so "kalsubai".equalsIgnoreCase("Kalsubai") is true — the same peak name typed two different ways. Why does plain equals refuse? Because of what seat 2.1 established: every char is a UTF-16 code unit, a number you can see — the tier letters G, T, and M sit at codes 71, 84, and 77 — and an upper-case letter and its lower-case twin are two different numbers. Strict equals compares the numbers; equalsIgnoreCase folds the case before comparing. That is exactly what the club’s ledger wants when a member may type a trail name either way and the trail must still be found.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never == for content',
    text: 'The bug == writes is the worst kind: intermittent. A program that compares two literals with == works — the pool hands both the same object, the test passes, the code ships. Later, a maintenance edit rebuilds one side at runtime — a join, a substring, a value read from input — and the same line, unchanged, now fails. Nothing in the failing line looks different; the program passed on Monday and broke on Friday. The rule is absolute: equals for characters, == never, unless you genuinely mean "the very same object", which on strings you almost never do.',
  },
  {
    kind: 'para',
    text: 'One footnote explains most of the trap’s survivors. When every operand of a + expression is a literal — "Kalsu" + "bai" written directly, no variables — the compiler is allowed to fold the join at compile time into a single pooled literal, so such an expression can even pass == against its own spelling. That gift belongs to the compiler, not to the language: it is why "seemed to work" and "is guaranteed" are different claims. The moment any operand is a runtime value — a variable, a substring result, text read from input — the join happens on the heap at run time, and == goes false. Exam questions are built from the runtime case precisely because it separates people who know the pool from people who got lucky.',
  },
  {
    kind: 'para',
    text: 'This section’s question is the most reliable string question on both the AP CS A strings unit and the OCA register, and its shape never changes: declare three or four variables — two literal, one built, one copied with new — then print a chain of == and equals verdicts. The walk is always the same three checks per test: which side is a literal, was the other side built at runtime, and which operator is asking. Answer those three and the printed booleans assemble themselves. The next section turns from comparing strings to reading them — the method census on the trail names, where the club’s data finally gets sliced.',
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-jav23-c.ts
// ---------------------------------------------------------------------------

function jav23IndexSvg(): string {
  const chars = 'Harishchandragad'.split('')
  const x0 = 40
  const cw = 48
  const top = 90
  const cells = chars
    .map((ch, i) => {
      const x = x0 + i * cw
      const inWindow = i < 10
      const fill = inWindow ? '#2563eb' : '#e2e8f0'
      const color = inWindow ? '#ffffff' : '#1e293b'
      return (
        `<rect x="${x}" y="${top}" width="${cw}" height="50" fill="${fill}" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${x + cw / 2}" y="${top + 31}" text-anchor="middle" fill="${color}" font-size="14">${ch}</text>` +
        `<text x="${x + cw / 2}" y="${top + 68}" text-anchor="middle" fill="#64748b" font-size="12">${i}</text>`
      )
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 300" role="img" aria-label="The substring index line: the sixteen characters of Harishchandragad drawn as indexed cells zero through fifteen; the shaded window from index zero inclusive to ten exclusive marks substring zero comma ten giving Harishchan; the bracket above marks indexOf chandra returning six; index ten is the exclusive end.">
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="430" y="30" text-anchor="middle" fill="#64748b">the index line — "Harishchandragad", valid indices 0…15</text>
    <line x1="328" y1="74" x2="664" y2="74" stroke="#7c3aed" stroke-width="2"/>
    <line x1="328" y1="74" x2="328" y2="82" stroke="#7c3aed" stroke-width="2"/>
    <line x1="664" y1="74" x2="664" y2="82" stroke="#7c3aed" stroke-width="2"/>
    <text x="496" y="64" text-anchor="middle" fill="#7c3aed">indexOf("chandra") → 6</text>
    ${cells}
    <line x1="520" y1="90" x2="520" y2="186" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="40" y1="196" x2="520" y2="196" stroke="#2563eb" stroke-width="2"/>
    <line x1="40" y1="196" x2="40" y2="188" stroke="#2563eb" stroke-width="2"/>
    <line x1="520" y1="196" x2="520" y2="188" stroke="#2563eb" stroke-width="2"/>
    <text x="280" y="218" text-anchor="middle" fill="#2563eb">substring(0, 10) → "Harishchan"</text>
    <text x="648" y="218" text-anchor="middle" fill="#dc2626" font-size="12">index 10 — the exclusive end</text>
    <text x="430" y="258" text-anchor="middle" fill="#1e293b">the window law: substring(a, b) copies indices a through b - 1 — length b - a</text>
    <text x="430" y="282" text-anchor="middle" fill="#64748b" font-size="12">the name runs 0…15 — 16 characters; the shaded window holds 10 of them</text>
  </g>
</svg>`
}

function jav23BuilderSvg(): string {
  const segs = [
    { y: 56, fill: '#2563eb', label: 'append "Kalsubai" → 8 chars' },
    { y: 102, fill: '#7c3aed', label: 'append ", " → 10 chars' },
    { y: 148, fill: '#2563eb', label: 'append "Rajgad" → 16 chars' },
    { y: 194, fill: '#7c3aed', label: 'append ", " → 18 chars' },
    { y: 240, fill: '#2563eb', label: 'append "Harishchandragad" → 34' },
  ]
  const segments = segs
    .map(
      (s) =>
        `<rect x="74" y="${s.y}" width="252" height="42" rx="6" fill="${s.fill}"/>` +
        `<text x="200" y="${s.y + 26}" text-anchor="middle" fill="#ffffff" font-size="12">${s.label}</text>`
    )
    .join('')
  const cars = [
    { name: 't1', count: '8 chars' },
    { name: 't2', count: '10 chars' },
    { name: 't3', count: '16 chars' },
    { name: 't4', count: '18 chars' },
    { name: 't5', count: '34 chars' },
  ]
  const railCars = cars
    .map((c, i) => {
      const x = 424 + i * 74
      return (
        `<rect x="${x}" y="178" width="68" height="40" rx="6" fill="#64748b"/>` +
        `<text x="${x + 34}" y="195" text-anchor="middle" fill="#ffffff" font-size="13">${c.name}</text>` +
        `<text x="${x + 34}" y="212" text-anchor="middle" fill="#ffffff" font-size="12">${c.count}</text>`
      )
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 344" role="img" aria-label="The builder versus the concat loop: on the left one StringBuilder grows through five appends reaching 34 characters; on the right the naive plus loop discarded five temporary strings t1 through t5 onto the garbage rail, with t6 the surviving 34-character banner.">
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="200" y="30" text-anchor="middle" fill="#2563eb">ONE StringBuilder — 5 appends</text>
    <rect x="60" y="44" width="280" height="248" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    ${segments}
    <text x="200" y="316" text-anchor="middle" fill="#1e293b">toString() → the 34-char banner</text>
    <text x="610" y="30" text-anchor="middle" fill="#dc2626">the naive + loop — five discarded temporaries</text>
    <line x1="416" y1="198" x2="800" y2="198" stroke="#94a3b8" stroke-width="1.5"/>
    ${railCars}
    <text x="608" y="244" text-anchor="middle" fill="#64748b" font-size="12">the garbage collector’s rail — five temporaries ride it</text>
    <rect x="505" y="262" width="240" height="40" rx="8" fill="#059669"/>
    <text x="625" y="287" text-anchor="middle" fill="#ffffff">t6 — the banner, kept</text>
    <text x="625" y="328" text-anchor="middle" fill="#64748b" font-size="12">same 34 characters as t5 — a different object</text>
  </g>
</svg>`
}

function jav23TrapSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380" role="img" aria-label="The ignored return trap: the variable label points at the original string kalsubai, which is still intact; the call to toUpperCase returns the new string KALSUBAI, but nobody catches the return, so the new object falls discarded into the garbage zone while label still reads the original.">
  <defs>
    <marker id="jav23tArrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/>
    </marker>
    <marker id="jav23tArrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
    <marker id="jav23tArrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="410" y="26" text-anchor="middle" fill="#64748b">the ignored return — the mutation that never happened</text>
    <rect x="50" y="60" width="110" height="36" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="105" y="83" text-anchor="middle" fill="#1e293b">label</text>
    <line x1="160" y1="78" x2="246" y2="78" stroke="#059669" stroke-width="1.8" marker-end="url(#jav23tArrG)"/>
    <rect x="250" y="54" width="170" height="44" rx="8" fill="#1e293b"/>
    <text x="335" y="81" text-anchor="middle" fill="#ffffff" font-size="14">kalsubai</text>
    <text x="335" y="118" text-anchor="middle" fill="#059669" font-size="12">the original — still intact</text>
    <rect x="480" y="58" width="230" height="40" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="595" y="83" text-anchor="middle" fill="#1e293b">label.toUpperCase()</text>
    <line x1="420" y1="76" x2="476" y2="78" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23tArrB)"/>
    <line x1="595" y1="98" x2="595" y2="156" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23tArrB)"/>
    <text x="700" y="132" text-anchor="middle" fill="#2563eb" font-size="12">returns a new object</text>
    <rect x="500" y="160" width="190" height="44" rx="8" fill="#2563eb"/>
    <text x="595" y="187" text-anchor="middle" fill="#ffffff" font-size="14">KALSUBAI</text>
    <line x1="595" y1="204" x2="595" y2="256" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#jav23tArrR)"/>
    <text x="610" y="232" fill="#dc2626" font-size="12">nobody catches the return</text>
    <rect x="460" y="260" width="270" height="54" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="595" y="284" text-anchor="middle" fill="#dc2626">discarded — garbage collected</text>
    <text x="595" y="304" text-anchor="middle" fill="#dc2626" font-size="12">the fresh "KALSUBAI" is lost</text>
    <text x="410" y="352" text-anchor="middle" fill="#1e293b">println(label) still reads the original — it prints kalsubai, 8 characters</text>
  </g>
</svg>`
}

export const blocks23c: Block[] = [
  {
    kind: 'heading',
    text: 'The Method Census on the Trail Names',
  },
  {
    kind: 'para',
    text: 'Comparing strings is half the discipline; reading them is the other half. The AP CS A curriculum keeps a short list of String methods — length, charAt, substring, indexOf, and the comparison family — and this section walks the reading half on the club’s pinned names, because a method learned on a string you already know is a method you can predict on an exam string you have never seen. The census then adds the two bridges that connect text to arithmetic: parsing, which reads digits out of a string into an int, and formatting, which writes numbers back into text. Those two make the ledger possible — the stored "412" becomes Asha’s 412 km, and the mean 304.0 becomes a printed "304.00".',
  },
  {
    kind: 'algorithm',
    title: 'The ends of the name — charAt',
    lines: [
      { code: 'String t = "Kalsubai";' },
      { code: 'System.out.println(t.charAt(0));', note: 'K — index 0, the first character' },
      { code: 'System.out.println(t.charAt(7));', note: 'i — index 7, the last of eight' },
      { code: 'System.out.println(t.length());', note: '8 — the count that makes 7 the last legal index' },
    ],
  },
  {
    kind: 'table',
    head: ['Call on "Kalsubai"', 'Returns'],
    rows: [
      ['charAt(0)', 'K'],
      ['charAt(7)', 'i'],
      ['length()', '8'],
    ],
  },
  {
    kind: 'para',
    text: 'The index law rides under charAt and under everything else in the census: string positions count from 0, so a string of length 8 has valid indices 0 through 7 — the first character at 0, the last at length() − 1, and index 8 out of bounds entirely, an error the exam loves to offer as a distractor. What charAt returns is a char — one UTF-16 code unit, a number you can see, exactly as seat 2.1 showed with the tier codes. The two ends of "Kalsubai" are K at index 0 and i at index 7, and those two calls are the whole idea: hand the method an index, receive the character standing there.',
  },
  {
    kind: 'para',
    text: 'The roster deserves the same treatment, because member names are the club’s other strings. Run length() down the five names and the census reads 4, 4, 6, 5, 4 — Asha, Bala, Chetan, Divya, Esha. Three members share the 4-character length, Chetan’s name runs 6, and Divya’s runs 5. The census teaches two warnings in one table: equal lengths do not mean equal strings, just as — in the last section — equal strings did not mean equal objects. On strings, the question you ask determines the answer you get.',
  },
  {
    kind: 'table',
    head: ['Member', 'Name', 'length()'],
    rows: [
      ['Asha', '"Asha"', '4'],
      ['Bala', '"Bala"', '4'],
      ['Chetan', '"Chetan"', '6'],
      ['Divya', '"Divya"', '5'],
      ['Esha', '"Esha"', '4'],
    ],
  },
  {
    kind: 'para',
    text: '**substring is the census’s sharpest tool and its sharpest trap**. The call s.substring(a, b) copies the characters at indices a through b − 1 — begin inclusive, end exclusive, and the end is the first position *not* copied. On the fort name, "Harishchandragad".substring(0, 10) copies indices 0 through 9 and yields "Harishchan" — 10 characters, and the 10 came from the endpoints alone, as the derivation below proves once and for all.',
  },
  {
    kind: 'derivation',
    title: 'The window-length law',
    statement:
      'For any string, the call s.substring(a, b) copies the characters at indices a through b − 1 — never the character at index b itself.',
    steps: [
      {
        label: 'Mark the copy range',
        formula: 'a,\\ a + 1,\\ \\ldots,\\ b - 1',
        explanation:
          'The copy begins at index a, which is included, and stops one short of b, which is excluded — b is the first position not wanted.',
      },
      {
        label: 'Count the copied indices',
        formula: '(b - 1) - a + 1 = b - a',
        explanation:
          'The integers from a up to b − 1 number exactly b − a values, and that count is the length of every substring window.',
      },
      {
        label: 'Check on the fort name',
        formula: '10 - 0 = 10',
        explanation:
          'substring(0, 10) on "Harishchandragad" yields "Harishchan", which the census can verify is exactly 10 characters.',
      },
    ],
    result: 'Every window s.substring(a, b) has length $b - a$ — the endpoints do the arithmetic for you.',
  },
  {
    kind: 'para',
    text: 'indexOf answers the complementary question — not "what stands at index i" but "where does this text begin". The call scans left to right for the first place its argument appears as a run of consecutive characters and returns that start index; if the text never appears, it returns −1. On the fort name, indexOf("chandra") returns 6, because the letters c h a n d r a occupy indices 6 through 12 — the fort inside the name, sitting exactly where substring(6, 13) would cut it out.',
  },
  {
    kind: 'figure',
    caption:
      'The substring index line. The 16 characters of "Harishchandragad" sit in indexed cells 0 through 15; the shaded window [0, 10) marks substring(0, 10) → "Harishchan"; the bracket above marks indexOf("chandra") → 6, the run occupying indices 6 through 12; index 10 is drawn as the exclusive end — the first position not copied.',
    svg: jav23IndexSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Reading the window law on the index line',
    steps: [
      'Take the fort name "Harishchandragad" — 16 characters, so its valid indices run 0 through 15, and every window must end at or before 16.',
      'So, substring(0, 10) copies indices 0 through 9 — H a r i s h c h a n — the 10 characters "Harishchan", with index 10’s d the first position excluded.',
      'Now, locate the inner fort: indexOf("chandra") returns 6, so the run c h a n d r a occupies indices 6 through 12.',
      'Check the second window against the same law: substring(6, 13) copies indices 6 through 12 — exactly the located run — and its length is $13 - 6 = 7$, the window-length law holding on a window the finder chose.',
      'Hence both windows read off one index line: "Harishchan" from [0, 10), "chandra" from [6, 13), and the arithmetic never once needed counting past the endpoints.',
    ],
    answer:
      'substring(0, 10) gives "Harishchan"; "chandra" begins at 6 and fills [6, 13) — length 13 − 6 = 7.',
  },
  {
    kind: 'para',
    text: 'Between reading and writing text lies the ledger’s real job: turning text into numbers and numbers back into text. The parse walk uses Integer.parseInt, which reads the digits out of a string and produces the corresponding int. The club’s ledger stores Asha’s distance as the string "412"; Integer.parseInt("412") produces the int 412 — the very value that anchors the km array {412, 265, 388, 154, 301}. The method is strict: it accepts an optional sign and then digits, nothing else, and a string like "412 km" is refused with a **NumberFormatException**. The risk has a name because the exam prices it.',
  },
  {
    kind: 'algorithm',
    title: 'The parse walk — text into arithmetic',
    lines: [
      { code: 'String ledger = "412";', note: 'text — Asha’s distance as the ledger stores it' },
      { code: 'int kmAsha = Integer.parseInt(ledger);', note: 'the digits become the int 412' },
      { code: 'System.out.println(kmAsha);', note: '412 — now a number, free to join arithmetic' },
      { code: 'System.out.println(Integer.parseInt("41" + "2"));', note: 'the + builds "412" first, then parses 412 — join, then parse' },
    ],
  },
  {
    kind: 'table',
    head: ['Expression', 'Result'],
    rows: [
      ['Integer.parseInt("412")', 'the int 412'],
      ['Integer.parseInt("41" + "2")', 'the int 412'],
      ['Integer.parseInt("412 km")', 'NumberFormatException — parsing is strict'],
    ],
  },
  {
    kind: 'para',
    text: 'The format walk runs the bridge the other way. String.format takes a pattern holding **format specifiers** and fills in the values: %s takes a string, %d an integer, and %.2f a floating-point value forced to two digits after the point. So String.format("%s %d", "km", 412) builds the text "km 412", and String.format("%.2f", 1520.0 / 5) builds "304.00" — the club mean of 304.0 dressed for the ledger. The printf method you met in chapter 1 is format’s stream cousin: printf writes the finished text straight to the console while format returns it as a string, and both speak the identical specifier language.',
  },
  {
    kind: 'algorithm',
    title: 'The format walk — arithmetic back into text',
    lines: [
      { code: 'String line = String.format("%s %d", "km", 412);', note: '%s takes a string, %d an integer — "km 412"' },
      { code: 'System.out.println(line);' },
      { code: 'double mean = 1520.0 / 5;', note: 'the km mean — 1,520 over 5 members, 304.0' },
      { code: 'System.out.println(String.format("%.2f", mean));', note: 'two digits after the point — 304.00' },
      { code: 'System.out.printf("%s %d%n", "km", kmAsha);', note: 'printf, the stream cousin — prints km 412 on its own line' },
    ],
  },
  {
    kind: 'table',
    head: ['Expression', 'Result'],
    rows: [
      ['String.format("%s %d", "km", 412)', '"km 412"'],
      ['String.format("%.2f", 1520.0 / 5)', '"304.00"'],
      ['printf("%s %d%n", "km", 412)', 'km 412 — written to the console'],
    ],
  },
  {
    kind: 'para',
    text: 'Parse and format are inverses in spirit and the two ends of every honest ledger. The club reads distances as text, parses them into arithmetic where the sum 1,520 and the mean 304.0 live, then formats the results back into lines fit to print. Notice the discipline holding even here: parseInt and format never touched a string — they read one and built another. That is the immutability contract surviving its busiest section, and it is why the census could run every method on the same three names from start to finish.',
  },
  {
    kind: 'heading',
    text: 'The Builder, and When to Reach for It',
  },
  {
    kind: 'para',
    text: 'Now the bill from the design bet comes due. The club wants a banner joining the three trail names with a separator: "Kalsubai, Rajgad, Harishchandragad" — 34 characters, as the census arithmetic confirms (8 + 2 + 6 + 2 + 16). Built with + inside a loop, the banner would cost a fresh object per pass: each join manufactures a slightly longer string, and the previous one becomes garbage the moment the variable is repointed. The churn is the immutability price — not a leak, because the garbage collector reclaims every discard — but a program assembling text this way in a hot loop pays for objects it never keeps.',
  },
  {
    kind: 'algorithm',
    title: 'The builder loop — five appends, one object',
    lines: [
      { code: 'String[] trails = { "Kalsubai", "Rajgad", "Harishchandragad" };', note: 'an array of String — references, seat 2.4’s world' },
      { code: 'StringBuilder b = new StringBuilder();', note: 'ONE builder, empty' },
      { code: 'for (int i = 0; i < trails.length; i++) {' },
      { code: '    if (i > 0) {', note: 'no separator before the first name' },
      { code: '        b.append(", ");', note: 'appends 2 and 4 — the separators' },
      { code: '    }' },
      { code: '    b.append(trails[i]);', note: 'appends 1, 3, 5 — the names' },
      { code: '}' },
      { code: 'String banner = b.toString();', note: 'the finished 34-character banner' },
      { code: 'System.out.println(banner);' },
    ],
  },
  {
    kind: 'table',
    head: ['Append', 'Piece', 'Builder now holds'],
    rows: [
      ['1', '"Kalsubai"', '8 characters'],
      ['2', '", "', '10 characters'],
      ['3', '"Rajgad"', '16 characters'],
      ['4', '", "', '18 characters'],
      ['5', '"Harishchandragad"', '34 characters'],
    ],
  },
  {
    kind: 'para',
    text: 'The **StringBuilder** class is the builder bet’s answer. A builder is a mutable character workshop: append adds characters to the end of the one object, in place, and toString at the end hands back a finished String. The walk above runs five appends — name, separator, name, separator, name — on ONE object that grows from empty to 34 characters without ever manufacturing an intermediate string. The final toString builds exactly one String, the banner itself. Total objects on the assembly path: one builder plus one finished string.',
  },
  {
    kind: 'para',
    text: 'Set the naive version beside it and count honestly — the count is the whole argument. The loop below joins with + instead of the builder, using seat 2.2’s ternary to pick the separator: ", " between names, the empty string after the last. Read the code first, then walk the table line by line, because every row is one runtime join and every join manufactures a fresh object.',
  },
  {
    kind: 'algorithm',
    title: 'The naive join — the price paid in objects',
    lines: [
      { code: 'String card = "";', note: 'start from the empty string' },
      { code: 'for (int i = 0; i < trails.length; i++) {' },
      {
        code: '    card = card + trails[i] + (i < trails.length - 1 ? ", " : "");',
        note: 'a ternary picks the separator — the last pass appends the empty string',
      },
      { code: '}' },
      { code: 'System.out.println(card);', note: 'the same 34 characters — but six fresh objects were manufactured to get here' },
    ],
  },
  {
    kind: 'table',
    head: ['Runtime step', 'Fresh object manufactured', 'Fate'],
    rows: [
      ['pass 1 — card + "Kalsubai"', 't1: "Kalsubai", 8 chars', 'discarded at the next join'],
      ['pass 1 — t1 + ", "', 't2: "Kalsubai, ", 10 chars', 'discarded at the next join'],
      ['pass 2 — t2 + "Rajgad"', 't3: "Kalsubai, Rajgad", 16 chars', 'discarded at the next join'],
      ['pass 2 — t3 + ", "', 't4: "Kalsubai, Rajgad, ", 18 chars', 'discarded at the next join'],
      ['pass 3 — t4 + "Harishchandragad"', 't5: the 34-char banner text', 'discarded at the next join'],
      ['pass 3 — t5 + ""', 't6: the same 34 chars, a new object', 'the survivor — card refers here'],
    ],
  },
  {
    kind: 'para',
    text: 'Count honestly, because the arithmetic hides the lesson’s last surprise. Six + operations ran, so six fresh string objects were manufactured, and the first five were discarded — the **five discarded temporaries** of the design bet’s price. Look at the last row twice: the final join appends the empty string and still manufactures a new object, because a runtime + always builds — even a pointless one. And t5, discarded, held the exact 34 characters that t6 holds: identical text, different objects, the pool nowhere in sight because nothing here was a literal. The banner cost the naive loop six objects; the builder’s version cost two.',
  },
  {
    kind: 'para',
    text: 'Neither tool is a virtue; each has its place, and the exam’s instinct question is which to reach for. A single + expression — even a long chain like name + ", " + city + " " + km — is fine, because the compiler assembles the whole expression in one pass and the temporaries never happen; the + inside println is the same story and appears all over this book. The builder wins when assembly is spread across time: a loop, a file read line by line, input arriving piece by piece. The counting of that cost — how the discarded objects grow as the loop grows — is growth-rate theory, and the Algorithms shelf owns it; this chapter owns the Java of it. The one-line rule: many statements building one string — builder; one expression — plus.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing questions',
    text: 'The AP CS A strings unit and the OCA register return to three shapes, all pinned in this lesson: the == vs equals walk (Illustration 1 — ask which side was built at runtime); the substring index law (end exclusive, window length b − a — Illustration 2); and the mutation-ignored trap (a bare toUpperCase whose return falls on the floor — the warn callout of the walk section). Walk every predict-the-output through those three and the printed booleans assemble themselves.',
  },
  {
    kind: 'para',
    text: 'This lesson gave the club its vocabulary: names that never change, a pool that shares them, a window law that reads them, and a builder for the one job they cannot do. The next seat hands the club its arithmetic back in bulk — arrays. The km distances {412, 265, 388, 154, 301} stop being five separate values and become one indexed structure, the trips become a 3 by 2 grid, and every loop shape from seat 2.2 walks them. Strings were the language’s words; arrays are its sentences — and the two-worlds honesty of references, learned here at the pool plate, is exactly the honesty that an array of String will demand next.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'String a = "Kalsubai"; String b = new String("Kalsubai"); — what does this program print: System.out.println((a == b) + " " + a.equals(b));',
        options: [
          'true true',
          'false true',
          'false false',
          'true false',
          'It does not compile — == cannot compare reference variables.',
        ],
        answer: 1,
        explain:
          'a == b is false: the literal "Kalsubai" is interned in the pool while new String manufactures a separate heap object, and == compares addresses, never characters. a.equals(b) is true: both objects hold the same 8 characters, and equals compares characters in order. Option 0 assumes == compares content. Option 2 assumes equals also fails on matching content. Option 3 reverses both verdicts. Option 4 fails because == is legal on references — it simply compares stored addresses, and that legality is precisely why the trap exists.',
      },
      {
        q: 'String t = "Harishchandragad"; — what does t.substring(6, 13) return?',
        options: ['"chandrag"', '"chandr"', '"handra"', '"chandra"', 'It throws StringIndexOutOfBoundsException.'],
        answer: 3,
        explain:
          'The window law copies from begin 6 inclusive to end 13 exclusive — indices 6 through 12, which spell c h a n d r a, with length 13 − 6 = 7. Option 0 wrongly includes index 13, the g. Option 1 stops one character early. Option 2 starts at 7, one past the c that indexOf("chandra") reports at 6. Option 4 fails because both 6 and 13 lie inside the valid range — the end may equal the length, and here 13 is well within 0 to 16.',
      },
      {
        q: 'String trail = "Rajgad"; trail.toUpperCase(); System.out.println(trail); — what prints?',
        options: [
          'RAJGAD',
          'rajgad',
          'Rajgad RAJGAD',
          'Rajgad',
          'It does not compile — a discarded return value is an error.',
        ],
        answer: 3,
        explain:
          'toUpperCase returns a NEW string and never edits the original, and the returned "RAJGAD" is simply ignored because no variable catches it — trail still refers to "Rajgad", so the program prints Rajgad. Option 0 forgets the return discipline entirely. Option 1 names a different method that was never called. Option 2 expects one println to print two values from a single argument. Option 4 fails because Java allows an ignored result — the code compiles and runs; it just changes nothing.',
      },
      {
        q: 'double mean = 1520.0 / 5; System.out.println(String.format("%.2f", mean)); — what prints?',
        options: ['304.00', '304.0', '304', '304,00', '1520.00'],
        answer: 0,
        explain:
          'The club’s 1,520 km over 5 members is 304.0, and %.2f formats a floating-point value with exactly two digits after the decimal point, padding with a zero — 304.00. Option 1 is what the raw double would print, not the formatted string. Option 2 imagines integer-style truncation, but %.2f never drops the fraction it was asked to show. Option 3 requires the comma flag in the specifier, which is not written. Option 4 formats the sum 1,520 rather than the mean that was passed in.',
      },
      {
        q: 'String name = "Kalsubai"; — what does this print: System.out.println(name.charAt(0) + " " + name.charAt(7) + " " + name.length());',
        options: ['K a 8', 'K i 9', 'K i 7', 'K i 8', 'It throws StringIndexOutOfBoundsException.'],
        answer: 3,
        explain:
          '"Kalsubai" has 8 characters at indices 0 through 7, so charAt(0) is K, charAt(7) is the final i, and length() is 8 — the line prints K i 8. Option 0 picks a as the last character, but a sits at indices 1 and 6, never 7. Options 1 and 2 misreport the length as 9 or 7. Option 4 fails because 0 and 7 are both valid indices — 8 would throw, 7 is the last legal one.',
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
            q: 'The club prints a trail card with this walk: String t = "Rajgad"; String u = t.toUpperCase(); — and then prints t, then u, then t again. Predict the three printed lines, and say which line proves the immutability contract.',
            solution: [
              'Take: t refers to the literal "Rajgad" — 6 characters at indices 0 through 5, the census-pinned length of the trail name.',
              'So, toUpperCase() cannot edit that object: the contract says the call returns a NEW string, and u is bound to the new object "RAJGAD" while t still refers to "Rajgad".',
              'Now, the first println prints t → Rajgad; the second prints u → RAJGAD; the third prints t again → Rajgad.',
              'Check: case conversion never changes length — "RAJGAD" also counts 6 characters, so both objects agree with the census.',
              'Hence the lines are Rajgad, RAJGAD, Rajgad — and the third line is the proof: after the call, the original object is untouched.',
            ],
            answer: 'Rajgad, then RAJGAD, then Rajgad — the third line proves the original never changed.',
          },
          {
            q: 'The ledger desk runs: String first = "Kalsu"; String second = "bai"; String full = first + second; — and prints full, full.length(), full == "Kalsubai", and full.equals("Kalsubai"). Predict the four printed lines.',
            solution: [
              'Take: "Kalsu" is 5 characters and "bai" is 3 — the two halves of the tallest peak’s name.',
              'So, the + operator — the one sanctioned overload in the language — joins them in order into "Kalsubai", which has 8 characters.',
              'Now, because first and second are variables rather than literals, the join happens at RUNTIME: the result is a brand-new heap object, and only literals are interned.',
              'Check: full == "Kalsubai" compares that fresh object’s address against the pooled literal’s address — two objects, so false; full.equals("Kalsubai") compares the 8 characters — a match, so true.',
              'Hence the four lines: Kalsubai, 8, false, true — content and address answered differently, exactly as the pool plate drew them.',
            ],
            answer: 'Kalsubai, 8, false, true — the runtime join is a new object, so only equals reports a match.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club reads the fort name "Harishchandragad" (16 characters). Predict t.substring(0, 10), t.indexOf("chandra"), t.substring(6, 13), and the length of that last window.',
            solution: [
              'Take: the name has 16 characters, so its valid indices run 0 through 15 and every window must end at or before 16.',
              'So, substring(0, 10) copies indices 0 through 9 — begin inclusive, end exclusive — yielding the 10 characters "Harishchan".',
              'Now, indexOf("chandra") scans left to right and returns the start of the first match: the c sits at index 6, the fort inside the name.',
              'Check: substring(6, 13) therefore copies indices 6 through 12 — exactly the located run — and its length is 13 − 6 = 7 by the window-length law.',
              'Hence: "Harishchan", 6, "chandra", 7 — two windows and a find, all read off the same index line.',
            ],
            answer: '"Harishchan", 6, "chandra", and window length 7 (13 − 6).',
          },
          {
            q: 'The ledger stores Asha’s distance as the string "412". Predict Integer.parseInt("412"), String.format("%s %d", "km", 412), String.format("%.2f", 1520.0 / 5), and what Integer.parseInt("412 km") does.',
            solution: [
              'Take: "412" is a 3-character string — text, not a number — and the km array’s first entry is the int 412 that the roster already pins.',
              'So, Integer.parseInt walks the digits and produces the int 412, the value that can join arithmetic such as the club sum 1,520.',
              'Now, format turns arithmetic back into text: %s takes a string in place and %d an integer, so String.format("%s %d", "km", 412) builds "km 412".',
              'Check: the mean is 1,520 km ÷ 5 = 304.0, and %.2f asks for exactly two digits after the point — "304.00".',
              'Hence: 412, "km 412", "304.00" — and "412 km" is refused with NumberFormatException, because parsing accepts digits and an optional sign, nothing else.',
            ],
            answer: '412, "km 412", "304.00"; "412 km" throws NumberFormatException — parsing is strict.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club joins the three trail names with ", " into one banner, both ways: the StringBuilder loop and the naive + loop from this section (the ternary version). Walk both loops and count the objects each manufactures. Which objects land on the garbage rail, and what does the survivor hold?',
            solution: [
              'Take: the pieces are "Kalsubai" (8), "Rajgad" (6), and "Harishchandragad" (16) — 30 characters — plus two separators of 2 characters each: a 34-character banner.',
              'So, the builder loop makes five appends — name, separator, name, separator, name — on ONE StringBuilder that grows in place from empty to 34 characters; toString() then hands back the banner.',
              'Now, the naive loop concatenates at runtime on every pass — even the last pass’s empty separator manufactures a fresh string — six + results in all, t1 through t6.',
              'Check: t1 "Kalsubai" is discarded at the next join, and so on through t5 — five discarded temporaries; t6, holding the same 34 characters as t5 but at a new address, is the only survivor.',
              'Hence one builder plus one finished string against six manufactured objects with five discarded: the immutability price, named and counted.',
            ],
            answer:
              'The builder: one object grown by five appends. The + loop: five discarded temporaries (t1–t5) and t6, the 34-character survivor.',
            figures: [
              {
                caption:
                  'The builder-versus-concat plate. Left: one StringBuilder grows through five appends — 8, 10, 16, 18, 34 characters — and toString hands back the banner. Right: the naive + loop’s five discarded temporaries t1–t5 ride the garbage rail, while t6, the same 34 characters as t5 in a different object, is kept.',
                svg: jav23BuilderSvg(),
              },
            ],
          },
          {
            q: 'A member writes: String label = "kalsubai"; label.toUpperCase(); System.out.println(label + " " + label.length()); — what prints, and why? Then write the one-line fix and say what the fixed program prints.',
            solution: [
              'Take: label refers to the literal "kalsubai" — 8 characters, the case-shifted spelling of the pinned trail name.',
              'So, the bare call label.toUpperCase() really runs and really manufactures the new string "KALSUBAI" — but nobody catches the return, so the fresh object falls on the floor.',
              'Now, label still refers to the original object, so the println reads the untouched string: kalsubai, then its length 8.',
              'Check: the fix is reassignment — label = label.toUpperCase(); — which repoints the variable at the new object; the original is still never edited, merely no longer referred to by label.',
              'Hence the broken line prints kalsubai 8, and the fixed program prints KALSUBAI 8 — same length both times, because changing case never changes the count.',
            ],
            answer: 'It prints kalsubai 8; the fix label = label.toUpperCase(); prints KALSUBAI 8.',
            figures: [
              {
                caption:
                  'The ignored-return trap. The variable label points at the intact original "kalsubai"; the call toUpperCase returns the new object "KALSUBAI", but nobody catches the return, so the new string falls discarded into the garbage zone while the println still reads the original.',
                svg: jav23TrapSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-jav24-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ARRAY MEMORY MAP: five indexed cells with the    */
/* values 412/265/388/154/301, the index ruler 0…4 below, km[5] past    */
/* the fence with the exception card, and the aggregate census strip.  */
/* ------------------------------------------------------------------ */

function jav24ArraySvg(): string {
  const values = [412, 265, 388, 154, 301]
  const owners = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 372" role="img" aria-label="The array memory map for int[] km holding 412, 265, 388, 154, 301. Five cells in a row, one per member: Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301. The variable km is a dark card at the left pointing at the whole row. The index ruler beneath the cells reads 0 to 4. A dashed sixth cell past the fence marks km[5], which throws ArrayIndexOutOfBoundsException — index 5 out of bounds for length 5. The bottom strip states the aggregate census: sum 1,520, mean 304.0, max 412, min 154.">`)
  parts.push(`<defs><marker id="j24aBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">int[] km = {412, 265, 388, 154, 301}; — five slots, one fence</text>`)
  parts.push(`<rect x="20" y="84" width="104" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="72" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">km</text>`)
  parts.push(`<text x="72" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">int[] · length 5</text>`)
  parts.push(`<line x1="128" y1="116" x2="150" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#j24aBlue)"/>`)
  const x0 = 160
  const cw = 88
  for (let i = 0; i < 5; i++) {
    const cx = x0 + i * cw
    parts.push(`<rect x="${cx}" y="84" width="${cw}" height="64" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 44}" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${values[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${owners[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${i}</text>`)
  }
  parts.push(`<text x="148" y="170" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">index</text>`)
  parts.push(`<rect x="600" y="84" width="88" height="64" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="644" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#94a3b8">?</text>`)
  parts.push(`<text x="644" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">5</text>`)
  parts.push(`<text x="380" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">valid indices 0 … 4 — the last index is length − 1</text>`)
  parts.push(`<text x="644" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">km[5] → throws</text>`)
  parts.push(`<rect x="20" y="212" width="760" height="60" rx="8" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">ArrayIndexOutOfBoundsException — the fence at index 5</text>`)
  parts.push(`<text x="400" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Index 5 out of bounds for length 5 — the runtime checks every index against the length, every time</text>`)
  const chips: [string, string][] = [
    ['sum', '1,520'],
    ['mean', '304.0'],
    ['max', '412 · Asha'],
    ['min', '154 · Divya'],
  ]
  for (let i = 0; i < 4; i++) {
    const cx = 20 + i * 194
    parts.push(`<rect x="${cx}" y="296" width="178" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 89}" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${chips[i][0]}</text>`)
    parts.push(`<text x="${cx + 89}" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${chips[i][1]}</text>`)
  }
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24a: Block[] = [
  {
    kind: 'heading',
    text: 'One variable, five numbers',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club has spent three lessons holding its numbers one at a time. Asha walked 412 kilometres this season, Bala 265, Chetan 388, Divya 154, Esha 301 — five honest values, five separate variables, each living alone. That was bearable while the questions were single-value questions: is this member past 300 kilometres, does that trail name contain the string gad. The season report asks five-value questions instead: what is the club’s total, who walked furthest, who least, and what is the mean? Answering those with loose variables means writing the same sentence five times — and rewriting all five sentences when the roster grows. The ledger wants to be one variable.',
  },
  {
    kind: 'para',
    text: 'Java’s answer is the array: a fixed-size sequence of values of a single declared type, created once, with a length that never afterwards changes. One name — km — now addresses the whole ledger, and the five counts live inside it as its elements, each reached by an integer index. This lesson is the chapter’s payoff seat. The one-dimensional array becomes the club’s ledger, the two-dimensional array becomes the season’s trail-by-year matrix, and the input–output census reads a roster from the keyboard and formats the report line. The loops of lesson 2.2 and the strings of lesson 2.3 were training for exactly this — data worth walking.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Array',
    text: 'An array is a data structure that stores a fixed number of values of one element type, chosen when the array is created. The length never changes; the values may be reassigned freely. Each element is reached by an integer index running from 0 to length − 1. An array of a primitive type holds the values themselves; an array of a reference type — of String, for instance — holds references to objects.',
  },
  {
    kind: 'para',
    text: 'Declare the ledger with the type first: int[] km. The element type int is followed by an empty bracket pair that says sequence of — the brackets belong to the type, which is why most Java programmers write int[] km rather than the C-flavoured int km[]; both are legal, but the first keeps the type and the variable name from sharing clothes. Creation then comes in two forms. The literal form counts for you: the braces hold the five counts in roster order, and the length — 5 — is fixed at that instant. The new form chooses a length and fills every slot with the element type’s default value: 0 for the numeric primitives, false for boolean, and null for the reference types — a default whose price this lesson will show honestly.',
  },
  {
    kind: 'algorithm',
    title: 'the ledger becomes one variable — two creation forms',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the literal form: five values in roster order — Asha 412 through Esha 301 — and the length 5 is counted and fixed at this instant' },
      { code: 'int[] spare = new int[5];', note: 'the new form: five slots, every one holding the int default 0 — the length is chosen, the values are not' },
      { code: 'System.out.println(km.length);', note: 'prints 5 — length is a field, not a method: no parentheses, ever' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [412, 265, 388, 154, 301] — the utility bench’s one-call dumper, met properly below' },
    ],
    note: 'both forms stamp the length forever: five slots, last index 4 — the array may be re-valued, never re-lengthened',
  },
  {
    kind: 'para',
    text: 'Both forms obey the honest size law. Once the five slots exist they are five for the lifetime of the array: no assignment stretches it, no method appends a sixth member, and the length is not a suggestion the runtime re-checks politely — it is a fence it enforces with an exception. When the roster grows next season, the club has two honest moves: build a new array and copy the values across, or graduate to the collections of chapter 6 — the list that manages its own length. The fixed size is not a defect to apologise for; it is a promise. The length is knowable at creation, checkable at every index, and therefore safe under every loop this chapter writes.',
  },
  {
    kind: 'para',
    text: 'The same-type law deserves one respectful sentence before the walk begins: every element of an array shares the one declared type, so a single array cannot hold Asha’s name beside her 412. The club’s workmanlike pattern is the parallel array: a String array of the five names running beside the int array km, same length, same roster order, with the index as the join — the name at position i and the count at position i describe the same member. Every walk of the pair must keep the two positions in step; drift by one and Bala’s kilometres land on Asha’s name. Chapter 3 will fold name and number into one object — the better home — but the parallel pattern runs half the world’s working code, and you should read it fluently.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The fence — five slots, last index four',
    text: 'The most famous crash in beginner Java is one step past the end. A five-element array’s valid indices run from 0 to 4: the length is 5, but the last index is length − 1, because counting starts at zero. Ask for km[5] and the runtime does not guess, does not wrap, and does not hand back garbage: it throws ArrayIndexOutOfBoundsException — the fence — with a message naming the illegal index and the honest length. Chapter 5 owns the exception machinery; today you meet its most faithful employee.',
  },
  {
    kind: 'figure',
    caption: 'The array memory map for the ledger int[] km. Five cells hold the five counts — Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301 — with the index ruler 0 … 4 beneath them and the variable km as a card pointing at the whole row. The dashed sixth cell is km[5]: no such slot exists, and the card below prices it — ArrayIndexOutOfBoundsException, index 5 out of bounds for length 5. The bottom strip is the aggregate census this section computes: sum 1,520, mean 304.0, max 412, min 154.',
    svg: jav24ArraySvg(),
  },
  {
    kind: 'para',
    text: 'Read the map left to right, the way the club keeps its books: slot 0 is Asha’s 412, slot 1 Bala’s 265, slot 2 Chetan’s 388, slot 3 Divya’s 154, slot 4 Esha’s 301. The index is not decoration; it is the only address a slot has. km[2] means the element of km at index 2, which is 388 — Chetan’s count fetched without mentioning his name. Indexing is also assignment’s other half: writing 400 into km[2] re-seats Chetan’s slot, and the ledger quietly owns a different number. The array is mutable in its values and immutable in its length — the two facts that together make it safe to loop over.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Array',
        def: 'A fixed-length sequence of values of one element type. Created once with a length that never changes; the values themselves may be reassigned freely.',
      },
      {
        term: 'Element',
        def: 'One value slot of an array. In the km ledger, the five elements are the counts 412, 265, 388, 154 and 301.',
      },
      {
        term: 'Index',
        def: 'The integer address of an element, counted from 0. For an array of length 5 the valid indices are 0, 1, 2, 3 and 4 — never 5.',
      },
      {
        term: 'Length (the field)',
        def: 'km.length — the number of slots, fixed at creation. A field, not a method: no parentheses. String answers length(); arrays answer length.',
      },
      {
        term: 'Default value',
        def: 'What a fresh new array holds in every slot: 0 for the numeric primitives, false for boolean, and null for every reference type.',
      },
      {
        term: 'ArrayIndexOutOfBoundsException',
        def: 'The runtime’s verdict on any index outside 0 … length − 1. Thrown the instant the bad index is used — never guessed around.',
      },
      {
        term: 'Parallel arrays',
        def: 'Two arrays of the same length and order, one holding names and one holding numbers, with the index serving as the join between them.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The one-dimensional walk',
  },
  {
    kind: 'para',
    text: 'Data wants walking, and the loop census of lesson 2.2 was drilling for exactly this shape. The indexed for is the standard walker: initialize i to 0, continue while i is less than km.length, increment after each visit. The loop’s middle clause is the fence law wearing a condition — stop before the length, never at it, because index 5 does not exist. Err in either direction and the error announces itself: a less-than-or-equal walks one visit too far and throws at the sixth step; a less-than length-minus-one undercounts and silently drops Esha from the census. Between those two cliffs the walk is exact: five visits, indices 0 through 4, every member exactly once.',
  },
  {
    kind: 'algorithm',
    title: 'the indexed walk — position and value together',
    lines: [
      { code: 'for (int i = 0; i < km.length; i++) {', note: 'i visits 0, 1, 2, 3, 4 — start at 0, stop before the length: the fence law as a loop condition' },
      { code: '    System.out.println(i + " -> " + km[i]);', note: 'the index names the slot; km[i] fetches its value — position and value in one line' },
      { code: '}', note: 'five visits, one per member, and the loop ends when i reaches the length' },
    ],
    note: 'prints 0 -> 412, 1 -> 265, 2 -> 388, 3 -> 154, 4 -> 301 — the whole ledger, five lines',
  },
  {
    kind: 'table',
    caption: 'the index census — every legal fetch, and the one that is not',
    head: ['Expression', 'Value', 'Owner'],
    rows: [
      ['km[0]', '412', 'Asha — Pune, tier G'],
      ['km[1]', '265', 'Bala — Nashik, tier T'],
      ['km[2]', '388', 'Chetan — Pune, tier M'],
      ['km[3]', '154', 'Divya — Delhi, tier T'],
      ['km[4]', '301', 'Esha — Delhi, tier G'],
      ['km[5]', 'throws', 'no slot — the fence at index 5'],
    ],
  },
  {
    kind: 'para',
    text: 'With the walk in hand, the season report’s four numbers are four loop shapes, not twenty variable names. The sum starts a running total at 0 and adds every visited value. The mean divides the sum by the length — the division lesson 2.1 already priced: 1,520 over 5 gives 304.0, and the mean is computed in the double world because integer division would truncate 304.0 into 304 and quietly understate the club. The maximum and minimum run a champion walk: assume the first element, then let every later element challenge the title. All four shapes share one skeleton — initialize, walk, combine — which is why arrays and loops are taught as one subject wearing two hats.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The aggregate census over the km array',
    steps: [
      'Take the ledger in slot order: 412, 265, 388, 154, 301 — Asha, Bala, Chetan, Divya, Esha, one value per visit of the walk.',
      'So, the sum accumulates visit by visit: 412, then 412 + 265 = 677, then 677 + 388 = 1,065, then 1,065 + 154 = 1,219, and finally 1,219 + 301 = 1,520 kilometres for the season.',
      'Now, the mean: 1,520 over 5 gives 304.0 — computed in the double world, and here the division lands exactly on .0, which is luck rather than a law.',
      'Check the champions: the maximum walk holds 412 from the first visit and never yields — 265, 388, 154 and 301 all lose their challenges; the minimum walk starts at 412, drops to 265 at Bala, survives 388, drops to 154 at Divya, and survives 301 — the minimum is 154.',
      'Hence the census: sum 1,520 · mean 304.0 · max 412 (Asha) · min 154 (Divya) — four numbers, one array, zero loose variables.',
    ],
    answer: 'sum 1,520 km · mean 304.0 · max 412 (Asha) · min 154 (Divya).',
  },
  {
    kind: 'formula',
    name: 'The mean of an array',
    latex: '\\bar{x} = \\frac{1}{n}\\sum_{i=0}^{n-1} a_i',
    note: 'sum the slots, divide by the length: 1,520 over 5 gives the mean 304.0 — always in the double world, never truncated.',
  },
  {
    kind: 'para',
    text: 'One honest footnote before the walk continues. An array of length zero is legal — created with the length 0 — and it is not the same as having no array at all: a method that computes a set of results may honestly have zero results, and the empty array says so without saying null. And speaking of null: everything so far has lived in the value world, because int is a primitive. The two worlds of lesson 2.1 walk into the array later in this lesson, and the meeting has a price tag attached. First comes the walker that does not need an index at all.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-jav24-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE 2D TRIP GRID: 3 trail rows × 2 year columns,    */
/* row sums on the right rail, column sums on the bottom rail, the     */
/* grand 23 in the corner, plus the witness panel.                     */
/* ------------------------------------------------------------------ */

function jav24GridSvg(): string {
  const parts: string[] = []
  const trails = ['Kalsubai', 'Rajgad', 'Harishchandragad']
  const y2025 = [7, 2, 2]
  const y2026 = [5, 4, 3]
  const rowSums = [12, 6, 5]
  parts.push(`<svg viewBox="0 0 800 352" role="img" aria-label="The two-dimensional trips grid, 3 trails by 2 years. Rows: Kalsubai 7 and 5, Rajgad 2 and 4, Harishchandragad 2 and 3. Column headers 2025 and 2026, with trips[0][1] = 5 in the 2026 column. The right rail holds the row sums 12, 6 and 5; the bottom rail holds the column sums 11 for 2025 and 12 for 2026; the corner cell holds the grand total 23. A witness panel lists: trips[0][1] = 5 — Kalsubai 2026; 2026 column 5 + 4 + 3 = 12; 2025 column 7 + 2 + 2 = 11; row sums 12, 6, 5; grand total 23 = 12 + 11; six cells — three rows of two; trips.length = 3 rows; trips[0].length = 2 columns.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">int[][] trips — three trails, two years, two rails</text>`)
  parts.push(`<rect x="24" y="64" width="148" height="30" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="98" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">trips</text>`)
  parts.push(`<rect x="172" y="64" width="108" height="30" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="226" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">2025</text>`)
  parts.push(`<rect x="280" y="64" width="108" height="30" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="334" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">2026</text>`)
  parts.push(`<rect x="388" y="64" width="108" height="30" fill="#2563eb" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="442" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">row sum</text>`)
  for (let r = 0; r < 3; r++) {
    const ry = 94 + r * 52
    parts.push(`<rect x="24" y="${ry}" width="148" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="98" y="${ry + 31}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${trails[r]}</text>`)
    parts.push(`<rect x="172" y="${ry}" width="108" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="226" y="${ry + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${y2025[r]}</text>`)
    parts.push(`<rect x="280" y="${ry}" width="108" height="52" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="334" y="${ry + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#059669">${y2026[r]}</text>`)
    parts.push(`<rect x="388" y="${ry}" width="108" height="52" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="442" y="${ry + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#2563eb">${rowSums[r]}</text>`)
  }
  parts.push(`<rect x="24" y="250" width="148" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="98" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">column sum</text>`)
  parts.push(`<rect x="172" y="250" width="108" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="226" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">11</text>`)
  parts.push(`<rect x="280" y="250" width="108" height="52" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="334" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#059669">12</text>`)
  parts.push(`<rect x="388" y="250" width="108" height="52" fill="#1e293b" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="442" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">grand</text>`)
  parts.push(`<text x="442" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">23</text>`)
  parts.push(`<rect x="540" y="64" width="236" height="238" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="658" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">the witness list</text>`)
  const witnesses: [string, string][] = [
    ['trips[0][1] = 5 — Kalsubai 2026', '#1e293b'],
    ['2026 column: 5 + 4 + 3 = 12', '#059669'],
    ['2025 column: 7 + 2 + 2 = 11', '#334155'],
    ['row sums: 12 · 6 · 5', '#334155'],
    ['grand total: 23 = 12 + 11', '#334155'],
    ['six cells — three rows of two', '#334155'],
    ['trips.length = 3 rows', '#334155'],
    ['trips[0].length = 2 columns', '#334155'],
  ]
  for (let i = 0; i < witnesses.length; i++) {
    parts.push(`<text x="658" y="${114 + i * 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" ${i === 0 ? 'font-weight="600" ' : ''}fill="${witnesses[i][1]}">${witnesses[i][0]}</text>`)
  }
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">rows sum along the right rail · years sum along the bottom rail · the corner holds the grand 23</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24b: Block[] = [
  {
    kind: 'para',
    text: 'The enhanced for loop — the for-each of the loop census — was born for the array walk. Read for (int k : km) as for each int k in km: the loop variable holds the VALUE, never the index. The walk visits 412, 265, 388, 154, 301, always in slot order, and never once mentions a position. That absence is the whole trade. The for-each cannot overshoot the fence, because there is no i to add one to; it cannot start at the wrong index, because it starts wherever the array starts. And it cannot print positions, walk backwards, stop at the third element, or update every other slot — because the index those tasks need never exists.',
  },
  {
    kind: 'algorithm',
    title: 'the enhanced for — the value hand',
    lines: [
      { code: 'for (int k : km) {', note: 'read: for each int k in km — the variable holds the value; the index never exists' },
      { code: '    System.out.print(k + " ");', note: 'one print per visit: 412 265 388 154 301 — the slot order, always' },
      { code: '}', note: 'the walk ends when the slots do — no bounds written, none needed' },
    ],
    note: 'choose the walker by the question: values only — the for-each; positions matter — the indexed for',
  },
  {
    kind: 'para',
    text: 'Choose the walker by the question, and the club’s questions split cleanly. If the question is about values — the total, the mean, the max, the min, print them all — the for-each is the honest tool and the shorter one. If the question is about positions — print each member’s slot, walk the ledger backwards, stop after the third visit, challenge a champion by its index — the indexed for is the only tool. The census of Illustration 1 works either way, because it never asks where a value sits. The roster report that announces Asha sits at index 0 needs the index, and no for-each will ever give it one.',
  },
  {
    kind: 'para',
    text: 'Two library calls complete the one-dimensional toolkit, and both live on the utility bench: the Arrays class of java.util, imported once at the top of the file. Arrays.toString(km) returns one string holding the whole ledger — brackets, commas, all five values — which turns a debugging print from a loop into a call. Arrays.sort(km) re-seats the five values into ascending order: 154, 265, 301, 388, 412 — Divya first, Asha last. The library’s sort is a tuned quicksort, and the theory of it — the passes, the swaps, the growth-rate honesty — belongs to the Algorithms shelf; lesson 2.5 walks the club’s own sort passes on this same array. This chapter owns the call, not the proof. One warning is ours to give: sort re-seats values, it does not copy them — the roster order is gone afterwards, so sort a copy when the original order matters.',
  },
  {
    kind: 'algorithm',
    title: 'the utility bench — one-call dump, one-call order',
    lines: [
      { code: 'import java.util.Arrays;', note: 'the bench lives in java.util — the import is the rent' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [412, 265, 388, 154, 301] — brackets and commas without a loop' },
      { code: 'Arrays.sort(km);', note: 're-seats the five values ascending: 154, 265, 301, 388, 412' },
      { code: 'System.out.println(Arrays.toString(km));', note: 'prints [154, 265, 301, 388, 412] — the same five values, new seats' },
    ],
    note: 'the bench also holds copyOf, fill, equals and binarySearch — each a loop you do not have to write today',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bench and the theory shelf',
    text: 'Java ships a bench of array utilities — toString, sort, copyOf, fill, equals, binarySearch — and this lesson uses them the way a carpenter uses a factory saw: without renegotiating metallurgy. The Algorithms shelf owns the analysis: why binary search demands a sorted array, why selection sort makes four passes on five values, why linear search walks at most n steps in the worst case. When those proofs arrive, the int[] you hold here — real slots, real indices — is the material they are about. Learn the call in this chapter; earn the analysis on the shelf. Nothing in that division of labour is laziness: it is the platform’s oldest promise — name the safe primitive, and spend the saved effort on the actual problem.',
  },
  {
    kind: 'para',
    text: 'Now the two worlds walk in — the same two worlds lesson 2.1 drew at every primitive-versus-reference fork. An array is an object: the five slots live on the heap, and the variable km holds a reference to the whole row — that is the card at the left of the memory map in figure 1. But the element type decides what a SLOT holds. An array of int holds values: the number 412 sits in the slot itself, and reading km[0] copies the number out — plain arithmetic, no indirection. An array of String holds references: each slot holds an arrow aimed at a String object living elsewhere on the heap, and reading the slot copies the arrow, never the string.',
  },
  {
    kind: 'para',
    text: 'The default-value law makes the difference loud at creation time. A fresh int array of five slots holds five zeros — harmless, and arithmetically even useful. A fresh String array of five slots holds five nulls — five arrows pointing at nothing. The club pays the price the moment it drafts a String array of trail names, leaves a slot unassigned, and calls a method through it: asking the unassigned slot for its length throws NullPointerException, the reference world’s fence. The fix is assignment — aim the arrow at a real string first — and the exercise set walks the whole bill with a diagram of both worlds.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Aliasing — two names, one array',
    text: 'Because km holds a reference, assignment copies the reference, not the row: after declaring a second int[] variable and assigning km to it, the two names share ONE array of five slots. Write 500 through the new name and km[0] reads 500 too — nothing was copied, so nothing else changed. Aliasing is a feature when two views of one ledger are wanted, and a bug the day a copy was assumed. The bench sells a real copy: Arrays.copyOf(km, km.length) builds a fresh row holding the same five values. Chapter 6’s collections will reopen this honesty at a larger scale — the growing list is still an object behind a reference.',
  },
  {
    kind: 'heading',
    text: 'The two-dimensional walk: the trips grid',
  },
  {
    kind: 'para',
    text: 'The club’s history wants two directions at once. The ledger asks who; the season asks who and when: three trails, two years, six numbers of history. The two-dimensional array holds that table — three rows for the trails in the club’s standing order (Kalsubai, Rajgad, Harishchandragad), two columns for the years (2025 and 2026), the initializer written row by row: {7, 5}, then {2, 4}, then {2, 3}. Indexing takes two bracket pairs now, row first, column second, both counting from zero — trips[0][1] is row 0, column 1: Kalsubai, 2026, the value 5. The first index names the trail, the second names the year, and the pair names exactly one cell.',
  },
  {
    kind: 'para',
    text: 'Java’s honest secret about two dimensions: there are no two-dimensional arrays. What the language offers is a one-dimensional array whose elements are themselves arrays — an array of arrays. trips is a 3-slot array whose slots are int[] rows; trips[r] is not a number but a whole row, an honest array with its own length, and trips[r][c] dives into that row’s slot c. The truth has consequences, and every one is useful. A row is assignable — an int[] variable can hold trips[0] alone. A row is printable — the bench’s toString dumps a row like any array. The lengths have two floors — trips.length counts the rows, trips[0].length counts row 0’s columns. And nothing in the language forces the rows to share a length — a legality called the jagged array, priced honestly in the next section.',
  },
  {
    kind: 'algorithm',
    title: 'the trips declaration — a grid with meaning',
    lines: [
      { code: 'int[][] trips = { {7, 5}, {2, 4}, {2, 3} };', note: 'three rows — Kalsubai, Rajgad, Harishchandragad — two columns: 2025, 2026' },
      { code: 'int k26 = trips[0][1];', note: 'k26 = 5 — row first (Kalsubai), column second (2026)' },
      { code: 'System.out.println(trips.length);', note: 'prints 3 — the number of rows' },
      { code: 'System.out.println(trips[0].length);', note: 'prints 2 — the length of row 0: its columns' },
      { code: 'System.out.println(Arrays.toString(trips[0]));', note: 'prints [7, 5] — a row is an array, and it dumps like one' },
    ],
    note: 'trips[r] is a whole int[] row — that single fact is the entire 2D model',
  },
  {
    kind: 'table',
    caption: 'the trips matrix as the ledger keeps it — with both rails',
    head: ['Trail', '2025', '2026', 'Row sum'],
    rows: [
      ['Kalsubai', '7', '5', '12'],
      ['Rajgad', '2', '4', '6'],
      ['Harishchandragad', '2', '3', '5'],
      ['Column sum', '11', '12', '23 — grand'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The trips grid with its two rails. Three trail rows cross two year columns — Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3} — with the 2026 column tinted emerald and trips[0][1] = 5 sitting in it. The right rail sums each row (12, 6, 5); the bottom rail sums each column (2025: 11, 2026: 12 — the ch.1 pin of 12 trips held); the corner holds the grand 23. The witness panel restates every census this section walks.',
    svg: jav24GridSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Reading the trips grid both ways',
    steps: [
      'Take the grid a row at a time, because the row is the stored unit: Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3}.',
      'So, the row sums come first, each inside one row: 7 + 5 = 12 for Kalsubai, 2 + 4 = 6 for Rajgad, 2 + 3 = 5 for Harishchandragad.',
      'Now, the column sums, each gathered across rows: for 2025, 7 + 2 + 2 = 11 trips; for 2026, 5 + 4 + 3 = 12 trips — the ch.1 pin of 12 trips in 2026, held to the trip.',
      'Check the double entry both ways: across the rails, 12 + 6 + 5 = 23; down the rails, 11 + 12 = 23 — the grand total agrees from either direction, which is exactly what a census owes.',
      'Hence the season census: row sums 12, 6, 5 · columns 11 (2025) and 12 (2026) · grand 23 — six numbers of history, one grid.',
    ],
    answer: 'Rows 12, 6, 5; columns 11 (2025) and 12 (2026); grand total 23 — the double entry agrees.',
  },
  {
    kind: 'equation',
    latex: '(7 + 2 + 2) + (5 + 4 + 3) = 11 + 12 = 23 = (7 + 5) + (2 + 4) + (2 + 3)',
    note: 'the double entry: summing by columns or by rows reaches the same grand 23 — a total that changes with the direction of the walk is not a census.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Two-dimensional array',
        def: 'An array whose elements are themselves arrays — a table when every row has the same length. Declared with two bracket pairs, indexed row first, column second.',
      },
      {
        term: 'Row',
        def: 'One inner array of a 2D array, selected by the first index: trips[r] is a whole int[] in its own right.',
      },
      {
        term: 'Column',
        def: 'The slot at one position across every row. A column has no object of its own — it is reached only by visiting each row.',
      },
      {
        term: 'Row-major traversal',
        def: 'The walk that finishes a whole row before stepping to the next: rows outer, columns inner.',
      },
      {
        term: 'Column-major traversal',
        def: 'The walk that finishes a whole column before stepping to the next: columns outer, rows inner.',
      },
      {
        term: 'Jagged array',
        def: 'A 2D array whose rows have different lengths — legal because every row is a separately created array with its own length.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two crafts remain before the lesson can close its books. The first is the order question: the same six cells support two honest traversal orders, and the examination boards care about both by name. The second is the input question — rosters do not arrive as literals in source files; they arrive at keyboards — and Java’s console reader has a census of its own, including one trap so famous it deserves its own diagram. The traversal walk comes first.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-jav24-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TRAVERSAL PAIR: the same trips grid walked      */
/* row-major (left, blue) and column-major (right, violet); visit      */
/* badges 1…6, step arrows between neighbours, elbow arcs for wraps.   */
/* ------------------------------------------------------------------ */

function jav24TraverseSvg(): string {
  const parts: string[] = []
  const gridVals = [
    [7, 5],
    [2, 4],
    [2, 3],
  ]
  parts.push(`<svg viewBox="0 0 800 352" role="img" aria-label="The traversal pair over the same trips grid. Left, row-major: badges number the visits 1 to 6 as the walk finishes a row before stepping down, printing 7 5 2 4 2 3. Right, column-major: the same six cells visited column by column, printing 7 2 2 5 4 3. Elbow arcs mark the wrap from the end of one row down to the next row, and the jump from the bottom of one column up to the top of the next. Either order sums to the same grand 23 — the visits change, the grid does not.">`)
  parts.push(`<defs><marker id="j24tBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="j24tViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="168" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">row-major — rows outer</text>`)
  parts.push(`<text x="564" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">column-major — columns outer</text>`)
  const leftBadges = [
    [1, 2],
    [3, 4],
    [5, 6],
  ]
  const rightBadges = [
    [1, 4],
    [2, 5],
    [3, 6],
  ]
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const lx = 64 + c * 104
      const ly = 76 + r * 56
      parts.push(`<rect x="${lx}" y="${ly}" width="104" height="56" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${lx + 52}" y="${ly + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${gridVals[r][c]}</text>`)
      parts.push(`<circle cx="${lx + 16}" cy="${ly + 16}" r="11" fill="#2563eb"/>`)
      parts.push(`<text x="${lx + 16}" y="${ly + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${leftBadges[r][c]}</text>`)
      const rx = 460 + c * 104
      parts.push(`<rect x="${rx}" y="${ly}" width="104" height="56" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${rx + 52}" y="${ly + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${gridVals[r][c]}</text>`)
      parts.push(`<circle cx="${rx + 16}" cy="${ly + 16}" r="11" fill="#7c3aed"/>`)
      parts.push(`<text x="${rx + 16}" y="${ly + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rightBadges[r][c]}</text>`)
    }
  }
  parts.push(`<line x1="93" y1="92" x2="169" y2="92" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="93" y1="148" x2="169" y2="148" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="93" y1="204" x2="169" y2="204" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<path d="M 198,92 L 288,92 L 288,58 L 148,58 L 148,130" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<path d="M 198,150 L 288,150 L 288,254 L 100,254 L 100,245" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="476" y1="105" x2="476" y2="135" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="476" y1="161" x2="476" y2="191" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="580" y1="105" x2="580" y2="135" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="580" y1="161" x2="580" y2="191" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<path d="M 476,219 L 476,254 L 688,254 L 688,58 L 584,58 L 584,78" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<text x="168" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">prints: 7 5 2 4 2 3</text>`)
  parts.push(`<text x="168" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">rows outer — finish a row, then step down</text>`)
  parts.push(`<text x="564" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">prints: 7 2 2 5 4 3</text>`)
  parts.push(`<text x="564" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">columns outer — finish a column, then step right</text>`)
  parts.push(`<circle cx="400" cy="160" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="165" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">vs</text>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">the same six cells · the same six values · the same grand 23 — only the order of the visits changes</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FOR-EACH vs INDEXED LOOP PLATE: the index hand */
/* (position held, value fetched) above the value hand (value held,    */
/* no index row at all).                                              */
/* ------------------------------------------------------------------ */

function jav24ForeachSvg(): string {
  const values = [412, 265, 388, 154, 301]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 378" role="img" aria-label="The for-each versus indexed loop plate. Top plate, the indexed for loop — the index hand: five cells with values 412, 265, 388, 154, 301 and an index row 0 to 4 beneath them; an arrow points up at index 2, labelled the index hand i = 2, with km of i fetching 388. Bottom plate, the for-each loop — the value hand: the same five cells with no index row at all; a chip labelled k = 388 sits on the third cell, holding the value itself. The indexed loop owns positions; the for-each never creates one.">`)
  parts.push(`<defs><marker id="j24fBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the indexed for — the index hand</text>`)
  for (let i = 0; i < 5; i++) {
    const cx = 180 + i * 88
    parts.push(`<rect x="${cx}" y="52" width="88" height="48" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 44}" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${values[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${i}</text>`)
  }
  parts.push(`<line x1="400" y1="152" x2="400" y2="126" stroke="#2563eb" stroke-width="2" marker-end="url(#j24fBlue)"/>`)
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the index hand: i = 2 — the position is yours</text>`)
  parts.push(`<text x="400" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">km[i] fetches the value: 388</text>`)
  parts.push(`<line x1="40" y1="214" x2="760" y2="214" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>`)
  parts.push(`<text x="400" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the for-each — the value hand</text>`)
  parts.push(`<rect x="366" y="250" width="68" height="22" rx="11" fill="#7c3aed"/>`)
  parts.push(`<text x="400" y="265" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">k = 388</text>`)
  for (let i = 0; i < 5; i++) {
    const cx = 180 + i * 88
    const hot = i === 2
    parts.push(`<rect x="${cx}" y="280" width="88" height="48" fill="#7c3aed" fill-opacity="${hot ? 0.12 : 0}" stroke="${hot ? '#7c3aed' : '#64748b'}" stroke-width="${hot ? 2 : 1.5}"/>`)
    parts.push(`<text x="${cx + 44}" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${hot ? '#7c3aed' : '#1e293b'}">${values[i]}</text>`)
  }
  parts.push(`<text x="400" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the value hand: k = 388 — the index never exists</text>`)
  parts.push(`<text x="400" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no position to print · no backwards walk · no early stop</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TWO WORLDS INSIDE THE BRACKETS: an int[]      */
/* whose slots hold the numbers, against a String[] whose slots hold   */
/* arrows to objects — one slot still null and priced.                 */
/* ------------------------------------------------------------------ */

function jav24RefSvg(): string {
  const values = [412, 265, 388, 154, 301]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 296" role="img" aria-label="The two worlds inside the brackets. Left, int[] km — the value world: five slots holding 412, 265, 388, 154 and 301, each slot holding the number itself; reading km of 0 copies the 412 out. Right, String[] trails — the reference world: three slots each holding an arrow aimed at a String object — Kalsubai and Rajgad exist, the third slot was never assigned and holds null, its object slot empty. The strip below prices the null slot: a method call through it throws NullPointerException; the fix is assignment first.">`)
  parts.push(`<defs><marker id="j24rViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two worlds inside the brackets — values in the slots, or arrows</text>`)
  parts.push(`<text x="194" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">int[] km — the value world</text>`)
  parts.push(`<rect x="24" y="68" width="340" height="116" rx="8" fill="#2563eb" fill-opacity="0.06" stroke="#2563eb" stroke-width="1.5"/>`)
  for (let i = 0; i < 5; i++) {
    const cx = 29 + i * 66
    parts.push(`<rect x="${cx}" y="84" width="62" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 31}" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${values[i]}</text>`)
  }
  parts.push(`<text x="194" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">each slot holds the number itself</text>`)
  parts.push(`<text x="194" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reading the first slot copies the 412 out</text>`)
  parts.push(`<text x="606" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">String[] trails — the reference world</text>`)
  parts.push(`<rect x="436" y="68" width="340" height="116" rx="8" fill="#7c3aed" fill-opacity="0.06" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<rect x="452" y="76" width="100" height="34" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="466" y1="93" x2="570" y2="93" stroke="#7c3aed" stroke-width="2" marker-end="url(#j24rViolet)"/>`)
  parts.push(`<rect x="576" y="76" width="120" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Kalsubai</text>`)
  parts.push(`<rect x="452" y="114" width="100" height="34" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="466" y1="131" x2="570" y2="131" stroke="#7c3aed" stroke-width="2" marker-end="url(#j24rViolet)"/>`)
  parts.push(`<rect x="576" y="114" width="120" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="135" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Rajgad</text>`)
  parts.push(`<rect x="452" y="152" width="100" height="34" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="502" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#dc2626">null</text>`)
  parts.push(`<rect x="576" y="152" width="120" height="34" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="636" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no object</text>`)
  parts.push(`<text x="606" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">each slot holds an arrow — a reference</text>`)
  parts.push(`<text x="606" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the third slot was never assigned: null</text>`)
  parts.push(`<line x1="400" y1="60" x2="400" y2="226" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>`)
  parts.push(`<rect x="40" y="232" width="720" height="52" rx="8" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the null slot is priced: a method call through it throws NullPointerException</text>`)
  parts.push(`<text x="400" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fix is assignment first — aim the arrow at a real string — then call through it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SCANNER NEWLINE TRAP: the buffer drawn as     */
/* character cells; three calls consume exactly their shares.          */
/* ------------------------------------------------------------------ */

function jav24ScanSvg(): string {
  const parts: string[] = []
  const chars: [string, boolean][] = [
    ['3', false],
    ['4', false],
    ['nl', true],
    ['P', false],
    ['u', false],
    ['n', false],
    ['e', false],
    ['nl', true],
  ]
  parts.push(`<svg viewBox="0 0 800 272" role="img" aria-label="The Scanner newline trap, drawn on the input buffer. The buffer holds the characters 3, 4, newline, P, u, n, e, newline — the member typed 34, pressed Enter, typed Pune, pressed Enter. Three bars under the cells show what each call consumes: in.nextInt consumes the 3 and the 4 and stops before the newline, returning 34; the very next in.nextLine consumes only the leftover newline and returns the empty string; a further in.nextLine finally returns Pune. The strip below gives the idiom: after a number, spend one nextLine to clear the newline, then read the real line.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the newline trap — what each call consumes from the buffer</text>`)
  parts.push(`<text x="184" y="64" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the input buffer, as typed</text>`)
  for (let i = 0; i < 8; i++) {
    const cx = 40 + i * 36
    const nl = chars[i][1]
    parts.push(`<rect x="${cx}" y="76" width="36" height="44" fill="${nl ? '#d97706' : '#e2e8f0'}" fill-opacity="${nl ? 0.15 : 1}" stroke="${nl ? '#d97706' : '#64748b'}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 18}" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${nl ? 12 : 13}" font-weight="600" fill="${nl ? '#d97706' : '#1e293b'}">${chars[i][0]}</text>`)
  }
  parts.push(`<rect x="40" y="128" width="72" height="8" fill="#2563eb"/>`)
  parts.push(`<rect x="112" y="128" width="36" height="8" fill="#d97706"/>`)
  parts.push(`<rect x="148" y="128" width="180" height="8" fill="#059669"/>`)
  parts.push(`<text x="184" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">nl = the newline character</text>`)
  parts.push(`<text x="184" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">typed when the member presses Enter</text>`)
  const rows: [string, string, string][] = [
    ['in.nextInt()', 'returns 34 — digits, then it stops', '#2563eb'],
    ['in.nextLine()', 'the empty string — just the newline', '#d97706'],
    ['in.nextLine()', 'Pune — the real line, at last', '#059669'],
  ]
  for (let i = 0; i < 3; i++) {
    const cy = 70 + i * 40
    parts.push(`<rect x="368" y="${cy}" width="150" height="32" rx="6" fill="${rows[i][2]}"/>`)
    parts.push(`<text x="443" y="${cy + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${rows[i][0]}</text>`)
    parts.push(`<text x="530" y="${cy + 21}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i][1]}</text>`)
  }
  parts.push(`<rect x="40" y="196" width="720" height="64" rx="8" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the idiom: after a number, spend one nextLine to clear the newline — then read the real line</text>`)
  parts.push(`<text x="400" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">without it, the first line read returns the empty string and the roster silently loses its line</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24c: Block[] = [
  {
    kind: 'heading',
    text: 'Two orders, one grid: the craft of traversal',
  },
  {
    kind: 'para',
    text: 'A traversal is a deliberate order of visits to every element of a structure — the word earns its keep because a grid supports more than one honest order. The row-major walk makes rows the outer loop: it finishes row 0’s two values, steps down to row 1, then row 2 — visiting 7, 5, 2, 4, 2, 3 in that order. The column-major walk makes columns the outer loop: it finishes the whole 2025 column top to bottom, then the 2026 column — visiting 7, 2, 2, 5, 4, 3. The same six cells, the same six values, the same grand 23 — only the order of the visits changes. And the order is not decoration: a row-sum census reads naturally in row-major, because one sweep of the inner loop is one row; a column census reads naturally in column-major, for the mirrored reason.',
  },
  {
    kind: 'algorithm',
    title: 'the row-major walk — rows outer',
    lines: [
      { code: 'for (int r = 0; r < trips.length; r++) {', note: 'r visits the rows: 0, 1, 2 — the outer loop owns the trail' },
      { code: '    for (int c = 0; c < trips[r].length; c++) {', note: 'for EACH row, c sweeps that row’s columns — the inner loop finishes a whole row before r steps down' },
      { code: '        System.out.print(trips[r][c] + " ");', note: 'the visit order: 7 5 2 4 2 3 — six values, three rows of two' },
      { code: '    }', note: 'the inner loop closes — one row is done' },
      { code: '    System.out.println();', note: 'one line per row — the grid prints the way it is stored' },
      { code: '}', note: 'the outer loop closes — all six cells visited exactly once' },
    ],
    note: 'output: 7 5 / 2 4 / 2 3 — and the row census reads off each line: 7 + 5 = 12, 2 + 4 = 6, 2 + 3 = 5',
  },
  {
    kind: 'algorithm',
    title: 'the column-major walk — columns outer',
    lines: [
      { code: 'for (int c = 0; c < trips[0].length; c++) {', note: 'c visits the columns: 0 (2025), 1 (2026) — the outer loop owns the year' },
      { code: '    for (int r = 0; r < trips.length; r++) {', note: 'for EACH column, r sweeps its rows top to bottom' },
      { code: '        System.out.print(trips[r][c] + " ");', note: 'the visit order: 7 2 2 5 4 3 — the same six cells, a different order' },
      { code: '    }', note: 'the inner loop closes — one column is done' },
      { code: '    System.out.println();', note: 'one line per column — 2025’s census line, then 2026’s' },
      { code: '}', note: 'the outer loop closes — every cell again, exactly once' },
    ],
    note: 'output: 7 2 2 / 5 4 3 — and the column census reads off each line: 7 + 2 + 2 = 11, then 5 + 4 + 3 = 12',
  },
  {
    kind: 'figure',
    caption: 'The traversal pair over the same trips grid. Left, row-major — blue badges number the visits 1 → 6 as the walk finishes a row before stepping down, printing 7 5 2 4 2 3. Right, column-major — violet badges number the same six cells visited column by column, printing 7 2 2 5 4 3. The dashed elbows mark the wraps: from a row’s end down to the next row’s start, and from a column’s bottom up to the next column’s top. Either order visits six cells once and sums to the same grand 23.',
    svg: jav24TraverseSvg(),
  },
  {
    kind: 'para',
    text: 'Two craft rules keep the walk honest on any grid, rectangular or not. First, the bounds have two floors: the outer loop tests r against trips.length — the number of rows — while the inner loop tests c against trips[r].length — the length of THIS row. Second, the inner test must be re-asked for every row: hard-coding row 0’s length inside the inner condition is the rectangular habit, correct only while every row matches row 0, and silently wrong on the first jagged grid it meets. The row-length form trips[r].length never lies, because it asks each row for its own length on every single sweep — the extra comparison is cheap and the honesty is not.',
  },
  {
    kind: 'para',
    text: 'The jagged legality follows straight from the arrays-of-arrays truth: each row is a separately created array, so nothing in the language forces equal lengths. Suppose the club had logged a third year for Kalsubai only — that one row could hold three values while its siblings held two, and the array would be perfectly legal. Every walk of such a grid must ask each row its own length; every sum must accumulate row by row, never by an assumed rectangle. The examination craft loves the jagged grid for exactly this reason: the rectangular assumption compiles happily and lies quietly, while the row-length honesty costs one clause and never lies.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP craft — units 6 and 7 own this seat',
    text: 'The AP Computer Science A units 6 and 7 examine exactly this lesson: array creation and traversal, the enhanced for, the 2D grid, the row sum, the column sum, and the out-of-bounds trap. The standing question shapes: a nested pair whose bounds must be verified floor by floor; a row-sum accumulator that must be reset OUTSIDE the inner loop; a column-sum walk with the two loops swapped; and the index-swap trap — writing the column index where the row index belongs — which on a square grid compiles and quietly reads the transpose. Predict-the-output is the signature form: walk the loops by hand, one visit at a time, exactly as the badges in the figure number them. The OCA and OCP registers add their own staple: arrays expose length as a field, String answers length(), and the exams love setting the three spellings against one another.',
  },
  {
    kind: 'heading',
    text: 'The IO census: the roster at the keyboard',
  },
  {
    kind: 'para',
    text: 'Every array so far was born as a literal inside the source — honest, but not how clubs actually run. The roster arrives at a keyboard, one line at a time, and Java’s console reader is the Scanner class: constructed attached to the standard input stream — the keyboard — it consumes typed text token by token. The class lives in java.util, so the file’s first lines pay the import toll. The method census is short and worth memorising as a census: next() reads one whitespace-delimited word; nextInt() reads a number’s digits and converts them to an int; nextDouble() does the same for the double world; nextLine() reads everything up to the end of the line, spaces included. There are also the lookahead questions — hasNext and hasNextInt — that ask without consuming; they join the story when the club starts reading input it cannot fully trust.',
  },
  {
    kind: 'algorithm',
    title: 'the keyboard census — one member, honestly read',
    lines: [
      { code: 'import java.util.*;', note: 'Scanner lives in java.util — the import toll, paid once at the top' },
      { code: 'Scanner in = new Scanner(System.in);', note: 'attach the reader to the standard input stream — the keyboard' },
      { code: 'System.out.print("Name: "); String name = in.next();', note: 'one word, whitespace-delimited: Asha' },
      { code: 'System.out.print("Age: "); int age = in.nextInt();', note: 'digits read and converted: 34 — and the newline after them is left unconsumed' },
      { code: 'in.nextLine();', note: 'the clearing call: spend the leftover newline before it betrays the next read' },
      { code: 'System.out.print("City: "); String city = in.nextLine();', note: 'the whole line, spaces included: Pune' },
      { code: 'System.out.printf("Roster: %s · %d · mean %.2f", name, age, 304.0);', note: 'the three codes: %s the string, %d the integer, %.2f the two-decimal mean' },
    ],
    note: 'one report line: Roster: Asha · 34 · mean 304.00',
  },
  {
    kind: 'table',
    caption: 'the console session — prompts, typed answers, and the call that consumes each',
    head: ['The console shows', 'The member types', 'The call that consumes it'],
    rows: [
      ['Name: ', 'Asha', 'in.next() — one whitespace-delimited word'],
      ['Age: ', '34', 'in.nextInt() — digits, converted, newline left behind'],
      ['City: ', 'Pune', 'in.nextLine() — after the clearing call, the line is real'],
      ['Roster: Asha · 34 · mean 304.00', '—', 'printf with %s · %d · %.2f'],
    ],
  },
  {
    kind: 'para',
    text: 'The clearing call in the algorithm is this lesson’s famous trap, paid in advance. nextInt() stops at the first character that cannot belong to a number — so the newline the member typed after 34 is left sitting in the buffer, unconsumed. If the very next call is nextLine(), that call does exactly what it promises — reads to the end of the current line — but the current line is already over: all that remains of it is the leftover newline. The call consumes that newline and returns the empty string, and the member’s city has vanished into a character nobody wanted. Nothing throws; the roster just loses a line, which is worse, because it fails quietly. Two cures are idiomatic. Spend one extra nextLine() after the number, deliberately, commented as the clearing call — the algorithm’s fifth line. Or read whole lines only and convert on the string side, the lesson 2.3 walk: hand the line to Integer.parseInt, whose NumberFormatException risk that lesson already named for text that is not a number.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The newline trap — numbers stop before the line ends',
    text: 'The rule in one line: number-reading methods stop before the newline; nextLine() consumes it. Mix them in the wrong order — a number read followed by a line read — and the line you wanted comes back as the empty string. The bug is silent: nothing throws, the roster simply loses a line, and the loss surfaces far from its cause. The fix is one deliberate nextLine() after any number that is followed by a line read — and the exercise set draws the buffer itself, cell by cell, so you can watch each call consume exactly its share.',
  },
  {
    kind: 'para',
    text: 'The output side has two speeds, and the club has used the slow one since chapter 1: println prints its text and ends the line. The fast one is printf, which prints WITHOUT ending the line and formats while it goes. The first argument is the format string: literal text plus conversion codes that each begin with a percent sign, and every further argument replaces one code, in order. Three codes carry this club’s reports. %d carries a decimal integer — a single fetch of 412. %s carries a string — a name, a city. %.2f carries a floating-point value forced to two decimal places: the mean that printed as 304.0 in the plain world prints as 304.00 under the code — the census line the ledger always wanted. Widths and flags sit on the same bench: a width pads the field, and the comma flag groups thousands, turning the season sum into 1,520.00. And String.format is the same engine returning the string instead of printing it — the format walk lesson 2.3 already met.',
  },
  {
    kind: 'table',
    caption: 'the printf census — three codes carry the report',
    head: ['Code', 'Carries', 'The call', 'Prints'],
    rows: [
      ['%d', 'a decimal integer', 'printf("%d", 412)', '412'],
      ['%s', 'a string', 'printf("%s", "Asha")', 'Asha'],
      ['%.2f', 'a float, two decimals', 'printf("%.2f", 304.0)', '304.00'],
      ['%,.2f', 'grouped, two decimals', 'printf("%,.2f", 1520.0)', '1,520.00'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'An heirloom from C',
    text: 'The f in printf is older than Java: the method follows the formatting conventions of the C standard library, a lineage the ground itself calls venerable. Java inherited the little language deliberately — the codes, the flags, the field widths — in exchange for never writing a formatting loop by hand. Scanner is the younger partner, arriving with Java 5 to give the console a token reader. When you meet percent codes in C, or in another language’s standard library, you are not learning a second dialect: you are meeting a family heirloom that Java decided was too good to reinvent.',
  },
  {
    kind: 'heading',
    text: 'The fixed-size home',
  },
  {
    kind: 'para',
    text: 'Look back at what the club now owns. One variable names five kilometres; one grid names six numbers of history; one reader accepts the roster at the keyboard; one formatter prints the mean as 304.00. This is the chapter’s promise kept — the fundamental structures are fundamental because everything later stands on them. And the home has a law stamped in its foundation: the length is fixed at creation. That honesty is about to be tested rather than abandoned. Chapter 5’s exceptions will formalize what you already met at the fence — ArrayIndexOutOfBoundsException is an exception, and the machinery behind it is a chapter of its own. Chapter 6’s collections will offer the growing list — an array wearing a growth mechanism — and the choice between fixed and growing becomes an engineering decision the club will make with open eyes.',
  },
  {
    kind: 'para',
    text: 'The next lesson gives this data its algorithmic spine. The linear search walks the km array probe by probe until it finds Chetan’s 388; the binary search halves the sorted ledger; the sorts re-seat it pass by pass; the recursion sums it in five calls. Every one of those algorithms is a loop you already own, aimed at an array you already know — which is why this seat came first and the spine comes second. The data home is built. The spine moves in next.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s ledger lives as int[] km = {412, 265, 388, 154, 301};. Which statement is true?',
        options: [
          'km[1] holds 412, because the first element sits at index 1.',
          'The array can grow to six slots for next season by assigning a new length to km.length.',
          'km[5] throws ArrayIndexOutOfBoundsException, because the valid indices are 0 through 4.',
          'km[4] holds 412 — Asha’s count — at the array’s last slot.',
          'The length is read by calling km.length(), just as a String answers length().',
        ],
        answer: 2,
        explain: 'Option 2 is the fence law: the array has length 5, so the valid indices run 0 … 4, and asking for slot 5 throws ArrayIndexOutOfBoundsException at run time — the fence, not a guess. Option 0 miscounts: the first element sits at index 0, and km[1] holds Bala’s 265. Option 1 violates the honest size law: the length is fixed at creation, no assignment can change it, and growth means a new array or chapter 6’s collections. Option 3 swaps the ends: km[4] holds Esha’s 301; Asha’s 412 lives at km[0]. Option 4 confuses the spellings: arrays expose length as a field — km.length, no parentheses — while length() is the method String answers.',
      },
      {
        q: 'The season matrix is declared as three trail rows — Kalsubai, Rajgad, Harishchandragad — crossing two year columns, 2025 and 2026, holding {7, 5}, {2, 4}, {2, 3}. What is trips[0][1]?',
        options: [
          '5 — Kalsubai’s trip count for 2026.',
          '7 — Kalsubai’s trip count for 2025.',
          '4 — Rajgad’s trip count for 2026.',
          '12 — the whole 2026 column, returned as one value.',
          'The expression fails to compile, because a 2D array is indexed with one bracket pair, not two.',
        ],
        answer: 0,
        explain: 'Option 0 is right: the first index names the row — 0 is Kalsubai — and the second names the column — 1 is 2026 — and that cell holds 5. Option 1 is off by a column: index 1 is the second column, 2026; the 7 for 2025 sits at trips[0][0]. Option 2 is off by a row: Rajgad is row 1, and its 2026 count is trips[1][1] = 4. Option 3 expects an aggregate, but two indexes select exactly one cell — the column total 12 is a loop’s work (5 + 4 + 3), never a single fetch. Option 4 invents a syntax error: two bracket pairs is precisely the 2D indexing form, and both indexes are required.',
      },
      {
        q: 'The same matrix holds the club’s honest history. What is the 2025 column census — the sum of the first column?',
        options: [
          '12 — the two years share the same total.',
          '23 — the grand total across both years.',
          '6 — Rajgad’s row sum can stand in for the column.',
          '11 — the honest year before: 7 + 2 + 2.',
          '10 — the number of trips the ledger lost.',
        ],
        answer: 3,
        explain: 'Option 3 is the pinned census: the 2025 column holds Kalsubai’s 7, Rajgad’s 2 and Harishchandragad’s 2, and 7 + 2 + 2 = 11 trips. Option 0 names the wrong year: 12 is the 2026 column (5 + 4 + 3) — the ch.1 pin of 12 trips held for 2026, not 2025. Option 1 jumps to the whole story: 23 is the grand total, 11 + 12 across both columns. Option 2 reads sideways: 6 is Rajgad’s row sum (2 + 4), a row, not a column. Option 4 counts nothing in the ledger — no trips were lost, and the honest arithmetic gives 11.',
      },
      {
        q: 'A roster program runs a Scanner on System.in, reads a member’s age with nextInt(), and then immediately reads a city with nextLine(). The member types 34, presses Enter, then types Pune and presses Enter again. What does the nextLine() call return?',
        options: [
          'Pune — the scanner skips empty leftovers and finds the next real line.',
          '34 — the line reader re-reads the number still sitting in the buffer.',
          'An exception — leftover input cannot be consumed twice.',
          'The empty string — nextInt() consumed 34 and stopped before the newline, so nextLine() meets only that newline and returns what remains of the line: nothing.',
          'null — no text object was typed after the number.',
        ],
        answer: 3,
        explain: 'Option 3 traces the buffer honestly: nextInt() stops at the first character that cannot belong to a number, leaving the newline unconsumed; the next nextLine() then reads to the end of the current line, and the current line is already over — it returns the empty string. Option 0 invents a skip the class never promised: the scanner does not look ahead past the newline on its own. Option 1 double-counts: the digits are gone once nextInt() consumed them. Option 2 overstates the damage: nothing throws — the failure is silent, which is what makes the trap famous. Option 4 mistakes an empty string for no object: nextLine() returns a real, empty String, not null. The cure is the clearing call — one deliberate nextLine() after the number — or reading whole lines and converting with the string side’s parse walk.',
      },
      {
        q: 'The season report wants the mean in fixed decimal form. What does System.out.printf with the format text "Mean km: %.2f" and the value 304.0 print?',
        options: [
          'Mean km: 304.0 — one decimal, the plain print form.',
          'Mean km: 304 — the fraction is dropped, as with the integer code.',
          'Mean km: 304.00 — two decimals, exactly as the code asks.',
          'Mean km: 3.04e+02 — the float code switches to scientific form.',
          'Mean km: 304,00 — the group separator replaces the decimal point.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned verdict: %.2f forces two decimal places, so 304.0 prints as 304.00 — the census line the ledger wanted. Option 0 describes plain printing, which keeps the shortest form — 304.0. Option 1 describes truncation, but the integer code %d would not even accept the double; the two-decimal code rounds the display, it never drops the fraction. Option 3 invents a switch the code does not make: scientific form needs a different conversion character, and %.2f is fixed-point by definition. Option 4 confuses the comma flag with the decimal separator: the flag groups thousands — 1,520.00 — and the decimal point stays a point.',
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
            q: 'The ledger array is int[] km = {412, 265, 388, 154, 301};. Without running anything, state (a) the array’s length, (b) km[0] and its owner, (c) km[4] and its owner, (d) what km[5] does, and (e) the sum, mean, maximum and minimum of the five values.',
            solution: [
              'Take the declaration as the club keeps it: five literals in roster order — Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301 — so the length is counted and fixed at 5.',
              'So, the ends of the fence: km[0] holds 412, Asha’s count, and km[4] holds 301, Esha’s count — the first index is 0 and the last is length − 1 = 4.',
              'Now, the fence itself: km[5] names no slot — the valid indices are 0 through 4 — so the runtime throws ArrayIndexOutOfBoundsException rather than guessing.',
              'Check the aggregate census: the running sum builds 412, 677, 1,065, 1,219 and lands at 1,520; divided by 5 that is the mean 304.0, computed in the double world.',
              'Hence the full read: length 5 · km[0] = 412 (Asha) · km[4] = 301 (Esha) · km[5] throws · sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya).',
            ],
            answer: 'Length 5; km[0] = 412 (Asha); km[4] = 301 (Esha); km[5] throws ArrayIndexOutOfBoundsException; sum 1,520 · mean 304.0 · max 412 · min 154.',
          },
          {
            q: 'A club report can print the ledger two ways: the indexed for, which owns a position, and the enhanced for — for each int k in km — which owns only a value. (a) List, in order, the five values the enhanced for visits. (b) Name two tasks the indexed loop can do that the for-each cannot.',
            solution: [
              'Take the walker’s one promise: the for-each visits the slots in slot order, holding each VALUE in turn and never creating an index.',
              'So, the visit order is the ledger’s own order: 412, then 265, then 388, then 154, then 301 — five visits, and the walk ends when the slots do.',
              'Now, the indexed loop’s extra powers: it holds i, so it can print the position beside the value — 0 with 412, 1 with 265, and so on — a task the value hand cannot do at all.',
              'Check a second power: the index can be steered — walk backwards from 4 to 0, stop after the third visit, or touch every other slot — none of which a walker without an index can manage.',
              'Hence: the for-each prints 412 265 388 154 301 in that fixed order; the indexed loop alone can report positions and steer the walk — backwards, early-stopped, or by steps.',
            ],
            answer: 'The for-each visits 412, 265, 388, 154, 301 in slot order; the indexed loop alone can print each position and steer the walk — backwards, partial, or by steps.',
            figures: [
              {
                caption: 'The for-each versus indexed loop plate. Above, the index hand: the index row 0 … 4 beneath the cells, with i = 2 pointing up and km[i] fetching 388. Below, the value hand: a chip holding k = 388 rests on the third cell, and there is no index row at all.',
                svg: jav24ForeachSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The bench is called: the sort from the utility class runs on the ledger {412, 265, 388, 154, 301}. (a) What does the one-call dump print afterwards? (b) Whose counts sit at index 0 and index 4 after the sort? (c) Does the sort change the season total?',
            solution: [
              'Take the pinned re-seating: the sort orders the five values ascending — 154, 265, 301, 388, 412 — the same five values, new seats.',
              'So, the one-call dump wraps them in brackets and commas: [154, 265, 301, 388, 412] — a string, produced without writing a loop.',
              'Now, the ends: index 0 holds 154, Divya’s count, and index 4 holds 412, Asha’s — the minimum and maximum have swapped ends with nobody in between moved out of order.',
              'Check the total: sorting re-seats values, it never changes them, so the sum stays 1,520 and the mean stays 304.0 — order is free, values are not.',
              'Hence: [154, 265, 301, 388, 412]; Divya at index 0, Asha at index 4; and the season total is untouched at 1,520.',
            ],
            answer: '[154, 265, 301, 388, 412] — Divya’s 154 at index 0, Asha’s 412 at index 4; the sum stays 1,520, because sorting re-seats values without changing them.',
          },
          {
            q: 'Write the season matrix — three trail rows (Kalsubai, Rajgad, Harishchandragad) crossing two year columns (2025, 2026) with the values {7, 5}, {2, 4}, {2, 3} — and compute (a) trips[0][1] and what it names, (b) the 2026 column census, (c) the 2025 column census, (d) the three row sums, and (e) the grand total, verified both ways.',
            solution: [
              'Take the grid as stored: row 0 is Kalsubai {7, 5}, row 1 is Rajgad {2, 4}, row 2 is Harishchandragad {2, 3} — row index first, column index second, both from zero.',
              'So, the single fetch: trips[0][1] is row 0 (Kalsubai), column 1 (2026): the value 5.',
              'Now, the columns: 2026 gathers 5 + 4 + 3 = 12 trips — the ch.1 pin of 12 trips held — while 2025 gathers 7 + 2 + 2 = 11, the quieter year before.',
              'Check the rows: Kalsubai 7 + 5 = 12, Rajgad 2 + 4 = 6, Harishchandragad 2 + 3 = 5 — three row sums along the right rail.',
              'Hence the grand total both ways: 12 + 6 + 5 = 23 across the rows, and 11 + 12 = 23 down the columns — the double entry agrees, as a census must.',
            ],
            answer: 'trips[0][1] = 5 (Kalsubai, 2026) · 2026 column 12 (the ch.1 pin held) · 2025 column 11 · row sums 12, 6, 5 · grand 23 — and 12 + 6 + 5 = 23 = 11 + 12.',
          },
          {
            q: 'The club drafts two arrays: the ledger int[] km with the five counts, and a trail-name array of three slots with the first two assigned — Kalsubai at slot 0, Rajgad at slot 1 — and the third left as created. (a) What do the slots of each array hold? (b) What exactly happens on a method call through the third name slot? (c) Why can the ledger’s world never fail that way?',
            solution: [
              'Take the element types as the law: an int array holds values, so the ledger’s five slots hold the numbers 412, 265, 388, 154, 301 themselves; a String array holds references, so the name array’s slots hold arrows.',
              'So, the name array’s census: slot 0 aims at the Kalsubai string, slot 1 aims at the Rajgad string — and slot 3? no: slot 2 was never assigned, so it holds the default null: an arrow aimed at nothing.',
              'Now, the price: a method call through the unassigned slot — asking it for its length — follows an arrow that does not exist, and the runtime answers NullPointerException.',
              'Check the fix: assignment first — aim slot 2 at a real string — after which every call through the slot has an object to land on.',
              'Hence the divide: the ledger’s slots hold plain values, and reading one is plain arithmetic — there is no arrow to follow, so there is no arrow to be missing; the null price belongs to the reference world alone.',
            ],
            answer: 'The ledger’s slots hold the values themselves; the name array’s slots hold references — two aimed at String objects, the third still null, so a call through it throws NullPointerException; an int array has no references to dereference, so it cannot fail that way.',
            figures: [
              {
                caption: 'The two worlds inside the brackets. Left, the value world: five slots holding 412 through 301, the number in the slot itself. Right, the reference world: three slots holding arrows — two aimed at the Kalsubai and Rajgad strings, the third dashed and null with an empty object slot beside it.',
                svg: jav24RefSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The season grid is walked twice with nested loops: rows outer, then columns outer. (a) Write the exact sequence of the six values each walk prints. (b) Show that both walks reach the same total. (c) Why does the row-sum census read naturally in the first order but awkwardly in the second?',
            solution: [
              'Take the row-major walk: finish row 0 before stepping down — 7, 5, then 2, 4, then 2, 3 — six visits, one row at a time.',
              'So, the print sequence is 7 5 2 4 2 3; the column-major walk instead finishes each column top to bottom — 7, 2, 2, then 5, 4, 3 — printing 7 2 2 5 4 3.',
              'Now, the totals: the first order adds 7 + 5 + 2 + 4 + 2 + 3 = 23; the second adds 7 + 2 + 2 + 5 + 4 + 3 = 23 — addition does not care about the itinerary, only about the passengers.',
              'Check the census shapes: in row-major, one sweep of the inner loop IS one row, so the row sums 12, 6, 5 fall out of three inner sweeps; in column-major, a row’s pieces are scattered across passes — Kalsubai’s 7 arrives on the first column sweep and its 5 only on the second — so a row sum must be gathered across two different passes.',
              'Hence: row-major prints 7 5 2 4 2 3, column-major prints 7 2 2 5 4 3, both total 23 — and the row census is natural in the first because the inner loop’s sweep is exactly a row, while in the second a row’s pieces are scattered across passes.',
            ],
            answer: 'Row-major prints 7 5 2 4 2 3; column-major prints 7 2 2 5 4 3; both sum to 23. The row sums (12, 6, 5) fall out of row-major inner sweeps; in column-major a row’s values are scattered across different passes.',
          },
          {
            q: 'A keyboard census reads one member: a Scanner on System.in, an age read with the number-reading call, then an immediate city read with the line-reading call. The member types 34, presses Enter, types Pune, presses Enter. (a) What does the city read return, and why — trace the buffer. (b) Give the one-line fix. (c) After the fix, the report prints with %s for the name Asha, %d for the 34, and the two-decimal code for the mean 304.0 — write the exact report line.',
            solution: [
              'Take the buffer as it stands after the typing: the characters 3, 4, newline, P, u, n, e, newline — two lines of input, one number and one city.',
              'So, the number call consumes the digits 3 and 4 and stops at the first character that cannot belong to a number: the newline is left behind, unconsumed.',
              'Now, the line call: it reads to the end of the current line — and the current line is already over, its only remainder being that leftover newline — so it returns the empty string, and Pune waits one call away.',
              'Check the fix: spend one deliberate line call right after the number — the clearing call — so the next line call meets the real line and returns Pune; the string-side alternative reads whole lines and converts with the parse walk, at the price of the format-exception risk.',
              'Hence the report line: the codes fill in order — the string Asha, the integer 34, and the mean forced to two decimals — printing Roster: Asha · 34 · mean 304.00.',
            ],
            answer: 'The empty string — the number call stopped before the newline, and the first line call consumed only that leftover; the fix is one clearing line call after the number; the report prints Roster: Asha · 34 · mean 304.00.',
            figures: [
              {
                caption: 'The newline trap drawn on the buffer: cells for 3, 4, newline, P, u, n, e, newline; the number call consumes 34 and stops, the next line call consumes only the newline and returns the empty string, and only a further line call returns Pune.',
                svg: jav24ScanSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 25 part part-jav25-a.ts
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part A — the search-probes figure + the opening and the searching sections
// ---------------------------------------------------------------------------

function jav25ProbesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 320" role="img" aria-label="Two search shapes on the five-cell ledger. Left panel, linear search for 388: three probe arrows step across the cells 412, 265 and 388, the first two gray misses, the third an emerald hit at index 2, while the cells 154 and 301 are never visited. Right panel, binary search for 154 on the sorted ledger 154, 265, 301, 388, 412: probe one lights the middle cell 301 amber, the window halves from five cells to two, probe two lights the middle cell 154 in emerald, and the window collapses to one cell — two probes in all.">`)
  // shared text style constant
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  // ---- divider ----
  parts.push(`<line x1="372" y1="16" x2="372" y2="300" stroke="#e2e8f0" stroke-width="1"/>`)
  // ---- panel A: linear search ----
  parts.push(`<text x="24" y="30" ${ff} font-size="13" font-weight="600" fill="#1e293b">Linear search — find 388 (Chetan)</text>`)
  // probe numbers above cells 0..2
  parts.push(`<text x="52" y="56" text-anchor="middle" ${ff} font-size="12" fill="#64748b">1</text>`)
  parts.push(`<text x="114" y="56" text-anchor="middle" ${ff} font-size="12" fill="#64748b">2</text>`)
  parts.push(`<text x="176" y="56" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="#059669">3</text>`)
  // probe arrows down to cells 0..2
  parts.push(`<line x1="52" y1="60" x2="52" y2="70" stroke="#64748b" stroke-width="1.5"/><polygon points="47,68 57,68 52,74" fill="#64748b"/>`)
  parts.push(`<line x1="114" y1="60" x2="114" y2="70" stroke="#64748b" stroke-width="1.5"/><polygon points="109,68 119,68 114,74" fill="#64748b"/>`)
  parts.push(`<line x1="176" y1="60" x2="176" y2="70" stroke="#059669" stroke-width="1.5"/><polygon points="171,68 181,68 176,74" fill="#059669"/>`)
  // cells: 0,1 probed-miss · 2 hit · 3,4 untouched
  const cellA = (x: number, fill: string, stroke: string, label: string, color: string) => {
    parts.push(`<rect x="${x}" y="76" width="56" height="34" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
    parts.push(`<text x="${x + 28}" y="98" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${label}</text>`)
  }
  cellA(24, '#94a3b8', '', '412', '#ffffff')
  cellA(86, '#94a3b8', '', '265', '#ffffff')
  cellA(148, '#059669', '', '388', '#ffffff')
  cellA(210, '#e2e8f0', '#94a3b8', '154', '#1e293b')
  cellA(272, '#e2e8f0', '#94a3b8', '301', '#1e293b')
  // index labels
  for (let i = 0; i <= 4; i++) {
    parts.push(`<text x="${52 + 62 * i}" y="126" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  // annotations
  parts.push(`<text x="24" y="154" ${ff} font-size="12" fill="#334155">probes 1 and 2 miss: 412, then 265</text>`)
  parts.push(`<text x="24" y="174" ${ff} font-size="12" font-weight="600" fill="#059669">probe 3 hits 388 at index 2 — 3 comparisons</text>`)
  parts.push(`<text x="24" y="194" ${ff} font-size="12" fill="#334155">best case 412 at index 0: 1 comparison</text>`)
  parts.push(`<text x="24" y="214" ${ff} font-size="12" fill="#334155">worst case 154 at index 3: 4 comparisons</text>`)
  parts.push(`<text x="24" y="234" ${ff} font-size="12" fill="#334155">worst of all — target last or absent: 5</text>`)
  parts.push(`<text x="24" y="254" ${ff} font-size="12" fill="#64748b">the walk needs no sorted input</text>`)
  // ---- panel B: binary search ----
  parts.push(`<text x="392" y="30" ${ff} font-size="13" font-weight="600" fill="#1e293b">Binary search — find 154 (Divya), sorted</text>`)
  const cellB = (x: number, y: number, fill: string, stroke: string, label: string, color: string) => {
    parts.push(`<rect x="${x}" y="${y}" width="56" height="34" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
    parts.push(`<text x="${x + 28}" y="${y + 22}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${label}</text>`)
  }
  // row 1: the full sorted array, mid 2 probed (amber), discarded tail dimmed
  cellB(392, 60, '#e2e8f0', '#64748b', '154', '#1e293b')
  cellB(454, 60, '#e2e8f0', '#64748b', '265', '#1e293b')
  cellB(516, 60, '#d97706', '', '301', '#ffffff')
  cellB(578, 60, '#e2e8f0', '', '388', '#64748b')
  cellB(640, 60, '#e2e8f0', '', '412', '#64748b')
  for (let i = 0; i <= 4; i++) {
    parts.push(`<text x="${420 + 62 * i}" y="110" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="392" y="130" ${ff} font-size="12" fill="#334155">probe 1: mid 2 = 301 — 301 > 154, keep the left half</text>`)
  // row 2: the surviving two-cell window, mid 0 probed (hit)
  cellB(392, 148, '#059669', '', '154', '#ffffff')
  cellB(454, 148, '#e2e8f0', '#94a3b8', '265', '#1e293b')
  parts.push(`<text x="524" y="169" ${ff} font-size="12" fill="#64748b">window: cells 0 and 1</text>`)
  parts.push(`<text x="392" y="200" ${ff} font-size="12" font-weight="600" fill="#059669">probe 2: mid 0 = 154 — found at index 0</text>`)
  // row 3: the collapsed single cell
  cellB(392, 218, '#059669', '', '154', '#ffffff')
  parts.push(`<text x="462" y="239" ${ff} font-size="12" fill="#334155">window 5 cells → 2 → 1 — two probes in all</text>`)
  parts.push(`<text x="392" y="270" ${ff} font-size="12" fill="#64748b">the sorted precondition makes the halving honest</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25a: Block[] = [
  { kind: 'heading', text: 'The Algorithmic Spine, in Java' },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club’s ledger has lived in one int array since lesson 2.4: five logged distances, {412, 265, 388, 154, 301}, one cell per member. So far the club has only walked it — summing it to 1,520 km, averaging it to the mean 304.0, picking out the maximum 412 and the minimum 154. This lesson asks the three questions that turn a pile of numbers into a working tool: where exactly does a given value sit, how do we put the whole array in order, and what happens when a method solves a big problem by handing a smaller piece of it to itself. Each question has a classic Java answer, and each answer is a loop shape you can trace by hand.',
  },
  {
    kind: 'para',
    text: 'That last clause is the discipline of this seat, because a division of labor governs the whole subject. The Algorithms shelf on the same bookcase owns the theory — the formal proofs that selection sort really sorts, the merge argument, the growth-rate census that O notation pins down. This chapter owns the Java of it: the loops, the index arithmetic, the int division, the frames on the call stack — the machinery that makes the algorithms run on a real array inside a real method. When this lesson says binary search needs at most 20 probes on a million sorted entries, the Algorithms shelf owes you the proof; what you get here is the honest walk on the club’s five cells plus the Java idioms that scale up to the million. The two cross-reference each other on purpose, so nothing is proved twice and nothing is asserted without a home.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two shelves, one contract',
    text: 'The division of labor is a contract, not a courtesy. The Algorithms shelf proves the theory — the O notation, the merge invariant, the halving bound. This chapter owns the Java — the loop shapes, the (low + high) / 2 midpoint arithmetic, the call stack a recursion climbs. An exam that asks you to count probes or passes is asking for this seat’s craft; an exam that asks you to prove a growth rate is asking for that shelf’s. Keep the receipts separate and you will never double-count your knowledge — or mistake a trace for a proof.',
  },
  {
    kind: 'table',
    caption: 'The standing ledger — the season’s logged kilometres, one cell per member (the chapter’s pinned roster)',
    head: ['Member', 'City', 'Tier', 'Age', 'Fee', 'km logged'],
    rows: [
      ['Asha', 'Pune', 'G', '34', '2,400', '412'],
      ['Bala', 'Nashik', 'T', '28', '1,800', '265'],
      ['Chetan', 'Pune', 'M', '41', '2,000', '388'],
      ['Divya', 'Delhi', 'T', '25', '1,800', '154'],
      ['Esha', 'Delhi', 'G', '31', '2,400', '301'],
    ],
  },
  {
    kind: 'para',
    text: 'The chapter carries this array in two states. The raw state, the join order {412, 265, 388, 154, 301}, has Asha’s cell first and Esha’s last, and it is the state a plain walk must face. The sorted state, {154, 265, 301, 388, 412}, is the one the sorting algorithms build later in this lesson, and it is the state binary search demands before it will run honestly. The distance a value travels between those two states is the whole story of the section on sorting; the probes that find values inside either state are the story of the next section.',
  },
  {
    kind: 'algorithm',
    title: 'The ledger in both states, as Java holds it',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the raw ledger — join order, five cells, length fixed at creation' },
      { code: 'int[] sorted = {154, 265, 301, 388, 412};', note: 'the sorted state — Divya first, Asha last' },
      { code: 'int n = km.length; // 5', note: 'the honest size law of lesson 2.4 — length is decided once' },
    ],
    note: 'Two int arrays, five cells each — the same numbers in two orders, and every algorithm in this lesson runs on one of them.',
  },
  {
    kind: 'para',
    text: 'The club’s first algorithmic question is the humblest: where does Chetan’s 388 actually sit? The question looks trivial — you can see the value in the third cell — but a program cannot see; a program can only compare. Searching is the craft of answering where-questions with nothing but comparisons, and Java has exactly two classic shapes for it on arrays: the linear walk, which works on any array whatsoever, and the binary halving, which works only on a sorted one. Both are loops. The difference is what the loop is allowed to know when it starts.',
  },
  { kind: 'heading', text: 'Searching: The Walk and the Halving' },
  {
    kind: 'para',
    text: 'Linear search — the sequential search of the textbooks — is the walk: start at index 0, compare the cell’s value against the target, return the index on a match, step right otherwise, and report failure once the last cell has said no. The word linear is arithmetic, not decoration: in the worst case the walk visits all n cells, one comparison each, so the cost grows in a straight line with the array’s length. Nothing about the data is assumed — no order, no preparation, no structure — which is exactly why the walk is always available and rarely the last word. The code is one loop, the same shape you have traced since lesson 2.2.',
  },
  {
    kind: 'algorithm',
    title: 'findLinear — the walk, in Java',
    lines: [
      { code: 'static int findLinear(int[] a, int target) {' },
      { code: '    for (int i = 0; i < a.length; i++) {', note: 'one cell per iteration — the walk itself' },
      { code: '        if (a[i] == target) {' },
      { code: '            return i; // the walk stops on the hit', note: 'the moment of the hit: the loop exits with the index in hand' },
      { code: '        }' },
      { code: '    }' },
      { code: '    return -1; // every cell visited — absent', note: 'the not-found sentinel: -1 is not a legal index, so it can never be confused with a real answer' },
      { code: '}' },
    ],
    note: 'findLinear(km, 388) returns 2; findLinear(km, 999) would return -1 — the sentinel for a value the ledger never logged.',
  },
  {
    kind: 'para',
    text: 'Run findLinear(km, 388) and the walk makes exactly three comparisons. The first reads a[0], Asha’s 412 — not 388 — so the loop steps on. The second reads a[1], Bala’s 265 — still not 388 — and steps on again. The third reads a[2], Chetan’s 388; the equality finally holds; the method returns 2 on the spot. Found at index 2 with 3 comparisons, and the cells holding 154 and 301 are never even glanced at.',
  },
  {
    kind: 'para',
    text: 'The same walk on other targets lays out the cost spectrum the Algorithms shelf will later name the best case and the worst case. Hunting Asha’s 412 is the best case: the very first cell matches, one comparison, done. Hunting Divya’s 154 is a longer walk — 412, 265, 388, 154 — four comparisons, because 154 lives at index 3 and every cell in front of it must clear first. And the worst walk on this array belongs to Esha’s 301 in the last cell: five comparisons, one per cell, reachable only by stepping past all four earlier cells. One law falls out of the census: a linear search’s cost is the target’s index plus one, and position is the whole story.',
  },
  {
    kind: 'table',
    caption: 'The comparison census for findLinear on the raw ledger',
    head: ['Target', 'Cells compared, in walk order', 'Index found', 'Comparisons'],
    rows: [
      ['412 (Asha)', '412', '0', '1'],
      ['388 (Chetan)', '412, 265, 388', '2', '3'],
      ['154 (Divya)', '412, 265, 388, 154', '3', '4'],
      ['301 (Esha)', '412, 265, 388, 154, 301', '4', '5'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the comparison column top to bottom and the arithmetic is unmistakable: the count is always the index plus one, because the walk cannot reach index i without first clearing the i cells in front of it. That is the honesty of linear search — the cost tracks position — and it is also the ceiling on its usefulness. If the ledger held a million members and the one you needed sat last, the walk would make a million comparisons, sorted or not. Order changes nothing for a walk; order changes everything for the halving that follows.',
  },
  {
    kind: 'figure',
    caption:
      'The two search shapes on the club’s ledger. Left — the linear walk for 388: three numbered probes step left to right, miss on 412 and 265, and hit 388 at index 2; cells 3 and 4 are never visited. Right — the binary halving for 154 on the sorted ledger: probe 1 lights the middle cell 301, the window halves from five cells to two, probe 2 lights the middle cell 154, and the window collapses to one cell — two probes in all.',
    svg: jav25ProbesSvg(),
  },
  {
    kind: 'para',
    text: 'Binary search earns its speed by refusing to look at most of the array. It maintains a window — a low index and a high index, the stretch of cells where the answer may still live — and at every step it compares the target with the middle cell of that window. One comparison closes the case three ways: a match ends the search, a middle value too small discards the left half, a middle value too large discards the right half. The window halves at every step, which is why a million sorted entries cost at most 20 probes — a bound the Algorithms shelf proves and this lesson borrows with its receipt attached.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The precondition: binary search demands order',
    text: 'Binary search is only correct on a sorted array. The moment the window halves, the method is betting on one promise: every cell left of the middle is smaller than or equal to the middle value, and every cell right of it is larger. On an unsorted array that promise is false; the halving can discard the very half that holds the target, and the search can report a present value as absent. No compiler checks this precondition and no runtime does either — it is a duty the caller owes the method. Sort first; then halve.',
  },
  {
    kind: 'algorithm',
    title: 'findBinary — the halving, in Java',
    lines: [
      { code: 'static int findBinary(int[] a, int target) {' },
      { code: '    int low = 0;', note: 'the window opens on the whole array' },
      { code: '    int high = a.length - 1;' },
      { code: '    while (low <= high) {', note: 'an empty window — low past high — ends the hunt' },
      { code: '        int mid = (low + high) / 2; // int division truncates', note: 'the probe: the window’s middle cell' },
      { code: '        if (a[mid] == target) {' },
      { code: '            return mid; // the hit' },
      { code: '        } else if (a[mid] < target) {' },
      { code: '            low = mid + 1; // discard the left half', note: 'the middle is too small — the target, if present, lives right' },
      { code: '        } else {' },
      { code: '            high = mid - 1; // discard the right half', note: 'the middle is too large — the target, if present, lives left' },
      { code: '        }' },
      { code: '    }' },
      { code: '    return -1; // the window emptied — absent' },
      { code: '}' },
    ],
    note: 'The window shrinks every iteration, so the loop terminates; on the sorted ledger findBinary(sorted, 154) returns 0 and findBinary(sorted, 412) returns 4.',
  },
  {
    kind: 'para',
    text: 'Two pieces of Java honesty live inside that loop, and both of them decide probe counts. First, the midpoint is computed with int division: (low + high) / 2 truncates toward zero — the same 7 / 2 = 3 behavior lesson 2.1 pinned — so a two-cell window hands the probe its left cell. Second, the window edges move past the middle, to mid + 1 and mid - 1, never merely to mid: the probe has already established that the middle cell is not the target, so keeping it in the window would be a wasted revisit. Every probe count this lesson reports is a consequence of those two lines, which is exactly why the exams keep asking about them.',
  },
  {
    kind: 'formula',
    name: 'the binary-search midpoint',
    latex: 'mid = (low + high) / 2',
    note: 'Integer division truncates: the middle of a two-cell window is its left cell — (0 + 1) / 2 = 0 in int arithmetic.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the binary-search probes on the sorted ledger',
    steps: [
      'Take the sorted ledger {154, 265, 301, 388, 412} and two targets from the roster: Esha’s 301 and Divya’s 154.',
      'So, hunt 301 first: the window opens full, low 0 to high 4, and the first probe computes mid = (0 + 4) / 2 = 2 and reads a[2] = 301 — the hit arrives immediately, and the method returns 2 after 1 comparison.',
      'Now, hunt 154: the same first probe lands on mid 2 and reads 301; since 301 > 154, the right half is discarded and high drops to mid - 1 = 1, leaving a two-cell window over indices 0 and 1.',
      'Check the second probe: mid = (0 + 1) / 2 = 0 — int division truncates 1 / 2 to 0 — and a[0] = 154, so the method returns 0 after 2 comparisons.',
      'Hence the probe census on this array: 301 costs 1 probe, 154 costs 2, and no target can cost more than 3, because $\\log_2 5 \\approx 2.32$ puts the honest worst-case band at 2 to 3 probes.',
    ],
    answer: '301: found at mid 2 with 1 comparison; 154: found at mid 0 with 2 comparisons — the window halved 5 cells → 2 → 1.',
  },
  {
    kind: 'para',
    text: 'The cost census deserves one breath of summary. Linear search is O(n): the walk may touch every cell, and on five cells that is a bargain — on a million it is a pilgrimage. Binary search is O(log n): each probe halves the window, and the halving ladder over 1,000,000 sorted entries bottoms out after at most 20 probes, since the base-2 logarithm of 1,000,000 is about 19.93. The O notation itself — what it promises, what it deliberately ignores, and how such claims are proved — is the Algorithms shelf’s property; what Java contributes is the loop shape that earns the claim. Borrowed results are labelled borrowed; that is how the chapters stay honest with each other.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Count the probes — a standing exam shape',
    text: 'The AP CS A course and the OCA/OCP registers both love search questions in one form: given the array and the target, count the probes. The discipline is mechanical but the traps are real. Write the window down, compute the midpoint with int division, decide which half survives, number every probe — and stop counting the instant one hits. Watch for the sorted precondition quietly missing from the setup, and remember the count the exam wants is comparisons, not cells merely glanced at.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'linear search', def: 'the walk — compare each cell from index 0 onward, return the index on a match, -1 after the last cell; correct on any array, worst case n comparisons.' },
      { term: 'probe', def: 'one comparison inside a search — one cell read against the target; the unit the exams count.' },
      { term: 'binary search', def: 'the halving — compare the target with the middle of a window, discard half, repeat; correct only on a sorted array.' },
      { term: 'the sorted precondition', def: 'the caller’s duty to hand binary search ordered data — unchecked by javac and by the JVM; a false promise makes the halving discard the half that holds the target.' },
      { term: 'best case, worst case', def: 'the luckiest and unluckiest inputs for a fixed algorithm — 1 comparison for the linear walk finding 412 at index 0, n for a target in the last cell or absent.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 25 part part-jav25-b.ts
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part B — the selection-sort passes figure + the sorting section
// ---------------------------------------------------------------------------

function jav25PassesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 392" role="img" aria-label="Selection sort’s four passes on the ledger, drawn as four panels. Each panel shows the array before the pass — green cells the sorted prefix, the amber cell the minimum the scan found — and the array after the pass below it, with a purple arc marking the swap. Pass 1 trades 154 with 412; pass 2 finds 265 already minimal and swaps nothing; pass 3 trades 301 with 388; pass 4 trades 388 with 412; the final row is all green — sorted.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="20" ${ff} font-size="12" fill="#64748b">green = sorted prefix · amber = the scan’s minimum · purple arc = the swap</text>`)

  // one 5-cell row; returns nothing, pushes cells
  const row = (x0: number, y: number, vals: number[], prefix: number, minIdx: number, dim: boolean[]) => {
    for (let i = 0; i < 5; i++) {
      const x = x0 + 50 * i
      let fill = '#e2e8f0'
      let stroke = '#94a3b8'
      let color = '#1e293b'
      if (i < prefix) {
        fill = '#059669'
        stroke = ''
        color = '#ffffff'
      } else if (i === minIdx) {
        fill = '#d97706'
        stroke = ''
        color = '#ffffff'
      }
      if (dim[i] && fill === '#e2e8f0') {
        stroke = ''
        color = '#64748b'
      }
      parts.push(`<rect x="${x}" y="${y}" width="46" height="30" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
      parts.push(`<text x="${x + 23}" y="${y + 20}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${vals[i]}</text>`)
    }
  }
  const swapArc = (xa: number, xb: number, yCells: number) => {
    const y = yCells - 4
    const yc = y - 22
    parts.push(`<path d="M ${xa} ${y} Q ${(xa + xb) / 2} ${yc} ${xb} ${y}" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
    parts.push(`<polygon points="${xa - 6},${y - 4} ${xa + 6},${y - 4} ${xa},${y + 4}" fill="#7c3aed"/>`)
    parts.push(`<polygon points="${xb - 6},${y - 4} ${xb + 6},${y - 4} ${xb},${y + 4}" fill="#7c3aed"/>`)
  }
  const bracket = (x0: number, k: number, y: number, label: string, color: string) => {
    const w = 50 * (k - 1) + 46
    parts.push(`<path d="M ${x0} ${y - 4} L ${x0} ${y + 2} L ${x0 + w} ${y + 2} L ${x0 + w} ${y - 4}" fill="none" stroke="${color}" stroke-width="2"/>`)
    parts.push(`<text x="${x0 + w / 2}" y="${y + 18}" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="${color}">${label}</text>`)
  }
  const sideLabel = (x: number, y: number, t: string) => {
    parts.push(`<text x="${x}" y="${y}" ${ff} font-size="12" fill="#64748b">${t}</text>`)
  }

  // ---- panel 1: pass 1 (top-left) ----
  parts.push(`<text x="24" y="48" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 1 — scan cells 0 to 4, minimum 154</text>`)
  row(24, 80, [412, 265, 388, 154, 301], 0, 3, [false, false, false, false, false])
  swapArc(47, 197, 80)
  sideLabel(280, 98, 'before')
  for (let i = 0; i < 5; i++) {
    parts.push(`<text x="${47 + 50 * i}" y="124" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  row(24, 136, [154, 265, 388, 412, 301], 1, -1, [false, false, false, false, false])
  sideLabel(280, 154, 'after')
  bracket(24, 1, 176, 'sorted: 1', '#059669')

  // ---- panel 2: pass 2 (top-right) ----
  parts.push(`<text x="402" y="48" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 2 — scan cells 1 to 4, minimum 265</text>`)
  row(402, 80, [154, 265, 388, 412, 301], 1, 1, [false, false, false, false, false])
  parts.push(`<text x="402" y="124" ${ff} font-size="12" fill="#64748b">no swap — 265 already sits at the front of the scan</text>`)
  sideLabel(658, 98, 'before')
  row(402, 136, [154, 265, 388, 412, 301], 2, -1, [false, false, false, false, false])
  sideLabel(658, 154, 'after')
  bracket(402, 2, 176, 'sorted: 2', '#059669')

  // ---- panel 3: pass 3 (bottom-left) ----
  parts.push(`<text x="24" y="232" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 3 — scan cells 2 to 4, minimum 301</text>`)
  row(24, 264, [154, 265, 388, 412, 301], 2, 4, [false, false, false, false, false])
  swapArc(147, 247, 264)
  sideLabel(280, 282, 'before')
  row(24, 320, [154, 265, 301, 412, 388], 3, -1, [false, false, false, false, false])
  sideLabel(280, 338, 'after')
  bracket(24, 3, 360, 'sorted: 3', '#059669')

  // ---- panel 4: pass 4 (bottom-right) ----
  parts.push(`<text x="402" y="232" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 4 — scan cells 3 to 4, minimum 388</text>`)
  row(402, 264, [154, 265, 301, 412, 388], 3, 4, [false, false, false, false, false])
  swapArc(575, 625, 264)
  sideLabel(658, 282, 'before')
  row(402, 320, [154, 265, 301, 388, 412], 5, -1, [false, false, false, false, false])
  sideLabel(658, 338, 'after')
  bracket(402, 5, 360, 'sorted: all 5 — 4 passes, 3 swaps', '#059669')

  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25b: Block[] = [
  { kind: 'heading', text: 'Sorting: Four Passes to Order' },
  {
    kind: 'para',
    text: 'Why sort at all? Because order is a purchase, and what it buys is the halving. Binary search’s 20-probe promise on a million entries is available only to arranged data; the sorted array is the ticket, and sorting is the price of the ticket. The club has its own reasons too: a ranked ledger answers who logged the most without a special maximum walk, it reads the season in one glance from lightest training load to heaviest, and it lets the distance file line up row by row with the city records. This lesson builds the order twice by hand — selection sort and insertion sort — and then shows the one-line industrial call the platform ships for the job.',
  },
  {
    kind: 'para',
    text: 'Selection sort grows a sorted prefix from the left edge of the array. An invariant — a statement that stays true at every step — carries the whole argument: after pass k, the first k cells hold the k smallest ledger values, in order. Each pass scans the unsorted region to the right of the prefix, finds its minimum, and swaps that minimum into position k, growing the prefix by exactly one cell. For an array of n cells the work is n - 1 passes, because when one cell remains unsorted it must already be the largest; the club’s five cells therefore need 4 passes. The honest surprise of this algorithm is how few of those passes actually move anything.',
  },
  {
    kind: 'algorithm',
    title: 'selectionSort — the prefix grows, in Java',
    lines: [
      { code: 'static void selectionSort(int[] a) {' },
      { code: '    for (int i = 0; i < a.length - 1; i++) {', note: 'passes 0 through a.length - 2 — the last cell lands sorted for free' },
      { code: '        int min = i; // the champion so far' },
      { code: '        for (int j = i + 1; j < a.length; j++) {', note: 'the scan — every unsorted cell challenges the champion' },
      { code: '            if (a[j] < a[min]) {' },
      { code: '                min = j; // a smaller value claims the crown' },
      { code: '            }' },
      { code: '        }' },
      { code: '        int swap = a[i];' },
      { code: '        a[i] = a[min];' },
      { code: '        a[min] = swap;', note: 'the trade — a self-swap when min == i, which moves nothing' },
      { code: '    }' },
      { code: '}' },
    ],
    note: 'The scan shrinks by one cell every pass; the swap is at most one per pass — the census this lesson counts is 4 passes and 3 real swaps on the ledger.',
  },
  {
    kind: 'para',
    text: 'Watch the ledger pass by pass. Pass 1 scans all five cells for the minimum, finds Divya’s 154 at index 3, and trades it with the 412 at index 0 — the array becomes {154, 265, 388, 412, 301}, and the sorted prefix is one cell old. Pass 2 scans indices 1 through 4, finds the minimum is 265, already sitting at index 1 — nothing moves, the code’s swap is a self-swap, and the honest count records zero swaps for this pass. Pass 3 scans indices 2 through 4, finds 301 at index 4, and trades it with the 388 at index 2, giving {154, 265, 301, 412, 388}. Pass 4 scans the last two cells, finds 388 at index 4, and trades it with 412 — and the ledger arrives at {154, 265, 301, 388, 412}. Four passes, and only 3 of them moved anything.',
  },
  {
    kind: 'para',
    text: 'Notice what each pass does not do: it never re-examines the prefix. Once 154 sits in cell 0, no later pass reads that cell again — the invariant guarantees it is finished, and the scan starts at i + 1 precisely to honor that guarantee. This is the first algorithm in the chapter whose loop bounds are not 0 to a.length - 1: the inner scan’s job shrinks as the outer loop succeeds, and reading the two loops together — the growing i, the shrinking j — is reading the algorithm. The figure below draws all four passes with the prefix in green and each pass’s chosen minimum in amber.',
  },
  {
    kind: 'figure',
    caption:
      'Selection sort’s four passes on the ledger. In each panel the top row is the array before the pass — green cells are the finished sorted prefix, the amber cell is the minimum the scan found — and the purple arc marks the swap; the bottom row is the array after the pass with the grown prefix bracketed. Pass 1 trades 154 into cell 0; pass 2 finds 265 already minimal and swaps nothing; pass 3 trades 301 with 388; pass 4 trades 388 with 412. Four passes, 3 real swaps, the ledger sorted.',
    svg: jav25PassesSvg(),
  },
  {
    kind: 'table',
    caption: 'The pass census for selection sort on the ledger',
    head: ['Pass', 'Scan range', 'Minimum found', 'Action', 'Array after the pass'],
    rows: [
      ['1', 'cells 0 to 4', '154 at index 3', '154 trades with 412', '{154, 265, 388, 412, 301}'],
      ['2', 'cells 1 to 4', '265 at index 1', 'none — already in place', '{154, 265, 388, 412, 301}'],
      ['3', 'cells 2 to 4', '301 at index 4', '301 trades with 388', '{154, 265, 301, 412, 388}'],
      ['4', 'cells 3 to 4', '388 at index 4', '388 trades with 412', '{154, 265, 301, 388, 412}'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Count the selection-sort swaps, pass by pass',
    steps: [
      'Take the raw ledger {412, 265, 388, 154, 301} and the pass rule: scan the unsorted region, trade its minimum to the region’s left edge.',
      'So, pass 1 scans cells 0 to 4: the champion starts at 412, drops to 265, drops again to 154 — the minimum lives at index 3 — and the trade exchanges cells 0 and 3, leaving {154, 265, 388, 412, 301}. That is swap number 1.',
      'Now, pass 2 scans cells 1 to 4, and 265 already fronts that region: 388 loses to 265, 412 loses, 301 loses — the minimum is 265 at index 1, the trade is a self-swap, and the honest count records nothing.',
      'Check pass 3: the region over cells 2 to 4 holds 388, 412 and 301; the minimum is 301 at index 4; cells 2 and 4 trade — swap number 2 — and the array becomes {154, 265, 301, 412, 388}.',
      'Then pass 4 scans cells 3 and 4, finds 388 at index 4, trades it with 412 — swap number 3 — and the ledger closes at {154, 265, 301, 388, 412}.',
      'Hence: 4 passes and 3 swaps, with the pass census confirming that only pass 2 sat still.',
    ],
    answer: '4 passes, 3 swaps — pass 2 trades nothing; passes 1, 3 and 4 each trade exactly one pair; the final array is {154, 265, 301, 388, 412}.',
  },
  {
    kind: 'para',
    text: 'Insertion sort is the card player’s algorithm, and it walks the same road in the opposite shoe. Where selection sort scans ahead and trades the minimum backward, insertion sort takes the next unsorted value — call it the key — and walks it leftward past larger values until it meets a smaller one or the wall at index 0. Written with adjacent swaps, each leftward step is a trade between neighbors: the key bubbles left one cell at a time. The sorted prefix still grows one cell per pass, but the passes now do different amounts of work, because how far the key travels depends on how disordered the ledger happens to be at that spot — a nearly sorted array barely makes it work at all.',
  },
  {
    kind: 'algorithm',
    title: 'insertionSort — the swap-adjacent walk, in Java',
    lines: [
      { code: 'static void insertionSort(int[] a) {' },
      { code: '    for (int i = 1; i < a.length; i++) {', note: 'pass i takes cell i’s value as the key' },
      { code: '        int j = i;' },
      { code: '        while (j > 0 && a[j - 1] > a[j]) {', note: 'the wall test: stop at index 0 or at a smaller neighbor — && short-circuits, as lesson 2.2 pinned' },
      { code: '            int swap = a[j - 1];' },
      { code: '            a[j - 1] = a[j];' },
      { code: '            a[j] = swap; // trade with the left neighbor' },
      { code: '            j--;' },
      { code: '        }' },
      { code: '    }' },
      { code: '}' },
    ],
    note: 'Every pass ends with the prefix one cell longer and still in order — the same invariant selection sort maintains, reached by neighbor-sized steps.',
  },
  {
    kind: 'para',
    text: 'The same ledger under insertion sort tells a different counting story with the same ending. Pass 1 takes the key 265 and trades it left past 412 — one adjacent swap — leaving {265, 412, 388, 154, 301}. Pass 2 takes the key 388, trades it past 412, and stops at the wall of 265 — one swap again. Pass 3 takes the key 154 and walks it all the way home: past 412, past 388, past 265 — three swaps — leaving {154, 265, 388, 412, 301}. Pass 4 takes the key 301, trades it past 412 and past 388, and stops behind 265 — two swaps. The final array is the familiar {154, 265, 301, 388, 412}, reached in 4 passes and 7 adjacent swaps: more trades than selection sort’s 3, but every one of them a tiny neighbor-sized step.',
  },
  {
    kind: 'table',
    caption: 'The pass census for insertion sort on the ledger',
    head: ['Pass', 'Key', 'Adjacent swaps', 'Array after the pass'],
    rows: [
      ['1', '265', '1 — past 412', '{265, 412, 388, 154, 301}'],
      ['2', '388', '1 — past 412', '{265, 388, 412, 154, 301}'],
      ['3', '154', '3 — past 412, 388, 265', '{154, 265, 388, 412, 301}'],
      ['4', '301', '2 — past 412, 388', '{154, 265, 301, 388, 412}'],
    ],
  },
  {
    kind: 'para',
    text: 'Put the two censuses side by side and the lesson’s honest arithmetic stands out: both algorithms made 4 passes, both arrived at {154, 265, 301, 388, 412}, yet selection sort spent 3 swaps while insertion sort spent 7. Neither number is a verdict. A swap is a different unit in the two programs — a long-range trade in one, a neighbor-step in the other — and the real cost census, which shape wins as arrays grow and by how much, is the Algorithms shelf’s to prove. What this chapter owns is the trace: the pass you can number, the swap you can point at, and the invariant you can check after every line. That trace is exactly what the exam registers will ask you to produce.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Merge sort, named — and left to its owning shelf',
    text: 'The third classic sort, merge sort, splits the array in half, sorts each half, and interleaves the two sorted halves by repeatedly taking the smaller front value. On the club’s five cells the split census is pinned: 5 splits as 2 + 3, the 3 splits again as 1 + 2, and everything bottoms out at single cells after 3 levels of splitting — the base-2 logarithm of 5 is about 2.32, and the ceiling gives 3. Why the interleaving always yields one fully sorted array — the invariant that the merge step preserves — is a proof, and proofs of that shape live on the Algorithms shelf. This chapter names the algorithm, counts its splits, and honors the border: the Java you would write for it is two loops you already own, plus the recursion that is the next section of this very lesson.',
  },
  {
    kind: 'para',
    text: 'When the club actually needs the ledger sorted, the honest everyday Java move is the bench the platform ships. Arrays.sort takes the array and rearranges it in place — the same array object, its cells reassigned — using an industrial-strength quicksort variant tuned for primitive arrays. One caution rides along from lesson 2.4’s two-worlds honesty: in place means the original order is gone, and since the join order is itself information — who arrived first — the careful move is to sort a copy and keep the original untouched. The Arrays utility bench holds the printer too: Arrays.toString renders an array as one bracketed, comma-separated line, which is how every trace in this lesson would appear on a console.',
  },
  {
    kind: 'algorithm',
    title: 'The industrial bench — Arrays.sort and its printer',
    lines: [
      { code: 'int[] ranking = Arrays.copyOf(km, km.length);', note: 'a copy — the join order survives the sort' },
      { code: 'Arrays.sort(ranking);', note: 'in place: ranking’s own cells are reassigned into order' },
      { code: 'System.out.println(Arrays.toString(ranking));', note: 'the printer — one line, brackets, commas' },
    ],
    note: 'The console line reads [154, 265, 301, 388, 412] — the sorted state, produced without a hand-written loop.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Count-the-passes — the free-response habit',
    text: 'AP CS A and the OCA/OCP registers ask sorting questions in one shape: given this array and this algorithm, what does the array look like after pass k — and how many swaps happen in total? The habit that scores is the one this section drilled. Draw the row of cells, mark the sorted prefix, scan the rest for the minimum (or walk the key left), write the array after each pass, and only then count. Students lose points guessing the count; nobody loses points drawing five boxes.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'selection sort', def: 'grow a sorted prefix by scanning the unsorted region for its minimum and trading it to the region’s left edge; n - 1 passes, and only the passes whose minimum was not already in place trade.' },
      { term: 'pass', def: 'one round of a sorting algorithm — in selection sort, one scan-and-trade that grows the prefix by one cell; in insertion sort, one key’s walk leftward.' },
      { term: 'sorted prefix', def: 'the left-hand cells already in final order — the invariant both hand sorts maintain; it grows by exactly one cell per pass.' },
      { term: 'insertion sort', def: 'take each key and trade it left past larger neighbors until it lands; 4 passes and 7 adjacent swaps on the ledger, the same sorted result as selection sort.' },
      { term: 'in-place sort', def: 'a sort that rearranges the given array’s own cells rather than building a new array — the original order is not preserved, so sort a copy when the order matters.' },
      { term: 'merge sort', def: 'split, sort each half, interleave the sorted halves; on 5 cells the split census is 5 → 2 + 3 → singles over 3 levels — the proof lives on the Algorithms shelf.' },
    ],
  },
  {
    kind: 'para',
    text: 'There is one more way to repeat work in Java, and it does not use a loop keyword at all. A method can call itself — hand a smaller piece of the problem to a fresh copy of its own code — and the technique, recursion, is the backbone of half the algorithms on the Algorithms shelf, merge sort included. It is also where the call stack, a mechanism you have used invisibly since chapter 1, finally steps into the light. The ledger’s sum, the one the for loop computed as 1,520 in lesson 2.4, is about to be computed again from the inside out.',
  },
]

// ---------------------------------------------------------------------------
// seat 25 part part-jav25-c.ts
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part C — the recursion-stack figure, the solution figures, the close,
//          the quiz and the exercises
// ---------------------------------------------------------------------------

function jav25StackSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 380" role="img" aria-label="The recursive sum as a call stack. Left: five frames, sum(km,0) through sum(km,4), stacked top to bottom, each waiting on the call below it; the bottom frame is the base case — one cell left — returning 301. Right: the unwind rail — 154 plus 301 is 455, 388 plus 455 is 843, 265 plus 843 is 1,108, and 412 plus 1,108 is 1,520 — with up arrows showing answers climbing back to the top frame.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="26" ${ff} font-size="13" font-weight="600" fill="#1e293b">The recursive sum — five calls, then four additions</text>`)
  // ---- left column: the frames ----
  const frame = (y: number, l1: string, l2: string, base: boolean) => {
    const fill = base ? '#059669' : '#e2e8f0'
    const stroke = base ? '#059669' : '#94a3b8'
    parts.push(`<rect x="24" y="${y}" width="330" height="42" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="40" y="${y + 18}" ${ff} font-size="13" font-weight="600" fill="${base ? '#ffffff' : '#1e293b'}">${l1}</text>`)
    parts.push(`<text x="40" y="${y + 34}" ${ff} font-size="12" fill="${base ? '#ffffff' : '#334155'}">${l2}</text>`)
  }
  frame(50, 'sum(km, 0)', 'waiting on 412 + sum(km, 1)', false)
  frame(112, 'sum(km, 1)', 'waiting on 265 + sum(km, 2)', false)
  frame(174, 'sum(km, 2)', 'waiting on 388 + sum(km, 3)', false)
  frame(236, 'sum(km, 3)', 'waiting on 154 + sum(km, 4)', false)
  frame(298, 'sum(km, 4)', 'base case: one cell left — returns 301', true)
  // call arrows in the gaps between frames
  const gaps = [92, 154, 216, 278]
  for (const g of gaps) {
    parts.push(`<line x1="36" y1="${g + 4}" x2="36" y2="${g + 10}" stroke="#2563eb" stroke-width="1.5"/><polygon points="31,${g + 10} 41,${g + 10} 36,${g + 16}" fill="#2563eb"/>`)
    parts.push(`<text x="48" y="${g + 14}" ${ff} font-size="12" fill="#2563eb">call</text>`)
  }
  parts.push(`<text x="24" y="364" ${ff} font-size="12" fill="#64748b">the stack grows downward — the base case is the floor</text>`)
  // ---- right column: the unwind rail ----
  parts.push(`<text x="400" y="40" ${ff} font-size="13" font-weight="600" fill="#1e293b">the unwind — answers climb back up</text>`)
  const chip = (y: number, text: string, final: boolean) => {
    const fill = final ? '#059669' : '#e2e8f0'
    const stroke = final ? '#059669' : '#94a3b8'
    parts.push(`<rect x="400" y="${y}" width="336" height="42" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="568" y="${y + 26}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${final ? '#ffffff' : '#1e293b'}">${text}</text>`)
  }
  chip(236, 'sum(km, 3) completes: 154 + 301 = 455', false)
  chip(174, 'sum(km, 2) completes: 388 + 455 = 843', false)
  chip(112, 'sum(km, 1) completes: 265 + 843 = 1,108', false)
  chip(50, 'sum(km, 0) completes: 412 + 1,108 = 1,520', true)
  // up arrows between chips
  for (const g of [92, 154, 216]) {
    parts.push(`<line x1="748" y1="${g + 16}" x2="748" y2="${g + 8}" stroke="#059669" stroke-width="1.5"/><polygon points="743,${g + 10} 753,${g + 10} 748,${g + 4}" fill="#059669"/>`)
  }
  // the long rise from the base case to the lowest chip
  parts.push(`<line x1="748" y1="334" x2="748" y2="290" stroke="#059669" stroke-width="1.5"/><polygon points="743,292 753,292 748,286" fill="#059669"/>`)
  parts.push(`<text x="740" y="336" text-anchor="end" ${ff} font-size="12" fill="#059669">301 rises</text>`)
  parts.push(`<text x="400" y="298" ${ff} font-size="12" fill="#64748b">the base case answers first — its 301 rises</text>`)
  parts.push(`<text x="400" y="318" ${ff} font-size="12" fill="#64748b">four additions later, the top frame returns 1,520</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function jav25LadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 316" role="img" aria-label="The halving ladder for one million sorted entries. The start rung holds one million cells; probe 1 halves it to 500,000; probe 2 to 250,000; probe 3 to 125,000; an ellipsis rung shows every probe halving the survivors; after k probes the window is halved k times over; the window reaches one cell — 20 probes at most; and the bound rung reads log2 of one million is about 19.93, so at most 20 probes. A note contrasts the linear walk that could need all one million cells.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="26" ${ff} font-size="13" font-weight="600" fill="#1e293b">The halving ladder — one million sorted entries</text>`)
  parts.push(`<line x1="64" y1="44" x2="64" y2="272" stroke="#94a3b8" stroke-width="2"/>`)
  parts.push(`<line x1="304" y1="44" x2="304" y2="272" stroke="#94a3b8" stroke-width="2"/>`)
  const rung = (y: number, fill: string, inner: string, right: string, color: string, bold: boolean) => {
    parts.push(`<rect x="64" y="${y}" width="240" height="18" rx="3" fill="${fill}"/>`)
    parts.push(`<text x="184" y="${y + 13}" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="#ffffff">${inner}</text>`)
    parts.push(`<text x="320" y="${y + 13}" ${ff} font-size="12"${bold ? ' font-weight="600"' : ''} fill="${color}">${right}</text>`)
  }
  rung(52, '#334155', 'start', '1,000,000 cells — the full sorted window', '#334155', false)
  rung(80, '#64748b', 'probe 1', 'halves it — 500,000 cells left', '#334155', false)
  rung(108, '#64748b', 'probe 2', '250,000 cells left', '#334155', false)
  rung(136, '#64748b', 'probe 3', '125,000 cells left', '#334155', false)
  parts.push(`<text x="184" y="170" text-anchor="middle" ${ff} font-size="14" fill="#64748b">…</text>`)
  parts.push(`<text x="320" y="170" ${ff} font-size="12" fill="#64748b">every probe halves the survivors — the ladder keeps going</text>`)
  rung(192, '#64748b', 'probe k', 'after k probes the window is halved k times over', '#334155', false)
  rung(220, '#059669', 'one cell', 'the window is down to 1 cell — 20 probes at most', '#059669', true)
  rung(248, '#d97706', 'the bound', 'log2(1,000,000) ≈ 19.93 → at most 20 probes', '#d97706', true)
  parts.push(`<text x="24" y="296" ${ff} font-size="12" fill="#334155">linear search could need all 1,000,000 cells — the O(n) walk beside the O(log n) halving</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function jav25FallSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 340" role="img" aria-label="Factorial with the base case deleted. Left column: frames fact(5), fact(4), fact(3), an ellipsis, fact(1) marked with a dashed emerald outline as the missing floor, then fact(0) and fact(-1), each wanting the next call; a red band at the bottom reads StackOverflowError — the frame budget is spent. Right column: the reasons — each caller parks a return address, no frame can be discarded, the fix is returning 1 when n reaches 1, and past the floor the countdown sails into the negatives with no ground.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="26" ${ff} font-size="13" font-weight="600" fill="#1e293b">The floorless fall — factorial with no base case</text>`)
  const frame = (y: number, stroke: string, dash: string, label: string, labelColor: string) => {
    parts.push(`<rect x="24" y="${y}" width="300" height="28" rx="4" fill="#e2e8f0"${dash ? ` stroke="${stroke}" stroke-width="1.5" stroke-dasharray="5 3"` : ` stroke="${stroke}" stroke-width="1.5"`}/>`)
    parts.push(`<text x="40" y="${y + 18}" ${ff} font-size="12" font-weight="600" fill="${labelColor}">${label}</text>`)
  }
  frame(48, '#94a3b8', '', 'fact(5) — wants 5 × fact(4)', '#1e293b')
  frame(84, '#94a3b8', '', 'fact(4) — wants 4 × fact(3)', '#1e293b')
  frame(120, '#94a3b8', '', 'fact(3) — wants 3 × fact(2)', '#1e293b')
  parts.push(`<rect x="24" y="156" width="300" height="28" rx="4" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="174" y="174" text-anchor="middle" ${ff} font-size="12" fill="#64748b">… the descent continues …</text>`)
  frame(192, '#059669', 'dash', 'fact(1) — the floor belongs here', '#1e293b')
  frame(228, '#d97706', '', 'fact(0) — wants 0 × fact(-1)', '#1e293b')
  frame(264, '#dc2626', '', 'fact(-1) — still falling, no ground', '#1e293b')
  parts.push(`<text x="344" y="42" ${ff} font-size="13" font-weight="600" fill="#1e293b">why it cannot stop</text>`)
  parts.push(`<text x="344" y="66" ${ff} font-size="12" fill="#334155">fact(5) cannot answer until fact(4) does</text>`)
  parts.push(`<text x="344" y="102" ${ff} font-size="12" fill="#334155">every caller parks a return address</text>`)
  parts.push(`<text x="344" y="138" ${ff} font-size="12" fill="#334155">the JVM keeps every frame — none discarded</text>`)
  parts.push(`<text x="344" y="174" ${ff} font-size="12" fill="#64748b">the descent repeats — no line says stop</text>`)
  parts.push(`<text x="344" y="210" ${ff} font-size="12" font-weight="600" fill="#059669">the fix: return 1 the moment n reaches 1</text>`)
  parts.push(`<text x="344" y="246" ${ff} font-size="12" fill="#d97706">past the floor, the countdown sails on</text>`)
  parts.push(`<text x="344" y="282" ${ff} font-size="12" fill="#dc2626">into the negatives — Esha’s ladder, no ground</text>`)
  parts.push(`<rect x="24" y="302" width="712" height="26" rx="4" fill="#dc2626"/>`)
  parts.push(`<text x="380" y="320" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="#ffffff">StackOverflowError — the frame budget is spent</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25c: Block[] = [
  { kind: 'heading', text: 'Recursion: The Method That Calls Itself' },
  {
    kind: 'para',
    text: 'Recursion is a method calling itself on a smaller version of the same problem. The shape is always two-part: a base case, the smallest version the method answers directly, and a recursive case, which shrinks the problem by one step and hands the shrunken version to a fresh call of the same method. The definition sounds circular until you notice it is a countdown — every call lands one step closer to the base case — and the countdown is what keeps the circle from closing. Java needs no special syntax for it: an ordinary method whose body contains its own name is already a recursion.',
  },
  {
    kind: 'para',
    text: 'The club’s total — the 1,520 km the for loop of lesson 2.4 accumulated — is the natural first recursion, because an array sum has a beautifully self-similar shape. The sum of the whole ledger is Asha’s 412 plus the sum of the four-cell tail {265, 388, 154, 301}; that tail’s sum is 265 plus the sum of {388, 154, 301}; and so on down to a single cell, whose sum is simply its own value. The sum of many cells is defined in terms of the sum of fewer cells — exactly one fewer each time — until the definition lands on the base case and stops shrinking.',
  },
  {
    kind: 'algorithm',
    title: 'The recursive sum — five calls, four additions',
    lines: [
      { code: 'static int sum(int[] a, int start) {' },
      { code: '    if (start == a.length - 1) {' },
      { code: '        return a[start]; // the base case: one cell left', note: 'the floor — a one-cell view sums to itself, no call needed' },
      { code: '    }' },
      { code: '    return a[start] + sum(a, start + 1); // shrink by one', note: 'the recursive case: hold a[start], trust the tail to the next call' },
      { code: '}' },
    ],
    note: 'sum(km, 0) computes 1,520 — the same total the loop produced, by a different road.',
  },
  {
    kind: 'para',
    text: 'Run sum(km, 0) and the calls stack up, five of them. The first call takes the whole ledger and cannot answer yet — it needs sum(km, 1) first — so it waits, holding 412 aside. The second call takes the four-cell view and likewise waits on sum(km, 2), holding 265 aside; the third holds 388 aside and waits on sum(km, 3); the fourth holds 154 aside and waits on sum(km, 4). The fifth call opens on a one-cell view — Esha’s 301 — and this is the base case: it answers 301 immediately, calling nothing. Five calls deep, and the descent is over.',
  },
  {
    kind: 'figure',
    caption:
      'The recursive sum as a call stack. Left — the five frames of sum, each waiting on the call below it; the bottom frame is the base case, one cell left, which answers 301 on its own. Right — the unwind: the base case’s 301 rises, and each waiting frame completes its deferred addition — 154 + 301 = 455, then 388 + 455 = 843, then 265 + 843 = 1,108 — until the top frame closes the computation with 412 + 1,108 = 1,520. Five calls, four additions.',
    svg: jav25StackSvg(),
  },
  {
    kind: 'para',
    text: 'The answers then climb back up — the unwind. The base case’s 301 returns to the fourth call, which completes its waiting addition: 154 + 301 = 455. That 455 returns to the third call: 388 + 455 = 843. Up again: 265 + 843 = 1,108. And the topmost call finally closes the ledger: 412 + 1,108 = 1,520 — the same total the loop computed, arriving from the bottom instead of the top. What makes all this possible is the call stack, the JVM’s stack of frames: one frame per call, each holding its own return address and its own waiting values, exactly the machinery chapter 1 promised the runtime would provide. The stack is why recursion works — and, as this section’s warning will show, the stack is also recursion’s budget.',
  },
  {
    kind: 'para',
    text: 'The same shape, minus the array, is the factorial — the product of a countdown. Mathematicians write it 5!, read aloud as five factorial, and its value is 5 × 4 × 3 × 2 × 1 = 120. As a recursion it is the sum’s twin: the factorial of 5 needs the factorial of 4, which needs the factorial of 3, and so on down to the factorial of 1, which the base case answers directly as 1. Then the products climb back up the stack — 2 × 1 = 2, then 3 × 2 = 6, then 4 × 6 = 24, then 5 × 24 = 120 — five frames, four multiplications, one answer.',
  },
  {
    kind: 'algorithm',
    title: 'The recursive factorial — the countdown',
    lines: [
      { code: 'static int fact(int n) {' },
      { code: '    if (n <= 1) {' },
      { code: '        return 1; // the floor — the countdown lands', note: 'the base case: fact(1) answers 1 and calls nothing' },
      { code: '    }' },
      { code: '    return n * fact(n - 1); // shrink by one', note: 'hold n, trust the smaller countdown to the next call' },
      { code: '}' },
    ],
    note: 'fact(5) computes 120: the frames fact(5), fact(4), fact(3), fact(2), fact(1) — the last one the base case.',
  },
  {
    kind: 'para',
    text: 'Factorials climb fast, and honesty about that climb is part of the craft. The countdown from 5 is toy-sized, but every extra factor multiplies the product by the next integer, and the product races toward the int range pinned in lesson 2.1 — the same 32-bit ceiling that wraps at its extremes. The Core Java ground itself makes the move a working programmer makes: when a probability computation needs factorials that dwarf int, it reaches for BigInteger, the arbitrary-length integer class, where multiplication is a method call rather than the * operator. The lesson is the one the wraparound circle taught back then: know your type’s ceiling before you trust your loop — or your recursion.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The base-case law — every descent needs a floor',
    text: 'Delete the base case and the method never stops calling. fact would sail past 1, past 0, into negative arguments forever — except the JVM does not have forever: every call parks a frame on the call stack, frames are not free, and the pile dies as StackOverflowError, the pinned fate of floorless recursion. Esha’s ladder is the metaphor to keep: every step down needs a ground to land on, and the base case is that ground. Before you write any recursive method, write the line that stops it.',
  },
  {
    kind: 'para',
    text: 'The most famous recursion is also the most instructive trap. The Fibonacci recurrence defines each value as the sum of the two before it — fib(5) is fib(4) plus fib(3), all the way down to base cases — and fib(5) = 5 lands correctly by the countdown. The trouble is the shape of the call tree: fib(5) needs fib(4) and fib(3), but fib(4) also needs fib(3), and fib(3) appears again beneath both — the naive tree recomputes fib(2) three times before the arithmetic is done. Work repeats, calls multiply, and the cost grows explosively — the exponential honesty the Algorithms shelf quantifies and then repairs with the memoization idea. The Java lesson stands on its own: two recursive calls per frame is a tree, not a chain, and trees of calls must be counted before they are trusted.',
  },
  {
    kind: 'algorithm',
    title: 'The naive Fibonacci — the caution',
    lines: [
      { code: 'static int fib(int n) {' },
      { code: '    if (n <= 1) {' },
      { code: '        return n; // the base cases: fib(0) = 0, fib(1) = 1' },
      { code: '    }' },
      { code: '    return fib(n - 1) + fib(n - 2); // two calls — a tree, not a chain', note: 'each frame spawns two more — the recomputation census is the Algorithms shelf’s' },
      { code: '}' },
    ],
    note: 'fib(5) returns 5, correctly, while silently recomputing fib(2) three times inside its call tree.',
  },
  {
    kind: 'para',
    text: 'None of this says recursion is the better tool for the ledger. The sum, the maximum, the count — the chapter’s flat walks — are cleaner as loops, and Java’s for-each makes them nearly self-writing. Recursion earns its keep where the problem itself is nested: a tree of trails inside trails, a folder of folders, the divide-and-conquer shapes — merge sort among them — where each call genuinely handles a smaller, independent piece. The working discipline is to know both roads to every repeated computation: the loop that accumulates across the array, and the recursion that hands the tail to itself. The exam registers, true to form, will ask you to trace both.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'recursion', def: 'a method calling itself on a smaller version of the same problem — always two parts, a base case answered directly and a recursive case that shrinks by one step.' },
      { term: 'base case', def: 'the smallest version a recursive method answers without calling itself — the floor of the descent: the sum’s one-cell view, the factorial’s n ≤ 1.' },
      { term: 'call stack', def: 'the JVM’s stack of frames — one frame per method call, each holding its return address and its own local values; the machinery that makes recursion work.' },
      { term: 'frame', def: 'one call’s slot on the call stack — created at the call, held while the callee runs, discarded when the call returns.' },
      { term: 'unwind', def: 'the rising half of a recursion — the base case’s answer returning through the waiting frames, each completing its deferred work: 455, then 843, then 1,108, then 1,520.' },
      { term: 'StackOverflowError', def: 'the error thrown when the call stack’s frame budget is spent — the fate of every recursion that forgets its base case.' },
    ],
  },
  { kind: 'heading', text: 'The Three Disciplines' },
  {
    kind: 'para',
    text: 'This lesson carried three disciplines, and all three are exam shapes as much as engineering habits. First, the sorted precondition: binary search is honest only on ordered data, and the duty to order it belongs to the caller. Second, the base case: every recursion needs its floor, and the two questions that catch floorless code early are what is the smallest version, and who answers it. Third, the cost census: the probe counts, the pass counts, the swap counts — the honest arithmetic that separates a lucky trace from a guaranteed one. The Algorithms shelf hands you the proofs; the AP CS A recursion unit and the OCA/OCP predict-the-output questions hand you exactly these traces.',
  },
  {
    kind: 'para',
    text: 'With this lesson the chapter’s data arc closes. Lesson 2.1 pinned the types, 2.2 the control flow that walks them, 2.3 the strings that name the trails, 2.4 the arrays that hold the ledger — and 2.5 the algorithms that search it, order it and recompute it: the linear 3-comparison find, the binary 1-probe mid hit, the selection sort’s 4 passes and 3 swaps, the recursive 5-call sum. Six lessons — five seats and the review — form the whole, the spine reading types → control flow → strings → arrays → algorithms → census. The AP CS A unit list is now fully walked too: types, boolean logic, selection, loops, arrays including the two-dimensional trips matrix, and exactly this seat’s searching, sorting and recursion.',
  },
  {
    kind: 'para',
    text: 'One step remains before the club’s programs stop being paperwork and start being a system. Every array so far has held primitives or strings; chapter 3 gives the ledger classes of its own — Trail objects with a name, a height and a trip count, Member objects with a tier and a fee — and the arrays of references from lesson 2.4 become arrays of objects, sortable by any field the class exposes. The searching and sorting of this lesson will not change shape: order will still be a precondition, the base case will still be a floor, and the probe counts will still be counted one comparison at a time. The structures stay fundamental — that is the chapter’s promise and its title.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The raw ledger {412, 265, 388, 154, 301} is handed to findLinear with Divya’s 154 as the target. How many comparisons does the walk make, and at which index does it return?',
        options: [
          '1 comparison, returning index 3 — the smallest value is always found first.',
          '3 comparisons, returning index 2 — the walk mirrors the Chetan trace.',
          '4 comparisons, returning index 4 — the walk visits every cell once.',
          '5 comparisons, returning index 3 — a five-cell array always costs five comparisons.',
          '4 comparisons, returning index 3 — the walk clears 412, 265 and 388 before reading the hit at index 3.',
        ],
        answer: 4,
        explain:
          'The walk compares cell by cell from index 0: 412 is not 154, 265 is not 154, 388 is not 154 — three misses — and the fourth comparison reads a[3] = 154, so the loop returns 3 immediately, never touching index 4. Option 0 confuses value with position: the smallest value sits at index 3, and only the lucky 412 at index 0 yields a 1-comparison find. Option 1 pastes Chetan’s 388 trace — found at index 2 with 3 comparisons — onto the wrong target. Option 2 gets the count but not the index: the walk stops on the hit, and the hit is at index 3; index 4 holds Esha’s 301 and is never read. Option 3 forgets the early return — five comparisons happen only when the target sits in the last cell or is absent, and here the hit stops the walk at four.',
      },
      {
        q: 'On the sorted ledger {154, 265, 301, 388, 412}, findBinary hunts for 301. What exactly do the probes do?',
        options: [
          'It probes index 0 first, because the window’s low end starts at 0.',
          'Two probes: mid 2 reads 301, then the search restarts linearly from index 0 to be sure.',
          'Three probes: mid 2, then mid 1, then mid 0, walking down to the target.',
          'Five probes — binary search must inspect every cell before it can answer.',
          'One probe: mid = (0 + 4) / 2 = 2, a[2] is exactly 301, and the method returns 2 on the spot.',
        ],
        answer: 4,
        explain:
          'The window opens full, low 0 to high 4; the midpoint is (0 + 4) / 2 = 2 in int arithmetic; a[2] = 301 equals the target, so the search returns 2 after a single comparison — the lucky one-probe case pinned on this array. Option 0 mistakes the window’s edge for its middle. Option 1 invents a linear fallback no binary search performs — and the honest two-probe story belongs to the 154 trace. Option 2 walks down the array as if probing could continue after a hit: the first probe already answered, and the worst case on five cells is 3 probes (the 412 hunt), not this one. Option 3 discards the entire point of halving — binary search never inspects every cell, and a million sorted entries cost at most 20 probes.',
      },
      {
        q: 'Selection sort runs on the raw ledger {412, 265, 388, 154, 301}. How many passes does it complete, and how many swaps does it perform?',
        options: [
          '4 passes and 3 swaps.',
          '5 passes and 4 swaps.',
          '4 passes and 4 swaps.',
          '3 passes and 2 swaps.',
          '5 passes and 5 swaps.',
        ],
        answer: 0,
        explain:
          'Each pass grows the sorted prefix by one cell, and the last cell lands for free, so five cells need 4 passes — a.length - 1 in the loop. Pass 1 trades 154 with 412, pass 3 trades 301 with 388, pass 4 trades 388 with 412, and pass 2 finds 265 already minimal, so the honest count is 3 swaps. Option 1 adds a useless fifth pass and miscounts pass 2 as a trade. Option 2 keeps the right pass count but forgets that pass 2 is a self-swap that moves nothing. Option 3 stops early — after 3 passes the array still reads {154, 265, 301, 412, 388}, and 388 must yet trade with 412 — and it undercounts the swaps. Option 4 double-errors: the fifth pass would scan a one-cell region, and most passes trade at most once, never all of them.',
      },
      {
        q: 'The recursive sum computes 1,520 over the ledger with a one-element base case. How many calls to sum does the computation take?',
        options: [
          '4 calls — one per element after the first, since the first element is added outside.',
          '6 calls — the five elements plus one more call on the empty tail.',
          '10 calls — every pair of neighbors needs its own call.',
          '5 calls — the descent opens windows of size 5, 4, 3, 2 and 1, the last being the base case, and four unwinds add the waiting values.',
          '1 call — the method loops internally and never really recurses.',
        ],
        answer: 3,
        explain:
          'The descent is sum(km, 0) through sum(km, 4): five frames, one per element, because each call holds one cell’s value aside, and the fifth call opens on a one-cell view — the base case, returning 301 directly; then four unwinds climb: 154 + 301 = 455, 388 + 455 = 843, 265 + 843 = 1,108, 412 + 1,108 = 1,520. Option 0 would leave the last element unvisited — every element needs its frame. Option 1 honestly describes the other classic formulation, an empty-tail base case that returns 0 on an empty window; that version does take 6 calls, but this lesson pinned the one-element floor. Option 2 invents pairwise calls — nothing in the method works on pairs. Option 4 denies the mechanism: each call is a separate frame with its own return address, the opposite of an internal loop.',
      },
      {
        q: 'A club member hands findBinary an UNSORTED copy of the ledger by mistake and searches for a value that is present. What happens?',
        options: [
          'The compiler rejects the call — javac proves the argument array is unsorted.',
          'The program compiles and runs, but the halving can discard the half that holds the target, so the search may report -1 for a value that is present.',
          'The JVM throws ArrayIndexOutOfBoundsException on the first probe.',
          'The method quietly sorts the array before probing.',
          'The loop never terminates — the missing order traps it forever.',
        ],
        answer: 1,
        explain:
          'The sorted precondition is a duty of the caller, checked by no one: javac checks types, not order, so the call is perfectly legal — option 0 is wrong. The probes stay in bounds, because mid is always between low and high, so nothing crashes — option 2 is wrong. The failure is an answer-shaped lie instead of an exception: a middle value that means nothing can send the window away from the target, and the loop ends with an empty window and -1 reported for a value that is there. Option 3 invents a sort that findBinary, which only reads, never performs. Option 4 is wrong about termination: every iteration either returns or shrinks the window by at least one cell, so low eventually passes high. The discipline stands: sort first, then halve.',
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
            q: 'Trace findLinear on the raw ledger for Esha’s 301. List every comparison the walk makes in order, name the index it returns, and state the comparison count. Why is this the worst case for a five-cell array?',
            solution: [
              'Take the raw ledger {412, 265, 388, 154, 301}: the walk starts at index 0 and moves right one cell per comparison, stopping only on a hit.',
              'So, the walk compares a[0] = 412 with 301 — no match; then a[1] = 265 — no; then a[2] = 388 — no; then a[3] = 154 — no.',
              'Now, a[4] = 301 equals the target, so the loop returns 4 immediately; there is no fifth cell to visit after it.',
              'Check the tally: the comparisons were 412, 265, 388, 154, 301 — five of them, one per cell from index 0 to 4.',
              'Hence the walk makes 5 comparisons and returns 4 — the worst case, cost n on n cells, because the target sits in the very last cell and every earlier cell must clear first; contrast the pinned 388 trace (3 comparisons, index 2) and Divya’s 154 (4 comparisons, index 3).',
            ],
            answer: 'Found at index 4 with 5 comparisons — the worst case for a five-cell walk: one comparison per cell, the target last.',
          },
          {
            q: 'Selection sort, mid-flight. After two passes the ledger reads {154, 265, 388, 412, 301}. Trace pass 3 completely: the scan range, the minimum it finds, the trade it performs, and the array after the pass.',
            solution: [
              'Take the state after pass 2: the sorted prefix covers cells 0 and 1, so pass 3 scans cells 2 through 4 — the values 388, 412 and 301.',
              'So, the scan walks right looking for the minimum: 388 is champion at first, 412 loses to it, and 301 wins — the minimum is 301 at index 4.',
              'Now, the trade exchanges cells 2 and 4: 388 and 301 swap places, giving {154, 265, 301, 412, 388}.',
              'Check the invariant: the prefix {154, 265, 301} is sorted, and every cell beyond it holds a value greater than or equal to 301 — the pass kept the promise.',
              'Hence pass 3 performs the sort’s second real swap; after pass 4 (388 trades with 412) the ledger closes at {154, 265, 301, 388, 412} — 4 passes, 3 swaps in all.',
            ],
            answer: 'Pass 3 scans cells 2 to 4, finds the minimum 301 at index 4, trades it with 388 at cell 2, and leaves {154, 265, 301, 412, 388} — the sort’s second real swap.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace findBinary on the sorted ledger {154, 265, 301, 388, 412} for Asha’s 412. Show low, high and mid for every probe, count the comparisons, and place the count inside the honest 2-to-3 probe band.',
            solution: [
              'Take the sorted ledger and the full window: low 0, high 4; the target 412 is the largest value in the ledger, the far end of the sorted order.',
              'So, probe 1 computes mid = (0 + 4) / 2 = 2 and reads a[2] = 301; since 301 is smaller than 412, low rises to mid + 1 = 3 — the left half is gone.',
              'Now, probe 2 computes mid = (3 + 4) / 2 = 3 — integer division, 7 / 2 = 3, the truncation lesson 2.1 pinned — and reads a[3] = 388; still smaller, so low rises to 4.',
              'Then probe 3 computes mid = (4 + 4) / 2 = 4 and reads a[4] = 412 — the hit; the method returns 4.',
              'Check the window sizes across the hunt: 5 cells, then 2, then 1 — the halving held every step.',
              'Hence 412 costs 3 comparisons, the ceiling of the honest band — $\\log_2 5 \\approx 2.32$ means 2 to 3 probes for any target on this array; 301 lands the 1-probe lucky case and 154 the 2-probe walk.',
            ],
            answer: '412 is found at index 4 after 3 probes — mid 2 reads 301, mid 3 reads 388, mid 4 reads 412 — the band’s ceiling.',
          },
          {
            q: 'Trace the recursive factorial: fact(5) with the base case fact(1) = 1. Draw the descent as a chain and the unwind as a chain of products, and land the final value.',
            solution: [
              'Take fact(5): it cannot answer yet, because its value is 5 multiplied by whatever fact(4) returns — so the calls descend, fact(5) → fact(4) → fact(3) → fact(2) → fact(1).',
              'So, fact(1) is the floor: the base case returns 1 without calling anything, and five frames now sit on the stack, the bottom one holding the seed of the answer.',
              'Now, the unwind multiplies on the way up: fact(2) completes as 2 × 1 = 2; fact(3) completes as 3 × 2 = 6; fact(4) completes as 4 × 6 = 24.',
              'Then fact(5) closes the countdown as 5 × 24 = 120 — the pinned product 5 × 4 × 3 × 2 × 1.',
              'Check the census: 5 frames, 4 unwinding multiplications — the same shape as the recursive sum’s 5 calls and 4 unwinds.',
              'Hence 5! = 120, with the descent and the unwind mirroring the ledger-sum walk exactly.',
            ],
            answer: '5! = 120 — five frames down (fact(5) to fact(1), the base case) and four products up (2, 6, 24, 120).',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club upgrades to a sorted ledger of 1,000,000 trail-log entries. Argue the 20-probe bound: why does binary search need at most 20 probes there, and what could linear search cost in the worst case?',
            solution: [
              'Take the sorted million and the halving law: each probe either hits or discards half of the remaining window — one comparison removes half the candidates.',
              'So, after probe 1 at most 500,000 cells can still hold the target; after probe 2, at most 250,000; every probe divides the survivors by 2.',
              'Now, after k probes at most $1{,}000{,}000 \\div 2^{k}$ cells remain in the window — the window is down to one cell when $2^{k}$ has climbed to the full million.',
              'Check the arithmetic: $\\log_2(1{,}000{,}000) \\approx 19.93$ — pinned — so after 19 halvings a sliver more than one cell survives, and the 20th probe closes the case: at most 20 probes.',
              'Hence binary search answers over the million in at most 20 probes — $O(\\log n)$ — while a linear walk could need all 1,000,000 comparisons in the worst case, the $O(n)$ census the Algorithms shelf proves and this seat borrows with its receipt.',
            ],
            answer: 'At most 20 probes, because each probe halves the window and the base-2 logarithm of 1,000,000 is about 19.93; linear search could need all 1,000,000 comparisons.',
            figures: [
              {
                caption:
                  'The halving ladder: the million-cell window halves to 500,000, then 250,000, then 125,000 — every probe dividing the survivors — until one cell remains and the bound rung reads log2 of one million ≈ 19.93, so 20 probes at most.',
                svg: jav25LadderSvg(),
              },
            ],
          },
          {
            q: 'A club member writes factorial with the base case forgotten: the method always returns n multiplied by fact(n - 1). What does the JVM do, in order, and what error ends the run? Name the one-line fix.',
            solution: [
              'Take the floorless method: fact(5) calls fact(4), fact(4) calls fact(3) — and the countdown sails past fact(1), past fact(0), into fact(-1) and beyond, nothing in the body saying stop.',
              'So, every call must be remembered: the JVM parks each caller’s return address in a frame on the call stack, and no frame can be discarded until its callee answers — which none ever will.',
              'Now, the frames pile — one per call, deeper and deeper — until the stack’s fixed budget of frames is spent.',
              'Check the ending: the run dies with StackOverflowError — the pinned fate of every floorless recursion, the frame budget spent rather than an arithmetic failure.',
              'Hence the fix is one line — answer 1 the moment n reaches 1, the floor that fact(1) is waiting for — Esha’s ladder needs a ground, and every step down must land on one.',
            ],
            answer: 'The countdown runs past 1 and 0 into the negatives, frames pile until the budget is spent, and StackOverflowError ends the run; the fix is the base case — return 1 when n reaches 1.',
            figures: [
              {
                caption:
                  'The floorless fall: frames fact(5), fact(4), fact(3) descend past the dashed emerald floor that should have caught fact(1), continue through fact(0) and fact(-1), and end at the red StackOverflowError band — the frame budget spent.',
                svg: jav25FallSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 2R part part-jav2R-a.ts
// ---------------------------------------------------------------------------

function jav2RMapSvg(): string {
  const stations = [
    {
      chip: '2.1', title: 'Types',
      law1: 'value vs reference', law2: 'the heap holds objects',
      w1: '8 primitive types', w2: 'max 2,147,483,647'
    },
    {
      chip: '2.2', title: 'Control flow',
      law1: 'decide, then repeat', law2: 'the &amp;&amp; and || gates',
      w1: '5 selections · 4 loops', w2: 'fee sum 10,400'
    },
    {
      chip: '2.3', title: 'Strings',
      law1: 'strings never change', law2: 'methods return new',
      w1: 'lengths 8 · 6 · 16', w2: 'one interned object'
    },
    {
      chip: '2.4', title: 'Arrays',
      law1: '0-based, fixed length', law2: 'values or references',
      w1: 'sum 1,520 · mean 304.0', w2: 'grid grand total 23'
    },
    {
      chip: '2.5', title: 'Algorithms',
      law1: 'loops on the arrays', law2: 'search · sort · recurse',
      w1: 'linear 3 · binary 1', w2: '3 swaps · 5 calls'
    }
  ]
  const xs = [36, 244, 452, 660, 868]
  let s = '<svg viewBox="0 0 1092 216" role="img" aria-label="Unit 2 concept map: five stations on one trail. Station 2.1 Types: value versus reference, 8 primitive types, int max 2,147,483,647. Station 2.2 Control flow: 5 selections, 4 loops, fee sum 10,400. Station 2.3 Strings: immutable strings, lengths 8, 6 and 16, one interned object. Station 2.4 Arrays: 0-based fixed length, sum 1,520, mean 304.0, grid grand total 23. Station 2.5 Algorithms: linear 3 comparisons, binary 1 probe, 3 swaps, 5 calls. The trail continues to chapter 3.">'
  s += '<defs><marker id="j2rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="52" font-size="12" fill="#64748b">the unit spine</text>'
  s += '<text x="1040" y="111" font-size="12" fill="#64748b">to ch.3</text>'
  s += '<line x1="16" y1="125" x2="30" y2="125" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="125" r="3" fill="#94a3b8"/>'
  s += '<line x1="1036" y1="125" x2="1062" y2="125" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rMapArr)"/>'
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 168 + 3
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="125" x2="${x2}" y2="125" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="70" width="168" height="110" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="78" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="91" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="92" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="116" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="133" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="142" x2="${x + 158}" y2="142" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  s += '</g></svg>'
  return s
}

export const blocks2Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Six Lessons, One Vocabulary'
  },
  {
    kind: 'para',
    text: 'Unit 2 is complete: five content lessons plus this review make six, and together they teach one vocabulary — the fundamental structures every Java program is built from. The spine of the unit reads types → control flow → strings → arrays → algorithms, and every station answered the same question in a different costume: what does a variable hold, how does a program decide and repeat, how does text behave, where do many values live, and how do loops set those values to work. The trek club carried the whole unit: the roster of five members — Asha, Bala, Chetan, Divya and Esha — and the trails of chapter 1, Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m, stayed the standing world from lesson 2.1 to lesson 2.5, so every law was witnessed on the same numbers. This review recites the census, walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 3.'
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read. Second the concept map: the lessons drawn as stations on one trail and then walked edge by edge, because the connections are the curriculum; types feed control flow, control flow carries references, references fill arrays, and arrays carry algorithms. Third the exam craft: the three question shapes this unit is tested by, each drilled with a worked chain. Fourth the plan and the doorstep: a six-day schedule for making the unit permanent, and the census of chapter 3 waiting on the other side. Read with a pencil — every number below is one you have already met.'
  },
  {
    kind: 'para',
    text: 'Lesson 2.1 established the two worlds — the honesty this book echoes from the DLD shelf. A **primitive variable holds its value directly**; a **reference variable holds the address of an object** living on the heap. The primitive census counts exactly 8 types — byte, short, int, long, float, double, char and boolean — with widths of 8, 16, 32, 64, 32, 64 and 16 bits respectively. The int range runs from $-2^{31}$, which is −2,147,483,648, up to $2^{31} - 1$, which is 2,147,483,647; the wrap is the odometer law — add 1 to the maximum and you land on the minimum. Integer division truncates: 7 / 2 is 3 with remainder 7 % 2 = 1, while 7.0 / 2 gives 3.5 in the double world. The binary floating-point honesty pinned 0.1 + 0.2 printing 0.30000000000000004 — the standing reason never to test doubles with ==. The char type is a UTF-16 code unit you can see: the tier letters are G at code 71, T at 84 and M at 77. The cast law both wraps and truncates: (byte) 200 lands at −56, and (int) 3.99 cuts to 3 — casting never rounds.'
  },
  {
    kind: 'para',
    text: 'The roster arrived as data, one type decision per column. The ages 34, 28, 41, 25 and 31 are int values summing to 159 with mean 31.8; the annual fees 2,400, 1,800, 2,000, 1,800 and 2,400 sum to 10,400; the km ledger 412, 265, 388, 154, 301 sums to 1,520 with mean 304.0 — a mean that only exists if the division 1,520 / 5 runs in the double world. The tier letters are char values; the names are String references into the object world, measuring 4, 4, 6, 5 and 4 characters from Asha to Esha. And since Java 10 the var keyword lets the compiler write a local variable’s type itself — the type is still there, statically checked, only inferred.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Every surprise this unit taught — == on strings, the discarded return, the null slot in a reference array, two names for one object — is one of the two worlds wearing a costume. Ask first what the variable holds, and half of the exam is won before any output is predicted.'
  },
  {
    kind: 'para',
    text: "Lesson 2.2 counted the control census: 5 selection forms and 4 loop forms. The selections are if, if/else, else-if chains, the switch in both its classic statement form and its modern arrow form, and the ternary operator, which compressed (km >= 300) ? \"fit\" : \"training\" onto one line and split the roster into Asha fit at 412 and Bala training at 265. The loops are while, do-while, the classic for and the for-each; the do-while is the body-first honesty — it runs at least once, the trek that starts before the weather check. The boolean craft taught && and || as short-circuit gates: the condition tier == 'G' && km > 350 selects Asha alone, because Esha the guide fails the second test at 301 while the three non-guides are rejected at the first, their km never consulted. The worked spine traced the fee-sum loop to 10,400, the city census to Pune 2, Delhi 2 and Nashik 1, and the nested 5 × 3 name-trail walk to 15 printed lines. break exits a loop; continue skips to the next iteration — both priced on the same ledger."
  },
  {
    kind: 'para',
    text: 'Lesson 2.3 taught the strings. The three trail names measure 8, 6 and 16 characters — Kalsubai, Rajgad, Harishchandragad — and the immutability contract ruled every method: toUpperCase on Rajgad returns a brand-new RAJGAD and leaves the original untouched, which is why the ignored return became this unit’s most-planted trap. The pool interns literals, so one Kalsubai literal used twice is one object, while new String builds off the pool; == compares references and equals compares content — the classic split. The method census walked substring(0, 10) producing Harishchan under the 0-inclusive, 10-exclusive law, indexOf finding chandra at 6, charAt reading K at index 0 and i at index 7, equalsIgnoreCase accepting kalsubai, and Integer.parseInt turning "412" into the int 412 with the NumberFormatException risk priced. The format walk pinned %s with %d — printing km 412 — and %.2f printing 304.00; the builder discipline joined the three trails into 34 characters on one StringBuilder instead of a rail of discarded temporaries.'
  },
  {
    kind: 'para',
    text: 'Lesson 2.4 gave the numbers a home. An array is a fixed-length, same-type sequence: the km array has length 5, created once, with legal indices 0 through 4 — km[0] is Asha’s 412 and km[4] is Esha’s 301, while km[5] throws ArrayIndexOutOfBoundsException, the fence-post honesty. The aggregate walk computed the census — sum 1,520, mean 304.0, maximum 412, minimum 154 — and the for-each walked all five values with no index at all. The 2D law built the trips matrix, 3 trails by 2 years, with rows {7, 5}, {2, 4} and {2, 3}: row sums 12, 6 and 5, column sums 11 for 2025 and 12 for 2026, grand total 23 — the chapter 1 pin held. The IO census covered Scanner on System.in with the nextInt-then-nextLine newline trap, println, and printf with its format codes. And the two-worlds echo returned in force: an int[] holds values, a String[] holds references, and an unfilled reference slot is not empty but null.'
  },
  {
    kind: 'para',
    text: 'Lesson 2.5 set the loops to work — with the theory owned by the Algorithms shelf and the Java owned here. Linear search found Chetan’s 388 at index 2 after 3 comparisons, found Divya’s 154 at index 3 after 4, and found Asha’s 412 on the very first comparison — the best case. Binary search demanded the sorted precondition and paid for it: 301 fell to the first midpoint in 1 comparison, 154 needed 2 probes, and on 1,000,000 sorted entries the honest bound is 20 probes, because halving a million about twenty times leaves less than one cell. Selection sort ordered the ledger in 4 passes with 3 swaps — pass 2 found its minimum already in place; insertion sort reached the same result by the swap-adjacent walk; merge sort split 5 into 2 + 3 on its way to singles across 3 levels, the logarithm $\\log_2 5 \\approx 2.32$ rounded up. Recursion totalled the ledger at 1,520 with 5 calls, factorial counted 5! = 120 down the ladder 5 × 4 × 3 × 2 × 1, and the base-case law priced the missing floor at StackOverflowError.'
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — six lessons, one vocabulary, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['2.1 The two worlds', '8 primitives and widths, the wrap, the casts, references, the pool', 'int max 2,147,483,647 · (byte) 200 = −56 · 0.1 + 0.2 = 0.30000000000000004 · ages 159 / 31.8 · fees 10,400'],
      ['2.2 Control flow', '5 selection forms, 4 loop forms, short-circuit, break and continue', 'fee sum 10,400 · Pune 2 / Delhi 2 / Nashik 1 · 15-line nested walk · Asha fit at 412'],
      ['2.3 Strings', 'immutability, == versus equals, the pool, the method census, the builder', 'lengths 8 · 6 · 16 · substring(0, 10) = Harishchan · indexOf 6 · the 34-character join'],
      ['2.4 Arrays and IO', 'the index law, the aggregate walk, the 2D grid, Scanner and printf', 'km[5] throws · 1,520 / 304.0 / 412 / 154 · rows 12 / 6 / 5 · grand total 23'],
      ['2.5 Algorithms', 'linear and binary search, selection and insertion sort, merge named, recursion', '3 comparisons · 1 probe · 4 passes 3 swaps · 5 calls · 5! = 120'],
      ['2.R This review', 'the census recited, the map redrawn, the exam craft, the doorstep', '5 + 1 lessons · the spine types → control flow → strings → arrays → algorithms']
    ]
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — the census recomputed',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'The array home: fixed length 5, legal indices 0 through 4 (2.4).' },
      { code: 'int total = 0;', note: 'An int accumulator — the value world (2.1).' },
      { code: 'for (int k : km) { total += k; }', note: 'The for-each walker: five additions — 412, 265, 388, 154, 301 (2.2, 2.4).' },
      { code: 'double mean = total / 5.0;', note: 'Division in the double world keeps the .0: 1,520 / 5 = 304.0.' },
      { code: 'int max = km[0];', note: 'The maximum hunt starts at the first cell.' },
      { code: 'for (int i = 1; i < km.length; i++) {', note: 'The strict bound i < km.length walks exactly the legal cells.' },
      { code: '  if (km[i] > max) { max = km[i]; }', note: 'Selection form one — if — guarding the running maximum.' },
      { code: '}', note: 'The loop closes; max now holds 412.' },
      { code: 'String state = (max >= 300) ? "fit" : "training";', note: 'The ternary — the fifth selection form (2.2).' },
      { code: 'System.out.printf("sum %d mean %.2f best %d %s%n", total, mean, max, state);', note: 'The IO census: %d, %.2f and %s format the report.' }
    ],
    note: 'One program, four seats: the array home and the strict bound from 2.4, the loops and the if and the ternary from 2.2, the int and double worlds from 2.1, the printf format codes from the IO census. The printed line is sum 1520 mean 304.00 best 412 fit — every number pinned.'
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations are: nodding at the wrap without doing the arithmetic — (byte) 200 is −56 because 200 exceeds the byte range, not because it is negative; reading == on strings as “equals with a typo” — it compares references, and the pool decides when it accidentally works; and calling the base case “the last call” when it is the call that never recurses. Every one of these collapses an active law into a slogan, and the exam tests the law, not the slogan.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 5 content seats plus the review, on the spine types → control flow → strings → arrays → algorithms.' },
      { term: 'the two worlds', def: 'The value world, where a primitive variable holds its number or letter directly, and the object world, where a reference variable holds the address of an object on the heap.' },
      { term: 'short-circuit', def: 'The promise that && stops at the first false operand and || stops at the first true one, so the right-hand test may never run.' },
      { term: 'the index law', def: 'An array of length n has legal indices 0 through n − 1; every other index throws ArrayIndexOutOfBoundsException.' },
      { term: 'the base-case law', def: 'Every recursion needs a floor — a case that returns without recursing; without it the frames pile up until StackOverflowError.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — here chapter 3’s census of constructors, equals and hashCode, records, and packages.' }
    ]
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the unit as one trail with its five stations',
    steps: [
      'Take the unit as a trek with five stations and one trail — a shape the club already knows — and retell it without looking back at the lessons.',
      'So, station one is types (2.1): the two worlds, where a variable holds a value or the address of an object; the witnesses are the 8 primitives, the int maximum 2,147,483,647, and the wrap that turns (byte) 200 into −56.',
      'Now, station two is control flow (2.2): the branch census of 5 selection forms and the loop census of 4 loop forms, witnessed by the fee sum 10,400 and the 15-line nested walk — and station three is strings (2.3): the immutable objects with their pool, witnessed by the lengths 8, 6 and 16 and the one interned Kalsubai.',
      'Now, station four is arrays (2.4): the fixed-length home with its 0-based index law, witnessed by the census 1,520 / 304.0 / 412 / 154 and the trips grid totalling 23 — and station five is algorithms (2.5): the loops set to work, witnessed by the 1-probe hit, the 3 swaps and the 5-call sum.',
      'Hence the retell: the roster became data, the data earned decisions, the decisions moved text and arrays, and the arrays carried the algorithms — one vocabulary, five stations, one trail that now continues into chapter 3.'
    ],
    answer: 'One trail, five stations: types → control flow → strings → arrays → algorithms, the two worlds echoing at every station.'
  },
  {
    kind: 'figure',
    caption: 'The Unit 2 concept map: the five content seats drawn as stations on one trail — types, control flow, strings, arrays, algorithms — each station carrying its one-line law and its pinned witness, with the trail continuing onward to chapter 3.',
    svg: jav2RMapSvg()
  },
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge'
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs types → variables → control flow. Nothing decides anything until something is held: the age needs an int, the tier needs a char, the name needs a String reference — and only then can a condition test them. That is why lesson 2.2 could open with guides and thresholds: the boolean expression tier == G is legal precisely because tier holds a char value and G is a char literal. The condition world sits on the type world, and the exam knows it — half the wrong answers in a predict-the-output question are type mistakes wearing control-flow costumes, like the integer division that quietly turns 3.5 into 3 inside a loop bound. The variables, in turn, are nothing but named slots of a chosen type, and their starting values feed the guards: the accumulator — the running total held in a variable — that starts at 0 is a type decision and a loop decision at once.'
  },
  {
    kind: 'para',
    text: 'The second edge, control flow → strings, is where the two worlds start to bite. A condition can compare ints with == safely, because int variables hold values; the same == on strings compares references, and the pool decides whether it accidentally works. The ternary returns a value — and when that value is a string it is always a NEW object, the fact behind the mutation-ignored trap. The short-circuit gates may skip a right-hand side entirely — and if that side calls a string method, the call’s return must still be caught or it falls on the floor. Every control structure that touches a string is really a structure carrying references around, and every string it carries is immutable furniture on the heap — the loop can re-point a variable a thousand times, and not one character of any object ever moves.'
  }
]

// ---------------------------------------------------------------------------
// seat 2R part part-jav2R-b.ts
// ---------------------------------------------------------------------------

function jav2RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '2.1 Two worlds', d1: 'widths 8–64 bits', d2: 'the wrap · the pool' },
    { chip: 'Day 2', color: '#2563eb', title: '2.2 Control flow', d1: '5 + 4 forms', d2: 'fee sum 10,400' },
    { chip: 'Day 3', color: '#2563eb', title: '2.3 Strings', d1: 'lengths 8 · 6 · 16', d2: '== vs equals' },
    { chip: 'Day 4', color: '#2563eb', title: '2.4 Arrays', d1: 'index law · the grid', d2: 'census 1,520 · 23' },
    { chip: 'Day 5', color: '#2563eb', title: '2.5 Algorithms', d1: '1 probe · 3 swaps', d2: '5 calls · 120' },
    { chip: 'Day 6', color: '#7c3aed', title: 'Redraw the map', d1: 'five stations', d2: 'from memory' }
  ]
  const xs = [36, 210, 384, 558, 732, 906]
  let s = '<svg viewBox="0 0 1092 268" role="img" aria-label="The week plan board: Day 1 the two worlds — widths, the wrap, the pool; Day 2 control flow — 5 selections, 4 loops, fee sum 10,400; Day 3 strings — lengths 8, 6 and 16, == versus equals; Day 4 arrays — index law, census 1,520, grid 23; Day 5 algorithms — 1 probe, 3 swaps, 5 calls, 120; Day 6 redraw the map from memory; the trail ends at the doorstep — chapter 3 Objects and Classes: constructors, equals and hashCode, records, packages.">'
  s += '<defs><marker id="j2rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="150" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="50" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 35}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 5; i++) {
    const x1 = xs[i] + 150 + 2
    const x2 = xs[i + 1] - 3
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWeekArr)"/>`
  }
  s += '<line x1="981" y1="170" x2="981" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWeekArr)"/>'
  s += '<rect x="36" y="204" width="1020" height="52" rx="8" fill="#059669"/>'
  s += '<text x="56" y="226" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.3 “Objects and Classes”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">constructors · equals and hashCode · records · packages</text>'
  s += '</g></svg>'
  return s
}

export const blocks2Rb: Block[] = [
  {
    kind: 'para',
    text: 'The third edge, strings → arrays, is the two-worlds echo at full volume. An int[] holds values: the five km cells are five independent numbers, and assignment copies the number. A String[] holds references: an array of five names is five arrows, and an unfilled slot is not an empty string but null — the null slot this unit priced. Immutability explains why such an array is safe to share: nobody can edit a name in place, because no string method can. The pool rides along inside the cells: two cells holding the same literal point at one interned object, so the == trap follows the array home. The array did not change the two worlds; it gave each world a row of slots and one honest length.'
  },
  {
    kind: 'para',
    text: 'The fourth edge, arrays → algorithms, is where the vocabulary becomes labour. Searching is a loop with an early exit; sorting is a loop that manages an invariant — a property that stays true across every pass, like the sorted prefix growing by one cell per pass; recursion is a method that calls itself on a smaller piece of the array until the base case floors it. The counts are array facts before they are algorithm facts: linear search for 388 costs 3 comparisons because 388 sits at index 2 of the unsorted ledger; binary search for 301 costs 1 probe because 301 happens to sit at the middle index 2 of the sorted ledger; the recursive sum makes 5 calls because the ledger holds 5 values. Change the array and you change the count — an algorithm is its array in motion, which is exactly why the exam names the array before it asks for the count.'
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['2.1', 'A variable holds a value or an address — the two worlds', '8 primitives · (byte) 200 = −56 · ages 159 / 31.8'],
      ['2.2', 'Decide and repeat: the branch census and the loop census', '5 + 4 forms · fee sum 10,400 · the 15-line walk'],
      ['2.3', 'Strings never change; methods return new objects; the pool interns', '8 / 6 / 16 · one interned object · the 34-character join'],
      ['2.4', 'The index law and the honest size law, in one and two dimensions', 'km[5] throws · trips[0][1] = 5 · grand total 23'],
      ['2.5', 'Loops on arrays do the work — search, sort, recurse — each with its law', '1 probe · 3 swaps · 5 calls · 5! = 120'],
      ['2.R', 'The spine holds, and the trail continues into the object world', 'the census recited · the map redrawn · the doorstep named']
    ]
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every construct of unit 2 reduces to two facts and one verb: a variable holds either a value or a reference, the loop repeats a guarded block, and everything else is vocabulary standing on those two. Prove it on any witness — the wrap is value arithmetic, the pool is reference sharing, the index law is the address of a value, the recursion is a loop that calls itself. When an exam question looks unfamiliar, translate it into the two worlds and the loop before answering.'
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes'
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output; the standing traps are the int wrap, integer division, the ignored string return, the loop off-by-one and the recursion trace. The **find-the-bug** question plants one broken law — == on strings, km[5], the missing base case are this unit’s three classics — and asks you to name it and fix it. The **count-the-work** question asks how many comparisons, probes, passes or calls an algorithm makes on a named array. The AP CS A curriculum maps this unit across its Units 2, 3, 4, 6, 7 and 10 — using objects and string methods, boolean expressions and if statements, iteration, arrays including the 2D census, the ArrayList preview, and recursion — and the OCA and OCP registers ask exactly these shapes with exactly these traps. Three worked examples follow, one per shape.'
 
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — read it cold before the walk',
    lines: [
      { code: 'int q = 7 / 2;', note: 'Integer division truncates: q becomes 3.' },
      { code: 'int r = 7 % 2;', note: 'The remainder: r becomes 1.' },
      { code: 'String t = "Rajgad";', note: 'A reference into the pool — the object holds Rajgad.' },
      { code: 't.toUpperCase();', note: 'The planted trap: the call runs, returns RAJGAD, and the return is ignored.' },
      { code: 'int i = 0;', note: 'The loop counter starts below the bound.' },
      { code: 'while (i < 3) {', note: 'The strict bound admits 0, 1 and 2 — three passes, not four.' },
      { code: '  System.out.println(q + " " + r + " " + t + " " + i);', note: 'The + joins values into one line — the one sanctioned overload.' },
      { code: '  i++;', note: 'The update moves the counter toward the bound.' },
      { code: '}', note: 'The loop closes after the third pass.' }
    ],
    note: 'Nothing exotic: four seats’ worth of law in nine lines. The output is three lines and only three — the off-by-one discipline holding at the strict bound.'
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a predict-the-output question cold',
    steps: [
      'Take the question cold, the way an exam room demands: no running, no guessing — read every line and hunt the traps planted in it.',
      'So, the first two lines are integer arithmetic: 7 / 2 truncates to 3, and 7 % 2 leaves the remainder 1 — the int world cuts, it never rounds.',
      'Now, the third trap is the string mutation: the toUpperCase call does run and does return a brand-new RAJGAD object — but nobody assigns the return, so t still points at the untouched original Rajgad.',
      'Now, the loop: i starts at 0, the test i < 3 admits 0, 1 and 2, and each pass prints one line — exactly 3 lines, the off-by-one discipline holding because the bound is strict.',
      'Check the concatenation: the println joins 3, 1, Rajgad and the current i with spaces — the + operator strings the values together, the one overload Java sanctioned.',
      'Hence the program prints 3 1 Rajgad 0, then 3 1 Rajgad 1, then 3 1 Rajgad 2 — three lines, and never RAJGAD.'
    ],
    answer: '3 1 Rajgad 0 · 3 1 Rajgad 1 · 3 1 Rajgad 2 — three lines; the ignored return keeps Rajgad lowercase forever.'
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the ignored return',
    text: 'The OCA register’s most-planted string trap is a mutation call whose result is discarded: toUpperCase, trim, replace and substring all RETURN new strings, and the original variable is untouched. The predict-the-output answer is the original value — and the one-line fix is always the same: assign the return back to the variable.'
  },
  {
    kind: 'list',
    items: [
      'The wrap: int arithmetic is modular — the maximum plus one lands on the minimum, and (byte) 200 prints −56.',
      'The truncation: 7 / 2 is 3 and (int) 3.99 is 3 — division and casts cut, they never round.',
      'The ignored return: a string method’s result must be assigned or it is discarded — the original prints unchanged.',
      'The inclusive bound: a loop test with <= on an array length walks one cell too far and throws at km[5].',
      'The untested equality: == on strings compares references — equals compares content, and only content is honest.'
    ]
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons: the guide check that compared two trail names with == and failed when one name was built with new String; the ledger walk whose loop test read i <= km.length and demanded a sixth cell; and the recursive total that never checked for the empty ledger, so the calls never floored and the stack overflowed. Each of these is a broken law with a one-line fix, and the exam asks for both — the name of the law and the repair. Illustration 3 audits all three in one chain.'
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing bugs one at a time: the guide check that compares two trail names with ==, the loop that walks the km ledger up to and including its length, and the recursive total that never checks for an empty ledger.',
      'So, the first audit names the law: == compares references, and one of the two names was built with new String — the references differ even though the characters match, so the fix is equals, the content test.',
      'Now, the second audit names the size law: the ledger has length 5 with legal indices 0 through 4, so the inclusive bound demands a sixth cell and km[5] throws ArrayIndexOutOfBoundsException — the fix is the strict test i < km.length.',
      'Now, the third audit names the floor: a recursion without a base case never returns — the frames pile until the stack overflows with StackOverflowError, and the fix is the empty-ledger check that returns 0 without recursing.',
      'Check the pattern across all three: each bug is a broken LAW, not a broken line — find-the-bug questions are won by naming which law each line relies on and then checking it.',
      'Hence the fixes: equals for content, the strict bound for the walk, the base case for the recursion — three laws, three one-line repairs.'
    ],
    answer: 'equals · the strict test i < km.length · the empty-ledger base case.'
  },
  {
    kind: 'para',
    text: 'The count-the-work shape rewards the census you already own. The numbers never change: the unsorted ledger is {412, 265, 388, 154, 301}, the sorted ledger is {154, 265, 301, 388, 412}, and the counts were pinned walk by walk in lesson 2.5. What changes is the asking: a question may demand the exact count for a named target, the worst case, or the count on a differently-ordered array. Illustration 4 runs the full audit once, the way a minute of exam time should spend it.'
  },
  {
    kind: 'example',
    title: 'Illustration 4. Count the work — the algorithmic census in one minute',
    steps: [
      'Take the counting question the way it is asked: how many comparisons, how many probes, how many passes, how many calls — with the array named and the target named.',
      'So, the search count: hunting 388 through the unsorted ledger reads 412, then 265, then 388 — 3 comparisons to find index 2; hunting 301 on the sorted ledger probes the middle index 2 first and hits in 1.',
      'Now, the sort count: selection sort needs 4 passes over the five values, and only 3 of them swap — pass 2 finds 265 already in place — for the sorted result {154, 265, 301, 388, 412}.',
      'Now, the recursion count: the recursive sum makes 5 calls — four that split the ledger and one base case at the single remaining value — and the unwinds rebuild the total 1,520.',
      'Check the honesty clause: every count must state its case — the linear 3 is a position fact, the binary 1 is a midpoint fact, and on 1,000,000 sorted entries binary search needs at most 20 probes.',
      'Hence the minute audit: 3 comparisons, 1 probe, 4 passes with 3 swaps, 5 calls — every number pinned in this unit, every number honest.'
    ],
    answer: '3 comparisons · 1 probe · 4 passes with 3 swaps · 5 calls.'
  },
  {
    kind: 'para',
    text: 'Count-to-work questions are won on discipline, not speed. State the array before counting it — the sorted ledger and the unsorted ledger give different answers for the same target. State the case before the number — the best case for linear search is 1 comparison, the hunt for 154 costs 4, and the honest worst case walks all five cells. And state the unit’s one bound when asked about scale: binary search on 1,000,000 sorted entries needs at most 20 probes, because halving a million twenty times leaves less than one cell — the count of halvings is the logarithm, and the logarithm is the whole story binary search has to tell.'
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep'
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day. Day 1 recites the two worlds — the 8 primitives, their widths, the wrap, the cast law and the pool. Day 2 drills the control census — 5 selection forms, 4 loop forms, the short-circuit gates and the fee-sum 10,400 traced variable by variable. Day 3 walks the strings — the lengths 8, 6 and 16, == versus equals on the pool, and the builder’s 34-character join. Day 4 rebuilds the arrays — the index law, the aggregate census 1,520 / 304.0 / 412 / 154, and the trips grid totalling 23. Day 5 runs the algorithms — the 3-comparison linear find, the 1-probe binary hit, the 3 swaps, and the 5-call sum. Day 6 is the honest test: redraw the concept map from memory, stations and witnesses, and check it against the figure — the witness that will not come back is the lesson to reopen.'
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for five days — the two worlds, control flow, strings, arrays, algorithms — then day 6 redraws the concept map from memory; the trail ends at the doorstep, chapter 3 “Objects and Classes” with its census of four: constructors, equals and hashCode, records, packages.',
    svg: jav2RWeekSvg()
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak. Retrieval practice — the act of pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When the map comes back whole, the unit is done, and the trail keeps going: the doorstep is chapter 3, “Objects and Classes”, and its census is four items deep — constructors, equals and hashCode, records, and packages.'
  }
]

// ---------------------------------------------------------------------------
// seat 2R part part-jav2R-c.ts
// ---------------------------------------------------------------------------

function jav2RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk every line — never',
      s2: 'guess from the last one',
      t1: 'the int wrap · 7 / 2 = 3',
      t2: 'the ignored return value'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: '== on strings · km[5]',
      t2: 'the missing base case'
    },
    {
      title: 'Count the work',
      s1: 'count probes, passes and',
      s2: 'calls — state the worst case',
      t1: 'binary: 1 probe for 301',
      t2: '3 swaps · 5 calls · 120'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 200" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk every line; traps are the int wrap and the ignored return. Find the bug — name the law each line relies on; traps are == on strings, km[5] and the missing base case. Count the work — count probes, passes and calls; witnesses are the 1-probe binary hit and the 3 swaps, 5 calls, 120 factorial.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="170" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

function jav2RTraceSvg(): string {
  let s = '<svg viewBox="0 0 1000 252" role="img" aria-label="The mutation-ignored trap and its fix. Left: calling toUpperCase and ignoring the return creates a discarded RAJGAD object that no variable holds, so t still points at Rajgad and the program prints Rajgad. Right: assigning the return re-points t to the new RAJGAD object while the original Rajgad is untouched, and the program prints RAJGAD.">'
  s += '<defs>'
  s += '<marker id="j2rTrN" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker>'
  s += '<marker id="j2rTrR" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#dc2626"/></marker>'
  s += '<marker id="j2rTrG" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#059669"/></marker>'
  s += '<marker id="j2rTrF" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#94a3b8"/></marker>'
  s += '</defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<line x1="506" y1="44" x2="506" y2="240" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<text x="56" y="60" font-size="13" fill="#dc2626" font-weight="700">the trap — the return ignored</text>'
  s += '<rect x="56" y="92" width="48" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="80" y="111" font-size="13" fill="#1e293b" text-anchor="middle">t</text>'
  s += '<line x1="104" y1="106" x2="160" y2="106" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rTrN)"/>'
  s += '<rect x="164" y="88" width="104" height="36" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="216" y="110" font-size="13" fill="#1e293b" text-anchor="middle">Rajgad</text>'
  s += '<text x="258" y="76" font-size="12" fill="#dc2626">returns NEW</text>'
  s += '<line x1="268" y1="106" x2="310" y2="106" stroke="#dc2626" stroke-width="1.5" marker-end="url(#j2rTrR)"/>'
  s += '<rect x="314" y="88" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="369" y="110" font-size="13" fill="#dc2626" text-anchor="middle">RAJGAD</text>'
  s += '<text x="314" y="148" font-size="12" fill="#dc2626">no variable holds it —</text>'
  s += '<text x="314" y="166" font-size="12" fill="#dc2626">discarded, then collected</text>'
  s += '<rect x="56" y="206" width="190" height="30" rx="6" fill="#dc2626"/>'
  s += '<text x="70" y="225" font-size="12" fill="#ffffff">prints: Rajgad</text>'
  s += '<text x="532" y="60" font-size="13" fill="#059669" font-weight="700">the fix — re-point the variable</text>'
  s += '<rect x="532" y="92" width="48" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="556" y="111" font-size="13" fill="#1e293b" text-anchor="middle">t</text>'
  s += '<text x="586" y="76" font-size="12" fill="#059669">assign the return</text>'
  s += '<line x1="580" y1="106" x2="636" y2="106" stroke="#059669" stroke-width="1.5" marker-end="url(#j2rTrG)"/>'
  s += '<rect x="640" y="88" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>'
  s += '<text x="695" y="110" font-size="13" fill="#1e293b" text-anchor="middle">RAJGAD</text>'
  s += '<path d="M 556 122 C 588 150 606 162 636 162" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#j2rTrF)"/>'
  s += '<rect x="640" y="144" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="695" y="166" font-size="13" fill="#94a3b8" text-anchor="middle">Rajgad</text>'
  s += '<text x="640" y="196" font-size="12" fill="#94a3b8">the original — never changed</text>'
  s += '<rect x="532" y="206" width="190" height="30" rx="6" fill="#059669"/>'
  s += '<text x="546" y="225" font-size="12" fill="#ffffff">prints: RAJGAD</text>'
  s += '</g></svg>'
  return s
}

function jav2RWorkSvg(): string {
  let s = '<svg viewBox="0 0 1012 220" role="img" aria-label="Count the work: the sorted km array with 301 found at midpoint index 2 in 1 binary comparison while linear search reads 412, 265 and 388 for 3 comparisons; selection sort turns the start array into the sorted array in 4 passes with 3 swaps; the recursive sum makes 5 calls — four sums and one base case — and the unwinds rebuild 1,520.">'
  s += '<defs>'
  s += '<marker id="j2rWoB" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#2563eb"/></marker>'
  s += '<marker id="j2rWoN" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker>'
  s += '<marker id="j2rWoG" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#059669"/></marker>'
  s += '</defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<line x1="354" y1="48" x2="354" y2="200" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<line x1="690" y1="48" x2="690" y2="200" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<text x="48" y="56" font-size="13" fill="#1e293b" font-weight="700">the search probes</text>'
  s += '<text x="48" y="80" font-size="12" fill="#334155">sorted km:</text>'
  const axs = [130, 169, 208, 247, 286]
  const avals = ['154', '265', '301', '388', '412']
  axs.forEach((x, i) => {
    const hot = i === 2
    s += `<rect x="${x}" y="88" width="37" height="32" fill="${hot ? '#059669' : '#e2e8f0'}" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="108" font-size="12" fill="${hot ? '#ffffff' : '#1e293b'}" text-anchor="middle">${avals[i]}</text>`
    s += `<text x="${x + 18}" y="136" font-size="12" fill="#64748b" text-anchor="middle">${i}</text>`
  })
  s += '<line x1="226" y1="60" x2="226" y2="84" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j2rWoB)"/>'
  s += '<text x="238" y="72" font-size="12" fill="#2563eb">target 301</text>'
  s += '<text x="48" y="162" font-size="12" fill="#059669">binary 301: 1 comparison</text>'
  s += '<text x="48" y="182" font-size="12" fill="#334155">linear 388: 3 comparisons</text>'
  s += '<text x="384" y="56" font-size="13" fill="#1e293b" font-weight="700">the sort passes</text>'
  s += '<text x="384" y="97" font-size="12" fill="#334155">start:</text>'
  const bxs = [432, 471, 510, 549, 588]
  const bstart = ['412', '265', '388', '154', '301']
  bxs.forEach((x, i) => {
    s += `<rect x="${x}" y="78" width="37" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="97" font-size="12" fill="#1e293b" text-anchor="middle">${bstart[i]}</text>`
  })
  s += '<line x1="508" y1="110" x2="508" y2="126" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWoN)"/>'
  s += '<text x="522" y="122" font-size="12" fill="#334155">4 passes</text>'
  s += '<text x="384" y="151" font-size="12" fill="#334155">after:</text>'
  const bafter = ['154', '265', '301', '388', '412']
  bxs.forEach((x, i) => {
    s += `<rect x="${x}" y="132" width="37" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="151" font-size="12" fill="#1e293b" text-anchor="middle">${bafter[i]}</text>`
  })
  s += '<text x="384" y="184" font-size="12" fill="#059669">4 passes · 3 swaps</text>'
  s += '<text x="720" y="56" font-size="13" fill="#1e293b" font-weight="700">the recursion stack</text>'
  const frames = [
    'call 1 — sum of 5 values',
    'call 2 — sum of 4 values',
    'call 3 — sum of 3 values',
    'call 4 — sum of 2 values',
    'call 5 — the base case'
  ]
  const fys = [74, 98, 122, 146, 170]
  fys.forEach((y, i) => {
    const base = i === 4
    s += `<rect x="720" y="${y}" width="230" height="20" fill="${base ? '#7c3aed' : '#e2e8f0'}" stroke="${base ? '#7c3aed' : '#94a3b8'}" stroke-width="1"/>`
    s += `<text x="730" y="${y + 14}" font-size="12" fill="${base ? '#ffffff' : '#1e293b'}">${frames[i]}</text>`
  })
  s += '<line x1="962" y1="180" x2="962" y2="80" stroke="#059669" stroke-width="1.5" marker-end="url(#j2rWoG)"/>'
  s += '<text x="720" y="206" font-size="12" fill="#059669">the unwinds rebuild 1,520 — 5 calls</text>'
  s += '</g></svg>'
  return s
}

export const blocks2Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 3 is “Objects and Classes”, and its first item is the constructor census: a class names a type of object, and a constructor is the specially-named block that initialises one — new Member("Asha", 2400) builds a Member on the heap and returns its address, which is why the variable on the left is a reference and not a container. The census counts more than one way to be born: Effective Java made the static factory famous, a named class method that hands out instances instead of the constructor, and chapter 3 weighs the two against each other. The roster’s columns — name, age, city, tier, fee, km — are about to become fields, the named slots inside each object.'
  },
  {
    kind: 'para',
    text: 'The second item is the pair this unit already armed you for: equals and hashCode, proved inseparable. The == versus equals split of lesson 2.3 was the preview — chapter 3 shows that overriding equals without hashCode breaks every hash-based collection, because two objects that claim to be equal must also agree on their hash code. The third item is records: the data carrier’s honest answer, a class whose fields, constructor, equals and hashCode the compiler writes — the roster as a record is a handful of honest lines instead of a page of boilerplate. The fourth item is packages and JARs: the namespace discipline that keeps classes organised on disk and ships them as one archive. Four items — constructors, equals and hashCode, records, packages — the doorstep census.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two worlds finally meet',
    text: 'Chapter 2 gave every non-primitive value a costume — strings, arrays. Chapter 3 removes the costume: the roster becomes Member objects, the trails become Trail objects, and the arrays of references become arrays of objects with behaviour. The primitives stay exactly as they were — int, boolean, char, the value world keeps its eight citizens — while everything else becomes a class instance. That is the meeting this unit spent five lessons walking toward.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in five lines — a taste of chapter 3',
    lines: [
      { code: 'class Member {', note: 'A class names a type of object — chapter 3’s opening move.' },
      { code: '  String name; int fee;', note: 'Two fields: a reference and a value — both worlds inside one type.' },
      { code: '  Member(String name, int fee) { this.name = name; this.fee = fee; }', note: 'The constructor: the initialiser that runs at birth.' },
      { code: '}', note: 'The class closes; the type Member now exists.' },
      { code: 'Member asha = new Member("Asha", 2400);', note: 'new builds the object on the heap; asha holds its address — the reference world kept.' }
    ],
    note: 'Nothing here is new machinery. It is the reference world of lesson 2.1 given a name: asha does not hold a member, it holds the address of one — and the fee inside the object is still a plain int, the value world unchanged inside the object world.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — here five stations on one trail, each with its law and witness, redrawn from memory on day 6.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output, walking every line — this chapter’s signature question.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law and asks which law it is — won by naming the law each line relies on.' },
      { term: 'count-the-work', def: 'The exam shape that asks how many comparisons, probes, passes or calls — won by stating array, case and count in that order.' },
      { term: 'the doorstep', def: 'The first threshold of the next chapter: chapter 3’s census of constructors, equals and hashCode, records, and packages.' }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one vocabulary, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time; and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club stores each member’s annual fee in an int variable and each member’s name in a String variable. According to the two-worlds law of lesson 2.1, what do the two variables actually hold?',
        options: [
          'Both variables hold their contents directly — the fee variable holds a number, the name variable holds the letters of the name.',
          'The fee variable holds the number itself; the name variable holds the address of a String object on the heap.',
          'The fee variable holds the address of a number object; the name variable holds the letters directly.',
          'Both variables hold addresses, because in Java every value is an object of some class.',
          'The fee variable holds a number; the name variable holds a char array that the program may edit in place.'
        ],
        answer: 1,
        explain: 'The two-worlds law splits storage exactly this way: an int is a primitive, so the fee variable holds the value 2,400 itself, while a String is a reference type, so the name variable holds the address of an object living on the heap. Option 0 is the classic beginner picture and fails on the second half — no String variable ever holds letters. Option 2 inverts the two worlds. Option 3 is false for Java specifically: the 8 primitive types are not objects, which is precisely why the language has two worlds rather than one. Option 4 fails twice — the variable holds a reference rather than the characters, and strings are immutable, so nothing can edit a name in place.'
      },
      {
        q: "The condition tier == 'G' && km > 350 is tested against every roster member. Which report of the outcome and the evaluation order is honest?",
        options: [
          'Asha and Esha pass, because both are guides and the club only tests guides.',
          'Asha and Chetan pass, because Chetan’s 388 exceeds the 350 threshold.',
          'Nobody passes, because && demands that both sides be false.',
          'Asha alone passes; Esha is rejected at the tier test, which never even looks at her 301.',
          'Asha alone passes; Esha reaches the km test and fails it at 301, while the three non-guides fail at the tier test with the km test never evaluated.'
        ],
        answer: 4,
        explain: 'The pinned walk found Asha alone: her tier is G and her 412 exceeds 350, so both sides of the && hold. Esha is also a guide, so her first test is true and the && must evaluate the second — 301 > 350 is false, and she is rejected at the km test, exactly as option 4 reports. Option 0 forgets that being a guide is not enough — the km test must also hold. Option 1 forgets the first test: Chetan is tier M, so the short-circuit rejects him before his 388 is ever consulted. Option 2 states the wrong meaning of &&, which demands both sides true, not false. Option 3 misreports Esha’s failure point — the short-circuit skips the right-hand side only when the left-hand side is false, and hers is true, so her 301 is very much looked at.'
      },
      {
        q: 'In the trips matrix — 3 trails by 2 years, with rows {7, 5}, {2, 4} and {2, 3} — what is trips[0][1], and what is the grand total of all six cells?',
        options: [
          'trips[0][1] is 7 and the grand total is 23.',
          'trips[0][1] is 5 and the grand total is 12.',
          'trips[0][1] is 5 and the grand total is 23.',
          'trips[0][1] is 2 and the grand total is 11.',
          'trips[0][1] is 4 and the grand total is 23.'
        ],
        answer: 2,
        explain: 'Row 0 is Kalsubai’s pair {7, 5}, and column index 1 is the 2026 year, so trips[0][1] is 5 — the Kalsubai 2026 count. The grand total sums all six cells: the row sums are 12, 6 and 5, or equivalently the column sums are 11 for 2025 and 12 for 2026, and both roads reach 23. Option 0 reads the wrong column — 7 is trips[0][0], the 2025 cell. Option 1 stops at the 2026 column census: 12 is one column, not the whole grid. Option 3 quotes trips[1][0] — Rajgad’s 2025 count, 2 — and the 2025 column sum, 11, mixing one cell and one column. Option 4 quotes trips[1][1], Rajgad’s 2026 count of 4, and gets the total right — but a half-right option is still a wrong answer, which is exactly how multiple-choice traps are built.'
      },
      {
        q: 'Binary search hunts 301 on the sorted ledger {154, 265, 301, 388, 412}, and linear search hunts 388 on the unsorted ledger {412, 265, 388, 154, 301}. What are the two comparison counts?',
        options: [
          'Binary needs 1 comparison — the first midpoint is the target; linear needs 3 comparisons.',
          'Binary needs 2 comparisons, because 154 must be ruled out first; linear needs 3.',
          'Binary needs 3 comparisons — the array must be fully walked; linear needs 1.',
          'Binary needs 5 comparisons and linear needs 5 — both must touch every cell once.',
          'Binary needs 1 and linear needs 1, because both targets sit at lucky positions.'
        ],
        answer: 0,
        explain: 'The sorted ledger’s middle index is 2, and the cell there holds exactly 301, so binary search hits on its first probe — 1 comparison. Linear search reads 412, then 265, then 388 at index 2 — 3 comparisons. Option 1 borrows the 154 story: hunting 154 does cost binary search 2 probes (mid 2 reads 301, go left, mid 0 reads 154), but 301 is the lucky midpoint hit. Option 2 confuses binary search with a full walk — halving never touches every cell, which is the entire point of the precondition. Option 3 describes a linear worst case that neither hunt reaches — linear stops at the find, and 388 sits at index 2. Option 4 is half lucky: the binary hit is genuine, but only 412 at index 0 is the 1-comparison best case for linear search on this ledger.'
      },
      {
        q: 'This unit ends at a doorstep. Which census belongs to chapter 3, “Objects and Classes”, as this review hands the trail over?',
        options: [
          'The 8 primitive types and their widths, from byte at 8 bits to long at 64 bits.',
          'The 5 selection forms and the 4 loop forms, with the short-circuit gates.',
          'Constructors, equals and hashCode, records, and packages.',
          'Searching, sorting and recursion — the algorithmic spine.',
          'The IO census: Scanner on System.in, println, and printf with its format codes.'
        ],
        answer: 2,
        explain: 'The doorstep census is four items: constructors — with the static factory alternative — equals and hashCode proved inseparable, records as the honest data carrier, and packages with JARs; that is option 2, exactly as the week plan’s final banner states it. Option 0 recites lesson 2.1’s primitive census, which stays behind as the value world. Option 1 recites 2.2’s control census, and option 3 recites 2.5’s algorithm census — both are this unit’s property and already closed. Option 4 recites 2.4’s IO census, which chapter 3 does not reopen. The doorstep is specifically the object world’s furniture: how objects are born, how they are compared, how they are carried and how they are shipped.'
      }
    ]
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'An exam paper prints four lines: the integer quotient and the remainder of 7 divided by 2, the double sum 0.1 + 0.2, and the cast (byte) 200. Predict the four printed lines, and name the law each line demonstrates.',
            solution: [
              'Take the two integer operands first: 7 and 2 are both int literals, so 7 / 2 uses integer division, which truncates toward zero and never rounds.',
              'So, the first line prints 3 and the second prints 1, because 7 % 2 is the remainder after the quotient is taken — 3 × 2 = 6, and 7 − 6 = 1.',
              'Now, the double world: neither 0.1 nor 0.2 has an exact binary form, so their sum prints 0.30000000000000004 — the standing reason never to test doubles with ==.',
              'Check the cast last: (byte) 200 keeps only the low 8 bits of 200, which wraps to −56 — the same odometer law that rolls the int maximum 2,147,483,647 over to the minimum.',
              'Hence the four lines are 3, 1, 0.30000000000000004 and −56 — truncation, remainder, binary honesty, the 8-bit wrap.'
            ],
            answer: '3 · 1 · 0.30000000000000004 · −56 — each line one pinned law of lesson 2.1.'
          },
          {
            q: 'The club walks the fee ledger {2,400, 1,800, 2,000, 1,800, 2,400} through an accumulator loop that starts at 0 and adds one fee per iteration. Trace the accumulator through all five iterations and state the printed sum.',
            solution: [
              'Take the accumulator total at 0 before the loop body has ever run — the running total held in a variable.',
              'So, the five iterations add 2,400, then 1,800, then 2,000, then 1,800, then 2,400 — the ledger walks 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400.',
              'Now, check the pattern behind the numbers: the two guides Asha and Esha both pay 2,400, the two trekkers Bala and Divya both pay 1,800, and Chetan pays the 2,000 between them — the census is 2,400 + 1,800 + 2,000 + 1,800 + 2,400.',
              'Check the shape as well: five iterations, five fees, one accumulator — the classic for with init, test and update in three slots.',
              'Hence the printed sum is 10,400, traced honestly cell by cell.'
            ],
            answer: '10,400 — traced 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400.'
          },
          {
            q: 'A program holds the trail name Rajgad in a String variable t, calls toUpperCase on it, ignores the returned value, and prints t. What does it print, what happened to the returned object, and what one-line change prints RAJGAD instead?',
            solution: [
              'Take the variable t pointing at the string object holding Rajgad — the original, which the immutability contract says can never change.',
              'So, the toUpperCase call evaluates and returns a NEW string object holding RAJGAD — but the ignored return is assigned to nothing, so no variable holds it and it becomes garbage.',
              'Now, the print asks t what it holds — and t still points at the untouched original Rajgad.',
              'Check the fix: assign the return back, so the variable t re-points to the new RAJGAD object — exactly the side-by-side picture in the figure below.',
              'Hence the original program prints Rajgad; the fixed one prints RAJGAD.'
            ],
            answer: 'The trap prints Rajgad; only re-pointing t to the returned new string prints RAJGAD.',
            figures: [
              {
                caption: 'The mutation-ignored trap walked: left — the ignored return creates a discarded RAJGAD object that no variable holds, so t keeps Rajgad and prints Rajgad; right — assigning the return re-points t to RAJGAD and prints RAJGAD.',
                svg: jav2RTraceSvg()
              }
            ]
          },
          {
            q: 'Walk the km ledger {412, 265, 388, 154, 301} once with a single loop and report the aggregate census — the sum, the mean, the maximum and the minimum — naming which member owns each extreme.',
            solution: [
              'Take the five values in index order: 412 is Asha at index 0, 265 is Bala, 388 is Chetan, 154 is Divya at index 3, and 301 is Esha at index 4.',
              'So, the running sum climbs 412 → 677 → 1,065 → 1,219 → 1,520 — five additions on one accumulator.',
              'Now, the mean divides by the count in the double world: 1,520 / 5 = 304.0 — the .0 only survives if the division leaves the int world.',
              'Check the extremes: 412 is the maximum and belongs to Asha, while 154 is the minimum and belongs to Divya.',
              'Hence the census is sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya).'
            ],
            answer: 'Sum 1,520 · mean 304.0 · max 412 (Asha) · min 154 (Divya).'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the trips matrix — 3 trails by 2 years, rows Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3} — and report the three row sums, the two column sums, and the grand total, showing both roads to the grand total.',
            solution: [
              'Take the matrix as drawn: rows are trails, columns are years, and every cell is reached as trips[row][column].',
              'So, the row sums add each trail’s two years: Kalsubai 7 + 5 = 12, Rajgad 2 + 4 = 6, Harishchandragad 2 + 3 = 5.',
              'Now, the column sums add down the years instead: the 2025 column is 7 + 2 + 2 = 11 and the 2026 column is 5 + 4 + 3 = 12 — the chapter 1 pin held.',
              'Check the grand total both ways: 12 + 6 + 5 = 23 across the rows, or 11 + 12 = 23 across the columns — row-major and column-major walk the same six cells in two orders.',
              'Hence rows 12, 6 and 5; columns 11 and 12; grand total 23.'
            ],
            answer: 'Row sums 12, 6, 5; column sums 11 (2025) and 12 (2026); grand total 23 either road.'
          },
          {
            q: 'Three String variables are built: a and b both hold the literal Kalsubai, and c is built with new String from the same characters. State the verdicts of a == b, a == c and a.equals(c), and explain each verdict from the pool law.',
            solution: [
              'Take a and b first: two equal string literals intern to ONE object in the pool, so a and b hold the same address.',
              'So, a == b is true — the reference comparison finds one address behind two names.',
              'Now, c is different: new String always builds a fresh object off the pool, so a == c is false even though every character matches.',
              'Check the content question: a.equals(c) compares the characters and is true — equals is the content test, == the identity test, and that split is the standing trap of the string world.',
              'Hence a == b true, a == c false, a.equals(c) true — identity versus content, decided by the pool.'
            ],
            answer: 'a == b is true · a == c is false · a.equals(c) is true — the pool interns literals, new String does not.'
          },
          {
            q: 'On the sorted ledger {154, 265, 301, 388, 412}, binary search hunts 301; on the unsorted ledger {412, 265, 388, 154, 301}, linear search hunts 154. Count the comparisons for each hunt, and state the precondition that separates the two searches.',
            solution: [
              'Take the sorted hunt first: the interval is the whole five cells, so the first midpoint is index 2.',
              'So, the probe at index 2 reads 301 — the target itself — and the search stops after 1 comparison.',
              'Now, the linear hunt on the unsorted ledger: 154 is compared against 412, then 265, then 388, then 154 — found at index 3 after 4 comparisons.',
              'Check the asymmetry: 412 would have been the linear best case at 1 comparison, and 154 sits one cell short of the worst — linear work grows with position, and only the find stops it.',
              'Hence binary needs 1 comparison — the lucky midpoint hit — linear needs 4, and binary’s precondition is the sorted array: without it, the halving logic has no meaning.'
            ],
            answer: 'Binary 1 comparison · linear 4 — and binary search is legal only on a sorted array.'
          },
          {
            q: 'A club program walks the km ledger with a loop whose test reads i <= km.length and prints km[i] on each pass. Find the bug, name the exact exception and the iteration that fires it, and give the one-character fix.',
            solution: [
              'Take the array’s honest size law: km has length 5, created fixed, with legal indices 0 through 4 — an array’s length never changes after creation.',
              'So, the loop’s five correct passes print 412, 265, 388, 154 and 301 — but the inclusive test demands one more iteration at i = 5.',
              'Now, km[5] is one step past the fence: Java checks the index against the length at every access and throws ArrayIndexOutOfBoundsException on that sixth pass.',
              'Check the fix: the test must read i < km.length — the strict inequality walks exactly the five legal cells, the standing off-by-one cure.',
              'Hence the bug is the inclusive bound: five lines print, then the sixth pass throws; the fix replaces <= with <.'
            ],
            answer: 'km[5] throws ArrayIndexOutOfBoundsException on the sixth pass; the fix is the strict test i < km.length.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Audit the algorithmic spine in one sitting: how many comparisons does linear search need to find 388, how many probes does binary search need to find 301 on the sorted ledger, how many passes and how many swaps does selection sort make on the five-value ledger, and how many calls does the recursive sum make?',
            solution: [
              'Take each count from its pinned walk: linear search for 388 starts at index 0 and reads 412, 265, then 388 — 3 comparisons, found at index 2.',
              'So, binary search for 301 on the sorted ledger {154, 265, 301, 388, 412} probes the midpoint index 2 first and hits immediately — 1 comparison.',
              'Now, selection sort organises the ledger in 4 passes but only 3 of them swap: 154 swaps with 412, 301 swaps with 388, and 412 swaps with 388 — the 265 pass finds its minimum already in place.',
              'Check the recursion: the recursive sum makes 5 calls — four that split the ledger and one base case at the single remaining value — and the unwinds rebuild 1,520.',
              'Hence the audit reads 3 comparisons, 1 probe, 4 passes with 3 swaps, 5 calls — the whole algorithmic census on one plate, drawn below.'
            ],
            answer: '3 comparisons · 1 probe · 4 passes with 3 swaps · 5 calls.',
            figures: [
              {
                caption: 'The count-the-work plate: binary search hits 301 at midpoint index 2 in 1 comparison while linear search reads three cells for 388; selection sort finishes in 4 passes with 3 swaps; the recursive sum makes 5 calls and unwinds to 1,520.',
                svg: jav2RWorkSvg()
              }
            ]
          },
          {
            q: 'The club joins the three trail names into one line — Kalsubai, Rajgad, Harishchandragad — with a comma and a space after each of the first two names, using a loop. State the plan as five append steps, give the length of the final line, and compare what the naive + loop discards against what one StringBuilder does.',
            solution: [
              'Take the join plan as the builder lesson framed it: three names and two separators, appended one after another — five append steps in all.',
              'So, the final line runs 8 + 2 + 6 + 2 + 16 = 34 characters, because Kalsubai measures 8, each separator is a comma and a space, Rajgad measures 6, and Harishchandragad measures 16.',
              'Now, the naive + world pays the immutability price five times: every concatenation builds a NEW string and throws the previous one away — 5 discarded temporaries on the garbage rail.',
              'Check the builder world: ONE StringBuilder takes the five appends in place — the carrier grows, nothing is discarded, and the join is the honest cure whenever concatenation lives in a loop.',
              'Hence the line Kalsubai, Rajgad, Harishchandragad is 34 characters long; the naive loop leaves five discarded temporaries, the builder leaves one growing carrier.'
            ],
            answer: '34 characters — five appends on one builder against 5 discarded temporaries in the naive + loop.'
          },
          {
            q: 'The unit closes at a doorstep. Name the four items of chapter 3’s census, match each to a pinned witness already owned from unit 2, and state the reading strategy for each of the unit’s three exam shapes.',
            solution: [
              'Take the doorstep census as named: constructors, equals and hashCode as an inseparable pair, records, and packages — four items, the threshold of chapter 3.',
              'So, match the pair first: the == versus equals split on strings is the trap chapter 3 resolves by proving equals and hashCode inseparable — two objects claiming equality must agree on their hash code.',
              'Now, match the rest: the roster’s typed columns — name, age, city, tier, fee, km — are exactly the fields a constructor initialises and a record carries honestly, and the String[] of names is the reference array that becomes an array of Member objects; packages then give those classes their namespace.',
              'Check the craft against the plate below: predict the output by walking every line, find the bug by naming the law each line relies on, count the work by counting probes, passes and calls honestly.',
              'Hence the four items stand matched — constructors to the typed columns, equals and hashCode to the string trap, records to the data carrier, packages to the namespace — and each exam shape has its strategy.'
            ],
            answer: 'Constructors · equals and hashCode · records · packages — each anticipated by a pinned witness, each exam shape with its strategy.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk every line), find the bug (name the law), count the work (probes, passes, calls) — each with its standing traps from this unit.',
                svg: jav2RCraftSvg()
              }
            ]
          }
        ]
      }
    ]
  }
]

// ---------------------------------------------------------------------------
// Lesson 2.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson21: Lesson = {
  id: 'jav-primitives-versus-references',
  number: '2.1',
  title: 'Primitives versus References: the Two Worlds',
  concepts: [
    'the 8 primitive types with their widths (byte 8, short 16, int 32, long 64, float 32, double 64, char 16 Unicode, boolean) — the value world',
    'int range −2,147,483,648 to 2,147,483,647 and the 32-bit wrap: max + 1 lands at the min; the cast law: (byte) 200 = −56, (int) 3.99 = 3',
    'the binary floating-point honesty: 0.1 + 0.2 == 0.30000000000000004 (never test doubles with ==); integer division 7 / 2 = 3, 7 % 2 = 1, 7.0 / 2 = 3.5',
    'the reference world: a variable holding the ADDRESS of a heap object; the literal pool; == comparing references; the null reference; assignment copying the address',
    'the roster priced as types: ages sum 159 mean 31.8, fees sum 10,400, km sum 1,520 mean 304.0 — every column a type decision',
    'var since Java 10: local type inference — the type is still there, the compiler writes it',
  ],
  objectives: [
    'recite the 8 primitive types with their widths',
    'predict the wrap: what (byte) 200 and int max + 1 print',
    'explain why 0.1 + 0.2 fails the == test and what to use instead',
    'tell the two worlds apart on the roster table: which columns hold values, which hold references',
    'trace assignment between two reference variables and say what each one holds afterwards',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

// ---------------------------------------------------------------------------
// Lesson 2.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson22: Lesson = {
  id: 'jav-selection-iteration-census',
  number: '2.2',
  title: 'Selection and Iteration: the Control-Flow Census',
  concepts: [
    'the selection census: if, if/else, the else-if ladder, switch (statement + arrow form), the ternary — the threshold walk age >= 30 giving Asha, Chetan, Esha (3 of 5)',
    'the boolean craft: && and || short-circuit (tier G && km > 350 → Asha only, Esha’s 301 fails the second test), ! negation, boolean variables carrying conditions honestly',
    'the loop census: while, do-while (the body-first honesty — runs at least once), the classic for (init/test/update as three slots), for-each (no index)',
    'break and continue; the labeled break named; the infinite-loop and off-by-one traps priced',
    'the worked spine: the fee-sum loop 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 traced variable by variable; the city census Pune 2 / Delhi 2 / Nashik 1; the nested 5 × 3 pair walk (15 lines)',
    'the switch fall-through trap in the old form and the default as the honest else',
  ],
  objectives: [
    'walk the roster through the age-30 branch and name both arms',
    'trace a fee-sum loop in a variable table, iteration by iteration',
    'predict when the right side of && never runs',
    'choose the loop shape for the trek-before-weather check and the gate-checked climb',
    'read a nested loop and count its printed lines before running it',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

// ---------------------------------------------------------------------------
// Lesson 2.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson23: Lesson = {
  id: 'jav-string-immutability',
  number: '2.3',
  title: 'Strings’ Immutability Discipline',
  concepts: [
    'the immutability contract: every String method RETURNS a new string, the original untouched — "Rajgad".toUpperCase() → "RAJGAD", the original stays',
    'the design bet and its price: the pool can exist, sharing is safe, hash codes cache — but a loop of + manufactures discarded temporaries',
    'the pool and the equality trap: literals intern ("Kalsubai" used twice is one object), new String never interns, == compares references while equals compares content — the classic predict-the-output',
    'the method census on the trail names: length 8/6/16, charAt the two ends, substring(0, 10) = "Harishchan" (0-inclusive, 10-exclusive), indexOf("chandra") = 6, equalsIgnoreCase',
    'the parse and format walks: Integer.parseInt("412") = 412 (the NumberFormatException risk), String.format with %s %d, printf with %.2f → 304.00',
    'StringBuilder: 5 trail appends on ONE builder (34 chars joined) against 5 discarded temporaries — when the builder wins (loops) and when + is fine (one expression)',
  ],
  objectives: [
    'state the immutability contract and prove it with toUpperCase on a trail name',
    'predict == vs equals on literals, new String, and the pool',
    'read the substring window law on the indexed line [0, 10)',
    'walk parseInt and its failure mode',
    'choose between + and StringBuilder for a given concatenation shape',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
    'jav-selection-iteration-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

// ---------------------------------------------------------------------------
// Lesson 2.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson24: Lesson = {
  id: 'jav-arrays-io-census',
  number: '2.4',
  title: 'Arrays, 2D Arrays and the IO Census',
  concepts: [
    'the 1D walk: int[] km = {412, 265, 388, 154, 301} — fixed size at creation (the honest size law), 0-based indexing, km[5] → ArrayIndexOutOfBoundsException (the fence)',
    'the aggregate walk: sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya); the enhanced for-each; Arrays.toString and Arrays.sort (the utility bench)',
    'the two-worlds echo: an int[] holds VALUES, a String[] holds REFERENCES — the null slot priced',
    'the 2D walk (the AP craft): trips[3][2] = {{7, 5}, {2, 4}, {2, 3}} — trips[0][1] = 5 (Kalsubai 2026); the 2026 column 12 (ch.1’s pin held), the 2025 column 11, rows 12/6/5, grand 23',
    'row-major vs column-major traversal (the same 6 values, two orders); the row-length honesty trips[r].length; jagged rows legal',
    'the IO census: Scanner on System.in (nextInt, nextLine, the newline trap), println, printf with %d %s %.2f',
  ],
  objectives: [
    'declare, fill, and read the km array without touching the fence',
    'trace the aggregate census: sum, mean, max, min',
    'read the trips grid both ways — row sums, then column sums, then the grand total',
    'predict the Scanner newline trap and its fix',
    'walk a 2D grid with nested loops and count the visits',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
    'jav-selection-iteration-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

// ---------------------------------------------------------------------------
// Lesson 2.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson25: Lesson = {
  id: 'jav-search-sort-recursion',
  number: '2.5',
  title: 'Searching, Sorting and Recursion in Java',
  concepts: [
    'the standing division of labor: the Algorithms shelf owns the theory (the O proofs, the merge proof); this seat owns the JAVA of the loops on the km array',
    'linear search: 388 found at index 2 after 3 comparisons; 154 at index 3 after 4; 412 the best case at 1; O(n)',
    'binary search on the sorted ledger: 301 found at mid 2 with 1 comparison, 154 in 2 probes; O(log n) — on 1,000,000 sorted entries at most 20 probes; the sorted precondition as the law',
    'the sorting census: selection sort on {412, 265, 388, 154, 301} in 4 passes with 3 swaps → {154, 265, 301, 388, 412}; insertion sort the swap-adjacent walk to the same result; merge sort named with its split census (5 → 2 + 3 → singles, 3 levels) with the proof left to Algorithms; Arrays.sort the industrial answer',
    'recursion: the 5-call sum (412 + 265 + 388 + 154 + 301 = 1,520 with the base case + 4 unwinds) drawn as a call stack; 5! = 120 down the ladder',
    'the base-case law: without a floor, StackOverflowError; the Fibonacci caution (the naive tree recomputes fib(2) three times — the exponential honesty)',
  ],
  objectives: [
    'trace a linear and a binary search probe by probe and count the comparisons',
    'walk selection sort pass by pass and count the swaps',
    'draw the recursion stack for the array sum and unwind it',
    'state the sorted precondition and the base-case law and say what breaks without each',
    'say where the O proofs live and what this chapter owns instead',
  ],
  prerequisites: [
    'jav-arrays-io-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks25a, ...blocks25b, ...blocks25c],
}

// ---------------------------------------------------------------------------
// Lesson 2.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson2R: Lesson = {
  id: 'jav-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
    'the unit census: six lessons, one vocabulary — types (8 primitives, the wrap, the casts, the pool), control flow (5 + 4 forms, the short-circuit), strings (immutability, == vs equals, the builder), arrays (the fence, the grid, the IO census), the algorithmic spine (probes, passes, the recursion stack)',
    'every number recited from the pins: int max 2,147,483,647; 0.1 + 0.2 = 0.30000000000000004; the fee sum 10,400; the km census 1,520/304.0/412/154; the trips grid 12 + 11 = 23; the 1-probe binary hit; the 3-swap selection walk; the 5-call recursive sum; 5! = 120',
    'the concept map walked edge by edge: types → variables → control flow → strings (references, the pool) → arrays (the value/reference echo) → algorithms (the loops on the arrays)',
    'the exam craft: the predict-the-output (the wrap, the mutation ignored, the loop off-by-one, the recursion trace), the find-the-bug (== on strings, km[5], the missing base case), the count-the-work (probes, passes) — AP Units 2/3/4/6/7/10 + OCA named as the unit’s map',
    'the week plan: one seat per day (5 days), the map redrawn from memory, the doorstep on day 7',
    'the doorstep: chapter 3 Objects and Classes — the constructor census, equals and hashCode PROVED inseparable, records, packages and JARs; the roster becomes objects',
  ],
  objectives: [
    'recite the unit census seat by seat with every pinned number',
    'walk the concept map and name each edge’s law',
    'solve the three exam question shapes cold (predict, find-the-bug, count-the-work)',
    'state the two-worlds discipline and where every later surprise traces from',
    'say what chapter 3 gives the club and why the roster becomes objects',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
    'jav-selection-iteration-census',
    'jav-string-immutability',
    'jav-arrays-io-census',
    'jav-search-sort-recursion',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}

// ---------------------------------------------------------------------------
// Chapter 2 export
// ---------------------------------------------------------------------------

export const chapter2: Chapter = {
  number: 2,
  slug: 'fundamental-structures',
  title: 'The Fundamental Structures',
  summary: 'The vocabulary chapter gives the club its data: the two worlds (8 primitives with their widths, the 32-bit wrap, binary floating-point honesty, the references and the literal pool), the control-flow census (five selection forms, four loop forms, the short-circuit craft, the ternary), strings\' immutability discipline (the pool, the == trap, the method census on the trail names, the builder), arrays with the AP-style 2D craft (the index law, the aggregate walk, the trips grid read both ways, the Scanner newline trap), and the algorithmic spine in Java — linear and binary searching, the sorting census, and recursion the Java way, with the theory owned by the Algorithms shelf.',
  status: 'complete',
  lessons: [
  lesson21,
  lesson22,
  lesson23,
  lesson24,
  lesson25,
  lesson2R
  ],
  plannedLessons: [],
}
