import type { Block } from '../../../src/data/library/types'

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
