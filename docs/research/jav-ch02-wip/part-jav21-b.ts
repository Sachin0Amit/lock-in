import type { Block } from '../../../src/data/library/types'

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
