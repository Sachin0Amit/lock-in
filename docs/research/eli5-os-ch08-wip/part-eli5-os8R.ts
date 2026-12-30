import type { Block, Lesson } from '../../src/data/library/types'
export const blocks8Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: 'The practice pole opened with a promise: theory you can touch. Chapter 1 walked a machine from power-on to its first program and stopped at a login prompt; chapters 2 through 7 built the machinery underneath — processes, scheduling, synchronization, deadlock, memory, files. Then this unit took the hand off the page and put it on the keyboard. Four seats walked the real Linux craft on machinery the book had already built. Seat one: the single tree with the shell lever that moves it. Seat two: the device files, where the tree meets hardware. Seat three: the signals and the local channels that processes speak through. Seat four: the Windows pole, which prices the same manager problems in a different dress. This lesson is the unit’s closing move. It gathers the engine-verified flagships. It draws the map with every bridge named. It traces the three bloodlines. It reprices the honest trades. And then it asks you for proof — a self-test ladder you climb cold, a drill week that splits keepers from forgettables, and a doorstep into chapter 9. Ready to pack the school bag and count every toy, name by name? Here we go.',
  },
  {
    kind: 'para',
    text: 'A completion review owes you honesty about its own shape, so here is the route before you travel it. First the census. A census is a careful count where every name is said exactly right — every flagship the engine verified, quoted exactly, because a review that paraphrases its numbers will fail you in an examination hall. Second the concept map — one honest edge chain from chapter 1’s boot tour to the Windows pole, with the bridge named on every edge. Third the three bloodlines — the everything-is-a-file line, the resolution line, the discipline line — the unit’s logic as opposed to its geography. Fourth the honest trades, repriced in full sentences: the tree against drive letters, text against the registry, the catchable against the uncatchable, the pipe against the socket. Fifth the self-test ladder — twelve questions on three rungs, three of them worked end to end, the rest keyed honestly. Sixth the drill week — keepers re-derived, forgettables merely re-named. And last the doorstep to chapter 9, where the trust boundary this unit kept bumping into gets formalised.',
  },
  {
    kind: 'para',
    text: 'Use the review in three passes, and resist the urge to read it once. Reading once is tasting one cookie and saying you know the whole recipe. Pass one: the census and the map — remind yourself what the unit owns and how the seats depend on each other. Pass two, a day later and cold: the self-test ladder, no notes, graded against the bar and not against the feeling of having understood. Pass three, spread across the week: the drill plan, keepers re-derived from nothing and forgettables merely re-named. The review is deliberately the unit’s hardest lesson. Why? Because it is the only one that asks you to produce rather than recognize. That is the same standard the examination will apply — and here you apply it to yourself first.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**8.1 — the single tree and the shell lever.** First the FHS census — eight labelled boxes on one shelf: /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. Then the PATH walk. The shell holds an ordered list of six directories (usr-local-sbin, usr-local-bin, usr-sbin, usr-bin, sbin, bin — written with the colons in 8.1) and knocks on them one by one for a bare name. ls resolves at /usr/bin, ifconfig at /usr/sbin, useradd at /usr/sbin, and the first match wins. Then the chmod arithmetic — like price tags: r = 4, w = 2, x = 1 per class, the three classes user, group, other left to right. Add up each class and the trio reads 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------.',
      '**8.2 — the device files.** Two kinds live here. Block devices against character devices — the disk /dev/sda is served in fixed-size chunks with random access, like a book you can open at any page; the terminal /dev/tty and the null sink /dev/null are streams, like water that only flows forward. Then the major-minor pair: major 8 names the sd family’s driver, the minor names the instance — sda1 and sda2 differ in minor alone. And the tools: dd, the byte mover that never asks what the bytes mean; mount and /etc/fstab, the graft and its record; udev, which builds /dev live from the devices the kernel actually sees.',
      '**8.3 — the signals and the local IPC census.** The five signals first. 2 SIGINT is the Ctrl-C interrupt (catchable). 9 SIGKILL is the uncatchable kill. 15 SIGTERM is the polite default of kill(1). 18 and 19, SIGCONT and SIGSTOP, are the resume/stop pair, with Ctrl-Z sending the catchable SIGTSTP cousin. Then the disposition census — default action, catch, block, ignore — with exactly two exceptions, 9 and 19, that take none of it. Then the channels: pipe, FIFO, unix domain socket. And the pipeline trace: cat data.txt | grep -c word moves 4,096 bytes in 1 pipe write through the ~64-KB kernel buffer, grep counts 7 matches, exits 0, and the shell reports the LAST command’s status.',
      '**8.4 — the Windows pole.** The registry — one centralised configuration tree with five roots (HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG), one big cupboard with five labelled drawers, against Unix’s scattered text files in /etc. The MFT — the Master File Table as the inode census’s cousin, one row per file, holding small files’ data directly. And the two-pole ledger — Unix’s everything-is-a-file, single tree, text configuration, small tools piped against Windows’s object namespace, registry, graphical subsystem, API surface.',
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: four seats, four engine-verified flagships, four one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['8.1 · the tree and the lever', 'the FHS census of eight one-liners; the PATH walk (ls at /usr/bin, ifconfig at /usr/sbin, first match wins); 755/644/700', 'one namespace walked from the root down, and one six-stage lever moves it — read, expand, resolve, fork, exec, wait'],
      ['8.2 · the device files', 'block disks vs character streams; major 8 the sd family, the minor the instance; dd, mount/fstab, udev', 'a device file is a rendezvous — a meeting place: the file verbs on the near side, a driver on the far side, and the pair is the address'],
      ['8.3 · the signals and the IPC', '2, 9, 15, 18, 19 with the disposition census and the two exceptions; pipe, FIFO, unix socket; the trace — 4,096 bytes · 1 write · 7 matches', 'attention goes through numbers, data through channels — and the pipeline reports its LAST command’s status'],
      ['8.4 · the Windows pole', 'the five registry roots; the MFT’s small-file win; the journaling bridge to 7.4; the two-pole ledger', 'two disciplined answers to the same manager problems — the ledger prices, it does not rank'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the four rows together and a shared anatomy appears, like four paper dolls cut from one fold. Every seat ends in a check that fits on one line. 8.1’s paths resolve or they do not. 8.2’s ls -l rows carry the comma where a size would be. 8.3’s signals either meet one of four dispositions or belong to the excepted pair. 8.4’s ledger prices both poles without declaring a winner. And the unit’s examples are ours — the /var/log/syslog walk, the /home/ash/bin climb, the shadowed PATH, the 4,096-byte pipeline — which is why you may print them in an examination hall without borrowing anyone’s. The deepest habit the unit teaches is the census discipline itself: count, name, pin. Every seat opened with a census the engine verified before a word of prose was written. And every examination question you will meet from this unit is one of those censuses wearing a different coat.',
  },
  {
    kind: 'formula',
    name: 'The permission arithmetic in one line',
    latex: '\\text{mode} = 100\\,u + 10\\,g + 1\\,o',
    note: 'with r = 4, w = 2, x = 1 per class and the classes user, group, other left to right: 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------ — the pinned trio is three numerals read aloud, each numeral a little price tag you re-add, re-derivable in one line and never worth memorizing as strings. In five-year-old words: read costs 4, write costs 2, enter costs 1 — add the tags up, one numeral per class.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One practice pole, four rooms',
    text: 'The unit is one discipline toured through four rooms, and each room answers the question the previous room left open. Where do I stand? — the single tree. What am I holding? — the shell lever. How does the tree touch hardware? — the device files. How do processes speak? — the signals and the channels. And what does the other pole charge for the same goods? — the Windows ledger. In five-year-old words: walk the house in order, and every door opens onto exactly the question the last room left behind. The GATE CSE S8 and UGC NET U5 registers read the unit the same way: the FHS one-liners, the permission arithmetic, the signal numbers with their two exceptions, and the registry roots are repeat marks, asked as one-line matches — cheap to earn once the census is yours, expensive forever if it is not.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'single tree', def: 'The one rooted namespace Linux keeps — one tree for the whole machine. Every filesystem is grafted into it at a mount point, never set beside it; a path resolves from the root down, and .. at the root stays the root.' },
      { term: 'PATH', def: 'The ordered list of directories the shell probes, one by one, for a bare command name; the first match wins — which is why an earlier fake entry shadows the real binary, and a spelled path skips the walk entirely.' },
      { term: 'mode (the permission arithmetic)', def: 'The three numerals pricing user, group and other, left to right, from r = 4, w = 2, x = 1 — each numeral a small price tag added up: 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------.' },
      { term: 'device file', def: 'An entry in /dev that looks like a file — name, owner, group, mode — but whose reads and writes the kernel routes to a device driver; block devices serve random access in chunks, character devices serve streams.' },
      { term: 'major and minor numbers', def: 'The pair a device file carries where a size would be: the major names the driver (8 for the sd family), the minor names the instance or partition — sda1 and sda2 differ in minor alone.' },
      { term: 'disposition', def: 'The plan a process fixes in advance for a signal — its answer, chosen before the knock comes: default action, catch, block or ignore — with exactly two exceptions, 9 SIGKILL and 19 SIGSTOP, that take none of the four.' },
      { term: 'pipeline', def: 'Commands wired by the vertical bar: the shell creates the pipe, forks the children, joins stdout to stdin — and reports the LAST command’s exit status.' },
      { term: 'registry', def: 'Windows’s centralised configuration store: one tree, five roots — HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG — keys and values, against Unix’s scattered text in /etc.' },
      { term: 'Master File Table', def: 'NTFS’s file-record table, the inode census’s cousin: one row per file, and the record holds the data directly when it fits — the small-file win.' },
      { term: 'two-pole ledger', def: 'The unit’s closing comparison. Unix: everything is a file, the single tree, text configuration, small tools piped. Windows: the object namespace, the registry, the graphical subsystem, the API surface. Two disciplined answers to the same manager problems.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: 'A unit map is honest only if its edges are real — every arrow must carry a specific fact the next seat could not have worked without. A treasure map with a pretend road is just paper. The chain runs: chapter 1’s boot tour ends at the prompt; the shell lever answers what the person at the keyboard is holding; the lever resolves its bare names against the single tree; the tree’s strangest leaves are the device files; the terminal among them turns keystrokes into signals; the same fork that delivers commands wires the pipeline; and the whole piped-tools philosophy is priced against the Windows pole. Seven bridges, seven facts. Walk them once, aloud, and the unit’s order stops being a syllabus accident and becomes a proof’s order.',
  },
  {
    kind: 'figure',
    caption: 'The practice-pole unit as one chain: chapter 1’s boot tour hands the prompt to the shell lever; the PATH carries the lever to the single tree with the FHS census; the /dev promise carries the tree to the device files; the terminal carries the devices to the signals; the fork carries the signals to the pipeline, where 4,096 bytes cross in 1 write and the LAST command’s status is reported; the ledger carries the pipeline to the Windows pole with its five registry roots and the MFT; and the boundary stands at chapter 9’s door. The numbered bridges are read in the legend beneath.',
    svg: os8RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Bridge one — the prompt. The boot tour’s last screen is the lever’s first read. Chapter 1 ended at a login prompt and asked what the person at the keyboard is actually holding, and 8.1’s answer was the shell — a REPL whose fork and exec are chapter 2’s machinery wearing work clothes. Bridge two — the PATH. The lever resolves a bare name by walking an ordered list of directories, and those directories live on the tree. The map is what makes the lever small: every command is a path waiting to be resolved, and the first match wins. Bridge three — the promise. The FHS census gave /dev the shortest one-liner of the eight — the devices. And 8.2 cashed the promise: leaves whose file verbs are routed to drivers, with the major-minor pair as the address of the rendezvous.',
  },
  {
    kind: 'para',
    text: 'Bridge four — the terminal. /dev/tty is a character stream, and it is also where the keyboard’s asynchronous attention enters the system: the terminal turns Ctrl-C into signal 2 for the process, and Ctrl-Z into the catchable SIGTSTP cousin — the device census handing the signal census its most famous entrance. Bridge five — the fork. The same shell machinery that runs one command wires two: create the pipe, fork both children, join stdout to stdin, wait. So the pipeline trace is chapter 2 returned as userland craft, with the disposition census standing beside it for the attention the data channels cannot carry. Bridge six — the ledger. The piped-tools philosophy — small programs, text streams, composed by a lever — is exactly what the Windows pole prices differently: an object namespace, a centralised registry, a graphical subsystem, a wide API surface. Bridge seven — the boundary. Both poles spend their last column on who may touch what: the permission arithmetic on one side, the security reference monitor on the other, and chapter 9 formalises the question both were answering.',
  },
  {
    kind: 'para',
    text: 'Now read the chain backward, because the backward reading is the one examinations test. You cannot price the registry honestly without the tree it is being contrasted with — 8.4’s ledger is 8.1’s census priced a second time. You cannot wire the pipeline without the fork that 8.1 walked and 8.3 inherits. You cannot deliver a signal without a process to receive it. And you cannot name a device without the tree that holds its leaf. Every seat is the previous seat’s unfinished sentence. That is why the unit reads as one lesson wearing four numbers, and why this review can honestly draw it as a single chain.',
  },
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: 'A bloodline is a line of descent — one design commitment, inherited and re-priced at every seat. Think of a family trait: grandpa’s curly hair showing up again in every child. The four seats are the unit’s geography; the three bloodlines are its logic, and they cut across every seat. The everything-is-a-file line carries the interface bet — that the file verbs can serve more than storage. The resolution line carries the naming question — how a name, bare or spelled, finds its referent. The discipline line carries the rules — what the arithmetic of permissions, the census of dispositions, and the journaling of writes all enforce. Learn the seats and you can pass a quiz on this unit. Learn the lines and you can read a system you have never seen.',
  },
  {
    kind: 'para',
    text: 'The everything-is-a-file line: /proc → /dev → the socket. It opens in 8.1’s census, where /proc is the live kernel view — processes and kernel parameters shown as files, generated at read time rather than stored. That is the first hint that a leaf of the tree need not be a thing on a disk. Lesson 8.2 generalizes the hint into the device census: a device file is an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver. And the honest slogan earns its qualifier — many things accept the file protocol, and the ones that can, do; the network interface, which never gets a device file, is the standing admission. Lesson 8.3 grows the line one more leaf: the unix domain socket, a rendezvous with a path in the tree, addressable by any process that opens it. And 8.4 prices the opposite bet in the same breath: the object namespace and the registry are objects and keys, not files — which is precisely why the two-pole ledger is honest rather than partisan.',
  },
  {
    kind: 'para',
    text: 'The resolution line: the PATH, the mount point, the registry path. It opens with 8.1’s two walks. The path walk resolves /var/log/syslog from the root down, component by component: the root, then var, then var’s log child, then the syslog file. The PATH walk resolves the bare ls through the ordered list, first match wins, /usr/bin the answer. Two different questions, one discipline: a name becomes a referent by an ordered search. Lesson 8.2 inherits the discipline in hardware dress: mount resolves a whole filesystem to a mount point — the graft is a resolution — and /etc/fstab records what resolves where; the minor number resolves a name to one instance of a driver’s clients. Lesson 8.3 adds the FIFO, the pipe that grew a filename, openable by any process that can resolve the path. And 8.4 answers the same question in the other pole’s dress: the registry path — a root, keys, a value — is /var/log/syslog’s walk priced in a centralised store. One line, four dresses: the ordered search.',
  },
  {
    kind: 'para',
    text: 'The discipline line: permissions, dispositions, the journal. It opens with 8.1’s arithmetic — r = 4, w = 2, x = 1, three classes, the mode a price. This is the first rule the unit hands you that can refuse a request — the first locked door. Lesson 8.2 shows the same arithmetic guarding the hardware: /dev/sda’s brw-rw---- gives the whole disk to root and the disk group, and nobody else — which is exactly why the dd honesty must be handled with care. Lesson 8.3’s discipline is the disposition census — default action, catch, block, ignore — with the two absolutes, 9 and 19, as the kernel’s enforcement floor: rules, and exactly two rules that cannot be argued with. Lesson 8.4 closes the line inside the filesystem: NTFS journals its metadata — the durable-write discipline chapter 7 priced — so a crash leaves a recoverable state rather than a corrupted one. Rules that price access, rules that price attention, rules that price writes: one line, three currencies.',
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
      'Take the everything-is-a-file line at full length. /proc shows the kernel as files (8.1). /dev routes the file verbs to drivers (8.2). The unix domain socket gives a rendezvous a path (8.3). And the registry pole prices the opposite bet — objects and keys instead of files (8.4).',
      'So follow the resolution line across the same seats. The path walk resolves /var/log/syslog from the root down, and the PATH walk resolves ls to /usr/bin with the first match winning (8.1). The mount point resolves a volume into the one tree, and the minor resolves a name to an instance (8.2). The FIFO gives a pipe a filename any process can open (8.3). And the registry path — root, keys, value — is the same ordered search in a centralised store (8.4).',
      'Now the discipline line: the permission arithmetic prices who may touch (8.1). The device mode brw-rw---- prices the hardware (8.2). The disposition census prices attention, with 9 and 19 excepted (8.3). And the journal prices the durable write (8.4).',
      'Check where the lines cross: the socket sits on both the file line (a rendezvous) and the resolution line (a path address); the device mode sits on both the file line (a leaf of /dev) and the discipline line (a permission price). Every crossing is an examination question wearing a coat.',
      'Hence the unit in one sentence per line: the file verbs generalize further than storage; every name resolves by an ordered search; and every promise is enforced by a priced rule.',
    ],
    answer: 'Three lines, one unit — verbs, searches, rules — and every seat inherits all three.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: 'When a fact from this unit surprises you — in a lecture, a manual, or a production incident — ask which line it lives on. A verb promise? Name the rendezvous and its driver. A name? Name the ordered search that resolves it. A refusal? Name the rule and its price. In five-year-old words: three little questions — what does it do, what name finds it, what rule stops it — and the answer shows you the drawer it lives in. The answer tells you which seat owns the repair, which lesson to reread, and — on the examination — which census you are actually being handed.',
  },
]

// ==================== seat 8R — part-os8R-b.ts ====================

// =====================================================================
// Seat 8.R — 'Unit 8 Completion Review' — part B
// (the MIDDLE third: the honest trades repriced — the tree against
// drive letters, text against the registry, the catchable against the
// uncatchable, the pipe against the socket — and the self-test ladder
// of twelve questions on three rungs, three worked end to end and the
// rest keyed honestly. Pinned ground: pins-os8.txt sections A-D.)
// =====================================================================

export const blocks8Rb: Block[] = [
  { kind: 'heading', text: 'The Honest Trades, Priced Again' },
  {
    kind: 'para',
    text: 'The unit’s deepest lessons are prices, and prices decay into slogans the moment they are chipped. So here the four trades are repriced in full sentences, both sides stated, every cost named as a mechanism rather than a feeling. Think of two lunchboxes, each with a price tag: neither is better, and each tag has two lines — what it buys, what it costs. These are not opinions. Each is a design census with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which pole is better, always which bill each design pays.',
  },
  {
    kind: 'para',
    text: 'The single tree against drive letters. Unix keeps exactly one namespace: a second disk, a USB stick, a network share — each is grafted into the tree at a mount point chosen by the administrator, and after the graft every tool on the machine reaches it by walking, with no special cases and no per-volume syntax. One house, one front door, and every room reachable from it. Windows gives every volume its own root and its own letter — C:, D:, E: — a world a desktop user can hold in one glance, like one lunchbox per child. The Unix bill: there is no D: anywhere — everything is somewhere in the one tree, so the newcomer must learn where the grafts live, and an unmounted volume has no address at all. The Windows bill: paths embed the letter, so a volume that changes seats changes its name, and tools must learn each volume’s world — per-volume roots where the Unix pole has exactly one. The honest statement of the trade: composability against familiarity, and the examination’s version of it is a one-line question about mount points.',
  },
  {
    kind: 'para',
    text: 'Text configuration against the registry. The Unix answer scatters settings across plain-text files in /etc: editable with any editor, comparable line by line, copyable machine to machine, and greppable — an administrator’s text editor is the most powerful tool on the machine. Picture recipe cards, one per drawer, written in plain words anyone can read. The Windows answer centralises: the registry is one structured tree with five roots — HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG — with typed values and a single programmatic surface, so tools and installers read settings the same way every time. The Unix bill: no schema, no types, no single API, and no transaction across files — settings live wherever their service’s convention says, and a mis-edited line fails at the service’s next start. The Windows bill: the store is binary and centralised, so casual editing is dangerous and corruption is a system-wide event — the honest cost of putting all the eggs in one audited basket. Both are disciplined answers to the same question — where should a system’s settings live — and the unit prices them without ranking them.',
  },
  {
    kind: 'para',
    text: 'The catchable against the uncatchable. Signal 15, SIGTERM, is the polite default of kill(1): deliverable to a handler, so a process in mid-sentence can finish its sentence — the cleanup-and-exit pattern the census names the cleanup chance. Signal 9, SIGKILL, is the uncatchable kill: no override, no catch, no block, no ignore — the kernel removes the process and consults nothing. The trade is enforcement itself. If every signal were catchable, a broken process could refuse to die and the system would lose its last word. If none were, no program could ever clean up on its own terms. The census’s answer is a minimum of absolutes — exactly two, 9 and 19 SIGSTOP — enough for the kernel to keep the last word over execution and over stopping, and no more. That is why the shutdown discipline is 15 first, 9 only after: the polite ask buys the cleanup chance, and the last word is spent only when the ask has failed. In five-year-old words: first the quiet ask, please tidy up; only if the ask is refused, the bell that ends the day.',
  },
  {
    kind: 'algorithm',
    title: 'The shutdown discipline — the operational form of the catchable trade',
    lines: [
      { code: 'ask first:      kill -15 4321', note: 'signal 15, SIGTERM — the polite default of kill(1), deliverable to a handler' },
      { code: 'let it answer:  handler — the cleanup-and-exit pattern;  none — the default terminates', note: 'the cleanup chance is the whole point of asking politely' },
      { code: 'escalate last:  kill -9 4321', note: 'signal 9 takes none of the four dispositions — the kernel removes the process, nothing consulted' },
      { code: 'freeze instead: 19 stops, 18 continues', note: 'the resume/stop pair — and Ctrl-Z sends the catchable SIGTSTP cousin: a job frozen, not ended' },
    ],
    note: 'The census’s two absolutes — 9 and 19 — are the kernel’s enforcement floor; the discipline spends the polite ask before the last word.',
  },
  {
    kind: 'para',
    text: 'The pipe’s simplicity against the socket’s bidirectionality. The pipe is anonymous, one-way, and kin-only: created before the fork, inherited by the children, wired by the shell’s vertical bar — a one-way slide that only the family may use. That is exactly why it composes (programs do not need to know each other, only how to read and write streams) and exactly why it cannot carry a conversation (one pipe, one direction; a reply needs a second). The unix domain socket is the local family of the socket API, addressed by a filesystem path and bidirectional — both sides may speak, in either order, over one channel, like a toy telephone with two handsets. That is why the machine’s own services and their clients talk through them. The bill on the pipe side: no address, no strangers, no dialogue. The bill on the socket side: more machinery than a monologue deserves. Monologue against dialogue — the census is a toolbox, not a ranking, and the FIFO stands between them as the pipe that grew a filename, openable by any process that can resolve the path.',
  },
  {
    kind: 'table',
    caption: 'The four honest trades of the unit, both sides stated.',
    head: ['The trade', 'What it buys', 'What it costs'],
    rows: [
      ['The single tree vs drive letters (8.1 + 8.4)', 'one namespace — every tool reaches every volume by walking; grafts compose', 'no letters to hold at a glance; the newcomer must learn where grafts live — vs per-volume roots whose paths break when letters shift'],
      ['Text in /etc vs the registry (8.1 + 8.4)', 'diffable, greppable, copyable settings vs one centralised, typed store with a single API', 'no schema, no types, no cross-file transaction vs a binary central store whose corruption is system-wide'],
      ['Catchable vs uncatchable (8.3)', 'the cleanup chance (15, catchable) and the kernel’s last word (9, absolute) both exist', 'exactly two absolutes — 9 and 19 — and a process that ignores the polite ask is removed without finishing its sentence'],
      ['The pipe vs the socket (8.3)', 'trivial composition of one-way streams vs one bidirectional channel for conversations', 'the pipe has no address and no strangers; the socket carries machinery a monologue never needs'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ledger prices; it does not rank',
    text: 'The beginner’s mistake on this unit is treating the Unix side as the winner because the book walked it first and longer. Do not. The ledger’s honesty runs both ways: the single tree costs the newcomer a map; the registry costs the fleet a single point of corruption; the catchable signal costs the kernel its guarantee; the last word costs the process its cleanup. Two poles, four trades — every column buys something and pays something. In five-year-old words: two lunchboxes, two price tags — you read both tags before you choose. The examination never asks which is better; it asks which bill each design pays, and that question has a one-line answer only if you have priced both sides.',
  },
  {
    kind: 'para',
    text: 'Four trades read in full sentences, and the unit’s content is complete. What remains is proof of ownership, and this review will not accept recognition as evidence. A completion review that ends in prose has told you what you read; this one ends in a climb. The next section sets the bar first, then asks twelve questions across all four seats — four of recall, four of combination, four of synthesis — with three worked end to end and the rest keyed honestly.',
  },
  { kind: 'heading', text: 'The Self-Test Ladder: Twelve Questions, Three Rungs' },
  {
    kind: 'para',
    text: 'Take it cold — no notes, no scrolling back, grading against the keys rather than against the feeling of having understood. The bar is set before the climb and it does not move. The four recall questions are owned verbatim or not at all. Every combine question is walked with every number named — every resolution, every pair, every byte count, every status. And at least one synthesize question is defended in full sentences — the choice, the refused alternative, and the price. Each question carries its rung and its seat, so a failure is not a grade, it is an address: it names exactly where to return. Write your answers down before you read a single key.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 8.1] The FHS census, both directions: given the directory, the one-liner; given the one-liner, the directory — all eight. Then resolve /var/log/syslog aloud, component by component.',
      '[L1 · seat 8.2] The device census: block against character, with the type specimens; the major-minor split with the sd family’s numbers; and what udev changed about /dev.',
      '[L1 · seat 8.3] The signal census verbatim — 2, 9, 15, 18, 19 with their one-liners — plus the disposition census and the exactly-two exceptions.',
      '[L1 · seat 8.4] The five registry roots by name; the MFT’s small-file win in one sentence; and the two-pole ledger, both columns.',
      '[L2 · seat 8.1] Resolve cold: with PATH = /usr/local/sbin, /usr/local/bin, /usr/sbin, /usr/bin, /sbin and /bin, where do ls, ifconfig and useradd resolve — and which ls runs after a fake is planted in /usr/local/bin?',
      '[L2 · seat 8.1] Price the trio: expand 755, 644 and 700 into mode strings showing each class price; give the numerals for rw-r-----; name the mode a private directory wears.',
      '[L2 · seat 8.2] Read the row: brw-rw---- 1 root disk 8, 0 — name the kind, the driver, the instance; then give the pairs for /dev/sda1 and /dev/sda2 and say what differs between them.',
      '[L2 · seat 8.3] Walk the trace: cat data.txt | grep -c word — the pipe’s construction, the 4,096 bytes, the number of writes, the capacity, the count, and the status the shell reports.',
      '[L3 · seats 8.1 + 8.2 + 8.4] Port the workflow: an administrator raised on drive letters lands on Linux with two disks and a USB stick — say where each lives, where the settings live, and defend the single tree in two sentences that name what composes.',
      '[L3 · seat 8.3] The shutdown discipline: why kill -15 4321 before kill -9 4321, what each meeting looks like, and how the 18/19 pair — with Ctrl-Z’s catchable cousin — freezes a job without ending it.',
      '[L3 · seats 8.1 + 8.4] The /etc answer to a registry task: a service needs one persistent setting — write it the Windows way and the Unix way, price both, and defend the port you would deploy.',
      '[L3 · the unit] The bloodlines: classify these four facts by line — /dev/tty accepts the file verbs; HKEY_LOCAL_MACHINE resolves by path; brw-rw---- refuses the ordinary user; the journal makes the write recoverable.',
    ],
  },
  {
    kind: 'para',
    text: 'Three of the twelve are worked end to end below — one per rung — because a ladder is best learned by watching someone climb it in front of you. Question 5 shows a cold resolution with the shadow named. Question 8 shows the pipeline walked with every number. Question 11 shows a port defended with the refused alternative priced. The remaining nine keys are tabled afterwards, each as a checkable fact rather than a nudge.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The self-test worked',
    steps: [
      'Take question 5 at the combine rung. The PATH is an ordered list of six directories, and the order is the whole contract: /usr/local/sbin holds no ls, /usr/local/bin holds no ls, /usr/sbin holds no ls — /usr/bin does, so ls resolves at /usr/bin. ifconfig misses the first two and answers at /usr/sbin; useradd the same — /usr/sbin again. The first match wins.',
      'So the shadow: a fake ls planted in /usr/local/bin sits at entry two, earlier than /usr/bin at entry four — the walk stops at the first match, so the fake runs and the real one is never probed. The defense is to spell the location: /usr/bin/ls skips the walk, because PATH is searched only for bare names.',
      'Now question 8, the pipeline walked. The shell creates the pipe first — a kernel buffer, anonymous, one-way, capacity ~64 KB — then forks both children, wiring cat’s stdout to the write end and grep’s stdin to the read end. data.txt holds 4,096 bytes, about one-sixteenth of the capacity, so the whole file crosses in 1 pipe write. grep counts 7 matches, prints 7 to its own stdout, and exits 0 — and the pipeline’s exit status is the LAST command’s: the shell reports 0.',
      'Check the ledger in one line: 1 pipe, 2 children, 4,096 bytes, 1 write, 7 matches, exit 0 — every number engine-pinned, every number sayable cold.',
      'Now question 11 at the synthesize rung. The Windows way: one registry key under HKEY_LOCAL_MACHINE holds the setting — typed, centralised, read through one API by every tool. The Unix way: a line in a text file under /etc — edited with any editor, greppable, diffable, copyable machine to machine.',
      'Check the defense names its refused alternative: on a Unix fleet the text file wins because settings ride the same versioning and copying discipline as the rest of the system — but the port is priced, not preached. The registry buys uniformity and one API, and pays with a binary store whose corruption is system-wide; /etc buys fleet-friendly text, and pays with no schema and no cross-file transaction. Hence: deploy the /etc answer on Unix hosts, the registry answer on Windows hosts — and state both bills.',
    ],
    answer: 'One rung each in miniature — resolve cold with the shadow named, walk the pipeline with every number, defend a port with the refused alternative priced.',
  },
  {
    kind: 'table',
    caption: 'The honest keys for the nine questions not worked above.',
    head: ['Question', 'The honest key'],
    rows: [
      ['1 · the census, both directions', '/bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices; the walk: the root, then var, then var’s log child, then the syslog file.'],
      ['2 · the device census', 'Block — fixed-size chunks, random access, buffered: the disk /dev/sda. Character — streams: the terminal /dev/tty, the null sink /dev/null. Major 8 names the sd driver; the minor names the instance (sda1 and sda2 differ in minor alone); udev builds /dev live from what the kernel sees, against the old static pile.'],
      ['3 · the signal census', '2 SIGINT the Ctrl-C interrupt (catchable); 9 SIGKILL the uncatchable kill; 15 SIGTERM the polite default of kill(1); 18/19 SIGCONT/SIGSTOP the resume/stop pair; Ctrl-Z sends the catchable SIGTSTP cousin. Dispositions: default action (terminate, core dump, stop, continue, ignore), catch, block, ignore — 9 and 19 excepted.'],
      ['4 · the Windows pole census', 'HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG; the MFT — one row per file, the record holds the data directly when it fits; the ledger: Unix — everything is a file, the single tree, text configuration, small tools piped; Windows — the object namespace, the registry, the graphical subsystem, the API surface.'],
      ['6 · the trio priced', '755 = rwxr-xr-x (7 = 4+2+1, 5 = 4+1, 5 = 4+1); 644 = rw-r--r--; 700 = rwx------; rw-r----- = 640; the private directory wears 700 — nobody else even enters.'],
      ['7 · the row read', 'brw-rw---- = block; 8, 0 = major 8 the sd driver, minor 0 the whole first disk; /dev/sda1 is 8, 1 and /dev/sda2 is 8, 2 — same major, the minor alone differs.'],
      ['9 · the workflow ported', 'The two disks and the stick live inside the one tree — device files under /dev, filesystems grafted at mount points recorded in /etc/fstab; settings are text under /etc; hardware is /dev, with the live view /proc beside it. The defense: once grafted, every tool reaches every volume by walking — no per-drive syntax, no special cases.'],
      ['10 · the shutdown discipline', 'kill -15 4321 delivers SIGTERM: with no handler the default terminates it; with a handler, the cleanup-and-exit pattern runs. kill -9 4321: the kernel removes 4321, nothing consulted. Polite first because the handler is the cleanup chance; 19 stops a job cold and 18 continues it, with Ctrl-Z sending the catchable SIGTSTP cousin.'],
      ['12 · the bloodlines classified', '/dev/tty’s verbs — the everything-is-a-file line; HKEY_LOCAL_MACHINE’s path — the resolution line; brw-rw----’s refusal — the discipline line; the journal’s recoverable write — the discipline line again, the durable cousin of the same rule.'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Grade against the keys',
    text: 'The temptation after a unit review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, write the eight one-liners from nothing, walk the pipeline with every number named, defend the /etc port aloud with the registry’s bill priced, and only then compare. In five-year-old words: say it with the book shut, or it does not count yet. The keys are honest only if the comparison happens after the writing, never before — and the drill week exists precisely because one honest climb is not yet ownership.',
  },
]

// ==================== seat 8R — part-os8R-c.ts ====================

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
      x: 24, y: 56, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 1 · THE TREE vs DRIVE LETTERS',
      aLabel: 'THE SINGLE TREE (8.1)', a: ['one root; mount grafts every', 'volume into the tree — every', 'tool reaches it by walking'],
      bLabel: 'DRIVE LETTERS (8.4)', b: ['each volume its own root', 'and letter — C:, D:, E:;', 'per-volume worlds'],
      price: 'the bill: composability against the letters that shift',
    },
    {
      x: 392, y: 56, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 2 · /etc TEXT vs THE REGISTRY',
      aLabel: '/ETC — THE TEXT (8.1)', a: ['scattered plain-text files;', 'edited with any editor —', 'diffable, greppable, copyable'],
      bLabel: 'THE REGISTRY (8.4)', b: ['one centralised, typed tree', 'of keys and values, read', 'through one API'],
      price: 'the bill: fleet-friendly text against one fragile store',
    },
    {
      x: 24, y: 320, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 3 · CATCHABLE vs UNCATCHABLE',
      aLabel: 'THE POLITE ASK — 15 (8.3)', a: ['SIGTERM, the polite default', 'of kill(1) — catchable:', 'the handler is the cleanup'],
      bLabel: 'THE LAST WORD — 9 (8.3)', b: ['SIGKILL — none of the four', 'dispositions; the kernel', 'removes, nothing consulted'],
      price: 'the bill: negotiability against the kernel’s last word',
    },
    {
      x: 392, y: 320, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 4 · THE PIPE vs THE SOCKET',
      aLabel: 'THE PIPE — KIN ONLY (8.3)', a: ['anonymous kernel buffer,', 'one-way, ~64 KB — wired', 'by the shell’s vertical bar'],
      bLabel: 'THE UNIX DOMAIN SOCKET', b: ['a path address in the tree,', 'bidirectional — both sides', 'may speak, in either order'],
      price: 'the bill: the monologue composes; the dialogue answers',
    },
  ]
  let body = ''
  for (const p of panels) {
    const cx = p.x + 172
    body += `
<rect x="${p.x}" y="${p.y}" width="344" height="248" rx="10" fill="${p.fill}" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="${p.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${p.title}</text>
<rect x="${p.x + 12}" y="${p.y + 38}" width="320" height="84" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.2"/>
<text x="${cx}" y="${p.y + 56}" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">${p.aLabel}</text>
<text x="${cx}" y="${p.y + 72}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.a[0]}</text>
<text x="${cx}" y="${p.y + 87}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.a[1]}</text>
<text x="${cx}" y="${p.y + 102}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.a[2]}</text>
<rect x="${p.x + 12}" y="${p.y + 130}" width="320" height="84" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.2"/>
<text x="${cx}" y="${p.y + 148}" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">${p.bLabel}</text>
<text x="${cx}" y="${p.y + 164}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.b[0]}</text>
<text x="${cx}" y="${p.y + 179}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.b[1]}</text>
<text x="${cx}" y="${p.y + 194}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.b[2]}</text>
<text x="${cx}" y="${p.y + 230}" text-anchor="middle" font-size="10" font-style="italic" fill="#7c3aed">${p.price}</text>`
  }
  return `<svg viewBox="0 0 760 612" role="img" aria-label="The four honest trades of the unit as a quadrant of panels. Trade one, the single tree against drive letters: one root with mount grafts against per-volume roots and letters — the bill, composability against letters that shift. Trade two, /etc text against the registry: scattered diffable files against one centralised typed tree — the bill, fleet-friendly text against one fragile store. Trade three, catchable against uncatchable: SIGTERM 15 the catchable polite default of kill one against SIGKILL 9, which takes none of the four dispositions — the bill, negotiability against the kernel’s last word. Trade four, the pipe against the socket: anonymous one-way kin-only buffer against the path-addressed bidirectional channel — the bill, the monologue composes while the dialogue answers." ${font}>
  <text x="380" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE FOUR HONEST TRADES — both sides stated, every bill named</text>${body}
  <text x="380" y="596" text-anchor="middle" font-size="11" fill="#059669" ${halo}>both columns buy something and pay something — the ledger prices, it does not rank</text>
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
    const fill = d.keeper ? '#e2e8f0' : '#e2e8f0'
    const chipStroke = d.keeper ? '#334155' : '#d97706'
    const chipText = d.keeper ? 'KEEPER' : 'FORGETTABLE'
    body += `
<rect x="${x}" y="64" width="98" height="216" rx="10" fill="${fill}" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${d.title}</text>
<g font-size="10" fill="#334155" text-anchor="middle">
  <text x="${cx}" y="112">${d.lines[0]}</text>
  <text x="${cx}" y="128">${d.lines[1]}</text>
  <text x="${cx}" y="144">${d.lines[2]}</text>
  <text x="${cx}" y="160">${d.lines[3]}</text>
  <text x="${cx}" y="176">${d.lines[4]}</text>
</g>
<rect x="${x + 12}" y="244" width="74" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
<text x="${cx}" y="258" text-anchor="middle" font-size="10" font-weight="700" fill="${chipStroke}">${chipText}</text>`
  }
  return `<svg viewBox="0 0 770 330" role="img" aria-label="The one-week drill calendar: day 1, the FHS eight one-liners both directions, then /var/log/syslog resolved aloud — a keeper. Day 2, the device ledger — block versus character, major 8 and the minors, dd, mount and fstab, the live udev — a keeper. Day 3, the exact numbers as names, once each: 8 for sd, 1 and 3 for null, 64 for the fifth disk — a forgettable. Day 4, the dispositions — default, catch, block, ignore, the two exceptions, 15 versus 9 on pid 4321 — a keeper. Day 5, recognition only: the fstab fields, the MFT record, the five HKEY roots re-said — a forgettable. Day 6, the trace cold — 4,096 bytes in 1 write, ~64 KB, 7 matches, the LAST status — then the two-pole ledger — a keeper. Day 7, the full twelve-question ladder again, no notes, graded against the same bar." ${font}>
  <text x="385" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>THE ONE-WEEK DRILL — keepers re-derived, forgettables only re-named</text>${body}
  <text x="385" y="310" text-anchor="middle" font-size="11" fill="#059669" ${halo}>every keeper returns at least twice · day 7 re-runs the ladder cold, graded against the same bar</text>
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
      lines += `\n<text x="259" y="${r.y + 42 + i * 15}" text-anchor="middle" font-size="10.5" fill="#1e293b">${r.lines[i]}</text>`
    }
    body += `
<rect x="24" y="${r.y}" width="470" height="100" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
<text x="259" y="${r.y + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${r.title}</text>${lines}`
  }
  const barLines = [
    'own every L1', 'verbatim — or it is', 'not owned;', 'walk every L2 cold,', 'every number named;',
    'defend one L3 in', 'full sentences, with', 'the refused', 'alternative priced;', ' ',
    'anything less is an', 'address: the seat to', 'restudy, not a grade',
  ]
  let bar = ''
  for (let i = 0; i < barLines.length; i++) {
    if (barLines[i].trim().length > 0) {
      bar += `\n<text x="626" y="${120 + i * 17}" text-anchor="middle" font-size="10.5" fill="#1e293b">${barLines[i]}</text>`
    }
  }
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The grading design of the twelve-question self-test ladder. Rung one, L1 recall, one question per seat: the FHS one-liners for 8.1, the device ledger with major 8 for 8.2, the signal numbers with the two exceptions for 8.3, the registry roots with the two-pole ledger for 8.4. Rung two, L2 combine: resolve the PATH cold with the shadow named, price the trio 755, 644 and 700, read the ls -l device row, walk the pipeline — 4,096 bytes, 1 write, 7 matches, the LAST status. Rung three, L3 synthesize: the workflow ported from drive letters to the single tree, the shutdown discipline of 15 before 9, the /etc answer to a registry task defended, and the bloodlines classified by line. The honest bar on the right: own every L1 verbatim, walk every L2 cold with every number named, defend one L3 in full sentences with the refused alternative priced — anything less is an address, the seat to restudy, not a grade." ${font}>
  <text x="380" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE SELF-TEST LADDER · 12 QUESTIONS · 3 RUNGS</text>
  <line x1="14" y1="390" x2="14" y2="88" stroke="#7c3aed" stroke-width="1.8"/>
  <polygon points="14,78 10,88 18,88" fill="#7c3aed"/>${body}
  <rect x="516" y="72" width="220" height="324" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="626" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>THE HONEST BAR</text>${bar}
  <text x="380" y="416" text-anchor="middle" font-size="11" fill="#059669" ${halo}>the bar is set before the climb — and it does not move</text>
</svg>`
}

export const blocks8Rc: Block[] = [
  { kind: 'heading', text: 'The Drill Week and the Doorstep to Chapter 9' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. Keepers are the toys you rebuild from scratch; forgettables are name tags you only need to read once. The keepers: the disposition census with its two exceptions — default action, catch, block, ignore, with 9 and 19 taking none of it; the two-pole ledger, both columns; the FHS one-liners in both directions; the signal numbers 2, 9, 15, 18, 19; the permission arithmetic with the pinned trio 755, 644, 700; and the pipeline trace’s engine numbers — 4,096 bytes, 1 write, the ~64-KB capacity, 7 matches, the LAST command’s status. If you can re-derive those cold, everything else in the unit is reconstructible from them. The forgettables: the exact major numbers — 8 for the sd family, 1 and 3 for the null sink, 64 for the fifth disk’s minor — the five HKEY roots’ full spellings, and the fstab option vocabulary: real knowledge, cheap to look up, and safe to look up precisely because the keepers give them the structure the names attach to.',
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
    text: 'The doorstep itself is a priced boundary. This unit walked a single user’s machine — one human, one shell, one tree — and even so the trust questions kept arriving: the permission arithmetic pricing who may touch, the device modes guarding the hardware, the registry’s one audited store, the security reference monitor sitting in the Windows executive’s census. Chapter 9, Protection, Security and Virtual Machines, formalises what the practice pole kept bumping into: the trust boundary. Picture a classroom door: so far you have played inside one friendly room; chapter 9 asks who may open the door at all. The mode string’s three classes return as the protection matrix; the reference monitor returns from the executive’s census into a chapter of its own; and the virtual machine — the practice pole’s own trick of one machine wearing another’s clothes — gets the same engine-room treatment lesson 8.2 gave the device file. When you open chapter 9, its first move should feel like a handoff you have already priced.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the examiner asks of this unit',
    text: 'The GATE CSE S8 and UGC NET U5 registers treat this unit as census and craft, not trivia: produce the FHS one-liners in both directions; expand 755, 644 and 700 and price rw-r----- back; rule on block versus character by the leading letter and the comma; split major from minor (8 names the driver, the minor names the instance); recite 2, 9, 15, 18, 19 with the two exceptions that take none of the four dispositions; state which status a pipeline reports; and name the five registry roots against /etc’s text. The repeat marks are the numbers — 8, 0; 1, 3; 2, 9, 15, 18, 19; 4,096 and 7 — because they are checkable in one line and wrong in many. In five-year-old words: the examiner wants the list said with the book shut — fast, exact, both directions. The unit’s register in one sentence: the censuses, produced cold, both directions.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The tree was walked and grafted. The devices wore the file verbs to their drivers. The signals carried attention while the pipes carried data. And the Windows pole priced the same goods in a different dress. Four seats, one chain, three bloodlines, four honest trades, twelve questions, one drill week. Chapter 9 is waiting at the door with the trust boundary in its hands.',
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
        explain: 'Walk the pinned path, door by door. /usr/local/sbin holds no ifconfig. /usr/local/bin holds none. /usr/sbin answers — so ifconfig resolves at /usr/sbin, the first matching directory in the ordered list, and /bin is never probed. Option 1 appeals to the family, but the order decides, not the category — the same PATH resolves the everyday ls at /usr/bin because that is where the walk first finds it. Option 2 is half right — the first entry is indeed tried first — but trying first is not winning: nothing lives there, so the walk moves on. Option 3 invents a disk-wide hunt; the walk is the ordered list and nothing else. Option 4 makes the walk a rotation; it is an ordered probe that stops at the first hit — which is exactly why a fake earlier entry shadows the real command, the shadow attack the unit named honestly.',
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
        explain: 'The comma is the tell. A device file stores nothing. Where an ordinary file prints its byte size, a device prints the pair that routes traffic — the major selects the driver, the minor selects the instance. Major 8 belongs to the sd SCSI-disk family; minor 0 names the whole first disk, and the partitions are 8, 1 and 8, 2 — sda1 and sda2 differ in minor alone. Option 0 misreads the pair as storage arithmetic: a device file is a rendezvous, not a container, and it has no capacity column. Option 2 imports chapter 7’s inode into the wrong column — the link count is a separate field, and the inode number is never printed here. Option 3 confuses the door with the room: the filesystem and its block arithmetic live behind the mount, not in the device file’s row. Option 4 invents two fields that do not exist — the permissions are the mode string itself, and the mount point is an administrator’s choice recorded in /etc/fstab, not a device number.',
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
              'So, resolve /var/log/syslog: the leading slash names the root, and the walk starts there. The kernel finds var among the root’s entries. Then var’s log child. Then the syslog file — component by component, from the root down.',
              'Now, the dot-dot walk from /home/ash/bin — climbing up, one floor at a time. One .. lands at /home/ash, because bin’s parent is ash. A second lands at /home, because ash’s parent is home.',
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
              'And udev: the /dev of old was a static pile of every device that might ever exist. udev builds /dev dynamically at runtime from the devices the kernel actually sees — the tree’s live view, the same philosophy as /proc.',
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
              'Now, the graft: mount folds the new filesystem into the single tree at a mount point — never a second tree. /etc/fstab records what mounts where with what options; umount flushes, and /proc/mounts is the live view.',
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
              'Now, price the Unix side: the text file rides the same versioning and copying discipline as the rest of the system, and an administrator’s editor is the most powerful tool on the machine. The cost is no schema, no types, and no transaction across files.',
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson8R: Lesson = {
  id: 'os-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the boot tour to the shell to the tree to the devices to the signals to the pipeline to the Windows pole', 'the three bloodlines: everything-is-a-file, resolution, discipline', 'the honest trades recap: tree against letters, text against registry, catchable against uncatchable', 'the self-test ladder with worked answers', 'the drill week and the doorstep to protection and security'],
  objectives: ['say the unit census from memory and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 'price the honest trades again across the two poles, both bills named', 'climb the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
  prerequisites: ['os-hierarchy-and-shell-lever', 'os-devices-as-files', 'os-signals-local-ipc-census', 'os-windows-pole'],
  sources: ['cs-os-hlw3e-ch2-3-8', 'cs-os-osc10e-ch21'],
  blocks: [...blocks8Ra, ...blocks8Rb, ...blocks8Rc],
}
