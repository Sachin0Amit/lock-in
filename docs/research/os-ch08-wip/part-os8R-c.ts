import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 8.R — 'Unit 8 Completion Review' — part C
// (builders for the three SOLUTION figures — the trades quadrant, the
// one-week drill calendar, the self-test ledger — plus the LAST third
// of the lesson: the spaced-repetition week plan, the doorstep to
// chapter 9, the quiz (key V-OS8R [0, 1, 2, 3, 4]) and the exercises.
// Pinned ground: pins-os8.txt sections A-D, quoted exactly.)
// =====================================================================

// ---------------------------------------------------------------------
// SOLUTION FIGURE — THE TRADES QUADRANT. The four honest trades of the
// unit drawn as four panels: the tree against drive letters, text
// against the registry, the catchable against the uncatchable, the
// pipe against the socket — both sides stated, every bill named.
// ---------------------------------------------------------------------
function os8RTradesQuadrantSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const panels = [
    {
      x: 24, y: 56, fill: '#fef3c7', inner: '#ffedd5', title: 'TRADE 1 · THE TREE vs DRIVE LETTERS',
      aLabel: 'THE SINGLE TREE (8.1)', a: ['one root; mount grafts every', 'volume into the tree — every', 'tool reaches it by walking'],
      bLabel: 'DRIVE LETTERS (8.4)', b: ['each volume its own root', 'and letter — C:, D:, E:;', 'per-volume worlds'],
      price: 'the bill: composability against the letters that shift',
    },
    {
      x: 392, y: 56, fill: '#ffedd5', inner: '#fef3c7', title: 'TRADE 2 · /etc TEXT vs THE REGISTRY',
      aLabel: '/ETC — THE TEXT (8.1)', a: ['scattered plain-text files;', 'edited with any editor —', 'diffable, greppable, copyable'],
      bLabel: 'THE REGISTRY (8.4)', b: ['one centralised, typed tree', 'of keys and values, read', 'through one API'],
      price: 'the bill: fleet-friendly text against one fragile store',
    },
    {
      x: 24, y: 320, fill: '#ffedd5', inner: '#fef3c7', title: 'TRADE 3 · CATCHABLE vs UNCATCHABLE',
      aLabel: 'THE POLITE ASK — 15 (8.3)', a: ['SIGTERM, the polite default', 'of kill(1) — catchable:', 'the handler is the cleanup'],
      bLabel: 'THE LAST WORD — 9 (8.3)', b: ['SIGKILL — none of the four', 'dispositions; the kernel', 'removes, nothing consulted'],
      price: 'the bill: negotiability against the kernel’s last word',
    },
    {
      x: 392, y: 320, fill: '#fef3c7', inner: '#ffedd5', title: 'TRADE 4 · THE PIPE vs THE SOCKET',
      aLabel: 'THE PIPE — KIN ONLY (8.3)', a: ['anonymous kernel buffer,', 'one-way, ~64 KB — wired', 'by the shell’s vertical bar'],
      bLabel: 'THE UNIX DOMAIN SOCKET', b: ['a path address in the tree,', 'bidirectional — both sides', 'may speak, in either order'],
      price: 'the bill: the monologue composes; the dialogue answers',
    },
  ]
  let body = ''
  for (const p of panels) {
    const cx = p.x + 172
    body += `
<rect x="${p.x}" y="${p.y}" width="344" height="248" rx="10" fill="${p.fill}" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="${p.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${p.title}</text>
<rect x="${p.x + 12}" y="${p.y + 38}" width="320" height="84" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.2"/>
<text x="${cx}" y="${p.y + 56}" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">${p.aLabel}</text>
<text x="${cx}" y="${p.y + 72}" text-anchor="middle" font-size="10.5" fill="#166534">${p.a[0]}</text>
<text x="${cx}" y="${p.y + 87}" text-anchor="middle" font-size="10.5" fill="#166534">${p.a[1]}</text>
<text x="${cx}" y="${p.y + 102}" text-anchor="middle" font-size="10.5" fill="#166534">${p.a[2]}</text>
<rect x="${p.x + 12}" y="${p.y + 130}" width="320" height="84" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.2"/>
<text x="${cx}" y="${p.y + 148}" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">${p.bLabel}</text>
<text x="${cx}" y="${p.y + 164}" text-anchor="middle" font-size="10.5" fill="#166534">${p.b[0]}</text>
<text x="${cx}" y="${p.y + 179}" text-anchor="middle" font-size="10.5" fill="#166534">${p.b[1]}</text>
<text x="${cx}" y="${p.y + 194}" text-anchor="middle" font-size="10.5" fill="#166534">${p.b[2]}</text>
<text x="${cx}" y="${p.y + 230}" text-anchor="middle" font-size="10" font-style="italic" fill="#ea580c">${p.price}</text>`
  }
  return `<svg viewBox="0 0 760 612" role="img" aria-label="The four honest trades of the unit as a quadrant of panels. Trade one, the single tree against drive letters: one root with mount grafts against per-volume roots and letters — the bill, composability against letters that shift. Trade two, /etc text against the registry: scattered diffable files against one centralised typed tree — the bill, fleet-friendly text against one fragile store. Trade three, catchable against uncatchable: SIGTERM 15 the catchable polite default of kill one against SIGKILL 9, which takes none of the four dispositions — the bill, negotiability against the kernel’s last word. Trade four, the pipe against the socket: anonymous one-way kin-only buffer against the path-addressed bidirectional channel — the bill, the monologue composes while the dialogue answers." ${font}>
  <text x="380" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE FOUR HONEST TRADES — both sides stated, every bill named</text>${body}
  <text x="380" y="596" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>both columns buy something and pay something — the ledger prices, it does not rank</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE — THE ONE-WEEK DRILL CALENDAR. Seven day cards, the
// keepers (re-derived cold) alternating with the forgettables (their
// names drilled once) — day 7 re-runs the full ladder under the bar.
// ---------------------------------------------------------------------
function os8RWeekPlanSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days = [
    { title: 'DAY 1', lines: ['the FHS eight', 'one-liners, both', 'directions; then', '/var/log/syslog', 'resolved aloud'], keeper: true },
    { title: 'DAY 2', lines: ['the ledger: block', 'vs character; 8,', 'the minors; dd;', 'mount and fstab;', 'the live udev'], keeper: true },
    { title: 'DAY 3', lines: ['the exact numbers', 'as names, once', 'each: 8 for sd, 1', 'and 3 for null,', '64 for the fifth'], keeper: false },
    { title: 'DAY 4', lines: ['the dispositions:', 'default, catch,', 'block, ignore —', 'two exceptions;', '15 vs 9 on 4321'], keeper: true },
    { title: 'DAY 5', lines: ['recognition only:', 'the fstab fields,', 'the MFT record,', 'the five HKEY', 'roots, re-said'], keeper: false },
    { title: 'DAY 6', lines: ['the trace cold:', '4,096 in 1 write,', '~64 KB, 7 matches', 'the LAST status;', 'then the ledger'], keeper: true },
    { title: 'DAY 7', lines: ['the full ladder', 'again — twelve', 'questions, no', 'notes, graded', 'against the bar'], keeper: true },
  ]
  let body = ''
  for (let i = 0; i < days.length; i++) {
    const x = 18 + i * 104
    const cx = x + 49
    const d = days[i]
    const fill = d.keeper ? '#fef3c7' : '#ffedd5'
    const chipStroke = d.keeper ? '#0f766e' : '#d97706'
    const chipText = d.keeper ? 'KEEPER' : 'FORGETTABLE'
    body += `
<rect x="${x}" y="64" width="98" height="216" rx="10" fill="${fill}" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>${d.title}</text>
<g font-size="10" fill="#0f766e" text-anchor="middle">
  <text x="${cx}" y="112">${d.lines[0]}</text>
  <text x="${cx}" y="128">${d.lines[1]}</text>
  <text x="${cx}" y="144">${d.lines[2]}</text>
  <text x="${cx}" y="160">${d.lines[3]}</text>
  <text x="${cx}" y="176">${d.lines[4]}</text>
</g>
<rect x="${x + 12}" y="244" width="74" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
<text x="${cx}" y="258" text-anchor="middle" font-size="10" font-weight="700" fill="${chipStroke}">${chipText}</text>`
  }
  return `<svg viewBox="0 0 770 330" role="img" aria-label="The one-week drill calendar: day 1, the FHS eight one-liners both directions, then /var/log/syslog resolved aloud — a keeper. Day 2, the device ledger — block versus character, major 8 and the minors, dd, mount and fstab, the live udev — a keeper. Day 3, the exact numbers as names, once each: 8 for sd, 1 and 3 for null, 64 for the fifth disk — a forgettable. Day 4, the dispositions — default, catch, block, ignore, the two exceptions, 15 versus 9 on pid 4321 — a keeper. Day 5, recognition only: the fstab fields, the MFT record, the five HKEY roots re-said — a forgettable. Day 6, the trace cold — 4,096 bytes in 1 write, ~64 KB, 7 matches, the LAST status — then the two-pole ledger — a keeper. Day 7, the full twelve-question ladder again, no notes, graded against the same bar." ${font}>
  <text x="385" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>THE ONE-WEEK DRILL — keepers re-derived, forgettables only re-named</text>${body}
  <text x="385" y="310" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>every keeper returns at least twice · day 7 re-runs the ladder cold, graded against the same bar</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE — THE SELF-TEST LEDGER. The grading design of the
// twelve-question ladder: three rungs (four recall, four combine, four
// synthesize) with the honest bar on the right — own the L1 answers
// verbatim, walk every L2 cold, defend one L3 in full sentences;
// anything less names the seat to restudy.
// ---------------------------------------------------------------------
function os8RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const rungs = [
    {
      y: 72, title: 'RUNG 1 · L1 RECALL — one question per seat',
      lines: [
        'the FHS eight one-liners, both directions — 8.1',
        'the device ledger: block vs character; major 8 — 8.2',
        'the signals 2, 9, 15, 18, 19; the two exceptions — 8.3',
        'the five registry roots; the two-pole ledger — 8.4',
      ],
    },
    {
      y: 184, title: 'RUNG 2 · L2 COMBINE — one engine per seat',
      lines: [
        'resolve the PATH cold; name the shadow attack — 8.1',
        'price the trio: 755, 644, 700, both directions — 8.1',
        'read the ls -l row: the comma, the pair, the kind — 8.2',
        'walk the pipeline: 4,096, 1 write, 7, the LAST status — 8.3',
      ],
    },
    {
      y: 296, title: 'RUNG 3 · L3 SYNTHESIZE — the ports and the defenses',
      lines: [
        'the workflow ported: drive letters to the single tree',
        'the shutdown discipline: 15 first, 9 only after — 8.3',
        'the /etc answer to a registry task, defended — 8.1 + 8.4',
        'the bloodlines: classify a fact by its line — the unit',
      ],
    },
  ]
  let body = ''
  for (const r of rungs) {
    let lines = ''
    for (let i = 0; i < r.lines.length; i++) {
      lines += `\n<text x="259" y="${r.y + 42 + i * 15}" text-anchor="middle" font-size="10.5" fill="#166534">${r.lines[i]}</text>`
    }
    body += `
<rect x="24" y="${r.y}" width="470" height="100" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
<text x="259" y="${r.y + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${r.title}</text>${lines}`
  }
  const barLines = [
    'own every L1', 'verbatim — or it is', 'not owned;', 'walk every L2 cold,', 'every number named;',
    'defend one L3 in', 'full sentences, with', 'the refused', 'alternative priced;', ' ',
    'anything less is an', 'address: the seat to', 'restudy, not a grade',
  ]
  let bar = ''
  for (let i = 0; i < barLines.length; i++) {
    if (barLines[i].trim().length > 0) {
      bar += `\n<text x="626" y="${120 + i * 17}" text-anchor="middle" font-size="10.5" fill="#166534">${barLines[i]}</text>`
    }
  }
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The grading design of the twelve-question self-test ladder. Rung one, L1 recall, one question per seat: the FHS one-liners for 8.1, the device ledger with major 8 for 8.2, the signal numbers with the two exceptions for 8.3, the registry roots with the two-pole ledger for 8.4. Rung two, L2 combine: resolve the PATH cold with the shadow named, price the trio 755, 644 and 700, read the ls -l device row, walk the pipeline — 4,096 bytes, 1 write, 7 matches, the LAST status. Rung three, L3 synthesize: the workflow ported from drive letters to the single tree, the shutdown discipline of 15 before 9, the /etc answer to a registry task defended, and the bloodlines classified by line. The honest bar on the right: own every L1 verbatim, walk every L2 cold with every number named, defend one L3 in full sentences with the refused alternative priced — anything less is an address, the seat to restudy, not a grade." ${font}>
  <text x="380" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE SELF-TEST LADDER · 12 QUESTIONS · 3 RUNGS</text>
  <line x1="14" y1="390" x2="14" y2="88" stroke="#ea580c" stroke-width="1.8"/>
  <polygon points="14,78 10,88 18,88" fill="#ea580c"/>${body}
  <rect x="516" y="72" width="220" height="324" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="626" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${halo}>THE HONEST BAR</text>${bar}
  <text x="380" y="416" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>the bar is set before the climb — and it does not move</text>
</svg>`
}

export const blocks8Rc: Block[] = [
  { kind: 'heading', text: 'The Drill Week and the Doorstep to Chapter 9' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers: the disposition census with its two exceptions — default action, catch, block, ignore, with 9 and 19 taking none of it; the two-pole ledger, both columns; the FHS one-liners in both directions; the signal numbers 2, 9, 15, 18, 19; the permission arithmetic with the pinned trio 755, 644, 700; and the pipeline trace’s engine numbers — 4,096 bytes, 1 write, the ~64-KB capacity, 7 matches, the LAST command’s status. If you can re-derive those cold, everything else in the unit is reconstructible from them. The forgettables: the exact major numbers — 8 for the sd family, 1 and 3 for the null sink, 64 for the fifth disk’s minor — the five HKEY roots’ full spellings, and the fstab option vocabulary: real knowledge, cheap to look up, and safe to look up precisely because the keepers give them the structure the names attach to.',
  },
  {
    kind: 'para',
    text: 'The week alternates the load so no day is heavy and every keeper returns at least twice. Days 1, 2, 4 and 6 re-derive the keepers — the census and the tree, the device ledger, the signals and their dispositions, the trace and the two-pole ledger. Days 3 and 5 drill the names once each, which is all a forgettable is asked to give: a name re-said aloud twice in a week is a name you will recognize forever, and recognition is its whole job. Day 7 is the full twelve-question ladder again, cold, graded against the same bar. The table below is our week; the exercise set’s last question asks you to commit your own, and its solution figure draws the calendar.',
  },
  {
    kind: 'table',
    caption: 'The one-week drill: keepers re-derived, forgettables only re-named.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'The FHS eight one-liners said both directions; the /var/log/syslog walk aloud; the dot-dot walk from /home/ash/bin to /home then /', 'Keeper'],
      ['Day 2', 'The device ledger: block vs character with the specimens; major 8 and the minors; dd, mount and fstab, the live udev /dev', 'Keeper'],
      ['Day 3', 'The exact numbers as names: 8 for sd, 1 and 3 for null, 64 for the fifth disk; the five HKEY roots spelled once', 'Forgettable'],
      ['Day 4', 'The disposition census cold — default, catch, block, ignore; the two exceptions; the kill walk, 15 against 9 on 4321', 'Keeper'],
      ['Day 5', 'Recognition drill: the fstab options, the MFT record’s fields, the terminal-services one-liners re-said once', 'Forgettable'],
      ['Day 6', 'The trace cold: 4,096 bytes, 1 write, the ~64-KB capacity, 7 matches, the LAST status — then the two-pole ledger, both columns', 'Keeper'],
      ['Day 7', 'The full twelve-question ladder again, no notes, graded against the same bar', 'Keeper'],
    ],
  },
  {
    kind: 'para',
    text: 'The doorstep itself is a priced boundary. This unit walked a single user’s machine — one human, one shell, one tree — and even so the trust questions kept arriving: the permission arithmetic pricing who may touch, the device modes guarding the hardware, the registry’s one audited store, the security reference monitor sitting in the Windows executive’s census. Chapter 9, Protection, Security and Virtual Machines, formalises what the practice pole kept bumping into: the trust boundary. The mode string’s three classes return as the protection matrix; the reference monitor returns from the executive’s census into a chapter of its own; and the virtual machine — the practice pole’s own trick of one machine wearing another’s clothes — gets the same engine-room treatment lesson 8.2 gave the device file. When you open chapter 9, its first move should feel like a handoff you have already priced.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the examiner asks of this unit',
    text: 'The GATE CSE S8 and UGC NET U5 registers treat this unit as census and craft, not trivia: produce the FHS one-liners in both directions; expand 755, 644 and 700 and price rw-r----- back; rule on block versus character by the leading letter and the comma; split major from minor (8 names the driver, the minor names the instance); recite 2, 9, 15, 18, 19 with the two exceptions that take none of the four dispositions; state which status a pipeline reports; and name the five registry roots against /etc’s text. The repeat marks are the numbers — 8, 0; 1, 3; 2, 9, 15, 18, 19; 4,096 and 7 — because they are checkable in one line and wrong in many. The unit’s register in one sentence: the censuses, produced cold, both directions.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The tree was walked and grafted; the devices wore the file verbs to their drivers; the signals carried attention while the pipes carried data; and the Windows pole priced the same goods in a different dress. Four seats, one chain, three bloodlines, four honest trades, twelve questions, one drill week. Chapter 9 is waiting at the door with the trust boundary in its hands.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The PATH reads /usr/local/sbin, /usr/local/bin, /usr/sbin, /usr/bin, /sbin and /bin. A user types the bare name ifconfig. Where does the command resolve, and by what rule?',
        options: [
          'At /usr/sbin — the first directory in the ordered list that holds an ifconfig; the first match wins.',
          'At /sbin — ifconfig is an administrator tool, and administrator tools resolve by family, in the sbin directories.',
          'At /usr/local/sbin — the search always tries the first PATH entry first, so that is where the command runs.',
          'Nowhere in particular — the kernel scans the whole tree and runs whichever ifconfig it finds first on the disk.',
          'At every directory that holds an ifconfig, in turn — the PATH is a rotation, so each copy gets a turn.',
        ],
        answer: 0,
        explain: 'The pinned walk: /usr/local/sbin holds no ifconfig, /usr/local/bin holds none, and /usr/sbin answers — so ifconfig resolves at /usr/sbin, the first matching directory in the ordered list, and /bin is never probed. Option 1 appeals to the family, but the order decides, not the category — the same PATH resolves the everyday ls at /usr/bin because that is where the walk first finds it. Option 2 is half right — the first entry is indeed tried first — but trying first is not winning: nothing lives there, so the walk moves on. Option 3 invents a disk-wide hunt; the walk is the ordered list and nothing else. Option 4 makes the walk a rotation; it is an ordered probe that stops at the first hit — which is exactly why a fake earlier entry shadows the real command, the shadow attack the unit named honestly.',
      },
      {
        q: 'ls -l prints a mode of brw-rw----, owner root, group disk, and — where a size would be — the pair 8, 0. What is the pair?',
        options: [
          'The device’s capacity in units and its free space — 8 units used, 0 remaining.',
          'The major and minor numbers — major 8 names the driver (the sd family), minor 0 names the whole first disk it serves.',
          'The inode number and its link count, printed in the size column by an old convention.',
          'The block size and the block count of the filesystem that lives on the disk.',
          'The permission numeral and the mount-point sequence number of the device.',
        ],
        answer: 1,
        explain: 'The comma is the tell: a device file stores nothing, and where an ordinary file prints its byte size, a device prints the pair that routes traffic — the major selects the driver, the minor selects the instance. Major 8 belongs to the sd SCSI-disk family; minor 0 names the whole first disk, and the partitions are 8, 1 and 8, 2 — sda1 and sda2 differ in minor alone. Option 0 misreads the pair as storage arithmetic: a device file is a rendezvous, not a container, and it has no capacity column. Option 2 imports chapter 7’s inode into the wrong column — the link count is a separate field, and the inode number is never printed here. Option 3 confuses the door with the room: the filesystem and its block arithmetic live behind the mount, not in the device file’s row. Option 4 invents two fields that do not exist — the permissions are the mode string itself, and the mount point is an administrator’s choice recorded in /etc/fstab, not a device number.',
      },
      {
        q: 'Which pair of signals takes none of the four dispositions — no default override, no catch, no block, no ignore?',
        options: [
          '2 SIGINT and 15 SIGTERM — the two signals the keyboard sends must always be honoured absolutely.',
          '18 SIGCONT and 19 SIGSTOP — the resume/stop pair must stay absolute or a job could never be thawed.',
          '9 SIGKILL and 19 SIGSTOP — the kernel removes and stops absolutely, and no handler is ever consulted.',
          '15 SIGTERM and 9 SIGKILL — the polite default of kill(1) and its uncatchable escalation, both beyond appeal.',
          'None of the five — every signal in the census can be caught, blocked or ignored by a determined process.',
        ],
        answer: 2,
        explain: 'The census holds exactly two absolutes: 9 SIGKILL (the kernel removes the process) and 19 SIGSTOP (the kernel stops it) — no override, no catch, no block, no ignore, no handler consulted. Option 0 names the two catchable terminal favourites: SIGINT is the signal a well-written editor catches to survive three impatient Ctrl-C presses, and SIGTERM’s catch is the cleanup-and-exit pattern — 2 and 15 are precisely the negotiable ones. Option 1 half-guesses the pair: 19 is absolute, but its partner 18 SIGCONT takes the dispositions like any ordinary signal — continue is merely its default action, not a compulsion. Option 3 pairs the polite with the absolute — 15 is the ask-first signal, catchable by design, so only one of its two members is excepted. Option 4 is the fiction the design refuses: if every signal were negotiable, a broken process could refuse to die and the system would lose its last word — the two absolutes are the kernel’s enforcement floor.',
      },
      {
        q: 'The Windows registry, honestly described:',
        options: [
          'A plain-text file in the system directory, one setting per line, editable with any text editor.',
          'Five separate per-user databases, one for each logged-in account, merged on demand.',
          'The configuration section of the Master File Table — one row per setting, the inode census’s cousin.',
          'A centralised configuration store: one tree with five roots — HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG — keys and values, against Unix’s scattered text files in /etc.',
          'A device-style rendezvous: registry reads and writes are routed through /dev-like nodes to drivers.',
        ],
        answer: 3,
        explain: 'The registry census: the centralised configuration store, a single tree with the five roots, its interior made of keys and values — the opposite bet from /etc’s scattered text files, and the cleanest single contrast between the poles. Option 0 describes the Unix side: /etc is the plain text, while the registry is structured and read through its own API rather than any editor. Option 1 scrambles the roots into databases — five roots of one tree, not five stores; the per-user root HKEY_CURRENT_USER is a view of the user’s own data within the one registry. Option 2 confuses two censuses from the same seat: the MFT is NTFS’s file-record table, one row per file with the small-file win — the filesystem’s bookkeeping, not the configuration store. Option 4 dresses the registry in Unix clothes: Windows prices its namespace as objects and keys through the object manager, which is precisely the design contrast the two-pole ledger prices.',
      },
      {
        q: 'The unit’s pinned pipeline — cat data.txt | grep -c word, with data.txt holding 4,096 bytes and grep counting 7 matches before exiting 0. What exit status does the shell report for the pipeline?',
        options: [
          'The sum of both commands’ statuses, so that a failure anywhere in the chain is visible — here 0.',
          'cat’s status — the first command is the producer, and the producer’s health decides the pipeline’s report.',
          'A synthesised pipeline status the shell computes from both children’s reports, weighted toward the slower command.',
          'The status of whichever command moved the most bytes — here cat, which read all 4,096 of them.',
          'The LAST command’s status — grep’s 0; the shell honesty that a pipeline reports its final stage.',
        ],
        answer: 4,
        explain: 'The pinned trace ends with the shell honesty: the pipeline’s exit status is the LAST command’s — grep prints 7 to its own stdout, exits 0, and the shell banks and reports that 0. Option 0 invents an arithmetic of statuses; the shell waits for the final child and reports its status alone. Option 1 hands the report to the producer, but the lever waits on the last command — the trace’s whole point is that the pipeline’s report is the final stage’s. Option 2 invents a synthesised, weighted status; no such computation exists in the census. Option 3 invents a byte-count rule — the trace’s bytes (4,096 crossing in 1 write through the ~64-KB buffer) price the flow, not the report. And note what the status quietly assumes: both children were wired by the shell’s fork — the lever of 8.1 building the channel of 8.3, which is why this trace is the unit’s signature.',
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
            q: 'The census in both directions. Name the eight FHS directories with their one-liners; then resolve /var/log/syslog component by component; then walk .. three times from /home/ash/bin and state where each step lands, including what a fourth .. would do.',
            solution: [
              'Take the census in pin order: /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices.',
              'So, resolve /var/log/syslog: the leading slash names the root, and the walk starts there; the kernel finds var among the root’s entries, then var’s log child, then the syslog file — component by component, from the root down.',
              'Now, the dot-dot walk from /home/ash/bin: one .. lands at /home/ash, because bin’s parent is ash; a second lands at /home, because ash’s parent is home.',
              'Now, the third ..: home’s parent is the root itself, so the landing is / — the pinned milestones read: going .. twice lands at /home, then /.',
              'Check the boundary: a fourth .. stays at /, because the root is its own parent — climbing never escapes the tree.',
              'Hence the walk read both ways: down the tree component by component, up the tree parent by parent, with one rule at the top.',
            ],
            answer: 'The eight one-liners as pinned; /var/log/syslog = the root, then var, then var’s log child, then the syslog file; the dot-dot walk lands /home/ash → /home → /, and a further .. stays at /.',
          },
          {
            q: 'The device ledger read cold. For each leaf — /dev/sda with mode brw-rw---- and the pair 8, 0; /dev/tty with a leading c; /dev/null with mode crw-rw-rw- and the pair 1, 3 — name the kind, say what the pair routes, and say what happens to bytes written to the null row. Then name what udev changed about the directory all three live in.',
            solution: [
              'Take /dev/sda first: the leading b says block device — fixed-size chunks, random access, the kernel buffering the traffic.',
              'So, its pair 8, 0: major 8 names the driver — the sd SCSI-disk family — and minor 0 names the whole first disk that driver serves; the partitions 8, 1 and 8, 2 differ from it in minor alone.',
              'Now, /dev/tty: the leading c says character device — the controlling terminal, a stream of characters with no size, and once data has passed the kernel cannot back up and reread it.',
              'Check /dev/null: leading c again, pair 1, 3 — the sink; its driver accepts every byte written and throws it away, which is why it never fills.',
              'Hence the comma is the tell: where an ordinary file prints its byte size, a device prints major, minor — routing information, not storage.',
              'And udev: the /dev of old was a static pile of every device that might ever exist; udev builds /dev dynamically at runtime from the devices the kernel actually sees — the tree’s live view, the same philosophy as /proc.',
            ],
            answer: 'sda — block, pair 8, 0 (the sd driver, the whole first disk); tty — character, the terminal stream; null — character, pair 1, 3, the sink that discards every byte; udev turned /dev from a static pile into a live, dynamically built view.',
          },
          {
            q: 'The signal census and the disposition census, verbatim. Give the five signals with their one-liners; name the keystroke cousin; state the four dispositions; and name the two exceptions with what the kernel does instead.',
            solution: [
              'Take the census in number order: 2 SIGINT the Ctrl-C interrupt (catchable), 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), 18 SIGCONT the resume half of the pair, 19 SIGSTOP the stop half.',
              'So, the cousin: Ctrl-Z sends SIGTSTP — the catchable cousin of SIGSTOP’s absolute stop.',
              'Now, the dispositions: each signal has a DEFAULT ACTION (terminate, core dump, stop, continue, ignore), can be CAUGHT (a handler runs — the cleanup chance), BLOCKED (delayed while the mask holds), or IGNORED.',
              'Check the exceptions: exactly two — 9 SIGKILL and 19 SIGSTOP — take none of the four; the kernel removes (9) and stops (19) absolutely, no handler consulted.',
              'Hence the design in one sentence: every signal but two can be answered in advance, and the two that cannot are the kernel’s enforcement floor.',
            ],
            answer: '2 SIGINT the catchable Ctrl-C interrupt; 9 SIGKILL the uncatchable kill; 15 SIGTERM the polite default of kill(1); 18/19 SIGCONT/SIGSTOP the resume/stop pair; Ctrl-Z sends the catchable SIGTSTP cousin. Dispositions: default (terminate, core dump, stop, continue, ignore), catch, block, ignore — excepted only by 9 and 19.',
          },
          {
            q: 'The Windows pole census. Name the layers with the executive’s five managers; name the registry’s five roots; state the MFT’s small-file win; and give the two-pole ledger’s two columns.',
            solution: [
              'Take the layers: the HAL (hardware abstraction), the kernel, the executive — the object manager, the process manager, the VM manager, the I/O manager, the security reference monitor — and the environment subsystems; the hybrid honesty: microkernel-inspired layering, monolithic delivery.',
              'So, the registry: a centralised configuration store — the tree with the five roots HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG — keys and values, against Unix’s scattered text files in /etc.',
              'Now, the MFT: the Master File Table is the inode census’s cousin — one row per file — with the small-file win that the record holds the data directly when it fits.',
              'Check the journal: NTFS is a journaling filesystem, its metadata journaling bridging back to 7.4’s durability ledger — the recoverable write.',
              'Hence the ledger’s two columns: Unix — everything is a file, the single tree, text configuration, small tools piped; Windows — the object namespace, the registry, the graphical subsystem, the API surface. Two disciplined answers to the same manager problems.',
            ],
            answer: 'The layers as listed, with the five executive managers; the five HKEY roots; the MFT — one row per file, small files held directly; the ledger — files, tree, text, pipes against objects, registry, graphical subsystem, API surface.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Resolve cold, then shadow it. With PATH = /usr/local/sbin, /usr/local/bin, /usr/sbin, /usr/bin, /sbin and /bin, where do ls, ifconfig and useradd resolve? Then a fake ls is planted in /usr/local/bin: which ls runs on the bare name, and what runs the real one regardless?',
            solution: [
              'Take the PATH as an ordered list of six directories — the order is the whole contract.',
              'So, ls: /usr/local/sbin holds none, /usr/local/bin holds none, /usr/sbin holds none — /usr/bin does, so ls resolves at /usr/bin.',
              'Now, ifconfig: the first two miss and /usr/sbin answers — ifconfig resolves at /usr/sbin; useradd the same — /usr/sbin again.',
              'Now, the shadow: the fake sits in /usr/local/bin, entry two — earlier than /usr/bin, entry four. The first match wins, so the FAKE runs, and the walk never reaches the real one.',
              'Check the defense: a command name that spells its location skips the walk — /usr/bin/ls runs the real binary, because PATH is searched only for bare names.',
              'Hence the rule both ways: first match wins is what makes the override directory convenient for administrators and dangerous for everyone else — the shadow attack, named honestly.',
            ],
            answer: 'ls resolves at /usr/bin; ifconfig and useradd at /usr/sbin. With the fake ls planted in /usr/local/bin the fake runs — it sits earlier in the ordered list; typing /usr/bin/ls skips the walk and runs the real one.',
          },
          {
            q: 'Price the trio both directions. Expand 755, 644 and 700 showing each class price; give the numerals for rw-r-----; and say which of the three pinned modes fits a private directory, and why.',
            solution: [
              'Take the weights: r = 4, w = 2, x = 1 — one numeral per class, user, group, other, left to right.',
              'So, 755: user 7 = 4+2+1 = rwx; group 5 = 4+1 = r-x; other 5 = 4+1 = r-x — the string is rwxr-xr-x.',
              'Now, 644: user 6 = 4+2 = rw-; group 4 = r--; other 4 = r-- — the string is rw-r--r--.',
              'Now, 700: user 7 = rwx; group 0 = ---; other 0 = --- — the string is rwx------.',
              'Check the reverse direction: rw- is 4+2 = 6; r-- is 4; --- is 0 — rw-r----- is 640.',
              'Hence the private directory: nobody but the owner should even enter — group and other locked out entirely — which is 700, rwx------.',
            ],
            answer: '755 = rwxr-xr-x; 644 = rw-r--r--; 700 = rwx------; rw-r----- = 640; the private directory wears 700 — nobody else even enters.',
          },
          {
            q: 'The graft and the pair. A second disk arrives: name what the sd family owns, give the pairs for /dev/sda, /dev/sda1 and /dev/sda2, say where the graft is recorded and what the live view is called — and then say what happens to the names at the next boot if a disk earlier in the chain disappears, and what the stable identity is instead.',
            solution: [
              'Take the arrival: the kernel’s driver meets the disk, and the sd family owns it — major 8 — so the disk wears an sd name and its partitions are minors of that name.',
              'So, the pairs on the first disk: /dev/sda is 8, 0 — the whole disk; /dev/sda1 is 8, 1; /dev/sda2 is 8, 2 — one major, three minors, and the partitions differ in minor alone.',
              'Now, the graft: mount folds the new filesystem into the single tree at a mount point — never a second tree — and /etc/fstab records what mounts where with what options; umount flushes, and /proc/mounts is the live view.',
              'Check the fragility: the kernel assigns device names in the order its drivers meet the devices, so names are seat numbers, not identities — lose a disk earlier in the chain, and the former sdc answers to the name sdb after the next boot.',
              'Hence the stable identity: configurations that must survive renumbering identify a filesystem by its UUID, not its seat — and the live /dev itself is udev’s, built from what the kernel actually sees.',
            ],
            answer: 'The sd family owns major 8; sda/sda1/sda2 = 8, 0 / 8, 1 / 8, 2, the partitions differing in minor alone; the graft is recorded in /etc/fstab with its options, visible live in /proc/mounts; names are seat numbers — a removed disk renumbers the rest — so the UUID, not the seat, is the stable identity.',
          },
          {
            q: 'Walk the pinned pipeline end to end. cat data.txt | grep -c word: say what the shell builds before either program exists, how the children are wired, the byte arithmetic, the count, and the status the shell reports.',
            solution: [
              'Take the line as a build instruction: before either program exists, the shell creates the pipe — a kernel buffer with a write end and a read end, anonymous, one-way, capacity ~64 KB.',
              'So, the wiring: the shell forks both children and execs each — cat’s stdout is wired to the write end, grep’s stdin to the read end.',
              'Now, the bytes: data.txt holds 4,096 bytes, and the kernel buffer holds roughly 64 kilobytes — the file is about one-sixteenth of the capacity, so the whole file crosses in 1 pipe write.',
              'Check the count: grep drains all 4,096 bytes, counts 7 matches of word, prints 7 to ITS stdout, and exits 0.',
              'Hence the status: the pipeline’s exit status is the LAST command’s — the shell reports grep’s 0.',
              'And the ledger in one line: 1 pipe, 2 children, 4,096 bytes, 1 write, 7 matches, exit 0.',
            ],
            answer: 'The shell creates the pipe first, forks both children, wires cat’s stdout to the write end and grep’s stdin to the read end; 4,096 bytes cross in 1 write (about one-sixteenth of the ~64-KB capacity); grep prints 7 and exits 0; the shell reports the LAST command’s status — 0.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The shutdown discipline. A service with pid 4321 must go. Walk kill -15 4321 through both possible meetings, then kill -9 4321; state why the polite signal goes first and what the last word costs; and say how the 18/19 pair — with Ctrl-Z’s cousin — freezes a job without ending it.',
            solution: [
              'Take the polite ask: kill -15 4321 asks the kernel to deliver SIGTERM, signal 15 — the polite default of kill(1).',
              'So, the two meetings: with no handler, the delivery meets the default action and 4321 terminates; with a handler installed, the delivery meets the catch and the handler runs — the cleanup-and-exit pattern, the process finishing its sentence on its own terms.',
              'Now, the last word: kill -9 4321 delivers SIGKILL, and 9 takes none of the four dispositions — the kernel removes the process, no handler consulted, no cleanup.',
              'Check the order: the polite ask goes first because the handler is the cleanup chance — work in flight gets one opportunity to finish — and the last word is spent only after the ask has failed.',
              'Now, the freeze instead: 19 SIGSTOP stops a process cold and 18 SIGCONT continues it — the resume/stop pair; Ctrl-Z sends SIGTSTP, the catchable cousin, which is why an interactive program can catch the keystroke.',
              'Hence the discipline in one line: 15 first, 9 only after — and the census’s two absolutes, 9 and 19, are the kernel’s enforcement floor, with everything else negotiable.',
            ],
            answer: 'kill -15 4321: no handler → the default terminates it; handler → the cleanup-and-exit pattern runs. kill -9 4321: the kernel removes 4321, nothing consulted. Polite first because the handler is the cleanup chance; 19 stops a job cold and 18 thaws it, with Ctrl-Z sending the catchable SIGTSTP cousin.',
          },
          {
            q: 'The /etc answer to a registry task. A service needs one persistent setting — the port it listens on. Write it the Windows way and the Unix way, price both sides honestly (editability, visibility, the failure modes), and defend the port you would deploy on a Unix fleet. The solution figure draws the four trades as a quadrant.',
            solution: [
              'Take the Windows way: one registry key under HKEY_LOCAL_MACHINE holds the value — a centralised, structured, typed store, written and read through one API.',
              'So, the Unix way: a line in a text file under /etc — the service’s own configuration file, edited with any editor, greppable, diffable, copyable machine to machine.',
              'Now, price the Unix side: the text file rides the same versioning and copying discipline as the rest of the system, and an administrator’s editor is the most powerful tool on the machine; the cost is no schema, no types, and no transaction across files.',
              'Check the registry’s side: one tree, typed values, one programmatic surface; the cost is a binary store, dangerous casual editing, and corruption that is system-wide.',
              'Hence the defense, priced rather than preached: on a fleet of Unix machines the text file wins — settings travel, diff, and restore with the fleet’s own tools — while the registry buys uniformity and pays with centralisation; the ledger prices both, and refuses to rank them.',
            ],
            answer: 'Windows: one typed value under a registry key, one API; Unix: a line in a text file under /etc, edited with any editor, diffable and copyable. On a Unix fleet the /etc answer deploys — with the registry’s bill named: uniformity bought at the price of one binary, centralised store.',
            figures: [
              {
                caption: 'The four honest trades as a quadrant for this solution: the single tree against drive letters, /etc text against the registry, the catchable 15 against the uncatchable 9, and the pipe against the socket — both sides of every trade stated with its bill named beneath.',
                svg: os8RTradesQuadrantSvg(),
              },
            ],
          },
          {
            q: 'Port the whole workflow. An administrator who grew up on drive letters arrives at a Linux box with two disks and a USB stick. Say where each of the three lives after boot, where the settings live, and where the hardware lives — then defend the single tree against the drive-letter world in two sentences that name what composes.',
            solution: [
              'Take the disks: both wear sd names under /dev — device files served by the sd family, major 8 — and their filesystems are grafted into the single tree at mount points chosen by the administrator.',
              'So, the USB stick: the same graft — mounted at its mount point, never a second tree, reachable by walking like everything else.',
              'Now, the settings: scattered plain-text files under /etc — the configuration directory of the FHS census.',
              'Check the hardware: /dev the devices — the file-faced doors — with the live kernel view /proc beside it, and the fstab recording what mounts where.',
              'Hence the defense, first sentence: once a volume is grafted, every tool on the machine — copier, searcher, archiver — reaches it by walking, with no per-drive syntax and no special cases. Second sentence: the drive-letter pole gives each volume its own root, familiar at the desk and costly at scale — paths that break when letters shift, and tools that must learn each volume’s world.',
            ],
            answer: 'Both disks and the stick live inside the one tree — device files under /dev, filesystems grafted at mount points recorded in /etc/fstab; settings are text under /etc; hardware is /dev with /proc beside it. The defense: the graft composes — every tool reaches every volume by walking, which no per-volume root can promise.',
          },
          {
            q: 'Design your own self-test ladder for this unit: choose the rungs, place at least one question on each of the four seats, set the grading bar, and state what a failure names. The solution figure draws our own grading design.',
            solution: [
              'Take the rung structure: three rungs — L1 recall, L2 combine, L3 synthesize — so the ladder climbs from producing facts to walking engines to defending ports.',
              'So, place the seats: one L1 per seat — the FHS one-liners both directions (8.1), the device ledger with the major-minor split (8.2), the signal numbers with the two exceptions (8.3), the five registry roots with the two-pole ledger (8.4).',
              'Now, the L2 middle: one engine per seat — resolve a PATH cold with the shadow named (8.1), read an ls -l device row (8.2), walk the pipeline with every number named (8.3), price a registry key against an /etc line (8.4).',
              'Check the L3 top: the ports and the defenses — the /etc answer to a registry task, the single-tree defense against drive letters, the shutdown discipline — because synthesis is a choice with a bill attached.',
              'Hence the grading bar, set before the climb: L1 owned verbatim, every L2 walked cold with every number named, one L3 defended in full sentences with the refused alternative priced — and any failure is an address, the seat to restudy, never a grade.',
            ],
            answer: 'Three rungs — recall, combine, synthesize — with one question per seat on each of the first two rungs and the ports on the third; the bar: L1 verbatim, every L2 cold with every number, one L3 defended aloud; a failure names the seat to restudy.',
            figures: [
              {
                caption: 'Our own grading design for the twelve-question ladder: three rungs — four recall, four combine, four synthesize — with the honest bar on the right: own every L1 verbatim, walk every L2 cold with every number named, defend one L3 in full sentences with the refused alternative priced; anything less is an address, not a grade.',
                svg: os8RSelfTestLedgerSvg(),
              },
            ],
          },
          {
            q: 'Design your own one-week drill: split the unit into keepers you re-derive and forgettables you only re-name, assign each item to a day, and state what day 7 must prove. The solution figure draws our own calendar.',
            solution: [
              'Take the split first. Keepers — the disposition census with the two exceptions, the two-pole ledger, the FHS one-liners, the signal numbers 2, 9, 15, 18, 19, the permission arithmetic with 755, 644 and 700, and the pipeline trace’s engine numbers. Forgettables — the exact major numbers (8 for sd, 1 and 3 for null, 64 for the fifth disk), the five HKEY roots’ full spellings, and the fstab option vocabulary.',
              'So, assign the load: days 1, 2, 4 and 6 re-derive the keepers — the census and the tree, the device ledger, the signals and their dispositions, the trace and the ledger; days 3 and 5 drill the names once each.',
              'Now, space the returns: every keeper is met at least twice in the week, and no day carries more than one re-derivation — the load is alternated, not stacked.',
              'Check the split’s principle: keepers are what you must rebuild from nothing; forgettables are names you only need to recognize — safe to look up precisely because the keepers give them the structure to attach to.',
              'Hence day 7: the full twelve-question ladder again, cold and unaided, graded against the same bar — the week’s proof of ownership, and the calendar in the figure is ours.',
            ],
            answer: 'A week in which keepers are re-derived on days 1, 2, 4 and 6 — the census, the device ledger, the dispositions, the trace and the ledger — while days 3 and 5 drill the exact numbers and the root names once each; day 7 re-runs the full ladder cold under the same bar.',
            figures: [
              {
                caption: 'Our own one-week drill calendar: seven day cards alternating the keepers — re-derived cold — with the forgettables, whose names are drilled once; day 7 re-runs the full twelve-question ladder under the same honest bar.',
                svg: os8RWeekPlanSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
