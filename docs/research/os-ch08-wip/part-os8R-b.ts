import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 8.R — 'Unit 8 Completion Review' — part B
// (the MIDDLE third: the honest trades repriced — the tree against
// drive letters, text against the registry, the catchable against the
// uncatchable, the pipe against the socket — and the self-test ladder
// of twelve questions on three rungs, three worked end to end and the
// rest keyed honestly. Pinned ground: pins-os8.txt sections A-D.)
// =====================================================================

export const blocks8Rb: Block[] = [
  { kind: 'heading', text: 'The Honest Trades, Repriced' },
  {
    kind: 'para',
    text: 'The unit’s deepest lessons are prices, and prices decay into slogans the moment they are chipped. So the four trades are repriced here in full sentences, both sides stated, every cost named as a mechanism rather than a feeling. They are not opinions; each is a design census with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which pole is better, always which bill each design pays.',
  },
  {
    kind: 'para',
    text: 'The single tree against drive letters. Unix keeps exactly one namespace: a second disk, a USB stick, a network share — each is grafted into the tree at a mount point chosen by the administrator, and after the graft every tool on the machine reaches it by walking, with no special cases and no per-volume syntax. Windows gives every volume its own root and its own letter — C:, D:, E: — a world a desktop user can hold in one glance. The Unix bill: there is no D: anywhere — everything is somewhere in the one tree, so the newcomer must learn where the grafts live, and an unmounted volume has no address at all. The Windows bill: paths embed the letter, so a volume that changes seats changes its name, and tools must learn each volume’s world — per-volume roots where the Unix pole has exactly one. The honest statement of the trade: composability against familiarity, and the examination’s version of it is a one-line question about mount points.',
  },
  {
    kind: 'para',
    text: 'Text configuration against the registry. The Unix answer scatters settings across plain-text files in /etc: editable with any editor, comparable line by line, copyable machine to machine, and greppable — an administrator’s text editor is the most powerful tool on the machine. The Windows answer centralises: the registry is one structured tree with five roots — HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG — with typed values and a single programmatic surface, so tools and installers read settings the same way every time. The Unix bill: no schema, no types, no single API, and no transaction across files — settings live wherever their service’s convention says, and a mis-edited line fails at the service’s next start. The Windows bill: the store is binary and centralised, so casual editing is dangerous and corruption is a system-wide event — the honest cost of putting all the eggs in one audited basket. Both are disciplined answers to the same question — where should a system’s settings live — and the unit prices them without ranking them.',
  },
  {
    kind: 'para',
    text: 'The catchable against the uncatchable. Signal 15, SIGTERM, is the polite default of kill(1): deliverable to a handler, so a process in mid-sentence can finish its sentence — the cleanup-and-exit pattern the census names the cleanup chance. Signal 9, SIGKILL, is the uncatchable kill: no override, no catch, no block, no ignore — the kernel removes the process and consults nothing. The trade is enforcement itself. If every signal were catchable, a broken process could refuse to die and the system would lose its last word; if none were, no program could ever clean up on its own terms. The census’s answer is a minimum of absolutes — exactly two, 9 and 19 SIGSTOP — enough for the kernel to keep the last word over execution and over stopping, and no more. That is why the shutdown discipline is 15 first, 9 only after: the polite ask buys the cleanup chance, and the last word is spent only when the ask has failed.',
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
    text: 'The pipe’s simplicity against the socket’s bidirectionality. The pipe is anonymous, one-way, and kin-only: created before the fork, inherited by the children, wired by the shell’s vertical bar — which is exactly why it composes (programs do not need to know each other, only how to read and write streams) and exactly why it cannot carry a conversation (one pipe, one direction; a reply needs a second). The unix domain socket is the local family of the socket API, addressed by a filesystem path and bidirectional — both sides may speak, in either order, over one channel — which is why the machine’s own services and their clients talk through them. The bill on the pipe side: no address, no strangers, no dialogue. The bill on the socket side: more machinery than a monologue deserves. Monologue against dialogue — the census is a toolbox, not a ranking, and the FIFO stands between them as the pipe that grew a filename, openable by any process that can resolve the path.',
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
    text: 'The beginner’s mistake on this unit is treating the Unix side as the winner because the book walked it first and longer. The ledger’s honesty runs both ways: the single tree costs the newcomer a map; the registry costs the fleet a single point of corruption; the catchable signal costs the kernel its guarantee; the last word costs the process its cleanup. Two poles, four trades — every column buys something and pays something. The examination never asks which is better; it asks which bill each design pays, and that question has a one-line answer only if you have priced both sides.',
  },
  {
    kind: 'para',
    text: 'Four trades read in full sentences, and the unit’s content is complete. What remains is proof of ownership, and this review will not accept recognition as evidence: a completion review that ends in prose has told you what you read; this one ends in a climb. The next section sets the bar first, then asks twelve questions across all four seats — four of recall, four of combination, four of synthesis — with three worked end to end and the rest keyed honestly.',
  },
  { kind: 'heading', text: 'The Self-Test Ladder: Twelve Questions, Three Rungs' },
  {
    kind: 'para',
    text: 'Take it cold — no notes, no scrolling back, grading against the keys rather than against the feeling of having understood. The bar is set before the climb and it does not move: the four recall questions are owned verbatim or not at all; every combine question is walked with every number named — every resolution, every pair, every byte count, every status; and at least one synthesize question is defended in full sentences — the choice, the refused alternative, and the price. Each question carries its rung and its seat, so a failure is not a grade, it is an address: it names exactly where to return. Write your answers down before you read a single key.',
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
    text: 'Three of the twelve are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you: question 5 shows a cold resolution with the shadow named, question 8 shows the pipeline walked with every number, and question 11 shows a port defended with the refused alternative priced. The remaining nine keys are tabled afterwards, each as a checkable fact rather than a nudge.',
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
    text: 'The temptation after a unit review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, write the eight one-liners from nothing, walk the pipeline with every number named, defend the /etc port aloud with the registry’s bill priced, and only then compare. The keys are honest only if the comparison happens after the writing, never before — and the drill week exists precisely because one honest climb is not yet ownership.',
  },
]
