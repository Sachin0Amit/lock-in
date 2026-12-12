import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE BOOK MAP: the nine chapters as one closing      */
/* map — each bar’s length carries its lesson census (4 / 6 / 4 / 4 /  */
/* 4 / 4 / 5 / 4 / 3 = 38), each bar naming its standing witness;    */
/* the four poles stand beneath as the cornerstones, and the closing  */
/* strip prices the whole census.                                      */
/* ------------------------------------------------------------------ */

function jav9RBookSvg(): string {
  const chapters = [
    { chip: 'ch.1', lessons: 4, title: 'the platform chapter — 4 lessons', w: 'the JVM contract · the file census' },
    { chip: 'ch.2', lessons: 6, title: 'the vocabulary chapter — 6 lessons', w: 'fees 10,400 · the mean 2,080' },
    { chip: 'ch.3', lessons: 4, title: 'the objects chapter — 4 lessons', w: 'the constructor census · five objects' },
    { chip: 'ch.4', lessons: 4, title: 'the type machinery — 4 lessons', w: 'the dispatch 1,920 · trips 6,000 / 7,000' },
    { chip: 'ch.5', lessons: 4, title: 'the robustness machinery — 4 lessons', w: 'refunds 500 / 250 · ratings 21' },
    { chip: 'ch.6', lessons: 4, title: 'the library spine — 4 lessons', w: 'the sorted walk · the guides 4,800' },
    { chip: 'ch.7', lessons: 5, title: 'the concurrency craft — 5 lessons', w: 'the honest 2,000 · the honest 43' },
    { chip: 'ch.8', lessons: 4, title: 'the effective craft — 4 lessons', w: 'itinerary 8,400 / 9,400 · the cache' },
    { chip: 'ch.9', lessons: 3, title: 'the synthesis — 3 lessons', w: 'the strip 52,400' },
  ]
  const poles = [
    { x: 36, name: 'Core Java 12e', role: 'the reference arc' },
    { x: 293, name: 'Thinking in Java 4e', role: 'the WHY pole' },
    { x: 550, name: 'Effective Java 3e', role: 'the idioms' },
    { x: 807, name: 'Java Concurrency in Practice', role: 'the craft' },
  ]
  let s = '<svg viewBox="0 0 1092 508" role="img" aria-label="The book map. Nine chapter bars whose lengths carry the lesson census: chapter 1 the platform chapter, 4 lessons, the JVM contract and the file census; chapter 2 the vocabulary chapter, 6 lessons, the fees 10,400 and the mean 2,080; chapter 3 the objects chapter, 4 lessons, the constructor census and five objects; chapter 4 the type machinery, 4 lessons, the dispatch 1,920 and the trips 6,000 and 7,000; chapter 5 the robustness machinery, 4 lessons, the refunds 500 and 250 and the ratings 21; chapter 6 the library spine, 4 lessons, the sorted walk and the guides 4,800; chapter 7 the concurrency craft, 5 lessons, the honest 2,000 and the honest 43; chapter 8 the effective craft, 4 lessons, the itinerary 8,400 and 9,400 and the cache; chapter 9 the synthesis, 3 lessons, the strip 52,400. Beneath, the four cornerstones: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft. The closing strip: the book closes at 9 of 9 with 38 lessons, the census 4 plus 6 plus 4 plus 4 plus 4 plus 4 plus 5 plus 4 plus 3, the four-pole home complete.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="546" y="26" font-size="13" fill="#64748b" text-anchor="middle">the book map — nine chapters, one closing census, the four poles as cornerstones</text>'
  chapters.forEach((c, i) => {
    const y = 48 + i * 36
    const barW = c.lessons * 95
    s += `<rect x="36" y="${y + 3}" width="46" height="22" rx="5" fill="${i === 8 ? '#059669' : '#2563eb'}"/>`
    s += `<text x="59" y="${y + 18}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${c.chip}</text>`
    s += `<rect x="90" y="${y}" width="${barW}" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`
    s += `<text x="100" y="${y + 18}" font-size="12" fill="#1e293b">${c.title}</text>`
    s += `<text x="${90 + barW + 12}" y="${y + 18}" font-size="12" fill="#64748b">${c.w}</text>`
  })
  s += '<text x="546" y="384" font-size="12" fill="#64748b" text-anchor="middle">the cornerstones — the book’s provenance, the four poles cashed</text>'
  poles.forEach(p => {
    s += `<rect x="${p.x}" y="392" width="249" height="62" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
    s += `<text x="${p.x + 124}" y="418" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="700">${p.name}</text>`
    s += `<text x="${p.x + 124}" y="440" font-size="12" fill="#7c3aed" text-anchor="middle">${p.role}</text>`
  })
  s += '<rect x="36" y="466" width="1020" height="28" rx="6" fill="#1e293b"/>'
  s += '<text x="546" y="485" font-size="13" fill="#ffffff" text-anchor="middle">the book closes at 9 of 9 — 38 lessons · 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 · the four-pole home complete</text>'
  s += '</g></svg>'
  return s
}

export const blocks9Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — and the Book Closes',
  },
  {
    kind: 'para',
    text: 'Unit 9 is the shortest unit in the book and the last: two content seats plus this completion review make three lessons — the unit census 2 + 1. Lesson 9.1 drew the whole platform on one page, and lesson 9.2 took the craft census at exam level; this review closes the unit, the chapter and the book itself. THE BOOK CLOSES HERE: nine of nine chapters delivered, thirty-eight lessons written, the four-pole home complete. The Sahyadri Trek Club of Pune — founded 2016, walking its club year 2026 — carried every one of those lessons: Asha, Bala, Chetan, Divya and Esha on the three trails Kalsubai, Harishchandragad and Rajgad. The completion review is the book’s own last ritual: recite the census, cash the provenance, walk the doorsteps, and close the covers honestly.',
  },
  {
    kind: 'para',
    text: 'The review runs in five moves, and the order is the pedagogy. First the census: the unit’s three lessons and the book’s nine chapters recited with every lesson counted, so that anything unfamiliar is flagged for one more pass. Second the provenance: the four poles cashed — what each ground book contributed to the shape of these chapters — and the synthesis strip priced, the whole book’s most-quoted witnesses summed on one bar. Third the unit review proper: 9.1’s platform recited, 9.2’s twenty-two-row craft census recited, and the exam craft drilled through one worked chain of each shape — a predict-the-output, a find-the-bug and a recognition. Fourth the doorsteps: the roads the book opens from its last page. Fifth the close: the shelf resumes, and the reader walks on. Take the five moves in order, and grade yourself honestly at every door.',
  },
  {
    kind: 'para',
    text: 'The book census first, counted chapter by chapter. The platform chapter owns 4 lessons; the vocabulary chapter 6; the objects chapter 4; the type machinery 4; the robustness machinery 4; the library spine 4; the concurrency craft 5; the effective craft 4; the synthesis 3. The census sums 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons, of which 35 shipped before this chapter’s three — the book closes at 9 of 9, and it closes complete. No chapter was left part-written and no lesson skipped: the arc that opened with the JVM contract ends with this review, and every rung between is standing.',
  },
  {
    kind: 'para',
    text: 'And the world census, because the book’s numbers were never decoration. Five members: Asha and Esha the guides at 2,400 rupees a year, Bala and Divya the trekkers at 1,800, Chetan the maintenance lead at 2,000 — the fees sum 10,400, the honest mean 2,080. Three trails: Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — the roster stands at 4,386 metres altogether. Every chapter priced its laws on this world, from the first fee ledger to the last itinerary, and the close will price the book’s last word on it too: the world that carried the book is the world the reader now owns.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite the book census chapter by chapter',
    steps: [
      'Take the census as the book’s final count, and recite it the way an exam room demands — chapter number, chapter name, lesson count, one standing witness — before checking any line against the map.',
      'So, the opening rungs: the platform chapter (ch.1, 4 lessons) — the JVM contract, the compiler writing bytecode and the virtual machine reading it, with the file census standing beside it; the vocabulary chapter (ch.2, 6 lessons) — the fundamental structures, with the fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 and the honest mean 2,080 pinned on the roster.',
      'Now, the object rungs: the objects chapter (ch.3, 4 lessons) — the constructor census stamping the five roster objects; the type machinery (ch.4, 4 lessons) — the dispatch verdict 1,920 and the abstract Trip census, DayTrip 500 × 12 = 6,000 and Expedition 450 × 10 + 2,500 = 7,000.',
      'Check the middle rungs: the robustness machinery (ch.5, 4 lessons) — the refunds 500 and 250 with the day-of-departure refusal, the ratings 21 with the mean 4.2; the library spine (ch.6, 4 lessons) — the sorted walk from Rajgad 1,318 through Harishchandragad 1,422 to Kalsubai 1,646, the guides filtered at 4,800.',
      'Now, the craft rungs: the concurrency craft (ch.7, 5 lessons) — the honest counter 2,000, the tiny walk from 41 landing 42 / 42 against the honest 43, the Futures merging 6,000 + 7,000 = 13,000; the effective craft (ch.8, 4 lessons) — the builder’s 8,400 itinerary with its 9,400 sibling, the Integer cache from −128 to 127.',
      'Hence the synthesis (ch.9, 3 lessons) — the platform on one page, the craft census of 22 rows, and this completion review — and the census closes: 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons, the book complete at 9 of 9.',
    ],
    answer: 'Nine chapters — 4, 6, 4, 4, 4, 4, 5, 4 and 3 lessons — total 38; every chapter carrying its standing witness, from the JVM contract of ch.1 to the synthesis strip of ch.9.',
  },
  {
    kind: 'figure',
    caption: 'The book map: the nine chapters as one closing map — each bar’s length carries its lesson census (4 / 6 / 4 / 4 / 4 / 4 / 5 / 4 / 3 = 38), and each bar names its standing witness, from the JVM contract to the synthesis strip; beneath, the four cornerstones — Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft; the closing strip prices the census: the book closes at 9 of 9 with 38 lessons, the four-pole home complete.',
    svg: jav9RBookSvg(),
  },
  {
    kind: 'table',
    caption: 'The book census at a glance — nine chapters, every lesson counted, every standing witness named.',
    head: ['Chapter', 'Lessons', 'The arc it owns', 'The standing witness'],
    rows: [
      ['ch.1 — the platform chapter', '4', 'the JVM contract, the tools, the first program', 'the file census — one public class per file'],
      ['ch.2 — the vocabulary chapter', '6', 'the types, the decisions, the loops, the arrays', 'the fees 10,400 · the mean 2,080'],
      ['ch.3 — the objects chapter', '4', 'classes, constructors, references, encapsulation', 'the constructor census · the five roster objects'],
      ['ch.4 — the type machinery', '4', 'inheritance, interfaces, generics, polymorphism', 'the dispatch 1,920 · the trips 6,000 / 7,000'],
      ['ch.5 — the robustness machinery', '4', 'exceptions, resources, the discipline of failure', 'the refunds 500 / 250 · the ratings 21 / 4.2'],
      ['ch.6 — the library spine', '4', 'the collections and the streams', 'the sorted walk Rajgad 1,318 to Kalsubai 1,646 · the guides 4,800'],
      ['ch.7 — the concurrency craft', '5', 'threads, the memory contract, the executors', 'the honest 2,000 · the honest 43 · the Futures 13,000'],
      ['ch.8 — the effective craft', '4', 'the creation doors, the immutability, the traps', 'the itinerary 8,400 / 9,400 · the cache −128 to 127'],
      ['ch.9 — the synthesis', '3', 'the platform on one page, the craft census, the review', 'the 22-row census · the strip 52,400'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Thirty-eight lessons, one arc',
    text: 'The book’s shape was not an accident of drafting; it was a census kept from the first chapter. The platform chapter opened at four lessons because the JVM contract, the tools and the first program needed exactly that much room; the vocabulary chapter grew to six because the fundamental structures — the book’s widest vocabulary — earned the widest chapter; the concurrency craft took five because the memory contract deserves its own weather. When a chapter closed, its count was banked; when this chapter opened, the ledger read 35 shipped and 3 to write. The completion review is the ledger’s last page: every count honoured, none rounded.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'unit census',
        def: 'The counted recital of a unit’s lessons — here 2 content seats (9.1 the platform on one page, 9.2 the craft census) plus this completion review, 2 + 1 = 3.',
      },
      {
        term: 'book census',
        def: 'The counted recital of the whole book: nine chapters owning 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons, of which 35 shipped before chapter 9’s three.',
      },
      {
        term: 'completion review',
        def: 'The review seat that closes a unit — here it closes the unit, the chapter and the book at once: the census recited, the poles cashed, the doorsteps walked, the close named.',
      },
      {
        term: 'provenance',
        def: 'The record of what a work stood on — for this book, the four ground poles recited at the close: Core Java 12e, Thinking in Java 4e, Effective Java 3e and Java Concurrency in Practice.',
      },
      {
        term: 'the four poles',
        def: 'The book’s four ground books, cashed as provenance: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft.',
      },
      {
        term: 'the synthesis strip',
        def: 'The whole book’s most-quoted witnesses priced on one bar — the roster, the fees, the discount, the trips, the refunds, the ratings, the counter, the itineraries — twelve counted witnesses summing to the synthesis number 52,400.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The Four Poles Cashed — the Book’s Provenance',
  },
  {
    kind: 'para',
    text: 'Every lesson in this book stood on four ground books, and the close is the place to say so plainly. Core Java 12e is the reference arc: the platform told with a reference’s patience — the chapters on the JVM contract, the fundamental structures and the library spine kept checking their claims against its pages. Thinking in Java 4e is the WHY pole: the reasons beneath the rules, the explanations that turn a syntax fact into a design instinct — the object chapters leaned on it hardest. Effective Java 3e is the idioms pole: the creation doors, the immutability playbook, the pitfalls census — chapter 8 is its cashing in full. Java Concurrency in Practice is the craft pole: the memory contract, the happens-before rules, the executor discipline — chapter 7 walked its ground throughout. Four poles, one home: the book’s provenance, recited.',
  },
  {
    kind: 'para',
    text: 'The provenance carries a law, and the law deserves its own sentence at the close: the study-never-reproduce discipline. The ground books were read, absorbed and verified — and never copied. Every roster, every program, every figure, every output in these thirty-eight lessons is the club’s own: the numbers are pinned, the walks are ours, the sentences are ours. The ground supplied the laws; the world supplied the numbers; the book supplied the join. That is why the synthesis strip can be summed at all — every witness on it was priced in our own walks first, then checked against the poles.',
  },
  {
    kind: 'para',
    text: 'Which brings the review to the synthesis number. The whole book’s most-quoted witnesses — the numbers the chapters reached for again and again — can be recited on one strip: 4,386 the roster; 10,400 and 2,080 the fees; 1,920 the discount; 6,000, 7,000 and 13,000 the trips; 500 and 250 the refunds; 21 and 4.2 the ratings; 2,000 and 43 the counter; 8,400 and 9,400 the itineraries. The next section prices that strip honestly: twelve counted witnesses, one closing bar, and the sum the pins close on — 52,400. The four poles taught the laws; the strip is what the laws earned on the world.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why provenance is a study skill, not a bibliography',
    text: 'Naming the poles is not decoration; it tells the reader where to go deeper on any rung of the ladder. When the platform chapters need a reference’s patience again, the reference arc is the shelf to reach for; when the WHY behind a rule itches, the WHY pole answers it; when the professional idioms matter at work, the idioms pole is the desk book; when the concurrency craft turns serious, the craft pole is the one to read slowly. The book closes by handing its reader four more doors — one per pole — and the doorsteps section at the end of this review opens them wider.',
  },
]
