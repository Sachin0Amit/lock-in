import type { Block, Lesson } from '../../src/data/library/types'
export const blocks21a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster arrives as data',
  },
  {
    kind: 'para',
    text: 'Chapter 1 built the machine. It also read the machine’s promises. The compiler promises **bytecode** — the halfway language any processor can carry. The class file promises neutrality: it fits every machine the same way. The JVM promises to run anything valid. And the club’s banner printed identically on three kinds of processor. Now the book turns to the language itself. A language is, first of all, a way of holding facts. The Sahyadri Trek Club’s facts are small and honest. Five members. Three trails. One season of walking. This chapter walks the whole of Java’s fundamental structures on those facts alone. Lesson by lesson, the roster becomes a program. Types come in this lesson. Decisions come next. Then strings. Then arrays. Then the algorithms that walk them. It begins with the club’s own data, exactly as Divya keeps it.',
  },
  {
    kind: 'para',
    text: 'Here is the 2026 roster, six columns wide. Were the columns just decoration when Divya designed the ledger? No — they were decisions. And they will not be decoration when the roster becomes a program either. Every column is a decision. Before Java arrives, try a little game. Cover the numbers. Can you say what kind of thing each column keeps? That game is this whole lesson.',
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
    text: 'Look at the table the way Divya does — column by column. Let us walk the columns one at a time. Why? Because they do not all hold the same kind of thing. Age is a whole number of years: 34, 28, 41, 25, 31. The annual fee in rupees is whole too: 1,800 to 2,400. So is the distance each member logged: 154 to 412 kilometres. That is three columns of whole counts. None of them fractional. None of them negative. Now the member and city columns hold text: Asha, Pune, Nashik, Delhi. Text is sequences of characters, not numbers — and nobody would add two names. The tier column is different again. Exactly one letter per member, drawn from a three-letter alphabet: G for guide, T for trekker, M for maintenance. So the six columns fall into three kinds. Whole numbers. Text. Single letters. Three kinds — and Java will insist on knowing which is which.',
  },
  {
    kind: 'para',
    text: 'Think of a **variable** first: a named box a program reads and writes. A **type** is the kind of value that box may hold, together with the operations that make sense on it. Whole counts can be added and averaged. Single letters can be compared. Text can be searched and joined. Java is a **strongly typed language**. Every variable must be declared with a type before it is used. And the compiler checks every assignment against that declaration before the program ever runs. So when the roster becomes a program, the club must price every column with a type first. Is that pricing just bureaucracy? No. It decides what the arithmetic does. It decides what comparisons mean. It even decides where the surprises live. You will feel that seatbelt click many more times in this chapter.',
  },
  {
    kind: 'para',
    text: 'So this lesson asks the smallest question in the chapter, and answers it slowly. When a program says a variable holds 412, or holds "Pune" — what does the variable actually hold? Java’s answer splits the entire universe of values into two worlds. A variable of a **primitive type** holds its value directly. The number is in the box, full stop. A variable of a **reference type** holds the address of an **object**. An object is a bundle of data living elsewhere. That elsewhere is a region of memory called the **heap**. The variable is a little note saying where the thing lives. Eight primitive types carry the first world. Everything else in the language — **String** (the text type), arrays, every class you will ever write — carries the second. This split is the single most load-bearing fact in Java. The equals-versus-double-equals surprise on strings? Trace it back here. Aliasing? Here. The null failure? Here too. All of them trace back to this one distinction. Keep the little-note picture. It never changes again.',
  },
  {
    kind: 'figure',
    caption: 'The two worlds, side by side. Left: a primitive variable — int km holds the value 412 itself, and the eight primitive types are its entire country. Right: a reference variable — String trail holds an address, and the address names an object, Kalsubai, that lives on the heap. The bottom strip states the law the whole lesson keeps returning to.',
    svg: jav21WorldsSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Primitive type',
        def: 'One of the eight value types — byte, short, int, long, float, double, char, boolean. A variable of such a type holds its value directly. No object. No address. Nothing sits between the variable and its bits. That is why the eight are called the value world.',
      },
      {
        term: 'Reference type',
        def: 'Every type that is not primitive. A variable of such a type holds the address of an object on the heap. Or it holds the special value null, which names no object at all.',
      },
      {
        term: 'Heap',
        def: 'The JVM’s pool of objects — the memory region ch. 1 met as the garbage collector’s beat. Objects live there. Variables hold addresses that name them. The collector reclaims any object no reference names. Think of it as the club’s big store-room.',
      },
      {
        term: 'Variable',
        def: 'A named box a program reads and writes. In Java every variable has one fixed type, written at its declaration, and that type governs what it may hold forever after.',
      },
      {
        term: 'Declaration',
        def: 'The statement that brings a variable into being. It carries a type, a name, an optional initializer, a semicolon — as in int km — and nothing else.',
      },
      {
        term: 'Literal',
        def: 'A value written directly in the source: 34, 2400, the letter G in single quotes, the word "Pune" in double quotes. Literals are the raw material declarations are paid with.',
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
    text: 'This shelf’s Digital Logic volume draws the same honesty for circuits. Some values are levels present on a wire — in place, right there. Others are addresses into memory — naming a place rather than holding a thing. Java’s split is that distinction, come back at the level of variables. The value world is the wire. The number is where the variable is. The reference world is the address. The variable names a place, and the thing lives there. Once you see the two worlds, you cannot unsee them. Every surprising Java behaviour in the next four lessons is one of these two worlds behaving exactly as advertised.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price every roster column as a type',
    steps: [
      'Take the six columns in order — member, age, city, tier, fee, km. Ask each one the same two questions. What kind of value lives here? And what must the program be able to do with it?',
      'So, the three count columns price as int: age in whole years (34, 28, 41, 25, 31), fee in whole rupees (1,800 to 2,400), km in whole kilometres (154 to 412). None needs a fraction. None goes negative. And none comes within a factor of a million of int’s ceiling.',
      'Now, the two text columns. Member and city hold names like Asha and Pune. Names are sequences of characters, not numbers. So they price as String — our first reference type, met properly two sections below.',
      'Check the tier column. Exactly one letter per member, from the three-letter alphabet G, T, M. That is precisely what the char type exists to hold: one 16-bit character, stored as the code unit 71 for G, 84 for T, 77 for M.',
      'Hence the roster in one breath: three int columns, two String columns, one char column. And the honest mean questions (31.8 years, 304.0 km) are quietly waiting for the double world further down.',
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
    text: 'The value world has exactly eight citizens. Their names are worth reciting, like a roll call. byte, short, int, long — four integer kinds. float, double — two floating-point kinds. char — the character kind. boolean — the truth kind. No ninth primitive exists. Everything else in the language is a reference type. The boundary between the eight and everything else is exactly the boundary between the two worlds. Each primitive is a fixed number of bits wide. Do the widths matter? Very much. The widths decide the ranges. The ranges decide what fits. And what fits decides whether the club’s arithmetic comes out honest.',
  },
  {
    kind: 'table',
    caption: 'The primitive census — four integer kinds, two floating-point kinds, one character kind, one truth kind. The widths are fixed by the language, not by the machine. Say the widths out loud until they stick.',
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
    text: 'Why fixed widths? Because ch. 1’s write-once promise runs all the way down to the bits. In C and C++, the size of an int depends on the target processor. A program that runs correctly on a 32-bit machine can overflow on a 16-bit one. Why? The language let the machine choose. Java chose instead. Every width is fixed in the language specification. So 2,400 means 2,400 — the same 32 bits, the same range — everywhere. On Asha’s Linux laptop. On Bala’s Windows desktop. On Chetan’s ARM handheld. In practice, int is the workhorse type. long serves counts too wide for int, such as a planet’s population. byte and short exist for specialised work: low-level file handling, or very large arrays where storage is at a premium. The club’s ledger will never need either one. This book will rarely say their names again.',
  },
  {
    kind: 'para',
    text: 'Values are written as **literals** — values spelled out right in the source. Java gives the club more than one way to write a large one. A plain 2400 is decimal. A long literal takes the suffix L, as in 4000000000L. Hexadecimal literals carry the prefix 0x — the class file’s magic number 0xCAFEBABE from ch. 1 is exactly such a literal. Binary literals carry 0b. The language also allows underscores inside numeric literals. So the int maximum may be written 2_147_483_647 and read at a glance. The underscores are for human eyes only. The compiler simply removes them. On the floating side, a literal like 3.14 is a double by default. Asking for float means writing the suffix F, as in 3.14F. And the two quote shapes are two different worlds. G in single quotes is a char value. "G" in double quotes is a String — a reference naming an object that happens to hold one letter.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The width census is standing exam trivia',
    text: 'Exams love this little table. AP CS A asks which type can hold what. The OCA and OCP registers ask the ranges and the cast rules. Recite the ladder until it is automatic. The integers: 8, 16, 32, 64 bits (byte, short, int, long). The fractions: 32 and 64 (float, double). And char at 16 — a Unicode code unit, which is also the answer to "what exactly does char hold?" boolean is the odd one out. The language does not promise it a width at all, only its two values. Every one of these numbers has appeared as a multiple-choice option on some exam paper. The trap is usually byte at 8 and char at 16 — the two people guess wrong.',
  },
  {
    kind: 'para',
    text: 'Meet the workhorse properly. An int is 32 bits read in **two’s complement**. That is the encoding where the top bit acts as the sign, so half the room is negative. Its range is therefore −2,147,483,648 to 2,147,483,647. That is a room of about 4.29 billion codes. Half of them are negative. And it dwarfs the club’s data. Asha’s 412 logged kilometres uses the same int that a national census would. Take the ages (25 to 41). Take the fees (1,800 to 2,400). Take the kilometres (154 to 412). Every count the club keeps fits with two billion of room to spare. The lesson of the room is not that it is small. It is that it is a room — with walls, exactly located. That is a big room. The club’s numbers rattle around in it like pebbles in a drum.',
  },
  {
    kind: 'equation',
    latex: '\\left(2^{31} - 1\\right) + 1 = -2^{31}',
    note: 'The int odometer. The maximum 2,147,483,647 plus one lands at the minimum −2,147,483,648. No exception is raised. No warning is printed. The arithmetic simply wraps.',
  },
  {
    kind: 'para',
    text: 'And here is the first hard edge of the value world: the wrap. Push the maximum past itself. What happens? The value does not saturate. It does not error. It does not warn. It falls to the minimum — like a car odometer at 999,999 rolling one more kilometre to 000,000. Count up through 2,147,483,645, 2,147,483,646, 2,147,483,647. The next step reads −2,147,483,648. The bits are honest. 31 ones plus a carried one into the sign position is exactly the minimum’s pattern. But the meaning is lost — silently. The club will never walk four billion kilometres. A program totalling a season’s distance across ten thousand members still would not come close. The wrap matters anyway. It is the same law the **cast** — the forced move between rooms, met properly below — demonstrates at eight bits, where 200 does overflow. And both walks are standing exam questions. Nothing is broken. The counter simply ran out of digits.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Overflow is silent',
    text: 'The compiler does not warn about the wrap. The JVM does not stop it. Integer overflow in Java is defined, quiet behaviour — not an error. Would a ledger rather fail loudly than wrap silently? The Math class sells loudness. Methods such as Math.addExact and Math.multiplyExact raise an exception instead of returning a wrapped result. The club’s rule of thumb is simple. Ordinary counts use plain arithmetic. Totals that must be provably right use the exact variants.',
  },
  {
    kind: 'para',
    text: 'The second hard edge is the slash. When both operands of / are integers, Java performs **integer division**: the fractional part is truncated — cut off toward zero, never rounded. So 7 / 2 is 3. Not 3.5, and not 4. The **remainder operator** % reports what truncation threw away, and 7 % 2 is 1. Change one operand to a double and the whole arithmetic widens: 7.0 / 2 is 3.5. Price this on the roster right now. The five ages sum to $34 + 28 + 41 + 25 + 31 = 159$. Divide in int and 159 / 5 is 31. The honest mean, 31.8, was discarded by the slash. The program that wants the honest mean must ask for the double world by name: 159.0 / 5 is 31.8. And note: truncation is not rounding. 31.8 would truncate to 31. So would 31.99. The cast law below repeats this at (int) 3.99 = 3.',
  },
  {
    kind: 'table',
    caption: 'The three divisions — one slash, three honest answers, and the roster’s mean question priced both ways. Read one row at a time and say the law out loud.',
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
    text: 'That is the integer country. Exact. Whole. Unforgiving about fractions. In that world the remainder exists precisely because the fraction is not allowed to. What the club’s means want — 31.8 years, 304.0 kilometres — lives in the next country over. That country is the binary floating-point world. Its arithmetic is honest in a stranger way. Its famous trap — 0.1 + 0.2 failing to equal 0.3 — is a standing exam question. The walk continues below. First double. Then char. Then boolean. Then the cast law that moves a value between rooms by force.',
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
    text: 'Fractions live in the binary floating-point world. Java keeps two doors into it: float at 32 bits, and double at 64. The name double means double precision — twice the bits, and roughly twice the trustworthy digits. float’s 6–7 significant digits are simply not enough for most work. So the language makes double the default. A literal such as 3.14 is a double — unless you write the F suffix and ask for float. Every floating-point computation in Java follows the **IEEE 754** specification, the same standard the world’s numerical software is built on. So the arithmetic is not sloppy. It is not machine-dependent. It is a precisely defined approximation discipline. The club’s means (31.8 years, 304.0 kilometres) and every average this book computes live here.',
  },
  {
    kind: 'para',
    text: 'The honesty of this world is strange at first meeting. It deserves to be met head on. Try a tiny thought. One-tenth has no finite binary expansion — for exactly the reason one-third has no finite decimal expansion. So the literal 0.1 cannot be stored exactly. It is stored as the nearest double, a hair off the mark. The literal 0.2 is likewise the nearest double to two-tenths. Now add the two approximations. The pinned engine verdict is 0.1 + 0.2 == 0.30000000000000004 — a value a fraction of a hair away from three-tenths. Meanwhile the literal 0.3 is the nearest double to three-tenths. That is a different bit pattern from the sum. So the test 0.1 + 0.2 == 0.3 compares two unequal doubles and answers false. Did the arithmetic lie? Never. It did exactly what it said — on a number line made of powers of two. You can almost hear the machine shrug. It stored what it could.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never test doubles with ==',
    text: 'The 0.1 + 0.2 trap is a standing exam question on AP papers and OCA-style registers alike. The discipline it teaches is house law: never test computed doubles with ==. If the club asks whether two results agree, it asks how close they are. How close is a tolerance, asked for in words — not whether they are the same bits. And money that must be exact does not live in double at all. Keep it in int paisa (one fee of 2,400 rupees is 240,000 paisa). Or use the BigDecimal class, which the language provides precisely for computations that cannot tolerate roundoff. Whole rupees happen to be exactly representable. That is why the club’s int ledger has never met this trap. It meets it the moment fractions of a rupee enter the books.',
  },
  {
    kind: 'para',
    text: 'The char type is the census’s quiet surprise. A char is a 16-bit **UTF-16 code unit** — one building block of the Unicode text encoding. Which means: a char is a number you can see. The letter G in single quotes is the code unit 71. T is 84. M is 77. So the tier column is really an int column in costume. char values compare, and even add, like the small whole numbers they are. G + 1 is 72 — the letter H. This is why the two quote shapes matter so much. G in single quotes is a char value in the primitive world. "G" in double quotes is a String reference — an address naming an object that contains one letter. Same glyph. Different worlds. Confusing them is the classic beginner type error. A number wearing a costume — that is the whole trick.',
  },
  {
    kind: 'table',
    caption: 'The tier column decoded — one char, one number, one duty. The code units are pinned: G is 71, T is 84, M is 77. One letter, one number — never two meanings.',
    head: ['Tier', 'Code unit', 'Meaning', 'Members'],
    rows: [
      ['G', '71', 'guide', 'Asha, Esha'],
      ['T', '84', 'trekker', 'Bala, Divya'],
      ['M', '77', 'maintenance', 'Chetan'],
    ],
  },
  {
    kind: 'para',
    text: 'One chapter of history explains why char is 16 bits wide — and slightly uneasy about it. Unicode was designed when 16 bits — 65,536 values — looked like more than enough for every character in every language. Java was built on that bet from the start. That was a genuine advance over the 8-bit characters of its contemporaries. Then Unicode grew past 65,536, driven above all by the large character sets of Chinese, Japanese and Korean. The honest consequence is terminology. A **code point** is a character’s true number in the Unicode standard. A **code unit** — what char holds — is one 16-bit block of its UTF-16 encoding. Characters beyond the original 65,536 are encoded as two code units working in pairs. The practical counsel follows. Treat text as String, not as char arithmetic. Let the library classes do the encoding work. The club’s tiers G, T and M are plain ASCII. They occupy one char each. That is exactly why they are honest data for this lesson.',
  },
  {
    kind: 'para',
    text: 'The boolean type is the census’s smallest room, and its strictest. Exactly two values: true and false. No others. There are no 1/0 aliases. boolean is not a numeric type. No numeric type converts to it. Java chose this strictness on purpose. In C and C++, numbers and even pointers stand in for truth. Zero is false. Anything nonzero is true. A whole family of accidents follows. The classic one is writing if (x = 0) when if (x == 0) was meant. In C++ the single equals assigns, the 0 is false, and the test always fails silently. In Java the same line does not compile at all. x = 0 is an int expression. An int is not a boolean. The compiler refuses the mismatch before the program ever runs. The type system, worn as a seatbelt, catches the accident the designers knew programmers would write.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The C honesty — truth was a number once',
    text: 'In C, truth was any number. Zero meant false. Everything else meant true. That rule was cheap on hardware that had no separate boolean type to spare. Java’s designers cut that inheritance from the first release. boolean got its own two values and a hard wall against the numbers. The wall is what turns a typo into a compile error instead of a silently wrong branch. When an exam asks "is 1 true in Java?", the answer is the wall. 1 is an int. true is a boolean. Neither converts to the other by any cast.',
  },
  {
    kind: 'para',
    text: 'Moving values between the primitive rooms follows one law. **Widening** — moving into a wider room — is free. **Narrowing** — moving into a narrower room — must be demanded. Widening loses nothing. byte to short, short to int, int to long, int to double: the compiler inserts such moves silently. An int flows into a double variable without ceremony, and every int fits a double exactly. Narrowing may lose information. So Java insists you sign for it, in writing, with the target type in parentheses. That signature is the **cast**. And the cast never rounds. It truncates toward zero, discarding the fraction. The pinned witness is (int) 3.99 = 3. Not 4. Never 4. Rounding is a different operation entirely — Math.round would send 3.99 to 4. Think of the cast as a permission slip with the risk printed on it. The programmer tells the compiler: I know this may lose information; do it anyway. Small rooms, big rooms — the law is the same.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the (byte) 200 wrap arithmetic',
    steps: [
      'Take the room first. A byte is 8 bits in two’s complement, so its values run −128 to 127. And the candidate value, 200, does not fit.',
      'So, write 200 in binary: $200 = 128 + 64 + 8$. That is the pattern 1100 1000 — the literal 0b11001000, with a 1 sitting in the sign position.',
      'Now, narrowing to byte keeps the low eight bits of that pattern. A leading 1 in two’s complement names the negative half of the room. So the value read back is $200 - 256$.',
      'Check the arithmetic: $256 - 200 = 56$. So the stored value is $-56$. And the pinned engine verdict agrees: (byte) 200 is −56.',
      'Hence the law, stated once for every width. The cast does not fail. It does not warn. The byte’s odometer wrapped exactly as int’s maximum-plus-one wrapped to its minimum. Narrowing casts are the wrap made small enough to watch. That is why examiners love this walk.',
    ],
    answer: '(byte) 200 = −56 — 200 is the eight-bit pattern 1100 1000; the sign bit is set, the value read back is 200 − 256 = −56. The same odometer law as the int wrap, eight bits small.',
  },
  {
    kind: 'figure',
    caption: 'The wrap circle. Left: the 32-bit int odometer. Counting up through 2,147,483,645 and 2,147,483,646 to the maximum 2,147,483,647. One more step over the top lands at the minimum −2,147,483,648 — and the count continues. Right: the same law at eight bits. 200 as the pattern 1100 1000, the sign bit set, the value read back as −56 — because 200 sits past the room’s edge at 127. Watch the top of each circle — that is where the surprise lives.',
    svg: jav21WrapSvg(),
  },
  {
    kind: 'para',
    text: 'Here is the full cast law in one paragraph. Then comes the bench that proves it. Widening conversions are inserted by the compiler where needed, without loss. Narrowing conversions require the parenthesised type. (int) 3.99 is 3. (byte) 200 is −56. Every one truncates rather than rounds. char and int convert in both directions. (int) tier on the letter T yields 84. (char) 84 yields T again. Why? A char is a code unit — a small whole number wearing a glyph. And boolean converts to nothing. No cast exists between boolean and any numeric type. That is the same seatbelt that rejected if (x = 0), worn on the other wrist.',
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
    text: 'One more piece of notation, and the primitive tour is complete. Since Java 10, a local variable whose type is obvious from its initializer may be declared with **var** instead of the type name. The compiler reads the initializer and writes the type in. The bench below pins the witness. The fee line there is exactly fifteen characters of source. By the end of that line, fee is an int. This is local **type inference** — the compiler deduces the type for you. And the crucial word is local. var works only for local variables with an initializer. Never for fields. Never for parameters. Never without a right-hand side. And the type is still THERE. var is not dynamic typing. Once inferred, int is fee’s type forever. A later attempt to store "Pune" in it does not compile. The compiler merely saves the writer from typing what it can already read.',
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
    text: 'Read var as a blank the compiler fills in from the initializer’s type. The blank is real. The filling-in is fixed. If the club writes a var declaration whose initializer is the whole-rupee literal 2400, the machine writes int. If the initializer is the quoted trail name, the machine writes String. From that line onward, the two variables behave exactly as if the club had written the types out. The rule of thumb in this book: use var when the right-hand side announces the type at a glance — a literal, a constructor. Write the type out when the reader would otherwise have to hunt for it. Java did not become dynamically typed. It became less repetitive.',
  },
  {
    kind: 'para',
    text: 'The primitive census now stands complete, with both hard edges walked honestly. Eight types. Fixed widths. Exact whole-number arithmetic. And two traps set in plain sight: the silent wrap and the binary fraction. But what none of the eight can hold is everything else the roster is made of. A trail name like Kalsubai is not a number. A member’s row is not a single value. A ledger of five members is a structure. These live as objects on the heap. The variables that name them are of reference types — citizens of the second world. That world is next. And its law is already on the table. A reference variable holds the address of an object. Everything surprising about ==, aliasing and null follows from that one sentence.',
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
    text: 'Everything in Java that is not one of the eight primitives is a reference type. Its variables obey the second world’s law. A reference variable holds the address of an object. The object itself lives on the heap — ch. 1’s memory region, the garbage collector’s beat. So a variable of type String does not hold the letters of a name. It holds the address of an object that holds the letters. Does the distinction sound philosophical? It did — until the first time it decides a program’s behaviour. In this chapter it decides three times. It decides what == compares. It decides what assignment copies. It decides what null means. Each of those is a different outfit on the same fact.',
  },
  {
    kind: 'para',
    text: 'Divya’s route book gives the club its metaphor. Each line in the book names a trailhead — Kalsubai via Bari, Rajgad from the Pabal side. But the line is not the mountain. Copy the line. What do you get? A second name for the same peak — not a second peak. Two members may hold lines naming the same trailhead. Neither of them owns anything. Erase a line, and no mountain disappears. But once the last line naming a peak is erased, the club has lost the peak. The collector may reclaim it. So it is with references. Assignment copies the line, never the mountain. Two variables may name one object. And an object no reference names is garbage. This one metaphor prices all three surprises at once. The route book is the picture to keep.',
  },
  {
    kind: 'para',
    text: 'The first reference type every Java program meets is String. Why? Because string literals are built into the language itself. The quoted text "Kalsubai" is a String object. And the moment literals exist, the language makes a cost-saving promise. It is called the **string pool** — a shelf where identical literals are kept as one shared object. That sharing is called **interning**. So two occurrences of "Kalsubai" in a program name ONE object, not two. The **new** operator, by contrast, is an explicit demand. new String("Kalsubai") builds a fresh object with the same letters, outside the pool, every time it runs. So three variables can hold the letters of Kalsubai with only two objects in play. And which variable points where decides what == says.',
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
    text: 'What == really compares depends entirely on which world its operands live in. On primitives, == compares values. 412 == 412 is true because both sides hold the same number — and there is nothing else to compare. On references, == compares addresses. a == b is true because both variables hold the address of the one pooled object. a == c is false because new built a second object at a different address. Notice something. Neither verdict is about the letters. That is the point. == is honest address comparison, nothing more. When the club wants to ask do these two hold the same letters, it calls **equals** — the method that compares the letters — instead. That method, and the discipline of overriding it, is lesson 2.3’s opening business. The Object-Oriented Programming volume owns the concept. Chapter 3 of this book builds it in Java. Remember: == asks where. equals asks what.',
  },
  {
    kind: 'para',
    text: 'Every reference type also has one special value: **null** — a reference that points nowhere. Holding null is legal. You may assign it. You may test against it — e == null answers true. But using it is not legal. Call a method on null, and the program fails at run time with **NullPointerException**. It is the error of asking a nameless trailhead for its trail. Java polices the road to null in two stages. Stage one: a local variable must be initialized before it is read. The compiler enforces that, so an unattached local cannot sneak into a program. Stage two: a variable explicitly set to null, or a class field left unset, can still reach the failure at run time. Fields get defaults — zero for the numeric kinds, false for boolean, null for references. Locals get nothing. And the exception is honest. Ch. 1 promised the JVM’s runtime diagnostics would name the trouble. This one names the exact line. Holding nothing is fine. Asking nothing for something is not.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Aliasing — assignment copies the address',
    text: 'Assign one reference variable to another — d receiving a — and no second string comes into existence. d receives a’s address. Two names now alias one object. **Aliasing** — two names, one object — is harmless while objects cannot change under you. And String objects cannot. That property is called **immutability** — fixed at creation, never changed after — and lesson 2.3 walks it in full. But aliasing is not harmless in general. An array of int holds values. An array of String holds references (lesson 2.4’s census). And objects that change state — chapter 3’s business — show every change through every alias. When a program "mysteriously" changes a value it never touched, the two-worlds law is the first suspect. Ask which world the variable lives in. Ask whether the address was copied. Two names on one box — that is all aliasing ever is.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Object',
        def: 'A bundle of state on the heap, created at run time. Strings, arrays, and every instance of every class are objects. Variables never hold objects — only addresses of them.',
      },
      {
        term: 'String pool',
        def: 'The JVM’s shelf of interned string literals. Each distinct literal is kept as one shared object, so two occurrences of "Kalsubai" in a program name ONE object.',
      },
      {
        term: 'Interning',
        def: 'The act of putting a string into the pool so it is shared. Literals are interned automatically. The new operator never interns — new String("Kalsubai") always builds a fresh object.',
      },
      {
        term: 'Aliasing',
        def: 'Two or more variables holding the address of one object, so each name "sees" the same state. Assignment between reference variables creates aliases; it never copies objects.',
      },
      {
        term: 'null',
        def: 'The one value a reference variable may hold that points to no object at all. Legal to assign. Legal to compare against. And a NullPointerException at the moment of dereference.',
      },
      {
        term: 'Dereference',
        def: 'To use a reference to reach its object — calling a method on it, reading a field through it. Dereferencing null is the run-time failure that null exists to make visible.',
      },
      {
        term: 'Type inference',
        def: 'The compiler’s practice of deducing a local variable’s type from its initializer when var is written. Static typing is unchanged; the type is merely written by the machine.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The roster priced as types',
  },
  {
    kind: 'para',
    text: 'Now the spine of the lesson. The whole roster, walked as arithmetic — every answer typed before it is computed. The ages are 34, 28, 41, 25, 31. Their sum is $34 + 28 + 41 + 25 + 31 = 159$, an int answer to an int question. But the mean divides, and the slash is world-bound. 159 / 5 in int truncates to 31. So the honest mean of 31.8 must be asked for in double: 159.0 / 5. The fees are 2,400, 1,800, 2,000, 1,800, 2,400. Their sum is $10{,}400$ rupees — int, exact. Even the mean 10,400 / 5 = 2,080 lands whole, so this column never meets the truncation. The kilometres are 412, 265, 388, 154, 301. Sum $1{,}520$. Mean 304.0 in double. Maximum 412 (Asha’s year). Minimum 154 (Divya’s). One table now carries the whole discipline. The roster is small, but every rule is already here.',
  },
  {
    kind: 'figure',
    caption: 'The roster as types. Each column carries its Java type on the band under the header. int for the three count columns. String for the two text columns. char for the tier letters. The value columns hold their contents in the row itself. The two String columns hold addresses naming objects on the heap. And the mean questions wait for the double world. The green band is Java naming its price for every column.',
    svg: jav21RosterSvg(),
  },
  {
    kind: 'table',
    caption: 'The roster aggregates — every answer typed before it is computed, and the one truncation trap named. Type first, value second — every single line.',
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
    text: 'What breaks if the fee ledger goes double? Whole rupees happen to sit exactly on the double number line. 2,400 and the 10,400 total are stored without error. So the club’s totals would still print, as 10,400.0. The break arrives with any fraction of a rupee. A levy of 0.1 plus a levy of 0.2 sums to 0.30000000000000004. That fails the test against the literal 0.3. A ledger that checks its own lines with == begins disagreeing with itself by a paisa’s shadow, one line at a time. This is why the 0.1 + 0.2 witness is priced on money. Exact money belongs to int paisa or BigDecimal — never to == on doubles. And a fee ledger in double is a program that is wrong only occasionally. That is the worst kind of wrong.',
  },
  {
    kind: 'para',
    text: 'The tier column closes the spine with the char world’s quiet lesson. G is 71. M is 77. T is 84. So if the club sorts tiers as chars, guide sorts before maintenance, which sorts before trekker. Nobody chose that ordering. Nobody can argue with it. It is inherited straight from Unicode’s number line. The ordering is honest arithmetic — 71 comes before 77 before 84. And that is precisely the caution. A char is a number you can see. So comparisons believe the number, not the meaning the club attached to the letter. And when the club wants the fifteenth character of "Harishchandragad", it is indexing code units. Lesson 2.3 will have to say what that means for letters that need two of them. Numbers do not care about meanings. That is their honesty.',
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
    text: 'Collect the lesson into one discipline. The rest of the chapter stands on it. Eight primitive types hold values directly. Every other type holds addresses naming objects on the heap. From that single sentence the surprises unfold in order. == on strings surprises because == on references compares addresses (2.3). The pool makes two literals one object, so a == b can be true while a == c is false (the exercises below). Aliasing surprises because assignment copies the address, never the object (2.4’s arrays, chapter 3’s objects). null surprises because a reference may legally point nowhere, and the failure arrives only at the moment of use. Every one of these is the two-worlds law behaving exactly as advertised. The surprise is ours — not the language’s. Keep that sentence in your pocket. It answers four lessons of surprises.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Predict-the-output craft: type first, value second',
    text: 'This chapter’s signature exam genre — AP CS A and the OCA/OCP registers both — is the predict-the-output question. The two-worlds law is its method. When a question prints x / y, first ask the operands’ types. Int over int truncates. One double widens. When it compares with ==, first ask which world. Primitives compare values. References compare addresses. When it casts, first ask the direction. Widening is free. Narrowing truncates or wraps — (int) 3.99 is 3, (byte) 200 is −56. When it prints a char, remember you are looking at a code unit: G is 71. The value is the last thing you compute, not the first. The type decides the arithmetic before any number moves. Type first. Value second. Every time.',
  },
  {
    kind: 'para',
    text: 'Forward, then. The club’s data now has a place to live. Ages in int. Tiers in char. Names in String references. But living data is only useful if the program can act on it. Lesson 2.2 gives the club its decisions: if, else, switch, the ternary, and the four loop forms that walk the roster member by member. From there the chapter map runs as the AP census lists it. Types. Control flow. Strings. Arrays. Then the searching, sorting and recursion seats, where the Algorithms shelf owns the theory and this book owns the Java. The two worlds travel with every step, so fix them now. The value world holds its numbers in place. The reference world holds lines that name mountains. Everything else this chapter says is commentary on those two sentences. You are ready for decisions.',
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
        explain: 'Option 0 is the pinned law. A primitive variable holds its value. A reference variable holds the address of an object, and the object lives on the heap. Assignment, == and null all follow from that. Option 1 describes the value world — and it would make aliasing impossible. Objects are never copied into variables. Option 2 invents a field-splitting scheme no Java implementation offers. Option 3 confuses an implementation detail with the language’s law. The language says address, and no cast converts a reference to a number for you. Option 4 invents a size rule — the one you must refuse. No object, however small, ever lives inside a variable. Keep the note-and-thing picture, and every option falls into place.',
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
        explain: 'Option 3 is the law. Int over int truncates toward zero, so 159 / 5 is 31. The honest mean 31.8 is discarded. The .8 must be asked for by name, as 159.0 / 5. Option 0 fails because widening needs a double operand. 7.0 / 2 is 3.5 only because the left side is double; both-int operands keep the arithmetic whole. Option 1 fails because int division never rounds. 7 / 2 is 3, not 4 — and 7 % 2 is 1, the discarded part made visible. Option 2 fails because an int/int expression is an int. No silent double typing appears after truncation. Option 4 fails because divisibility is not a requirement. 159 % 5 is 4 — the remainder the division lawfully discards. Ask for the world you want — the slash will not guess.',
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
        explain: 'Option 0 is the pinned trap in its full form. One-tenth has no finite binary expansion, so 0.1 + 0.2 lands on 0.30000000000000004 — a bit pattern different from the nearest double to the literal 0.3. The test answers false. That is the standing witness behind the rule never to test doubles with ==. Option 1 fails because no silent rounding exists anywhere in this family. The cast law’s sibling (int) 3.99 = 3 shows truncation, never rounding. Option 2 fails because the compiler compares stored doubles, not written decimals. The writing is gone by run time. Option 3 fails because == on doubles is defined and perfectly legal. It simply answers false. Option 4 fails because Java’s floating-point follows IEEE 754 with fixed widths. The answer is the same on every machine. The trap is famous. Now it is yours.',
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
        explain: 'Option 4 is the pinned census. G is 71, T is 84, M is 77. A char is a code unit — a small whole number wearing a glyph. And the widening from char to int is free, silent and exact. Option 0 fails because a cast to int never produces text. Strings are the other world, made with double quotes. Options 1 and 2 are the off-by-one traps the exam plants. 76 is L’s code unit and 78 is N’s — one step on either side of M’s 77. Option 3 inverts the law. Narrowing needs the parenthesised type. But widening from char to int is inserted by the compiler — as the cast bench showed with tier reading 84 for T. Code units never lie. Meanings are ours to attach.',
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
        explain: 'Option 4 is the pool law. Literals are interned, so two occurrences of "Kalsubai" name ONE pooled object (a == b is true). And new never interns — new String built a second object at a different address, so a == c is false. Option 0 fails because == does compare references. That is the only thing it does compare on the reference side. Option 1 fails because == on references ignores the letters entirely. Same spelling at two addresses is still two addresses. Asking about the letters is equals’ business — lesson 2.3’s first move. Option 2 fails by half. The first clause is right. The second ignores what new means: a fresh object, every time. Option 3 fails because assigning equal literals to two variables is ordinary, legal, everyday Java. Addresses first, letters later.',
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
            q: 'Price each column of the 2026 roster with its Java type — member, age, city, tier, fee, km. Then compute the fee total and the ages total by hand. Which columns live in the value world, and which in the reference world?',
            solution: [
              'Take the six columns in order. Ask each one what kind of value it holds. Names are text. Ages, fees and kilometres are whole counts. A tier is one letter.',
              'So, the text columns price as String — member and city hold sequences of characters. The count columns price as int, and the single-letter column prices as char.',
              'Now, the fee total by hand: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees. An int answer, exact.',
              'Check the ages the same way: 34 + 28 + 41 + 25 + 31 = 159 years. Int again — and every total stayed whole, so int truncated nothing.',
              'Hence four columns live in the value world — age, tier, fee, km, holding their values directly. And two live in the reference world — member and city, each cell holding an address that names a String object on the heap.',
            ],
            answer: 'member and city are String (references); age, fee, km are int; tier is char. Fee total 10,400 rupees; ages total 159; four value columns, two reference columns.',
          },
          {
            q: 'Predict each expression and name the law behind it. The list: 159 / 5, 159 % 5, 159.0 / 5. And the trio 7 / 2, 7 % 2, 7.0 / 2. Why does the roster program print 31 for the mean age unless it asks for the double world?',
            solution: [
              'Take the operands’ types first — the two-worlds discipline. Every slash below sees two int operands unless a .0 appears on one side.',
              'So, 159 / 5 is int division truncating toward zero: 31. The honest mean’s .8 is discarded — never rounded.',
              'Now, the discarded part is exactly what % reports: 159 % 5 is 4, because 159 = 31 × 5 + 4.',
              'Check the double world and the pinned trio. 159.0 / 5 is 31.8, just as 7 / 2 is 3 while 7.0 / 2 is 3.5 — and 7 % 2 = 1 shows what the first slash threw away.',
              'Hence the program prints 31 because sum / n is int over int. The honest mean must be asked for by name — sum / 5.0, or a cast. The .0 is the asking.',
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
              'Take the two worlds’ honesty first. A double stores a binary fraction, and one-tenth has no finite binary expansion — exactly as one-third has no finite decimal one.',
              'So, the literal 0.1 becomes the nearest double to one-tenth, and 0.2 the nearest double to two-tenths. The machine adds those two approximations and gets 0.30000000000000004 — the pinned engine verdict.',
              'Now, compare. The literal 0.3 is itself the nearest double to three-tenths — a different bit pattern from the sum. So 0.1 + 0.2 == 0.3 compares two unequal doubles and answers false.',
              'Check the whole-rupee side. 2,400 is an integer, and integers well inside double’s whole-number room are stored exactly. So 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 is still exact. The ledger only drifts when fractions of a rupee appear.',
              'Hence the counsel: never test doubles with ==. Money that must be exact lives in int paisa (240,000 for a 2,400-rupee fee) or in BigDecimal. And 0.1 + 0.2 stands as the standing warning — never as a ledger line.',
            ],
            answer: '(a) The sum is 0.30000000000000004, one bit pattern away from the literal 0.3 — the test is false. (b) Whole rupees are exactly representable in double, so the totals stay exact. (c) Keep int paisa or BigDecimal, and compare with a tolerance in words, never ==.',
            figures: [
              {
                caption: 'The binary ladder. The decimal one-tenth and two-tenths are stored as the nearest doubles. Their honest sum is 0.30000000000000004 — a different bit pattern from the nearest double to the literal 0.3. So the equality test answers false.',
                svg: jav21FloatSvg(),
              },
            ],
          },
          {
            q: 'A program declares five String variables. a and b are each assigned the literal "Kalsubai". c is assigned new String("Kalsubai"). d is assigned a. e is assigned null. (a) How many String objects exist? (b) What do a == b, a == c and a == d evaluate to, and why? (c) What happens if the program calls e.length()?',
            solution: [
              'Take the creation events one by one. The literal "Kalsubai" is interned — one object in the pool — whether it is written twice or twenty times.',
              'So, a and b both name that single pooled object. new String("Kalsubai") demands a fresh object outside the pool — the second object. d = a copies an address and creates nothing. e = null creates nothing either.',
              'Now, count. Two String objects exist, named by four references — a, b and d on the pooled one, c on the new one — while e names none.',
              'Check the comparisons. a == b is true (one pooled address). a == c is false (new never interns — two addresses). a == d is true (assignment copied the address, so both name the pooled object).',
              'Hence e.length() is the one failure. e points nowhere, and asking a nowhere for its length fails at run time with NullPointerException. Meanwhile the question do a and c spell the same letters belongs to equals — lesson 2.3’s first order of business.',
            ],
            answer: '(a) 2 objects — the pooled literal and the new one. (b) a == b is true, a == c is false, a == d is true — == compares addresses. (c) NullPointerException at run time: null dereferenced.',
            figures: [
              {
                caption: 'The pool plate. The literal variables a and b — and d, which copied a’s address — point at ONE interned object. The variable c, built with new, points at a second object with the same letters. And e holds null and points nowhere.',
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
              'Take the room first. int is 32 bits in two’s complement, so the values run from −2,147,483,648 to 2,147,483,647. Half the room negative, half minus one positive, the sign in the top bit.',
              'So, the maximum is $2^{31} - 1$: in binary, 31 ones. Adding one carries a 1 through all of them into the sign position. That produces the minimum’s pattern, $-2^{31}$ — which reads −2,147,483,648. The odometer went over the top.',
              'Now, the byte. Its room is −128 to 127, and 200 = 128 + 64 + 8 — the pattern 1100 1000, with a 1 in the sign position.',
              'Check the read-back. A leading 1 in two’s complement names the negative half, so the stored value is 200 − 256 = −56. The pinned verdict — the same law, eight bits smaller.',
              'Hence neither wrap raises anything, because both are defined behaviour, not errors. The language fixed the widths and fixed the wrap. The bits stay honest; only the meaning is lost — silently. That is why examiners love the walk, and why Math.addExact exists for ledgers that would rather fail loudly.',
            ],
            answer: '(a) 2,147,483,647 + 1 = −2,147,483,648 — the carry lands in the sign bit. (b) (byte) 200 = −56, since 200 is 1100 1000 in eight bits and 200 − 256 = −56. (c) The wrap is defined behaviour: exact bits, silent meaning.',
          },
          {
            q: 'The 2026 season ledger wants one line per aggregate: ages sum and mean, fees sum and mean, km sum, mean, maximum and minimum. Give each answer its type before its value, and say where each truncation would hide. (Roster: ages 34, 28, 41, 25, 31; fees 2,400, 1,800, 2,000, 1,800, 2,400; km 412, 265, 388, 154, 301.)',
            solution: [
              'Take the columns one at a time. Price each answer’s type before computing anything — the discipline that says the type decides the arithmetic.',
              'So, the ages: 34 + 28 + 41 + 25 + 31 = 159, an int sum. The int mean 159 / 5 truncates to 31, so the honest mean is the double 159.0 / 5 = 31.8.',
              'Now, the fees: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, an int sum. The mean 10,400 / 5 = 2,080 lands whole — the one column where the truncation trap is empty.',
              'Check the km: 412 + 265 + 388 + 154 + 301 = 1,520, an int sum. The int mean would be exactly 304. But the honest ledger asks for double and prints 1,520.0 / 5 = 304.0 — means belong to the double world even when they land whole. The maximum 412 is Asha’s year; the minimum 154 is Divya’s; both are int picks.',
              'Hence the ledger reads: ages 159 and 31.8; fees 10,400 and 2,080; km 1,520, 304.0, max 412, min 154. Exactly one live truncation trap (the ages mean). One mean lands whole by luck (the fees). And that is precisely why the .0 habit is worth keeping.',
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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
    'recite the 8 primitive types and say how wide each one is',
    'predict the wrap: what (byte) 200 and int max + 1 print',
    'explain why 0.1 + 0.2 fails the == test and what to use instead',
    'tell the two worlds apart on the roster table: which columns hold values, which hold references',
    'trace assignment between two reference variables and say what each holds afterwards',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

