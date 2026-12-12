import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 8.R — 'Unit 8 Completion Review' — part A
// (builders for the two body figures — THE UNIT MAP and THE THREE
// BLOODLINES — plus the FIRST third of the lesson: the opening, the
// unit census of the four engine-verified flagships, the concept map
// with every bridge named, and the three bloodlines.
// Pinned ground: pins-os8.txt sections A-D, quoted exactly; quiz key
// V-OS8R [0, 1, 2, 3, 4] lives in part C.)
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 1 — THE UNIT MAP. The practice-pole unit as one chain:
// ch.1's boot tour at the left doorpost, the shell lever, the single
// tree, the device files, the signals, the pipeline, the Windows pole,
// ch.9 at the right doorpost — seven numbered bridges, named below.
// ---------------------------------------------------------------------
function os8RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const boxes = [
    {
      x: 20, fill: '#ffedd5', stroke: '#0d9488', title: 'CH. 1 · THE BOOT TOUR',
      lines: ['the tour ended at the', 'login prompt — a cursor', 'blinking at a shell;', 'the question it left:', 'what is the person at', 'the keyboard holding?'],
    },
    {
      x: 260, fill: '#fef3c7', stroke: '#16a34a', title: '8.1 · THE SHELL LEVER',
      lines: ['the REPL: read, expand,', 'resolve through PATH,', 'fork, exec in the child,', 'wait for the status —', 'ch.2’s fork and exec', 'back wearing work clothes'],
    },
    {
      x: 500, fill: '#fef3c7', stroke: '#16a34a', title: 'THE SINGLE TREE',
      lines: ['one root, no drive', 'letters; mount grafts', 'volumes in at mount', 'points; the census:', '/bin /etc /home /var', '/usr /tmp /proc /dev'],
    },
    {
      x: 740, fill: '#fef3c7', stroke: '#16a34a', title: '8.2 · THE DEVICE FILES',
      lines: ['the census promise kept:', '/dev the devices; block', 'disks vs character streams;', 'major 8 the sd family,', 'the minor the instance;', 'dd, mount/fstab, udev'],
    },
    {
      x: 980, fill: '#fef3c7', stroke: '#16a34a', title: '8.3 · THE SIGNALS',
      lines: ['2 SIGINT the catchable', 'Ctrl-C; 9 SIGKILL the', 'uncatchable; 15 SIGTERM', 'the polite default; 18/19', 'resume/stop; Ctrl-Z the', 'SIGTSTP cousin'],
    },
    {
      x: 1220, fill: '#fef3c7', stroke: '#16a34a', title: 'THE PIPELINE',
      lines: ['the shell creates the', 'pipe, forks the children,', 'wires stdout to stdin;', '4,096 bytes cross in', '1 write; 7 matches;', 'the LAST status reported'],
    },
    {
      x: 1460, fill: '#fef3c7', stroke: '#16a34a', title: '8.4 · THE WINDOWS POLE',
      lines: ['the five registry roots', 'against /etc’s text files;', 'the MFT — the inode’s', 'cousin, the small-file', 'win; the two-pole ledger:', 'two disciplined answers'],
    },
    {
      x: 1700, fill: '#ffedd5', stroke: '#0d9488', title: 'CH. 9 · AT THE DOOR',
      lines: ['Protection, Security and', 'Virtual Machines — the', 'trust boundary formalised;', 'the permission arithmetic', 'returns as the protection', 'matrix at the door'],
    },
  ]
  let body = ''
  for (const b of boxes) {
    const cx = b.x + 100
    let lines = ''
    for (let i = 0; i < b.lines.length; i++) {
      lines += `\n<text x="${b.x + 14}" y="${152 + i * 22}" font-size="11" fill="#166534">${b.lines[i]}</text>`
    }
    body += `
<rect x="${b.x}" y="96" width="200" height="214" rx="10" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>
<text x="${cx}" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e" ${halo}>${b.title}</text>${lines}`
  }
  let bridges = ''
  for (let i = 0; i < 7; i++) {
    const x1 = boxes[i].x + 202
    const x2 = boxes[i + 1].x - 6
    const mid = boxes[i].x + 220
    bridges += `
<line x1="${x1}" y1="203" x2="${x2 - 8}" y2="203" stroke="#d97706" stroke-width="1.8"/>
${head(x2, 203, 1, 0, '#d97706')}
<circle cx="${mid}" cy="172" r="11" fill="#d97706"/>
<text x="${mid}" y="176.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${i + 1}</text>`
  }
  return `<svg viewBox="0 0 1920 404" role="img" aria-label="The Linux Practice Pole unit as one chain: chapter 1’s boot tour ends at the prompt and hands off to the shell lever; the PATH carries the lever to the single tree with the FHS census of eight directories; the /dev promise carries the tree to the device files; the terminal carries the devices to the signals, where Ctrl-C becomes signal 2; the fork carries the signals to the pipeline, where 4,096 bytes cross in 1 write and the LAST command’s status is reported; the ledger carries the pipeline to the Windows pole with its five registry roots and the MFT; and the boundary stands at chapter 9’s door — Protection, Security and Virtual Machines." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="140" cy="80" r="2"/><circle cx="470" cy="74" r="2"/><circle cx="900" cy="82" r="2"/><circle cx="1300" cy="72" r="2"/><circle cx="1650" cy="84" r="2"/><circle cx="1856" cy="76" r="2"/>
    <circle cx="90" cy="330" r="2"/><circle cx="620" cy="336" r="2"/><circle cx="1080" cy="326" r="2"/><circle cx="1500" cy="334" r="2"/><circle cx="360" cy="330" r="2"/><circle cx="1810" cy="328" r="2"/>
  </g>
  <text x="960" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>THE PRACTICE POLE AS ONE CHAIN — four seats, four engine-verified flagships</text>
  <text x="960" y="64" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the bridges carry the fact the next station could not have worked without</text>${body}${bridges}
  <text x="960" y="336" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>① the prompt — the tour’s last screen becomes the lever’s first read · ② the PATH — bare names resolved on the tree, the first match wins</text>
  <text x="960" y="358" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>③ the promise — /dev’s one-liner cashed: the file verbs meet drivers · ④ the terminal — the keystrokes become signals: 2, and the SIGTSTP cousin</text>
  <text x="960" y="380" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>⑤ the fork — the machinery that runs one command wires two · ⑥ the ledger — piped tools priced against the registry pole · ⑦ the boundary — ch.9’s door</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 2 — THE THREE BLOODLINES. Three swim lanes (the
// everything-is-a-file line, the resolution line, the discipline line)
// walked the full width of the four seats, each lane read left to
// right — one design commitment, inherited and re-priced at every seat.
// ---------------------------------------------------------------------
function os8RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const lanes = [
    {
      y: 68, fill: '#fef3c7', name: ['THE', 'EVERYTHING-', 'IS-A-FILE LINE'],
      cells: [
        ['the /proc one-liner: a', 'live kernel view shown', 'as files — read, not stored'],
        ['/dev: the file verbs', '— open, read, write, close —', 'routed to drivers'],
        ['the unix domain socket:', 'a rendezvous wearing', 'a path in the tree'],
        ['the other pole’s bet:', 'the object namespace —', 'objects, not files'],
      ],
    },
    {
      y: 206, fill: '#ffedd5', name: ['THE', 'RESOLUTION', 'LINE'],
      cells: [
        ['the PATH walk: a bare', 'name walked to /usr/bin', '— the first match wins'],
        ['the mount point: a volume', 'grafted into the one tree', '— never a second'],
        ['the FIFO: a pipe that', 'grew a filename — openable', 'by any process'],
        ['the registry path: five', 'roots, keys and values —', 'resolution, centralised'],
      ],
    },
    {
      y: 344, fill: '#fef3c7', name: ['THE', 'DISCIPLINE', 'LINE'],
      cells: [
        ['the permission arithmetic:', 'r = 4, w = 2, x = 1 —', 'user, group, other'],
        ['the mode on the device:', 'brw-rw---- — root and', 'the disk group only'],
        ['the dispositions: default,', 'catch, block, ignore —', '9 and 19 excepted'],
        ['the journal: NTFS writes', 'its metadata first — the', 'recoverable write'],
      ],
    },
  ]
  const colX = [166, 392, 618, 844]
  const colW = 200
  const colHeads = ['8.1 · THE TREE', '8.2 · THE DEVICES', '8.3 · THE SIGNALS', '8.4 · THE POLE']
  let headers = ''
  for (let i = 0; i < 4; i++) {
    headers += `\n<text x="${colX[i] + 100}" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488" ${halo}>${colHeads[i]}</text>`
  }
  let body = ''
  for (const lane of lanes) {
    const c = lane.y + 59
    body += `
<text x="85" y="${c - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[0]}</text>
<text x="85" y="${c + 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[1]}</text>
<text x="85" y="${c + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[2]}</text>`
    for (let i = 0; i < 4; i++) {
      const cx = colX[i] + 100
      body += `
<rect x="${colX[i]}" y="${lane.y}" width="${colW}" height="118" rx="8" fill="${lane.fill}" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="${lane.y + 44}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][0]}</text>
<text x="${cx}" y="${lane.y + 63}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][1]}</text>
<text x="${cx}" y="${lane.y + 82}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][2]}</text>`
      if (i < 3) {
        body += `
<line x1="${colX[i] + 202}" y1="${c}" x2="${colX[i] + 212}" y2="${c}" stroke="#d97706" stroke-width="1.5"/>
${head(colX[i] + 222, c, 1, 0, '#d97706')}`
      }
    }
  }
  return `<svg viewBox="0 0 1080 500" role="img" aria-label="The three bloodlines of the Linux Practice Pole unit traced across the four seats. The everything-is-a-file line runs from /proc’s live kernel view through /dev’s driver-routed leaves and the unix domain socket’s path-addressed rendezvous to the object namespace’s opposite bet. The resolution line runs from the PATH walk through the mount point and the FIFO’s filename to the registry path. The discipline line runs from the permission arithmetic through the device mode brw-rw dash dash and the disposition census to NTFS’s journal. Each lane is read left to right." ${font}>
  <text x="540" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE THREE BLOODLINES — the file line · the resolution line · the discipline line</text>
  <line x1="156" y1="44" x2="156" y2="470" stroke="#fcd34d" stroke-width="1"/>${headers}${body}
  <text x="540" y="486" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>read each lane left to right — one design commitment, inherited and re-priced at every seat</text>
</svg>`
}

export const blocks8Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: 'The practice pole opened with a promise: theory you can touch. Chapter 1 walked a machine from power-on to its first program and stopped at a login prompt; chapters 2 through 7 built the machinery underneath — processes, scheduling, synchronization, deadlock, memory, files. This unit took the hand off the page and put it on the keyboard. Four seats walked the real Linux craft on machinery the book had already built: the single tree with the shell lever that moves it, the device files where the tree meets hardware, the signals and the local channels that processes speak through, and the Windows pole that prices the same manager problems in a different dress. This lesson is the unit’s closing move: it gathers the engine-verified flagships, draws the map with every bridge named, traces the three bloodlines, reprices the honest trades, and then demands evidence — a self-test ladder you climb cold, a drill week that splits keepers from forgettables, and a doorstep into chapter 9.',
  },
  {
    kind: 'para',
    text: 'A completion review owes you honesty about its own shape, so here is the route before you travel it. First the census — every flagship the engine verified, quoted exactly, because a review that paraphrases its numbers will fail you in an examination hall. Second the concept map — one honest edge chain from chapter 1’s boot tour to the Windows pole, with the bridge named on every edge. Third the three bloodlines — the everything-is-a-file line, the resolution line, the discipline line — the unit’s logic as opposed to its geography. Fourth the honest trades, repriced in full sentences: the tree against drive letters, text against the registry, the catchable against the uncatchable, the pipe against the socket. Fifth the self-test ladder — twelve questions on three rungs, three of them worked end to end, the rest keyed honestly. Sixth the drill week — keepers re-derived, forgettables merely re-named. And last the doorstep to chapter 9, where the trust boundary this unit kept bumping into gets formalised.',
  },
  {
    kind: 'para',
    text: 'Use the review in three passes, and resist the urge to read it once. Pass one: the census and the map — remind yourself what the unit owns and how the seats depend on each other. Pass two, a day later and cold: the self-test ladder, no notes, graded against the bar and not against the feeling of having understood. Pass three, spread across the week: the drill plan, keepers re-derived from nothing and forgettables merely re-named. The review is deliberately the unit’s hardest lesson, because it is the only one that asks you to produce rather than recognize — the same standard the examination will apply, applied first by you.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**8.1 — the single tree and the shell lever.** The FHS census — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. The PATH walk — the ordered list of six directories (usr-local-sbin, usr-local-bin, usr-sbin, usr-bin, sbin, bin — written with the colons in 8.1), where ls resolves at /usr/bin, ifconfig at /usr/sbin, useradd at /usr/sbin, and the first match wins. The chmod arithmetic — r = 4, w = 2, x = 1 per class, the three classes user, group, other left to right: 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------.',
      '**8.2 — the device files.** Block devices against character devices — the disk /dev/sda served in fixed-size chunks with random access, the terminal /dev/tty and the null sink /dev/null as streams. The major-minor pair — major 8 names the sd family’s driver, the minor names the instance: sda1 and sda2 differ in minor alone. dd, the byte mover that never asks what the bytes mean; mount and /etc/fstab, the graft and its record; udev, which builds /dev live from the devices the kernel actually sees.',
      '**8.3 — the signals and the local IPC census.** The five signals — 2 SIGINT the Ctrl-C interrupt (catchable), 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), 18 and 19 SIGCONT and SIGSTOP the resume/stop pair, with Ctrl-Z sending the catchable SIGTSTP cousin. The disposition census — default action, catch, block, ignore — with exactly two exceptions, 9 and 19, that take none of it. The channels — pipe, FIFO, unix domain socket. And the pipeline trace: cat data.txt | grep -c word moves 4,096 bytes in 1 pipe write through the ~64-KB kernel buffer, grep counts 7 matches, exits 0, and the shell reports the LAST command’s status.',
      '**8.4 — the Windows pole.** The registry — one centralised configuration tree with five roots (HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG) against Unix’s scattered text files in /etc. The MFT — the Master File Table as the inode census’s cousin, one row per file, holding small files’ data directly. And the two-pole ledger — Unix’s everything-is-a-file, single tree, text configuration, small tools piped against Windows’s object namespace, registry, graphical subsystem, API surface.',
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: four seats, four engine-verified flagships, four one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['8.1 · the tree and the lever', 'the FHS census of eight one-liners; the PATH walk (ls at /usr/bin, ifconfig at /usr/sbin, first match wins); 755/644/700', 'one namespace walked from the root down, moved by a six-stage lever — read, expand, resolve, fork, exec, wait'],
      ['8.2 · the device files', 'block disks vs character streams; major 8 the sd family, the minor the instance; dd, mount/fstab, udev', 'a device file is a rendezvous: the file verbs on the near side, a driver on the far side, and the pair the address'],
      ['8.3 · the signals and the IPC', '2, 9, 15, 18, 19 with the disposition census and the two exceptions; pipe, FIFO, unix socket; the trace — 4,096 bytes · 1 write · 7 matches', 'attention goes through numbers, data through channels — and the pipeline reports its LAST command’s status'],
      ['8.4 · the Windows pole', 'the five registry roots; the MFT’s small-file win; the journaling bridge to 7.4; the two-pole ledger', 'two disciplined answers to the same manager problems — the ledger prices, it does not rank'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the four rows together and a shared anatomy appears. Every seat ends in a check that fits on one line: 8.1’s paths resolve or they do not; 8.2’s ls -l rows carry the comma where a size would be; 8.3’s signals either meet one of four dispositions or belong to the excepted pair; 8.4’s ledger prices both poles without declaring a winner. And the unit’s examples are ours — the /var/log/syslog walk, the /home/ash/bin climb, the shadowed PATH, the 4,096-byte pipeline — which is why you may print them in an examination hall without borrowing anyone’s. The deepest habit the unit teaches is the census discipline itself: count, name, pin. Every seat opened with a census the engine verified before a word of prose was written, and every examination question you will meet from this unit is one of those censuses wearing a different coat.',
  },
  {
    kind: 'formula',
    name: 'The permission arithmetic in one line',
    latex: '\\text{mode} = 100\\,u + 10\\,g + 1\\,o',
    note: 'with r = 4, w = 2, x = 1 per class and the classes user, group, other left to right: 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------ — the pinned trio is three numerals read aloud, re-derivable in one line and never worth memorizing as strings.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One practice pole, four rooms',
    text: 'The unit is one discipline toured through four rooms, and each room answers the question the previous room left open. Where do I stand? — the single tree. What am I holding? — the shell lever. How does the tree touch hardware? — the device files. How do processes speak? — the signals and the channels. And what does the other pole charge for the same goods? — the Windows ledger. The GATE CSE S8 and UGC NET U5 registers read the unit the same way: the FHS one-liners, the permission arithmetic, the signal numbers with their two exceptions, and the registry roots are repeat marks, asked as one-line matches — cheap to earn once the census is yours, expensive forever if it is not.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'single tree', def: 'The one rooted namespace Linux keeps: every filesystem is grafted into it at a mount point, never set beside it; a path resolves from the root down, and .. at the root stays the root.' },
      { term: 'PATH', def: 'The ordered list of directories the shell probes for a bare command name; the first match wins — which is why an earlier fake entry shadows the real binary, and a spelled path skips the walk entirely.' },
      { term: 'mode (the permission arithmetic)', def: 'The three numerals pricing user, group and other, left to right, from r = 4, w = 2, x = 1: 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------.' },
      { term: 'device file', def: 'An entry in /dev that looks like a file — name, owner, group, mode — but whose reads and writes the kernel routes to a device driver; block devices serve random access in chunks, character devices serve streams.' },
      { term: 'major and minor numbers', def: 'The pair a device file carries where a size would be: the major names the driver (8 for the sd family), the minor names the instance or partition — sda1 and sda2 differ in minor alone.' },
      { term: 'disposition', def: 'The arrangement a process fixes in advance for a signal: default action, catch, block or ignore — with exactly two exceptions, 9 SIGKILL and 19 SIGSTOP, that take none of the four.' },
      { term: 'pipeline', def: 'Commands wired by the vertical bar: the shell creates the pipe, forks the children, joins stdout to stdin — and reports the LAST command’s exit status.' },
      { term: 'registry', def: 'Windows’s centralised configuration store: one tree, five roots — HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG — keys and values, against Unix’s scattered text in /etc.' },
      { term: 'Master File Table', def: 'NTFS’s file-record table, the inode census’s cousin: one row per file, and the record holds the data directly when it fits — the small-file win.' },
      { term: 'two-pole ledger', def: 'The unit’s closing comparison. Unix: everything is a file, the single tree, text configuration, small tools piped. Windows: the object namespace, the registry, the graphical subsystem, the API surface. Two disciplined answers to the same manager problems.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: 'A unit map is honest only if its edges are real — every arrow must carry a specific fact the next seat could not have worked without. The chain runs: chapter 1’s boot tour ends at the prompt; the shell lever answers what the person at the keyboard is holding; the lever resolves its bare names against the single tree; the tree’s strangest leaves are the device files; the terminal among them turns keystrokes into signals; the same fork that delivers commands wires the pipeline; and the whole piped-tools philosophy is priced against the Windows pole. Seven bridges, seven facts. Walk them once, aloud, and the unit’s order stops being a syllabus accident and becomes a proof’s order.',
  },
  {
    kind: 'figure',
    caption: 'The practice-pole unit as one chain: chapter 1’s boot tour hands the prompt to the shell lever; the PATH carries the lever to the single tree with the FHS census; the /dev promise carries the tree to the device files; the terminal carries the devices to the signals; the fork carries the signals to the pipeline, where 4,096 bytes cross in 1 write and the LAST command’s status is reported; the ledger carries the pipeline to the Windows pole with its five registry roots and the MFT; and the boundary stands at chapter 9’s door. The numbered bridges are read in the legend beneath.',
    svg: os8RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Bridge one — the prompt. The boot tour’s last screen is the lever’s first read: chapter 1 ended at a login prompt and asked what the person at the keyboard is actually holding, and 8.1’s answer was the shell — a REPL whose fork and exec are chapter 2’s machinery wearing work clothes. Bridge two — the PATH. The lever resolves a bare name by walking an ordered list of directories, and those directories live on the tree: the map is what makes the lever small, because every command is a path waiting to be resolved, and the first match wins. Bridge three — the promise. The FHS census gave /dev the shortest one-liner of the eight — the devices — and 8.2 cashed the promise: leaves whose file verbs are routed to drivers, with the major-minor pair as the address of the rendezvous.',
  },
  {
    kind: 'para',
    text: 'Bridge four — the terminal. /dev/tty is a character stream, and it is also where the keyboard’s asynchronous attention enters the system: the terminal turns Ctrl-C into signal 2 for the process, and Ctrl-Z into the catchable SIGTSTP cousin — the device census handing the signal census its most famous entrance. Bridge five — the fork. The same shell machinery that runs one command wires two: create the pipe, fork both children, join stdout to stdin, wait — so the pipeline trace is chapter 2 returned as userland craft, with the disposition census standing beside it for the attention the data channels cannot carry. Bridge six — the ledger. The piped-tools philosophy — small programs, text streams, composed by a lever — is exactly what the Windows pole prices differently: an object namespace, a centralised registry, a graphical subsystem, a wide API surface. Bridge seven — the boundary. Both poles spend their last column on who may touch what: the permission arithmetic on one side, the security reference monitor on the other, and chapter 9 formalises the question both were answering.',
  },
  {
    kind: 'para',
    text: 'Now read the chain backward, because the backward reading is the one examinations test. You cannot price the registry honestly without the tree it is being contrasted with — 8.4’s ledger is 8.1’s census priced a second time. You cannot wire the pipeline without the fork that 8.1 walked and 8.3 inherits. You cannot deliver a signal without a process to receive it, and you cannot name a device without the tree that holds its leaf. Every seat is the previous seat’s unfinished sentence; that is why the unit reads as one lesson wearing four numbers, and why this review can honestly draw it as a single chain.',
  },
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: 'A bloodline is a line of descent — one design commitment, inherited and re-priced at every seat. The four seats are the unit’s geography; the three bloodlines are its logic, and they cut across every seat. The everything-is-a-file line carries the interface bet — that the file verbs can serve more than storage. The resolution line carries the naming question — how a name, bare or spelled, finds its referent. The discipline line carries the rules — what the arithmetic of permissions, the census of dispositions, and the journaling of writes all enforce. Learn the seats and you can pass a quiz on this unit; learn the lines and you can read a system you have never seen.',
  },
  {
    kind: 'para',
    text: 'The everything-is-a-file line: /proc → /dev → the socket. It opens in 8.1’s census, where /proc is the live kernel view — processes and kernel parameters shown as files, generated at read time rather than stored — the first hint that a leaf of the tree need not be a thing on a disk. Lesson 8.2 generalizes the hint into the device census: a device file is an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver, and the honest slogan earns its qualifier — many things accept the file protocol, and the ones that can, do; the network interface, which never gets a device file, is the standing admission. Lesson 8.3 grows the line one more leaf: the unix domain socket, a rendezvous with a path in the tree, addressable by any process that opens it. And 8.4 prices the opposite bet in the same breath: the object namespace and the registry are objects and keys, not files — which is precisely why the two-pole ledger is honest rather than partisan.',
  },
  {
    kind: 'para',
    text: 'The resolution line: the PATH, the mount point, the registry path. It opens with 8.1’s two walks — the path walk (resolve /var/log/syslog from the root down, component by component: the root, then var, then var’s log child, then the syslog file) and the PATH walk (resolve the bare ls through the ordered list, first match wins, /usr/bin the answer) — two different questions, one discipline: a name becomes a referent by an ordered search. Lesson 8.2 inherits the discipline in hardware dress: mount resolves a whole filesystem to a mount point — the graft is a resolution — and /etc/fstab records what resolves where; the minor number resolves a name to one instance of a driver’s clients. Lesson 8.3 adds the FIFO, the pipe that grew a filename, openable by any process that can resolve the path. And 8.4 answers the same question in the other pole’s dress: the registry path — a root, keys, a value — is /var/log/syslog’s walk priced in a centralised store. One line, four dresses: the ordered search.',
  },
  {
    kind: 'para',
    text: 'The discipline line: permissions, dispositions, the journal. It opens with 8.1’s arithmetic — r = 4, w = 2, x = 1, three classes, the mode a price — the first rule the unit hands you that can refuse a request. Lesson 8.2 shows the same arithmetic guarding the hardware: /dev/sda’s brw-rw---- gives the whole disk to root and the disk group, and nobody else — which is exactly why the dd honesty must be handled with care. Lesson 8.3’s discipline is the disposition census — default action, catch, block, ignore — with the two absolutes, 9 and 19, as the kernel’s enforcement floor: rules, and exactly two rules that cannot be argued with. Lesson 8.4 closes the line inside the filesystem: NTFS journals its metadata — the durable-write discipline chapter 7 priced — so a crash leaves a recoverable state rather than a corrupted one. Rules that price access, rules that price attention, rules that price writes: one line, three currencies.',
  },
  {
    kind: 'figure',
    caption: 'The three bloodlines traced across the four seats. The everything-is-a-file line runs from /proc’s live view through /dev’s driver-routed leaves and the unix domain socket’s path-addressed rendezvous to the object namespace’s opposite bet; the resolution line runs from the PATH walk through the mount point and the FIFO’s filename to the registry path; the discipline line runs from the permission arithmetic through the device mode and the disposition census — with 9 and 19 excepted — to NTFS’s journal. Each lane is read left to right.',
    svg: os8RBloodlinesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The bloodlines walked',
    steps: [
      'Take the everything-is-a-file line at full length. /proc shows the kernel as files (8.1); /dev routes the file verbs to drivers (8.2); the unix domain socket gives a rendezvous a path (8.3); and the registry pole prices the opposite bet — objects and keys instead of files (8.4).',
      'So follow the resolution line across the same seats. The path walk resolves /var/log/syslog from the root down, and the PATH walk resolves ls to /usr/bin with the first match winning (8.1); the mount point resolves a volume into the one tree, and the minor resolves a name to an instance (8.2); the FIFO gives a pipe a filename any process can open (8.3); and the registry path — root, keys, value — is the same ordered search in a centralised store (8.4).',
      'Now the discipline line: the permission arithmetic prices who may touch (8.1); the device mode brw-rw---- prices the hardware (8.2); the disposition census prices attention, with 9 and 19 excepted (8.3); and the journal prices the durable write (8.4).',
      'Check where the lines cross: the socket sits on both the file line (a rendezvous) and the resolution line (a path address); the device mode sits on both the file line (a leaf of /dev) and the discipline line (a permission price); and every crossing is an examination question wearing a coat.',
      'Hence the unit in one sentence per line: the file verbs generalize further than storage; every name resolves by an ordered search; and every promise is enforced by a priced rule.',
    ],
    answer: 'Three lines, one unit — verbs, searches, rules — and every seat inherits all three.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: 'When a fact from this unit surprises you — in a lecture, a manual, or a production incident — ask which line it lives on. A verb promise? Name the rendezvous and its driver. A name? Name the ordered search that resolves it. A refusal? Name the rule and its price. The answer tells you which seat owns the repair, which lesson to reread, and — on the examination — which census you are actually being handed.',
  },
]
