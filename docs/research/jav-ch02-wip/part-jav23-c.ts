import type { Block } from '../../../src/data/library/types'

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
