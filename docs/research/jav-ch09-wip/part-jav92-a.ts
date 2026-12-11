import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE CENSUS BOARD: the lesson’s 22 rows in three     */
/* bands — 8 question shapes (blue), 8 find-the-bug traps (amber),    */
/* 6 recognition families (violet) — every row carrying its unit      */
/* chip, with the census law on the bottom strip.                     */
/* ------------------------------------------------------------------ */

function jav92CensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 780" role="img" aria-label="The craft census board: twenty-two rows in three bands. Band one, the eight question shapes: one, the constructor order, unit ch.3-4; two, the dispatch, ch.4; three, the erasure verdict, ch.4; four, the close order plus suppressed, ch.5; five, the pipeline laziness, ch.6; six, the lost update, ch.7; seven, the Integer cache, ch.8; eight, the boxed comparison, ch.8. Band two, the eight find-the-bug traps: nine, the empty catch, ch.5, EJ 77; ten, the forgotten close, ch.5; eleven, the for-each remove, ch.6; twelve, the mutable key, ch.6; thirteen, the this-escape, ch.7; fourteen, the blind Optional get, ch.8; fifteen, the null-returning find, ch.8; sixteen, the exposure bug, ch.8. Band three, the six recognition families: seventeen, override versus overload, ch.4; eighteen, checked versus unchecked, ch.5; nineteen, the O-table, ch.6; twenty, PECS, ch.4; twenty-one, the five happens-before rules, ch.7; twenty-two, the three concurrent collections, ch.7. The bottom strip states the census law: 8 plus 8 plus 6 equals 22 rows, every row carrying its unit and its pinned witness.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the craft census board — 8 shapes + 8 traps + 6 recognition families = 22 rows</text>`)

  const bands = [
    {
      title: 'THE EIGHT QUESTION SHAPES — predict the output, cold',
      color: '#2563eb',
      rows: [
        ['the constructor order', 'ch.3-4'],
        ['the dispatch', 'ch.4'],
        ['the erasure verdict', 'ch.4'],
        ['the close order + suppressed', 'ch.5'],
        ['the pipeline laziness', 'ch.6'],
        ['the lost update', 'ch.7'],
        ['the Integer cache', 'ch.8'],
        ['the boxed comparison', 'ch.8'],
      ],
    },
    {
      title: 'THE EIGHT FIND-THE-BUG TRAPS — name the trap, write the one-line fix',
      color: '#d97706',
      rows: [
        ['the empty catch', 'ch.5 · EJ 77'],
        ['the forgotten close', 'ch.5'],
        ['the for-each remove', 'ch.6'],
        ['the mutable key', 'ch.6'],
        ['the this-escape', 'ch.7'],
        ['the blind Optional get', 'ch.8'],
        ['the null-returning find', 'ch.8'],
        ['the exposure bug', 'ch.8'],
      ],
    },
    {
      title: 'THE SIX RECOGNITION FAMILIES — name the law, not the line',
      color: '#7c3aed',
      rows: [
        ['override vs overload', 'ch.4'],
        ['checked vs unchecked', 'ch.5'],
        ['the O-table', 'ch.6'],
        ['PECS', 'ch.4'],
        ['the five happens-before rules', 'ch.7'],
        ['the three concurrent collections', 'ch.7'],
      ],
    },
  ]

  let y = 40
  let rowNo = 0
  for (const band of bands) {
    const h = 32 + band.rows.length * 24 + 8
    parts.push(`<rect x="20" y="${y}" width="760" height="${h}" rx="10" fill="#e2e8f0" stroke="${band.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="36" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${band.color}">${band.title}</text>`)
    let ry = y + 46
    for (const row of band.rows) {
      rowNo++
      parts.push(`<rect x="36" y="${ry - 13}" width="26" height="18" rx="4" fill="${band.color}"/>`)
      parts.push(`<text x="49" y="${ry}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${rowNo}</text>`)
      parts.push(`<text x="74" y="${ry}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${row[0]}</text>`)
      parts.push(`<rect x="658" y="${ry - 13}" width="106" height="18" rx="4" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
      parts.push(`<text x="711" y="${ry}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${row[1]}</text>`)
      ry += 24
    }
    y += h + 14
  }

  parts.push(`<rect x="20" y="${y - 8}" width="760" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="${y + 12}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">8 + 8 + 6 = 22 rows — every row carries its unit and its pinned witness</text>`)
  parts.push(`<text x="400" y="${y + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">predict the output · find the bug · recognize the law</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92a: Block[] = [
  {
    kind: 'heading',
    text: 'The craft census: the book priced as the registers ask it',
  },
  {
    kind: 'para',
    text: 'Lesson 9.1 set the whole platform on one page — nine chapters recited, every pinned witness carried forward, the arc from the JVM contract to the craft itself. This lesson turns the same book to its second page: the page the examinations read. The registers that price Java craft — the Java SE Programmer I exam (the OCA), the Java SE Programmer II exam (the OCP), and the AP Computer Science A course — do not ask for essays. They speak three dialects: predict what this program prints, find the bug in this fragment, recognize which law this line obeys. The craft census is the whole book drilled in those three dialects, and it is a census in the strict sense of the word: every row counted, named, and pinned to its home unit.',
  },
  {
    kind: 'para',
    text: 'The census has one admission rule, and the rule is the lesson’s spine: a row without its unit and its pinned witness is not admitted. The unit is the chapter that shipped the row — the lesson of this book where the material was built, walked and priced. The witness is the number or verdict the club’s own programs already answered there — never a new fact, always a re-billed one. Lesson 9.1 recited the platform the way a teacher tells the story; this lesson re-bills the same material the way a register buys it, question by question. The arithmetic is fixed at the outset: eight question shapes from the predict-the-output world, eight find-the-bug traps, and six recognition families.',
  },
  {
    kind: 'para',
    text: 'Why price the book this way at all, one lesson from the end? Because the registers mix their material cold. A constructor-order question sits beside a streams question; a concurrency fragment sits beside a generics fragment; nothing on the page announces which chapter a card came from — the candidate supplies that context, or fails for the lack of it. Each of the eight unit reviews of this book ended with an exam-lens callout that named the standing questions of its own chapter. This lesson gathers all eight lenses onto one board, so the context is rehearsed exactly where the marks are won: on a mixed, unlabelled page, under time, from memory.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why a census and not another review',
    text: 'Each unit review recited its own chapter and drilled its own pins — that was revision with the labels still on. The registers ask all of it at once, mixed and unlabelled, and the OCA, the OCP and the AP CS A course weight it differently: the Programmer I register bills chs 1-6, the Programmer II bills chs 4-8, and the AP units ride chs 1-4. The census method is therefore the honest final drill: if you can predict the output, name the trap, and cite the law on all 22 rows of this board — cold, without the unit chips in view — you can sit any of the three registers. The week plans of the eight reviews (one seat per day, the map redrawn, the doorstep marked on the final day) built toward exactly this board.',
  },
  {
    kind: 'table',
    caption: 'The eight question shapes — the predict-the-output census, every row carrying its unit and the pinned witness the club’s programs already answered.',
    head: ['The question shape', 'Home unit', 'The pinned witness'],
    rows: [
      ['the constructor order', 'ch.3-4', 'the static counter reaching 5 — the super rungs first'],
      ['the dispatch', 'ch.4', 'a Member variable holding a Guide answers 1,920 through the override'],
      ['the erasure verdict', 'ch.4', 'both lists are java.util.ArrayList at run time'],
      ['the close order + the suppressed rider', 'ch.5', 'two resources closed in reverse; the rider carried at getSuppressed()[0]'],
      ['the pipeline laziness', 'ch.6', 'a filter without a terminal does nothing'],
      ['the lost update', 'ch.7', 'the tiny walk 41 → 42/42 — the honest 43 never arrives'],
      ['the Integer cache', 'ch.8', '−128 to 127: two boxed 100s compare true, two boxed 200s false'],
      ['the boxed comparison', 'ch.8', '== on two boxed values compares references, never the numbers inside'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the witness column again and notice what it is: every number is a shipped number. The 5 is the static counter the roster lifted in ch. 3, one increment per construction in the one room every door shares. The 1,920 is the guide discount the ch. 4 dispatch priced — $2,400 \\times 0.8 = 1,920$ — answering through a Member variable. The 41 → 42/42 walk is the lost update ch. 7 timed on its two desks. The cache bounds −128 to 127 came from ch. 8’s creation craft. The census adds no facts to the book; it prices the facts the book already owns, in the shape the registers buy them.',
  },
  {
    kind: 'figure',
    caption: 'The census board — the lesson’s 22 rows in three bands. Band one (blue): the eight question shapes, units ch.3-4 through ch.8. Band two (amber): the eight find-the-bug traps, from the empty catch of ch.5 to the exposure bug of ch.8. Band three (violet): the six recognition families. Every row carries its unit chip; the bottom strip states the census law — 8 + 8 + 6 = 22 rows, every row carrying its unit and its pinned witness.',
    svg: jav92CensusSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Question shape',
        def: 'A recurring predict-the-output pattern the registers draw from a unit — the constructor order, the dispatch, the erasure verdict and the rest. The shape names the pattern; the walk supplies the verdict.',
      },
      {
        term: 'Pinned witness',
        def: 'The number or verdict a club program already answered in the unit that shipped the row — 5 for the static counter, 1,920 for the dispatch, 22 for the census itself. The witness is re-billed by the census, never newly invented.',
      },
      {
        term: 'The census table',
        def: 'The 22-row board this lesson assembles: 8 question shapes + 8 find-the-bug traps + 6 recognition families, every row carrying its unit and its pinned witness.',
      },
      {
        term: 'Predict-the-output battery',
        def: 'The first bench of the census: short programs with no prose, answered by a number, an order or a verdict — read cold, walked on paper before anything is run.',
      },
      {
        term: 'Find-the-bug battery',
        def: 'The second bench: fragments that compile but fail — eight traps from the empty catch to the this-escape, each answered by naming the trap and writing the one-line fix.',
      },
      {
        term: 'Recognition battery',
        def: 'The third bench: six families of law questions — override versus overload, checked versus unchecked, the O-table, PECS, the five happens-before rules, the three concurrent collections.',
      },
      {
        term: 'The registers (OCA / OCP)',
        def: 'The Java SE Programmer I exam (the OCA), which bills chs 1-6 of this book, and the Java SE Programmer II exam (the OCP), which bills chs 4-8 — the professional registers the census serves.',
      },
      {
        term: 'AP CS A',
        def: 'The Advanced Placement Computer Science A course, whose units ride chs 1-4 of this book — the classroom register the same census also serves.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The predict-the-output battery: reading the rungs cold',
  },
  {
    kind: 'para',
    text: 'The first bench holds the eight question shapes, and the battery drills the four classic cards: the constructor order, the dispatch, the erasure verdict, and the close order with its suppressed rider. A predict-the-output card is a short program with no explanation and one question — what does this print? The discipline the book has drilled since its first worked example applies twice over here: never run first. The rungs are read on paper, the order is decided, the verdict is written, and only then — if at all — is the program run to confirm. The answer itself is always short: a number, an order, a single word. The marks live in the walk, and the walk is where the battery trains.',
  },
  {
    kind: 'para',
    text: 'The constructor-order card is the oldest shape in the book, and it is the one shape shipped from two chapters at once — which is why its census chip reads ch.3-4. Chapter 3 built the constructor census: the static rung that runs once at class load, the instance rungs that run for every construction, the one room where every field is assigned. Chapter 4 added the inheritance ladder: the super rung climbs into the parent body before the child body runs, and when you write no super call at all, the compiler inserts the free super() — the parent is still climbed first. Put the two chapters together and the card writes itself: a shared static counter, a parent body that increments it, a child body that prints a second line.',
  },
  {
    kind: 'algorithm',
    title: 'The constructor-order card — two classes, one shared counter, five constructions',
    lines: [
      { code: 'public class Member {', note: 'the parent class — Member.java, the ch.3 blueprint' },
      { code: '  static int count = 0;', note: 'ONE class-level copy — the static rung sets it at class load' },
      { code: '  Member(String name, int fee) {', note: 'the card’s reduced door — name and fee only' },
      { code: '    count++;', note: 'the one room: every construction pays exactly one increment' },
      { code: '    System.out.println("member " + name + " born");', note: 'the parent line' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Guide extends Member {', note: 'the child class — Guide.java, the ch.4 ladder' },
      { code: '  Guide(String name, int fee) {', note: 'the child door' },
      { code: '    super(name, fee);', note: 'the super rung FIRST — the parent body runs before this body' },
      { code: '    System.out.println("guide " + name + " certified");', note: 'the child line — prints after the parent line' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
    ],
    note: 'The desk then constructs the roster in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door — and prints the counter last. The card reduces each member to name and fee so the rungs, not the paperwork, stay in view; the full six-fact doors walk exactly the same ladder.',
  },
  {
    kind: 'algorithm',
    title: 'The desk — five constructions in roster order, the counter printed last',
    lines: [
      { code: 'public class Desk {', note: 'the driver — Desk.java, the card’s question lives here' },
      { code: '  public static void main(String[] args) {', note: 'the register’s fragment: five constructions' },
      { code: '    new Guide("Asha", 2400);', note: 'the super rung first — member line, then guide line' },
      { code: '    new Member("Bala", 1800);', note: 'the plain door — one member line' },
      { code: '    new Member("Chetan", 2000);', note: 'the maintenance lead — one member line' },
      { code: '    new Member("Divya", 1800);', note: 'the plain door again' },
      { code: '    new Guide("Esha", 2400);', note: 'the last construction — the counter reaches 5 here' },
      { code: '    System.out.println("count " + Member.count);', note: 'the card’s question: the console order and the counter' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
    ],
    note: 'Predict before running: the two Guide constructions print two lines each — parent first, child second — the three plain constructions print one line each, and the shared counter takes one increment per construction. Eight console lines in all, seven births and certifications plus the counter line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the constructor-order card cold',
    steps: [
      'Take the card exactly as the register hands it over: two classes, one shared static counter, and five constructions in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. No prose is offered, so none is needed: the ladder alone decides the answer.',
      'So, walk the first construction. new Guide("Asha", 2400) climbs the ch.4 ladder — the super rung runs the Member body first, lifting the counter 0 → 1 and printing member Asha born — and only then does the Guide body run, printing guide Asha certified. Two lines, parent before child, because the free super(name, fee) call stands first even when you had written none.',
      'Now, the three plain constructions: Bala, Chetan and Divya each walk only the Member door, so each prints a single member line and lifts the counter once — 1 → 2, 2 → 3, 3 → 4. No guide line appears, because the Guide body is not on the Member door’s road.',
      'Check the last construction: new Guide("Esha", 2400) walks the ladder again — the super rung first, the counter 4 → 5, member Esha born, then guide Esha certified. The counter has now taken one increment per construction, five constructions, five increments, all in the one room.',
      'Hence the console in order: member Asha born, guide Asha certified, member Bala born, member Chetan born, member Divya born, member Esha born, guide Esha certified — and the final line reads count 5, the pinned witness answering through the roster’s own names.',
    ],
    answer: 'Seven construction lines: the two Guide constructions print the member line first (the super rung), then the guide line; the three plain constructions print one member line each. The final line prints count 5 — five constructions, one increment each, in the one room.',
  },
  {
    kind: 'table',
    caption: 'The console verdict, line by line — the rung that printed each line, read cold before any run.',
    head: ['The printed line', 'The rung that printed it'],
    rows: [
      ['member Asha born', 'the super rung — the Member body of Asha’s Guide construction'],
      ['guide Asha certified', 'the child rung — the Guide body, after the parent body'],
      ['member Bala born', 'the plain door — Bala’s single Member construction'],
      ['member Chetan born', 'the plain door — Chetan’s construction'],
      ['member Divya born', 'the plain door — Divya’s construction'],
      ['member Esha born', 'the super rung — the Member body of Esha’s Guide construction'],
      ['guide Esha certified', 'the child rung — the Guide body, closing the card'],
      ['count 5', 'the desk’s last line — one increment per construction, five constructions'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two ways this card is missed',
    text: 'First, the rung reversal: writing the child line before the parent line. The child body cannot run before the parent body it extends — the super rung is inserted first, written or not, and every predict-the-output answer must honor it. Second, the counter arithmetic: double-counting the Guide constructions (paying the parent room twice) or excusing them from it (letting them dodge the increment). Neither happens — a Guide construction is one construction, its super call walks into the one room, and the increment is paid exactly once. The static rung itself is a once-per-class-load event, not a per-construction one: the counter is set to 0 when the class loads, and only the body’s increments move it, 5 for the five-name roster of this card.',
  },
  {
    kind: 'para',
    text: 'Notice what the battery is training, because it is not memory. The card never says the words constructor order — it simply prints, and the candidate who owns the ladder reads the parent line before the child line without being told. That is the census method in miniature: the shape is recognized from the fragment alone, the unit chip is supplied from memory, and the witness is computed from the rungs. The battery’s other three cards — the dispatch, the erasure verdict, the close order — train the same recognition on the ch.4 and ch.5 material, and they wait on the next bench.',
  },
]
