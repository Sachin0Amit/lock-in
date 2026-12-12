import type { Block } from '../../../src/data/library/types'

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
