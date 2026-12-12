import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 1 "The Database Idea"
 * (whole-chapter 6-of-6: CS RUN 43, 2026-12-09 — the OPENING chapter of
 * the CS shelf's book #10. The pins engine ALL GREEN 35/35 before any
 * prose: OUR OWN two-file roster (6 employees x 2 files = 12 rows, the 6
 * duplicated addresses, the 2-copy update anomaly, the d-census at d = 2
 * and d = 3), the schema-vs-instance contract on the 4-column instructor
 * relation (4 tuples at t1, 5 at t2, the schema held), the three-schema
 * ladder with its two independences (logical: conceptual->external;
 * physical: internal->conceptual), the 5-family enhanced census
 * (temporal, multimedia, deductive, mobile, spatial) with the
 * cross-references declared, and the engine census (3 components, the
 * 4/3/3 sub-censuses, the 3-architecture census). The first swarm's 18
 * part files were eaten by the sixth recycle — the bank survived
 * committed (929b72dd) and the swarm RELAUNCHED clean from the specs
 * after the library-wide palette migration (2284c81f), authoring the DLD
 * slate scheme from the start; three collision families repaired at the
 * WIP source per the RUN 37 precedent.)
 *
 * PROVENANCE: ground = cs-db-sks7e-ch1 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e ch.1 'Introduction', the banked extract)
 * + cs-db-gate-s9 (the GATE CSE Section 9 exam line). STUDY-NEVER-
 * REPRODUCE absolute: every roster, walk, table, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_db1.py and
 * closed per-lesson by the Z census (verify-cs-db-ch01.ts).
 */
// ---------------------------------------------------------------------------
// seat 11 part part-db11-a.ts
// ---------------------------------------------------------------------------

// part-db11-a.ts — seat 11, lesson 1.1 'Why Files Stop Being Enough', first third:
// the opening (the spreadsheet that grew), OUR OWN two-file roster priced, and the
// builder for the two-files figure (registry: db11TwoFilesSvg).

function db11TwoFilesSvg(): string {
  const people: [string, string, string, string][] = [
    ['Priya Nair', '14 Lake Road', '62,000', 'A'],
    ['Tomas Reyes', '82 Elm Street', '58,000', 'B'],
    ['Aisha Khan', '7 Birch Lane', '71,000', 'A'],
    ['Daniel Osei', '50 Hill Crest', '54,000', 'C'],
    ['Meera Shah', '23 Mill Path', '66,000', 'B'],
    ['Jonas Weber', '9 Harbour View', '49,000', 'A'],
  ]
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 720
  const top = 44
  const titleH = 30
  const headH = 24
  const rowH = 38
  const panelW = 292
  const nameW = 84
  const addrW = 132
  const leftX = 16
  const rightX = 412
  const panelH = titleH + headH + people.length * rowH + 8
  const bodyY = top + titleH + headH

  const panel = (x: number, title: string, office: string, thirdKind: 'salary' | 'plan'): string => {
    const addrX = x + nameW
    const thirdX = addrX + addrW
    const thirdCx = thirdX + (panelW - nameW - addrW) / 2
    const headY = top + titleH + 16
    const bar =
      `<path d="M ${x} ${top + titleH} L ${x} ${top + 8} Q ${x} ${top} ${x + 8} ${top} L ${x + panelW - 8} ${top} Q ${x + panelW} ${top} ${x + panelW} ${top + 8} L ${x + panelW} ${top + titleH} Z" fill="#2563eb"/>` +
      `<text x="${x + panelW / 2}" y="${top + 20}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>`
    const frame = `<rect x="${x}" y="${top}" width="${panelW}" height="${panelH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>`
    const officeTag = `<text x="${x + panelW / 2}" y="${top - 10}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${office}</text>`
    const heads =
      `<text x="${x + 10}" y="${headY}" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
      `<text x="${addrX + 8}" y="${headY}" font-family="${font}" font-size="12" fill="#64748b">address</text>` +
      (thirdKind === 'salary'
        ? `<text x="${x + panelW - 10}" y="${headY}" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">salary</text>`
        : `<text x="${thirdCx}" y="${headY}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">plan</text>`)
    const highlight =
      `<rect x="${addrX + 1}" y="${bodyY}" width="${addrW - 2}" height="${people.length * rowH + 2}" rx="3" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>`
    const rows = people
      .map((p, i) => {
        const y = bodyY + i * rowH
        const cy = y + rowH / 2 + 4
        const sep = i === 0 ? '' : `<line x1="${x + 8}" y1="${y}" x2="${x + panelW - 8}" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
        const name = `<text x="${x + 10}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${p[0]}</text>`
        const addr = `<text x="${addrX + 8}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${p[1]}</text>`
        const third =
          thirdKind === 'salary'
            ? `<text x="${x + panelW - 10}" y="${cy}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${p[2]}</text>`
            : `<text x="${thirdCx}" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${p[3]}</text>`
        return sep + name + addr + third
      })
      .join('')
    return officeTag + frame + bar + highlight + heads + rows
  }

  const connectors = people
    .map((_, i) => {
      const cy = bodyY + i * rowH + rowH / 2 + 4
      const x1 = leftX + nameW + addrW + 2
      const x2 = rightX + nameW - 2
      return (
        `<path d="M ${x1} ${cy} C ${x1 + 60} ${cy - 9}, ${x2 - 60} ${cy - 9}, ${x2} ${cy}" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>` +
        `<circle cx="${x1}" cy="${cy}" r="2.4" fill="#d97706"/>` +
        `<circle cx="${x2}" cy="${cy}" r="2.4" fill="#d97706"/>`
      )
    })
    .join('')

  const foot =
    `<text x="360" y="356" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">the dashed connectors pair one employee’s two stored addresses</text>` +
    `<text x="360" y="374" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">6 facts · 12 stored values · 6 duplicated — the redundancy priced</text>`

  return (
    `<svg viewBox="0 0 ${W} 384" role="img" aria-label="Two text files side by side: payroll.txt with columns name, address and salary for six employees, and benefits.txt with columns name, address and plan for the same six employees. The address column is highlighted in both files, and dashed connectors join each employee’s two stored addresses: six facts, twelve stored values, six duplicated.">` +
    panel(leftX, 'payroll.txt', 'the payroll office’s file', 'salary') +
    panel(rightX, 'benefits.txt', 'the benefits office’s file', 'plan') +
    connectors +
    foot +
    `</svg>`
  )
}

export const blocks11a: Block[] = [
  { kind: 'heading', text: 'Every Database Course Begins with a Failure' },
  { kind: 'para', text: 'Welcome to the Database Management Systems book — the tenth title on the computer-science shelf — and to its opening chapter, *The Database Idea*. This lesson is the chapter’s front door, and it opens the way every database course you will ever take opens: not with a triumph of engineering, but with a failure. Somebody kept records in ordinary files — a spreadsheet, a folder of text files, a cabinet of printouts — and the arrangement worked, quietly, for years. It worked until it grew. A second person needed the same facts, then a second office, then a second program, and the record-keeping that had run one desk perfectly began to duplicate, misplace and contradict the firm’s own truths. This lesson prices that breakage honestly, on a firm small enough to count — six employees, two files, twelve rows — and then states the promise the database makes that files cannot.' },
  { kind: 'para', text: 'Begin by clearing the usual suspect, because the file itself is not on trial. A file is a named sequence of bytes, and the operating system that manages it is genuinely good at its job: the Operating Systems book’s chapter 7 spent whole sections making files robust, fast and convenient — naming, allocation, indexing, recovery — and nothing here takes that work back. What the operating system does not know is what the bytes *mean*. It cannot see that payroll.txt and benefits.txt both carry Daniel Osei’s address; it cannot see that the two copies have fallen out of step; it will happily report both files as healthy while they contradict each other about where a person lives. The problem this lesson prices lives one level above the file — in the *arrangement* of facts across files — and that is precisely the level a database-management system takes over.' },
  { kind: 'para', text: 'You have met this failure before, whatever your background, because everyone has watched a spreadsheet grow. It begins as one person’s tracking sheet — clean, private, obviously sufficient. Then a colleague borrows a copy to work from, and edits the copy. Then a third copy is emailed to a field office, and nobody can say which copy is current. Within a year there are several files, each locally reasonable, none authoritative, and the question *which copy is the truth?* has no answer — only opinions. The two-file firm you are about to meet is this story with the names changed and the numbers kept small enough to audit completely. The smallness is the point: nothing in this lesson is hand-waved, because every claim gets counted on a roster you can hold in your head.' },
  { kind: 'para', text: 'Here is the running example, ours alone, and we keep it for the whole lesson. A small firm — six employees — runs its people-records out of two ordinary text files. The payroll office owns **payroll.txt**: one row per employee, three fields — name, address and salary. The benefits office, a few doors down the corridor, owns **benefits.txt**: again one row per employee, three fields — name, address and plan, the letter code of that employee’s benefits plan. Six rows in the first file and six in the second make twelve rows in total, exactly as the chapter’s census pinned them. Both files are flat: every row has the same shape, the fields sit in fixed positions, and nothing links one file to the other except the names and addresses themselves.' },
  { kind: 'table', caption: 'payroll.txt as it sits on the payroll office’s disk — six rows, one per employee. The salary is a plain number; the currency never matters to the argument.', head: ['name', 'address', 'salary'], rows: [
    ['Priya Nair', '14 Lake Road', '62,000'],
    ['Tomas Reyes', '82 Elm Street', '58,000'],
    ['Aisha Khan', '7 Birch Lane', '71,000'],
    ['Daniel Osei', '50 Hill Crest', '54,000'],
    ['Meera Shah', '23 Mill Path', '66,000'],
    ['Jonas Weber', '9 Harbour View', '49,000'],
  ] },
  { kind: 'table', caption: 'benefits.txt as it sits on the benefits office’s disk — the same six employees, the same six addresses, a different third column.', head: ['name', 'address', 'plan'], rows: [
    ['Priya Nair', '14 Lake Road', 'A'],
    ['Tomas Reyes', '82 Elm Street', 'B'],
    ['Aisha Khan', '7 Birch Lane', 'A'],
    ['Daniel Osei', '50 Hill Crest', 'C'],
    ['Meera Shah', '23 Mill Path', 'B'],
    ['Jonas Weber', '9 Harbour View', 'A'],
  ] },
  { kind: 'para', text: 'Read the two files slowly, because the whole lesson is already inside them. The names ride both files — Priya Nair has a row in payroll.txt *and* a row in benefits.txt, and so does everyone else. The salaries live only on the payroll side and the plan codes only on the benefits side, and that split is sensible: each office stored exactly what its own work needed, no more. But the address column rides both files. Payroll keeps an address because payslips must be mailed; benefits keeps an address because plan letters must be mailed. So Priya Nair’s one address is stored twice, once in each office’s file, and the same holds for all six employees: six facts about the world, stored as twelve values, with the second set of six duplicating the first. Nothing has gone wrong yet — and that is exactly what makes the arrangement dangerous.' },
  { kind: 'figure', caption: 'The firm’s two files side by side: payroll.txt (name, address, salary) and benefits.txt (name, address, plan), six rows each. The address column is highlighted in both panels, and the dashed connectors pair each employee’s two stored addresses — six facts, twelve stored values, six duplicated.', svg: db11TwoFilesSvg() },
  { kind: 'para', text: 'Now look again at what the figure’s dashed connectors represent: an act of interpretation that exists only in the reader’s head. No pointer in payroll.txt records that its address column has a twin in benefits.txt; no catalogue entry notes that the name Daniel Osei names the same man in both files; no service anywhere will draw those six lines for you. Fix three words of vocabulary now, because the rest of the chapter leans on them. A **fact** is a state of the world — where Daniel Osei lives. A **stored value** is a representation of that fact in some medium — the string sitting in a file’s address field. A **copy** is one more stored value for the same fact. The firm’s address arrangement has six facts, twelve stored values, and therefore six copies more than the truth requires — which names the first problem of the census.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — data redundancy', text: '**Data redundancy** is the same fact stored in more than one place. It is not a typo and not, in the ordinary sense, a mistake: payroll.txt has a genuine reason to hold an address, and so does benefits.txt. Each file is locally reasonable; the redundancy is a property of the *pair* — of the arrangement — and it is priced by the arrangement too: in storage, in update work, and in a failure mode no single file can have.' },
  { kind: 'para', text: 'How did the redundancy get here? Not by stupidity — by time, and by local reasonableness. The payroll office computerised first, when payslips had to go out, and it met its own need with its own file: entirely rational. Two years later the benefits office computerised, needed addresses for its plan letters, and typed them in again — also entirely rational, viewed from that desk on that day. Nobody did anything wrong locally; what never existed was the coordination that would have said *the address is already stored — share it*. Multiply the pattern by years and by offices — a parking file, a badging file, an emergency-contacts file, each with its own format and its own copy of the same names and addresses — and you have the ordinary grown-up state of records in any organization: many locally reasonable files, no global design.' },
  { kind: 'example', title: 'Illustration 1. Price the redundancy on the roster.', steps: [
    'Take the roster as pinned: 6 employees, with 6 rows in payroll.txt (name, address, salary) and 6 rows in benefits.txt (name, address, plan).',
    'So, the pair stores $6 + 6 = 12$ rows in total — the census of Section 1 counts every row on disk.',
    'Now, the address column rides both files: each of the 6 employees has one address, stored once per file, giving $6 \\times 2 = 12$ stored address values.',
    'Check against the real world: only 6 facts exist — one current address per employee — so the redundant copies number $12 - 6 = 6$: the six duplicated values of the pin.',
    'Hence the same six facts cost twelve stored values: storage runs at $2\\times$ the facts on this one column, a 100 per cent overhead — and no update has even been attempted yet.',
  ], answer: '12 rows, 12 stored address values, of which 6 are duplicates — the redundancy priced.' },
  { kind: 'para', text: 'The arrangement now has its proper name. A **file-processing system** is one in which each application — here, each office — keeps its own permanent files and its own programs to read and write them, with no shared store between applications. Honesty about its virtues is owed, because the arrangement is not foolish: it is simple, fast for a single known task, cheap to start, and wonderfully private — nobody needed a committee for the payroll office to begin payroll.txt. Every organization on earth begins this way, and the beginning works. The question this lesson answers is what the arrangement costs at six employees, two offices and one duplicated address column — and whether that cost shrinks or compounds as the firm grows. The census of Section 3 will show that it compounds: nothing in a file arrangement rewards growth with discipline.' },
  { kind: 'para', text: 'One more piece of vocabulary, because the lesson’s whole argument is a contrast. A **database-management system** — a *DBMS* — is software that keeps one shared, long-lived collection of data and gives many programs one disciplined way to reach it: to store, to query, to change, under rules the store itself enforces. The definition is deliberately thin for now, and the rest of the chapter thickens it. Lesson 1.2 gives the shared collection a shape — tables, in the relational model — and separates what changes in the data from what holds. Lesson 1.3 climbs the three-schema architecture that lets programs survive the store’s reorganisation. Lesson 1.5 maps the engine underneath it all. What the thin definition already commits us to is the word *shared*: the payroll office and the benefits office stop being two sovereign owners of two private files and become two readers of one common store. Whether that promise is worth making is exactly what the failure must decide.' },
  { kind: 'para', text: 'The route from here, so you can hold the map while walking it. Section 2 takes one ordinary event — an employee moves house — and walks it through both files, watching the arrangement break in a way no clerk’s care repairs. Section 3 generalises the breakage into arithmetic: the **duplication factor** d, one number that prices storage, update work and inconsistency risk together. Section 4 assembles the full file-problem census — three headline problems and a band of echoes named honestly. Section 5 states the contract the database offers in return, clause by clause, each clause answering a named problem. Along the way the lesson serves the examination lines this book carries: the file-versus-database question is the standing opener of GATE CSE’s Section 9 and appears in UGC NET’s Unit 4 in the same dress, and the exercise set rehearses exactly its favourite forms.' },
  { kind: 'callout', tone: 'historical', title: 'The failure is older than the fix', text: 'Database systems are not a young discipline’s answer to a new problem. The earliest ones arose in the 1960s, when commercial record-keeping first moved onto computers, and the great migration — organizations carrying their grown file-based applications across to database systems — was already under way through the 1960s and 1970s. The two-file firm you are watching fail is not a straw man invented for a textbook: it is the ordinary starting state the whole discipline was invented to clean up, and the census you will learn to recite is the one the field’s founders recited first.' },
  { kind: 'terms', items: [
    { term: 'file-processing system', def: 'an arrangement in which each application keeps its own permanent files and its own programs to read and write them, with no shared store between applications.' },
    { term: 'flat file', def: 'a file whose rows all carry the same fixed fields in fixed positions, with no structure linking it to any other file.' },
    { term: 'data redundancy', def: 'the same fact stored in more than one place; on our roster, the address column riding both files — 6 duplicated values.' },
    { term: 'database-management system (DBMS)', def: 'software that keeps one shared, long-lived collection of data and gives many programs one disciplined way to store, query and change it, under rules the store itself enforces.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Keep the counting habit', text: 'This chapter prices every claim on a roster small enough to count — six employees, two files, twelve rows, six duplicated addresses. The numbers are deliberately tiny; the discipline is that every argument here scales by substitution. Swap the roster’s 6 for any headcount you like and every count in the census multiplies with it, while the *structure* of the failure does not change at all. When a later lesson makes a claim, your reflex should be to ask first: what does this price on the roster?' },
  { kind: 'para', text: 'What Illustration 1 priced is the dormant half of the bill: storage, paid every month whether or not anything ever changes. The active half — update work, and a failure mode no file-system service can detect — is withdrawn the first time the world moves. And the world moves constantly: people change addresses, salaries rise, plans switch at enrolment, and the files must follow, and every following is a program, a clerk, a chance to be wrong. Fix one last count in mind before the move arrives: twelve rows, six duplicated addresses, one firm. The next section changes exactly one fact and watches two files at once — which is already one too many for an arrangement with no link between them.' },
]

// ---------------------------------------------------------------------------
// seat 11 part part-db11-b.ts
// ---------------------------------------------------------------------------

// part-db11-b.ts — seat 11, lesson 1.1 'Why Files Stop Being Enough', middle third:
// the update anomaly walked (one move, two copies, one missed — the disagreement),
// and the duplication census opened (registry: db11AnomalySvg).

function db11AnomalySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const card = (x: number, y: number, fileTitle: string, addr: string, badge: string, badgeFill: string, stroke: string): string =>
    `<rect x="${x}" y="${y}" width="252" height="58" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="${stroke}" stroke-width="1.4"/>` +
    `<text x="${x + 14}" y="${y + 20}" font-family="${font}" font-size="12" fill="#64748b">${fileTitle}</text>` +
    `<text x="${x + 14}" y="${y + 44}" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${addr}</text>` +
    `<rect x="${x + 178}" y="${y + 14}" width="60" height="20" rx="10" fill="${badgeFill}"/>` +
    `<text x="${x + 208}" y="${y + 28}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">${badge}</text>`

  const before =
    `<text x="350" y="52" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">before the move — both files agree on one fact</text>` +
    card(48, 64, 'payroll.txt · Daniel Osei', '50 Hill Crest', 'copy 1', '#2563eb', '#94a3b8') +
    card(400, 64, 'benefits.txt · Daniel Osei', '50 Hill Crest', 'copy 2', '#2563eb', '#94a3b8') +
    `<line x1="300" y1="93" x2="400" y2="93" stroke="#059669" stroke-width="1.6"/>` +
    `<text x="350" y="85" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">agree</text>` +
    `<path d="M 342 99 l 5 5 l 9 -9" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round"/>`

  const move =
    `<line x1="350" y1="128" x2="350" y2="162" stroke="#7c3aed" stroke-width="1.7"/>` +
    `<path d="M 350 174 L 344 162 L 356 162 Z" fill="#7c3aed"/>` +
    `<text x="366" y="142" font-family="${font}" font-size="12.5" fill="#1e293b">the move — one real change</text>` +
    `<text x="366" y="158" font-family="${font}" font-size="12.5" fill="#64748b">50 Hill Crest → 12 Willow Court</text>`

  const after =
    `<text x="350" y="198" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">after — payroll updated, benefits missed</text>` +
    card(48, 210, 'payroll.txt · Daniel Osei', '12 Willow Court', 'edited', '#d97706', '#d97706') +
    card(400, 210, 'benefits.txt · Daniel Osei', '50 Hill Crest', 'missed', '#dc2626', '#dc2626') +
    `<line x1="300" y1="239" x2="400" y2="239" stroke="#dc2626" stroke-width="1.6"/>` +
    `<text x="350" y="231" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">disagree</text>` +
    `<path d="M 344 246 l 12 12 M 356 246 l -12 12" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>`

  const witness =
    `<rect x="120" y="284" width="9" height="9" rx="2" fill="#059669"/>` +
    `<text x="138" y="293" font-family="${font}" font-size="12" fill="#334155">the payslip, printed from the fresh copy, arrives at 12 Willow Court</text>` +
    `<rect x="120" y="302" width="9" height="9" rx="2" fill="#dc2626"/>` +
    `<text x="138" y="311" font-family="${font}" font-size="12" fill="#334155">the plan letter, printed from the stale copy, is returned by the post</text>` +
    `<text x="350" y="334" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">no file-system service notices — the OS sees bytes, not facts</text>`

  return (
    `<svg viewBox="0 0 700 348" role="img" aria-label="The update anomaly walked. Before the move, payroll.txt and benefits.txt both store 50 Hill Crest for Daniel Osei and agree. One real change — the move to 12 Willow Court — must land in two copies: payroll.txt is edited, benefits.txt is missed, and the two files now disagree.">` +
    before +
    move +
    after +
    witness +
    `</svg>`
  )
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'One Move, Two Copies: the Update Anomaly' },
  { kind: 'para', text: 'Nothing in the two-file arrangement has failed yet. The redundancy is priced but dormant — twelve stored values sitting quietly for six facts, costing a little storage and nothing else. What wakes it is the most ordinary event in any office’s year: an employee moves house. Daniel Osei has lived at 50 Hill Crest since he joined the firm; this month he moves to 12 Willow Court. In the real world this is one change — one fact, one form, one phone call to the office. In the stored world of the firm it is two changes, because the arrangement stores Daniel’s address twice, once per file. The real world counts one; the files count two. That mismatch — one real change priced as several stored changes — is the **update anomaly**, and it is the engine of everything that follows.' },
  { kind: 'para', text: 'Walk the change as the offices actually would. The payroll clerk hears the news first — the removal van was visible from the window — opens payroll.txt, finds the row whose name is Daniel Osei, and rewrites the address field from 50 Hill Crest to 12 Willow Court: copy 1 edited. For the firm to stay truthful, the same news must now travel down the corridor, and the benefits office must open benefits.txt, find the same-named row, and rewrite its address field too: copy 2. Notice what the arrangement quietly assumed at every step: that the news travels, that someone opens the second file, that someone edits the second copy. No pointer, trigger or memo *in the system* enforces any of it. The two edits are two independent acts, coordinated by hope.' },
  { kind: 'algorithm', title: 'The two-file address update, as the arrangement actually runs it.', lines: [
    { code: 'procedure address_update(E, A_new):', note: 'one real-world change enters: employee E now lives at A_new' },
    { code: '  r1 := find_row(payroll.txt, name = E)', note: 'the fact has two homes, so one change has two places to land' },
    { code: '  r2 := find_row(benefits.txt, name = E)', note: 'nothing in either file points at the other — the link lives only in office habit' },
    { code: '  rewrite(r1, address := A_new)   // copy 1', note: 'the payroll clerk does this reliably; it is visible work with a deadline attached' },
    { code: '  rewrite(r2, address := A_new)   // copy 2', note: 'done only if the news arrives and someone acts — the whole safety margin is a memory' },
    { code: '  return done                      // no comparison, no check', note: 'reported done even when copy 2 was never touched: no step can see the other file' },
  ], note: 'Every line is a separate act against a separate file, and the OS beneath it all sees bytes, not facts. The procedure is correct only under an assumption the arrangement cannot enforce — that every home of the fact is found and edited, every time, forever. Replace the two homes with one shared home and the assumption disappears along with the anomaly.' },
  { kind: 'para', text: 'Now the miss — and it deserves a slow walk, because the failure is silent. The benefits office never hears. The memo sits in an inbox; the clerk who would have known is on leave; the removal van was not visible from that window. benefits.txt still says 50 Hill Crest. Nothing crashes, no error is raised, no log records a problem: both files remain perfectly valid flat files, each internally well-formed, and the operating system reports both as healthy. The failure is not *in* either file — it is *between* them. Run the firm’s business against the pair and the disagreement surfaces within weeks: the payslip, printed from payroll.txt, arrives at 12 Willow Court; the plan letter, printed from benefits.txt, is mailed to 50 Hill Crest and returned by the postal service. Ask the two files where Daniel Osei lives and they return two different answers — **data inconsistency**, the state of copies that no longer agree.' },
  { kind: 'figure', caption: 'The anomaly walked, top to bottom. Before the move, both files store 50 Hill Crest and agree — two copies, one fact. One real change must land in two homes: payroll.txt is edited to 12 Willow Court, benefits.txt is missed, and the pair now returns two different answers to one question — while no file-system service notices anything at all.', svg: db11AnomalySvg() },
  { kind: 'terms', items: [
    { term: 'update anomaly', def: 'a change to one real-world fact that must be written in several stored places for the records to stay consistent — one real change, d stored edits.' },
    { term: 'data inconsistency', def: 'the state in which copies of the same fact no longer agree; on the walked roster, payroll.txt saying 12 Willow Court while benefits.txt still says 50 Hill Crest.' },
  ] },
  { kind: 'para', text: 'The returned envelope deserves a second look, because readers consistently misprice it. The damage is not the postage. The damage is that the firm’s records have silently stopped being an authority: any answer the firm now gives about Daniel’s address depends on which file was asked, and the firm cannot tell which answer is current without going *outside* its own records — telephoning Daniel, in effect, to find out what its files should already say. An inconsistency, once born, never heals itself. No mechanism in the arrangement compares the two files, so the disagreement persists until a human audits both, line against line, and nobody is scheduled to. Copies do not reconcile; only people do, and only when someone notices.' },
  { kind: 'example', title: 'Illustration 2. Walk the anomaly to its end.', steps: [
    'Take the roster in its post-move state: payroll.txt says Daniel Osei lives at 12 Willow Court; benefits.txt still says 50 Hill Crest.',
    'So, the two files now return different answers to one question — where does Daniel Osei live? — which is the definition of inconsistency between copies.',
    'Now, trace the business cost: the plan letter, printed from the stale copy, is mailed to 50 Hill Crest and returns weeks later, while the payslip, printed from the fresh copy, arrives on time — the firm’s two offices have told two different stories about one employee.',
    'Check what the files themselves report: nothing. Both are syntactically perfect flat files, and no file-system service compares them, because the operating system sees bytes, not facts.',
    'Hence the failure is structural, not clerical: one real change was stored twice and edited once, and the arrangement had no mechanism — only a hope — connecting the two edits.',
  ], answer: 'One fact, two homes, one edit — the copies disagree, and nothing in the system can notice.' },
  { kind: 'para', text: 'Say the standard reply out loud, because every reader is thinking it: *tell the clerks to be more careful.* It is the wrong fix, and understanding why is this lesson’s first piece of engineering discipline. Carefulness is a behavioural property — it must be re-purchased on every update, by every clerk, forever, across every file the firm will ever add. The anomaly is a structural property — it follows from storing the fact twice, and it will collect its bill on any busy week, at any headcount, however earnest the staff. A structural property cannot be paid off with a behavioural promise. Only a structural change retires it: store the shared fact once, so that one real change is one stored change, and there is no second copy to forget. That is the database answer — one fact stored once — and Section 5 signs it into a contract.' },
  { kind: 'callout', tone: 'warn', title: 'The tempting wrong fixes', text: 'Three wrong fixes to be able to name on sight. *Be more careful* fails because it is behavioural: discipline must be re-purchased on every single update, forever, and the anomaly collects exactly when attention runs out. *Add a memo procedure* fails because procedures decay precisely when staff turnover is highest — and the anomaly is likeliest in exactly those weeks. *Copy payroll.txt over benefits.txt nightly* is the most seductive and the worst: the synchronisation copy is itself a d-home update in disguise, it carries the salary column into the benefits office (a security leak this lesson names honestly in Section 4), and it silently overwrites any legitimate plan edits made in the meantime.' },

  { kind: 'heading', text: 'The Duplication Census: Pricing the d' },
  { kind: 'para', text: 'The walked anomaly is one employee, one move, one missed copy — an anecdote. The census turns the anecdote into arithmetic, and it needs only one number. Let **d** — the *duplication factor* — be the number of separate places in which the same fact is stored. The firm’s address fact has $d = 2$: payroll.txt and benefits.txt, one home each. Nothing in the argument depended on the number two. Had the firm also kept parking.txt, with rows name, address and bay, the same address fact would ride $d = 3$ files; the badging file of Section 1’s closing paragraphs would push it further still. Every cost this lesson has met so far is a simple function of d, and the function is worth writing down and keeping.' },
  { kind: 'para', text: 'Price the three costs on d, holding the roster’s six employees fixed. *Storage:* the address fact occupies $6 \\times d$ stored values — twelve values at $d = 2$, eighteen at $d = 3$ — always against the same six facts. *Redundancy:* the redundant copies number $6d - 6$ — six at $d = 2$, twelve at $d = 3$ — because each added home duplicates the entire fact set once more. *Update work:* a complete, correct update of the fact touches exactly $d$ stored values — two edits at $d = 2$, three at $d = 3$ — because one real change must land in every home. And the failure mode falls out of the same number: any edit count below $d$ — a single missed copy is enough — leaves at least one home stale, which is precisely the inconsistency Section 2 walked. One number prices storage, work and risk together.' },
  { kind: 'derivation', title: 'The d-census, priced on the roster.', statement: 'For the firm’s address fact at duplication factor d, price storage, update work and the inconsistency risk — the census pinned for $d = 2$ and $d = 3$.', steps: [
    { label: 'Count the facts', formula: '6', explanation: 'six employees, one current address each — the real world contributes exactly six facts, no matter what storage decides.' },
    { label: 'Count the homes', formula: 'd', explanation: 'the duplication factor: how many separate files carry the address column. Our firm has two; the census walks two and three.' },
    { label: 'Price storage', formula: '\\text{stored values} = 6d', explanation: 'each of the six facts is written once per home: twelve stored values at $d = 2$, eighteen at $d = 3$.' },
    { label: 'Price redundancy', formula: '\\text{redundant copies} = 6d - 6 = 6(d-1)', explanation: 'only six of the stored values carry information; the rest are duplicates — six redundant at $d = 2$, twelve at $d = 3$.' },
    { label: 'Price an update', formula: '\\text{edits per complete change} = d', explanation: 'one real change must land in every home: two edits at $d = 2$, three at $d = 3$. Any edit count below d — one miss is enough — is the walked anomaly.' },
  ], result: 'At duplication factor $d$, the firm stores $6d$ values for 6 facts, performs $d$ edits per real change, and any single missed edit turns redundancy into inconsistency — storage, work and risk priced on one number.' },
  { kind: 'formula', name: 'The duplication census (edits per complete change)', latex: '\\text{copies touched by one complete update} = d', note: 'One real-world change must land in every home of the fact: 2 copies at $d = 2$ and 3 at $d = 3$, exactly as pinned. Any edit count below $d$ leaves the homes disagreeing — the inconsistency witness of Section 2.' },
  { kind: 'para', text: 'Read the census as a design law rather than a complaint. Redundancy is not an accident that happens to data; it is a decision — each added home is a decision someone made, usually one file at a time, usually for locally good reasons — and every home multiplies storage, multiplies the edits a real change requires, and opens one more place to be wrong. The trade is not automatically bad, and honesty requires saying so: later lessons meet redundancy that is *deliberate* — copies kept for speed, or for survival when hardware fails — but under the engine’s management, where every copy is tracked, updated and reconciled by the system rather than by memo. The disease this lesson prices is not duplication itself; it is unmanaged duplication — homes nobody owns and edits nobody counts.' },
  { kind: 'para', text: 'The census also explains why the failure felt sudden in Section 2. At $d = 1$ — a fact with a single home — there is no second copy to disagree with, and inconsistency *between copies* is structurally impossible, whatever the clerk does. The moment $d$ reaches 2, the arrangement acquires a state no single file can occupy: the pair can agree or disagree, and every update becomes a vote the homes must cast together, with no teller counting. The anomaly, in other words, is not a property of any file; it is a property of the *set* of files. That is the first appearance of a theme the whole book keeps returning to: the interesting questions in data management are questions about arrangements — sets of stored values and the rules that bind them — not questions about any single value.' },
  { kind: 'para', text: 'Finally, read the census back over our own firm, because a number kept abstract is a number half-learned. At the firm’s $d = 2$: twelve stored address values for six facts; six redundant copies; two edits owed on every move; and exactly two ways to miss, of which any one — a memo unread, a clerk on leave — leaves the homes disagreeing. Section 3’s remaining pages make the same reading concrete at $d = 3$, and the exercise set asks you to reproduce the whole ledger yourself. Then the audit widens: the duplication family is the arrangement’s deepest disease, but not its only one, and Section 4 names the rest.' },
]

// ---------------------------------------------------------------------------
// seat 11 part part-db11-c.ts
// ---------------------------------------------------------------------------

// part-db11-c.ts — seat 11, lesson 1.1 'Why Files Stop Being Enough', last third:
// the d = 3 walk and the census’s honest reach, the file-problem census, the
// contract the database offers, the quiz (key V-DB11) and the exercises.
// Registry: db11DCensusSvg; plus the census-map, contract and single-table
// solution figures.

function db11DCensusSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 700
  const cols = [
    { d: 1, x: 20, sub: 'one home', status: 'nothing to disagree with', statusFill: '#059669' },
    { d: 2, x: 245, sub: 'two homes', status: 'one miss = the disagreement', statusFill: '#dc2626' },
    { d: 3, x: 470, sub: 'three homes', status: 'one miss = the disagreement', statusFill: '#dc2626' },
  ]
  const cx = (x: number) => x + 105

  const column = (c: { d: number; x: number; sub: string; status: string; statusFill: string }): string => {
    const c0 = cx(c.x)
    const copies: string[] = []
    for (let k = 0; k < c.d; k++) {
      const cellW = 58
      const total = c.d * cellW + (c.d - 1) * 10
      const sx = c0 - total / 2 + k * 68
      const missed = c.d >= 2 && k === c.d - 1
      copies.push(
        `<rect x="${sx}" y="118" width="58" height="26" rx="5" fill="#e2e8f0" stroke="${missed ? '#dc2626' : '#2563eb'}" stroke-width="1.2"${missed ? ' stroke-dasharray="3 2"' : ''}/>` +
        `<text x="${sx + 29}" y="135" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">copy ${k + 1}</text>` +
        (missed ? `<path d="M ${sx + 8} 123 L ${sx + 50} 139" stroke="#dc2626" stroke-width="1.5"/>` : '') +
        `<line x1="${c0}" y1="90" x2="${sx + 29}" y2="117" stroke="#94a3b8" stroke-width="1.1"/>`
      )
    }
    const badge = c.d === 2
      ? `<rect x="${c0 - 35}" y="10" width="70" height="18" rx="9" fill="#2563eb"/>` +
        `<text x="${c0}" y="23" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">our firm</text>`
      : ''
    return (
      badge +
      `<text x="${c0}" y="42" text-anchor="middle" font-family="${font}" font-size="14" font-weight="600" fill="#1e293b">d = ${c.d}</text>` +
      `<text x="${c0}" y="58" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${c.sub}</text>` +
      `<rect x="${c0 - 72}" y="64" width="144" height="28" rx="6" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed" stroke-width="1.2"/>` +
      `<text x="${c0}" y="82" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">one shared fact</text>` +
      copies.join('') +
      `<text x="${c0}" y="172" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">edits per change: ${c.d}</text>` +
      `<text x="${c0}" y="190" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">6 facts → ${6 * c.d} stored values</text>` +
      `<text x="${c0}" y="208" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">redundant copies: ${6 * c.d - 6}</text>` +
      `<text x="${c0}" y="230" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="${c.statusFill}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.status}</text>`
    )
  }

  const foot =
    `<text x="350" y="262" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">one number prices storage, update work and the risk of disagreement</text>` +
    `<text x="350" y="280" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">pinned census: d = 2 → every update touches 2 copies · d = 3 → 3</text>`

  return (
    `<svg viewBox="0 0 ${W} 296" role="img" aria-label="The duplication census panel: one shared fact stored in d homes. At d equals 1, one copy, one edit per change, six facts stored as six values, nothing can disagree. At d equals 2, two copies, two edits per change, twelve stored values of which six redundant, and one missed copy leaves the homes disagreeing — our firm. At d equals 3, three copies, three edits, eighteen stored values, twelve redundant, one missed copy still leaves the homes disagreeing.">` +
    cols.map(column).join('') +
    foot +
    `</svg>`
  )
}

function db11ProblemCensusSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const node = (x: number, y: number, w: number, title: string, line1: string, line2: string, color: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="76" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="${color}">${title}</text>` +
    `<text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${line1}</text>` +
    `<text x="${x + w / 2}" y="${y + 60}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${line2}</text>`

  const arrows =
    `<line x1="350" y1="152" x2="350" y2="112" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 350 106 L 345 114 L 355 114 Z" fill="#d97706"/>` +
    `<line x1="272" y1="186" x2="236" y2="180" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 230 180 L 238 176 L 238 184 Z" fill="#d97706"/>` +
    `<line x1="428" y1="186" x2="464" y2="180" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 470 180 L 462 176 L 462 184 Z" fill="#d97706"/>` +
    `<line x1="350" y1="220" x2="350" y2="286" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 350 292 L 345 284 L 355 284 Z" fill="#d97706"/>`

  return (
    `<svg viewBox="0 0 700 368" role="img" aria-label="The file-problem census map: the two-file roster at the centre with six employees, two files and twelve rows; isolation above, redundancy to the left, inconsistency to the right; beneath, the honest echo band naming atomicity, integrity, security and concurrent access.">` +
    node(246, 28, 208, 'isolation', 'separate files, separate formats', 'witness: questions become projects', '#059669') +
    node(18, 140, 212, 'redundancy', 'one fact, more than one home', 'witness: 6 duplicated addresses', '#2563eb') +
    node(470, 140, 212, 'inconsistency', 'copies that no longer agree', 'witness: two files, two addresses', '#dc2626') +
    `<rect x="272" y="152" width="156" height="68" rx="10" fill="#e2e8f0" fill-opacity="0.7" stroke="#334155" stroke-width="1.4"/>` +
    `<text x="350" y="176" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">the two-file roster</text>` +
    `<text x="350" y="194" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">6 employees · 2 files</text>` +
    `<text x="350" y="210" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">12 rows on disk</text>` +
    arrows +
    `<rect x="60" y="292" width="580" height="54" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="5 4"/>` +
    `<text x="350" y="312" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">the echoes, named honestly</text>` +
    `<text x="350" y="330" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">atomicity · integrity · security · concurrent access</text>` +
    `</svg>`
  )
}

function db11ContractSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const program = (x: number, label: string): string =>
    `<rect x="${x}" y="62" width="132" height="40" rx="6" fill="#e2e8f0" fill-opacity="0.6" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${x + 66}" y="86" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">${label}</text>`
  const fileBox = (x: number, label: string): string =>
    `<rect x="${x}" y="160" width="132" height="44" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${x + 66}" y="180" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${label}</text>` +
    `<text x="${x + 66}" y="196" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">address stored here</text>`
  const vArrow = (x: number, y1: number, y2: number, color: string): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${color}" stroke-width="1.3"/>` +
    `<path d="M ${x} ${y2 + 7} L ${x - 5} ${y2 - 1} L ${x + 5} ${y2 - 1} Z" fill="${color}"/>`

  return (
    `<svg viewBox="0 0 720 324" role="img" aria-label="The contract drawn. Left, the file arrangement: the payroll program owns payroll.txt and the benefits program owns benefits.txt, the address is stored in both files, and the two copies — 12 Willow Court and 50 Hill Crest — disagree. Right, the database: both programs read one shared store in which each fact is stored once; Daniel’s address has a single copy.">` +
    `<line x1="360" y1="16" x2="360" y2="308" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="5 5"/>` +
    `<text x="190" y="30" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">the file arrangement</text>` +
    `<text x="190" y="48" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">duplication factor d = 2</text>` +
    `<text x="550" y="30" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">the database</text>` +
    `<text x="550" y="48" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">each shared fact stored once — d = 1</text>` +
    program(44, 'payroll program') +
    program(192, 'benefits program') +
    vArrow(110, 102, 153, '#2563eb') +
    vArrow(258, 102, 153, '#2563eb') +
    fileBox(44, 'payroll.txt') +
    fileBox(192, 'benefits.txt') +
    `<line x1="110" y1="204" x2="110" y2="224" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<line x1="258" y1="204" x2="258" y2="224" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<rect x="44" y="226" width="132" height="28" rx="5" fill="#d97706" fill-opacity="0.14" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="110" y="244" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">12 Willow Court</text>` +
    `<rect x="192" y="226" width="132" height="28" rx="5" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="1.4"/>` +
    `<text x="258" y="244" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">50 Hill Crest</text>` +
    `<path d="M 179 236 l 10 10 M 189 236 l -10 10" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>` +
    `<text x="184" y="288" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one fact, two homes — the copies disagree</text>` +
    program(396, 'payroll program') +
    program(552, 'benefits program') +
    vArrow(462, 102, 149, '#2563eb') +
    vArrow(618, 102, 149, '#2563eb') +
    `<rect x="456" y="156" width="168" height="64" rx="10" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-width="1.6"/>` +
    `<text x="540" y="182" text-anchor="middle" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the shared store</text>` +
    `<text x="540" y="202" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">each fact stored once</text>` +
    `<line x1="540" y1="220" x2="540" y2="242" stroke="#059669" stroke-width="1.2"/>` +
    `<rect x="436" y="244" width="208" height="28" rx="5" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-width="1.2"/>` +
    `<path d="M 452 258 l 5 5 l 9 -9" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round"/>` +
    `<text x="476" y="262" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">one copy: 12 Willow Court</text>` +
    `<text x="540" y="288" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#059669">one fact, one home — nothing left to disagree</text>` +
    `</svg>`
  )
}

function db11SingleTableSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const people: [string, string, string, string][] = [
    ['Priya Nair', '14 Lake Road', '62,000', 'A'],
    ['Tomas Reyes', '82 Elm Street', '58,000', 'B'],
    ['Aisha Khan', '7 Birch Lane', '71,000', 'A'],
    ['Daniel Osei', '12 Willow Court', '54,000', 'C'],
    ['Meera Shah', '23 Mill Path', '66,000', 'B'],
    ['Jonas Weber', '9 Harbour View', '49,000', 'A'],
  ]
  const top = 40
  const titleH = 30
  const headH = 24
  const rowH = 34
  const panelX = 60
  const panelW = 460
  const bodyY = top + titleH + headH

  const rows = people
    .map((p, i) => {
      const y = bodyY + i * rowH
      const cy = y + rowH / 2 + 4
      const sep = i === 0 ? '' : `<line x1="68" y1="${y}" x2="512" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      const isDaniel = p[0] === 'Daniel Osei'
      const tint = isDaniel ? `<rect x="62" y="${y + 1}" width="456" height="32" rx="4" fill="#059669" fill-opacity="0.08"/>` : ''
      const dot = isDaniel ? `<circle cx="66" cy="${cy - 4}" r="3" fill="#059669"/>` : ''
      const name = `<text x="${isDaniel ? 74 : 70}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b"${isDaniel ? ' font-weight="600"' : ''}>${p[0]}</text>`
      const addr = `<text x="188" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${p[1]}</text>`
      const salary = `<text x="445" y="${cy}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${p[2]}</text>`
      const plan = `<text x="487" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${p[3]}</text>`
      return sep + tint + dot + name + addr + salary + plan
    })
    .join('')

  return (
    `<svg viewBox="0 0 560 384" role="img" aria-label="The redesign: one shared table named employee with columns name, address, salary and plan, six rows, one per employee. The address column is highlighted and stores each address exactly once — Daniel Osei’s row is emphasised with his new address 12 Willow Court, the single cell a move now edits.">` +
    `<text x="290" y="28" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">one table · read by both offices</text>` +
    `<rect x="${panelX}" y="${top}" width="${panelW}" height="${titleH + headH + people.length * rowH + 8}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${panelX} ${top + titleH} L ${panelX} ${top + 8} Q ${panelX} ${top} ${panelX + 8} ${top} L ${panelX + panelW - 8} ${top} Q ${panelX + panelW} ${top} ${panelX + panelW} ${top + 8} L ${panelX + panelW} ${top + titleH} Z" fill="#2563eb"/>` +
    `<text x="${panelX + panelW / 2}" y="${top + 20}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">employee — one shared table</text>` +
    `<rect x="181" y="${bodyY}" width="158" height="${people.length * rowH + 2}" rx="3" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="70" y="${bodyY - 8}" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="190" y="${bodyY - 8}" font-family="${font}" font-size="12" fill="#64748b">address</text>` +
    `<text x="445" y="${bodyY - 8}" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">salary</text>` +
    `<text x="487" y="${bodyY - 8}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">plan</text>` +
    rows +
    `<text x="290" y="330" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">6 rows — one per employee; no second copy of any fact</text>` +
    `<text x="290" y="350" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">address stored 6 times, not 12 — d = 1</text>` +
    `<text x="290" y="370" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">a move edits exactly 1 cell — nothing left to disagree</text>` +
    `</svg>`
  )
}

export const blocks11c: Block[] = [
  { kind: 'para', text: 'Make the census concrete once more with the third file the firm never wrote — but easily could have. Suppose the partners add **parking.txt**: one row per employee, three fields — name, address, bay — because the car park needs to mail permits. The address fact now rides three files, $d = 3$, and the census predicts the whole ledger before the file exists: eighteen rows across the three files; eighteen stored address values for the same six facts; twelve redundant copies — twice the two-file redundancy; three edits owed on every complete change of address; and three ways to miss, of which any single one is enough to leave the homes disagreeing. A new clerk, a busy Friday, a memo lost between three offices instead of two: the disagreement now arrives by more doors. The census’s point is not that $d = 3$ is unusual — it is that every added home is bought on the same terms, and the terms compound.' },
  { kind: 'para', text: 'Honesty about the census’s reach, before the full audit runs. The duplication factor prices one family of failure — the family with redundancy at its root: storage, update work, and the inconsistency any missed edit leaves behind. It does not price everything that is wrong with the arrangement. A crash between the two edits of a $d = 2$ update is a miss by another name, and the census covers it; but the deeper all-or-nothing problem — updates that must span several facts and several files at once — is not a duplication problem at all. Nor are the rules a plan code must obey, or the question of who may read the salary column, or two offices editing at the same moment. The census is one instrument, not the whole audit; the next section runs the full one.' },

  { kind: 'heading', text: 'The File-Problem Census' },
  { kind: 'para', text: 'Walk any grown file-processing arrangement — ours, or a university’s, or a bank’s — and the same short list of problems recurs; reciting that list has been the database course’s opening move for two generations. Three are headline problems, and our two-file firm has already witnessed each. **Redundancy**, priced in Section 1 and written into the roster as six duplicated addresses. **Inconsistency**, witnessed in Section 2 as the disagreeing files. And **isolation** — the problem the roster has been quietly staging all along, which now gets its full definition.' },
  { kind: 'para', text: '**Isolation** is data scattered in separate files, in separate formats, owned by separate offices, so that shared programmatic access is hard. The payroll office has its programs; the benefits office has different ones, written against a different file shape; and when the partners ask a question no office anticipated — *which employees are on Plan C?* — the honest answer is that no program exists to ask it. The clerk’s choices are the classic two, and both are bad: commission a fresh program against two private formats and wait, or export both files and stitch the answer together by hand. The knowledge is in the firm; it is the access that fails. Note how the roster staged this from the start: the two files already differ in their third columns — salary against plan — so every cross-office question is a small integration project before it is anything else.' },
  { kind: 'para', text: 'Beyond the headline three, the census names the echoes honestly, because a database book that blamed files for everything would be lying by omission. **Atomicity** is the property that an update happens entirely or not at all: the annual enrolment run rewrites plan codes in benefits.txt and premium deductions in payroll.txt, and a crash between the two writes leaves half a change — the same disagreement as Section 2, born of a power cut rather than a missed memo, and the file arrangement offers no all-or-nothing machinery to prevent it. **Integrity** is the demand that data satisfy rules: a plan code must be one of the firm’s three plans, and a salary must never be negative; in the file arrangement each rule lives only in the discipline of whoever types, and nothing at the store rejects a fourth plan code or a mistyped salary. **Security** is the question of who may read or change which facts: the benefits clerk has no business reading salaries, but the only gate the arrangement offers is which office happens to hold which file — a weak gate the moment files are copied around for convenience, as Section 2’s seductive nightly-copy fix showed. And **concurrent access**: two offices editing at the same moment can overwrite one another’s work, a coordination problem the Operating Systems book knows well from its chapters 4 and 5, where processes, synchronization and deadlocks were priced — and one that returns in this book as the transaction manager’s ground.' },
  { kind: 'para', text: 'Set the census in one table and read it as an audit of the arrangement, not of the staff. Every row names a property of the design — something the design permits or fails to enforce — and every row carries the roster’s own witness. This is the table to reproduce cold: the exercise set asks for it in pieces, and the examination lines live all over it.' },
  { kind: 'table', caption: 'The file-problem census on the two-file roster: three headline problems, each with its own witness, plus the echoes named honestly.', head: ['problem', 'what it is', 'the roster’s witness'], rows: [
    ['redundancy', 'the same fact stored in more than one place', '6 duplicated addresses riding payroll.txt and benefits.txt'],
    ['inconsistency', 'copies of one fact that no longer agree', 'payroll says 12 Willow Court · benefits says 50 Hill Crest'],
    ['isolation', 'data scattered across files and formats, so shared access is hard', 'the Plan C question has no program — only a fresh project'],
    ['atomicity (echo)', 'an update that must happen entirely or not at all', 'a crash between the enrolment writes leaves half a change'],
    ['integrity (echo)', 'rules the data must obey, enforced at the store', 'nothing rejects a fourth plan code in benefits.txt'],
    ['security (echo)', 'who may read or change which facts', 'no gate stops the salary column travelling with copies'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: the classic Section 9 opener', text: 'The file-versus-database question is the standing opener of GATE CSE’s Section 9, and UGC NET’s Unit 4 asks it in the same dress. The examiner’s favourite forms: *which of these is an advantage of a DBMS over a file system*; *a fact stored in d places must be updated in d places — name the anomaly*; and scenario-matching items exactly like our exercise set. This book’s exam ledger names the chapter’s services — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — and every one of them is downstream of this table: each problem named here is retired by a named chapter of the book. Learn the census with its witnesses, and you can answer every form the question takes.' },
  { kind: 'terms', items: [
    { term: 'data isolation', def: 'the state of data scattered across separate files in separate formats, so that shared programmatic access — asking a new question of the data — requires a fresh project rather than a query.' },
    { term: 'atomicity', def: 'the property that an update happens entirely or not at all; a crash mid-update must not leave half a change behind.' },
    { term: 'integrity constraint', def: 'a rule the stored data must obey — a plan code from the firm’s three plans, a salary never negative — enforced where the data lives.' },
    { term: 'security policy', def: 'the rules saying who may read or change which facts; in a database, enforced by the store rather than by which office holds which file.' },
  ] },

  { kind: 'heading', text: 'The Contract the Database Offers' },
  { kind: 'para', text: 'Now the turn. The lesson began with a failure, and it ends with a contract — the promise a database-management system makes that the file arrangement cannot, clause by clause against the census. *To redundancy and inconsistency:* a shared fact is stored once, in one shared place, so there is no second copy to maintain and no second copy to disagree — the anomaly of Section 2 becomes structurally impossible rather than behaviourally avoided. *To isolation:* one store and one disciplined access language, so a question is a query, not a project — the offices ask the data, rather than commissioning programs against private formats. *To atomicity:* an update runs all-or-nothing, so no crash can leave half a change behind. *To integrity:* the rules live with the data, and the store itself rejects a fourth plan code or a mistyped salary. *To security:* access is a policy the store enforces — the benefits office’s view may simply omit the salary column. *To concurrent access:* coordinated sharing, so two offices working at the same moment cannot overwrite one another’s work.' },
  { kind: 'figure', caption: 'The contract drawn. Left: the file arrangement — two programs owning two private files, the address stored twice, the two copies disagreeing after one missed edit. Right: the database — both programs reading one shared store in which each fact is stored once; Daniel’s address has a single copy, so one move is one edit.', svg: db11ContractSvg() },
  { kind: 'para', text: 'Notice what the contract does *not* promise, because overselling it is the mark of a poor course. It does not promise free perfection. Each clause is machinery, and machinery has a price: the engine that enforces atomicity, integrity, security and coordination is a real software system with real components, and lesson 1.5 maps them — the storage manager, the query processor, the transaction manager. Nor does the contract promise that all redundancy vanishes: careful design still matters, and a badly arranged shared store can even reintroduce duplication — the discipline that prevents that is normalization, a later chapter of this book and a name on the exam ledger. What the contract does promise is narrower and stronger: the failure you watched in Section 2 stops being a live risk and becomes structurally impossible. One fact, one home, one edit.' },
  { kind: 'para', text: 'That is the whole database idea in one sentence — store each shared fact once, and put the enforcement of that fact’s rules where the fact lives — and it is the hinge of this opening chapter. The chapter’s remaining lessons are the contract’s small print. Lesson 1.2 asks what the shared store is shaped like — tables and their kin, the data-model families — and what stays fixed while the values change: the schema-versus-instance contract. Lesson 1.3 climbs the three-schema architecture and its two data independences, the reason programs survive the store’s reorganisation. Lesson 1.4 censuses the model families beyond the relational spine, with the scale-out arcs owned by Distributed Systems and Big Data Engineering. Lesson 1.5 maps the engine itself — the three managers that make the clauses enforceable. And the query language the contract is served by rests on the relational algebra, whose theory lives on the Mathematics shelf — cross-referenced throughout this book, never duplicated.' },
  { kind: 'para', text: 'Between here and there, keep the census in your pocket. When a system’s records misbehave, the diagnostic questions this lesson taught are the right first questions: which facts have how many homes — price the $d$? which homes can disagree, and which single edit was missed — the anomaly? which questions need a project rather than a query — isolation? and which all-or-nothing updates, which rules, which access boundaries have no enforcer — the echoes? Six employees, two files, twelve rows: the whole failure was countable, which is why it was fixable, and everything in the next five lessons is the cure, named after the problem it retires.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Our firm keeps payroll.txt with six rows (name, address, salary) and benefits.txt with six rows (name, address, plan) for its six employees. Across the two files, how many rows are stored in total, and how many duplicated address values does the address column carry?', options: [
      'Six rows, and no duplicated values — each address lives once.',
      'Twelve rows, and six duplicated values — each address lives twice.',
      'Twelve rows, and twelve duplicated values — every stored value is a duplicate.',
      'Six rows, and six duplicated values — the second file duplicates within itself.',
      'Eighteen rows, and six duplicated values — a third file already exists.',
    ], answer: 1, explain: 'The census is pinned: 6 employees, 6 rows in payroll.txt and 6 in benefits.txt, so $6 + 6 = 12$ rows in total. Each employee has one address, and the address column rides both files, so $6 \\times 2 = 12$ values are stored for 6 facts — the 6 in the second file duplicate the 6 in the first. Option 0 forgets the second file, in rows and in duplication alike. Option 3 keeps the per-file row count but never adds the second file’s rows. Option 2 double-counts: only the second set of 6 duplicates the first, giving 6 duplicated values, not 12. Option 4 reaches for the $d = 3$ extension of Section 3, which is a thought experiment, not the roster on disk.' },
    { q: 'An employee moves house. In the two-file arrangement, how many stored edits keep the files in agreement, and why exactly that many?', options: [
      'One edit — an address is a single fact, so a single edit always suffices.',
      'Six edits — every employee’s row must be rewritten on any move.',
      'Two edits — the address rides both files, so one real change must land in two homes.',
      'Twelve edits — every row of both files must be rewritten.',
      'Zero edits — the files keep each other current automatically.',
    ], answer: 2, explain: 'The duplication factor is $d = 2$: payroll.txt and benefits.txt each store the employee’s address, so a complete, correct update touches exactly 2 copies — the census rule pinned for $d = 2$. Option 0 counts real-world changes (one) instead of stored homes (two) — precisely the mismatch that creates the update anomaly. Option 1 rewrites rows for employees who never moved; the census prices one employee’s fact, not the whole roster. Option 3 escalates to every row of both files when only the mover’s two rows carry the fact. Option 4 names a service no file arrangement provides — nothing links the two files, which is exactly why the Section 2 miss went undetected.' },
    { q: 'Suppose the same address fact rode three files — payroll.txt, benefits.txt and parking.txt. What is the d-census verdict at $d = 3$?', options: [
      'A complete update touches 3 copies, and one missed copy is repaired by the other two.',
      'A complete update touches 2 copies, because the census counts only files that change.',
      'A complete update touches 3 copies, and a miss cannot occur at three homes.',
      'A complete update touches 3 copies, and any single missed copy leaves the homes disagreeing.',
      'A complete update touches 6 copies, because each employee owns six rows.',
    ], answer: 3, explain: 'The census rule is one edit per home: at $d = 3$ a complete update touches exactly 3 copies, and any edit count below 3 — a single miss is enough — leaves at least one home stale, which is the inconsistency Section 2 walked. Option 0 invents a repair mechanism: nothing in the arrangement reconciles homes, and copies never heal one another. Option 1 counts homes wrongly — all three files carry the fact, so all three must change. Option 2 declares a miss impossible, but the arrangement’s entire safety margin is office habit, and habit fails at any $d$. Option 4 confuses copies of one fact (3) with the roster’s rows (6 employees) — the census prices one employee’s fact, not the firm’s headcount.' },
    { q: 'Which of the following is one of the three headline file-processing problems of this lesson’s census?', options: [
      'Redundancy.',
      'The three-schema ladder.',
      'Physical data independence.',
      'Buffer management.',
      'The query optimizer.',
    ], answer: 0, explain: 'The census names three headline problems — redundancy, inconsistency and isolation — and redundancy is the first, priced on the roster as 6 duplicated addresses. Option 1 and option 2 belong to lesson 1.3’s three-schema architecture: they are properties of the database’s solution, not failures of files. Option 3, buffer management, is part of the storage manager’s ground in lesson 1.5 — engine machinery, not a file-processing problem. Option 4, the query optimizer, is part of the query processor, again machinery of the cure. All four distractors are real terms from this book, which is exactly why examiners love them: the skill is knowing the census apart from its neighbourhood.' },
    { q: 'In the walked anomaly, the two files ended up disagreeing about where Daniel Osei lives. What was the root cause?', options: [
      'The salary column had been typed with an error.',
      'The plan codes were not in alphabetical order.',
      'Text files are physically unable to store addresses.',
      'The payroll program sorted its rows incorrectly between reads.',
      'One real-world fact was stored in two places, and only one of the two copies was edited.',
    ], answer: 4, explain: 'The anomaly is structural: Daniel’s address — one fact — had two homes, payroll.txt and benefits.txt. The payroll home was edited to 12 Willow Court, the benefits home was missed, and the copies no longer agree; store the fact once and the failure cannot occur. Option 0 points at the salary column, which plays no part — the disagreement was between two address values. Option 1 confuses ordering with agreement; sort order is irrelevant to whether copies match. Option 2 is false and was explicitly discounted in Section 1: flat text files store addresses perfectly well, and the failure lives between the files, not inside either. Option 3 invents a sorting bug — both files were syntactically intact, which is exactly why nothing alerted anyone.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Count the roster. Across payroll.txt and benefits.txt, how many rows are stored in total, how many times is an employee’s address stored, and how many of those stored values are redundant copies?', solution: [
        'Take the pinned roster: 6 employees, with 6 rows in payroll.txt (name, address, salary) and 6 rows in benefits.txt (name, address, plan).',
        'So, the total row count is $6 + 6 = 12$ rows — the on-disk census of Section 1.',
        'Now, the address column rides both files, so each of the 6 addresses is stored once per file: $6 \\times 2 = 12$ stored address values.',
        'Check against the real world: only 6 facts exist — one current address per employee — so the redundant copies number $12 - 6 = 6$, the six duplicated values of the pin.',
        'Hence the same six facts cost twelve stored values: storage runs at twice the facts, the redundancy priced before a single update has been attempted.',
      ], answer: '12 rows, 12 stored address values, of which 6 are redundant copies.' },
      { q: 'Daniel Osei moves from 50 Hill Crest to 12 Willow Court. In the two-file arrangement, how many stored edits keep the files in agreement, and what exactly is witnessed if one edit is missed? Name the two census terms the miss connects.', solution: [
        'Take the duplication factor for the address fact: $d = 2$, because the address rides payroll.txt and benefits.txt.',
        'So, a complete and correct update must land in every home — exactly 2 stored edits, one in each file.',
        'Now, suppose the benefits edit is missed: payroll.txt reads 12 Willow Court while benefits.txt still reads 50 Hill Crest.',
        'Check the state: the two files return different answers to one question — where does Daniel Osei live? — which is data inconsistency, the disagreement witness of Section 2.',
        'Hence the single miss converts redundancy (6 duplicated addresses, priced in Section 1) into inconsistency through the update anomaly — one real change, $d$ stored edits, any miss a disagreement.',
      ], answer: 'Two edits keep agreement; one miss leaves the copies disagreeing — redundancy become inconsistency, through the update anomaly.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Extend the census. Suppose the firm adds a third file, parking.txt, with rows name, address, bay — so the address fact now rides $d = 3$ files. Count the rows, the stored address values, the redundant copies, and the edits per complete move; then state what any single missed edit produces.', solution: [
        'Take the census at $d = 3$: three files of 6 rows each, so the roster on disk grows to $3 \\times 6 = 18$ rows.',
        'So, stored address values: each of the 6 addresses lives once per file — $6 \\times 3 = 18$ stored values for the same 6 facts.',
        'Now, redundant copies: $18 - 6 = 12$ — a full dozen duplicated values, twice the two-file firm’s six.',
        'Check the update price: a complete move touches exactly 3 copies, one per home — the census rule pinned at $d = 3$.',
        'Hence any single missed edit — any count below 3 — leaves at least one home stale and the files disagreeing: storage, update work and inconsistency all priced on the same $d$, exactly as the panel shows.',
      ], answer: '18 rows, 18 stored address values, 12 redundant copies, 3 edits per move; one miss leaves the homes disagreeing.', figures: [
        { caption: 'The d-census panel: one shared fact with $d$ homes. At $d = 1$ there is nothing to disagree with; at $d = 2$ (our firm) and $d = 3$, every change touches $d$ copies and any single missed home leaves the files disagreeing.', svg: db11DCensusSvg() },
      ] },
      { q: 'Match each situation to its file-processing problem, and say which three form the lesson’s headline census. (a) The two files carry different addresses for the same employee. (b) The address column rides both files. (c) The question — which employees are on Plan C? — has no program, because the data sit in separate files in separate formats. (d) The enrolment run rewrites benefits.txt, then payroll.txt, and crashes between the two writes.', solution: [
        'Take (a): copies of one fact that no longer agree — that is inconsistency, witnessed in Section 2 as 12 Willow Court against 50 Hill Crest.',
        'So, (b): the same fact stored in more than one place — that is redundancy, priced in Section 1 as the 6 duplicated addresses.',
        'Now, (c): data scattered across files and formats, so shared programmatic access is hard — that is isolation; the Plan C answer needs a fresh program, a small integration project.',
        'Take (d) as the honest echo: an update that must happen entirely or not at all — that is atomicity, the all-or-nothing property the file arrangement does not provide; the crash leaves half a change, the same disagreement born of a failure rather than a miss.',
        'Check the census: the three headline problems are redundancy, inconsistency and isolation — (b), (a) and (c); (d) heads the echo band, named honestly with integrity, security and concurrent access.',
        'Hence the map: three headline failures around one roster, plus the echoes beneath — the full audit of Section 4.',
      ], answer: '(a) inconsistency; (b) redundancy; (c) isolation — these three are the headline census; (d) atomicity, an echo.', figures: [
        { caption: 'The file-problem census map: the two-file roster at the centre; redundancy, inconsistency and isolation around it; the echo band — atomicity, integrity, security, concurrent access — named honestly beneath.', svg: db11ProblemCensusSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Redesign the store. Propose a single shared table, employee(name, address, salary, plan), holding one row per employee. Count the stored address values and the edits per move; then state which census problems the redesign removes, and which it does not by itself solve.', solution: [
        'Take the redesign: one table, 6 rows — one per employee — with the four columns name, address, salary, plan.',
        'So, each address is stored exactly once: 6 stored values for 6 facts, and the duplication factor falls from $d = 2$ to $d = 1$.',
        'Now, price the move: Daniel’s change of address edits exactly 1 cell, and with no second home there is no second copy to forget — the walked anomaly becomes structurally impossible.',
        'Check the census: redundancy and the inconsistency it breeds are removed for the shared fact, and isolation eases — one store, one format, so the Plan C question becomes a query rather than a project.',
        'Hence what remains, honestly: the redesign alone does not enforce atomicity for changes that span several facts, does not police who may read the salary column, and does not coordinate two offices editing at once — those need the engine’s managers, which is exactly the contract of Section 5.',
      ], answer: '6 stored address values, 1 edit per move; redundancy and the walked inconsistency go — atomicity, security and concurrency need more than the redesign.', figures: [
        { caption: 'The redesign: one shared table, employee(name, address, salary, plan), with 6 rows. The address column is stored once per employee — a move edits exactly one cell.', svg: db11SingleTableSvg() },
      ] },
      { q: 'The exam line reads: in a file-processing system, a fact stored in d places must be edited in d places; a database stores the shared fact once. Price both designs for the firm’s address fact at $d = 2$ — stored values, edits per move, failure mode — and then state, one clause each, what the contract of Section 5 offers for redundancy, inconsistency, isolation, atomicity, integrity and security.', solution: [
        'Take the file design at $d = 2$: 12 stored address values for 6 facts, 2 edits per move, and the failure mode is any edit count below 2 — one miss leaves the homes disagreeing, silently.',
        'So, the database design stores the shared fact once: 6 stored values for 6 facts, 1 edit per move, and no second home exists to disagree — the failure mode is retired, not merely avoided.',
        'Now, the contract clause by clause: to redundancy — a shared fact is stored once; to inconsistency — one copy cannot quarrel with itself.',
        'Check the access clauses: to isolation — one store, one disciplined access language, so questions are queries, not projects; to atomicity — updates run all-or-nothing, so no crash leaves half a change.',
        'Now the last two: to integrity — the rules live with the data, and the store itself rejects a fourth plan code; to security — access is a policy enforced at the store, so the benefits office’s view can omit the salary column.',
        'Hence the exam answer in one line: files price every real change at $d$ stored edits and every miss as silent disagreement; the database prices it at one edit and spends the difference on enforcement.',
      ], answer: 'Files at $d = 2$: 12 values, 2 edits, silent disagreement on any miss. Database: 6 values, 1 edit, no second home — plus the six contract clauses.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// seat 12 part part-db12-a.ts
// ---------------------------------------------------------------------------

/* part-db12-a.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'
   (DBMS book #10, opening chapter 'The Database Idea'). First third: the
   type-vs-value contract, then our own instructor relation — one schema,
   two moments. Builder db12SchemaInstanceSvg is defined here and is reused
   by the part-c exercise solutions once the orchestrator concatenates the
   three parts into the lesson. */

export function db12SchemaInstanceSvg(): string {
  const t1Rows = [
    '2201 · R. Rao · Physics · 58,000',
    '2202 · M. Iyer · Comp. Sci. · 71,000',
    '2203 · S. Nair · History · 64,000',
    '2204 · K. Bose · Comp. Sci. · 88,000',
  ]
  const t2Rows = [...t1Rows, '2205 · T. Menon · Music · 67,500']
  const cellW = 175
  const cols = ['ID', 'name', 'dept_name', 'salary']
  const headerCells = cols
    .map(
      c =>
        `<text x="${c === 'ID' ? 120 : c === 'name' ? 292 : c === 'dept_name' ? 467 : 642}" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c}</text>`
    )
    .join('')
  const headerDivs = [1, 2, 3]
    .map(
      i =>
        `<line x1="${30 + i * cellW}" y1="32" x2="${30 + i * cellW}" y2="74" stroke="#94a3b8" stroke-width="1"/>`
    )
    .join('')
  const rowBand = (x: number, y: number, label: string, hot: boolean): string => {
    const fill = hot ? 'fill="#7c3aed" fill-opacity="0.14"' : 'fill="#e2e8f0"'
    const edge = hot
      ? 'stroke="#7c3aed" stroke-width="1.5"'
      : 'stroke="#94a3b8" stroke-width="1"'
    const ink = hot ? '#7c3aed' : '#334155'
    return (
      `<rect x="${x}" y="${y}" width="310" height="26" ${fill} ${edge}/>` +
      `<text x="${x + 12}" y="${y + 17}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${ink}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${label}</text>`
    )
  }
  const left = t1Rows.map((r, i) => rowBand(30, 116 + i * 32, r, false)).join('')
  const right = t2Rows.map((r, i) => rowBand(420, 116 + i * 32, r, i === 4)).join('')
  return (
    `<svg viewBox="0 0 760 336" role="img" aria-label="One schema, two instances: the instructor schema with the four columns ID, name, dept_name and salary is declared once and holds, while the instance grows from 4 tuples at time t1 to 5 tuples at time t2, the fifth tuple being the one new hire">` +
    `<text x="30" y="20" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the schema — the type: instructor(ID, name, dept_name, salary) — 4 columns, declared once</text>` +
    `<rect x="30" y="30" width="700" height="46" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    headerDivs +
    headerCells +
    `<text x="30" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">instance at time t₁ — 4 tuples</text>` +
    left +
    `<text x="420" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">instance at time t₂ — 5 tuples</text>` +
    right +
    `<text x="718" y="261" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">the new hire</text>` +
    `<line x1="348" y1="177" x2="408" y2="177" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12si-arr)"/>` +
    `<text x="378" y="163" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">one hire</text>` +
    `<text x="30" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the schema held — 4 columns, the same names, at both moments</text>` +
    `<text x="30" y="318" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the instance changed — 4 tuples at t₁, 5 tuples at t₂</text>` +
    `<defs><marker id="db12si-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks12a: Block[] = [
  {
    kind: 'heading',
    text: 'The Type and the Moment: Schema versus Instance',
  },
  {
    kind: 'para',
    text: 'Lesson 1.1 priced the file problem honestly, on our own two-file payroll: a firm of six employees, a payroll.txt holding six rows of name, address and salary, a benefits.txt holding six rows of name, address and plan — twelve rows in all — and an address column that rode both files, so that one house move meant two copies to update, and one missed copy meant two files in flat disagreement. The database answer was a single sentence: store one fact once. But that answer quietly assumes something we never examined. Before a database can store a fact, somebody must first say what kind of fact it is — which slots the fact has, what the slots are called, what may legally sit inside them, and how the slots of one fact relate to the slots of another. This lesson is about that shape question: the form of the stored facts, and how radically it differs from the facts themselves.',
  },
  {
    kind: 'para',
    text: 'Two words carry the whole distinction, and they will carry the rest of the book. The **schema** is the design of the database — the names and types of the things stored, the shape every stored fact must fit. The **instance** is the content at one particular moment — the actual values sitting in those slots right now. The contract, stated once and for all: the schema is the type; the instance is the values at a moment. A database, properly read, is never just a pile of rows. It is a declared shape plus whatever set of rows currently fits that shape — the frame, and tonight’s picture inside it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — schema and instance: the type-vs-value contract',
    text: 'The **database schema** is the overall design of the database: what is stored — the names and types of the data items, and the rules they must obey. The **database instance** is the collection of values actually stored at a particular moment. Schema = the type; instance = the values at a moment. Databases change over time as information is inserted, updated and deleted; each moment of content is one instance. The schema, by contrast, is declared once and changed only rarely and deliberately.',
  },
  {
    kind: 'para',
    text: 'The contract has an exact cousin in programming, and making the cousin explicit is worth the detour, because the database field inherited the idea from typed languages. Declaring a record type — four fields, each with a name and a type, written once at design time — is writing a small schema. Running the program and looking at the variables, each holding a particular value at that instant, is looking at an instance: the values at a point in time. The declaration and the value live at different levels of the world. Nobody confuses a variable’s declaration with its current value, and nobody recompiles a program because a variable’s value changed. The entire trick of this lesson is to carry that same immunity over to databases — to stop confusing the frame with the picture currently inside it.',
  },
  {
    kind: 'para',
    text: 'Seen through this contract, the file world of lesson 1.1 now has a diagnosis. payroll.txt did have a schema — three columns: name, address, salary — but the schema was implicit and homeless. It lived nowhere in particular: it was re-invented inside every program that parsed the rows, and the file itself could not enforce it. Add a column, reorder the fields, and every program still holding the old picture of the shape reads the file as garbage — silently, because no authority exists to say the picture is wrong. The instance was all the file world had. A database reverses the priority: the schema becomes a first-class, declared object. The system stores it, checks every write against it, and refuses a value that does not fit the frame — and that refusal, far from being bureaucracy, is precisely the mechanism by which one-fact-stored-once survives contact with Tuesday.',
  },
  {
    kind: 'para',
    text: 'The two sides of the contract also run on two different clocks, and noticing this settles a surprising amount. The instance runs on the write clock: every insertion, every update, every deletion produces a new instance, and a busy database produces one with every committed write. The schema runs on the design clock: it is drafted, argued over, declared once, and then touched only when the enterprise itself changes shape — a new attribute, a new rule — which is why the schema of a long-lived database can be years older than every value it holds. So when someone reports that a database changed, the first honest question is: on which clock? Almost always the answer is the write clock, and the frame never moved at all.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The schema is a promise about every future instance',
    text: 'Hold the distinction this way and it stops being two definitions and becomes one idea. The schema is a promise the database makes about everything it will ever hold: every future instance must fit the declared frame. An instance is one moment of that promise kept — the values at an instant, frozen and read. The promise changes only by a deliberate design decision; the moments change with every insert, update and deletion. When later chapters judge a design good or bad — the normalization theory of a later chapter — it is the promise being judged, never a single snapshot.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two classic confusions',
    text: 'First: ‘the database changed, so the schema changed.’ No. A new row, a deleted row, or a rewritten value changes the instance only; the schema moves when the design moves — a column added, a type changed, a rule declared. Second: ‘the instance is the database.’ The database is the schema plus whichever instance it currently holds; the frame is the durable thing, the picture is tonight’s. The examination phrasing of the trap, which recurs across GATE CSE Section 9 papers: ‘Which of the following changes when a new row is inserted?’ — the instance, and only the instance.',
  },
  {
    kind: 'heading',
    text: 'Our Own Instructor Relation: One Schema, Two Moments',
  },
  {
    kind: 'para',
    text: 'The rest of the lesson runs on one working example, and it is ours — a small university’s faculty database. That database holds many relations; we need exactly one for now. Call it instructor, and give it four attributes: ID, name, dept_name and salary. A **relation** is the relational family’s word for a table — the family census arrives two sections from now, but the word is needed immediately, because every row of instructor is one stored fact about one instructor. The ID attribute carries the instructor’s identifier, name the instructor’s name, dept_name the department the instructor belongs to, and salary the annual salary. Four attributes, each with a fixed name and a fixed position in the list — and that list is the type.',
  },
  {
    kind: 'equation',
    latex: '\\text{instructor}(\\text{ID},\\ \\text{name},\\ \\text{dept\\_name},\\ \\text{salary})',
    note: 'The instructor relation schema: the relation’s name followed by its attribute list. The list is the type — every legal tuple is 4 values in exactly this order. The count of attributes is called the degree (some books say arity) of the relation: instructor has degree 4.',
  },
  {
    kind: 'para',
    text: 'Now the values. Pick a moment — call it $t_1$, Monday morning — and read the relation. The instance of instructor at $t_1$ holds four tuples (a **tuple** is one row: one stored fact, one value per attribute, in the schema’s order). The cast is ours: four instructors, two of them in the same department, all four salaries our own working numbers. Nothing about the cast matters to the theory — which is exactly the point. Whatever four instructors you install in the frame, the frame itself is untouched.',
  },
  {
    kind: 'table',
    caption: 'The instance of instructor at time $t_1$ — 4 tuples, each a 4-tuple of values matching the schema’s 4 attributes.',
    head: ['ID', 'name', 'dept_name', 'salary'],
    rows: [
      ['2201', 'R. Rao', 'Physics', '58,000'],
      ['2202', 'M. Iyer', 'Comp. Sci.', '71,000'],
      ['2203', 'S. Nair', 'History', '64,000'],
      ['2204', 'K. Bose', 'Comp. Sci.', '88,000'],
    ],
  },
  {
    kind: 'para',
    text: 'Time passes. On Thursday the university hires a new instructor, T. Menon of the Music department — and here is the whole lesson inside one event. At a later moment $t_2$, the instance of instructor holds five tuples: the four from Monday, still in their slots, plus a fifth — the new hire — carrying an ID that appears nowhere in the $t_1$ instance. The instance changed: it now holds five facts, not four. The schema did not change: instructor still has exactly four attributes, still named ID, name, dept_name and salary, still in the same order. Nobody re-declared anything; nobody took a design decision; the frame simply held while the picture inside it grew by one row.',
  },
  {
    kind: 'figure',
    caption: 'One schema, two moments: the instructor schema — the 4-column frame ID, name, dept_name, salary — declared once and held (blue band), while the instance grows from 4 tuples at $t_1$ to 5 at $t_2$. The violet row is the one new hire; nothing about the frame changed between the two moments.',
    svg: db12SchemaInstanceSvg(),
  },
  {
    kind: 'para',
    text: 'It pays to sort database events into two kinds, because the two kinds have entirely different weights. An **instance event** touches only the values: an insertion (the Thursday hire — a fifth tuple appears), a deletion (an instructor retires — a tuple leaves), an update (an instructor’s salary value is rewritten — same tuple, new value in one slot). Instance events happen every day, many times a day, and none of them ever requires touching the design. A **schema event** touches the frame itself: add an email attribute to instructor, rename dept_name, declare a new rule — now a design decision has been taken, programs that depended on the old frame may feel it, and the change is rare and deliberate. The hire was an instance event. The frame held.',
  },
  {
    kind: 'para',
    text: 'Read the figure once more with the promise in mind. At $t_1$ the promise — four attributes, these names, this order — was kept by four tuples; at $t_2$ the same promise is kept by five. Nothing about the promise grew: any number of tuples can fit the frame, each one a 4-tuple in the declared order, so the set of legal instances was never small to begin with. And nothing about Thursday’s content was written into the design: the design does not know T. Menon, does not know Music, does not even know there are five rows today. The instance is a property of the moment. The schema is a property of the designer’s decision — and it will still be standing the day every value in the table has been replaced.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the schema against the instance.',
    steps: [
      'Take the schema as written: instructor(ID, name, dept_name, salary) — a relation name and a list of 4 attributes, each with a fixed name and position.',
      'So, the schema fixes the shape of every legal row: any stored fact about one instructor is a 4-tuple — an ID value, a name value, a dept_name value, a salary value, in that order — and the schema says nothing whatsoever about how many such rows exist.',
      'Now, read the two instances: at $t_1$ the relation holds 4 tuples; at $t_2$ it holds 5, and the tuple with ID 2205 appears at $t_2$ and nowhere at $t_1$.',
      'Check what changed and what held: the tuple count moved $4 \\rightarrow 5$ — an instance fact — while the attribute list is still 4 names in the same order at both moments — the schema held.',
      'Hence the reading rule: a question about how many values or which values right now is an instance question; a question about what shape every value must fit is a schema question. Only the second survived $t_1 \\rightarrow t_2$ unchanged.',
    ],
    answer: 'Counts of stored tuples are instance facts; the attribute list and its order are schema facts — the frame held while the picture grew.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'database schema',
        def: 'The design of the database — the names and types of what is stored, and the rules it obeys. The type side of the contract: declared once, changed rarely and deliberately.',
      },
      {
        term: 'database instance',
        def: 'The values actually stored at one particular moment. The value side of the contract: every insert, update and deletion produces a new instance.',
      },
      {
        term: 'relation schema',
        def: 'One relation’s piece of the schema: the relation’s name followed by its attribute list, as in instructor(ID, name, dept_name, salary). The instructor relation schema has 4 attributes.',
      },
      {
        term: 'instance event',
        def: 'An insertion, deletion or update of values — it changes the instance and never the schema.',
      },
      {
        term: 'schema event',
        def: 'A deliberate design change to the frame itself — a column added or renamed, a type changed, a rule declared. It changes the schema, and with it the promise every future instance must keep.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The contract as a sorting rule — which word answers which question.',
    head: ['Question', 'Answers it', 'Why'],
    rows: [
      [
        'How many columns has instructor, and what are their names?',
        'The schema',
        'The design fixes the attribute list — 4 columns, ID, name, dept_name, salary — identically at every moment.',
      ],
      [
        'How many tuples are stored right now?',
        'The instance',
        'A count of the current values: 4 at $t_1$, 5 at $t_2$.',
      ],
      [
        'May the salary attribute hold a piece of text?',
        'The schema',
        'The type of each slot belongs to the design.',
      ],
      [
        'What is K. Bose’s salary at this moment?',
        'The instance',
        'A value read out of one snapshot.',
      ],
      [
        'Which attribute names at most one tuple?',
        'The schema',
        'A key declaration is part of the design — a promise about every instance (the keys preview, later in this lesson).',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'One question is hiding in our own example, and it will not stay hidden. The schema says four attributes; it does not say which of them, if any, names a row — and yet the whole database works only because some column does. Before that question can even be asked properly, though, we need the bigger map: schemas are always written in some notation or other, and the choice of notation is itself a decision with consequences. That map is the model census, and it is the next section’s business. The keys question follows it — the census is the ground it stands on.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-db12-b.ts
// ---------------------------------------------------------------------------

/* part-db12-b.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'.
   Middle third: the model census (four families, relational the spine), then
   the relational census (relations, attributes, tuples — and degree versus
   cardinality). Builder db12ModelCensusSvg is defined here and is reused by
   the part-c exercise solutions after concatenation. */

export function db12ModelCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const node = (cx: number, cy: number, r: number): string =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>`
  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="1"/>`
  const tree =
    link(300, 56, 283, 84) +
    link(300, 56, 317, 84) +
    link(283, 84, 270, 110) +
    link(283, 84, 296, 110) +
    link(317, 84, 324, 110) +
    node(300, 56, 5.5) +
    node(283, 84, 4.5) +
    node(317, 84, 4.5) +
    node(270, 110, 4) +
    node(296, 110, 4) +
    node(324, 110, 4)
  const net =
    link(640, 54, 690, 74) +
    link(640, 54, 628, 96) +
    link(690, 74, 682, 108) +
    link(628, 96, 682, 108) +
    link(640, 54, 682, 108) +
    link(690, 74, 628, 96) +
    node(640, 54, 5) +
    node(690, 74, 4.5) +
    node(628, 96, 4.5) +
    node(682, 108, 4.5)
  return (
    `<svg viewBox="0 0 760 336" role="img" aria-label="The data-model census: hierarchical and network families as the two ancestors above (a tree of records and a web of linked records), the relational family as the spine across the middle, and the object-based family folded back beneath; the arrows mark that the ancestors gave way to the spine by the early 1980s">` +
    `<rect x="40" y="24" width="330" height="104" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="52" y="50" ${font} font-size="13" fill="#1e293b">HIERARCHICAL — the ancestor</text>` +
    `<text x="52" y="70" ${font} font-size="12" fill="#64748b">records in a tree · one parent each</text>` +
    `<text x="52" y="90" ${font} font-size="12" fill="#64748b">navigation: root downward</text>` +
    tree +
    `<rect x="390" y="24" width="330" height="104" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="402" y="50" ${font} font-size="13" fill="#1e293b">NETWORK — the ancestor</text>` +
    `<text x="402" y="70" ${font} font-size="12" fill="#64748b">records joined by many links</text>` +
    `<text x="402" y="90" ${font} font-size="12" fill="#64748b">navigation: link by link</text>` +
    net +
    `<line x1="205" y1="132" x2="205" y2="162" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12mc-arr)"/>` +
    `<line x1="555" y1="132" x2="555" y2="162" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12mc-arr)"/>` +
    `<text x="380" y="152" text-anchor="middle" ${font} font-size="12" fill="#d97706">gave way by the early 1980s</text>` +
    `<rect x="40" y="170" width="680" height="56" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="380" y="194" text-anchor="middle" ${font} font-size="14" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">RELATIONAL — the spine of this book and of the industry</text>` +
    `<text x="380" y="214" text-anchor="middle" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">relations the tables · attributes the columns · tuples the rows · links by matched values</text>` +
    `<line x1="380" y1="268" x2="380" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12mc-arr)"/>` +
    `<text x="394" y="256" ${font} font-size="12" fill="#d97706">folded back in as object-relational</text>` +
    `<rect x="40" y="272" width="680" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="52" y="294" ${font} font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">OBJECT-BASED — identity, state and behavior wrapped as objects</text>` +
    `<text x="52" y="312" ${font} font-size="12" fill="#64748b">born from object-oriented programming · now largely inside relational systems</text>` +
    `<defs><marker id="db12mc-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks12b: Block[] = [
  {
    kind: 'heading',
    text: 'The Model Census: Four Families of Data Model',
  },
  {
    kind: 'para',
    text: 'A schema cannot be written in nothing. When we wrote instructor(ID, name, dept_name, salary), we quietly used a vocabulary — relation, attribute, table — and that vocabulary came from somewhere. It says what a stored thing is (a table), what links stored things together (values that match), and what counts as a legal arrangement (every tuple fits its attribute list). The choice of vocabulary is not a technicality; it decides what a schema can even express. Give yourself trees, and you will design differently than if you are given tables. The vocabulary itself has a name, and that name is the subject of this section.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — data model',
    text: 'A **data model** is the notation in which schemas are written: the collection of structures it offers for describing data (tables, trees, linked records, objects), the rules for combining those structures, and the constraints that decide which instances count as legal. Change the data model and you change what a schema can say — a schema is always a schema *in* some model, exactly the way a sentence is always a sentence in some language.',
  },
  {
    kind: 'para',
    text: 'The field’s history and every examination syllabus converge on a small census of model families, and this lesson banks the census as four. The **relational** family is the spine — the one this book speaks, the one the industry runs on, and the subject of the relational census in the next section. The **hierarchical** family is an ancestor: it organized records into trees before the relational idea existed. The **network** family is the other ancestor: it generalized the tree into linked structures. And the **object-based** family wraps state and behavior together as objects. Two honest footnotes before the walk-through. The E-R notation — a diagram language for designing schemas — is a later chapter of this book, named here and developed there. And the semi-structured family, the JSON and XML world, belongs on this shelf to the Big Data Engineering book, which owns the post-relational arcs; this lesson names it and moves on. The enhanced families — temporal, spatial and their kin — are the census of lesson 1.4, not of this one.',
  },
  {
    kind: 'figure',
    caption: 'The model census on one board: hierarchical and network above — the two ancestor families, tree records and linked records; the relational family across the middle as the spine (relations the tables, attributes the columns, tuples the rows, links by matched values); object-based beneath, folded back into relational systems. The amber arrows carry the history: the ancestors gave way by the early 1980s.',
    svg: db12ModelCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The hierarchical family is the older ancestor, and its picture is a tree. Every record is a node; every node has at most one parent; the database is a collection of such trees, one root at the top of each. The shape is honest about how enterprises looked to early data processing — one company, many departments, many employees per department — and it stores that shape compactly. But the shape is also the cage. A fact with two natural parents must choose one: an instructor who belongs to two departments, or a course that lives in a department tree but is attended by students who live in a different tree, must be duplicated or re-homed, and the duplication is exactly the disease lesson 1.1 priced. Queries in this family are navigations: a program starts at the root and walks downward, parent to child, step by step, along a path the programmer decided in advance.',
  },
  {
    kind: 'para',
    text: 'The network family is the second ancestor, and it exists precisely because of the cage. Its records may join many links — a record can have many records standing over it — so the many-to-many facts that the tree could not hold, the network holds directly: an owner record on one side, member records on the other, an explicit link between them, and the link itself is a stored thing the program can follow. The cost is that the database stops being a shape you can see at a glance; it is a web of record types and link types, and every query is still a navigation — the program walks link by link, in an order the programmer planned. The two ancestors share the deeper trait, and it is the trait that ultimately buried them: the programmer navigates. The pointers, the paths, the order of traversal — all of it is the program’s business, and none of it is hidden.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Disks, then Codd',
    text: 'The two ancestor families were children of the disk. In the late 1960s, widespread hard disks replaced sequential tape and freed data from the rule of processing order — a record could now be reached directly, so structures such as lists and trees could live on disk, and the network and hierarchical models were developed to store and manipulate exactly those structures. In 1970, Edgar Codd’s landmark paper defined the relational model and nonprocedural ways of querying it: ask for what you want, not for the path to it. The relational idea was academically interesting before it was commercially fast — early systems could not match the ancestors on performance — but by the early 1980s it had caught up, overtaken, and replaced them. The spine of this book is that victory.',
  },
  {
    kind: 'para',
    text: 'The spine needs the fullest paragraph, because the rest of the book stands on it. In the relational family, all data lives in tables — no trees, no pointers, no stored links — and relationships between facts are expressed by values that match: an instructor’s dept_name is a value, it matches the dept_name values of a department relation, and that match *is* the relationship. Nothing is stored twice unless the schema says so; nothing is navigated, because there is nothing to navigate — a query names what it wants (every instructor of the Physics department) and the system finds the path. The cost of this simplicity is paid in machinery: the system must find paths efficiently, must hide how the tables physically live in files — a story that bottoms out in the Operating Systems book’s chapter 7 on file systems — and must guarantee the answers are right. The reward is enormous: the programmer works at the level of values and lets the engine do the rest. The mathematics of asking precisely — the relational algebra — is owned on this shelf by the Mathematics books; our book uses it, names it here, and builds on it from chapter 2 onward.',
  },
  {
    kind: 'para',
    text: 'The fourth family arrived from outside. Object-oriented programming swept the software world, and programs full of objects needed somewhere durable to put them: objects with identity, with state, with behavior attached. A data model that wraps all three together is an **object-based** model. The pure line — databases of objects, reached through their methods — mattered less than the influence: today the object idea is largely folded back into relational systems, which store objects, run stored procedures, and carry object-relational features as a standard layer. The census keeps the family for honesty: it is one of the four great answers to the question of what a stored thing is, even though its living descendants mostly speak relational with an accent.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '**Relational — the spine:** data in tables; relationships expressed by matching values; queries say what, not how. This book’s language.',
      '**Hierarchical — the ancestor:** records in trees, one parent each; queries are walks from the root downward.',
      '**Network — the ancestor:** records joined by explicit many-to-many links; queries are walks along the links.',
      '**Object-based:** state, identity and behavior wrapped as objects; today largely folded back into relational systems as object-relational features.',
    ],
  },
  {
    kind: 'para',
    text: 'The census earns its place three times over. Historically, it is honest: the ancestors still run in legacy corners of the real world, and a professional should recognize them on sight. Practically, it is the map of the rest of the book — the spine gets its census next, the enhanced families get theirs in lesson 1.4, and the E-R design notation gets its own later chapter. And conceptually, it sharpens this lesson’s main contract: each family answers the question of what a schema is differently — in the ancestors, a schema is a set of record types and link types; in the relational family, a schema is a set of relation schemas — but in every family, the schema is the type and the instance is the values at a moment. The contract survives every census. That is the sign that it is the deep idea, and the census is the scenery.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this ground is examined',
    text: 'The exam ledger for this book — GATE CSE Section 9 and UGC NET Unit 4 — names its lines: ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson is the doorstep of the first three. The model census feeds the ER-model line — ‘which of the following is a data model?’ is a standing one-mark question, answered straight off the census: relational, hierarchical, network, object-based. The relational census feeds the relational-algebra line — the Mathematics shelf owns the algebra itself, and this book supplies the vocabulary it runs on. And the type-vs-value contract underlies every SQL question, because SQL splits exactly along it: the DDL declares schemas, the DML reads and writes instances — the language census of lesson 1.3.',
  },
  {
    kind: 'heading',
    text: 'The Relational Census: Relations, Attributes and Tuples',
  },
  {
    kind: 'para',
    text: 'Now the vocabulary of the spine, once and formally. In the relational family, a **relation** is a table — the whole instructor table, one named relation of the university database. An **attribute** is a column — one named slot of the type; instructor has 4 of them: ID, name, dept_name, salary, in a fixed order. A **tuple** is a row — one stored fact, one value per attribute, in the schema’s order; at $t_1$ the instructor relation held 4 tuples, and at $t_2$ it held 5. Three words, one picture: the relation is the frame and all its rows, the attributes are the frame’s slots, the tuples are the filled-in facts. That is the whole census — but the census is worth printing as a dictionary, because the literature switches registers constantly.',
  },
  {
    kind: 'para',
    text: 'A paper will say tuple where a manual says row and an examiner says record, and all three mean the same stored fact. A designer will say attribute where a programmer says field. The dictionary below fixes the registers against our own working example, so that no register can ambush you later — every later chapter of this book will use the census words, and every one of them assumes you can translate on sight.',
  },
  {
    kind: 'table',
    caption: 'The relational census — the three-way dictionary, read on our own instructor relation.',
    head: ['Everyday word', 'Relational term', 'In the instructor relation'],
    rows: [
      ['the whole table', 'relation', 'instructor — one named table of the database'],
      ['one column', 'attribute', 'ID, name, dept_name, salary — 4 attributes, fixed order'],
      ['one row', 'tuple', 'one instructor’s stored fact, e.g. (2201, R. Rao, Physics, 58,000)'],
      ['the number of columns', 'degree', '4 — fixed by the schema, the same at every moment'],
      ['the number of rows right now', 'cardinality', '4 at $t_1$, 5 at $t_2$ — read off the instance'],
    ],
  },
  {
    kind: 'para',
    text: 'Two of those dictionary rows deserve a paragraph of their own, because they are the lesson’s contract wearing census clothes. The **degree** of a relation is its number of attributes — instructor’s degree is 4 — and degree is a schema fact: it is fixed by the attribute list, and it is the same at every moment, Monday through forever. The **cardinality** is the number of tuples at one moment — 4 at $t_1$, 5 at $t_2$ — and cardinality is an instance fact: it moves with every insertion and deletion, and it does not move at all when an update merely rewrites a value inside an existing tuple. The pairing is examination gold, because it hides the whole contract inside two counts: degree asks the frame, cardinality asks the moment. If you can say, of any question about a relation, which side of the contract it lives on, the degree-versus-cardinality pair will never surprise you again.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'data model',
        def: 'The notation in which schemas are written: the structures it offers (tables, trees, linked records, objects), the rules for combining them, and the constraints that decide which instances are legal. The census of this lesson: relational, hierarchical, network, object-based.',
      },
      {
        term: 'relation',
        def: 'The relational family’s table: the whole instructor table is one relation — named, and declared once in the schema.',
      },
      {
        term: 'attribute',
        def: 'The column of a relation: one named slot of the type. instructor has 4 attributes — ID, name, dept_name, salary.',
      },
      {
        term: 'tuple',
        def: 'The row of a relation: one stored fact, one value per attribute, in the schema’s order. At $t_1$: 4 tuples; at $t_2$: 5.',
      },
      {
        term: 'degree',
        def: 'The number of attributes of a relation — a schema fact, identical at every moment. instructor’s degree is 4.',
      },
      {
        term: 'cardinality',
        def: 'The number of tuples of a relation at one moment — an instance fact, moved by insertions and deletions. instructor’s cardinality was 4 at $t_1$ and 5 at $t_2$.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census closes, and one question is left standing in our own example. When we said the $t_2$ instance holds the new hire, we knew which tuple was new because its ID — 2205 — appears at $t_2$ and nowhere at $t_1$. But pause on that: why does the ID column have that power at all? Nothing in the attribute list says ID is special — name is every bit as much an attribute, and yet if the new hire had shared a name with an old instructor, the name would not have separated them. Something beyond the bare schema is at work: a declaration about which attribute names a row. That declaration is the doorstep of chapter 2, and it is where the next section begins.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-db12-c.ts
// ---------------------------------------------------------------------------

/* part-db12-c.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'.
   Last third: the keys preview (what makes a row addressable), the close
   (the contract the rest of the book engineers), then the quiz (V-DB12,
   key [1,4,2,3,0]) and the exercises. Builder db12RelationalCensusSvg is
   defined here and used by the keys exercise; the part-a and part-b
   builders are re-used in exercise solutions after concatenation. */

export function db12RelationalCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const data: [string, string, string, string][] = [
    ['2201', 'R. Rao', 'Physics', '58,000'],
    ['2202', 'M. Iyer', 'Comp. Sci.', '71,000'],
    ['2203', 'S. Nair', 'History', '64,000'],
    ['2204', 'K. Bose', 'Comp. Sci.', '88,000'],
    ['2205', 'T. Menon', 'Music', '67,500'],
  ]
  const head = ['ID', 'name', 'dept_name', 'salary']
  const headX = [100, 205, 345, 490]
  const headCells = head
    .map(
      (h, i) =>
        `<text x="${headX[i]}" y="59" text-anchor="middle" ${font} font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${h}</text>`
    )
    .join('')
  const vlines = [140, 270, 420]
    .map(x => `<line x1="${x}" y1="40" x2="${x}" y2="220" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const rows = data
    .map((r, i) => {
      const y = 70 + i * 30
      const idCell = `<rect x="61" y="${y + 1}" width="78" height="28" fill="#7c3aed" fill-opacity="0.10"/>`
      const texts =
        `<text x="100" y="${y + 19}" text-anchor="middle" ${font} font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[0]}</text>` +
        `<text x="150" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[1]}</text>` +
        `<text x="280" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[2]}</text>` +
        `<text x="430" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[3]}</text>`
      const sep = `<line x1="60" y1="${y + 30}" x2="560" y2="${y + 30}" stroke="#94a3b8" stroke-width="1"/>`
      return idCell + texts + sep
    })
    .join('')
  return (
    `<svg viewBox="0 0 760 304" role="img" aria-label="The relational census on the instructor relation: the whole table is the relation, its 4 columns are the attributes, the 5 rows are the tuples of the instance at time t2, and the ID column is the addressable one">` +
    `<text x="310" y="22" text-anchor="middle" ${font} font-size="13" fill="#1e293b">relation — instructor · one table of the database</text>` +
    `<rect x="60" y="40" width="500" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    headCells +
    `<rect x="60" y="40" width="500" height="180" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<line x1="60" y1="70" x2="560" y2="70" stroke="#2563eb" stroke-width="1.5"/>` +
    vlines +
    rows +
    `<line x1="60" y1="236" x2="560" y2="236" stroke="#2563eb" stroke-width="1"/>` +
    `<text x="310" y="254" text-anchor="middle" ${font} font-size="12" fill="#2563eb">attributes — the columns · degree 4</text>` +
    `<line x1="576" y1="70" x2="576" y2="220" stroke="#059669" stroke-width="1"/>` +
    `<text x="594" y="145" text-anchor="middle" transform="rotate(-90 594 145)" ${font} font-size="12" fill="#059669">tuples — the rows · cardinality 5 at time t₂</text>` +
    `<text x="60" y="286" ${font} font-size="12" fill="#7c3aed">the ID attribute — one value names at most one tuple: the keys doorstep</text>` +
    `</svg>`
  )
}

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'What Makes a Row Addressable: the Keys Preview',
  },
  {
    kind: 'para',
    text: 'Run the database for a moment and feel the problem. The personnel office sends one instruction: raise the salary of the new Music hire. The system is holding the $t_2$ instance — 5 tuples — and the instruction names exactly one of them. By what? Not by position, because relations promise no positions: tuples come and go, and the system never promises that the Music hire is the fifth row today or any particular row tomorrow. Not by the whole tuple, because to check the whole tuple you must already have found it. The instruction works only because some attribute’s value names the row: ID 2205. Addressability — the power of one value to pick out one tuple — is not a luxury; it is what every update, every deletion and, later, every join quietly presupposes.',
  },
  {
    kind: 'para',
    text: 'Name the power precisely. A **candidate key** is an attribute, or a set of attributes, whose values name at most one tuple of the relation — no two tuples ever share a key value. In instructor, ID qualifies: the five tuples of the $t_2$ instance carry five distinct IDs, and, more strongly, the database is run so that no future instance will ever repeat one. The name attribute does not qualify, and the reason is instructive: nothing in the schema prevents two instructors from sharing a name — our own university could hire a second R. Rao next year — so a name value names at most one tuple only by accident of the current instance, and keys must hold by promise, not by luck. That is the whole grammar of the idea: a key is a promise the schema makes, and the current instance is merely the promise’s most recent evidence.',
  },
  {
    kind: 'formula',
    name: 'The addressability contract (the doorstep of chapter 2)',
    latex: '\\text{ID} \\rightarrow \\text{name},\\ \\text{dept\\_name},\\ \\text{salary}',
    note: 'Read: an instructor’s ID determines the rest of the tuple. Chapter 2 turns this arrow into the exact theory — superkeys, candidate keys, primary keys — and the normalization chapters build on it; here it stands as the preview: one attribute, chosen by the schema, that addresses every tuple.',
  },
  {
    kind: 'para',
    text: 'Notice where the key declaration lives in the contract. The statement that ID is a candidate key is part of the schema — a promise about every future instance, exactly like the attribute list itself. Whether the current instance honors the promise — no duplicate IDs among the 5 tuples — is an instance fact, checked and re-checked as tuples come and go. The split has teeth. If the Thursday hire had been recorded with the ID 2201 by mistake, the write would have to be refused or flagged: the instance would violate the schema’s uniqueness promise, and a system that accepted it would be breaking the very thing that makes an instruction like ‘update the tuple with ID 2201’ unambiguous. Integrity, which lesson 1.1 named as one of the file world’s honest gaps, here shows its first working face: a promise declared once, enforced on every write.',
  },
  {
    kind: 'para',
    text: 'A second addressability story hides in the same table. Every instructor carries a dept_name value, and that value is itself addressed by the department relation the university database certainly holds — one tuple per department, with its own key. The shared value is the relationship: this is the value-matching idea of the relational spine, now seen from the addressing side. Chapter 2 gives both stories their exact machinery — keys on one side, the matching discipline on the other — and the design question that follows (which arrangement of facts keeps every fact stored once?) is the normalization arc of the middle of this book. That question, asked on a two-file payroll, opened this chapter. Asked on schemas, it organizes chapters to come. The doorstep is exactly here.',
  },
  {
    kind: 'heading',
    text: 'The Contract the Rest of the Book Engineers',
  },
  {
    kind: 'para',
    text: 'Set the four terms of this lesson side by side and they braid into one sentence. The **schema** is the promise — the type, declared once, changed deliberately. The **instance** is the moment — the values at an instant, replaced by the next write. The **data model** is the language the promise is written in — and the census named four families, with the relational family as the spine: relations the tables, attributes the columns, tuples the rows. And the keys preview is the clause that keeps every promise addressable: one attribute, chosen by the design, that names at most one tuple. Everything else this book does — the architecture lesson next, the algebra, the SQL, the normalization, the transactions — is engineering built to keep that one sentence standing while millions of writes land on it.',
  },
  {
    kind: 'para',
    text: 'The very next lesson splits the promise into layers. A real database is described at three levels — the physical schema (how the data actually lives in files, a story that bottoms out in the Operating Systems book’s chapter 7), the conceptual schema (the logical whole — what this lesson has simply been calling the schema), and the external views (what each user sees) — and the split buys the two data independences: the physical level changes without breaking the conceptual, the conceptual changes without breaking the views. SQL arrives on the same rhythm: its DDL declares schemas, its DML reads and writes instances, and chapter 3 makes that language live. Notice that every one of those sentences is a sentence about this lesson’s contract — layers of promise, kinds of change, a language for each. Hold the type and the moment apart, and the whole architecture of the subject falls into place; confuse them, and none of it makes sense.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing trap, one last time',
    text: 'The schema-versus-instance distinction is a repeat MCQ across GATE CSE Section 9 and UGC NET Unit 4 papers, and it always arrives in some costume of one question: ‘Which of the following changes when a row is inserted / a value is updated / a row is deleted?’ — the instance, only the instance; the schema moves only by design. The mirror costume: ‘The overall design of the database is called the —’ the schema; ‘the content at a particular moment is the —’ the instance. Both costumes, one key: the frame versus tonight’s picture. If you can answer both costumes without hesitation, this lesson’s ground is held.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The instructor relation of a university database moves from 4 tuples at time $t_1$ to 5 tuples at time $t_2$ because one instructor is hired. No design decision is taken between the two moments. Which statement is true?',
        options: [
          'Both the schema and the instance changed.',
          'The instance changed; the schema did not.',
          'The schema changed; the instance did not.',
          'Neither changed, because no relation was created or dropped.',
          'The schema must be re-declared whenever a tuple is inserted.',
        ],
        answer: 1,
        explain:
          'A hire is an insertion — an instance event: the set of stored tuples moved from 4 at $t_1$ to 5 at $t_2$, and that set is exactly what the instance is. The schema — the 4-attribute frame ID, name, dept_name, salary — held unchanged, because no column, name, type or rule was touched. Option 0 fails by adding a schema change that never happened: the design is a separate, deliberate act. Option 2 reverses the truth — the design stood still while the content moved. Option 3 fails because the tuple count demonstrably changed, and the tuple count is an instance fact. Option 4 fails by confusing the two sides’ languages: inserting a tuple is data manipulation, while re-declaring the frame is definition — the DML and the DDL of lesson 1.3’s language census never mix.',
      },
      {
        q: 'In the programming-language analogy for the type-vs-value contract, a database schema corresponds to which artifact of the program?',
        options: [
          'The values the variables hold at one instant during a run',
          'The program’s printed output',
          'The loop counters as the program runs',
          'A single assignment statement',
          'The variable declarations together with their type definitions',
        ],
        answer: 4,
        explain:
          'The contract maps the database pair onto the programming pair: the schema is the type — the variable declarations along with their type definitions, written once at design time; the instance is the values those variables hold at a point in time. Option 0 is the other half of the analogy — it describes the instance, not the schema. Option 1 fails: printed output is data derived from values, not the design that shapes them. Option 2 fails: running counter values are momentary — instance territory, different on every iteration. Option 3 fails: an assignment changes one value — an update, an instance event — and never touches the declarations.',
      },
      {
        q: 'Which of the following is NOT one of the four data-model families censused in this lesson?',
        options: [
          'Hierarchical',
          'Network',
          'Temporal',
          'Relational',
          'Object-based',
        ],
        answer: 2,
        explain:
          'The census of this lesson banks four families: relational (the spine — tables), hierarchical (the ancestor — trees of records, one parent each), network (the ancestor — records joined by many explicit links) and object-based (state, identity and behavior as objects). Temporal is the odd one out: it is one of the enhanced families that lesson 1.4 censuses — time-stamped facts, a later widening of the map — not one of the four opening families. Each distractor fails to be the exception because each is a census family in its own right: hierarchical is the tree ancestor, network is the linked ancestor, relational is the spine itself, object-based is the fourth family — temporal alone was never in this lesson’s census.',
      },
      {
        q: 'In the relational census, one row of the instructor table — one instructor’s stored values — is called what?',
        options: [
          'An attribute',
          'A relation',
          'A schema',
          'A tuple',
          'A degree',
        ],
        answer: 3,
        explain:
          'The relational census is a three-way dictionary: relation = the whole table; attribute = one column; tuple = one row — one stored fact, one value per attribute, in the schema’s order. A single instructor’s stored values therefore form one tuple. Option 0 fails: an attribute is a column, one named slot of the type. Option 1 fails: the relation is the entire instructor table, not one row of it. Option 2 fails: the schema is the design — the attribute list — not any piece of content. Option 4 fails: the degree is not a thing in the table at all; it is a count — the number of attributes, 4 for instructor, and a schema fact.',
      },
      {
        q: 'The instructor relation has 4 attributes. Its instance holds 4 tuples at $t_1$ and 5 tuples at $t_2$. Which pairing is correct?',
        options: [
          'Degree 4 is a schema fact; cardinality moving 4 → 5 is an instance fact.',
          'Degree 4 is an instance fact; cardinality moving 4 → 5 is a schema fact.',
          'Both degree and cardinality are schema facts.',
          'Both degree and cardinality are instance facts.',
          'Cardinality is fixed by the schema at 4.',
        ],
        answer: 0,
        explain:
          'Degree counts attributes — instructor has 4 — and the attribute list belongs to the schema, so the degree is the same at every moment. Cardinality counts tuples at one moment — 4 at $t_1$, 5 at $t_2$ — and tuple counts live in the instance, moved by insertions and deletions. Option 1 swaps the two sides. Option 2 fails because the cardinality demonstrably moved between the two moments, and the schema never did. Option 3 fails because the degree survived $t_1$ to $t_2$ unchanged — exactly the behavior of a schema fact. Option 4 fails twice over: the fixed number 4 belongs to the degree, and nothing in any schema fixes a row count — instances are moments, and moments vary.',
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
            q: 'For each statement about the instructor relation, classify it as a fact about the schema or as a fact about an instance: (a) the relation has 4 attributes, named ID, name, dept_name and salary; (b) at time $t_1$ the relation holds 4 tuples; (c) at time $t_2$ it holds 5 tuples; (d) the tuple new at $t_2$ carries ID 2205; (e) the salary attribute stores numeric values.',
            solution: [
              'Take the contract as the sorting rule: the schema is the type — names, shapes and rules, the same at every moment; the instance is the values at one particular moment.',
              'So, statements about the frame — (a) the 4-attribute list itself, and (e) the type of value the salary slot may hold — are schema facts: they describe the design, not any snapshot.',
              'Now, statements that count or describe the rows at a given time — (b) 4 tuples at $t_1$, (c) 5 tuples at $t_2$, (d) which ID the newly inserted row carries — are instance facts: each is read off one moment and differs or fails at another.',
              'Check the walk between the two moments: the tuple count moved $4 \\rightarrow 5$ while the attribute list stood still — exactly the split the classification claims.',
              'Hence the sort: schema — (a), (e); instance — (b), (c), (d).',
            ],
            answer: 'Schema: (a), (e). Instance: (b), (c), (d).',
            figures: [
              {
                caption: 'The frame against the moments: the declared 4-attribute schema (the blue band) held while the instance grew from 4 tuples at $t_1$ to 5 at $t_2$ — every classified statement reads off one side or the other.',
                svg: db12SchemaInstanceSvg(),
              },
            ],
          },
          {
            q: 'Lesson 1.1 priced the file problem on a two-file payroll: payroll.txt with 6 rows of (name, address, salary) and benefits.txt with 6 rows of (name, address, plan). (a) State the implicit schema of each file. (b) State what the instances are. (c) Explain why the file world could not enforce its schemas — and what the database changes.',
            solution: [
              'Take payroll.txt first: every one of its 6 rows carries 3 fields — name, address, salary — in a fixed order; that repeating shape is an implicit schema: payroll.txt(name, address, salary).',
              'So, by the same reading, benefits.txt has the implicit schema benefits.txt(name, address, plan) — also 3 fields per row.',
              'Now, the instances are the actual row sets at whatever moment you read: the 6 rows of name, address and salary and the 6 rows of name, address and plan — 12 rows across the two files.',
              'Check the failure: nothing declares the frame. Each parsing program carries its own private picture of the columns, so a program with a stale picture reads the rows as garbage, silently — and the duplicated address column ($d = 2$ copies of each address) rides both files with no authority to reconcile them.',
              'Hence the database’s repair: it makes the schema a first-class, declared object and refuses every write that does not fit the frame — one fact stored once, with an enforcement authority behind it.',
            ],
            answer:
              'payroll.txt(name, address, salary); benefits.txt(name, address, plan); the row sets are the instances; no declaration, so no enforcement — the schema lived implicitly inside each reader.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The instructor relation holds 4 tuples at time $t_1$. Between $t_1$ and $t_2$ one instructor is hired; between $t_2$ and $t_3$ one instructor retires; between $t_3$ and $t_4$ one instructor’s salary value is rewritten. State the cardinality at each of the four moments, state the degree throughout, and classify each of the three events as an instance event or a schema event.',
            solution: [
              'Take the pinned walk as the base: cardinality 4 at $t_1$; the hire inserts one tuple, so the cardinality is 5 at $t_2$.',
              'So, the retirement deletes one tuple: $5 - 1 = 4$, which is the cardinality at $t_3$.',
              'Now, the raise rewrites a value already stored — no tuple enters or leaves — so the cardinality stays 4 at $t_4$.',
              'Check the degree: it counts attributes, and instructor has 4 at every moment; no event touched a column, name or type, so the degree stood at 4 from $t_1$ through $t_4$.',
              'Hence all three events — insertion, deletion, update — are instance events; no schema event occurred anywhere in the walk.',
            ],
            answer:
              'Cardinality 4 → 5 → 4 → 4 across $t_1$ to $t_4$; degree 4 throughout; three instance events, zero schema events.',
          },
          {
            q: 'Match each description to its family from the model census, and name the family this book uses as its spine: (a) records arranged in a tree, each record with at most one parent; (b) records joined by explicit many-to-many links; (c) data in tables whose rows relate by matching values, with no pointers; (d) state and behavior wrapped together in units with identity. Then state which two families the census calls the ancestors, and which historical event separated the ancestors from the spine.',
            solution: [
              'Take the census: 4 families — relational the spine, hierarchical and network the ancestors, object-based the fourth.',
              'So, (a) one-parent trees → hierarchical; (b) linked records with many-to-many joins → network; (c) value-matched tables → relational; (d) identity plus behavior → object-based.',
              'Now, the spine of this book is the relational family — in census words: relations the tables, attributes the columns, tuples the rows.',
              'Check the history: the two ancestors arose with the hard disks of the late 1960s; Edgar Codd’s 1970 paper defined the relational model with nonprocedural querying; by the early 1980s the spine had overtaken and replaced the ancestors.',
              'Hence the mapping (a) hierarchical, (b) network, (c) relational, (d) object-based; the ancestors are hierarchical and network; the 1970 relational turn is the divide.',
            ],
            answer:
              'Hierarchical, network, relational, object-based; spine = relational; ancestors = hierarchical and network; Codd’s 1970 paper, with dominance by the early 1980s.',
            figures: [
              {
                caption: 'The census board the classification walks across: hierarchical and network above (the ancestor families — tree records, linked records), the relational spine across the middle, object-based folded back beneath.',
                svg: db12ModelCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The instance of instructor at $t_2$ holds 5 tuples with the IDs 2201, 2202, 2203, 2204 and 2205. (a) Explain why ID serves as a candidate key while name does not. (b) Classify the key declaration and its compliance: which side of the type-vs-value contract does each live on? (c) What exactly would break if the system allowed a second tuple with ID 2205?',
            solution: [
              'Take the definition: a candidate key is an attribute (or set of attributes) whose values name at most one tuple — no two tuples share a key value, ever.',
              'So, ID qualifies: the 5 tuples of the $t_2$ instance carry 5 distinct IDs, so one ID value addresses exactly one instructor. Name does not qualify: nothing in the schema prevents two instructors sharing a name — a second R. Rao is a perfectly legal tomorrow — so a name value names at most one tuple only by luck of the current instance, and keys must hold by promise, not luck.',
              'Now, the classification: the declaration that ID is a candidate key is part of the schema — a promise about every future instance; whether the current instance complies (no duplicate IDs among the 5 tuples) is an instance fact, re-checked as tuples come and go.',
              'Check the breach: with two tuples carrying ID 2205, the instance violates the schema’s uniqueness promise — and the instruction to update the tuple with ID 2205 no longer names one row, so addressability itself breaks; a well-run system refuses or flags the second write.',
              'Hence ID is a key by declaration and by compliance, name is not a key at all, and a duplicate ID breaks the addressing that every update presupposes — the exact machinery chapter 2 builds: superkeys, candidate keys, primary keys.',
            ],
            answer:
              'ID names at most one tuple (5 distinct IDs at $t_2$); the declaration is a schema-side promise, compliance an instance fact; a duplicate 2205 would break uniqueness and with it addressability.',
            figures: [
              {
                caption: 'The census panel behind the addressability walk: relation instructor with its 4 attributes and the 5 tuples of the $t_2$ instance — the ID column (violet) is the attribute whose values name single tuples.',
                svg: db12RelationalCensusSvg(),
              },
            ],
          },
          {
            q: 'A colleague reports: ‘the database changed on Thursday, so we must update the schema.’ The instructor relation had moved from 4 tuples at $t_1$ to 5 at $t_2$ (one hire), with no design decision taken. (a) What, precisely, changed on Thursday? (b) Give the census words for the 5-row object, its columns and its rows. (c) State the degree and the cardinality at $t_2$, classifying each as a schema or an instance fact. (d) State what would have to happen for the colleague’s claim to be true.',
            solution: [
              'Take the event literally: one hire — a tuple insertion. What changed is the instance: the set of stored values at the moment, now 5 tuples instead of 4.',
              'So, the schema — instructor(ID, name, dept_name, salary), a 4-attribute frame — was untouched: no column, name, type or rule moved.',
              'Now, the census words: the whole 5-row object is a relation; its 4 columns are attributes; each of its rows — the 5 stored facts — is a tuple.',
              'Check the counts: degree = 4, fixed by the attribute list — a schema fact, the same at every moment; cardinality = 5 at $t_2$ — an instance fact, up from 4 at $t_1$.',
              'Hence the colleague is wrong about Thursday: an instance event never requires a schema change. For the claim to be true, a design decision would be needed — say, adding an email attribute — a schema event, rare and deliberate, and exactly the kind of change the next lesson’s layers exist to absorb.',
            ],
            answer:
              'The instance changed (4 → 5 tuples); a relation of 4 attributes and 5 tuples; degree 4 (schema fact), cardinality 5 at $t_2$ (instance fact); only a design decision — e.g. adding an attribute — changes the schema.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-db13-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — DLD slate palette, file-local helpers               */
/* ------------------------------------------------------------------ */

function tx13a(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13a(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13a(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13a(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE THREE-SCHEMA LADDER — the three levels (external / conceptual /
 * internal) with the two independence bands between them, each band
 * absorbing a change that rises from the level below.
 */
export function db13SchemaLadderSvg(): string {
  const p: string[] = []
  // External panel
  p.push(box13a(168, 24, 588, 120, '#2563eb', '#e2e8f0'))
  p.push(tx13a(184, 54, 'the views — many windows on one whole', '#1e293b', 13, 600))
  p.push(tx13a(184, 80, 'payroll_view (name, salary)', '#334155', 12.5))
  p.push(tx13a(184, 102, 'dept_view (name, dept_name)', '#334155', 12.5))
  p.push(tx13a(184, 124, 'a view hides as well as shows — dept_view never sees salary', '#64748b', 12))
  // Conceptual panel
  p.push(box13a(168, 274, 588, 120, '#059669', '#e2e8f0'))
  p.push(tx13a(184, 304, 'the logical whole — one database, described once', '#1e293b', 13, 600))
  p.push(tx13a(184, 330, 'instructor (ID, name, dept_name, salary) — 4 columns', '#334155', 12.5))
  p.push(tx13a(184, 352, 'the load-bearing description: applications are written against it', '#64748b', 12))
  p.push(tx13a(184, 374, 'what is stored and how it relates — never how it is laid out', '#64748b', 12))
  // Internal panel
  p.push(box13a(168, 524, 588, 120, '#64748b', '#e2e8f0'))
  p.push(tx13a(184, 554, 'the physical files — where the bytes live', '#1e293b', 13, 600))
  p.push(tx13a(184, 580, 'records in a file · an index on ID · access paths', '#334155', 12.5))
  p.push(tx13a(184, 602, 'fixed lengths or delimiters · allocation on blocks', '#334155', 12.5))
  p.push(tx13a(184, 624, 'cousin territory: the OS book, ch.7 file systems', '#64748b', 12))
  // Level tags
  p.push(box13a(24, 66, 126, 36, '#2563eb', '#2563eb', 8))
  p.push(tx13a(87, 89, 'EXTERNAL', '#ffffff', 13, 700, 'middle', false))
  p.push(box13a(24, 316, 126, 36, '#059669', '#059669', 8))
  p.push(tx13a(87, 339, 'CONCEPTUAL', '#ffffff', 13, 700, 'middle', false))
  p.push(box13a(24, 566, 126, 36, '#64748b', '#64748b', 8))
  p.push(tx13a(87, 589, 'INTERNAL', '#ffffff', 13, 700, 'middle', false))
  p.push(ln13a(150, 84, 168, 84, '#94a3b8', 1))
  p.push(ln13a(150, 334, 168, 334, '#94a3b8', 1))
  p.push(ln13a(150, 584, 168, 584, '#94a3b8', 1))
  // Band 1 — logical data independence (external / conceptual joint)
  p.push(box13a(168, 183, 588, 52, '#7c3aed', '#7c3aed', 26, 'fill-opacity="0.1"'))
  p.push(tx13a(462, 206, 'LOGICAL DATA INDEPENDENCE', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13a(462, 228, 'the conceptual schema may change · the external views do not break', '#334155', 12, 400, 'middle'))
  // Band 2 — physical data independence (conceptual / internal joint)
  p.push(box13a(168, 433, 588, 52, '#7c3aed', '#7c3aed', 26, 'fill-opacity="0.1"'))
  p.push(tx13a(462, 456, 'PHYSICAL DATA INDEPENDENCE', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13a(462, 478, 'the internal schema may change · the conceptual schema never learns', '#334155', 12, 400, 'middle'))
  // Rising changes, absorbed at the bands
  p.push(arrow13a(230, 268, 230, 240, '#d97706', 2))
  p.push(ln13a(222, 236, 238, 236, '#dc2626', 2))
  p.push(tx13a(248, 268, 'a conceptual change rises — absorbed before the views', '#94a3b8', 12, 400, 'start', false))
  p.push(arrow13a(230, 518, 230, 490, '#d97706', 2))
  p.push(ln13a(222, 486, 238, 486, '#dc2626', 2))
  p.push(tx13a(248, 518, 'an internal change rises — absorbed before the conceptual', '#94a3b8', 12, 400, 'start', false))
  return `<svg viewBox="0 0 780 676" role="img" aria-label="The three-schema ladder: the external level holds the views payroll_view and dept_view; the conceptual level holds the logical whole, the instructor relation with 4 columns; the internal level holds the physical files with records and an index on ID. Two violet bands absorb rising changes: logical data independence between external and conceptual, physical data independence between conceptual and internal."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part A: the opening and the levels census              */
/* ------------------------------------------------------------------ */

export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'One database, three descriptions',
  },
  {
    kind: 'para',
    text: 'Lesson 1.1 priced the file problem on our own two-file firm: 6 employees, 12 rows spread across payroll.txt and benefits.txt, and 6 duplicated addresses, so that every move forced an update in $d = 2$ places and a single miss made the files disagree. Lesson 1.2 answered with a contract — the schema is the type, the instance is the values at a moment — and demonstrated it on one relation: instructor(ID, name, dept_name, salary), 4 columns, 4 rows at time t1 and 5 at t2 after a single hire, while the definition itself never moved. This lesson assembles those two results into the book’s central engineering picture. One database, it turns out, deserves three descriptions — and the architecture that holds them apart is the reason a database system is an engine and not a file cabinet.',
  },
  {
    kind: 'para',
    text: 'The picture is called the three-schema architecture. Its claim is quiet and enormous at once: a database can be described at three levels of abstraction — what one particular user sees, what the enterprise as a whole logically keeps, and how the bytes are physically laid out — and the three descriptions may be changed independently of one another. Not “eventually, with enough care,” but by design. The machinery that makes the claim true is a pair of mappings between adjacent levels, and the benefit the mappings buy — data independence — is the second half of this lesson. Every chapter that follows is, in one way or another, a story about a change at one level that the mappings refused to pass upward.',
  },
  {
    kind: 'para',
    text: 'Why should anyone want three descriptions of one thing? Because the three audiences of a database disagree about what the thing is. A payroll clerk wants two columns and no surprises; a database designer wants the whole enterprise in a small number of clean structures; a storage engineer wants records laid out so that no disk space is wasted and no lookup is slow. In the two-file world there was exactly one description — the record layout — and every audience was forced to read every other audience’s details, so every change made for one audience was visited on all of them. Three descriptions, properly insulated, un-weld those audiences. That un-welding is not comfort; it is the difference between a rewrite and a re-tune, and the difference is measured in programs that do not have to be opened again.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The book’s central engineering idea',
    text: 'One database, three descriptions — external, conceptual, internal — with mappings, not copies, placed between them. A change enters at one level, and the adjacent mapping absorbs it before it reaches the next level up. Everything else in this book — indexing, normalization, transactions, query processing — is a consequence of where those mappings sit.',
  },
  {
    kind: 'para',
    text: 'Return to our own firm and look for the three descriptions in its new life as a database user. The payroll office sees a screen of names and salaries — an external description, one window among several possible windows. The firm as a whole now keeps its data as one logical whole — the address stored once, exactly as Lesson 1.1 concluded it should be — and that whole, described without any storage detail, is the conceptual description. Somewhere below, the whole is physically realized: records in files, an index beside them for fast lookup — the internal description. The two-file firm failed because it lived in a one-level world; the architecture replaces that world with a ladder. To climb the ladder concretely — and this lesson climbs it constantly — we use the chapter’s standing relation, instructor, with two views open over it: a payroll view showing name and salary, and a department view showing name and dept_name.',
  },
  {
    kind: 'heading',
    text: 'The levels census: external, conceptual, internal',
  },
  {
    kind: 'para',
    text: 'The external level is the level of views. A view is a named description of part of the database — the window a particular user or office looks through — and a database typically keeps several of them open at once, one per audience. Our two running views are payroll_view(name, salary) and dept_view(name, dept_name): the payroll office sees exactly its two columns, the department office exactly its two, and neither ever names a table it should not. A view hides as well as shows — dept_view simply has no salary column in it, so the department office cannot ask about salaries at all. The external level is therefore a security boundary as much as a convenience. Views are defined over the conceptual database and never over the physical files; a screen that could name a file would be a bug, not a feature.',
  },
  {
    kind: 'para',
    text: 'The conceptual level is the logical whole — the database as the enterprise understands it, with every storage detail stripped away. It says what data is stored — instructor, with the attributes ID, name, dept_name and salary — and what relationships hold among the data, such as which department each instructor belongs to. It is the load-bearing description of the three: application programs are written against the conceptual schema, and Lesson 1.2’s schema-versus-instance contract lives exactly here — the schema is the conceptual shape, the instance is the 4 rows at t1 or the 5 at t2. A designer spends most of a project’s thinking at this level, and the later design chapters — normalization in particular — are about keeping this level honest.',
  },
  {
    kind: 'para',
    text: 'The internal level is the physical files: how the logical whole is actually realized in storage. A relation becomes records in a file — fields of fixed length, or separated by delimiters — with indexes beside the data to make retrieval fast, and access paths and allocation choices underneath. The internal schema is the description a storage engineer reads: where the records are, how they are encoded, which index exists on ID. This is cousin territory to the file-systems chapter of the Operating Systems book — chapter 7 there — which owns files, blocks and allocation in their own right; the internal level is the database’s account of the same ground, seen from the engine’s side of the boundary.',
  },
  {
    kind: 'figure',
    caption: 'The three-schema ladder. The external level holds the views — payroll_view and dept_view; the conceptual level holds the logical whole — instructor, 4 columns; the internal level holds the physical files — records and the index on ID. The violet band between external and conceptual is logical data independence; the band between conceptual and internal is physical data independence. In each gap, a change that rises from the level below is stopped at the band.',
    svg: db13SchemaLadderSvg(),
  },
  {
    kind: 'para',
    text: 'A naming note you will need for examinations. Our census calls the levels external, conceptual and internal — the classic names for the ladder. The reference literature often says view level, logical level and physical level instead, and the correspondence is exact: the view level is the external level, the logical level is the conceptual level, and the physical level is the internal level. You may also meet the older word subschema for a view-level schema — a schema describing one view rather than the whole. The ideas do not change when the labels do, but the labels do change between textbooks and between examination papers, and the safe habit is to hold both namings at once.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'three-schema architecture',
        def: 'the arrangement of one database’s descriptions into three insulated levels — external, conceptual, internal — with mappings between adjacent levels',
      },
      {
        term: 'external schema',
        def: 'the description kept at the external level: one or more views, each showing part of the conceptual database to a particular user or office; older usage calls it a subschema',
      },
      {
        term: 'view',
        def: 'a named description of part of the database as seen by one audience; a view hides as well as shows — dept_view has no salary column in it at all',
      },
      {
        term: 'conceptual schema',
        def: 'the description kept at the conceptual level: the logical whole — what data is stored and what relationships hold among it — with all storage detail stripped away; the description application programs are written against',
      },
      {
        term: 'internal schema',
        def: 'the description kept at the internal level: the physical realization — record layouts, encodings, files, indexes, access paths',
      },
      {
        term: 'mapping',
        def: 'the correspondence maintained between adjacent levels: the external-to-conceptual mapping and the conceptual-to-internal mapping; the machinery that absorbs changes',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census is easiest to believe by walking it once. Take one concrete request — the payroll screen must show one employee’s name and salary — and follow it down the ladder. At the external level it is a question about payroll_view(name, salary): two columns, one window. At the conceptual level those two columns live inside instructor(ID, name, dept_name, salary), and the request becomes a question about one tuple of a 4-column relation. At the internal level that tuple is a record in a file, found through the index on ID or found by scanning — the engine’s private choice. Illustration 1 makes the walk formal, and the algorithm block beneath it shows the engine’s own version of the same walk.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the ladder — one salary lookup, three descriptions',
    steps: [
      'Take a payroll screen that must display one employee’s name and salary. The screen is bound to payroll_view(name, salary) — the external description — and it cannot name a file, an index or a record layout: those words are not in its vocabulary.',
      'So, the engine consults the stored definition of payroll_view and finds it is a projection of instructor(ID, name, dept_name, salary) — the conceptual description, 4 columns, the logical whole. The screen’s two columns have been located inside a relation.',
      'Now, the rewritten query reaches the internal description: the tuples of instructor live as records in a file, with an index on ID beside them. The engine chooses a path — the index, or a scan of the file — and the choice is the internal level’s private business.',
      'Check what never happened: nobody rewrote the screen, nobody edited the relation’s definition, and the path choice was never reported upward. Each level did its own work, and two mappings carried the request between them.',
      'Hence one fact — a single employee’s salary — existed all along in three descriptions at once: 2 columns on a screen, one 4-column tuple in a relation, one record fetched by an index. The mappings, not the user, connect them.',
    ],
    answer: 'One database, three descriptions, two mappings — and the reader of any one level never sees the other two.',
  },
  {
    kind: 'algorithm',
    title: 'The schema-ladder lookup — how one screen query reaches the bytes',
    lines: [
      {
        code: 'lookup: the stored definition of view V',
        note: 'the query names payroll_view; nothing below is named yet',
      },
      {
        code: 'expand V over the conceptual tables it names',
        note: 'the external-to-conceptual mapping, one hop — a projection of instructor',
      },
      {
        code: 'rewrite the query over instructor (ID, name, dept_name, salary)',
        note: 'the screen’s columns are located inside the 4-column relation',
      },
      {
        code: 'choose a path: the index on ID, or a scan of the file',
        note: 'an internal-level decision, invisible above',
      },
      {
        code: 'fetch the records; project name and salary',
        note: 'bytes become tuples, and tuples become view rows',
      },
      {
        code: 'return the rows to the screen',
        note: 'the answer climbs the ladder wearing view clothes',
      },
    ],
    note: 'The walk is the architecture in motion: descriptions are consulted top-down, work is performed bottom-up, and every hop is a mapping the engine owns.',
  },
  {
    kind: 'para',
    text: 'Why exactly three levels, and not two, or five? Two levels — a user description welded to a storage description — is precisely the two-file world again: every physical reorganization would force a rewrite of every program, and every new user window would have to be cut into the one shared description. Five levels would multiply mappings without multiplying insulation: a fourth description squeezed between the conceptual and the internal would need two new mappings to earn the one absorption the existing mapping already provides. Three is the load-bearing minimum — enough to separate the three audiences that actually disagree, and few enough that every mapping has a job. The census that pins this lesson is therefore short: 3 levels, 2 mappings, 2 independences.',
  },
  {
    kind: 'para',
    text: 'Say plainly what sits between the levels, because the mappings are where the architecture earns its keep. The external-to-conceptual mapping says, for each view, which parts of the conceptual database the view shows and how: payroll_view is instructor projected to two of its four columns. The conceptual-to-internal mapping says, for each relation, where and how it is physically realized: instructor is these records, in this file, with this index on ID. Mappings are consulted downward whenever a question is asked, and regenerated whenever the level below changes. That regeneration is the entire mechanism of the next section’s two independences — an absorbed change is just a mapping quietly rebuilt.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The exam lens: levels and namings',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 syllabus lines name the ER model, relational algebra, SQL, normalization, transactions and concurrency control — and the three-schema architecture with its two data independences is a standing MCQ pair in exactly those papers. Expect both namings in the wild: external/conceptual/internal, and view/logical/physical. The trap arrives in the next section, and it is always the same trap: each independence is named for the level that changes, not for the level that is protected.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-db13-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG helpers — DLD slate palette, file-local (part B copy)          */
/* ------------------------------------------------------------------ */

function tx13b(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13b(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13b(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13b(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE ABSORPTION PANEL — two change events, two directions of absorption.
 * Left: a storage change rises from the internal level and is absorbed by
 * physical data independence. Right: a conceptual recombination rises and
 * is absorbed by logical data independence as the view layer is redefined.
 */
export function db13IndependencesSvg(): string {
  const p: string[] = []
  // Column headers
  p.push(tx13b(195, 30, 'a storage change · absorbed below', '#1e293b', 13.5, 700, 'middle', false))
  p.push(tx13b(585, 30, 'a schema change · absorbed above', '#1e293b', 13.5, 700, 'middle', false))
  // Left column — external box13b
  p.push(box13b(24, 44, 342, 84, '#2563eb', '#e2e8f0'))
  p.push(tx13b(36, 66, 'external — the views', '#2563eb', 12.5, 700))
  p.push(tx13b(36, 88, 'payroll_view (name, salary)', '#334155', 12))
  p.push(tx13b(36, 106, 'dept_view (name, dept_name)', '#334155', 12))
  p.push(tx13b(36, 124, 'unchanged', '#059669', 12, 700))
  // Left column — logical band, idle
  p.push(box13b(24, 136, 342, 48, '#94a3b8', 'none', 24, 'stroke-dasharray="6 4"'))
  p.push(tx13b(195, 166, 'logical data independence — idle today', '#94a3b8', 12, 400, 'middle', false))
  // Right column — external box13b
  p.push(box13b(414, 44, 342, 84, '#2563eb', '#e2e8f0'))
  p.push(tx13b(426, 66, 'external — the views', '#2563eb', 12.5, 700))
  p.push(tx13b(426, 88, 'payroll_view — REDEFINED over the join', '#d97706', 12, 700))
  p.push(tx13b(426, 106, 'dept_view — REDEFINED', '#d97706', 12, 700))
  p.push(tx13b(426, 124, 'screens unchanged', '#059669', 12, 700))
  // Right column — logical band, fired
  p.push(box13b(414, 136, 342, 48, '#7c3aed', '#7c3aed', 24, 'fill-opacity="0.1"'))
  p.push(tx13b(585, 157, 'LOGICAL DATA INDEPENDENCE', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13b(585, 177, 'the view layer absorbs it', '#334155', 12, 400, 'middle'))
  // Right column — rising change into the fired band
  p.push(arrow13b(480, 208, 480, 192, '#d97706', 2))
  p.push(ln13b(472, 186, 488, 186, '#dc2626', 2))
  p.push(tx13b(496, 206, 'the change rises · absorbed here', '#94a3b8', 12, 400, 'start', false))
  // Conceptual boxes
  p.push(box13b(24, 212, 342, 88, '#059669', '#e2e8f0'))
  p.push(tx13b(36, 234, 'conceptual — the logical whole', '#059669', 12.5, 700))
  p.push(tx13b(36, 256, 'instructor (ID, name, dept_name, salary)', '#334155', 12))
  p.push(tx13b(36, 276, 'unchanged — the reorganization never arrives', '#334155', 12))
  p.push(tx13b(36, 296, '0 definitions rewritten', '#059669', 12, 700))
  p.push(box13b(414, 212, 342, 88, '#d97706', '#e2e8f0'))
  p.push(tx13b(426, 234, 'conceptual — the logical whole', '#059669', 12.5, 700))
  p.push(tx13b(426, 256, 'instructor recombined:', '#d97706', 12.5, 700))
  p.push(tx13b(426, 276, 'instructor_core + instructor_pay', '#d97706', 12, 700))
  p.push(tx13b(426, 296, '2 relations where there was 1', '#334155', 12))
  // Band row 2 — left fired (physical), right idle
  p.push(box13b(24, 300, 342, 48, '#7c3aed', '#7c3aed', 24, 'fill-opacity="0.1"'))
  p.push(tx13b(195, 321, 'PHYSICAL DATA INDEPENDENCE', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13b(195, 341, 'absorbs the rising change', '#334155', 12, 400, 'middle'))
  p.push(box13b(414, 300, 342, 48, '#94a3b8', 'none', 24, 'stroke-dasharray="6 4"'))
  p.push(tx13b(585, 330, 'physical data independence — mapping regenerated', '#94a3b8', 12, 400, 'middle', false))
  // Left column — rising change into the fired band
  p.push(arrow13b(90, 372, 90, 356, '#d97706', 2))
  p.push(ln13b(82, 350, 98, 350, '#dc2626', 2))
  p.push(tx13b(106, 370, 'the change rises · absorbed here', '#94a3b8', 12, 400, 'start', false))
  // Internal boxes
  p.push(box13b(24, 376, 342, 92, '#64748b', '#e2e8f0'))
  p.push(tx13b(36, 398, 'internal — the physical files', '#64748b', 12.5, 700))
  p.push(tx13b(36, 420, '+ a new index on ID', '#d97706', 12.5, 700))
  p.push(tx13b(36, 440, 'the record file reorganized', '#d97706', 12))
  p.push(tx13b(36, 460, 'the only level touched', '#1e293b', 12))
  p.push(box13b(414, 376, 342, 92, '#64748b', '#e2e8f0'))
  p.push(tx13b(426, 398, 'internal — the physical files', '#64748b', 12.5, 700))
  p.push(tx13b(426, 420, 'storage re-laid for 2 relations', '#334155', 12))
  p.push(tx13b(426, 440, 'records, paths, index regenerated', '#334155', 12))
  p.push(tx13b(426, 460, 'consequence, not cause', '#1e293b', 12))
  // Verdicts and footer
  p.push(tx13b(195, 502, '0 views redefined · 0 screens rewritten', '#059669', 12.5, 700, 'middle', false))
  p.push(tx13b(585, 502, '2 views redefined · 0 screens rewritten', '#d97706', 12.5, 700, 'middle', false))
  p.push(tx13b(390, 536, 'both events are named for the level that changes — and each protects the level above it', '#334155', 12.5, 400, 'middle', false))
  return `<svg viewBox="0 0 780 556" role="img" aria-label="The absorption panel. Left: an internal storage change — a new index on ID and a reorganized record file — rises and is absorbed by physical data independence; the conceptual schema and the views are unchanged. Right: a conceptual recombination — instructor split into instructor_core and instructor_pay — rises and is absorbed by logical data independence; the 2 views are redefined and the screens stay unchanged."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part B: the two data independences                      */
/* ------------------------------------------------------------------ */

export const blocks13b: Block[] = [
  {
    kind: 'heading',
    text: 'The two data independences',
  },
  {
    kind: 'para',
    text: 'Set the ladder on the desk and ask the only engineering question it exists to answer: what happens when a description changes? Two kinds of change can arrive, one at each joint of the ladder, and the architecture promises a different protection for each. Physical data independence is the property that the internal schema may change without forcing any change in the conceptual schema. Logical data independence is the property that the conceptual schema may change without breaking the external views — the view layer absorbs the change, reissuing view definitions so that what the screens receive stays stable. Read the two definitions again and notice the grammar: each is named for the level that changes, and each protects the level above it. That direction is the whole content of the definitions, and losing it is the standard examination error.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two independences, pinned',
    text: 'Logical data independence — the conceptual schema changes without breaking the external views; the recombined relation is the standing example, and the view layer absorbs it. Physical data independence — the internal schema changes without breaking the conceptual schema; a new index and a reorganized file are the standing examples, and the conceptual-to-internal mapping absorbs them. One further phrasing you will meet in the literature: application programs are said to exhibit physical data independence when they do not depend on the physical schema — when they never mention storage, no rewrite is owed when storage changes.',
  },
  {
    kind: 'para',
    text: 'The word doing the work in both definitions is absorbs, and it is worth slowing down over. When the internal level changes, nothing above edits its descriptions: the conceptual-to-internal mapping is regenerated to point at the new storage, and the conceptual schema — instructor with its 4 columns — is untouched. When the conceptual level changes, the external views are redefined over the new shape, and the application screens above them are untouched. In both cases the change is real, the work is real, and the pain stops at a mapping. An absorbed change is not a denied change: the storage really was re-laid, the relation really was recombined. What the mapping denies is the propagation — the obligation of every other level to rewrite itself because one level moved.',
  },
  {
    kind: 'figure',
    caption: 'The absorption panel. Left: a storage change — a new index on ID, a reorganized record file — rises from the internal level and is absorbed by physical data independence; the conceptual schema and both views are unchanged, and the verdict is 0 views redefined, 0 screens rewritten. Right: a conceptual recombination — instructor split into instructor_core and instructor_pay — rises and is absorbed by logical data independence; the 2 views are redefined over the new shape while the screens stay unchanged.',
    svg: db13IndependencesSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the left-hand panel of the figure. The administrator adds a second index on ID, reorganizes the record file, perhaps changes how a field is encoded — all internal-level work, performed for performance, done in an afternoon. The conceptual schema has no index column, no file name and no encoding in it anywhere; there is literally nothing there to change. The external views stand one level further up, defined over the conceptual schema and not over its realization, so they are doubly safe. What was regenerated: one mapping, rebuilt by the engine. What was rewritten by hand: nothing. That is the everyday miracle of the architecture, and live databases perform it constantly — every index ever added for a slow query is this exact walk.',
  },
  {
    kind: 'para',
    text: 'Now walk the right-hand panel. A redesign arrives: instructor is recombined into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary) — perhaps for administrative reasons, perhaps as an early step of a normalization the design chapters will justify. The conceptual schema has genuinely changed shape: 2 relations where there was 1. Every view defined over the old shape must be reissued: payroll_view becomes the join of the 2 new relations projected back to (name, salary), and dept_view a projection of instructor_core — the join itself is the Mathematics shelf’s to formalize; here we need only the idea of matching rows on the shared ID. The screens above the views are untouched — unchanged code, unchanged columns. The recombination was absorbed by the view layer, which is exactly what logical data independence promises, and all it promises: the protection stops at the screens, not at the view definitions.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the insulation — two change tickets, one database',
    steps: [
      'Take two tickets on one database. Ticket A: add a second index on ID and reorganize the record file. Ticket B: recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary) — 2 relations where there was 1.',
      'So, ticket A is internal-level work only. The conceptual schema — instructor with its 4 columns — is untouched; the external views payroll_view and dept_view are untouched; the conceptual-to-internal mapping is regenerated to point at the new storage. Price: 0 rewrites above the internal level. That is physical data independence.',
      'Now, ticket B changes the conceptual schema — the logical whole has a new shape. The 2 views defined over instructor no longer resolve as written: payroll_view must be reissued as the join of the 2 new relations projected to (name, salary), and dept_view likewise over instructor_core. Price: 2 view definitions rewritten — and 0 application screens rewritten, because the view layer absorbed the recombination. That is logical data independence.',
      'Check the asymmetry in the ledger: ticket A costs internal work and nothing else; ticket B costs internal regeneration as a consequence, plus 2 redefinitions at the external level, plus design judgment — a recombination is engineering, not clerical work.',
      'Hence the census: physical independence fires everyday and costs little; logical independence fires rarely and costs a careful afternoon. Both are priced in rewrites, never in bytes.',
    ],
    answer: 'Ticket A: 0 rewrites above the internal level. Ticket B: 2 views redefined, 0 screens rewritten.',
  },
  {
    kind: 'table',
    caption: 'The two independences, contrasted by the census questions.',
    head: ['question', 'logical data independence', 'physical data independence'],
    rows: [
      ['which level changes?', 'the conceptual — the logical whole', 'the internal — the physical files'],
      ['which level is protected?', 'the external views', 'the conceptual schema'],
      ['typical trigger', 'a recombined relation', 'a new index, a reorganized file'],
      ['who absorbs the change?', 'the view layer, by reissuing definitions', 'the conceptual-to-internal mapping'],
      ['how often it fires', 'rarely — the spine is stable', 'everyday — the tuning routine'],
      ['what it costs above', '2 view redefinitions in our walk', '0 rewrites, 0 redefinitions'],
    ],
  },
  {
    kind: 'para',
    text: 'The table’s last two rows hide the deepest lesson: the two independences are not symmetric in cost, and the next section’s census is about that asymmetry. Physical independence is cheap because the internal schema has no clientele — no application reads it, no user sees it; it exists to be swapped, and one conceptual schema has many possible internal realizations, so exchanging one realization for another is routine. Logical independence is dear because the conceptual schema is the load-bearing wall: applications are written against it, so a recombined relation rewrites contracts even when the view layer catches most of the blow. The industry’s habits confess the same asymmetry — logical schemas have always been changed seldom and gravely, physical ones often and casually.',
  },
  {
    kind: 'para',
    text: 'The database administrator’s job description, as the reference literature writes it, names both halves of this section. The administrator creates the original database schema, and later alters the physical organization to reflect the changing needs of the organization or to improve performance. Read that as: authorized to change the physical at will, careful with the logical. The two independences were built for exactly that person — they make the everyday half of the job (a new index, a re-laid file) a private matter between the administrator and the engine, and they make the rare half (a redesign of the logical whole) a planned event whose blast radius the view layer contains.',
  },
  {
    kind: 'derivation',
    title: 'The transitivity of insulation',
    statement: 'If the external views are insulated from the conceptual schema, and the conceptual schema is insulated from the internal schema, then the external views are insulated from the internal schema.',
    steps: [
      {
        label: 'Take',
        explanation: 'take any external view V — payroll_view, say — and any internal-level change, such as dropping and rebuilding the index on ID.',
      },
      {
        label: 'So,',
        explanation: 'physical data independence holds: the conceptual schema instructor(ID, name, dept_name, salary) — the definition V is written against — is untouched by the rebuild.',
      },
      {
        label: 'Now,',
        explanation: 'because the conceptual schema is unchanged, the definition of V still resolves exactly as before; nothing in the external level owes a rewrite.',
      },
      {
        label: 'Check',
        explanation: 'the only artifact that changed is the conceptual-to-internal mapping, regenerated by the engine — and no view consults that mapping directly; views are defined over the conceptual schema only.',
      },
      {
        label: 'Hence',
        explanation: 'the internal change never reaches the view: insulation composes, shield behind shield.',
      },
    ],
    result: 'Hence an internal-level change is invisible at the screen — insulation composes: the external level sits behind two shields, and the conceptual sits behind one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The recitation trap',
    text: 'The memorized couplet “logical means the logical level changes, physical means the physical level changes” happens to be true and is still a trap, because the hard question does not ask which level changes — it asks which level is protected, or who absorbs, or which direction. Recite instead: internal → conceptual is physical; conceptual → external is logical; each is named for the mover and shields the level above. And in the strict definition, physical data independence protects the conceptual schema — the screens benefit only through the transitivity just derived, so an option that says “physical data independence protects the views” is a half-truth dressed as a definition.',
  },
  {
    kind: 'para',
    text: 'Two independences, two directions, two very different frequencies. Which one actually fires in a working week is not a coin flip — the census has a firm answer, and it opens the next section. Before that, fix the ledger from this one: the two definitions, their directions, the absorber in each case, and the transitivity dividend. The quiz and the exercises at the end of the lesson will bill you for all of them.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-db13-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG helpers — DLD slate palette, file-local (part C copy)          */
/* ------------------------------------------------------------------ */

function tx13c(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13c(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13c(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13c(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE LANGUAGE CENSUS — the two roles of one language. The DDL defines:
 * its create-table statement lands as metadata in the data dictionary.
 * The DML manipulates: select, insert, update, delete against the
 * instance. Both are parts of the single language SQL — chapter 3’s
 * subject.
 */
export function db13LanguageCensusSvg(): string {
  const p: string[] = []
  // Left panel — the defining role
  p.push(box13c(24, 44, 352, 336, '#2563eb', '#e2e8f0'))
  p.push(tx13c(40, 72, 'the defining role — DDL', '#2563eb', 13.5, 700))
  p.push(box13c(40, 88, 320, 64, '#94a3b8', 'none', 8, 'stroke-dasharray="5 4"'))
  p.push(tx13c(52, 112, 'create table instructor (', '#1e293b', 12.5))
  p.push(tx13c(52, 132, '  ID, name, dept_name, salary )', '#1e293b', 12.5))
  p.push(arrow13c(216, 154, 216, 180, '#d97706', 2))
  p.push(box13c(52, 184, 296, 84, '#7c3aed', '#7c3aed', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(68, 210, 'the data dictionary', '#7c3aed', 13, 700))
  p.push(tx13c(68, 232, 'metadata — data about data', '#334155', 12))
  p.push(tx13c(68, 252, 'the book of every definition', '#334155', 12))
  p.push(tx13c(40, 296, 'defines the schemas at every level:', '#64748b', 12))
  p.push(tx13c(40, 316, 'relations, columns, constraints', '#64748b', 12))
  p.push(tx13c(40, 336, 'its output is metadata — never rows', '#64748b', 12))
  p.push(tx13c(40, 356, 'consulted before any data is read', '#64748b', 12))
  // Right panel — the manipulating role
  p.push(box13c(404, 44, 352, 336, '#059669', '#e2e8f0'))
  p.push(tx13c(420, 72, 'the manipulating role — DML', '#059669', 13.5, 700))
  p.push(box13c(420, 92, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(495, 118, 'select — retrieve', '#1e293b', 12.5, 600, 'middle'))
  p.push(box13c(582, 92, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(657, 118, 'insert — add', '#1e293b', 12.5, 600, 'middle'))
  p.push(box13c(420, 146, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(495, 172, 'update — modify', '#1e293b', 12.5, 600, 'middle'))
  p.push(box13c(582, 146, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(657, 172, 'delete — remove', '#1e293b', 12.5, 600, 'middle'))
  p.push(arrow13c(580, 192, 580, 228, '#d97706', 2))
  p.push(box13c(420, 232, 316, 112, '#7c3aed', '#7c3aed', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(436, 258, 'the data — the instance', '#7c3aed', 13, 700))
  p.push(tx13c(436, 280, 'instructor: 4 tuples at t1', '#334155', 12))
  p.push(tx13c(436, 300, '5 tuples at t2 — the hire arrives', '#d97706', 12, 600))
  p.push(tx13c(436, 324, 'the instance changes · the schema holds', '#64748b', 12))
  p.push(tx13c(420, 370, 'the retrieval face is the query language', '#64748b', 12))
  // Footer band — one language
  p.push(box13c(24, 412, 732, 56, '#059669', '#059669', 28, 'fill-opacity="0.1"'))
  p.push(tx13c(390, 436, 'ONE LANGUAGE, TWO ROLES — SQL', '#059669', 13, 700, 'middle'))
  p.push(tx13c(390, 456, 'the DDL and the DML are parts of a single language · chapter 3 owns it', '#334155', 12, 400, 'middle'))
  return `<svg viewBox="0 0 780 496" role="img" aria-label="The language census: the DDL defines — its create-table statement for instructor lands as metadata in the data dictionary; the DML manipulates — select, insert, update and delete work the instance, which goes from 4 tuples at t1 to 5 at t2. The two roles are parts of one language, SQL, chapter 3’s subject."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/**
 * THE LADDER WALK (solution figure) — one screen query resolving through
 * the view definition, the conceptual relation, and the internal access
 * path, with the answer returning as view rows.
 */
export function db13LadderWalkSvg(): string {
  const p: string[] = []
  p.push(box13c(150, 24, 390, 88, '#2563eb', '#e2e8f0'))
  p.push(tx13c(166, 48, 'the screen asks', '#2563eb', 12.5, 700))
  p.push(tx13c(166, 70, 'payroll_view — the name and salary of one employee', '#334155', 12))
  p.push(tx13c(166, 92, 'the query names a view, never a file', '#64748b', 12))
  p.push(arrow13c(345, 112, 345, 136, '#d97706', 2))
  p.push(tx13c(352, 128, 'the view definition is consulted', '#94a3b8', 12, 400, 'start', false))
  p.push(box13c(150, 140, 390, 88, '#059669', '#e2e8f0'))
  p.push(tx13c(166, 164, 'rewritten over the relation', '#059669', 12.5, 700))
  p.push(tx13c(166, 186, 'instructor (ID, name, dept_name, salary)', '#334155', 12))
  p.push(tx13c(166, 208, 'a 4-column tuple is the target', '#64748b', 12))
  p.push(arrow13c(345, 228, 345, 252, '#d97706', 2))
  p.push(tx13c(352, 244, 'the conceptual → internal mapping', '#94a3b8', 12, 400, 'start', false))
  p.push(box13c(150, 256, 390, 88, '#64748b', '#e2e8f0'))
  p.push(tx13c(166, 280, 'an access path is chosen', '#64748b', 12.5, 700))
  p.push(tx13c(166, 302, 'the index on ID — or a scan of the file', '#334155', 12))
  p.push(tx13c(166, 324, 'records are fetched as bytes', '#334155', 12))
  p.push(arrow13c(580, 300, 580, 68, '#059669', 2))
  p.push(tx13c(592, 182, 'the answer returns', '#059669', 12, 400, 'start', false))
  p.push(tx13c(592, 200, 'as view rows', '#059669', 12, 400, 'start', false))
  p.push(box13c(150, 356, 390, 64, '#7c3aed', 'none', 10, 'stroke-dasharray="8 5"'))
  p.push(tx13c(345, 382, 'one fact, three descriptions', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13c(345, 404, 'view row · 4-column tuple · a record on disk', '#334155', 12, 400, 'middle'))
  return `<svg viewBox="0 0 780 444" role="img" aria-label="The ladder walk: the payroll screen query is resolved through the payroll_view definition, rewritten over the 4-column instructor relation, and answered by an index path at the internal level; the answer returns to the screen as view rows."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/**
 * THE TICKET DESK (solution figure) — five change tickets sorted into the
 * two independence bins, with the view redefinition shown as the
 * absorption the logical ticket costs.
 */
export function db13ShieldSvg(): string {
  const p: string[] = []
  const tk = (y: number, s: string) => {
    p.push(box13c(24, y, 280, 52, '#334155', 'none', 6))
    p.push(tx13c(164, y + 31, s, '#1e293b', 12, 400, 'middle', false))
  }
  tk(40, 'a — a new index on instructor.ID')
  tk(104, 'b — the record file reorganized')
  tk(168, 'd — the byte encoding of records changes')
  tk(232, 'c — instructor recombined into 2 relations')
  tk(296, 'e — the views redefined over the new shape')
  // Physical bin
  p.push(box13c(480, 48, 276, 148, '#2563eb', '#2563eb', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(618, 74, 'PHYSICAL', '#2563eb', 13, 700, 'middle'))
  p.push(tx13c(618, 96, 'the internal schema changes', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 116, 'the conceptual is protected', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 140, 'the everyday census — an index, a file', '#64748b', 12, 400, 'middle'))
  // Logical bin
  p.push(box13c(480, 258, 276, 148, '#7c3aed', '#7c3aed', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(618, 284, 'LOGICAL', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13c(618, 306, 'the conceptual schema changes', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 326, 'the external views are protected', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 350, 'the rarer census — a recombined relation', '#64748b', 12, 400, 'middle'))
  // Connectors
  p.push(arrow13c(304, 71, 474, 92, '#94a3b8', 1.6))
  p.push(arrow13c(304, 135, 474, 116, '#94a3b8', 1.6))
  p.push(arrow13c(304, 199, 474, 140, '#94a3b8', 1.6))
  p.push(arrow13c(304, 263, 474, 300, '#7c3aed', 1.6))
  p.push(arrow13c(304, 327, 474, 330, '#d97706', 1.6))
  // Drill strip
  p.push(box13c(24, 384, 732, 52, '#94a3b8', 'none', 26, 'stroke-dasharray="7 5"'))
  p.push(tx13c(390, 408, 'the drill: which level changes? which level must not notice?', '#334155', 12.5, 400, 'middle', false))
  p.push(tx13c(390, 428, 'internal → conceptual = physical · conceptual → external = logical', '#64748b', 12.5, 400, 'middle', false))
  return `<svg viewBox="0 0 780 452" role="img" aria-label="The ticket desk: tickets a, b and d — an index, a reorganized file, a changed byte encoding — land in the physical bin, where the internal schema changes and the conceptual is protected; ticket c, the recombination of instructor into 2 relations, lands in the logical bin, with ticket e, the view redefinition, as its absorption."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/**
 * THE VIEW-RECOMBINATION WALK (solution figure) — before: one relation
 * with the view above it; after: 2 relations, the view redefined over
 * their join, the screen unchanged. Logical data independence held.
 */
export function db13ViewRecombSvg(): string {
  const p: string[] = []
  // Before column
  p.push(tx13c(200, 30, 'before — one relation', '#334155', 13, 700, 'middle', false))
  p.push(box13c(60, 44, 280, 60, '#2563eb', '#e2e8f0'))
  p.push(tx13c(200, 68, 'the payroll screen', '#2563eb', 12.5, 700, 'middle'))
  p.push(tx13c(200, 88, 'shows name and salary', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(200, 104, 200, 122, '#d97706', 2))
  p.push(box13c(60, 126, 280, 60, '#2563eb', '#e2e8f0'))
  p.push(tx13c(200, 150, 'payroll_view (name, salary)', '#2563eb', 12.5, 700, 'middle'))
  p.push(tx13c(200, 170, 'a stored definition', '#64748b', 12, 400, 'middle'))
  p.push(arrow13c(200, 186, 200, 204, '#d97706', 2))
  p.push(box13c(60, 208, 280, 84, '#059669', '#e2e8f0'))
  p.push(tx13c(200, 232, 'instructor', '#059669', 13, 700, 'middle'))
  p.push(tx13c(200, 254, '(ID, name, dept_name, salary)', '#334155', 12, 400, 'middle'))
  p.push(tx13c(200, 276, '1 relation · 4 columns', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(200, 292, 200, 310, '#d97706', 2))
  p.push(box13c(60, 314, 280, 84, '#64748b', '#e2e8f0'))
  p.push(tx13c(200, 338, 'records · an index on ID', '#334155', 12, 400, 'middle'))
  p.push(tx13c(200, 358, 'one storage layout', '#334155', 12, 400, 'middle'))
  p.push(tx13c(200, 378, 'the internal realizes the conceptual', '#64748b', 12, 400, 'middle'))
  p.push(tx13c(200, 428, 'the screen asks · the view projects', '#94a3b8', 12, 400, 'middle', false))
  // After column
  p.push(tx13c(580, 30, 'after — the recombination', '#334155', 13, 700, 'middle', false))
  p.push(box13c(440, 44, 280, 60, '#2563eb', '#e2e8f0'))
  p.push(tx13c(580, 68, 'the payroll screen', '#2563eb', 12.5, 700, 'middle'))
  p.push(tx13c(580, 88, 'unchanged — same columns, same code', '#059669', 12, 400, 'middle'))
  p.push(arrow13c(580, 104, 580, 122, '#d97706', 2))
  p.push(box13c(440, 126, 280, 60, '#d97706', '#e2e8f0'))
  p.push(tx13c(580, 150, 'payroll_view — REDEFINED', '#d97706', 12.5, 700, 'middle'))
  p.push(tx13c(580, 170, 'the join of 2 relations, projected', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(580, 186, 580, 204, '#d97706', 2))
  p.push(box13c(440, 208, 280, 84, '#d97706', '#e2e8f0'))
  p.push(tx13c(580, 232, 'instructor_core + instructor_pay', '#d97706', 13, 700, 'middle'))
  p.push(tx13c(580, 254, '(ID, name, dept_name) · (ID, salary)', '#334155', 12, 400, 'middle'))
  p.push(tx13c(580, 276, '2 relations where there was 1', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(580, 292, 580, 310, '#d97706', 2))
  p.push(box13c(440, 314, 280, 84, '#64748b', '#e2e8f0'))
  p.push(tx13c(580, 338, 'storage re-laid for 2 relations', '#334155', 12, 400, 'middle'))
  p.push(tx13c(580, 358, 'paths and index regenerated', '#334155', 12, 400, 'middle'))
  p.push(tx13c(580, 378, 'consequence, not cause', '#64748b', 12, 400, 'middle'))
  p.push(tx13c(580, 428, '2 views redefined · 0 screens rewritten', '#d97706', 12.5, 700, 'middle', false))
  // Verdict band
  p.push(box13c(24, 456, 732, 56, '#7c3aed', '#7c3aed', 28, 'fill-opacity="0.1"'))
  p.push(tx13c(390, 480, 'LOGICAL DATA INDEPENDENCE HELD', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13c(390, 502, 'the conceptual changed shape · the view layer absorbed it · the screen never learned', '#334155', 12, 400, 'middle'))
  return `<svg viewBox="0 0 780 528" role="img" aria-label="The view-recombination walk: before, one instructor relation with payroll_view above it; after, instructor_core and instructor_pay — 2 relations — with payroll_view redefined over their join; the screen is unchanged, so logical data independence held."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part C: the direction census, the language census,     */
/* the close, the quiz and the exercises                                */
/* ------------------------------------------------------------------ */

export const blocks13c: Block[] = [
  {
    kind: 'heading',
    text: 'The direction census: which independence fires when',
  },
  {
    kind: 'para',
    text: 'Ask a working database which independence it exercised this month, and the answer is almost always the same one. Physical data independence is the everyday census entry: a new index for a query that grew slow, a file reorganized after the data doubled, an encoding swapped to save space — internal work, invisible above the conceptual waterline, priced in machine hours and done without ceremony. Logical data independence is the rarer entry: a recombined relation, a relation merged with another, a redesign of the logical whole. These are deliberated, scheduled and tested — the enterprise’s skeleton does not move on a Tuesday afternoon. The census is not a value judgment; both independences are genuine protections. It is a frequency report, and the frequency has a reason.',
  },
  {
    kind: 'para',
    text: 'The reason is the asymmetry the last section priced. Storage exists to be revisited — that is what storage tuning is — so the internal level is built to change, and the mapping that absorbs its changes is machinery the engine runs without asking anyone. The conceptual schema exists to be a contract — the description applications are written against — so changing it changes the contract, and the only mercy the architecture offers is that the view layer can catch most of the blow before it reaches the screens. The reference literature says it plainly: traditionally, logical schemas were changed infrequently, if at all. The habit is not superstition; it is the load-bearing-wall argument wearing a work calendar.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'a new index on instructor.ID — the internal changes, the conceptual is protected: physical',
      'the record file reorganized — physical again, the same direction, the same absorption below',
      'instructor recombined into instructor_core and instructor_pay — the conceptual changes, the external views are protected: logical',
      'the byte encoding of the records changed — physical, however exotic the encoding looks',
      'payroll_view reissued over the 2 new relations — not a third independence: the view-layer absorption that the logical ticket costs',
    ],
  },
  {
    kind: 'para',
    text: 'Read the list as a classification drill, because that is how the examination will bill it to you. Every ticket is one question asked twice: which level changes, and which level must not notice? The index, the reorganization and the encoding change the internal description only — physical, absorbed below, the conceptual never learning. The recombination changes the conceptual description — logical, absorbed above by the view layer. And the last bullet is not a third independence at all: it is the bill the recombination owes, the redefinition the view layer performs so that the screens never learn. Five tickets, two bins, no residue — and notice that the drill never once needed to ask what the data was about.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE and NET drill, boxed',
    text: 'The standing MCQ pair is physical versus logical data independence, and the options are engineered from the trap: swapped directions, swapped absorbers, “protects the views” half-truths. Two questions settle any item: which level changes? which level must not notice? Internal changes with the conceptual protected is physical; conceptual changes with the external protected is logical. A third tell is the trigger vocabulary — index, file, encoding, organization point to physical; relation, recombine, merge, split, schema redesign point to logical.',
  },
  {
    kind: 'heading',
    text: 'The language census: DDL and DML',
  },
  {
    kind: 'para',
    text: 'A database described three times must be defined and worked, and the languages do the defining and the working. The census is short. The data-definition language — the DDL — carries the defining role: it specifies the database schema and further properties of the data, at every level of the ladder. The data-manipulation language — the DML — carries the working role: it retrieves, inserts, deletes and modifies the data as organized by the data model. In practice the two are not separate languages at all; they are two roles of one database language — SQL — which is the subject of chapter 3 of this book and the language you will actually write. The census in one line: DDL defines, DML manipulates, and both live in SQL.',
  },
  {
    kind: 'para',
    text: 'What the DDL says, and where it lands. A DDL statement specifies structure — create table instructor with the columns ID, name, dept_name and salary is our standing example, one statement, 4 columns — and it also carries the database’s rules: the domain a column may draw its values from, the requirement that a dept_name actually name an existing department. The output of a DDL statement is not rows; it is metadata — data about data — and it lands in the data dictionary, the engine’s book of every definition, which the system consults before it reads or modifies any data. The dictionary is where the three schemas live once they are defined: the conceptual schema, the internal schema and every external view are all entries in the engine’s own book. The DDL, in other words, is the language the ladder itself is written in.',
  },
  {
    kind: 'figure',
    caption: 'The language census. The DDL defines: its create-table statement for instructor, 4 columns, lands as metadata in the data dictionary. The DML manipulates: select, insert, update and delete work the instance — 4 tuples at t1, 5 at t2 as the hire arrives — while the schema holds. The footer names the census’s punchline: the two roles are parts of one language, SQL, which chapter 3 owns.',
    svg: db13LanguageCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The DML’s verb set is the whole verb set of the data: retrieve, insert, modify, remove. The retrieval face of the DML is the query language — the two terms are used so interchangeably in the field that the distinction is nearly ceremonial, though strictly the query language is the retrieval portion only. DMLs divide by style. A procedural DML makes you say what you need and how to get it; a declarative — nonprocedural — DML makes you say only what you need, and the engine finds the how. SQL is declarative, and this is the ladder again wearing grammar: the what lives at the external and conceptual levels in your sentence, and the how — which index, which path, which order — is an internal-level decision made by the query processor, the engine component that Lesson 1.5 will open.',
  },
  {
    kind: 'table',
    caption: 'The DDL and the DML, censused side by side.',
    head: ['question', 'DDL — the defining role', 'DML — the manipulating role'],
    rows: [
      ['what it does', 'defines the schemas: relations, columns, constraints', 'works the data: retrieve, insert, modify, remove'],
      ['what it touches', 'the structure, at every level of the ladder', 'the instance — the values at a moment'],
      ['where the effect lands', 'the data dictionary, as metadata', 'the data files, as changed tuples'],
      ['a sample shape', 'create table instructor (ID, name, dept_name, salary)', 'select name, salary from payroll_view'],
      ['the contract it rides', 'a defined schema, stable for programs', 'the schema holds while the instance changes'],
    ],
  },
  {
    kind: 'para',
    text: 'Hold the two censuses together, because the examinations do. A line of DDL defines the ladder; a line of DML walks it. The create-table statement says what the logical whole is; select name, salary from payroll_view says what one window shows, and the engine — not you — descends to the records and the index to honor it. When chapter 3 teaches SQL properly, it will feel like one language doing two jobs, because it is one language doing two jobs; the census learned here is the map you carry into it. The chapter’s remaining moves are two: the data-model census of Lesson 1.4 — the relational spine this book is built on, and the enhanced families beyond it — and the engine map of Lesson 1.5, where the storage manager, the query processor and the transaction manager are met by name.',
  },
  {
    kind: 'heading',
    text: 'Independence as insulation: the through-line',
  },
  {
    kind: 'para',
    text: 'Step back and read the lesson as one sentence. A database is one collection of interrelated data, described three times — externally for each audience, conceptually for the whole enterprise, internally for the machine — with mappings between the descriptions that absorb change, so that the machine can be re-tuned without rewriting the enterprise, and the enterprise can be redesigned without rewriting the screens. Independence, in this book, always means insulation, and insulation is always somebody’s mapping doing quiet regeneration work. That is the through-line every later chapter hangs from: indexing re-lays the internal level and owes the conceptual nothing; normalization reshapes the conceptual level and leans on the view layer; the transaction machinery of the engine chapters lives below all three descriptions entirely.',
  },
  {
    kind: 'para',
    text: 'The opening chapter’s argument is now complete in outline. Files alone priced badly: redundancy, inconsistency, isolation. The database answer began with a contract — schema versus instance — and matured into an architecture: three levels, two mappings, two independences, one language with two roles. What remains of the opening chapter widens the frame rather than deepening it — Lesson 1.4 censuses the data-model families, and Lesson 1.5 opens the engine itself. Keep the ladder in hand; every one of those lessons is a rung on it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one-sentence chapter so far',
    text: 'A database is one collection of interrelated data, described externally for each user, conceptually for the enterprise and internally for the machine — with mappings between the descriptions that absorb change: the machine can be re-tuned without rewriting the enterprise, and the enterprise redesigned without rewriting the screens.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A database administrator reorganizes the way instructor records are laid out in the storage file and adds a new index on ID, touching nothing about the relation’s columns. Which level of the architecture changed?',
        options: [
          'The external level — the views were rewritten',
          'The conceptual level — the logical whole was redesigned',
          'The internal level — the physical files changed',
          'All three levels — a change at one level must propagate to every level',
          'None — an index belongs to no schema at all',
        ],
        answer: 2,
        explain: 'The reorganization and the index live entirely at the internal level: record layouts, storage files, indexes and access paths are the internal schema’s content, so option 2 is right. Option 0 fails because no view definition was touched — payroll_view and dept_view are exactly as they were. Option 1 fails because instructor still has its 4 columns; the logical whole is the same description as before. Option 3 fails on the architecture’s whole point: changes do not propagate upward — preventing that propagation is precisely what the mappings are for. Option 4 fails because an index is very much part of a schema, namely the internal one; “not in the conceptual schema” was being confused with “in no schema at all.”',
      },
      {
        q: 'Logical data independence is the guarantee that …',
        options: [
          'the external views survive changes in the conceptual schema',
          'the conceptual schema survives changes in the external views',
          'the internal schema survives changes in the conceptual schema',
          'the conceptual schema survives changes in the internal schema',
          'the external views survive changes in the internal schema',
        ],
        answer: 0,
        explain: 'The pinned definition: logical data independence means the conceptual schema changes without breaking the external views — so option 0 is right. Option 1 reverses the direction: views are defined over the conceptual schema, so a change confined to the views has nothing below it to protect. Option 2 names a protection that does not exist; when the conceptual schema changes, the internal level follows — storage is re-laid — it is not shielded. Option 3 is the definition of physical data independence, the classic swap the MCQ trades on. Option 4 is true in practice but only as the transitivity dividend of physical independence — the external views sit behind two shields — so it describes a consequence, not the definition being asked for.',
      },
      {
        q: 'A ticket arrives: recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary), and reissue the views over the new shape. Which independence is exercised, and which layer absorbs the change?',
        options: [
          'Physical data independence — the internal layer absorbs it',
          'No independence applies — a recombination is a data change, not a schema change',
          'Physical data independence — the conceptual layer absorbs it',
          'Logical data independence — the view layer absorbs it',
          'Logical data independence — the internal layer absorbs it',
        ],
        answer: 3,
        explain: 'Recombination reshapes the conceptual schema — the logical whole now has 2 relations where there was 1 — and the views are reissued so the screens never notice: logical data independence, absorbed by the view layer, which is option 3. Option 0 misfiles a conceptual change as internal work; internal changes are an index, an encoding, a reorganized file. Option 1 is wrong twice: a recombination is a schema change — the shape of what is stored has changed — and independences exist precisely to govern schema changes. Option 2 has the right label “physical” for the wrong event: physical independence protects the conceptual schema from internal changes, and here the conceptual schema is the thing doing the changing. Option 4 names the independence correctly but the absorber wrongly — the internal level is re-laid as a consequence and absorbs nothing; the view layer is where the recombination is caught.',
      },
      {
        q: 'The statement create table instructor (ID, name, dept_name, salary) executes. Where does the effect of this DDL statement land?',
        options: [
          'In the data files, beside the existing tuples',
          'In the index on ID',
          'In an external view definition',
          'In the buffer, staged for the next query',
          'In the data dictionary, as metadata',
        ],
        answer: 4,
        explain: 'DDL output is definitions, not data — metadata, data about data — recorded in the data dictionary, the engine’s book of every definition consulted before any data is read: option 4. Option 0 confuses the defining role with the manipulating role; the data files hold the instance, tuples that arrive later through the DML. Option 1 mistakes a consequence for the destination — an index on ID may later be built, but that is not where the definition lands. Option 2 gets the level wrong: views are themselves definitions stored in the dictionary, and a table definition does not land in a view. Option 3’s buffer is a staging area for data pages moving between disk and memory — the wrong shelf entirely for a definition.',
      },
      {
        q: 'Which ticket belongs to the everyday census of data independence — the one a working administrator performs routinely?',
        options: [
          'A recombined relation, absorbed by redefined views',
          'A new index on instructor.ID, invisible to the conceptual schema',
          'A rewritten view definition over an unchanged conceptual schema',
          'A brand-new view granted to a department office',
          'A change to the payroll screen’s displayed columns',
        ],
        answer: 1,
        explain: 'The direction census: physical independence is the everyday one — indexes are added, files reorganized and encodings swapped, all below the conceptual waterline — so option 1 is right. Option 0 is the rarer census entry: recombining a relation reshapes the enterprise’s logical skeleton and is deliberated, not routine. Option 2 is external housekeeping — editing a view over an unchanged conceptual schema protects nothing below and changes nothing below. Option 3 is a new definition at the external level — a window granted, not a change absorbed by a mapping. Option 4 is application work at the screen; it sits above the external schema and the architecture does not even classify it.',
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
            q: 'Walk the ladder for one lookup. The payroll screen must display the name and salary of one employee. Name the description consulted at each level, say who performs each mapping, and identify what the engine chooses without telling anyone.',
            solution: [
              'Take the screen request: the name and salary of one employee. The request is written against payroll_view(name, salary) — the external description — and the screen has no words for files, indexes or record layouts.',
              'So, the engine consults the stored definition of payroll_view and finds it is a projection of instructor(ID, name, dept_name, salary) — the conceptual description. This is the external-to-conceptual mapping, performed by the engine, not by the user.',
              'Now, the rewritten query descends to the internal description: the tuples of instructor live as records in a file with an index on ID beside them. The engine chooses a path — the index, or a scan of the file — and that choice is internal-level business, reported to nobody above.',
              'Check the return trip: bytes become tuples, the tuples are projected to the 2 columns of the view, and the answer reaches the screen wearing view clothes — name and salary only.',
              'Hence the walk used three descriptions and two mappings, and every mapping was the engine’s work: the user described what was wanted, never how it was stored.',
            ],
            answer: 'The screen binds to a view (external); the view resolves onto the 4-column relation (conceptual); the relation resolves onto records and an index (internal); the engine performs both mappings and owns the path choice alone.',
            figures: [
              {
                caption: 'The ladder walk for this lookup: the query resolves through payroll_view, is rewritten over the 4-column instructor relation, and is answered by an index path at the internal level; the answer returns as view rows.',
                svg: db13LadderWalkSvg(),
              },
            ],
          },
          {
            q: 'A colleague inspects the system and reports: “a payroll screen, a payroll table, a payroll file — three databases.” Correct the census: how many databases are there, what are the three items, and at which levels do they live?',
            solution: [
              'Take the reported items one at a time: a screen, a table, a file. None of them is a database; a database is the collection of interrelated data itself, of which the firm keeps exactly 1.',
              'So, the three items are three descriptions of that one database, at the three census levels: the screen is served by a view — the external level; the table is a relation of the conceptual schema — the conceptual level; the file is a storage realization — the internal level.',
              'Now, count the mappings that connect them: 2 — the external-to-conceptual mapping and the conceptual-to-internal mapping. These mappings, not any copy of the data, are what make the three descriptions one system.',
              'Check against the architecture census: 3 levels, 2 mappings, 2 independences — and 1 database. The colleague counted descriptions and called each one a database.',
              'Hence the correction: 1 database, 3 descriptions, 2 mappings — the screen and the file never meet directly; the table is where they are introduced.',
            ],
            answer: 'One database; the three items are descriptions at the external, conceptual and internal levels; the levels are joined by 2 mappings.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The ticket desk. Five tickets arrive on one database: (a) add a second index on ID; (b) reorganize the record file; (c) recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary); (d) change the byte encoding of the records; (e) reissue the views over the new shape. Classify each ticket as physical or logical, and name the absorbing layer for each.',
            solution: [
              'Take the drill question for every ticket: which level changes, and which level must not notice?',
              'So, tickets (a), (b) and (d) change only the internal description — an index, a file organization and an encoding are internal-schema content — so all three are physical: the conceptual-to-internal mapping is regenerated, and the conceptual schema never learns.',
              'Now, ticket (c) recombines instructor into 2 relations: the conceptual schema itself changes shape, so (c) is logical — the external views must be protected from breaking.',
              'Check ticket (e): reissuing the views over the new shape is not a third independence; it is the absorption that logical independence costs — the view layer absorbs ticket (c) so the screens never learn.',
              'Hence the sort: (a), (b) and (d) are physical, absorbed below by the mapping; (c) is logical, absorbed above by the view layer, with (e) as the bill it pays.',
            ],
            answer: 'Physical: (a), (b), (d) — internal changes, conceptual protected. Logical: (c) — a conceptual change, external protected, absorbed by the view layer through (e).',
            figures: [
              {
                caption: 'The ticket desk: a, b and d land in the physical bin — internal changes with the conceptual protected; c lands in the logical bin — a conceptual recombination — with e as its view-layer absorption.',
                svg: db13ShieldSvg(),
              },
            ],
          },
          {
            q: 'The transitivity bill. An index on ID is dropped and rebuilt with a different structure. Show that the payroll screen is unaffected by walking the two shields, and count every definition that changes.',
            solution: [
              'Take the event precisely: the old index is dropped and a new one, differently structured, is built. Both acts are internal-level work; nothing about the relation changes.',
              'So, the first shield — physical data independence — absorbs it: the conceptual schema instructor(ID, name, dept_name, salary) is untouched, and the conceptual-to-internal mapping is regenerated to point at the new structure.',
              'Now, the second shield: the views payroll_view and dept_view are defined over the conceptual schema, and the conceptual schema did not change — so neither view definition owes a rewrite.',
              'Check the count of changed definitions: conceptual — 0; external — 0; changed mappings — 1, regenerated by the engine.',
              'Hence the payroll screen is unaffected twice over: insulation composes, and the internal change never reaches the view. This is the transitivity dividend of the two independences.',
            ],
            answer: '0 conceptual definitions changed, 0 external definitions changed, 1 mapping regenerated — the screen never notices.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The view-recombination walk. The firm recombines instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary). Walk the change up the ladder: what is redefined, what is regenerated, what never notices — and price the event in rewrites.',
            solution: [
              'Take the recombination: instructor becomes instructor_core and instructor_pay — the conceptual schema now has 2 relations where it had 1, and the logical whole has changed shape.',
              'So, the 2 views over the old shape stop resolving as written: payroll_view must be reissued as the join of the 2 relations projected to (name, salary), and dept_view as a projection of instructor_core.',
              'Now, the internal level follows as a consequence, not a cause: storage is re-laid for 2 relations — records, paths and the index on ID regenerated — and the conceptual-to-internal mapping is rebuilt.',
              'Check what never notices: the payroll screen still shows name and salary, with unchanged code and unchanged columns; the department screen likewise.',
              'Hence logical data independence held, and its price: 2 view definitions rewritten, 0 application screens rewritten — the recombination was absorbed by the view layer, exactly as the census promises.',
            ],
            answer: 'Redefined: the 2 views. Regenerated: the internal storage and its mapping. Untouched: the screens — 2 redefinitions, 0 rewrites.',
            figures: [
              {
                caption: 'The view-recombination walk: before — one relation with payroll_view above it; after — 2 relations, payroll_view redefined over their join, the screen unchanged; logical data independence held.',
                svg: db13ViewRecombSvg(),
              },
            ],
          },
          {
            q: 'The language census, applied. Classify each statement as DDL or DML, and say where its effect lands: (a) create table instructor (ID, name, dept_name, salary); (b) select the names and salaries shown by payroll_view; (c) insert the new hire’s tuple — the fifth; (d) update one instructor’s salary; (e) delete a departed instructor’s tuple.',
            solution: [
              'Take the census question for each statement: does it define structure — the DDL’s role — or manipulate content — the DML’s role?',
              'So, statement (a), the create-table statement with its 4 columns, defines structure: DDL, and its output is metadata that lands in the data dictionary.',
              'Now, statements (b) through (e) all work the content — (b) retrieves, (c) inserts, (d) modifies, (e) deletes: each is DML, and each effect lands in the data files as a changed instance.',
              'Check the instance census from Lesson 1.2: 4 tuples at t1, 5 at t2 — the hire that statement (c) inserts is precisely the fifth row.',
              'Hence the count: 1 DDL statement whose effect is a definition, and 4 DML statements whose effects are tuples — define versus manipulate, the whole census in five lines.',
            ],
            answer: 'DDL: (a) — metadata into the data dictionary. DML: (b), (c), (d), (e) — retrieve, insert, modify and delete against the instance.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-db14-a.ts
// ---------------------------------------------------------------------------

function db14ModelTreeSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const leafX: number[] = [20, 168, 316, 464, 612]
  const names: string[] = ['TEMPORAL', 'MULTIMEDIA', 'DEDUCTIVE', 'MOBILE', 'SPATIAL / GIS']
  const laws: string[] = ['time-stamped facts', 'the blob ground', 'rules + facts', 'data on the move', 'geometry as data']
  let leaves = ''
  for (let i = 0; i < 5; i++) {
    const cx = leafX[i] + 64
    leaves += `<rect x="${leafX[i]}" y="48" width="128" height="52" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`
    leaves += `<line x1="${cx}" y1="100" x2="380" y2="186" stroke="#d97706" stroke-width="1.5"/>`
    leaves += `<text x="${cx}" y="70" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>${names[i]}</text>`
    leaves += `<text x="${cx}" y="89" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${laws[i]}</text>`
  }
  return `<svg viewBox="0 0 760 450" role="img" aria-label="The model tree: a relational trunk rooted in the hierarchical and network ancestors, with five enhanced branches — temporal, multimedia, deductive, mobile and spatial or GIS, each with its one-line law." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE MODEL TREE — one spine, five grafts</text>
  ${leaves}
  <rect x="280" y="190" width="200" height="150" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="380" y="246" text-anchor="middle" font-size="14" font-weight="600" fill="#2563eb" ${halo}>RELATIONAL</text>
  <text x="380" y="268" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the spine of this book</text>
  <text x="380" y="288" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>relations · attributes · tuples</text>
  <text x="380" y="312" text-anchor="middle" font-size="12" font-weight="600" fill="#7c3aed" ${halo}>the census: 5 branches</text>
  <line x1="150" y1="340" x2="610" y2="340" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="350" y1="340" x2="270" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <line x1="410" y1="340" x2="490" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <rect x="170" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="390" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="270" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>hierarchical — an ancestor</text>
  <text x="490" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>network — an ancestor</text>
  <text x="380" y="434" text-anchor="middle" font-size="12" fill="#94a3b8">the ancestors root the trunk; the enhanced families graft above the tables</text>
</svg>`
}

export const blocks14a: Block[] = [
  {
    kind: 'heading',
    text: 'The Spine Is Not the Tree',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2 closed its census of data models with four record-based families: the relational model as the spine, the network and hierarchical models as the disk-era ancestors, and the object-based family that carried programming objects into the record world. That census was honest but deliberately partial, because it counted only the families that shape data in the same fundamental way — as fixed-format records gathered into tables, networks or trees, each answering the same three questions: what is stored, how the pieces relate, and which constraints hold. Within that inner contest the relational model won, and Lesson 1.2 said so without ceremony: a vast majority of deployed database systems stand on it today. This book will spend most of its pages earning that sentence, because the examiner’s ledger — the ER model, relational algebra, SQL, normalization, transactions and concurrency control of GATE CSE Section 9 — is almost entirely spine work.',
  },
  {
    kind: 'para',
    text: 'Yet the spine is not the whole tree, and pretending otherwise would be this course’s first dishonesty. Walk through a modern enterprise and the data has grown features the plain table never promised: facts that were true only for a while and must now be interrogated about their own past; values far bulkier than any row, such as a recorded lecture or a scanned form; conclusions that follow from stored facts by rule rather than by lookup; clients that drop off the network in a tunnel and reconcile their edits later; and geometry, where near and far must be computed rather than guessed from an address string. Database research answered each of these pressures with a family of its own, and the families multiplied because the pressures did not cancel one another — a single hospital system may need three of them at once. This lesson takes the full census of what the field calls the enhanced data models, and it takes it the way an examiner reads a syllabus: by name, and by the one-line law each family answers for.',
  },
  {
    kind: 'para',
    text: 'The route is short and strict. First, the five families themselves — temporal, multimedia, deductive, mobile and spatial — each defined at first use and each priced against the spine by the same question: what does this family make first-class that the plain table handles badly? Second, the cross-references declared: which neighbor book on the CS shelf owns which arc, under the no-duplication contract that keeps this book honest about its own boundary. Third, the history echo — how the ancestors, Codd’s relational turn and the NoSQL generation led, in that order, to exactly this census. Throughout, the examination lens stays live: the model families are standing identification questions in GATE CSE Section 9 and UGC NET Unit 4, and this lesson reads them the way those papers write them.',
  },
  {
    kind: 'heading',
    text: 'The Enhanced Census: Five Families Beyond the Tables',
  },
  {
    kind: 'para',
    text: 'An enhanced data model keeps the record world’s habit — a collection of conceptual tools for describing data, relationships, semantics and constraints — but promotes one dimension the plain table holds only awkwardly, such as time, bulk, inference, motion or geometry, to a first-class citizen with its own types and its own query forms. The census is engine-checked at exactly five families, and the figure below draws it as a tree because that is what the field has become: one relational trunk, rooted in the hierarchical and network ancestors, carrying five grafts above the tables. Nothing in the drawing claims the trunk is obsolete — quite the opposite, for every graft assumes the trunk and expects to be served by it. Read the tree once from root to crown and you hold this entire lesson in a single image.',
  },
  {
    kind: 'figure',
    caption: 'The model tree. The relational trunk — the spine of this book — stands on the two ancestors named in Lesson 1.2, hierarchical and network, while five enhanced branches graft above the tables: temporal, multimedia, deductive, mobile and spatial / GIS, each carrying its one-line law. The object-based family of Lesson 1.2’s four-family census also grafts here in practice; the drawing keeps to the five enhanced families so the census stays sharp.',
    svg: db14ModelTreeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the tree',
    steps: [
      'Take the drawing exactly as it stands: one trunk labeled RELATIONAL — the spine of this book — standing on the disk-era ground, with two gray roots below it labeled hierarchical and network, the ancestors named in Lesson 1.2’s four-family census.',
      'So, count the grafts above the trunk: five branches — temporal, multimedia, deductive, mobile and spatial / GIS — each wearing its one-line law: time-stamped facts, the blob ground, rules + facts, data on the move, geometry as data.',
      'Now, check the arithmetic of the drawing against the chapter’s censuses: the trunk plus its two drawn roots are 3 of Lesson 1.2’s 4 record-based families, with object-based the fourth — left off this drawing so the enhanced census stands alone — and the 5 branches are Lesson 1.4’s enhanced census.',
      'Check, again, that no branch claims to replace the trunk: each graft extends the tables — a timestamp is a column with a clock attached, a blob is a value with bulk, a rule is a table plus logic, a mobile client is a client, a geometry is a typed value.',
      'Hence the reading habit the examiner expects: given a scenario, name the family — that one-mark identification is the standing boundary question this lesson trains.',
    ],
    answer: 'The tree holds 1 trunk, 2 ancestors and 5 enhanced branches; the census is 5 families, and the identification habit — question first, family second — is the point.',
  },
  {
    kind: 'para',
    text: 'The first graft interrogates the snapshot itself. Recall the instructor relation of Lesson 1.2 — instructor(ID, name, dept_name, salary), four columns — whose instance held 4 rows at time t1 and 5 rows at t2 after one hire. That pair of moments was the chapter’s first proof that the instance changes while the schema holds. But notice what the pair quietly hides: at t2, the t1 instance is simply gone. Unless someone exported it, the four-row world is no longer a question the database can answer, and an enterprise that must reply to a question about what it believed in March with a shrug is an enterprise keeping its history in spreadsheets. The temporal family exists because snapshots are not enough.',
  },
  {
    kind: 'para',
    text: 'The temporal family’s one-line law: facts wear timestamps, because the truth itself has a history. A temporal data model stores time-stamped facts, and it separates two clocks that plain tables blur together. Valid time is the period during which a fact was true in the world — when the employee actually lived at the address. Transaction time is the period during which the database system itself held the fact on record — when the system stored the change. The two clocks are independent by nature: the world moves when it moves, and the record catches up when it catches up, and an honest model refuses to pretend otherwise.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two times, defined',
    text: 'Valid time — the period during which a fact is true in the enterprise’s world. Transaction time — the period during which the database system has the fact on record. When a fact is recorded the moment it becomes true, the two clocks align; when it is recorded late, corrected late or backdated, they separate, and only a model storing both can say which is which. A bitemporal model keeps both times on every fact; an AS OF query asks what the record believed at a chosen moment.',
  },
  {
    kind: 'para',
    text: 'Plain tables forget — that is this family’s indictment of the snapshot. When the payroll system of Lesson 1.1 ran its UPDATE after an employee moved, the old address did not retire into an archive; it died in place, overwritten by the new value. Lesson 1.1 priced that walk as a consistency problem: the address column rode both payroll.txt and benefits.txt — 12 rows across 2 files for 6 employees, with d = 2 — and one missed copy left the files disagreeing. The temporal family prices the same walk differently: even a flawless, instant, single-copy update destroys history, because the row after the UPDATE no longer testifies to the world before it. Redundancy was a storage disease; snapshot-only storage is a memory disease, and no amount of normalization cures a memory disease. The cure is a model in which the old fact survives its own update.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The two times',
    steps: [
      'Take the facts of our own walk, with their clocks attached: Meera lived at 12 Rose Lane from January, she actually moved to 47 Canal Street on 1 March, and the payroll system learned of the move and ran its UPDATE on 9 March.',
      'So, place the new fact on both clocks: its valid time begins on 1 March, the world’s moment, while its transaction time begins on 9 March, the system’s moment — the two beginnings sit $9 - 1 = 8$ days apart, and that gap is the blind week.',
      'Now, ask the plain table the two questions: on 5 March it still answers 12 Rose Lane — stale about the world, but honest about the record; on 12 March it answers 47 Canal Street, and it has already forgotten that 12 Rose Lane was ever true, because the UPDATE killed the old row.',
      'Check, with the bitemporal model in hand: the old fact keeps valid time from January to 1 March with transaction time running from mid-January; the new fact keeps valid time from 1 March with transaction time from 9 March; and the blind week — the world moved first, the record caught up later — becomes a drawn, inspectable region rather than an embarrassment.',
      'Hence the family’s query forms: asking what was true on 1 March is a valid-time cut; asking what we believed on 10 April — the AS OF question — is a transaction-time cut; only a model that kept both clocks can answer the second one truthfully.',
    ],
    answer: 'Valid time from 1 March, transaction time from 9 March, an 8-day blind week, and an old fact that survives its own update — that is the temporal contract.',
  },
  {
    kind: 'para',
    text: 'This is the family that banks, hospitals and tax authorities reach for, because their pasts are legally interrogable: an account’s balance history, a drug-allergy state that changed twice in a week, a filing amended after submission — each is a fact whose past must remain a first-class query. The bitemporal plane makes the interrogation geometric: valid time runs along one axis, transaction time along the other, and every fact becomes a region whose edges are the moments at which the world and the record each moved — Exercise 3 draws exactly that panel. And the division of labor keeps our book honest: time-stamped facts as a model question are ours, here and in the transactions chapters; the physical machinery of keeping old versions alive at scale is engine work, Lesson 1.5’s ground; the deep theory of time in databases belongs to the research literature this chapter can only point toward.',
  },
  {
    kind: 'para',
    text: 'The second graft answers bulk. The multimedia family’s one-line law: values may be bulkier than rows — the blob ground. A blob, a binary large object, is a long sequence of bytes that the database stores and retrieves faithfully but does not interpret: an image, an audio track, a recorded lecture, a scan of a signed contract. The relational grain was built for short, typed, comparable values — an ID, a name, a dept_name, a salary — and its query language shines precisely because values are small enough to compare, join and aggregate. A lecture recording is none of those things: it is enormous, opaque to the algebra, and wanted whole or as a stream, almost never inside a comparison.',
  },
  {
    kind: 'para',
    text: 'Our own campus archive makes the division of labor visible. The catalog row for a captured lecture is pure spine — title, date, instructor ID, duration — small typed columns, perfectly normalizable, queryable to produce every lecture by one instructor. The recording itself lives on the blob ground: one enormous value referenced by that row, fetched and streamed rather than selected and joined. The engine must therefore grow abilities that Lesson 1.5 will census — large-object storage, buffered streaming, deduplicated versioning — while the model’s contribution is honest typing: the row says what the blob is, who owns it and how long it runs, so the catalog stays relational even when the payload refuses to be. The 2000s made this family ordinary: the types of stored data evolved rapidly in that decade, and the engines followed the data.',
  },
  {
    kind: 'para',
    text: 'Notice what the blob ground does not promise: interpretation. The database can find the row, fetch the bytes and stream them, but it cannot watch the lecture — the catalog says the recording runs an hour on index structures, and the engine believes the catalog the way a librarian believes a card. That restraint is the family’s law, not its failure: the moment a system claims to search inside the video, it has left multimedia for information retrieval, a neighboring science with its own shelf. The census draws lines precisely so that each family can be named, and the line here runs between carrying a value and understanding it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census habit',
    text: 'Every family in this lesson is priced the same way: name the question the plain table answers badly, and the family is whatever makes that question first-class. Temporal — what was true then, and when did we know it? Multimedia — store and stream the bytes, but keep the catalog clean. Deductive — what follows from what we hold? Mobile — what happens offline, and who wins at reconcile? Spatial — what is near, far, inside, intersecting? Five questions, five grafts, one trunk. That habit — question first, family second — is exactly how the examiner writes the identification item.',
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-db14-b.ts
// ---------------------------------------------------------------------------

function db14ShelfMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  return `<svg viewBox="0 0 780 470" role="img" aria-label="The shelf map: this book, the relational spine, at the center, with four declared arcs pointing to the neighbor books — the distributed echo to Distributed Systems, the XML and internet arc to Big Data Engineering, the post-relational scale-out to Big Data, and the deductive logic ground to the Mathematics shelf." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE SHELF MAP — the no-duplication contract</text>
  <rect x="40" y="60" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="145" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Distributed Systems</text>
  <text x="145" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>replicas · partitions</text>
  <text x="145" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the consistency questions</text>
  <rect x="530" y="60" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="635" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Big Data Engineering</text>
  <text x="635" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>XML · JSON · exchange</text>
  <text x="635" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the internet arc</text>
  <rect x="40" y="340" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="145" y="366" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Big Data</text>
  <text x="145" y="386" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the post-relational scale-out</text>
  <text x="145" y="404" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>key-value · graph · column</text>
  <rect x="530" y="340" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="635" y="366" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>the Mathematics shelf</text>
  <text x="635" y="386" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the logic ground</text>
  <text x="635" y="404" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>rules · recursion · fixpoints</text>
  <rect x="280" y="190" width="220" height="110" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="390" y="212" text-anchor="middle" font-size="13" font-weight="600" fill="#2563eb" ${halo}>THIS BOOK</text>
  <text x="390" y="232" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the relational spine</text>
  <text x="390" y="250" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>ER · algebra · SQL</text>
  <text x="390" y="268" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>normalization · transactions</text>
  <text x="390" y="286" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>concurrency control</text>
  <line x1="302" y1="196" x2="252" y2="102" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="250,100 251.1,110.8 258.5,106.8" fill="#d97706"/>
  <line x1="478" y1="196" x2="528" y2="102" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="530,100 521.5,106.8 528.9,110.8" fill="#d97706"/>
  <line x1="302" y1="296" x2="252" y2="336" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="250,340 260.4,336.7 255,330.3" fill="#d97706"/>
  <line x1="478" y1="296" x2="528" y2="336" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="530,340 525.1,330.3 519.7,336.7" fill="#d97706"/>
  <text x="276" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the distributed echo</text>
  <text x="504" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the XML / internet arc</text>
  <text x="276" y="322" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the post-relational scale-out</text>
  <text x="504" y="322" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the logic ground (deductive)</text>
  <text x="390" y="452" text-anchor="middle" font-size="12" fill="#64748b">declare the arc here · build it there · never twice</text>
</svg>`
}

export const blocks14b: Block[] = [
  {
    kind: 'para',
    text: 'The third graft stores logic beside data. The deductive family’s one-line law: rules + facts. A deductive data model holds base facts — stored rows, exactly the spine’s own material — and rules that derive new facts from old ones, so that the answer to a query can be a conclusion rather than a lookup. The classic notation gives every rule a head and a body: whenever the body’s facts hold, the head holds too, and the engine — not the programmer — does the chasing. In our own advising example the body chains two advising facts and the head asserts the advising line across them:',
  },
  {
    kind: 'equation',
    latex: '\\mathrm{line}(X, Z) \\;\\leftarrow\\; \\mathrm{advised}(X, Y) \\,\\wedge\\, \\mathrm{advised}(Y, Z)',
    note: 'Read it as: for every X, Y and Z, if X advised Y and Y advised Z, then X stands in the advising line to Z. The head is the derived fact; the body is its condition; the rule lives in the database beside the base facts, and heads appear whenever bodies hold.',
  },
  {
    kind: 'para',
    text: 'Now run it on our own ground. Store three base facts — advised(Meera, Arjun), advised(Arjun, Beena) and advised(Beena, Cyrus) — and the rule derives two facts that no table holds: line(Meera, Beena) and line(Arjun, Cyrus). Nothing was typed twice; the conclusions were never stored at all, only earned. When a fourth advising fact arrives — say advised(Cyrus, Devi) — the derived answer grows from 2 facts to 3 without any human re-entering a conclusion, and that is the entire point of rules beside facts: the base stays small and honest, and the consequences follow mechanically.',
  },
  {
    kind: 'para',
    text: 'There is a design dial here that examiners like to turn. A derived fact can be recomputed on every query — pure derivation, always consistent with the rules, sometimes expensive — or materialized into a stored table — fast to read, but it must be re-derived whenever a base fact changes, and a materialized conclusion that outlives its own justification is exactly the inconsistency Lesson 1.1 taught you to distrust. The deductive family’s honest position is that the dial exists and the engine owns it; the model’s job is to make both ends of the dial sound, deriving on demand or maintaining the derived table under control. Notice, finally, the boundary of the one-step rule: line(Meera, Cyrus) does not follow above, because earning it requires applying the rule to the rule’s own output — recursion — and recursion is where the logic ground deepens.',
  },
  {
    kind: 'para',
    text: 'The division of labor matters here more than anywhere else in the census, because the deductive family is where database practice meets mathematical logic. Storing rules beside facts, and firing rules until no new head appears — the fixed point at which the derivation rests — is database engine work, and its SQL-shaped echo, the recursive query, is a genuine Section 9 topic that later chapters of this book will build on relational ground. The pure theory underneath — proof, resolution, the theorems that guarantee a derivation terminates — is the Mathematics shelf’s logic ground, declared here and deliberately not duplicated. This book will teach you to write the recursive query; the Mathematics shelf teaches why the query is guaranteed to stop.',
  },
  {
    kind: 'para',
    text: 'The fourth graft moves the client. The mobile family’s one-line law: data on the move — the database must expect its clients, and sometimes its data, to be in motion. The reference’s census of users says it plainly: the most common application clients are now web browsers and mobile applications, and the typical user — the naïve user of the taxonomy — touches a database daily through a predefined interface without ever writing a query. For that majority the mobile family is invisible until it fails: the app showing stale data in a tunnel, the edit that silently loses at reconcile, the map that cannot say which store is nearest because the phone is offline.',
  },
  {
    kind: 'para',
    text: 'A phone is a database client with three habits a deskbound workstation never had, and each habit prices the model. First, disconnection: the client vanishes and returns, so the client/server shapes of Lesson 1.5’s architecture census — centralized, two-tier, three-tier — become synchronization problems as much as serving problems, and the three-tier form grew precisely so that thin, moving clients could talk to a stable application server instead of to the database directly. Second, location: the phone knows where it is, so every reading arrives as a spatial fact — which is why mobile and spatial are neighboring grafts in practice, and why a transit app is a temporal-mobile-spatial system wearing a single icon. Third, offline editing: two edits to the same fact made in two disconnected places, both believing themselves right — a small, everyday version of the consistency question that the Distributed Systems book owns, and the first entry in the cross-reference ledger below.',
  },
  {
    kind: 'para',
    text: 'The fifth graft gives data a geometry. The spatial family’s one-line law: geometry is data — near and far are queries. Spatial data, in the reference’s plain definition, is data that includes geographic information, and a geographic information system — the GIS — is the engine built to store and query it. The types are shapes: a point for a parcel, a line for a road or a pipe, a polygon for a ward, a campus boundary, a flood line. Where the relational grain offers values that compare and join, the spatial grain offers values that contain, intersect and sit at measured distances from one another.',
  },
  {
    kind: 'para',
    text: 'Watch what becomes computable. Our payroll firm stored addresses as strings — 12 Rose Lane, good for mailing and useless for geometry: the plain table can return the string, but it cannot tell you whether that address lies inside the flood line. A spatial model types the same fact as a point with coordinates, and a family of questions falls out as ordinary query forms: which parcels intersect the new flood line, which pump stands nearest each of them, which employees live within reach of which branch. The history echo below confirms the market that drove the family: spatial data saw widespread use in navigation systems, and the database engines added support rather than cede the ground to file-based map libraries.',
  },
  {
    kind: 'para',
    text: 'Efficiency is the family’s second law. Testing a query shape against every stored shape is hopeless at scale, so spatial engines build indexes that group shapes by the rectangles containing them and prune whole groups at a time — geometry doing for shapes what sorted order does for keys. The machinery belongs to engine ground, Lesson 1.5’s storage manager; the model’s contribution is the typing that makes such indexes possible at all, because an index over bare address strings can only ever deliver the mail. The query shapes the family makes first-class are worth naming once, because the examiner names them too:',
  },
  {
    kind: 'list',
    items: [
      'near — the closest neighbors of a point, ranked by distance',
      'inside — which polygons contain this point',
      'intersect — which shapes cross this line or polygon',
      'within — everything inside a stated distance of a point',
      'window — which map rectangles share content with the query’s window',
    ],
  },
  {
    kind: 'para',
    text: 'Set the five families side by side and the census reads as a contract rather than a catalogue. Each row names the family, states its one-line law, and records the question it promotes to first-class standing — and the final column states, with the shelf’s honesty, where that family’s deep ground is built: some of it in this book’s later chapters, some of it in a neighbor’s.',
  },
  {
    kind: 'table',
    caption: 'The enhanced census at a glance',
    head: ['Family', 'One-line law', 'The question made first-class', 'Deep ground'],
    rows: [
      ['Temporal', 'facts wear timestamps', 'what was true then — and when did we know it?', 'this book, deepened in the transactions chapters'],
      ['Multimedia', 'the blob ground', 'store and stream the bytes — but keep the catalog clean', 'this book; engine storage in Lesson 1.5'],
      ['Deductive', 'rules + facts', 'what follows from what we hold?', 'the Mathematics shelf owns the logic ground'],
      ['Mobile', 'data on the move', 'what happens offline — and who wins at reconcile?', 'client/server shapes in Lesson 1.5; sync in Distributed Systems'],
      ['Spatial / GIS', 'geometry as data', 'what is near, far, inside, intersecting?', 'named here; engine indexing in Lesson 1.5'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table once more as a grafting manual: nothing in it replaces the trunk. A timestamp is a column family with a clock attached; a blob is a value with bulk; a rule is a table plus logic; a mobile client is a client; a geometry is a typed value. That is why this census precedes the engine tour of Lesson 1.5 — the engine’s components must be able to host all five grafts, and you will read that lesson’s storage manager, query processor and transaction manager with sharper eyes for having met the guests first.',
  },
  {
    kind: 'heading',
    text: 'The Cross-References Declared: A Map of the Shelf',
  },
  {
    kind: 'para',
    text: 'This book is one volume on a shelf, and the shelf has a law: the no-duplication contract. Each arc beyond the relational spine is declared in the paragraph where it naturally arises — named, aimed and handed over — and then built once, in the neighbor book that owns it. The contract is not modesty; it is engineering. A chapter that tried to build the distributed database, the XML pipeline and the NoSQL store alongside normalization and transactions would build all of them badly, and the reader would inherit the wreckage. Better a clean map with honest borders than a thick book with blurry ones.',
  },
  {
    kind: 'para',
    text: 'So the arcs are declared as follows, each in one sentence. The distributed echo — data split across machines, replicas that must agree, queries that span sites — belongs to the Distributed Systems book on this shelf. The XML/internet arc — semi-structured exchange, in which data items of the same type may carry different attribute sets, with XML and JSON as its standard carriers — belongs to Big Data Engineering. The post-relational scale-out — the NoSQL systems that traded strict consistency and declarative querying for scale and availability — belongs to Big Data. And the deductive family’s logic ground — rules, proofs, recursion, fixpoints — belongs to the Mathematics shelf. Four arcs, four neighbors, one sentence each: that is the whole map, and the figure draws it.',
  },
  {
    kind: 'figure',
    caption: 'The shelf map. This book — the relational spine carrying ER modelling, relational algebra, SQL, normalization, transactions and concurrency control — sits at the center; the four declared arcs point outward to the neighbor books that build them: the distributed echo to Distributed Systems, the XML / internet arc to Big Data Engineering, the post-relational scale-out to Big Data, and the deductive logic ground to the Mathematics shelf. Declare here, build there, never twice.',
    svg: db14ShelfMapSvg(),
  },
  {
    kind: 'para',
    text: 'The declaration has a history, and the history explains the borders. The 2000s pressed the spine with data that did not fit the row-and-column grain: connection data on social platforms, answered by graph databases; analytics over enormous volumes, answered by column stores and parallel frameworks; semi-structured documents flowing between systems that had never agreed on a schema, answered by XML and JSON exchange. The NoSQL generation answered the same pressures by trading away pieces of the relational contract itself — strict consistency first — and the trade was real, not fashion: flexibility in data shape, scale and availability, purchased with consistency guarantees and declarative querying. Big Data builds that ground; this book builds the standard being departed from, which is precisely why you must know the standard first.',
  },
  {
    kind: 'para',
    text: 'Two fences bound the map, and naming them keeps the chapter tidy. On one side stand the cross-references this chapter has already made to the Operating Systems book — the deadlock echo of its chapters 4 and 5, the file systems of its chapter 7 — because the DBMS engine lives on operating-system ground and says so plainly. On the other side stands the examiner’s ledger: GATE CSE Section 9’s list — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — is almost entirely spine, which is why this book’s weight sits where it sits. The families of this lesson appear at the boundary of that ledger, as identification items: a two-line scenario and a one-mark name. When the scenario describes replicas converging, it points over the fence at Distributed Systems; when it describes a key-value store trading consistency for scale, it points at Big Data. The map, read correctly, is also a marking scheme.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why declare instead of build?',
    text: 'The no-duplication contract has a cognitive pay-off, not just a shelf-organizational one: a declared cross-reference tells you the shape of what you are not yet learning. The distributed echo is about copies agreeing; the XML arc is about items of one type carrying different attributes; the scale-out is about trading guarantees for growth; the logic ground is about rules that terminate. Hold those four shapes and you can place almost any database-flavored headline you meet — which is what an educated census is for.',
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-db14-c.ts
// ---------------------------------------------------------------------------

function db14TemporalAxesSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let xTicks = ''
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
  const xs = [170, 250, 330, 410, 490, 570, 650]
  for (let i = 0; i < 7; i++) {
    xTicks += `<line x1="${xs[i]}" y1="345" x2="${xs[i]}" y2="351" stroke="#94a3b8" stroke-width="1"/>`
    xTicks += `<text x="${xs[i]}" y="367" text-anchor="middle" font-size="12" fill="#64748b">${months[i]}</text>`
  }
  const ys = [305, 265, 225, 185, 145, 105, 75]
  let yTicks = ''
  for (let i = 0; i < 7; i++) {
    yTicks += `<line x1="104" y1="${ys[i]}" x2="110" y2="${ys[i]}" stroke="#94a3b8" stroke-width="1"/>`
    yTicks += `<text x="98" y="${ys[i] + 4}" text-anchor="end" font-size="12" fill="#64748b">${months[i]}</text>`
  }
  return `<svg viewBox="0 0 780 440" role="img" aria-label="The two times of one address fact on the bitemporal plane: valid time runs horizontally, transaction time vertically. The old address at 12 Rose Lane, recorded from mid-January, is overwritten on 9 March and dies in a plain table; the new address at 47 Canal Street was valid from 1 March but recorded only on 9 March, leaving a blind week; a dashed as-of line asks what the system believed on 10 April." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE TWO TIMES OF ONE ADDRESS FACT</text>
  ${xTicks}
  ${yTicks}
  <line x1="110" y1="345" x2="720" y2="345" stroke="#94a3b8" stroke-width="1.5"/>
  <polygon points="726,345 714,341 714,349" fill="#94a3b8"/>
  <line x1="110" y1="345" x2="110" y2="60" stroke="#94a3b8" stroke-width="1.5"/>
  <polygon points="110,54 106,66 114,66" fill="#94a3b8"/>
  <text x="122" y="68" font-size="12" font-weight="600" fill="#334155">transaction time ↑ — when the system knew it</text>
  <text x="415" y="391" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">valid time — when it was true in the world</text>
  <rect x="170" y="214" width="160" height="71" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>
  <text x="250" y="246" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>12 Rose Lane</text>
  <text x="250" y="264" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the old address</text>
  <line x1="170" y1="214" x2="330" y2="214" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="330" y="95" width="330" height="119" fill="#7c3aed" fill-opacity="0.12"/>
  <line x1="330" y1="95" x2="330" y2="214" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="330" y1="214" x2="660" y2="214" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="330" y1="95" x2="660" y2="95" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="660" y1="95" x2="660" y2="214" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="495" y="148" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>47 Canal Street</text>
  <text x="495" y="166" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the new address — valid from 1 March</text>
  <rect x="332" y="216" width="86" height="42" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="375" y="240" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626" ${halo}>the blind week</text>
  <text x="215" y="302" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626" ${halo}>the overwrite — the old fact dies</text>
  <line x1="110" y1="214" x2="170" y2="214" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="118" y="208" font-size="12" font-weight="600" fill="#d97706" ${halo}>recorded 9 Mar</text>
  <line x1="330" y1="345" x2="330" y2="310" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="338" y="324" font-size="12" font-weight="600" fill="#d97706" ${halo}>valid from 1 March</text>
  <line x1="110" y1="172" x2="722" y2="172" stroke="#059669" stroke-width="1.5" stroke-dasharray="7 5"/>
  <text x="118" y="148" font-size="12" font-weight="600" fill="#059669" ${halo}>AS OF 10 APRIL</text>
  <text x="118" y="164" font-size="12" fill="#059669" ${halo}>what did we believe then?</text>
  <text x="390" y="415" text-anchor="middle" font-size="12" fill="#64748b">a bitemporal model keeps both rectangles answerable — a plain table keeps only the last row</text>
</svg>`
}

function db14ModelTreeSolSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const leafX: number[] = [20, 168, 316, 464, 612]
  const names: string[] = ['TEMPORAL', 'MULTIMEDIA', 'DEDUCTIVE', 'MOBILE', 'SPATIAL / GIS']
  const laws: string[] = ['time-stamped facts', 'the blob ground', 'rules + facts', 'data on the move', 'geometry as data']
  let leaves = ''
  for (let i = 0; i < 5; i++) {
    const cx = leafX[i] + 64
    leaves += `<rect x="${leafX[i]}" y="48" width="128" height="52" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`
    leaves += `<line x1="${cx}" y1="100" x2="380" y2="186" stroke="#d97706" stroke-width="1.5"/>`
    leaves += `<text x="${cx}" y="70" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>${names[i]}</text>`
    leaves += `<text x="${cx}" y="89" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${laws[i]}</text>`
  }
  return `<svg viewBox="0 0 760 450" role="img" aria-label="The model tree: a relational trunk rooted in the hierarchical and network ancestors, with five enhanced branches — temporal, multimedia, deductive, mobile and spatial or GIS, each with its one-line law." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE MODEL TREE — one spine, five grafts</text>
  ${leaves}
  <rect x="280" y="190" width="200" height="150" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="380" y="246" text-anchor="middle" font-size="14" font-weight="600" fill="#2563eb" ${halo}>RELATIONAL</text>
  <text x="380" y="268" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the spine of this book</text>
  <text x="380" y="288" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>relations · attributes · tuples</text>
  <text x="380" y="312" text-anchor="middle" font-size="12" font-weight="600" fill="#7c3aed" ${halo}>the census: 5 branches</text>
  <line x1="150" y1="340" x2="610" y2="340" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="350" y1="340" x2="270" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <line x1="410" y1="340" x2="490" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <rect x="170" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="390" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="270" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>hierarchical — an ancestor</text>
  <text x="490" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>network — an ancestor</text>
  <text x="380" y="434" text-anchor="middle" font-size="12" fill="#94a3b8">the ancestors root the trunk; the enhanced families graft above the tables</text>
</svg>`
}

function db14ShelfMapSolSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  return `<svg viewBox="0 0 780 470" role="img" aria-label="The shelf map: this book, the relational spine, at the center, with four declared arcs pointing to the neighbor books — the distributed echo to Distributed Systems, the XML and internet arc to Big Data Engineering, the post-relational scale-out to Big Data, and the deductive logic ground to the Mathematics shelf." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE SHELF MAP — the no-duplication contract</text>
  <rect x="40" y="60" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="145" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Distributed Systems</text>
  <text x="145" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>replicas · partitions</text>
  <text x="145" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the consistency questions</text>
  <rect x="530" y="60" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="635" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Big Data Engineering</text>
  <text x="635" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>XML · JSON · exchange</text>
  <text x="635" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the internet arc</text>
  <rect x="40" y="340" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="145" y="366" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Big Data</text>
  <text x="145" y="386" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the post-relational scale-out</text>
  <text x="145" y="404" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>key-value · graph · column</text>
  <rect x="530" y="340" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="635" y="366" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>the Mathematics shelf</text>
  <text x="635" y="386" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the logic ground</text>
  <text x="635" y="404" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>rules · recursion · fixpoints</text>
  <rect x="280" y="190" width="220" height="110" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="390" y="212" text-anchor="middle" font-size="13" font-weight="600" fill="#2563eb" ${halo}>THIS BOOK</text>
  <text x="390" y="232" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the relational spine</text>
  <text x="390" y="250" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>ER · algebra · SQL</text>
  <text x="390" y="268" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>normalization · transactions</text>
  <text x="390" y="286" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>concurrency control</text>
  <line x1="302" y1="196" x2="252" y2="102" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="250,100 251.1,110.8 258.5,106.8" fill="#d97706"/>
  <line x1="478" y1="196" x2="528" y2="102" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="530,100 521.5,106.8 528.9,110.8" fill="#d97706"/>
  <line x1="302" y1="296" x2="252" y2="336" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="250,340 260.4,336.7 255,330.3" fill="#d97706"/>
  <line x1="478" y1="296" x2="528" y2="336" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="530,340 525.1,330.3 519.7,336.7" fill="#d97706"/>
  <text x="276" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the distributed echo</text>
  <text x="504" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the XML / internet arc</text>
  <text x="276" y="322" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the post-relational scale-out</text>
  <text x="504" y="322" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the logic ground (deductive)</text>
  <text x="390" y="452" text-anchor="middle" font-size="12" fill="#64748b">declare the arc here · build it there · never twice</text>
</svg>`
}

export const blocks14c: Block[] = [
  {
    kind: 'heading',
    text: 'The History Echo: From Ancestors to Eventual Consistency',
  },
  {
    kind: 'para',
    text: 'Every census has a history, and the enhanced census arrived in waves, each wave answering the one before. The story begins before relational anything: the earliest database systems arose in the 1960s to computerize commercial data, and before them, in the 1950s and early 1960s, magnetic-tape processing forced programs to read and merge in sorted order, because a tape reads only sequentially. Direct-access disks changed the ground in the late 1960s — data was freed, as the reference puts it, from the tyranny of sequentiality — and with the disk came the ancestors of Lesson 1.2’s census: the network and hierarchical models, which let programmers build linked lists and trees on disk. They worked, and they cost: the programmer navigated them by hand, coding a procedural path to every answer with efficiency in mind at every step.',
  },
  {
    kind: 'para',
    text: 'Then came the turn. Edgar Codd’s 1970 paper defined the relational model and a nonprocedural way of querying it — say what you want, not how to walk to it — and the idea was so far against the craft that practice doubted it on performance for a decade. The research prototypes answered the doubt: IBM’s System R and the University of California’s Ingres built the techniques — query optimization above all — that made declarative querying competitive, products followed, and by the 1980s the relational model had replaced its own ancestors in the market. The moral of the turn is the reason this book teaches the relational spine first and unapologetically: the winner was the model that hid the navigation, and everything in the examiner’s ledger is a descendant of that hiding.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1970 paper and the Turing Award',
    text: 'Codd’s 1970 paper is the field’s founding document: it defined the relational model and nonprocedural querying while the navigational ancestors ruled practice. The work later earned the ACM’s Turing Award, computing’s highest honor. A decade of insisting it would never be fast enough followed, ended by System R at IBM Research and Ingres at Berkeley; by the 1980s the relational model reigned over the field. When Chapter 3 of this book insists on declarative SQL, it is insisting on the turn that won.',
  },
  {
    kind: 'para',
    text: 'The enhanced census grew after the reign was secure, wave by wave. The 1990s married databases to the World Wide Web: web interfaces to data, ever-higher transaction rates, 24 × 7 availability — the clients were coming to the data now, and soon they would arrive carrying phones. The 2000s diversified what was stored: XML and then JSON as semi-structured exchange standards; spatial data riding the navigation boom; graph databases answering the social platforms whose connection data would not fit rows; column stores and parallel frameworks such as map-reduce answering analytics. Open-source engines grew into the mainstream, object-relational support arrived in the commercial systems — Lesson 1.2’s object-based family finding its production form — and each pressure left a graft on the tree you read at the top of this lesson.',
  },
  {
    kind: 'para',
    text: 'And the 2000s’ pressure produced the NoSQL generation, the line this lesson’s map declares to Big Data. The name began as a complaint — these systems lacked support for SQL — and was re-read as a slogan: not only SQL. What they traded away is the line worth memorizing: the eventual-consistency model allowed distributed copies of data to be inconsistent as long as they would eventually converge in the absence of further updates. Set that sentence against Lesson 1.1’s file walk and feel its weight — this chapter spent its opening pages fighting two disagreeing copies of one address, and an entire generation of systems chose, at scale, to tolerate disagreement for a while in exchange for flexibility, scale and availability. By the 2010s the same systems were climbing back toward stricter consistency and higher-level querying, which is the census’s quietest lesson: the families do not replace the spine; they renegotiate with it.',
  },
  {
    kind: 'heading',
    text: 'The Census as a Map: What This Book Owns',
  },
  {
    kind: 'para',
    text: 'So the census closes as a map of the shelf. This book builds the relational spine — the ER model, relational algebra, SQL, normalization, transactions and concurrency control — because the spine carries nearly everything the families graft onto it, and because the examiner’s marks concentrate there. The neighbors build the branches: Distributed Systems owns the distributed echo; Big Data Engineering owns the XML/internet arc; Big Data owns the post-relational scale-out; the Mathematics shelf owns the logic ground beneath the deductive family. When you meet an enhanced model in the wild you now hold both halves of the encounter: the family’s name and one-line law on one side, and the book that builds its depths on the other.',
  },
  {
    kind: 'para',
    text: 'The examination lens, stated once and finally. In GATE CSE Section 9 and UGC NET Unit 4, the model families are standing identification questions: a two-line scenario describes time-stamped facts, or bytes the system stores but never reads, or rules deriving new facts, or clients that reconcile after a disconnect, or geometry under query — and the answer is the family’s name, one mark, no partial credit for poetry. The deeper items of the ledger — relational algebra, SQL, normalization, transactions, concurrency control — are spine items, and they are this book’s remaining chapters. Learn to name the grafts quickly; then return to the trunk, because that is where both the marks and the profession concentrate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The one-mark identification drill',
    text: 'Given a scenario, ask which question it makes first-class. Clocks and intervals → temporal. Bytes stored and streamed, never interpreted → multimedia. Conclusions following from stored facts by rule → deductive. Disconnection, location, reconciliation → mobile. Near, far, inside, intersecting → spatial / GIS. Replicas converging across machines → over the fence, Distributed Systems. Key-value stores trading consistency for scale → over the fence, Big Data. That is the whole drill, and it is worth its one mark every single time it appears.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.5 completes the opening arc by opening the engine itself: the storage manager, the query processor and the transaction manager — three components that make everything this chapter promised mechanically real. The census you now carry is the map of what that engine must host: tables that remember (temporal), payloads that stream (multimedia), rules that fire (deductive), clients that vanish and return (mobile), shapes that intersect (spatial). The database idea was this chapter’s subject — one fact, stored once, described by a schema, served through independent levels. The machine that keeps those promises is the subject of everything that follows.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Enhanced data model', def: 'a data model that promotes one dimension the plain table holds awkwardly — time, bulk, inference, motion or geometry — to a first-class citizen with its own types and query forms.' },
      { term: 'Temporal model', def: 'the family that stores time-stamped facts so that the past remains answerable.' },
      { term: 'Valid time', def: 'the period during which a fact is true in the enterprise’s world.' },
      { term: 'Transaction time', def: 'the period during which the database system has the fact on record.' },
      { term: 'Bitemporal model', def: 'a model that keeps valid time and transaction time together on every fact.' },
      { term: 'AS OF query', def: 'a query into the record as it stood at a chosen transaction moment.' },
      { term: 'Blob', def: 'a binary large object — a byte sequence the database stores and retrieves but does not interpret.' },
      { term: 'Deductive model', def: 'the family that stores rules beside base facts so answers can be conclusions.' },
      { term: 'Base fact', def: 'a stored fact; a derived fact is one obtained by firing a rule over base facts.' },
      { term: 'Mobile database', def: 'the family whose clients disconnect, know their location, and reconcile later.' },
      { term: 'Spatial data', def: 'data that includes geographic information; the ground of the GIS family.' },
      { term: 'GIS', def: 'geographic information system — the engine built to store and query geometry.' },
      { term: 'Semi-structured data', def: 'data in which items of the same type may carry different attribute sets; the XML/JSON ground declared to Big Data Engineering.' },
      { term: 'NoSQL', def: 'the post-relational generation, named for lacking SQL and re-read as not only SQL.' },
      { term: 'Eventual consistency', def: 'the NoSQL line — distributed copies may disagree while updates continue, converging when updates stop.' },
      { term: 'No-duplication contract', def: 'the shelf’s law: declare each arc where it arises; build it once, in the book that owns it.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A temporal model refuses to blur the two clocks a fact lives on. Which pairing states them honestly?',
        options: [
          'Valid time is when the system recorded the fact; transaction time is when the fact was true in the world.',
          'Valid time and transaction time are two names for the moment the UPDATE statement ran.',
          'Valid time is when the fact was true in the world; transaction time is when the system recorded it.',
          'Valid time is the storage engine’s internal clock; transaction time is the user’s calendar clock.',
          'Valid time is the date of the next scheduled UPDATE; transaction time is the date of the last backup.',
        ],
        answer: 2,
        explain: 'Option 2 is the contract: valid time is the world’s clock — when the fact was true — while transaction time is the record’s clock — when the system held it. Option 0 is the classic swap, exchanging the two duties; examiners plant exactly this distractor. Option 1 collapses the two into one event: an UPDATE is a transaction-time moment, while valid time belongs to the world and may sit far from it, as the 8-day blind week in Illustration 2 showed. Option 3 assigns the clocks to hardware and calendars, a fabricated division — both clocks describe the fact, not the machinery. Option 4 invents duties neither clock carries: neither time schedules future updates or records backups.',
      },
      {
        q: 'In the multimedia family, a lecture recording is stored as a blob. What does the term mean here?',
        options: [
          'A text field compressed by the file system’s own codec.',
          'A binary large object — a byte sequence the database stores and retrieves but does not interpret.',
          'A duplicate copy of the row kept on a second disk for safety.',
          'A row that has grown too large to fit inside a single page.',
          'A structured table nested inside one column of another table.',
        ],
        answer: 1,
        explain: 'Option 1 is the family’s ground: a blob is a binary large object — stored and streamed whole, while the catalog row keeps the small typed facts. Option 0 misnames a compression story: the database neither compresses by codec nor understands the content, and text is the wrong medium for a recording. Option 2 confuses the type with replication; a safety copy is a distributed-echo concern, not a kind of value. Option 3 confuses bulk with row width: a blob is an enormous value, not an overgrown row, and the catalog row stays small by design. Option 4 describes a nested, structured value — object-based thinking, the opposite of an uninterpreted byte sequence.',
      },
      {
        q: 'The deductive family’s law is rules + facts. What does the model store beside the base facts?',
        options: [
          'Only the conclusions, precomputed once and frozen at load time.',
          'The query optimizer’s cost tables.',
          'Nothing — it is the relational model under a new name.',
          'Rules that derive new facts, so stored rules and stored facts together answer queries no table holds.',
          'Checksums that verify each fact against its source file.',
        ],
        answer: 3,
        explain: 'Option 3 is the law: rules live in the database beside base facts, and answers can be conclusions the engine derives — as line(Meera, Beena) followed from the advising facts without ever being stored. Option 0 describes materialized results, one end of a design dial rather than the model itself, and a frozen conclusion that outlives its justification is the very inconsistency this book distrusts. Option 1 moves the machinery into the optimizer, but a cost table serves query planning, not inference. Option 2 denies the graft outright: plain relational storage alone never derives line(Arjun, Cyrus). Option 4 invents a verification duty — checksums check transmission integrity, not logical consequence.',
      },
      {
        q: 'A water utility asks: which parcels intersect the new flood line, and which pump is nearest each? Which family serves the question?',
        options: [
          'Spatial / GIS — geometry is data, and near, far and intersect are queries.',
          'Temporal — the flood line is a dated event.',
          'Multimedia — a flood map is a picture.',
          'Deductive — intersections follow by rule from stored facts.',
          'Mobile — the inspectors carry phones.',
        ],
        answer: 0,
        explain: 'Option 0 is right: intersect and nearest are geometric predicates, and the spatial family exists to make them ordinary query forms over typed shapes. Option 1 reaches for the wrong question — a date tells you when the flood line was issued, not which parcels it crosses; a full system might timestamp the flood line too, but that would be a graft beside, not instead. Option 2 mistakes the artifact for the analysis: storing the map as an image is multimedia, and no picture answers which pump is nearest — that needs geometry as data. Option 3 misplaces the inference: rules derive facts from facts, but something must first compute the geometry; deduction is not a geometry engine. Option 4 names the client, not the capability — the inspectors’ phones deliver the answer, they do not compute the intersection.',
      },
      {
        q: 'The NoSQL generation’s eventual consistency line says what, exactly?',
        options: [
          'Every write becomes visible to every reader at once — consistency is never delayed.',
          'Web-scale systems simply have no need for consistency.',
          'Copies that disagree are discarded and rebuilt from the primary copy.',
          'The system refuses all writes until every replica agrees.',
          'Distributed copies may disagree for a while, as long as they converge once updates stop.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned line: copies may be inconsistent during the churn, on the promise that they converge in the absence of further updates. Option 0 states the opposite regime — immediate visibility everywhere is the strict consistency the trade gave up. Option 1 overstates the freedom: those systems did not escape the need for consistency, they deferred it, and by the 2010s they were climbing back toward stricter guarantees. Option 2 invents a repair protocol — discard-and-rebuild from a primary is a specific replication scheme, not what eventual consistency asserts. Option 3 describes the blocking alternative, halting writes until agreement, which sacrifices the very availability the trade was made to buy.',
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
            q: 'Reconstruct the census from memory. Name the trunk of the model tree, the two ancestors drawn at its root, and the five enhanced families grafted above it — each family with its one-line law.',
            solution: [
              'Take the trunk first: the relational model — data in relations (tables), described by attributes (columns) and holding tuples (rows) — is the spine of this book and the most widely deployed family in practice.',
              'So, name the roots under the trunk: the hierarchical and network models, the disk-era ancestors — 3 of Lesson 1.2’s 4 record-based families appear in the drawing, with object-based the fourth, deliberately left off so the enhanced census stands alone.',
              'Now, list the five grafts with their one-line laws: temporal — time-stamped facts; multimedia — the blob ground; deductive — rules + facts; mobile — data on the move; spatial / GIS — geometry as data.',
              'Check the reading against the figure: five branches, one trunk, two roots — and no branch replaces the trunk; each promotes one awkward question (when, how big, what follows, who moved, where) to first-class standing.',
              'Hence the examiner’s habit: a scenario naming clocks, bulk, rules, motion or geometry identifies its family for one mark — the standing identification item this lesson trains.',
            ],
            answer: '1 trunk (relational), 2 ancestors (hierarchical, network), 5 enhanced families: temporal, multimedia, deductive, mobile, spatial / GIS.',
            figures: [
              { caption: 'The model tree as drawn in this lesson: the relational trunk rooted in the hierarchical and network ancestors, with the five enhanced branches — temporal, multimedia, deductive, mobile and spatial / GIS — each carrying its one-line law.', svg: db14ModelTreeSolSvg() },
            ],
          },
          {
            q: 'Two clocks, two duties. For each statement below, say whether it names valid time or transaction time, and why: (a) the office moved on 1 March; (b) the system wrote the new address on 9 March; (c) a correction backdated to February was loaded in April.',
            solution: [
              'Take the definitions as the test: valid time is when the fact was true in the world; transaction time is when the database system held the fact on record.',
              'So, statement (a) — the office moved on 1 March — is spoken about the world; its verb is the world’s verb, so 1 March is valid time.',
              'Now, statements (b) and (c): (b) the system wrote the new address on 9 March — the verb is the record’s, so 9 March is transaction time; (c) carries both at once — valid time in February, the world it corrects, and transaction time in April, the moment the system knew — which is precisely the bitemporal case.',
              'Check with the swap test: exchanging the two times makes each sentence absurd — the system did not move on 1 March, and the world did not write on 9 March — so the assignments are forced, not chosen.',
              'Hence the query forms follow from the clocks: asking what was true on 1 March cuts valid time; asking what we believed on 10 April — the AS OF question — cuts transaction time; only a model storing both answers both truthfully.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The bitemporal walk. Meera lived at 12 Rose Lane from January; she actually moved to 47 Canal Street on 1 March; the payroll system learned of the move and ran its UPDATE on 9 March. (a) What does the plain payroll table answer on 5 March, and on 12 March? (b) What can a bitemporal model answer that the plain table never can? (c) How long was the blind week, and what was blind in it?',
            solution: [
              'Take the facts with their clocks attached: 12 Rose Lane valid from January and recorded from mid-January; the move makes 47 Canal Street valid from 1 March; the system learns and UPDATEs on 9 March.',
              'So, the plain table on 5 March still answers 12 Rose Lane — stale about the world, honest about the record; on 12 March it answers 47 Canal Street, and it has already forgotten the old fact, because the overwrite killed it.',
              'Now, the bitemporal model keeps both regions: the old fact’s valid time runs from January to 1 March, the new fact’s valid time runs from 1 March while its transaction time begins only on 9 March — two rectangles on the bitemporal plane.',
              'Check the gap: the world moved on 1 March and the record caught up on 9 March — $9 - 1 = 8$ days — the blind week, in which no stored fact described the actual address; the drawing shows it as the red box between the two clocks.',
              'Hence the two cuts the plain table cannot make: what was true on 1 March (a valid-time cut — the new address) and what we believed on 10 April (an AS OF, transaction-time cut — also the new address, believed since 9 March); separating those two answers is exactly the honesty the family sells.',
            ],
            answer: 'On 5 March the plain table says 12 Rose Lane; on 12 March it says 47 Canal Street and has forgotten the past; the bitemporal model answers both cuts, with an 8-day blind week between the move and the recording.',
            figures: [
              { caption: 'The bitemporal plane of the walk: valid time horizontal, transaction time vertical. The old address (blue) dies at the 9 March overwrite — the red dashed kill-line; the new address (violet) is valid from 1 March but recorded only on 9 March; the red dashed box is the 8-day blind week; the emerald dashed line is the AS OF 10 APRIL cut.', svg: db14TemporalAxesSvg() },
            ],
          },
          {
            q: 'Rules beside facts. A system stores three base facts — advised(Meera, Arjun), advised(Arjun, Beena), advised(Beena, Cyrus) — and one rule: line(X, Z) if advised(X, Y) and advised(Y, Z). (a) Which facts are derived, and how many are there? (b) What changes when a fourth base fact advised(Cyrus, Devi) arrives? (c) Why does line(Meera, Cyrus) not follow?',
            solution: [
              'Take the stored ground: 3 base facts and 1 rule whose body chains two advising links and whose head asserts the line across them.',
              'So, fire the rule on every matching pair: Meera → Arjun with Arjun → Beena yields line(Meera, Beena); Arjun → Beena with Beena → Cyrus yields line(Arjun, Cyrus).',
              'Now, count: the base table holds 3 stored facts; the derivation adds 2 derived facts that no table holds, and when advised(Cyrus, Devi) arrives as a fourth base fact, the derived count grows from 2 to 3 — line(Beena, Devi) — with no human re-entering a conclusion.',
              'Check the boundary: line(Meera, Cyrus) does not follow, because earning it requires applying the rule to the rule’s own output — recursion — and the one-step rule as stated never does that; the recursive extension is the logic ground declared to the Mathematics shelf and previewed in SQL’s recursive queries.',
              'Hence the family’s bargain in one line: the base stays small and honest — 4 facts after the arrival — while the consequences — 3 of them — are earned mechanically, which is what rules + facts means.',
            ],
            answer: '2 derived facts at first — line(Meera, Beena) and line(Arjun, Cyrus); 3 after the fourth base fact arrives, adding line(Beena, Devi); line(Meera, Cyrus) needs recursion, which the one-step rule does not provide.',
          },
          {
            q: 'Family identification, the examiner’s way. Name the enhanced family each scenario calls for, with the one-line law that forces the match: (i) a hospital keeps every drug-allergy state together with the interval for which it held; (ii) a streaming service stores episodes as byte sequences beside small catalog rows; (iii) a city utility computes which parcels intersect the new flood line; (iv) a transit app must keep working in the tunnel and reconcile its edits later; (v) a credit policy marks a client preferred when every payment in the last 6 months was on time.',
            solution: [
              'Take the five one-line laws as the matching key: temporal — time-stamped facts; multimedia — the blob ground; deductive — rules + facts; mobile — data on the move; spatial / GIS — geometry as data.',
              'So, (i) is temporal — the interval for which the allergy state held is the fact’s valid-time clothing; and (ii) is multimedia — episodes stored and streamed as bytes, with the catalog kept clean.',
              'Now, (iii) is spatial / GIS — intersect is a geometric predicate; (iv) is mobile — disconnection and reconciliation are its signature duties; and (v) is deductive — a rule deriving a class of clients from stored payments, never stored directly.',
              'Check each with the counter-family test: a snapshot cannot answer (i)’s intervals; a plain address string cannot answer (iii)’s intersection; a connect-only client cannot survive (iv)’s tunnel — so no other family fits the scenario as stated.',
              'Hence the one-mark habit: name the question the scenario makes first-class, and the family names itself — the standing identification item in GATE CSE Section 9 and UGC NET Unit 4.',
            ],
            answer: '(i) temporal; (ii) multimedia; (iii) spatial / GIS; (iv) mobile; (v) deductive.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The no-duplication contract. Assign each arc to the neighbor book that owns it, and say in one sentence what the arc is about: (i) the distributed echo; (ii) the XML/internet arc; (iii) the post-relational scale-out; (iv) the deductive family’s logic ground. Then state what this book keeps for itself under the examiner’s ledger.',
            solution: [
              'Take the contract first: each arc beyond the relational spine is declared where it arises and built once, in the neighbor book that owns it — declare here, build there, never twice.',
              'So, arc (i), the distributed echo — data split across machines, replicas that must agree, queries that span sites — belongs to the Distributed Systems book; the moment a question is about copies agreeing rather than one fact stored once, it has left this book’s ground.',
              'Now, arcs (ii) and (iii): the XML/internet arc — semi-structured exchange, where items of one type may carry different attribute sets, XML and JSON as carriers — belongs to Big Data Engineering; the post-relational scale-out — NoSQL systems trading strict consistency and declarative querying for scale and availability — belongs to Big Data.',
              'Check the fourth declaration: the deductive family’s rules need a logic ground — proofs, recursion, fixpoints — and that ground is the Mathematics shelf’s, cross-referenced here and never duplicated.',
              'Hence the ledger this book keeps: the ER model, relational algebra, SQL, normalization, transactions and concurrency control — the spine the examiner tests in depth — with the census pointing at the branches without pretending to build them.',
            ],
            answer: 'Distributed echo → Distributed Systems; XML/internet arc → Big Data Engineering; post-relational scale-out → Big Data; logic ground → the Mathematics shelf; this book keeps the full relational spine of the Section 9 ledger.',
            figures: [
              { caption: 'The shelf map as drawn in this lesson: this book’s relational spine at the center, with the four declared arcs — the distributed echo, the XML / internet arc, the post-relational scale-out and the deductive logic ground — pointing to Distributed Systems, Big Data Engineering, Big Data and the Mathematics shelf.', svg: db14ShelfMapSolSvg() },
            ],
          },
          {
            q: 'The history echo, ordered. Place these five turning points in order and state what each meant: the NoSQL eventual-consistency line; the network and hierarchical ancestors; Codd’s 1970 paper; the 1980s relational dominance; the 2000s wave of XML, JSON, spatial data and graph databases.',
            solution: [
              'Take the earliest layer first: the ancestors — the network and hierarchical models — grew on direct-access disks in the late 1960s and early 1970s, after two decades of sequential magnetic-tape processing, and the programmer navigated them by hand.',
              'So, place Codd’s 1970 paper next: it defined the relational model and nonprocedural querying, earned its author the ACM’s Turing Award, and faced a decade of performance doubt that System R and Ingres ended.',
              'Now, the 1980s: the relational model became competitive on performance, then replaced its own ancestors and reigned over the field — the reign this book’s spine work inherits.',
              'Check the 2000s wave against the census: XML and JSON as semi-structured exchange standards, spatial data in navigation systems, graph databases for social-platform connection data, column stores and parallel frameworks for analytics — the pressures behind three of this lesson’s declared arcs.',
              'Hence the NoSQL line closes the echo: systems named for lacking SQL — re-read as not only SQL — whose eventual-consistency model allowed distributed copies to be inconsistent as long as they would eventually converge in the absence of further updates; the trade bought flexibility, scale and availability, and its ground is declared to Big Data.',
            ],
            answer: 'Ancestors (late 1960s, with the disk) → Codd’s 1970 paper → 1980s relational dominance → 2000s XML/JSON/spatial/graph wave → the NoSQL eventual-consistency line, declared to Big Data.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-db15-a.ts
// ---------------------------------------------------------------------------

function db15EngineMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, anchor: string, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const head = (x: number, y: number, w: number, fill: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="24" rx="8" fill="${fill}"/><rect x="${x}" y="${y + 12}" width="${w}" height="12" fill="${fill}"/>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, mk: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1.5" marker-end="url(#${mk})"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 920 570" role="img" aria-label="The engine map: users and applications feed the query processor, whose DML compiler, query optimizer and query interpreter pass work to the storage manager, whose file manager, buffer manager, authorization and integrity manager and DDL interpreter own the disk storage of data files, the data dictionary and the indices; DDL statements take a side door into the storage manager, and the transaction manager, holding concurrency control, recovery and the deadlock echo, watches the whole walk.">`
  )
  g.push(
    `<defs><marker id="db15amA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15amB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs>`
  )
  g.push(mid(460, 30, 14, '#1e293b', 700, 'The engine map — three components over one disk'))
  g.push(card(130, 46, 660, 54, '#94a3b8', 1))
  g.push(mid(460, 68, 13, '#1e293b', 700, 'users and applications'))
  g.push(mid(460, 88, 12, '#64748b', 400, 'application programs · query tools · administration tools'))
  g.push(arrow(400, 100, 400, 132, '#334155', 'db15amA'))
  g.push(side(412, 120, 'start', 12, '#64748b', 'queries and DML statements'))
  g.push(
    `<path d="M 132 100 L 132 256 L 148 288" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15amB)"/>`
  )
  g.push(side(126, 200, 'end', 12, '#64748b', 'DDL statements'))
  g.push(card(150, 140, 470, 96, '#2563eb', 1.5))
  g.push(head(150, 140, 470, '#2563eb'))
  g.push(mid(385, 157, 13, '#ffffff', 700, 'query processor — 3 sub-components'))
  g.push(cell(168, 178, 128, 30))
  g.push(mid(232, 197, 12, '#334155', 400, 'DML compiler'))
  g.push(arrow(298, 193, 312, 193, '#d97706', 'db15amB'))
  g.push(cell(318, 178, 142, 30))
  g.push(mid(389, 197, 12, '#334155', 400, 'query optimizer'))
  g.push(arrow(460, 193, 474, 193, '#d97706', 'db15amB'))
  g.push(cell(482, 178, 128, 30))
  g.push(mid(546, 197, 12, '#334155', 400, 'query interpreter'))
  g.push(mid(385, 226, 12, '#64748b', 400, 'one statement in — the lowest-cost plan out'))
  g.push(card(150, 292, 470, 150, '#2563eb', 1.5))
  g.push(head(150, 292, 470, '#2563eb'))
  g.push(mid(385, 309, 13, '#ffffff', 700, 'storage manager — 4 sub-components'))
  g.push(cell(166, 322, 216, 36))
  g.push(mid(274, 344, 12, '#334155', 400, 'file manager'))
  g.push(cell(392, 322, 216, 36))
  g.push(mid(500, 344, 12, '#334155', 400, 'buffer manager'))
  g.push(cell(166, 364, 216, 44))
  g.push(mid(274, 383, 12, '#334155', 400, 'authorization and'))
  g.push(mid(274, 400, 12, '#334155', 400, 'integrity manager'))
  g.push(cell(392, 364, 216, 44))
  g.push(mid(500, 390, 12, '#334155', 400, 'DDL interpreter'))
  g.push(mid(385, 430, 12, '#64748b', 400, 'the interface between the disk’s raw data and every caller'))
  g.push(card(660, 140, 180, 250, '#059669', 1.5))
  g.push(head(660, 140, 180, '#059669'))
  g.push(mid(750, 157, 12, '#ffffff', 700, 'transaction manager'))
  g.push(cell(676, 176, 148, 30))
  g.push(mid(750, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(676, 214, 148, 30))
  g.push(mid(750, 233, 12, '#334155', 400, 'recovery'))
  g.push(cell(676, 252, 148, 30))
  g.push(mid(750, 271, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(750, 312, 12, '#64748b', 400, 'watches the whole walk'))
  g.push(mid(750, 330, 12, '#64748b', 400, 'from compile to disk'))
  g.push(
    `<line x1="660" y1="170" x2="620" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="170" r="3" fill="#d97706"/><circle cx="620" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<line x1="660" y1="350" x2="620" y2="350" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="350" r="3" fill="#d97706"/><circle cx="620" cy="350" r="3" fill="#d97706"/>`
  )
  g.push(card(150, 470, 690, 64, '#94a3b8', 1))
  g.push(mid(495, 496, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(495, 518, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(arrow(300, 442, 300, 462, '#334155', 'db15amA'))
  g.push(side(312, 458, 'start', 12, '#64748b', 'low-level file commands'))
  g.push(arrow(560, 466, 560, 444, '#334155', 'db15amA'))
  g.push(side(572, 458, 'start', 12, '#64748b', 'data pages'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15a: Block[] = [
  {
    kind: 'heading',
    text: 'The Contract Needs a Machine',
  },
  {
    kind: 'para',
    text: 'This chapter has spent four lessons writing promises, and it is time to meet the machine that keeps them. Lesson 1.1 priced the file problem on our own two-file payroll: a firm of 6 employees, a payroll.txt of 6 rows and a benefits.txt of 6 rows — 12 rows in all — with the address column riding both files as 6 duplicated values. When an employee moved, one update had to land in 2 copies, and the duplication census made the arithmetic unforgiving: at $d = 2$ every update touches 2 copies, at $d = 3$ it touches 3, and a single missed copy leaves the files disagreeing. Lesson 1.2 then split the schema from the instance — the instructor relation with its 4 columns, holding 4 rows at one moment and 5 after one hire — and censused the data-model families, with the relational model as the spine. Lesson 1.3 walked the three-schema ladder and banked its two independences, and Lesson 1.4 named the five enhanced families beyond the tables. Each lesson closed with a contract: one fact stored once, views that survive change, and a logical level that survives re-wiring underneath.',
  },
  {
    kind: 'para',
    text: 'A contract, however, is only as strong as its enforcement, and none of those contracts enforces itself. Who refuses the write that would park a salary value in a name column? Who turns a one-line declarative request into exactly the right sequence of file reads — and re-plans it overnight when a new index appears? Who guarantees that a change which must touch 2 records either touches both or touches neither, when the power fails between them? Answering that the database system does all of this is true and useless, as useless as being told that a city has a government without being told its departments. What an examiner asks for, and what a repair engineer needs, is the parts list: the census of components a real system owns, each with a name, a duty and a boundary. That census is this lesson’s whole subject.',
  },
  {
    kind: 'para',
    text: 'Two definitions before the count. A database-management system is a collection of interrelated data — the database — together with a set of programs that access and guard that data; the data side has had its census already, in the model families of Lessons 1.2 and 1.4. The program side is what we census now, under a working name that will follow us to the last chapter of this book: the database engine, the machine that sits between every caller and the disk and turns the chapter’s contracts into daily behaviour. A database system is partitioned into modules, each module owning one responsibility, and the top-level census — stable across systems, textbooks and decades — counts exactly 3 components.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The engine census',
    text: 'A database engine is censused into 3 components. The storage manager owns the raw data on disk and every translation between statements and file-system commands. The query processor turns declarative statements into efficient plans and runs them. The transaction manager wraps units of work so they are all-or-none, free of interference, and recoverable after failure. Every module you will ever meet in a real system is a descendant of one of these 3.',
  },
  {
    kind: 'para',
    text: 'Why three, and not thirty? Because every question you can ask about a piece of the engine sorts into one of three bins. Where does the data live, and how does it move? — that is the storage question. What must be done with this statement? — the query-processing question. Is this work safe — atomic, conflict-free, recoverable? — the transaction question. The bins are few because the questions are fundamental, and they are stable for the same reason: no fourth question has survived. When a new duty appears, the field files it under one of the three rather than minting a fourth component, and the sub-censuses in the next section are exactly that filing at work.',
  },
  {
    kind: 'para',
    text: 'The examination lens deserves naming on the first page of the lesson, because this is one of the densest identification sets in the syllabus. The GATE CSE Section 9 and UGC NET Unit 4 ledger for this book names the ER model, relational algebra, SQL, normalization, transactions and concurrency control — and the last two names are precisely this lesson’s ground, while the third is previewed here as the query processor’s incoming voice. The repeated question shape is the component-to-function match: given a one-line duty, name the owning component; given a component, recite its duties and count its sub-census. Every paragraph below is a row in that table, so read it the way you will be tested on it.',
  },
  {
    kind: 'list',
    items: [
      'One fact stored once — the redundancy Lesson 1.1 priced becomes the storage manager’s normalization brief, and the two-file disagreement becomes the transaction manager’s atomicity brief.',
      'Views that survive change — the two independences of Lesson 1.3 are delivered by the query processor, which re-plans around whatever the physical level now looks like.',
      'Declare what, not how — the nonprocedural bargain is honoured by the query processor’s compiler and optimizer, which supply the how on the caller’s behalf.',
      'All-or-none units — the crash that lands between 2 writes is the transaction manager’s patient, treated by its recovery sub-census.',
    ],
  },
  {
    kind: 'para',
    text: 'To keep the census honest, this lesson audits it with two running witnesses rather than admiring it in the abstract. The first witness is one query — select name from instructor — a single declarative line that must be compiled, costed, executed and answered before the caller sees anything. The second is one bad afternoon: a machine that dies between the two halves of an update, because a census is only real when something has broken. Whenever a component is introduced below, ask immediately which witness it touches; the map at the end of this section assembles all the answers into one picture.',
  },
  {
    kind: 'heading',
    text: 'The Engine Census: Three Components over One Disk',
  },
  {
    kind: 'para',
    text: 'The storage manager is the component that provides the interface between the low-level data stored in the database and the application programs and queries submitted to the system. Its three verbs are the ones you would guess — store, retrieve, update — but its hard problem is hiding the disk. The raw data sits in files provided by the operating system’s file manager, a cousin we met through the Operating Systems book’s chapter 7 on file systems, and the storage manager translates statements into low-level file-system commands so that no caller ever has to. It is also the census’s size-keeper, and the sizes explain its whole character: corporate databases commonly run from hundreds of gigabytes to terabytes of data — a gigabyte is roughly a thousand megabytes, more precisely 1024 of them, and a terabyte is roughly a thousand gigabytes — while the largest enterprises reach into the multi-petabyte range, a petabyte being 1024 terabytes.',
  },
  {
    kind: 'para',
    text: 'No main memory holds such a body of data, and main memory forgets everything in a crash, so the data lives on disk and moves into memory only as needed — and that movement is slow relative to the processor, which forces the engine to be structured, from its indices to its buffer, to minimize the number of trips. Solid-state disks are increasingly used for database storage for exactly this reason: faster than traditional disks, and correspondingly costlier, they shift the trade without removing it. The storage manager therefore owns the discipline of the gap — deciding what lives where, what comes up, and what stays on the disk — and its sub-census in the next section is largely a list of different ways to manage that gap.',
  },
  {
    kind: 'para',
    text: 'The query processor owns the declarative bargain. Lesson 1.3 let users work at the view level and promised physical data independence: the internal level may be reorganized — a new index added, a file re-laid-out — and the view user never notices. Somebody must notice, though, and that somebody is the query processor, the component that translates updates and queries written in a nonprocedural language at the logical level into an efficient sequence of operations at the physical level. The caller says what; the query processor decides how — which access path, in which order, with which algorithm — and it decides afresh for every statement, which is precisely why a physical reorganization can be invisible to everyone above it. The SQL language, whose full treatment is chapter 3’s subject, is the declarative voice this component listens to.',
  },
  {
    kind: 'para',
    text: 'The transaction manager owns correctness under pressure. Often several operations on the database form one logical unit of work — our payroll echo, one move that must edit 2 copies; or the classic transfer, which must debit one account and credit another — and the unit must happen in its entirety or not at all. That all-or-none requirement is atomicity. The unit must also carry a consistent database into a consistent database — consistency — and once it has succeeded, its effect must persist despite any later failure — durability. Because many users touch the shared data at once, concurrent units must also proceed without stepping on one another — the isolation question that concurrency control answers. Lesson 1.1 named these echoes honestly — atomicity, security, integrity — as the problems file-processing systems could not solve; this component is where the database answer lives.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the census is stable',
    text: 'Real products differ wildly — different file formats, different plan languages, different lock protocols — yet the 3-component census describes them all, because it is a census of duties, not of code. A duty that every system must discharge gets a census line of its own; a technique for discharging it does not. That is also the examiner’s rule: questions attach to duties, so learn the duty first and the product-specific name second.',
  },
  {
    kind: 'para',
    text: 'Three components, then — the storage manager under the data, the query processor over the statements, the transaction manager around the work — and one caution before the map: none of this says anything about machines. The census is functional, not physical. Whether the three components share one process or three machines is a separate census, the architecture census, which this lesson reaches after the sub-censuses; the map below deliberately declines to draw an address, and you should read it the way an examiner writes it — as a table of duties.',
  },
  {
    kind: 'figure',
    caption:
      'The engine map. Three components over one disk: the query processor (DML compiler → query optimizer → query interpreter) receives statements from users and applications, while DDL statements take the side door straight into the storage manager (file manager, buffer manager, authorization and integrity manager, DDL interpreter). The transaction manager (concurrency control, recovery, the deadlock echo) watches the whole walk, from compile to disk; below everything sits the disk storage of data files, the data dictionary and the indices.',
    svg: db15EngineMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the engine map like an examiner',
    steps: [
      'Take the top band first: users arrive through three doors — application programs, query tools, administration tools — and a statement entering any of them meets the same census. The map draws one engine because the census is one, however many callers knock.',
      'So, follow the pipeline inside the query processor: a DML statement is translated by the DML compiler, costed by the query optimizer among the alternative plans, and executed by the query interpreter — translate, choose, run, in exactly that order.',
      'Now, drop one level: the storage manager’s census holds 4 sub-components, and notice the dashed side door on the left — a DDL statement such as create table is a definition, not a query, so it skips the compiler entirely and goes to the DDL interpreter, which files it in the data dictionary.',
      'Check the right band last: the transaction manager’s 3 — concurrency control, recovery, the deadlock echo — stand beside the walk, connected to both other components, because their duty wraps every step from compile to disk rather than occupying one stage of it.',
      'Hence the recitation the examiner wants: 3 components; $4 + 3 + 3 = 10$ sub-components; one disk underneath, holding data files, the data dictionary and the indices; and every arrow on the map is a duty passing from one census line to the next.',
    ],
  },
  {
    kind: 'para',
    text: 'The map’s one honest omission is scale. It draws a single engine because a census of duties does not change when the duties are parallelized: modern engines pay heavy attention to parallel data storage and parallel query processing, and the largest systems run on whole clusters of machines, but a parallel query processor is still a query processor. Where data and processing spread across geographically separated machines, the census holds while the engineering deepens — and that scale-out story belongs, under this book’s no-duplication contract, to the Distributed Systems course and to the Big Data arc. Our job here is each component’s duty; their job is its geography.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'database engine',
        def: 'the program side of a database-management system — the modules that store, retrieve, plan, execute and guard the data, censused at the top level as the storage manager, the query processor and the transaction manager.',
      },
      {
        term: 'storage manager',
        def: 'the component providing the interface between the low-level data stored in the database and the application programs and queries; it stores, retrieves and updates data, translating statements into low-level file-system commands.',
      },
      {
        term: 'query processor',
        def: 'the component that translates nonprocedural, logical-level statements into an efficient sequence of physical-level operations, and executes them.',
      },
      {
        term: 'transaction manager',
        def: 'the component that lets a collection of operations act as one logical unit of work — all-or-none, consistent, persistent and free of interference from concurrent units.',
      },
      {
        term: 'the declarative bargain',
        def: 'the trade at the heart of nonprocedural languages: the caller declares what is wanted and the engine supplies the how — a bargain only affordable if the engine owns a planner.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-db15-b.ts
// ---------------------------------------------------------------------------

function db15ArchitectureSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 940 540" role="img" aria-label="The architecture census in three columns: centralized, where one server machine holds the whole engine and users reach it directly; client and server two tiers, where the application lives at the client and calls the database server through query-language statements; and client and server three tiers, where a front-end browser with no direct database calls talks to an application server holding the business logic, which talks to the database system at the back end.">`
  )
  g.push(
    `<defs><marker id="db15bmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs>`
  )
  g.push(mid(470, 28, 14, '#1e293b', 700, 'The architecture census — centralized · two-tier · three-tier'))
  g.push(`<rect x="24" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(168, 65, 13, '#ffffff', 700, 'centralized'))
  g.push(`<rect x="326" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(470, 65, 13, '#ffffff', 700, 'client/server — two tiers'))
  g.push(`<rect x="628" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(772, 65, 13, '#ffffff', 700, 'client/server — three tiers'))
  g.push(card(68, 92, 200, 50, '#94a3b8', 1))
  g.push(mid(168, 114, 13, '#334155', 700, 'users of every kind'))
  g.push(mid(168, 134, 12, '#64748b', 400, 'terminals in one room'))
  g.push(`<line x1="168" y1="142" x2="168" y2="184" stroke="#334155" stroke-width="1.5" marker-end="url(#db15bmA)"/>`)
  g.push(card(68, 190, 200, 130, '#2563eb', 1.5))
  g.push(mid(168, 214, 13, '#334155', 700, 'one server machine'))
  g.push(mid(168, 236, 12, '#64748b', 400, 'the whole engine lives here'))
  g.push(mid(168, 254, 12, '#64748b', 400, 'query processor +'))
  g.push(mid(168, 272, 12, '#64748b', 400, 'storage manager +'))
  g.push(mid(168, 290, 12, '#64748b', 400, 'transaction manager'))
  g.push(mid(168, 348, 12, '#64748b', 400, 'parallel CPUs on one box'))
  g.push(mid(168, 366, 12, '#64748b', 400, 'keep this same census'))
  g.push(mid(168, 384, 12, '#64748b', 400, 'shared memory, one room'))
  g.push(card(350, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(470, 114, 13, '#334155', 700, 'client machine'))
  g.push(mid(470, 136, 12, '#64748b', 400, 'the application lives here'))
  g.push(`<line x1="470" y1="148" x2="470" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(482, 176, 12, '#64748b', 'network'))
  g.push(card(350, 200, 240, 56, '#2563eb', 1.5))
  g.push(mid(470, 222, 13, '#334155', 700, 'database server'))
  g.push(mid(470, 244, 12, '#64748b', 400, 'the engine, called with queries'))
  g.push(mid(470, 292, 12, '#64748b', 400, 'the client holds the app'))
  g.push(mid(470, 310, 12, '#64748b', 400, 'and the business logic,'))
  g.push(mid(470, 328, 12, '#64748b', 400, 'calling the server through'))
  g.push(mid(470, 346, 12, '#64748b', 400, 'query-language statements'))
  g.push(card(652, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(772, 114, 13, '#334155', 700, 'the client: a front end'))
  g.push(mid(772, 136, 12, '#64748b', 400, 'no direct database calls'))
  g.push(`<line x1="772" y1="148" x2="772" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 176, 12, '#64748b', 'network'))
  g.push(card(652, 200, 240, 56, '#059669', 1.5))
  g.push(mid(772, 222, 13, '#334155', 700, 'application server'))
  g.push(mid(772, 244, 12, '#64748b', 400, 'the business logic lives here'))
  g.push(`<line x1="772" y1="256" x2="772" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 282, 12, '#64748b', 'network'))
  g.push(card(652, 304, 240, 56, '#2563eb', 1.5))
  g.push(mid(772, 326, 13, '#334155', 700, 'database system'))
  g.push(mid(772, 348, 12, '#64748b', 400, 'the engine at the back end'))
  g.push(mid(772, 396, 12, '#64748b', 400, 'browsers and mobile apps'))
  g.push(mid(772, 414, 12, '#64748b', 400, 'at the front; better security'))
  g.push(mid(772, 432, 12, '#64748b', 400, 'and better performance'))
  g.push(card(120, 464, 700, 48, '#94a3b8', 1))
  g.push(mid(470, 486, 12, '#334155', 400, 'whichever tier count a deployment chooses,'))
  g.push(mid(470, 504, 12, '#334155', 400, 'the census inside the engine stays the same 3 components'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15b: Block[] = [
  {
    kind: 'heading',
    text: 'The Sub-Censuses: Who Owns Which Duty',
  },
  {
    kind: 'para',
    text: 'The top census names three components; repair work needs the names under the names. Each component owns a sub-census — a list of sub-components, each again with one duty and one boundary — and the examiner’s identification set lives one level down: nobody is asked merely to recite the storage manager, but everybody is asked which sub-component allocates disk space. Open each of the three in turn, and keep the running witnesses from the last section at your elbow — the query select name from instructor, and the machine that dies between two writes. Every sub-component below is introduced by the witness it touches, because that is how duties are actually remembered.',
  },
  {
    kind: 'para',
    text: 'The file manager manages the allocation of space on disk storage and the data structures used to represent information stored on disk. Two of those structures deserve their first formal meeting here, because every later chapter leans on them. The data files store the database itself — the raw records, whatever their physical layout turns out to be. The data dictionary stores metadata: data about the structure of the database, and in particular the schema — which is why Lesson 1.2’s schema-instance contract has a storage address, and why a schema change is a dictionary write rather than a data-file rewrite. The dictionary is the engine’s own memory of what the data means: the query processor consults it, the authorization and integrity manager consults it, and the DDL interpreter — arriving below — writes it.',
  },
  {
    kind: 'para',
    text: 'The buffer manager is responsible for fetching data from disk into main memory, and deciding what data to cache in main memory. It is the critical sub-component of the storage side, for a plain reason: it is what enables the database to handle data sizes much larger than the size of main memory. Every page a query needs is sought in the buffer first; a hit is served at memory speed, while a miss becomes the file manager’s problem — read the disk, choose a victim page, evict, retry. The eviction policy is the daily weather of database tuning, and the whole office exists because of the census’s founding fact from the last section: the gap between the disk’s pace and the processor’s is where database performance lives or dies. The buffer manager is the toll-keeper of that gap, and a close cousin of the memory-management chapters you met in the Operating Systems book.',
  },
  {
    kind: 'para',
    text: 'The authorization and integrity manager — one sub-component with a double name and a double duty — tests for the satisfaction of integrity constraints and checks the authority of users to access data. This is where Lesson 1.1’s honest echoes finally get owners. The security echo, that not every user should see every datum, is discharged here: a caller’s authority is checked before the access, not policed after it. The integrity echo, that stored values must satisfy certain consistency constraints, is discharged here too: a constraint declared once in the dictionary is enforced by the engine on every write, instead of being re-coded into each of many application programs. That single move — from constraint-in-every-program to constraint-in-the-engine — is one of the quiet victories of the database idea, and it is priced in the exercises at this lesson’s end.',
  },
  {
    kind: 'para',
    text: 'The DDL interpreter interprets DDL statements and records the definitions in the data dictionary. When the administrator issues create table instructor (ID, name, dept_name, salary), no data file is written — the interpreter files a definition: 4 attributes and their types, into the dictionary. In our census it sits under the storage manager, and the seating is argued rather than arbitrary: its output is metadata, and metadata’s home is the dictionary, a storage-side structure. Other censuses — including several you will meet in the literature — seat the DDL interpreter up in the query processor, beside the compiler, on the argument that interpreting is interpreting. The disagreement is real but shallow: the duty is identical in every census, and duties, not addresses, are what examinations and repairs attach to.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Censuses vary — duties do not',
    text: 'Expect to meet the same sub-components under different roofs. Some references seat the DDL interpreter with the query processor; some list the transaction manager among the storage side’s components, because its work lands on stored data. Our census promotes the transaction manager to the top level — its duties span both other components — and seats the DDL interpreter with the dictionary it writes. When a question names a census you did not grow up with, match the duty to the name and no seating can fool you.',
  },
  {
    kind: 'para',
    text: 'The query processor’s census counts three. The DML compiler translates DML statements in a query language into an evaluation plan consisting of low-level instructions that the execution side understands. The plan is the how that the caller declined to write: for our witness query — select name from instructor — the plan is a short sequence of physical steps; for a query joining several relations over a large instance it is a long one. Compilation is where the declarative bargain is cashed: the statement’s meaning is fixed once, and every consequence of it — which structures to touch, in what order — becomes the engine’s to decide rather than the caller’s to know.',
  },
  {
    kind: 'para',
    text: 'A query can usually be translated into any of a number of alternative evaluation plans that all give the same result, and that fact founds the census’s second line: the query optimizer, which picks the lowest-cost evaluation plan from among the alternatives. Cost here is dominated by the physical census’s founding fact — data movement — so the optimizer’s arithmetic is mostly about trips to the disk: which index to use, in which order to combine relations, how much memory each step may claim. The optimizer is the reason physical data independence is affordable: because plans are chosen per statement, the engine can reorganize its physical level, let the optimizer re-cost the alternatives, and leave every caller none the wiser. It is also, historically, the organ that made the relational model viable — a claim the history echo at the lesson’s end will cash out.',
  },
  {
    kind: 'para',
    text: 'The query interpreter executes the low-level instructions generated by the DML compiler — in our census’s naming; the literature also calls this line the query evaluation engine. Naming aside, the duty is single: run the chosen plan, step by step, calling into the storage manager for each page the plan needs. If the census has a hand-off point, this is it. The interpreter is the last sub-component that speaks the language of plans and the first to speak the language of pages, and everything below it belongs to the storage side; our first running witness passes through this hand-off in the exercises, one page request at a time.',
  },
  {
    kind: 'para',
    text: 'The transaction manager’s census counts three as well, and it opens with a definition the rest of this book stands on. A transaction is a collection of operations that performs a single logical function in a database application. The payroll move that must land in 2 files is one transaction; a transfer that must debit one account and credit another is another. Each transaction is a unit of both atomicity and consistency: if the database was consistent when the transaction started, it must be consistent when the transaction terminates successfully — and if it does not terminate, it must leave no trace at all. Each of the census’s three lines answers one way that promise can fail.',
  },
  {
    kind: 'para',
    text: 'Concurrency control owns the interactions among transactions executing at the same time. Two correct programs, interleaved, can produce a wrong database — that is the whole surprise of concurrency — so watch it happen to our instructor roster. The instance holds 4 rows; two hires are processed at the same moment; each program reads the count, adds one, and writes the result back. Run the interleave below and see what the roster says at the end.',
  },
  {
    kind: 'algorithm',
    title: 'The lost-hire interleave — two correct writers, one lost update',
    lines: [
      { code: 's1 · hire-1 reads the roster count: 4', note: 'the instance currently holds 4 rows' },
      { code: 's2 · hire-2 reads the roster count: 4', note: 'the second read races ahead of the first write' },
      { code: 's3 · hire-1 computes 4 + 1 and writes 5', note: 'correct — from its own snapshot' },
      { code: 's4 · hire-2 computes 4 + 1 and writes 5', note: 'overwrites the first result; one hire is lost' },
      { code: 's5 · the roster shows 5, but two hires landed — 6 is correct', note: 'the interleave lost an update no single program would' },
    ],
    note: 'Read it the way the examiner does: neither program is buggy in isolation — the interleave is the bug. Supervision of interleaves is therefore an engine duty, not a caller duty, which is exactly the coordination that file-processing systems could not provide.',
  },
  {
    kind: 'para',
    text: 'The roster ends showing 5 rows where 6 are owed — $4 + 2 = 6$, but the interleave only ever adds one. It is the concurrency-control manager’s job to control the interaction among concurrent transactions so that the database remains consistent: by supervising the read-modify-write pattern, and by making conflicting accesses wait or proceed in a disciplined order, the manager turns two correct programs into one correct interleave. The property it protects is isolation — each transaction proceeds as if it were alone — and the machinery it uses, locks and timestamps and their kin, fills the later chapter that owns this census line.',
  },
  {
    kind: 'para',
    text: 'Recovery owns the failures. A failed transaction must have no effect on the state of the database: the recovery manager must detect the failure and restore the database to the state that existed before the transaction in question started executing. Our second witness — the crash between the debit and the credit, or between the first write of a move and its second — is this manager’s patient. The same manager guards the other edge of time: once a transaction has committed, its effect must survive any later failure, which is durability. Between them, the recovery manager enforces both temporal ends of the all-or-none bargain — no trace if the unit fails, permanent trace once it succeeds.',
  },
  {
    kind: 'para',
    text: 'The deadlock echo is the census’s third line and this book’s loudest cross-reference. Two transactions can each hold what the other waits for — hire-1 locks the roster page and waits for the budget page, while hire-2 locks the budget page and waits for the roster page — and neither can proceed: a deadlock. The theory of deadlocks — the conditions that must all hold, and the detection, prevention and avoidance strategies — is owned by the Operating Systems book’s chapters 4 and 5, and this book echoes it rather than duplicating it: our transactions are the same citizens their processes are, waiting in the same circular way. When you meet deadlock handling again in the transactions chapter of this book, expect to reuse the OS diagnosis, priced in database currency.',
  },
  {
    kind: 'equation',
    latex: '4 + 3 + 3 = 10',
    note: 'The engine census’s arithmetic: 4 sub-components under the storage manager, 3 under the query processor, 3 under the transaction manager — 10 lines of duty in all. Learn the sum cold; examiners love asking how many sub-components a census holds, and every wrong option will be a plausible permutation of these digits.',
  },
  {
    kind: 'table',
    caption: 'The engine census at a glance',
    head: ['Component', 'Sub-components in our census', 'The duty in one line'],
    rows: [
      [
        'storage manager',
        'file manager · buffer manager · authorization and integrity manager · DDL interpreter — 4',
        'the interface between the disk’s raw data and every caller; statements become file-system commands',
      ],
      [
        'query processor',
        'DML compiler · query optimizer · query interpreter — 3',
        'turns a declarative statement into the lowest-cost efficient plan, then runs it',
      ],
      [
        'transaction manager',
        'concurrency control · recovery · the deadlock echo — 3',
        'all-or-none units, conflict-free interleaves, state restored after failure',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The identification set the examiner draws from',
    text: 'GATE CSE Section 9 and UGC NET Unit 4 both mine this census: transactions and concurrency control are named in the ledger, and the component-to-function match is a repeat MCQ shape. Drill it three ways — duty to owning sub-component, sub-component to parent component, parent to sub-census count — and drill it until $4 + 3 + 3 = 10$ is reflex rather than recall.',
  },
  {
    kind: 'heading',
    text: 'The Architecture Census: Where the Engine Sits',
  },
  {
    kind: 'para',
    text: 'A census of duties is one question; a census of addresses is another. The engine’s three components can share one machine, or split their work across several — and where they sit changes who holds what: credentials, business logic, the cost of a network round trip. The architecture census counts three arrangements, and its story, from one machine to three tiers, is roughly the history of enterprise computing in miniature. Keep one rule firmly in hand as you read it: the engine census above never changes — only its address does.',
  },
  {
    kind: 'para',
    text: 'The centralized architecture runs the whole engine on one server machine. Users of every kind — application programs, query tools, administration tools — reach the one engine, and the one engine reaches one disk. Even where the server exploits parallel processing with multiple CPUs, the picture holds: in a shared-memory server all the CPUs access a common shared memory, so the machine is still one address holding one census. The centralized arrangement is not a museum piece — it is the default shape of most databases you will build in this book’s exercises, and the shape against which the tiered arrangements below are defined.',
  },
  {
    kind: 'para',
    text: 'The two-tier, client/server architecture is the first split. The application resides at the client machine and invokes database system functionality at the server machine through query-language statements: the client holds the program and its business logic — the rules of what to do under what conditions — while the server holds the engine and the data. This was the earlier generation of database applications, and you still meet it wherever a professional’s desktop tool talks straight to a database; the analysts’ query tools in the exercises at this lesson’s end are exactly this shape. Its virtue is directness. Its vices are that every client must be trusted with the keys, and that rules shipped to a hundred clients are rules you can no longer change in one place.',
  },
  {
    kind: 'para',
    text: 'The three-tier architecture is the modern arc, and the web pulled it into place. The client machine acts as merely a front end and contains no direct database calls — a web browser or a mobile application is the front end of nearly every database interaction in daily life. The front end communicates with an application server; the business logic — what actions to carry out under what conditions — is embedded in that application server rather than distributed across clients; and the application server, in turn, communicates with the database system to access data. The gains are structural: better security, because the front end holds nothing worth stealing, and better performance, because the logic and its scaling live in one place you can tune. When you check a result, post a form, or read a feed, you are walking this census — front end, application server, database system — and that walk is the point of Illustration 2.',
  },
  {
    kind: 'list',
    items: [
      'centralized — one machine holds the engine and the data; users of every kind reach the one address.',
      'two-tier — the application and its business logic live at the client; the engine serves it through query-language statements across a network.',
      'three-tier — a thin front end with no database calls, an application server holding the business logic, and the database system at the back end.',
    ],
  },
  {
    kind: 'para',
    text: 'Beyond the three arrangements, two words must be declared rather than covered. Parallel databases run the engine across clusters of machines to scale data volume and processing speed, and distributed databases spread storage and query processing across geographically separated machines — both keep this lesson’s census while deepening every line of it, and both belong to other courses: the Distributed Systems arc owns the first, and the Big Data arc owns the scale-out generation that followed it. Our boundary is honest and practical: know that the census survives the cluster, and study the cluster elsewhere.',
  },
  {
    kind: 'figure',
    caption:
      'The architecture census. Left: the centralized picture — one machine holds the whole engine, and users reach it directly. Middle: the two-tier census — the application lives at the client and calls the database server through query-language statements across a network. Right: the three-tier census — a browser-thin front end with no direct database calls, an application server holding the business logic, and the database system at the back end. Under every column, the engine census is unchanged: still the same 3 components.',
    svg: db15ArchitectureSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the tiers',
    steps: [
      'Take the left column first: the centralized census draws one box because there is one address — the whole engine, query processor and storage manager and transaction manager together, on a single machine, reached by users of every kind.',
      'So, the middle column splits the address in two: the client holds the application and its rules, and the network carries query-language statements to a database server that holds the engine. Count the machines, and notice that the rules travel out to the client — which is exactly what the third tier will refuse to do.',
      'Now, the right column splits again: the front end holds no database calls at all, the application server holds the business logic and the credentials, and the database system holds the engine at the back end — three roles, three addresses, one walk.',
      'Check the census under all three columns: it never changes — the same 3 components, the same $4 + 3 + 3$ sub-components; only the address changes, which is why this section is a census of arrangements and not a second engine census.',
      'Hence the examiner’s shortcut: given any deployment story, count the distinct roles — one address is centralized, two addresses with the rules at the client is two-tier, and three addresses with a logic-holding middle is three-tier.',
    ],
  },
  {
    kind: 'para',
    text: 'One more honest note closes the section: the tier census is about applications that use databases, while the engine census is about the database system itself. The reference literature is careful to keep the two censuses separate, and so is the examiner. A three-tier application still contains exactly one database system, and that system still owns all 3 components, whatever tier it happens to sit in.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'data dictionary',
        def: 'the storage-side structure holding metadata about the database — in particular its schema; written by the DDL interpreter and consulted by the query processor and the authorization and integrity manager.',
      },
      {
        term: 'index',
        def: 'a structure that provides fast access to data items, pointing to the items that hold a particular value — the way a library catalogue points to shelves without your walking them.',
      },
      {
        term: 'evaluation plan',
        def: 'the sequence of low-level instructions a DML compiler produces for one statement; usually one of many alternatives that all give the same result, from which the optimizer chooses.',
      },
      {
        term: 'transaction',
        def: 'a collection of operations that performs a single logical function in a database application — the unit of atomicity and consistency.',
      },
      {
        term: 'isolation',
        def: 'the requirement that a transaction proceed as if it were alone on the database, protected by the concurrency-control manager.',
      },
      {
        term: 'business logic',
        def: 'the rules of an application — what actions to carry out under what conditions; in a three-tier architecture it lives in the application server.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-db15-c.ts
// ---------------------------------------------------------------------------

function db15EngineMapSolSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, anchor: string, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const head = (x: number, y: number, w: number, fill: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="24" rx="8" fill="${fill}"/><rect x="${x}" y="${y + 12}" width="${w}" height="12" fill="${fill}"/>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, mk: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1.5" marker-end="url(#${mk})"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 920 570" role="img" aria-label="The engine map: users and applications feed the query processor, whose DML compiler, query optimizer and query interpreter pass work to the storage manager, whose file manager, buffer manager, authorization and integrity manager and DDL interpreter own the disk storage of data files, the data dictionary and the indices; DDL statements take a side door into the storage manager, and the transaction manager, holding concurrency control, recovery and the deadlock echo, watches the whole walk.">`
  )
  g.push(
    `<defs><marker id="db15amA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15amB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs>`
  )
  g.push(mid(460, 30, 14, '#1e293b', 700, 'The engine map — three components over one disk'))
  g.push(card(130, 46, 660, 54, '#94a3b8', 1))
  g.push(mid(460, 68, 13, '#1e293b', 700, 'users and applications'))
  g.push(mid(460, 88, 12, '#64748b', 400, 'application programs · query tools · administration tools'))
  g.push(arrow(400, 100, 400, 132, '#334155', 'db15amA'))
  g.push(side(412, 120, 'start', 12, '#64748b', 'queries and DML statements'))
  g.push(
    `<path d="M 132 100 L 132 256 L 148 288" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15amB)"/>`
  )
  g.push(side(126, 200, 'end', 12, '#64748b', 'DDL statements'))
  g.push(card(150, 140, 470, 96, '#2563eb', 1.5))
  g.push(head(150, 140, 470, '#2563eb'))
  g.push(mid(385, 157, 13, '#ffffff', 700, 'query processor — 3 sub-components'))
  g.push(cell(168, 178, 128, 30))
  g.push(mid(232, 197, 12, '#334155', 400, 'DML compiler'))
  g.push(arrow(298, 193, 312, 193, '#d97706', 'db15amB'))
  g.push(cell(318, 178, 142, 30))
  g.push(mid(389, 197, 12, '#334155', 400, 'query optimizer'))
  g.push(arrow(460, 193, 474, 193, '#d97706', 'db15amB'))
  g.push(cell(482, 178, 128, 30))
  g.push(mid(546, 197, 12, '#334155', 400, 'query interpreter'))
  g.push(mid(385, 226, 12, '#64748b', 400, 'one statement in — the lowest-cost plan out'))
  g.push(card(150, 292, 470, 150, '#2563eb', 1.5))
  g.push(head(150, 292, 470, '#2563eb'))
  g.push(mid(385, 309, 13, '#ffffff', 700, 'storage manager — 4 sub-components'))
  g.push(cell(166, 322, 216, 36))
  g.push(mid(274, 344, 12, '#334155', 400, 'file manager'))
  g.push(cell(392, 322, 216, 36))
  g.push(mid(500, 344, 12, '#334155', 400, 'buffer manager'))
  g.push(cell(166, 364, 216, 44))
  g.push(mid(274, 383, 12, '#334155', 400, 'authorization and'))
  g.push(mid(274, 400, 12, '#334155', 400, 'integrity manager'))
  g.push(cell(392, 364, 216, 44))
  g.push(mid(500, 390, 12, '#334155', 400, 'DDL interpreter'))
  g.push(mid(385, 430, 12, '#64748b', 400, 'the interface between the disk’s raw data and every caller'))
  g.push(card(660, 140, 180, 250, '#059669', 1.5))
  g.push(head(660, 140, 180, '#059669'))
  g.push(mid(750, 157, 12, '#ffffff', 700, 'transaction manager'))
  g.push(cell(676, 176, 148, 30))
  g.push(mid(750, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(676, 214, 148, 30))
  g.push(mid(750, 233, 12, '#334155', 400, 'recovery'))
  g.push(cell(676, 252, 148, 30))
  g.push(mid(750, 271, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(750, 312, 12, '#64748b', 400, 'watches the whole walk'))
  g.push(mid(750, 330, 12, '#64748b', 400, 'from compile to disk'))
  g.push(
    `<line x1="660" y1="170" x2="620" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="170" r="3" fill="#d97706"/><circle cx="620" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<line x1="660" y1="350" x2="620" y2="350" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="350" r="3" fill="#d97706"/><circle cx="620" cy="350" r="3" fill="#d97706"/>`
  )
  g.push(card(150, 470, 690, 64, '#94a3b8', 1))
  g.push(mid(495, 496, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(495, 518, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(arrow(300, 442, 300, 462, '#334155', 'db15amA'))
  g.push(side(312, 458, 'start', 12, '#64748b', 'low-level file commands'))
  g.push(arrow(560, 466, 560, 444, '#334155', 'db15amA'))
  g.push(side(572, 458, 'start', 12, '#64748b', 'data pages'))
  g.push('</svg>')
  return g.join('')
}

function db15ArchitectureSolSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 940 540" role="img" aria-label="The architecture census in three columns: centralized, where one server machine holds the whole engine and users reach it directly; client and server two tiers, where the application lives at the client and calls the database server through query-language statements; and client and server three tiers, where a front-end browser with no direct database calls talks to an application server holding the business logic, which talks to the database system at the back end.">`
  )
  g.push(
    `<defs><marker id="db15bmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs>`
  )
  g.push(mid(470, 28, 14, '#1e293b', 700, 'The architecture census — centralized · two-tier · three-tier'))
  g.push(`<rect x="24" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(168, 65, 13, '#ffffff', 700, 'centralized'))
  g.push(`<rect x="326" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(470, 65, 13, '#ffffff', 700, 'client/server — two tiers'))
  g.push(`<rect x="628" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(772, 65, 13, '#ffffff', 700, 'client/server — three tiers'))
  g.push(card(68, 92, 200, 50, '#94a3b8', 1))
  g.push(mid(168, 114, 13, '#334155', 700, 'users of every kind'))
  g.push(mid(168, 134, 12, '#64748b', 400, 'terminals in one room'))
  g.push(`<line x1="168" y1="142" x2="168" y2="184" stroke="#334155" stroke-width="1.5" marker-end="url(#db15bmA)"/>`)
  g.push(card(68, 190, 200, 130, '#2563eb', 1.5))
  g.push(mid(168, 214, 13, '#334155', 700, 'one server machine'))
  g.push(mid(168, 236, 12, '#64748b', 400, 'the whole engine lives here'))
  g.push(mid(168, 254, 12, '#64748b', 400, 'query processor +'))
  g.push(mid(168, 272, 12, '#64748b', 400, 'storage manager +'))
  g.push(mid(168, 290, 12, '#64748b', 400, 'transaction manager'))
  g.push(mid(168, 348, 12, '#64748b', 400, 'parallel CPUs on one box'))
  g.push(mid(168, 366, 12, '#64748b', 400, 'keep this same census'))
  g.push(mid(168, 384, 12, '#64748b', 400, 'shared memory, one room'))
  g.push(card(350, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(470, 114, 13, '#334155', 700, 'client machine'))
  g.push(mid(470, 136, 12, '#64748b', 400, 'the application lives here'))
  g.push(`<line x1="470" y1="148" x2="470" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(482, 176, 12, '#64748b', 'network'))
  g.push(card(350, 200, 240, 56, '#2563eb', 1.5))
  g.push(mid(470, 222, 13, '#334155', 700, 'database server'))
  g.push(mid(470, 244, 12, '#64748b', 400, 'the engine, called with queries'))
  g.push(mid(470, 292, 12, '#64748b', 400, 'the client holds the app'))
  g.push(mid(470, 310, 12, '#64748b', 400, 'and the business logic,'))
  g.push(mid(470, 328, 12, '#64748b', 400, 'calling the server through'))
  g.push(mid(470, 346, 12, '#64748b', 400, 'query-language statements'))
  g.push(card(652, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(772, 114, 13, '#334155', 700, 'the client: a front end'))
  g.push(mid(772, 136, 12, '#64748b', 400, 'no direct database calls'))
  g.push(`<line x1="772" y1="148" x2="772" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 176, 12, '#64748b', 'network'))
  g.push(card(652, 200, 240, 56, '#059669', 1.5))
  g.push(mid(772, 222, 13, '#334155', 700, 'application server'))
  g.push(mid(772, 244, 12, '#64748b', 400, 'the business logic lives here'))
  g.push(`<line x1="772" y1="256" x2="772" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 282, 12, '#64748b', 'network'))
  g.push(card(652, 304, 240, 56, '#2563eb', 1.5))
  g.push(mid(772, 326, 13, '#334155', 700, 'database system'))
  g.push(mid(772, 348, 12, '#64748b', 400, 'the engine at the back end'))
  g.push(mid(772, 396, 12, '#64748b', 400, 'browsers and mobile apps'))
  g.push(mid(772, 414, 12, '#64748b', 400, 'at the front; better security'))
  g.push(mid(772, 432, 12, '#64748b', 400, 'and better performance'))
  g.push(card(120, 464, 700, 48, '#94a3b8', 1))
  g.push(mid(470, 486, 12, '#334155', 400, 'whichever tier count a deployment chooses,'))
  g.push(mid(470, 504, 12, '#334155', 400, 'the census inside the engine stays the same 3 components'))
  g.push('</svg>')
  return g.join('')
}

function db15QueryPathSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 820 730" role="img" aria-label="The query path: a declarative query arrives, the DML compiler builds an evaluation plan, the query optimizer picks the cheapest of the alternative plans, the query interpreter executes it, the storage manager checks authorization and integrity, the buffer manager serves a page from memory or the file manager reads it from disk, and the answer returns to the caller as a table; the transaction manager wraps the whole walk, and DDL statements take a side door to the DDL interpreter.">`
  )
  g.push(
    `<defs><marker id="db15cqD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15cqA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker><marker id="db15cqV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker></defs>`
  )
  g.push(mid(410, 26, 14, '#1e293b', 700, 'The query path — one statement’s walk through the engine'))
  g.push(card(90, 46, 440, 60, '#94a3b8', 1))
  g.push(mid(310, 68, 13, '#334155', 700, 'a declarative query arrives — what, not how'))
  g.push(mid(310, 92, 12, '#64748b', 400, 'select name from instructor;'))
  g.push(`<line x1="310" y1="106" x2="310" y2="134" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 140, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 160, 13, '#2563eb', 700, 'the DML compiler'))
  g.push(mid(310, 178, 12, '#334155', 400, 'builds an evaluation plan of low-level steps'))
  g.push(`<line x1="310" y1="190" x2="310" y2="216" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 220, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 240, 13, '#2563eb', 700, 'the query optimizer'))
  g.push(mid(310, 258, 12, '#334155', 400, 'same answer, many plans — it picks the cheapest'))
  g.push(`<line x1="310" y1="270" x2="310" y2="296" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 300, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 320, 13, '#2563eb', 700, 'the query interpreter'))
  g.push(mid(310, 338, 12, '#334155', 400, 'runs the chosen plan, step by step'))
  g.push(`<line x1="310" y1="350" x2="310" y2="376" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 380, 440, 64, '#059669', 1.5))
  g.push(mid(310, 402, 13, '#059669', 700, 'into the storage manager'))
  g.push(mid(310, 421, 12, '#334155', 400, 'the authorization and integrity manager checks access'))
  g.push(mid(310, 439, 12, '#334155', 400, 'the DDL interpreter files definitions in the dictionary'))
  g.push(`<line x1="310" y1="444" x2="310" y2="474" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 480, 440, 64, '#059669', 1.5))
  g.push(mid(310, 502, 13, '#059669', 700, 'the buffer manager'))
  g.push(mid(310, 521, 12, '#334155', 400, 'a page already in memory is a hit — served at once'))
  g.push(mid(310, 539, 12, '#334155', 400, 'a miss: the file manager reads it from the disk'))
  g.push(`<line x1="310" y1="544" x2="310" y2="574" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 580, 440, 54, '#94a3b8', 1))
  g.push(mid(310, 602, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(310, 622, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(card(600, 140, 180, 300, '#059669', 1.5))
  g.push(`<rect x="600" y="140" width="180" height="24" rx="8" fill="#059669"/>`)
  g.push(`<rect x="600" y="152" width="180" height="12" fill="#059669"/>`)
  g.push(mid(690, 157, 12, '#ffffff', 700, 'the transaction manager'))
  g.push(cell(614, 176, 152, 30))
  g.push(mid(690, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(614, 220, 152, 30))
  g.push(mid(690, 239, 12, '#334155', 400, 'recovery'))
  g.push(cell(614, 264, 152, 30))
  g.push(mid(690, 283, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(690, 322, 12, '#64748b', 400, 'wraps the whole walk:'))
  g.push(mid(690, 340, 12, '#64748b', 400, 'all-or-none steps,'))
  g.push(mid(690, 358, 12, '#64748b', 400, 'state restored after a'))
  g.push(mid(690, 376, 12, '#64748b', 400, 'crash — no lost updates'))
  g.push(
    `<line x1="600" y1="170" x2="540" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqA)"/><circle cx="600" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<path d="M 690 440 L 690 505 L 540 505" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqA)"/><circle cx="690" cy="440" r="3" fill="#d97706"/>`
  )
  g.push(
    `<path d="M 90 78 L 46 78 L 46 402 L 84 402" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqV)"/>`
  )
  g.push(
    `<path d="M 90 607 L 20 607 L 20 76 L 84 76" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#db15cqA)"/>`
  )
  g.push(`<line x1="90" y1="664" x2="130" y2="664" stroke="#d97706" stroke-width="1.5"/>`)
  g.push(side(142, 668, 12, '#334155', 'the answer returns to the caller as a table of names'))
  g.push(`<line x1="90" y1="688" x2="130" y2="688" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(142, 692, 12, '#334155', 'DDL statements take the side door — the DDL interpreter files them'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15c: Block[] = [
  {
    kind: 'heading',
    text: 'The History Echo, and the Road Map in Disguise',
  },
  {
    kind: 'para',
    text: 'The engine census did not arrive fully assembled; it accreted, and the accretion order explains the parts. In the 1950s and early 1960s, data lived on magnetic tapes: processing was sequential — a payroll run read a master tape alongside a deck of raise cards in the same sorted order, and wrote a new master tape — and that era’s deepest lesson was that the medium dictates the method. The late 1960s and early 1970s brought hard disks into widespread use, and direct access changed everything: any location on the disk could be reached without walking to it, so data escaped the sequential treadmill. With the disk came the first data models built to exploit it — the network and hierarchical families of Lesson 1.2’s census — which stored lists and trees on disk and let programmers construct and manipulate those structures themselves, coding procedurally and carrying efficiency in their own heads.',
  },
  {
    kind: 'para',
    text: 'Then came the turn. A landmark 1970 paper by Edgar Codd defined the relational model and nonprocedural ways of querying it — declare what you want, not how to walk to it — and its simplicity, together with the possibility of hiding implementation details completely from the programmer, was enticing indeed. It was also, at first, dismissed: relational systems were perceived as too slow beside the established network and hierarchical engines, whose programmers still hand-planned every navigation. What changed the verdict was engine work. Projects such as System R at IBM Research and Ingres at Berkeley built the techniques — compilation, optimization, efficient execution — that let a declarative statement run as fast as a hand-navigated one, and the first commercial relational products followed. By the early 1980s relational databases were competitive even on performance, and from there the model went on to reign; Codd’s contribution was later recognized with computing’s highest honour, the Turing Award.',
  },
  {
    kind: 'para',
    text: 'Read that history through this lesson’s census and it stops being trivia. The relational model’s whole wager was the declarative bargain, and the declarative bargain is unaffordable without an engine that owns the planning: the DML compiler to translate, the query optimizer to choose among alternative plans, the query interpreter to execute. The ancestors lost ground not because their structures were bad but because they pushed the planning duty onto every programmer — the network and hierarchical programmer navigated, while the relational user simply asked. The optimizer is not an accessory of the relational model; it is the organ that made the model viable. That is why the census, and not the syntax, is the real history of the field.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: '1970 — the paper that turned a census into a machine',
    text: 'Codd’s paper defined the relational model together with nonprocedural querying, and the two halves had to arrive together: a nonprocedural language with no engine to plan for it would have stayed a toy. The performance doubts of the following decade were doubts about the engine, not about the model — and System R and Ingres answered them by building the query processor’s census, at which point the relational model’s ergonomics won the market. When you meet the optimizer in this book’s later chapters, meet it as the organ that paid for Codd’s wager.',
  },
  {
    kind: 'para',
    text: 'The newest echo runs the argument in reverse. Through the 2000s the data grew stranger — posts, connections, documents, streams — and the web’s scale demanded clusters of machines. A generation of so-called NoSQL systems chose lightweight data management, named originally for their lack of the query language SQL, a name later read as not only SQL. Two freedoms were bought by trading against the census. Against the query processor they traded declarative querying: programmers gained flexibility in data shape and paid for it by writing their own access logic again. Against the transaction manager they traded strict consistency, adopting eventual consistency — distributed copies of data may be inconsistent for a while, so long as they converge in the absence of further updates. By the 2010s the bill came due, and those systems began adding back stricter consistency and higher-level querying, walking home toward the census they had left. The moral is the census’s own: you can trade a component away, but you cannot trade its duty away — you can only choose who pays it.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The 1950s and early 1960s — magnetic tapes: sequential processing; the medium dictates the method.',
      'The late 1960s and 1970s — hard disks bring direct access; the network and hierarchical ancestors let programmers navigate lists and trees themselves.',
      '1970 — Codd’s relational paper defines the model and nonprocedural querying, which must now wait for an engine that can plan.',
      'The early 1980s — System R and Ingres make the relational engine fast, and the model goes on to reign.',
      'The 2000s and 2010s — the web’s 24 × 7 scale; NoSQL trades against the census, then trades much of it back.',
    ],
  },
  {
    kind: 'para',
    text: 'So the census is the book’s table of contents in disguise. The chapters ahead of this one take the components one by one: SQL, the query processor’s incoming voice, is chapter 3’s subject, and chapters 5 through 9 of this book own the engine’s components in turn. When a chapter opens, ask which census line it serves — the question turns a table of contents into a single picture you already hold, and it keeps this book from reading as a sequence of topics rather than as one machine examined part by part. That is the practical gift of the lesson: from here on, no chapter introduces a subsystem; each deepens a subsystem you have already placed on the map.',
  },
  {
    kind: 'para',
    text: 'One last lens before the exercises. The GATE CSE Section 9 ledger names — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — is this chapter’s syllabus in miniature, and this lesson serves the last two names directly while previewing the third. The component-to-function match reappears in every format this book trains you for: as a one-mark question it asks for a name against a duty; as a two-mark question it asks for a sub-census count; as an aptitude answer it asks which component a failure story implicates. You now hold all three answers for every line of the census — and the quiz and exercises below exist to make you prove it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'atomicity',
        def: 'the all-or-none requirement: a transaction happens in its entirety or leaves no trace — the recovery manager’s duty when the unit fails.',
      },
      {
        term: 'consistency',
        def: 'the requirement that a transaction carry a consistent database state into a consistent one; constraints declared once in the dictionary are the engine’s share of that work.',
      },
      {
        term: 'durability',
        def: 'the requirement that a committed transaction’s effect survive any later failure — the recovery manager’s duty at the other edge of time.',
      },
      {
        term: 'three-tier architecture',
        def: 'the modern arrangement — a front end with no database calls, an application server holding the business logic, and the database system at the back end.',
      },
      {
        term: 'eventual consistency',
        def: 'the NoSQL-era trade: distributed copies of data may disagree for a while, so long as they converge in the absence of further updates.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which component provides the interface between the low-level data stored in the database and the application programs and queries submitted to the system?',
        options: [
          'The query optimizer, because it picks the cheapest evaluation plan before any data is touched.',
          'The buffer manager, because it fetches pages from disk into main memory.',
          'The storage manager, because it stores, retrieves and updates data, translating statements into low-level file-system commands.',
          'The DDL interpreter, because it records schema definitions in the data dictionary.',
          'The transaction manager, because it keeps concurrent executions free of conflict.',
        ],
        answer: 2,
        explain:
          'The definition is the census line itself: the storage manager is the interface between the low-level stored data and every application program and query, and its verbs — store, retrieve, update — come with the duty of translating statements into low-level file-system commands. The optimizer option fails because the optimizer lives inside the query processor and only chooses among plans that already exist; it never touches stored data. The buffer-manager option names a part where the whole is asked for — the buffer manager is one sub-component of the storage manager, the page-moving part. The DDL-interpreter option fails because that sub-component serves definitions only, filing them in the data dictionary; it is not the general interface. The transaction-manager option confuses guarding correctness of executions with owning access to the bytes.',
      },
      {
        q: 'One declarative statement arrives at the engine. Which pairing correctly names the sub-component that first translates it, and the one that then chooses among the alternative plans?',
        options: [
          'The query interpreter translates it, and the DML compiler chooses among the plans.',
          'The DML compiler translates it into an evaluation plan, and the query optimizer chooses the lowest-cost plan.',
          'The buffer manager translates it, and the authorization and integrity manager chooses.',
          'The DDL interpreter translates it, and the file manager chooses.',
          'The recovery manager translates it, and concurrency control chooses.',
        ],
        answer: 1,
        explain:
          'The DML compiler translates DML statements into an evaluation plan of low-level instructions, and because a query usually has many alternative plans that all give the same result, the query optimizer picks the lowest-cost one — the two halves of the query processor’s census. The first option reverses the pair: the query interpreter executes the chosen plan and translates nothing. The third option puts a page-mover in a parser’s job and a guard in a planner’s — the buffer manager moves pages, and the authorization and integrity manager tests constraints and authority. The fourth option confuses the two languages: the DDL interpreter files definitions, and the file manager allocates disk space. The fifth option drags the transaction manager’s sub-census into the query processor’s work — recovery and concurrency control never compile statements.',
      },
      {
        q: 'In our census, how many sub-components does the storage manager own, and which of them tests that integrity constraints are satisfied and that users are authorized to access data?',
        options: [
          '3 sub-components, and the file manager does the testing.',
          '3 sub-components, and the buffer manager does the testing.',
          '4 sub-components, and the DDL interpreter does the testing.',
          '4 sub-components, and the authorization and integrity manager does the testing.',
          '4 sub-components, and the file manager does the testing.',
        ],
        answer: 3,
        explain:
          'Our census seats four sub-components under the storage manager — the file manager, the buffer manager, the authorization and integrity manager, and the DDL interpreter — and the testing duty is in the third name itself: it tests whether integrity constraints are satisfied and checks the authority of users to access data. The options that count 3 confuse the storage census with the query processor’s census of 3, and neither the file manager nor the buffer manager is a tester in any census — one allocates disk space and manages the on-disk structures, the other moves pages into memory. Of the options that count 4, the DDL-interpreter option misfiles the duty, since the interpreter records definitions in the data dictionary, and the file-manager option fails the same way — allocation is not examination.',
      },
      {
        q: 'A transfer debits one record, and the machine crashes before the matching credit lands. Which sub-census owns the repair, and which property names the all-or-none requirement the repair enforces?',
        options: [
          'Concurrency control owns the repair, and the property is isolation.',
          'The deadlock echo owns the repair, and the property is consistency.',
          'The buffer manager owns the repair, and the property is durability.',
          'The query optimizer owns the repair, and the property is consistency.',
          'Recovery owns the repair, and the property is atomicity.',
        ],
        answer: 4,
        explain:
          'A failed unit of work must have no effect on the database state: the recovery manager’s duty is to detect the failure and restore the state that existed before the transaction started, and the all-or-none requirement it enforces is atomicity. The concurrency-control option guards units that overlap in time, not machines that die — no second transaction is involved, so isolation is not the property at stake. The deadlock-echo option concerns two units each waiting on the other — the Operating Systems book’s chapter 4 and 5 ground — and consistency is the requirement that a successful unit carry a consistent state into a consistent one, which is not what failed here. The buffer-manager option caches pages and owns no repair policy. The optimizer option chooses plans and has nothing to unwind.',
      },
      {
        q: 'Students reach a university portal through browsers; the portal’s rules — what a registration may do, and under what conditions — run on a server that alone talks to the database system. Which architecture is this, and where does the business logic live?',
        options: [
          'Three-tier — the business logic lives in the application server.',
          'Two-tier — the business logic lives in the client application.',
          'Three-tier — the business logic lives in the database server.',
          'Centralized — the business logic lives on the one server machine.',
          'Three-tier — the business logic lives in the browser.',
        ],
        answer: 0,
        explain:
          'Browsers are front ends that hold no direct database calls; they communicate with an application server, the business logic — what actions to carry out under what conditions — is embedded in that application server, and the application server alone communicates with the database system: the three-tier census exactly. The two-tier option describes the earlier generation, in which the application resides at the client machine. The database-server option misplaces the logic, since the back end holds the engine and the data rather than the rules. The centralized option collapses the three distinct roles onto one machine serving everyone directly. The browser option contradicts the whole point of the third tier — the front end is deliberately thin, holding no database calls and therefore no logic worth stealing.',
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
            q: 'The duty roster. Five one-line duties are listed below. For each, name the sub-component that owns it in our census: (a) allocating space on disk storage and managing the data structures that represent information stored on disk; (b) fetching data from disk into main memory and deciding what to cache; (c) testing that integrity constraints are satisfied and that users are authorized; (d) recording a create table definition in the data dictionary; (e) choosing the lowest-cost plan among the alternatives for one query.',
            solution: [
              'Take each duty as a phrase and hunt for its verb in the census: the census is a duty list first and a name list second, so the verb is the whole game.',
              'So, duty (a) speaks of allocation on disk and of the structures that live there — that is the file manager’s brief, filed under the storage manager.',
              'Now, duty (b) is all about pages moving between disk and memory and about what stays cached — the buffer manager, the sub-component that lets the database hold data much larger than main memory.',
              'Check duties (c) and (d) against the storage census as well: (c) names the testing of constraints and authority — the authorization and integrity manager; (d) is a definition being filed as metadata — the DDL interpreter, which records DDL statements in the data dictionary.',
              'Hence duty (e) is the odd one out in the best way: choosing the cheapest among many plans that give the same answer is the query optimizer — the only duty of the five that lives outside the storage manager, in the query processor’s pipeline.',
            ],
            answer:
              'file manager · buffer manager · authorization and integrity manager · DDL interpreter · query optimizer',
            figures: [
              {
                caption:
                  'The engine map, re-read as a duty roster: each of the five duties in this exercise is one sub-panel under its owner, and the only duty that leaves the storage side — choosing the cheapest plan — belongs to the query optimizer in the pipeline above.',
                svg: db15EngineMapSolSvg(),
              },
            ],
          },
          {
            q: 'Census arithmetic. Our census counts 3 components: the storage manager owns 4 sub-components, the query processor 3, and the transaction manager 3. How many sub-components does the whole census hold? Then suppose a different census seats the DDL interpreter beside the DML compiler in the query processor instead of in the storage manager — does the total change?',
            solution: [
              'Take the three sub-censuses as separate piles: 4 under storage, 3 under query processing, 3 under transactions.',
              'So, the total is $4 + 3 + 3 = 10$ sub-components distributed across the 3 components.',
              'Now, re-seat the DDL interpreter as the question asks: the storage census drops to 3, and the query-processor census rises to 4.',
              'Check the new total: $3 + 4 + 3 = 10$ — unchanged, because re-seating moves a sub-component; it does not delete one or add one.',
              'Hence the lesson for the exam: the count 10 is stable, but the seating is a census convention. Read the duty before the address, and no seating can fool you.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The walk of one statement. An analyst submits the declarative statement select name from instructor to the engine. Walk it through the census station by station, and explain why the analyst never names a file.',
            solution: [
              'Take the statement as it stands: it is declarative — it says what is wanted, every name in the instructor relation, and not how to get it — so the engine owes it a plan.',
              'So, the DML compiler translates it into an evaluation plan of low-level instructions; the query optimizer then picks the lowest-cost plan among the alternatives that all return the same answer; and the query interpreter executes that plan, step by step.',
              'Now, the interpreter’s steps call into the storage manager: the authorization and integrity manager checks the caller first, then the buffer manager serves the needed pages from memory on a hit, or asks the file manager to read them from the disk on a miss.',
              'Check the whole trip against the figure: statement, then compiler, optimizer, interpreter, then storage manager, buffer or file, then disk storage — and the answer returns to the caller as a table, one column of names.',
              'Hence the analyst never names a file because naming files is the plan’s job, not the caller’s: the declarative bargain, delivered by the query processor’s census, is precisely that the how belongs to the engine.',
            ],
            figures: [
              {
                caption:
                  'The query path. The statement walks down the engine — compiled, costed, executed, then into the storage manager where access is checked and pages are served from memory or read from the disk — and the answer returns to the caller as a table; the transaction manager wraps the whole walk.',
                svg: db15QueryPathSvg(),
              },
            ],
          },
          {
            q: 'The lost hire. The instructor instance holds 4 rows at some moment. Two hires are processed concurrently: both programs read the count 4, both add one, and both write 5 back. What does the roster show, what should it show, and which sub-census owns the repair?',
            solution: [
              'Take the two programs as they run: each reads the same count, 4, before either write lands.',
              'So, each computes 4 + 1 = 5 and writes 5 — the second write overwrites the first instead of building on it.',
              'Now, read the roster: it shows 5 rows although two hires succeeded, and the correct instance is 6 rows, since $4 + 2 = 6$ — one hire has been lost inside the interleave.',
              'Check the census for the owner: this is an interaction between concurrent units of work, so the repair belongs to the transaction manager’s concurrency-control sub-census, whose duty is that concurrent executions proceed without conflict — the property is isolation.',
              'Hence the pattern to remember: concurrent read-modify-write on one shared value needs supervision, and the supervision is an engine duty rather than a caller duty — exactly the coordination the file-processing systems of Lesson 1.1 could not provide.',
            ],
          },
          {
            q: 'Tier placement. A firm has two populations of users. Its analysts want to run their own query tools against the database from their desktops. Its customers must reach the same data through a public web storefront, and a stolen store computer must not leak database credentials. Assign each population an architecture, and defend the storefront choice in the census’s own words.',
            solution: [
              'Take the analysts first: they are sophisticated users running their own tools, and the application — the tool plus its rules — can live at the client machine.',
              'So, the analysts fit the two-tier census: the application resides at the client and invokes database system functionality at the server machine through query-language statements.',
              'Now, the storefront is different in kind: a browser is a front end that holds no direct database calls, so it cannot hold credentials either.',
              'Check the three-tier census against the requirement: the client acts as a mere front end, the business logic — and with it every credential — lives in the application server, and the application server alone communicates with the database system at the back end.',
              'Hence the assignment: analysts two-tier, storefront three-tier. The security argument is structural — what the front end never holds, a thief can never take from it — and the census adds that three-tier designs also give better performance.',
            ],
            figures: [
              {
                caption:
                  'The architecture census, read for placement: the analysts’ tools fit the middle column, where the application lives at the client; the storefront fits the right column, where the front end holds no database calls and the business logic lives in the application server.',
                svg: db15ArchitectureSolSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The full-engine audit. One working day: (i) the administrator issues create table instructor (ID, name, dept_name, salary); (ii) an analyst runs select name from instructor; (iii) at mid-afternoon the machine crashes during a multi-step update after its first write has landed. Audit all 3 events — name every component and sub-component that acts, and the property at stake in event (iii).',
            solution: [
              'Take event (i) first: a DDL statement is a definition, not a query — it takes the side door, and the DDL interpreter records the 4-column definition in the data dictionary, the storage-side metadata structure; no data file is written.',
              'So, event (ii) is the query path proper: the DML compiler builds the plan, the optimizer picks the lowest-cost one, the interpreter executes it, and the storage manager — authorization check, then the buffer manager on a hit or the file manager on a miss — reads the data files that hold the instructor relation.',
              'Now, event (iii): the first write of a multi-step unit has landed and the machine dies mid-unit — the database is caught between consistent states.',
              'Check the property at stake: all-or-none — atomicity. A failed unit must leave no effect, so the recovery manager restores the state that existed before the unit started, while durability is the mirror duty for units that had already committed.',
              'Check the census’s span during the crash as well: concurrency control was idle because only one unit was running, the query processor had finished its work, and the pages were mid-flight on the storage side — the recovery sub-census is the only line that can put the state back.',
              'Hence the audit’s shape: one definition filed, one query planned and answered, one crash unwound — and all 3 components, $4 + 3 + 3 = 10$ sub-components among them, earn their census line in a single ordinary day.',
            ],
            figures: [
              {
                caption:
                  'The query path, read with its side door: DDL statements such as create table skip the compiler and go straight to the DDL interpreter, while the query path proper runs down the spine — the audit’s three events walk this one figure in different directions.',
                svg: db15QueryPathSvg(),
              },
            ],
          },
          {
            q: 'The history echo, argued. Name the ancestors of the relational model and the year of the turn. Then argue, in two steps, why the engine census explains the relational victory — and why the NoSQL movement’s eventual-consistency line is best read as a trade against one specific census line.',
            solution: [
              'Take the ancestors first: the 1950s and early 1960s were the magnetic-tape era of sequential processing, and the late 1960s and early 1970s brought hard disks, direct access, and with them the network and hierarchical models, in which programmers navigated lists and trees themselves and carried efficiency in their own heads.',
              'So, the turn: Codd’s 1970 landmark paper defined the relational model and nonprocedural querying — say what, not how — a bargain users could not refuse if the engine could keep it.',
              'Now, the census argument, step one: nonprocedural access is only usable when the engine owns the planning — the DML compiler and the query optimizer are the organs that make the declarative bargain affordable, which is why the early performance doubts dissolved only after System R at IBM Research and Ingres at Berkeley built efficient relational engines, and why the relational model was competitive even on speed by the early 1980s.',
              'Check step two against the NoSQL line: those systems traded away strict consistency for scalability and availability, adopting eventual consistency — distributed copies may disagree so long as they converge in the absence of further updates — which is a direct trade against the transaction manager’s census, and the 2010s partially reversed it as the systems added back stricter consistency and higher-level querying.',
              'Hence the thesis you can carry to an aptitude answer: whoever owns the optimizer owns the ergonomics, and whoever keeps the transaction census owns the trust — the engine census is the argument the whole history runs on.',
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-db1R-a.ts
// ---------------------------------------------------------------------------

// ── SVG builders for lesson 1.R (the DLD slate palette, pure computed strings) ──

export function db1RConceptMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const boxW = 158
  const boxH = 118
  const boxY = 110
  const boxes = [
    { x: 22, tag: 'seat 1.1', title: 'The file problem', lines: ['12 rows in 2 files', '6 duplicated values', 'd = 2 → 2 copies'] },
    { x: 204, tag: 'seat 1.2', title: 'The contract', lines: ['schema = the type', 'instance = the values', '4 columns · 4 → 5 rows'] },
    { x: 386, tag: 'seat 1.3', title: 'The levels', lines: ['external · conceptual', 'internal', '2 independences'] },
    { x: 568, tag: 'seat 1.4', title: 'The families', lines: ['4 classic families', '5 enhanced families', 'relational = the spine'] },
    { x: 750, tag: 'seat 1.5 · 4/3/3', title: 'The engine', lines: ['storage manager', 'query processor', 'transaction manager'] },
  ]
  const edges = [
    { cx: 192, l1: 'the anomaly forces', l2: 'the contract' },
    { cx: 374, l1: 'the contract needs', l2: 'insulation' },
    { cx: 556, l1: 'the levels describe', l2: 'data in families' },
    { cx: 738, l1: 'the families ride', l2: 'the engine' },
  ]
  const chips = [
    { x: 40, w: 210, label: 'one fact stored once', sub: 'rides edge 1' },
    { x: 270, w: 170, label: 'type vs value', sub: 'lives in the contract' },
    { x: 460, w: 200, label: 'insulation — 2 independences', sub: 'rides the ladder' },
  ]
  const boxSvg = boxes
    .map(
      (b) =>
        `<g><rect x="${b.x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
        `<text x="${b.x + boxW / 2}" y="${boxY + 24}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${b.tag}</text>` +
        `<text x="${b.x + boxW / 2}" y="${boxY + 45}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>${b.title}</text>` +
        b.lines
          .map(
            (l, i) =>
              `<text x="${b.x + boxW / 2}" y="${boxY + 67 + i * 17}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${l}</text>`
          )
          .join('') +
        `</g>`
    )
    .join('')
  const arrowSvg = boxes
    .slice(0, 4)
    .map(
      (b, i) =>
        `<line x1="${b.x + boxW + 3}" y1="${boxY + 59}" x2="${boxes[i + 1].x - 3}" y2="${boxY + 59}" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RCmArrow)"/>`
    )
    .join('')
  const edgeSvg = edges
    .map(
      (e) =>
        `<line x1="${e.cx}" y1="232" x2="${e.cx}" y2="262" stroke="#d97706" stroke-width="1.5"/>` +
        `<text x="${e.cx}" y="281" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l1}</text>` +
        `<text x="${e.cx}" y="298" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l2}</text>`
    )
    .join('')
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="${c.x}" y="366" width="${c.w}" height="24" rx="12" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="${c.x + c.w / 2}" y="383" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>` +
        `<text x="${c.x + c.w / 2}" y="405" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${c.sub}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 950 434" role="img" aria-label="Unit 1 concept map: five seat nodes from the file problem through the contract, the levels and the families to the engine, joined by four named edges, with the three bloodlines banded beneath." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db1RCmArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker></defs>
<text x="475" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Unit 1 · The Database Idea — the concept map</text>
<text x="475" y="54" text-anchor="middle" font-size="12" fill="#64748b">five seats, four named edges, one spine — read left to right, then the bloodlines below</text>
${boxSvg}
${arrowSvg}
${edgeSvg}
<rect x="22" y="330" width="886" height="86" rx="10" fill="#e2e8f0"/>
<text x="40" y="354" font-size="12" font-weight="700" fill="#334155" ${halo}>THE THREE BLOODLINES</text>
${chipSvg}
<text x="795" y="378" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>each bloodline returns</text>
<text x="795" y="395" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>in every later chapter</text>
</svg>`
}

export function db1RWeekSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const days = [
    { tag: 'Day 1', l1: 'two-file roster', l2: '12 rows · d = 2', l3: 'recount the rows' },
    { tag: 'Day 2', l1: 'schema vs instance', l2: '4 columns · 4 → 5', l3: 'replay the hire' },
    { tag: 'Day 3', l1: 'the 3-level ladder', l2: '2 independences', l3: 'say both directions' },
    { tag: 'Day 4', l1: 'the family census', l2: '4 + 5 families', l3: 'name the five tells' },
    { tag: 'Day 5', l1: 'the engine census', l2: '3 parts · 4 / 3 / 3', l3: 'match the jobs' },
    { tag: 'Day 6', l1: 'map + self-test', l2: 'redraw all 4 edges', l3: 'then take the quiz' },
    { tag: 'Day 7', l1: 'the doorstep', l2: 'preview ch.2', l3: 'the spine awaits' },
  ]
  const w = 128
  const h = 96
  const pitch = 140
  const x0 = 21
  const floor = 430
  const yOf = (i: number) => 318 - 25 * i
  const stemSvg = days
    .map((_, i) => {
      const x = x0 + i * pitch
      const fill = i < 5 ? '#2563eb' : '#059669'
      return `<rect x="${x}" y="${yOf(i)}" width="${w}" height="${floor - yOf(i)}" fill="${fill}" opacity="0.10"/>`
    })
    .join('')
  const panelSvg = days
    .map((d, i) => {
      const x = x0 + i * pitch
      const y = yOf(i)
      const stroke = i < 5 ? '#2563eb' : '#059669'
      return (
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>` +
        `<text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>${d.tag}</text>` +
        `<text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${d.l1}</text>` +
        `<text x="${x + w / 2}" y="${y + 61}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${d.l2}</text>` +
        `<text x="${x + w / 2}" y="${y + 78}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${d.l3}</text>`
      )
    })
    .join('')
  return `<svg viewBox="0 0 1010 468" role="img" aria-label="Spaced-repetition week plan: seven day panels rising left to right, days one to five recalling the roster, the contract, the ladder, the families and the engine, day six redrawing the map and taking the quiz, day seven previewing chapter two at the doorstep." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="505" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The spaced-repetition week plan</text>
<text x="505" y="52" text-anchor="middle" font-size="12" fill="#64748b">one seat a day for five days, the map and the quiz on Day 6, the doorstep read-ahead on Day 7</text>
${stemSvg}
<line x1="14" y1="${floor}" x2="996" y2="${floor}" stroke="#94a3b8" stroke-width="1.5"/>
${panelSvg}
<text x="505" y="452" text-anchor="middle" font-size="12" fill="#64748b">revisit each seat once — these are the unit’s own pinned numbers, not new material</text>
</svg>`
}

export function db1RDoorstepSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const seats = ['1.1 the two-file roster', '1.2 the contract', '1.3 the ladder', '1.4 the families', '1.5 the engine']
  const seatSvg = seats
    .map((s, i) => `<text x="140" y="${150 + i * 22}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${s}</text>`)
    .join('')
  const chips = [
    { y: 100, label: 'relations = tables' },
    { y: 140, label: 'attributes = columns' },
    { y: 180, label: 'tuples = rows' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="624" y="${c.y}" width="182" height="30" rx="15" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="715" y="${c.y + 20}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 920 444" role="img" aria-label="Doorstep figure: the Unit 1 plate with its five seats at the left, a door labeled chapter two, The Relational Model, three chips inside reading relations are tables, attributes are columns and tuples are rows, and a further door labeled chapter three, SQL." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db1RDsArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db1RDsGreen" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="460" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The doorstep — Unit 1 complete, ch.2 ahead</text>
<rect x="20" y="80" width="240" height="260" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="140" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>Unit 1 — complete</text>
<text x="140" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>The Database Idea</text>
${seatSvg}
<text x="140" y="264" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>five seats + this review</text>
<text x="140" y="286" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>one concept map holds them</text>
<line x1="266" y1="200" x2="376" y2="200" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDsArrow)"/>
<text x="474" y="54" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the spine the census promised</text>
<rect x="384" y="64" width="180" height="300" fill="none" stroke="#2563eb" stroke-width="2"/>
<rect x="396" y="76" width="156" height="276" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<rect x="410" y="150" width="128" height="68" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
<text x="474" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>ch. 2</text>
<text x="474" y="192" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>The Relational</text>
<text x="474" y="210" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>Model</text>
<circle cx="536" cy="240" r="5" fill="#d97706"/>
<rect x="376" y="364" width="196" height="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<line x1="568" y1="140" x2="612" y2="140" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDsArrow)"/>
<text x="715" y="90" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>inside ch.2</text>
${chipSvg}
<line x1="715" y1="214" x2="715" y2="234" stroke="#059669" stroke-width="1.5" marker-end="url(#db1RDsGreen)"/>
<rect x="640" y="240" width="150" height="130" fill="none" stroke="#059669" stroke-width="2"/>
<rect x="650" y="250" width="130" height="110" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<text x="715" y="296" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>ch. 3 · SQL</text>
<text x="715" y="316" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>DDL · DML</text>
<circle cx="764" cy="332" r="4" fill="#d97706"/>
<rect x="20" y="388" width="880" height="40" fill="#e2e8f0"/>
<text x="460" y="405" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the relational algebra lives on the Mathematics shelf — ch.2 builds the model on that ground</text>
<text x="460" y="421" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the OS book’s ch.4/5 deadlocks and ch.7 file systems stand behind the engine</text>
</svg>`
}

export function db1RCousinPanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const files = [
    { x: 20, name: 'rent-rolls.txt', own: 'rent' },
    { x: 232, name: 'repairs.txt', own: 'repair' },
    { x: 444, name: 'notices.txt', own: 'notice' },
  ]
  const rows = [0, 1, 2, 3, 4, 5]
  const rowTop = (k: number) => 112 + k * 25.33
  const fileSvg = files
    .map((f, fi) => {
      const seps = [1, 2, 3, 4, 5]
        .map((k) => `<line x1="${f.x + 2}" y1="${Math.round(rowTop(k))}" x2="${f.x + 190}" y2="${Math.round(rowTop(k))}" stroke="#94a3b8" stroke-width="1"/>`)
        .join('')
      const dashes = rows
        .map((k) => {
          const cy = Math.round(rowTop(k) + 13)
          const addrDash = fi === 1 && k === 2 ? '' : `<line x1="${f.x + 80}" y1="${cy}" x2="${f.x + 126}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`
          return (
            `<line x1="${f.x + 12}" y1="${cy}" x2="${f.x + 56}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>` +
            addrDash +
            `<line x1="${f.x + 146}" y1="${cy}" x2="${f.x + 184}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`
          )
        })
        .join('')
      const missed =
        fi === 1
          ? `<rect x="${f.x + 70}" y="${Math.round(rowTop(2))}" width="66" height="25" fill="none" stroke="#dc2626" stroke-width="1.5"/><text x="${f.x + 103}" y="${Math.round(rowTop(2)) + 17}" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>missed</text>`
          : ''
      return (
        `<rect x="${f.x}" y="64" width="192" height="200" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
        `<rect x="${f.x}" y="64" width="192" height="26" fill="#e2e8f0"/>` +
        `<text x="${f.x + 96}" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${f.name}</text>` +
        `<rect x="${f.x + 70}" y="90" width="66" height="174" fill="#7c3aed" opacity="0.12"/>` +
        `<line x1="${f.x + 70}" y1="90" x2="${f.x + 70}" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
        `<line x1="${f.x + 136}" y1="90" x2="${f.x + 136}" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${f.x + 40}" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>name</text>` +
        `<text x="${f.x + 103}" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>address</text>` +
        `<text x="${f.x + 164}" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${f.own}</text>` +
        seps +
        dashes +
        missed
      )
    })
    .join('')
  const answerSvg =
    `<rect x="668" y="64" width="232" height="200" rx="8" fill="none" stroke="#059669" stroke-width="1.5"/>` +
    `<rect x="668" y="64" width="232" height="26" fill="#e2e8f0"/>` +
    `<text x="784" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>the database answer</text>` +
    `<rect x="760" y="90" width="72" height="174" fill="#059669" opacity="0.12"/>` +
    `<line x1="760" y1="90" x2="760" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="832" y1="90" x2="832" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="716" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>name</text>` +
    `<text x="796" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>address</text>` +
    `<text x="858" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>rent</text>` +
    [1, 2, 3, 4, 5]
      .map((k) => `<line x1="670" y1="${Math.round(rowTop(k))}" x2="898" y2="${Math.round(rowTop(k))}" stroke="#94a3b8" stroke-width="1"/>`)
      .join('') +
    rows
      .map((k) => {
        const cy = Math.round(rowTop(k) + 13)
        return (
          `<line x1="680" y1="${cy}" x2="724" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>` +
          `<line x1="772" y1="${cy}" x2="820" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>` +
          `<line x1="842" y1="${cy}" x2="878" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`
        )
      })
      .join('') +
    `<text x="784" y="286" text-anchor="middle" font-size="12" fill="#334155" ${halo}>one address per tenant</text>` +
    `<text x="784" y="304" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>nothing left to miss</text>`
  return `<svg viewBox="0 0 940 352" role="img" aria-label="Three file panels named rent-rolls, repairs and notices, each with six rows and a highlighted address column, the middle file’s third address cell marked missed, beside a database panel storing each address once." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="470" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The three-file cousin — the roster priced at d = 3</text>
${fileSvg}
${answerSvg}
<text x="328" y="302" text-anchor="middle" font-size="12" fill="#334155" ${halo}>one move → 3 copies to touch · one miss = the files disagree</text>
<text x="328" y="326" text-anchor="middle" font-size="12" fill="#334155" ${halo}>3 files × 6 rows = 18 rows · 18 stored addresses stand for 6 facts · 12 redundant</text>
</svg>`
}

export function db1RDependencySvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const nodes = [
    { x: 20, y: 230, tag: 'seat 1.1', name: 'the two-file roster', missed: true },
    { x: 250, y: 230, tag: 'seat 1.2', name: 'the contract', missed: false },
    { x: 480, y: 230, tag: 'seat 1.3', name: 'the 3-level ladder', missed: false },
    { x: 480, y: 40, tag: 'seat 1.4', name: 'the family census', missed: true },
    { x: 710, y: 230, tag: 'seat 1.5', name: 'the engine census', missed: false },
  ]
  const nodeSvg = nodes
    .map(
      (n) =>
        `<rect x="${n.x}" y="${n.y}" width="150" height="64" rx="10" fill="#e2e8f0" stroke="${n.missed ? '#dc2626' : '#2563eb'}" stroke-width="${n.missed ? 2 : 1.5}"/>` +
        `<text x="${n.x + 75}" y="${n.y + 24}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${n.tag}</text>` +
        `<text x="${n.x + 75}" y="${n.y + 46}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${n.name}</text>`
    )
    .join('')
  const chainEdges = `<line x1="173" y1="262" x2="247" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>` +
    `<line x1="403" y1="262" x2="477" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>` +
    `<line x1="555" y1="226" x2="555" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>` +
    `<line x1="634" y1="80" x2="783" y2="224" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>`
  const chainLabels =
    `<text x="210" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>one fact</text>` +
    `<text x="210" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>stored once</text>` +
    `<text x="440" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>type vs</text>` +
    `<text x="440" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>value</text>` +
    `<text x="565" y="150" font-size="12" fill="#334155" ${halo}>the levels speak</text>` +
    `<text x="565" y="166" font-size="12" fill="#334155" ${halo}>in families</text>` +
    `<text x="745" y="112" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the families</text>` +
    `<text x="745" y="128" text-anchor="middle" font-size="12" fill="#334155" ${halo}>ride the engine</text>`
  const crossEdges = `<line x1="325" y1="226" x2="505" y2="108" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db1RDgE)"/>` +
    `<line x1="633" y1="262" x2="707" y2="262" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db1RDgE)"/>`
  const crossLabels =
    `<text x="380" y="152" text-anchor="middle" font-size="12" fill="#334155" ${halo}>families are</text>` +
    `<text x="380" y="168" text-anchor="middle" font-size="12" fill="#334155" ${halo}>schema languages</text>` +
    `<text x="670" y="240" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the engine</text>` +
    `<text x="670" y="256" text-anchor="middle" font-size="12" fill="#334155" ${halo}>serves the levels</text>`
  return `<svg viewBox="0 0 900 412" role="img" aria-label="Unit dependency graph: five seat nodes in a walked chain plus two dashed cross edges, seats 1.1 and 1.4 marked missed in red, with a legend explaining the chain, the cross edges and the restudy route." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db1RDgV" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db1RDgE" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="450" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit dependency graph</text>
<text x="450" y="48" text-anchor="middle" font-size="12" fill="#64748b">the walked chain plus the cross edges — this run’s two missed seats marked in red</text>
${chainEdges}
${crossEdges}
${nodeSvg}
${chainLabels}
${crossLabels}
<text x="95" y="312" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="440" y="124" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="40" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>how to read it:</text>
<line x1="40" y1="358" x2="78" y2="358" stroke="#7c3aed" stroke-width="2"/>
<text x="88" y="362" font-size="12" fill="#334155" ${halo}>the walked chain — the concept map’s own path</text>
<line x1="40" y1="382" x2="78" y2="382" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="88" y="386" font-size="12" fill="#334155" ${halo}>the cross edges — 1.2 → 1.4 · 1.3 → 1.5</text>
<text x="640" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>the miss plan:</text>
<text x="640" y="362" font-size="12" fill="#334155" ${halo}>red = the missed seats</text>
<text x="640" y="386" font-size="12" fill="#334155" ${halo}>restudy 1.1 → 1.2 → 1.4</text>
</svg>`
}

// ── Lesson blocks, first third ──

export const blocks1Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census: Five Seats, Five Engines',
  },
  {
    kind: 'para',
    text: 'This lesson is the completion review of Unit 1 — the opening chapter of this book, The Database Idea, and with it the opening chapter of the Database Management Systems shelf. The unit ran five content seats and closes with this review, the five-plus-review shape the shelf inherited from its predecessors: seat 1.1 priced the file problem on our own two-file payroll, seat 1.2 set the schema-versus-instance contract, seat 1.3 walked the three-schema architecture and its two independences, seat 1.4 took the census of the data-model families, and seat 1.5 mapped the engine that serves them all. A completion review has a different job from a content seat: it introduces nothing new, and every number printed below was already pinned in its own seat. Use it in three passes — first a census, recalled from memory before you read a line; then the concept map, walked edge by edge so the five seats become one structure; then the bloodlines, the three laws that will run through every chapter of the book. After the three passes comes the self-test ladder, and then the doorstep to Chapter 2.',
  },
  {
    kind: 'para',
    text: 'Recall seat 1.1 cold: the two-file roster. A firm of 6 employees kept payroll.txt — 6 rows of name, address and salary — and benefits.txt — 6 rows of name, address and plan — so the firm’s whole record ran 12 rows across two files, and the address column rode both: 6 duplicated values, the redundancy the census priced. The anomaly walk priced what the riding costs: an employee moves, the update must touch 2 copies of one address, and one missed copy leaves the two files disagreeing — stored redundancy become live inconsistency. The duplication census generalizes the price on d — at d = 2 an update touches 2 copies, at d = 3 it touches 3 — and the file-problem census completes the charge sheet: redundancy, inconsistency, isolation, with the atomicity, security and integrity echo named honestly as work a full database answer still owes.',
  },
  {
    kind: 'para',
    text: 'Recall seat 1.2: the contract. A schema is the type — the declared design of the data; an instance is the set of values present at a given moment; that single split is the contract, and everything later in the book hangs from it. Our witness was the instructor relation, instructor(ID, name, dept_name, salary), a 4-column design: at time t1 its instance held 4 rows, and after one hire, at time t2, it held 5 — the instance changed while the schema held. The same seat took the model census — 4 classic families: relational, the spine; network and hierarchical, the ancestors; object-based — and fixed the three words of the relational vocabulary that Chapter 2 will spend a chapter earning: relations are tables, attributes are columns, tuples are rows.',
  },
  {
    kind: 'para',
    text: 'Recall seats 1.3 and 1.4 together, because the ladder and the census answer the same question — how shall the data be described? The ladder’s three levels are external (the views), conceptual (the logical whole) and internal (the physical files), and its two independences are precise: logical data independence means the conceptual level can change without breaking the external views, physical data independence means the internal level can change without breaking the conceptual, and the direction census adds that physical is the everyday one — a new index, a reorganized file — while logical is the rarer event, a recombined relation, absorbed by the view layer. The language census named the two voices: a DDL to define and a DML to manipulate, their union SQL, which is Chapter 3’s subject. Seat 1.4 then took the family census beyond the classic four: the enhanced census counts 5 families — temporal, which time-stamps facts; multimedia, the blob ground; deductive, rules plus facts; mobile; spatial / GIS — and declared the arcs beyond the spine as cross-references: the distributed echo to Distributed Systems, the XML and internet arc to Big Data Engineering, the post-relational scale-out to Big Data.',
  },
  {
    kind: 'para',
    text: 'Recall seat 1.5: the engine census. A database-management system is machinery as well as idea, and the census counts 3 components — the storage manager, the query processor, the transaction manager — with sub-censuses running 4 / 3 / 3: the storage manager’s four (the file manager, the buffer manager, the authorization and integrity manager, the DDL interpreter), the query processor’s three (the DML compiler, the query interpreter, the query optimizer), and the transaction manager’s three (concurrency control, recovery, and the deadlock echo, where the Operating Systems book’s ch.4/5 stands behind us while its ch.7 file systems stand beneath the storage manager). The seat closed with the architecture census — centralized, client/server two-tier, client/server three-tier with the web-tier arc — and the history echo: the ancestors named, the relational turn, and the NoSQL eventual-consistency line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled — one chain, five engines',
    steps: [
      'Take the unit as a single chain of witnesses rather than five separate lessons: the roster, the contract, the ladder, the census, the engine.',
      'So, restate each pinned count in one line each: 6 employees and 12 rows with 6 duplicated values; a 4-column instructor relation whose instance runs 4 rows then 5; 3 levels with 2 independences; 4 classic families plus 5 enhanced ones; and 3 engine components with sub-censuses 4 / 3 / 3.',
      'Now check that each count still carries its witness: the 12 rows exist to price the missed update; the 4-then-5 instance exists to show the schema holding while values move; the two independences exist to keep change local; the families exist to give the conceptual level a vocabulary; the engine exists to serve all of it.',
      'Check, again, that you can produce each line without looking — recall, not recognition, is the standard a completion review demands.',
      'Hence the census is the unit compressed to its skeleton: if any line will not come, that seat is your first day in the week plan below.',
    ],
    answer: 'Five engines, one skeleton: 12 rows · 4 columns and 4 → 5 · 3 levels and 2 independences · 4 + 5 families · 3 components in 4 / 3 / 3.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance',
    head: ['Seat', 'Engine', 'Pinned census'],
    rows: [
      ['1.1 — the two-file roster', 'payroll.txt + benefits.txt', '6 + 6 = 12 rows; the address rides both files — 6 duplicated values; d = 2 → 2 copies, d = 3 → 3'],
      ['1.2 — the contract', 'schema vs instance', 'instructor(ID, name, dept_name, salary): 4 columns; the instance runs 4 rows then 5 after one hire'],
      ['1.3 — the ladder', 'three schemas, two independences', 'external · conceptual · internal; physical everyday, logical rarer; DDL defines, DML manipulates'],
      ['1.4 — the families', 'the model census', '4 classic families, relational the spine; 5 enhanced: temporal, multimedia, deductive, mobile, spatial / GIS'],
      ['1.5 — the engine', '3 components, 4 / 3 / 3', 'storage manager, query processor, transaction manager; architecture: centralized, two-tier, three-tier'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A review is a census first',
    text: 'The seats earned their numbers one at a time; a review earns them again by producing them cold. Recite the five census lines before you reread a single paragraph — 12 rows and 6 duplicated values; 4 columns with a 4-then-5 instance; 3 levels and 2 independences; 4 plus 5 families; 3 components in 4 / 3 / 3. Whatever line will not come is not lost — it is simply the seat your week plan starts with.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Walked Edge by Edge',
  },
  {
    kind: 'para',
    text: 'A census is a list; a map is a structure. The unit’s five seats are not neighbors by accident — each one answers a question the previous seat forced into the open — and the concept graph draws those answers as edges. Read left to right, the map runs the file problem into the contract, the contract into the levels, the levels into the families, and the families into the engine; read right to left, it explains why the engine is shaped the way it is by walking home to the problem it was built to solve. The figure below is the whole unit on one plate: five nodes for the five seats, four named edges between them, and the three bloodlines banded beneath — the laws that ride the edges rather than sit in the nodes. Walk each edge by name, because the edge names — not the node names — are what the exam and the later chapters will actually ask you to produce.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map, walked left to right: the file problem, the contract, the levels, the families and the engine — five seats joined by four named edges, with the three bloodlines riding underneath.',
    svg: db1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk edges 1 and 2. Edge 1, the anomaly forces the contract: the roster priced a real cost — with the address riding d files, every move touches d copies, and one missed copy turns stored redundancy into live disagreement — and that price forces a question flat files cannot answer: where is each fact supposed to live? The answer, one fact stored once, is a declaration before it is a storage trick: to store a fact once and let many programs share it, the shape of the fact must be declared apart from its current values — that declaration is the schema, and the values it currently holds are the instance. Edge 2, the contract needs insulation: a declared schema would be fragile if every program could reach past it to the raw files, with every tuning change below and every new program above rewriting the contract by hand. The three-schema ladder insulates it instead — external views on the conceptual whole, the conceptual whole on the internal files — and the two independences make the insulation exact: physical absorbs the internal into the conceptual, logical absorbs the conceptual into the external views.',
  },
  {
    kind: 'para',
    text: 'Walk edges 3 and 4. Edge 3, the levels describe data in families: the conceptual level must speak some vocabulary — to say what a fact is, what shape it takes and how facts relate, you need a data model — and the census supplies the classic four with relational as the spine, extended by the enhanced five that time-stamp, carry, derive, move and place data. The edge runs where it runs for a reason: a family is chosen and spoken at the conceptual level, which is why it depends on the contract’s vocabulary rather than on the machinery’s tolerances. Edge 4, the families ride the engine: a database that speaks the relational family — or any enhanced cousin of it — still has to store bytes, answer queries and survive failures, and that is machinery, not vocabulary. The engine census counts that machinery — 3 components with sub-censuses 4 / 3 / 3 — and the edge closes the map by noting that the engine serves whichever family is declared; the vocabulary changes, the machinery does not.',
  },
  {
    kind: 'para',
    text: 'Now walk the map backward, because that is the direction the engine chapters will run. Why does the storage manager keep a buffer manager? Because the internal level must change — files reorganized, indexes added — without the conceptual level noticing: insulation, edge 2’s law, implemented as machinery. Why does the query processor need an optimizer? Because programs are written against the conceptual level and must be translated down to the internal one, whatever family is spoken: edges 3 and 4, implemented. And why does any of it exist at all? Because 12 rows over 6 people once disagreed about where someone lives: edge 1, priced at d = 2, never forgiven. The map is the unit compressed to its shape — and the three bloodlines, previewed in the band beneath the figure, are what the next section makes explicit.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Edge 1 — the anomaly forces the contract: a d-priced disagreement demands one fact stored once, which demands a declared shape.',
      'Edge 2 — the contract needs insulation: three levels and two independences keep change local to one band.',
      'Edge 3 — the levels describe data in families: the conceptual level speaks a data model, 4 classic families extended by 5 enhanced ones.',
      'Edge 4 — the families ride the engine: 3 components with sub-censuses 4 / 3 / 3 serve whichever family is declared.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is the book’s spine',
    text: 'Hold this map and no later chapter is an island. Chapter 2 climbs the families node and earns the relational spine; Chapter 3 hands the language census its full subject in SQL; the design chapters grow the contract node; and the engine chapters walk edge 4 one component at a time. When a chapter ever feels isolated, find its node on this map and name the edge that brought you there — the map is the answer to the question an examiner asks first: what is a database system, and why is it built this way?',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-db1R-b.ts
// ---------------------------------------------------------------------------

// ── Lesson blocks, middle third: the bloodlines, then the week plan ──

export const blocks1Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Bloodlines: Three Laws for the Whole Book',
  },
  {
    kind: 'para',
    text: 'A census tells you what Unit 1 said; a bloodline tells you what the whole book will keep saying. In this book’s sense, a bloodline is a law that entered quietly in one seat of the unit and then recurs in every chapter that follows — the connective tissue that makes many chapters one book rather than separate furniture. Unit 1 leaves exactly three: one fact stored once, the distinction between type and value, and insulation through the two independences. Each deserves a full recall here, because from Chapter 2 onward each will be assumed — used, relied on, built upon — but never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours.',
  },
  {
    kind: 'para',
    text: 'The first bloodline is the whole book’s law: one fact stored once. The two-file roster earned it the hard way — the address of each of 6 employees stored twice, 12 rows of record for 6 people, and a move that had to touch 2 copies or leave the files disagreeing. The law itself is a design law, not a hardware one: nothing about disks forbids duplication, and nothing about files enforces singularity; the shape of the data — which fact lives where — is a decision, and the law says to make it deliberately and make it once. Everything else in this book is, in one way or another, machinery for keeping that decision.',
  },
  {
    kind: 'para',
    text: 'The seat priced the law with the duplication census, and the price restates cleanly as arithmetic. If n facts ride d files, the stored copies number $n \\cdot d$, and the redundant ones — copies beyond the one true value each — number $n \\cdot (d - 1)$. On the roster, $n = 6$ and $d = 2$: 12 stored address values, of which 6 are redundant, exactly the census’s 6 duplicated values. At $d = 3$ the same 6 facts would store 18 values, 12 of them redundant, and every move would touch 3 copies with 2 new ways to miss. The law runs forward from that arithmetic unchanged: normalization — the GATE ledger’s own word for the design theory — is this law grown into a discipline, and even the engine’s data dictionary obeys it, storing the metadata about which facts exist exactly once, in one place the system owns.',
  },
  {
    kind: 'equation',
    latex: '\\text{stored copies} = n \\cdot d, \\qquad \\text{redundant copies} = n \\cdot (d - 1)',
    note: 'The roster’s own numbers: $n = 6$ employees. At $d = 2$ the files hold $6 \\cdot 2 = 12$ address values, and the redundant $n \\cdot (d-1) = 6$ are exactly the census’s 6 duplicated values. At $d = 3$ the same 6 facts would hold 18 values, 12 of them redundant.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is type versus value: the schema is the type, the instance is the values at a moment, and the two live different lives. The instructor witness earned the distinction — instructor(ID, name, dept_name, salary), a 4-column schema, with an instance that ran 4 rows at time t1 and 5 at t2 after one hire — and Illustration 2 below replays the whole thing as a chain you can recite. The programming analogy is exact and worth keeping: a declared record type and the values its variables hold at some instant are different things, and confusing them is a category error in either world. The bloodline also explains the language census: a data-definition language speaks to the schema — it declares and changes types — while a data-manipulation language speaks to the instance — it retrieves, inserts, deletes and modifies values. SQL unites the two, which is why Chapter 3 can treat one language instead of two, but the seam it hides is exactly this bloodline.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The contract replayed — one hire, two snapshots',
    steps: [
      'Take the schema as declared: instructor(ID, name, dept_name, salary) — 4 columns, fixed until someone changes the design itself.',
      'So, snapshot t1: the instance holds 4 rows — 4 tuples, each carrying one value for ID, name, dept_name and salary.',
      'Now let one hire happen: a fifth tuple is inserted, and snapshot t2 holds 5 rows.',
      'Check what moved and what held: the instance changed — 4 rows became 5 — while the schema is the same declaration it was the day before.',
      'Hence the contract’s lesson in one line: the hire is an instance event; only a design change — a new column, a renamed relation — is a schema event, and the two kinds of change have different owners, different tools and very different frequencies.',
    ],
    answer: 'The instance moved 4 rows → 5 rows; the 4-column schema held.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is insulation, and it is the engine’s reason for existing. Logical data independence lets the conceptual level change without breaking the external views; physical data independence lets the internal level change without breaking the conceptual one; and the direction census belongs with the definitions — physical is the everyday independence, because storage is tuned constantly with a new index or a reorganized file, while logical is the rarer event, a recombined relation, absorbed by the view layer. Run it forward and every engine part becomes an insulation story: the buffer manager may change its caching policy and no query may notice — physical; a schema may be recombined into a better shape and the views above may survive — logical, the hardest-won independence in practice. Even the deadlock echo at the transaction manager’s side is insulation, since concurrency control insulates each program from the interleavings of the others. When the engine chapters arrive, keep asking what each component insulates: the answer is always one of these two directions.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'schema', def: 'the type of the data — the declared design that holds while the values change; instructor(ID, name, dept_name, salary) is a 4-column schema.' },
      { term: 'instance', def: 'the values present at a given moment — 4 rows at t1, 5 at t2 after one hire; the instance moves, the schema holds.' },
      { term: 'data model', def: 'the conceptual toolkit for describing data, relationships, semantics and constraints; the census counts 4 classic families and 5 enhanced ones.' },
      { term: 'physical data independence', def: 'the internal level changes — a new index, a reorganized file — without breaking the conceptual level; the everyday direction.' },
      { term: 'logical data independence', def: 'the conceptual level changes — a recombined relation — without breaking the external views; the rarer event, absorbed by the view layer.' },
      { term: 'DBMS', def: 'a database-management system: interrelated data plus the programs that store and retrieve it; the engine census counts its 3 components.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The unit’s bloodline theorem',
    text: 'Store each fact once, declare its shape in a schema, and insulate the levels through the two independences — do all three and you have a database rather than a pile of files. Break any one and the other two pay: duplication breaks the contract, an undeclared shape breaks the insulation, and an uninsulated engine rewrites the one-fact law every time it tunes itself.',
  },
  {
    kind: 'heading',
    text: 'The Spaced-Repetition Week Plan',
  },
  {
    kind: 'para',
    text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is not a moral failing but the ordinary behavior of memory — and the honest fix is spacing: short passes on separate days outlast one long reread by a margin every student eventually meets. The unit was built to be spaced: five seats, one engine each, every engine with its own small set of pinned counts, so a week can carry the whole unit at one seat a day without any day growing heavy. The plan below assumes roughly twenty minutes a day — the point is recurrence, not endurance, and the census lines are short enough that a day’s recall is genuinely brief.',
  },
  {
    kind: 'para',
    text: 'The design is mechanical on purpose. Days 1 through 5 each recall one seat, in census order: Day 1, the two-file roster — 12 rows across payroll.txt and benefits.txt, 6 duplicated values, priced at d = 2 and d = 3; Day 2, the contract — the 4-column instructor relation and its 4-then-5 instance; Day 3, the ladder — the 3 levels and the 2 independences with their directions; Day 4, the families — the 4 classic and the 5 enhanced; Day 5, the engine — the 3 components and the 4 / 3 / 3 sub-censuses. Day 6 redraws the concept map from memory, all four edges named, and then takes this lesson’s quiz. Day 7 is the doorstep: read the opening of Chapter 2 ahead, so the relational spine arrives already half-familiar.',
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week plan: Days 1-5 recall one seat each in census order — the roster, the contract, the ladder, the families, the engine; Day 6 redraws the map and takes the quiz; Day 7 previews Chapter 2 at the doorstep.',
    svg: db1RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page, and only then open the seat to verify; the gap between what you produced and what is pinned is the day’s actual work, and what comes easily can be shortened while what fails marks the next week’s first pass. What the plan forbids is the passive reread, which feels like progress precisely because it asks nothing. Day 6 is where the ladder ahead lands: the quiz runs five items, one per seat, and the exercises climb three sets — L1 for census recall, L2 for the new cousins and matches, L3 for synthesis across seats — spanning all five content seats, with two of them carrying solution figures because a roster’s arithmetic and a restudy route are both easier to check against a plate than against prose.',
  },
  {
    kind: 'para',
    text: 'Adapt the plan honestly rather than abandoning it wholesale. If Day 2’s recall comes clean, fold its minutes into Day 3 rather than skipping a day — the spacing is the mechanism, and the seats are not independent, so a clean contract recall makes the ladder day cheaper. If a day fails twice, do not reread the whole seat: go to the pinned line that would not come, restudy only its paragraph, and keep the calendar. And keep Day 7 light on purpose — reading ahead is a preview, not a study session, and its only job is that Chapter 2’s first page finds you already oriented.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-db1R-c.ts
// ---------------------------------------------------------------------------

// ── Lesson blocks, last third: the doorstep, the quiz, the exercises ──

export const blocks1Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 2, the Relational Model',
  },
  {
    kind: 'para',
    text: 'A completion review owes you a direction to walk next, and the unit’s census promised one explicitly: the relational model, the spine. Stand on the doorstep and look back first. Behind you is one idea in five seats — a priced file problem, a declared contract, an insulated ladder, a census of families, a mapped engine — and, spread over the week just planned, a schedule that keeps it yours. In front of you is Chapter 2, The Relational Model, which takes the three words the census fixed and spends a chapter earning them: relations as tables, attributes as columns, tuples as rows.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the Unit 1 plate complete at the left; the Chapter 2 door carrying its promise — relations as tables, attributes as columns, tuples as rows; and Chapter 3, SQL, visible one door beyond.',
    svg: db1RDoorstepSvg(),
  },
  {
    kind: 'para',
    text: 'Say plainly what Chapter 2 builds, and on whose ground. The relational model is a theory of data as tables with a small, exact algebra of operations over them, and the algebra proper lives on this library’s Mathematics shelf — that shelf owns the relational algebra, and this book cross-references it rather than duplicating it. Our chapter builds the database side: the model’s vocabulary, its tables and what they mean, and the constraints that keep them honest. The GATE ledger’s relational-algebra line is served exactly this way — named here as the ground under Chapter 2, climbed there where the proofs live.',
  },
  {
    kind: 'para',
    text: 'One door beyond sits Chapter 3, SQL, the language census’s promised subject: the union of the DDL that defines schemas and the DML that manipulates instances, grown into a working language. Everything this unit pinned becomes load-bearing there — you cannot write a table definition without the type-versus-value bloodline, nor read a query’s evaluation plan without the engine census. Beyond that, the book walks its own map: the design chapters grow the contract node, and the engine chapters walk edge 4 one component at a time, from the storage manager’s files and buffers through the query processor’s compiler and optimizer to the transaction manager’s concurrency control and recovery. The doorstep, in other words, is not a door into a new building — it is the next room of the same one, and the concept map is the floor plan.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where Unit 1 served the exam line',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names six subjects, and Unit 1 touched each exactly once, as vocabulary. The ER model entered as design talk at the families node; relational algebra as the Mathematics shelf’s ground under Chapter 2; SQL as the DDL-and-DML union that Chapter 3 opens; normalization as the one-fact-stored-once law grown toward a theory; and transactions with concurrency control as the transaction manager’s census — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns. Six lines, six touchpoints, all deliberately shallow: the depth is the book’s remaining work, and the first climb is Chapter 2.',
  },
  {
    kind: 'heading',
    text: 'The Self-Test Ladder',
  },
  {
    kind: 'para',
    text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, one per seat, five options each — and it should be taken cold, before the exercises, because its job is to find the soft seats rather than to teach them. The exercises are the rest of the ladder: three sets climbing from L1 recall through the L2 cousins and matches to L3 synthesis, spanning all five content seats. The rule is the house’s own: every solution below is a worked chain — Take, So, Now, Check, Hence — and you should demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the three-file cousin’s roster panel, and the unit’s dependency graph for planning a restudy route.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Our two-file payroll kept payroll.txt and benefits.txt — 6 rows each over the firm’s 6 employees — with the address column riding both files. One employee moves; the payroll copy of the address is updated and the benefits copy is missed. What exactly has the file system produced?',
        options: [
          'Redundancy — the duplication itself is the failure.',
          'Isolation — the two files can no longer be read by one program.',
          'Inconsistency — the two stored copies of one fact now disagree.',
          'An integrity-constraint violation — a declared rule was broken.',
          'A loss of physical data independence — the internal level shifted.',
        ],
        answer: 2,
        explain:
          'Option 2 is right: one fact — the employee’s address — was stored in 2 places, the update reached 1 of them, and the files now disagree; that live disagreement is the inconsistency witness, the thing the redundancy was always going to produce. Option 0 names the precondition, not the failure — redundancy is the duplication at rest, and it only becomes a problem when a copy drifts. Option 1 is the third entry of the file-problem census — files that programs cannot conveniently share — and nothing in the scenario is about access. Option 3 fails because no rule was declared anywhere: integrity is a constraint a database enforces, while these flat files never declared one to break. Option 4 fails because data independence is a property of the schema ladder — internal changes absorbed below — and flat duplicate files have no ladder to lose.',
      },
      {
        q: 'The instructor relation instructor(ID, name, dept_name, salary) has 4 columns. At time t1 its instance holds 4 rows; after one hire, at time t2, it holds 5. What changed between the snapshots?',
        options: [
          'The schema — a fifth column was added.',
          'Both — every hire rewrites the design.',
          'The instance grew and dragged the schema with it.',
          'Only the instance — 4 rows became 5 — while the 4-column schema held.',
          'Neither — a relation’s contents are fixed at creation.',
        ],
        answer: 3,
        explain:
          'Option 3 is right because the contract splits the world exactly once: the schema is the type — the 4-column design — and the instance is the values at a moment; a hire inserts a tuple, moving the instance from 4 rows to 5 while the design holds. Option 0 confuses tuples with attributes: a hire adds a row, while a fifth column would be a schema change requiring a new declaration. Option 1 invents churn the witness rules out — the design is untouched by data events. Option 2 is half right and wholly wrong: the instance did grow, but the schema held, and saying it dragged the schema along reverses the contract’s whole lesson. Option 4 contradicts the census outright — the instance is the moving part, and 4 rows then 5 is the pinned witness.',
      },
      {
        q: 'An administrator adds a new index and reorganizes the physical file layout. No external view and no application program is rewritten. Which independence does this witness, and in which direction?',
        options: [
          'Physical — the internal level changed without breaking the conceptual level.',
          'Logical — the conceptual level changed without breaking the external views.',
          'Both at once — a reorganized file exercises the whole ladder.',
          'Neither — an index is part of the conceptual schema, so nothing was insulated.',
          'Schema independence — the instance changed without touching the schema.',
        ],
        answer: 0,
        explain:
          'Option 0 is right: indexes and file layouts live at the internal level, and physical data independence is exactly the internal level changing while the conceptual level — and everything above it — holds; the direction census calls this the everyday independence. Option 1 swaps the direction: logical independence is the rarer event where the conceptual schema itself is recombined while the external views survive. Option 2 overstates the witness — only the internal band moved, and one band at a time is the whole point of insulation. Option 3 misplaces the index: it is an internal structure serving retrieval, not a conceptual fact about the enterprise. Option 4 muddles the bloodlines — type versus value is a contract about data, not a claim about storage changes, and no instance event is in play here at all.',
      },
      {
        q: 'Which census lists temporal, multimedia, deductive, mobile and spatial / GIS — five families?',
        options: [
          'The classic model census.',
          'The enhanced-model census.',
          'The levels census.',
          'The engine census.',
          'The architecture census.',
        ],
        answer: 1,
        explain:
          'Option 1 is right: seat 1.4’s enhanced census counts exactly those 5 families — time-stamped facts, the blob ground, rules plus facts, field mobility, and regions with routes. Option 0 is the census next door: the classic model census has 4 families — relational, network, hierarchical, object-based — with relational the spine that the enhanced five extend. Option 2 counts levels, not families: external, conceptual, internal. Option 3 counts the engine’s 3 components — the storage manager, the query processor, the transaction manager. Option 4 counts deployment shapes — centralized, two-tier, three-tier — from the architecture census. The quick exam tell: five names that describe kinds of data are families; names that describe where data lives are levels or tiers.',
      },
      {
        q: 'Which set names the storage manager’s four sub-components in our engine census?',
        options: [
          'The DML compiler, the query interpreter and the query optimizer.',
          'Concurrency control, recovery and the deadlock echo.',
          'The file manager, the buffer manager and the DDL interpreter.',
          'The external, conceptual and internal schemas.',
          'The file manager, the buffer manager, the authorization and integrity manager, and the DDL interpreter.',
        ],
        answer: 4,
        explain:
          'Option 4 is right: the storage manager’s census counts 4 — the file manager, the buffer manager, the authorization and integrity manager and the DDL interpreter — the 4 in the engine’s 4 / 3 / 3. Option 0 is the query processor’s census of 3, one band up from where the question points. Option 1 is the transaction manager’s 3 — concurrency control, recovery, the deadlock echo — where the OS book’s ch.4/5 stands behind us. Option 2 is the classic near-miss: it lists 3 of the 4 and silently drops the authorization and integrity manager, so it undercounts. Option 3 leaves the engine entirely — those are the three-schema ladder’s levels, which the engine serves but does not contain.',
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
            q: 'Recount the two-file roster cold: how many rows ride payroll.txt and benefits.txt, how many duplicated values does the firm carry, and what does the duplication census price at d = 2 and at d = 3?',
            solution: [
              'Take the roster as pinned: 6 employees; payroll.txt holds 6 rows of name, address and salary; benefits.txt holds 6 rows of name, address and plan.',
              'So, the record runs $6 + 6 = 12$ rows, and because the address column rides both files, each of the 6 addresses is stored twice — 6 duplicated values.',
              'Now price the census: at d = 2, one employee’s move touches 2 copies, and one missed copy makes the two files disagree — the inconsistency witness.',
              'Check d = 3 the same way: a third riding file would make every move touch 3 copies, with 2 fresh ways to miss and disagree.',
              'Hence redundancy, inconsistency and the update anomaly are all priced on the same d, and the database answer is the law: one fact stored once.',
            ],
            answer: '12 rows; 6 duplicated values; d = 2 → 2 copies per move; d = 3 → 3.',
          },
          {
            q: 'State the schema-versus-instance contract in one sentence per side, then replay the instructor witness: how many columns, and how many rows at t1 and t2?',
            solution: [
              'Take the contract as pinned: the schema is the type — the declared design — and the instance is the set of values present at a given moment.',
              'So, the instructor schema is the 4-column design instructor(ID, name, dept_name, salary), fixed until the design itself changes.',
              'Now replay the snapshots: the instance holds 4 rows at t1 and 5 rows at t2, the difference being exactly one hire.',
              'Check the lesson: the instance moved — 4 rows became 5 — while the schema held unchanged.',
              'Hence the contract’s one-line rule: data events move the instance; design events move the schema, and they are rarer by design.',
            ],
            answer: 'Schema = the type; instance = the values at a moment; 4 columns; 4 rows then 5.',
          },
          {
            q: 'Name the three levels of the schema ladder and both independences with their exact directions; then say which independence is the everyday one and why.',
            solution: [
              'Take the ladder as pinned: external — the views; conceptual — the logical whole; internal — the physical files.',
              'So, logical data independence means the conceptual level changes without breaking the external views.',
              'Now the second direction: physical data independence means the internal level changes without breaking the conceptual level.',
              'Check the direction census: physical is the everyday one — a new index, a reorganized file — because storage is tuned constantly; logical is the rarer event — a recombined relation — and the view layer absorbs it.',
              'Hence the ladder’s promise: change lands on one band at a time, and whatever is written against a higher band survives what happens below it.',
            ],
          },
          {
            q: 'List the five enhanced families with a one-phrase tell for each, and say which census the relational spine belongs to instead.',
            solution: [
              'Take the enhanced census as pinned: temporal, multimedia, deductive, mobile, spatial / GIS.',
              'So, the tells: temporal time-stamps facts; multimedia carries the blob ground; deductive stores rules plus facts and derives new ones; mobile follows field crews and intermittent links; spatial / GIS stores regions and routes.',
              'Now place the spine: the relational family belongs to the classic model census — relational, network, hierarchical, object-based — 4 families, with relational as the spine.',
              'Check the boundary: the enhanced five extend the spine — time-stamping, carrying, deriving, moving and placing what is still, at the core, tabular data.',
              'Hence a hospital’s time-stamped diagnosis and a map’s stored route both ride tables underneath; the family tells you what was added, never what was replaced.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A housing office keeps three files over the same 6 tenants — rent-rolls.txt, repairs.txt and notices.txt — and the address column rides all three. Price the cousin: total rows, address values stored, copies touched by one move, and the redundant count.',
            solution: [
              'Take the cousin as the roster priced at d = 3: 3 files, each holding 6 rows — one row per tenant per file.',
              'So, the files together carry $6 \\times 3 = 18$ rows, and the address column rides all three, so each tenant’s address is stored 3 times — 18 stored address values.',
              'Now price a move: one tenant relocating must touch 3 copies of one address, and each missed copy leaves at least two files disagreeing.',
              'Check the redundancy: 18 stored values serve 6 facts, so $18 - 6 = 12$ of them are redundant copies.',
              'Hence the cousin scales the original exactly — the two-file roster priced d = 2 with 6 duplicated values; the three-file cousin prices d = 3 with 12 — and the database answer is unchanged: one fact stored once.',
            ],
            answer: '18 rows; 18 stored addresses for 6 facts; one move → 3 copies; 12 redundant.',
            figures: [
              {
                caption: 'The three-file cousin: rent-rolls.txt, repairs.txt and notices.txt each carry 6 rows with the address column riding all three — 18 stored address values for 6 facts — while the database panel on the right stores each address once, with nothing left to miss.',
                svg: db1RCousinPanelSvg(),
              },
            ],
          },
          {
            q: 'A club keeps member(ID, name, city, fee) — 4 columns. At t1 the instance holds 4 rows; one join later, at t2, it holds 5. For each event, say whether it moves the schema or the instance: (a) the join; (b) a fee correction rewriting one stored value; (c) adding a phone column; (d) a year passing with no data change.',
            solution: [
              'Take the contract: schema = the type, instance = the values at a moment; the relation has 4 columns and runs 4 rows at t1, 5 at t2 — the same shape as the instructor witness.',
              'So, event (a), the join, inserts a tuple: the instance grows, 4 rows → 5, and the 4-column schema holds — an instance event.',
              'Now event (b): a fee correction rewrites one stored value — a new moment, new values — so the instance changes again and the schema does not.',
              'Check event (c): adding a phone column changes the declared design — a schema event, the rarer kind, owned by the DDL side of the language census.',
              'And event (d): a year of no data change moves nothing — the schema holds and the instance simply is whatever values are present, unchanged.',
              'Hence the cousin replays the seat’s rule exactly: data moves the instance, design moves the schema, and time alone moves nothing.',
            ],
          },
          {
            q: 'Five changes are proposed to a running database: (i) a new index; (ii) a reorganized file layout; (iii) one relation recombined into two; (iv) a new external view for the registrar’s office; (v) a column added to the conceptual schema. For each, say which independence it exercises — physical, logical, both or neither — and in which direction.',
            solution: [
              'Take the direction census as pinned: physical means the internal level changes while the conceptual holds; logical means the conceptual changes while the external views hold.',
              'So, (i) the new index and (ii) the reorganized layout are internal-level storage work — each exercises physical data independence, the everyday direction.',
              'Now (iii): recombining one relation into two changes the conceptual schema while the views above must survive — logical data independence, the rarer event, absorbed by the view layer.',
              'Check (iv): defining a new view adds to the external level itself; no lower band changed, so it exercises neither independence — it is the layer that does the absorbing.',
              'And (v): adding a column to the conceptual schema is another logical change — external views that name only their own columns survive it.',
              'Hence the drill’s pattern: storage work rides physical independence, design work rides logical independence, and view work is the shock absorber itself.',
            ],
          },
          {
            q: 'Match each job to its owning component or sub-component: (a) translating DML statements into low-level file-system commands; (b) choosing the lowest-cost evaluation plan; (c) keeping concurrent executions conflict-free; (d) fetching data from disk into main memory and deciding what to cache; (e) testing user authority and integrity constraints.',
            solution: [
              'Take the engine census: 3 components — the storage manager, the query processor, the transaction manager — with sub-censuses 4 / 3 / 3.',
              'So, (a) belongs to the storage manager, the interface between the low-level data and the programs above it, with the file manager beneath the translation.',
              'Now (b): choosing the lowest-cost plan is the query optimizer, one of the query processor’s 3, beside the DML compiler and the query interpreter.',
              'Check (c): conflict-free concurrency is concurrency control, owned by the transaction manager, whose census runs 3 — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns.',
              'And (d) with (e): the buffer manager fetches and caches pages from disk, and the authorization and integrity manager tests authority and constraints — both sit in the storage manager’s 4-part census.',
              'Hence every job lands in exactly one box of the 4 / 3 / 3, and no job is orphaned — the match is the census read upside down.',
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Suppose you missed this lesson’s quiz item on the inconsistency witness (seat 1.1’s ground) and the item on the enhanced census (seat 1.4’s ground). Using the unit’s dependency graph, plan a minimal restudy route: which seats to revisit, in what order, and what each hop recaps.',
            solution: [
              'Take the graph as the concept map’s chain plus its cross edges: 1.1 → 1.2 → 1.3 → 1.4 → 1.5, with 1.2 → 1.4 (families are schema languages) and 1.3 → 1.5 (the engine serves the levels).',
              'So, the first miss points at seat 1.1: the two-file roster — 12 rows, 6 duplicated values, d = 2 — and the witness you misread was the missed update that turns stored redundancy into disagreement.',
              'Now the second miss points at seat 1.4 — the 5-family enhanced census — but the cross edge says the fix begins earlier: the classic 4-family model census is seat 1.2’s vocabulary, and the enhanced families are defined as extensions of that spine.',
              'Check what the route can skip: neither miss touches the ladder (1.3) or the engine (1.5), so this week needs neither — the hop from 1.2 to 1.4 is a vocabulary hop, not a levels hop.',
              'Hence the minimal route is 1.1 → 1.2 → 1.4 in dependency order, and each hop carries a bloodline: one fact stored once from 1.1 to 1.2, type versus value from 1.2 into the census talk at 1.4.',
            ],
            figures: [
              {
                caption: 'The unit dependency graph: the walked chain 1.1 → 1.2 → 1.3 → 1.4 → 1.5 plus the cross edges 1.2 → 1.4 and 1.3 → 1.5, with this run’s two missed seats marked in red and the restudy route 1.1 → 1.2 → 1.4 read straight off it.',
                svg: db1RDependencySvg(),
              },
            ],
          },
          {
            q: 'Design the database answer for the three-file housing cousin: state where each tenant’s address lives, then count the address updates the office performs if all 6 tenants move within a year — first under the three files, then under your design.',
            solution: [
              'Take the law first: one fact stored once — a tenant’s address is one fact, so it lives in exactly one place, a tenants table the other files reference by name or identifier.',
              'So, under the files, each move must touch d = 3 copies; with 6 tenants moving, the office performs $6 \\times 3 = 18$ address updates, each one a fresh chance to miss.',
              'Now under the design: each move touches exactly 1 stored fact, so the same year costs 6 updates — one per tenant, with no disagreement window at all.',
              'Check the arithmetic against the roster’s own census: the two-file original stored $6 \\times 2 = 12$ address values for 6 facts, and the cousin’s files store $6 \\times 3 = 18$ for the same 6 — the difference is pure redundancy, copies that exist only to be missed.',
              'Hence the design cuts the update work by the factor d itself — from 18 touches to 6 — and, better, removes the failure mode: with one copy there is nothing left to miss.',
            ],
            answer: 'Files: 6 × 3 = 18 updates; design: 6 updates — one stored fact per tenant.',
          },
          {
            q: 'Name the enhanced family for each sketch, then name the single engine census that serves all of them: (a) a hospital time-stamps every diagnosis with its validity interval; (b) a navigation service stores routes and regions; (c) a film archive stores posters and trailers; (d) a field-crew application syncs when a link appears; (e) a system derives new facts from stored rules.',
            solution: [
              'Take the enhanced census as pinned: temporal, multimedia, deductive, mobile, spatial / GIS — the 5 families that extend the relational spine.',
              'So, (a) is temporal — time-stamped facts; (b) is spatial / GIS — routes and regions; (c) is multimedia — the blob ground.',
              'Now (d) is mobile — field crews and intermittent links; (e) is deductive — rules plus facts deriving new facts.',
              'Check the second half of the question: whichever family speaks at the conceptual level, the machinery below is the same census — the storage manager, the query processor, the transaction manager, 3 components with sub-censuses 4 / 3 / 3.',
              'Hence the census’s own lesson: families are vocabulary, the engine is machinery, and the map’s edge 4 — the families ride the engine — is what makes one engine census enough for all five sketches.',
            ],
          },
          {
            q: 'The GATE Section 9 ledger names six subjects: the ER model, relational algebra, SQL, normalization, transactions, concurrency control. Map each subject to where Unit 1 touched it and to where the book takes it deeper.',
            solution: [
              'Take the ledger line as the exam’s own map: ER model, relational algebra, SQL, normalization, transactions, concurrency control.',
              'So, the ER model entered as design vocabulary at the families node — conceptual-level talk about shapes; relational algebra was named as the Mathematics shelf’s ground under Chapter 2.',
              'Now SQL appeared as the language census — the DDL that defines and the DML that manipulates — with Chapter 3 owning the full treatment.',
              'Check the remaining three: normalization is the one-fact-stored-once law grown toward a design theory; transactions and concurrency control entered as the transaction manager’s census — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns.',
              'Hence Unit 1 is the opening rung: every ledger line named, none yet climbed — and the first climb is the doorstep ahead, Chapter 2, the relational spine.',
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson11: Lesson = {
  id: 'db-why-files-stop-being-enough',
  number: '1.1',
  title: 'Why Files Stop Being Enough',
  concepts: [
    'the two-file roster: payroll.txt and benefits.txt, 12 rows, 6 duplicated addresses',
    'the update anomaly walked: one move, two copies, one missed — the disagreement witness',
    'the duplication census: d copies priced — every update touches d, one miss disagrees',
    'the file-problem census: redundancy, inconsistency, isolation',
    'the echo census: atomicity, security, integrity named honestly',
    'the database contract: one fact stored once',
  ],
  objectives: [
    'price the redundancy on a two-file roster',
    'walk the update anomaly to its disagreement witness',
    'compute the duplication census at d = 2 and d = 3',
    'recite the file-problem census with its echoes',
    'state the database contract the census motivates',
  ],
  prerequisites: [],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}

// ---------------------------------------------------------------------------
// Lesson 1.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson12: Lesson = {
  id: 'db-schemas-instances-data-models',
  number: '1.2',
  title: 'Schemas, Instances and Data Models',
  concepts: [
    'the type-vs-value contract: schema the type, instance the values at a moment',
    'the instructor relation: ID, name, dept_name, salary — 4 columns',
    'the instance walk: 4 tuples at t1, 5 at t2, the schema held',
    'the model census: relational the spine, network and hierarchical the ancestors, object-based the fourth',
    'the relational dictionary: relations the tables, attributes the columns, tuples the rows',
    'the keys preview: the candidate key as a schema promise',
  ],
  objectives: [
    'state the schema-instance contract in one sentence',
    'walk the instructor instance from t1 to t2 with the schema held',
    'recite the four-family model census',
    'translate the relational dictionary into table language',
    'explain why the keys preview belongs to the schema',
  ],
  prerequisites: [
    'db-why-files-stop-being-enough',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}

// ---------------------------------------------------------------------------
// Lesson 1.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson13: Lesson = {
  id: 'db-three-schema-data-independence',
  number: '1.3',
  title: 'The Three-Schema Architecture and Data Independence',
  concepts: [
    'the levels census: external views, conceptual whole, internal files',
    'logical data independence: the conceptual changes without breaking the external views',
    'physical data independence: the internal changes without breaking the conceptual',
    'the direction census: physical the everyday one, logical the rarer one',
    'the language census: DDL defines, DML manipulates',
    'the SQL preview named as chapter 3’s subject',
  ],
  objectives: [
    'walk the three-schema ladder level by level',
    'price each independence with its direction',
    'classify a change ticket physical or logical',
    'split DDL from DML on a command roster',
    'map the ladder onto a real system’s components',
  ],
  prerequisites: [
    'db-schemas-instances-data-models',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}

// ---------------------------------------------------------------------------
// Lesson 1.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson14: Lesson = {
  id: 'db-enhanced-model-census',
  number: '1.4',
  title: 'The Enhanced-Model Census: Temporal, Deductive, Spatial',
  concepts: [
    'the enhanced census: temporal, multimedia, deductive, mobile, spatial — 5 families',
    'valid time against transaction time: the temporal honesty',
    'the blob ground: the multimedia family',
    'rules plus facts: the deductive family walked on a 3-fact advising chain',
    'the cross-references declared: Distributed Systems, Big Data Engineering, Big Data',
    'the history echo: the ancestors, the relational turn, the NoSQL eventual-consistency trade',
  ],
  objectives: [
    'recite the five-family enhanced census with each one-line law',
    'separate valid time from transaction time on a worked week',
    'walk a three-fact advising derivation',
    'declare the cross-references without duplicating their ground',
    'name the NoSQL eventual-consistency trade honestly',
  ],
  prerequisites: [
    'db-three-schema-data-independence',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}

// ---------------------------------------------------------------------------
// Lesson 1.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson15: Lesson = {
  id: 'db-engine-census',
  number: '1.5',
  title: 'The Engine Census',
  concepts: [
    'the engine census: the storage manager, the query processor, the transaction manager',
    'the storage sub-census: file manager, buffer manager, authorization and integrity manager, DDL interpreter',
    'the query sub-census: DML compiler, query interpreter, query optimizer',
    'the transaction sub-census: concurrency control, recovery, the deadlock echo',
    'the architecture census: centralized, client/server two-tier, three-tier',
    'the history echo: the tape and disk ancestors to the relational turn',
  ],
  objectives: [
    'recite the three-component engine census',
    'walk a query through its engine path',
    'price the 4/3/3 sub-censuses',
    'classify the three architecture generations',
    'connect the transaction manager to the OS book’s ch.4/5 cross-references',
  ],
  prerequisites: [
    'db-three-schema-data-independence',
    'db-enhanced-model-census',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks15a, ...blocks15b, ...blocks15c],
}

// ---------------------------------------------------------------------------
// Lesson 1.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson1R: Lesson = {
  id: 'db-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: [
    'the unit census: five seats, five engines',
    'the concept map: the file problem to the contract to the levels to the families to the engine',
    'the bloodlines: one fact stored once, type vs value, insulation',
    'the week plan: one seat per day, the map redrawn, the doorstep',
    'the doorstep: chapter 2, the relational model',
  ],
  objectives: [
    'recite the unit census seat by seat',
    'walk the concept map edge by edge',
    'recall the three bloodlines',
    'price the cousins cold across all five seats',
    'state the chapter 2 doorstep',
  ],
  prerequisites: [
    'db-why-files-stop-being-enough',
    'db-schemas-instances-data-models',
    'db-three-schema-data-independence',
    'db-enhanced-model-census',
    'db-engine-census',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}

// ---------------------------------------------------------------------------
// Chapter 1 export
// ---------------------------------------------------------------------------

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-database-idea',
  title: 'The Database Idea',
  summary: 'The opening chapter prices the file problem on our own two-file payroll (12 rows, 6 duplicated addresses, the d-census and the update anomaly walked to its disagreement witness), sets the schema-vs-instance contract on the four-column instructor relation, walks the three-schema ladder with its two independences, censuses the data-model families (relational the spine; temporal, multimedia, deductive, mobile and spatial the enhanced five, their cross-references declared), and maps the engine — the storage manager, the query processor and the transaction manager with the 4/3/3 sub-censuses and the three-architecture census.',
  status: 'complete',
  lessons: [
  lesson11,
  lesson12,
  lesson13,
  lesson14,
  lesson15,
  lesson1R
  ],
  plannedLessons: [],
}
