import type { Block, Lesson } from '../../src/data/library/types'
export const blocks81a: Block[] = [
  { kind: 'heading', text: 'The Practice Pole: The Manager Touched by Hand' },
  {
    kind: 'para',
    text: 'Look back at the road you have walked. Seven chapters of ideas stand behind this page. Chapter 1 walked the boot tour. The firmware loads the bootloader. The bootloader loads the kernel. The kernel starts the first process. Chapter 1 answered its own big question too: an operating system is the manager standing between programs and the machine. Chapters 2 through 5 built the machine room: processes and threads, the scheduler’s queue, synchronization, the deadlock census. Chapter 7 opened the storage drawer: inodes, extents, the ext4 journal and its durability ledger. The ideas are all built. This chapter is the practice pole: the place where you touch the manager with your own hands, on a real Linux system, at the command line.',
  },
  {
    kind: 'para',
    text: 'This pole runs on two engines, and they give this lesson its name. The first engine is the hierarchy. Think of one giant family tree. Linux keeps everything — programs, configuration, logs, the devices themselves, even a live view of the running kernel — in ONE tree with ONE root. There is no second tree and no drive letters: one root, one tree, everything in it. The second engine is the shell lever. A shell is a small program that reads your line, turns the first word into a running process, and hands you back its exit status. The tree is the map. The shell is the lever that moves machinery on the map. Every later lesson in this chapter — the device files of 8.2, the pipes and signals of 8.3, the Windows pole of 8.4 — is walked on this map with this lever.',
  },
  {
    kind: 'para',
    text: 'The earlier chapters return by name, which is the practice pole’s whole method. Chapter 1’s boot tour ended with the kernel handing the machine to user processes. The shell is the user process you actually talk with. Chapter 2’s fork and exec — the process-creation census — return as the shell’s load-bearing move. The shell never becomes your command. It makes a child that does. Chapter 7’s filesystems return as leaves. Each ext4 world you met there is grafted into the single tree as a subtree. It looks like any other directory until you look behind the mount. If you own those chapters, nothing here is new machinery. It is machinery you already own, picked up and held in your hand.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a practice pole at all',
    text: 'Because an idea you have only read about is rented. An idea you have used with your own hands is owned. The GATE and NET examination lines keep this ground alive — the FHS paths and the permissions arithmetic are repeat marks, questions that come back year after year in small costume changes — and repeat marks reward exactly the walking this lesson does. The walks here are our own. The paths we resolve, the modes we price, and the ledgers we trace are this book’s examples, built on the pinned census the next three sections assemble.',
  },
  { kind: 'heading', text: 'The Single Tree' },
  {
    kind: 'para',
    text: 'Start with the shape, because everything else follows from it. The Unix directory hierarchy begins at the root directory, written / — a lone slash, the only entry in the system with no parent. Every other file and directory descends from it, like every person in a family chart hangs below the first ancestor. The separator between names is the forward slash (never the backslash), so a path reads as a list of names with slashes between: /usr/lib names the lib child of the usr child of the root. A Windows machine offers C: and D: — several small trees, one per drive. A Linux machine offers exactly one tree, whatever disks live underneath it. Lesson 8.4 prices that contrast properly from the Windows side; here the Unix answer is stated plainly — one namespace, one root, everything in it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The single tree',
    text: 'Linux mounts every filesystem into ONE rooted tree. In five-year-old words: the whole computer keeps its things in one big tree with one top, like one toy shelf with a single top box — and every drawer, even one plugged in later, hangs somewhere on that same tree. The root directory / is the top; an absolute path names an entry by walking from the root down; and mount grafts a whole filesystem into the tree at a mount point — an ordinary directory whose contents become the grafted filesystem’s contents. Nothing in user space ever names a disk. User space names paths.',
  },
  {
    kind: 'para',
    text: 'That last sentence carries chapter 7 on its back. The filesystems you met there — the inode tables, the extents, the journal — are each self-contained worlds. Mount is the grafting trick that hides the seams. Plug in a USB stick. Its filesystem does not appear as a second root or a new drive letter. It appears beneath a mount point, and its files become leaves of the one tree like any others. The device is still there — 8.2 will show you exactly where — but the namespace pretends it is not: the map stays a single tree no matter how many filesystems feed it. One tree, many filesystems: the tree is the interface, the mount is the trick that keeps it true.',
  },
  {
    kind: 'para',
    text: 'A path is the tree’s way of giving directions, and the resolver walks it from the top down. When a program — or the library code it calls — meets the absolute path /var/log/syslog, the walk is: start at the root /; take the var child; take its log child; arrive at syslog, the file the path names. Four names, one file, three hops. There is no search and no guesswork: the path IS the itinerary, and the resolver follows it name by name, left to right, like a treasure map that names every room on the way. The algorithm block states the walk as the resolver runs it — learn it once here, and every path you ever type decodes for free.',
  },
  {
    kind: 'algorithm',
    title: 'Absolute path resolution — the descent from the root',
    lines: [
      { code: 'start at the root directory /', note: 'every absolute path begins with the slash — the root is the anchor' },
      { code: 'read the next name in the path', note: 'the names between the slashes, taken left to right' },
      { code: 'descend into that child', note: 'var is the root’s child; log is var’s child' },
      { code: 'repeat until the last name', note: 'one hop per name — no shortcuts, no exceptions' },
      { code: 'the last name is the entry itself', note: '/var/log/syslog: root → var → log → syslog — the walk ends at the file' },
    ],
    note: 'The dot and the dot-dot are names the resolver treats like any other: . names the current entry, .. names the parent — and at the root, .. stays the root. The dot-dot walk gets its own section below.',
  },
  {
    kind: 'para',
    text: 'Read the algorithm once more with the census eye, because the pattern is the pin: an absolute path is resolved from the root down, one hop per name, ending at the last name. The first name after the slash (var) is a child of the root. The last name (syslog) is the entry itself. If the last name names a directory, the walk could continue — /var/log is a perfectly good path, ending one hop early at the logging lane. And if the walk meets a name that does not exist, it stops with the honest error — no such file or directory — which is the resolver’s way of saying the directions are well-formed but the destination is not there. The tree never shrugs; it answers.',
  },
  {
    kind: 'para',
    text: 'Two names get special treatment everywhere in the tree: the dot and the dot-dot. A single dot (.) names the current entry — the path . is where you already are, and ./notes names the notes child of it. Two dots (..) name the parent — the directory one level up, like stepping out of your room into the hallway. Neither is a trick of the cd command; both are ordinary names to the resolver, and both matter most in relative paths — paths that do not begin with /. A relative path is resolved from the current working directory, the directory the process is in right now, rather than from the root. The full dot-dot walk — the climb from a three-deep path up to the root, and the rule that stops the climb there — gets its own section and its own figure below. First, the census: what the tree actually holds.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'root directory', def: 'the directory named / — the very top of the whole filesystem tree, like the first box on the top shelf; every absolute path begins its walk down from here.' },
      { term: 'path', def: 'a string of names separated by slashes; it names one entry by walking from a starting directory to it, like directions from room to room.' },
      { term: 'absolute path', def: 'a path that begins with / — it is resolved from the root down, so it names the same entry no matter where in the tree you start.' },
      { term: 'relative path', def: 'a path that does not begin with / — it is resolved from the directory you are in right now.' },
      { term: 'mount point', def: 'an ordinary directory where a filesystem is grafted into the single tree; the grafted filesystem’s contents appear beneath it, like a new branch hung onto the tree.' },
      { term: 'current working directory', def: 'the directory a process is in right now — each process carries its own, like each child carries its own seat, and relative paths resolve against it.' },
    ],
  },
  { kind: 'heading', text: 'The FHS Census' },
  {
    kind: 'para',
    text: 'What lives at the top of the tree? The honest answer is a standard. The Filesystem Hierarchy Standard, the FHS, is the map’s legend — the agreement that gives the top directories their meanings. Because of it, a program, a package, and a person from any distribution can all agree on where things are. The census this lesson walks has eight top directories, each with its honest one-liner. Learn the one-liners and the tree stops being a maze; it becomes a filing system you can walk with your eyes shut. The figure draws the census; the table prints it; the illustration reads it aloud.',
  },
  {
    kind: 'figure',
    caption: 'The single tree. The root directory / at the top, with the eight FHS directories grafted beneath it — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices — each with its honest one-liner. The lower bands give the two rules that make the tree work: mount grafts a filesystem in at a mount point (never a new drive letter — the 8.4 contrast), and an absolute path resolves from the root down — /var/log/syslog = root → var → log → syslog.',
    svg: os81SingleTreeSvg(),
  },
  {
    kind: 'table',
    caption: 'The FHS census — eight top directories, eight honest one-liners.',
    head: ['the directory', 'the honest one-liner', 'what you find there'],
    rows: [
      ['/bin', 'the binaries', 'the ready-to-run programs — the basic commands'],
      ['/etc', 'the configuration', 'the system’s setup files, kept in text'],
      ['/home', 'the users', 'the personal directories — one subtree per regular user'],
      ['/var', 'the variable data', 'what programs record as they run — system logging, caches'],
      ['/usr', 'the bulk', 'most of the user-space system — the large second hierarchy'],
      ['/tmp', 'the scratch', 'small temporary files — world-writable, often wiped at boot'],
      ['/proc', 'the live kernel view', 'system statistics as browsable files — processes, kernel parameters'],
      ['/dev', 'the devices', 'the device files — 8.2’s subject, the tree’s strangest leaves'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the tree aloud.',
    steps: [
      'Take /bin and /usr together: /bin the binaries — the ready-to-run programs, most of them in binary form. And /usr the bulk — most of the user-space system, a second large hierarchy whose names rhyme with the root’s (/usr/bin, /usr/sbin, /usr/lib), because /usr holds the same kinds of things, just most of them.',
      'So, /etc: the configuration — the system’s setup files kept in text, one service to a file. Administrators practically live in this directory.',
      'Now, /home: the users — one personal subtree per regular user; our walker ash lives at /home/ash, and the dot-dot walk later in this lesson climbs exactly that path.',
      'Check /var: the variable data — the record a running system keeps of itself. System logging lives under /var/log, and our resolution walk’s destination, syslog, is one of its files.',
      'Now, /tmp: the scratch — world-writable, often wiped at boot. It is the shared table nobody owns and nothing survives on. The census line is a warning as much as a description.',
      'Hence the last two, kept honest for their own lessons: /proc the live kernel view — running processes and kernel parameters exposed as browsable files — and /dev the devices — the leaves that look like files but reach drivers, which 8.2 opens.',
    ],
  },
  {
    kind: 'para',
    text: 'Two of the eight deserve a second reading, because the examination likes them. /usr is the bulk: a whole second hierarchy under the root, holding most of the user-space programs and data, with /usr/local reserved for the administrator’s own installed software — the place locally built tools go without touching the distribution’s copies. And /var is the variable data: the running system’s own record. System logging lives under /var/log. Caches live there too, and the files programs create and manage as they run. When something misbehaves, /var/log is where the story is written; the census line for /var is not decoration, it is the first place an administrator looks.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the FHS paths',
    text: 'The FHS paths are repeat marks. Where does the system keep the log — /var/log. The configuration — /etc. A user’s personal files — /home. The live view of a running process — /proc. A device you read and write — /dev. Each is a one-line answer once the census is yours, and each one-liner in this section is the exact line the examination wants. Walk the figure once with a finger, and the whole question family is retired.',
  },
  { kind: 'heading', text: 'The PATH Resolution Walk: First Match Wins' },
  {
    kind: 'para',
    text: 'Now the second engine, approached through a puzzle you have been meeting without noticing. You type ls and press enter. The shell is just a program — it did not come with ls built in — so how did the word ls become the program /usr/bin/ls? The answer is an environment variable: PATH, an ordered list of directories separated by colons. On the system this lesson walks, it reads /​usr​/local​/sbin:/​usr​/local​/bin:/​usr​/sbin:/​usr​/bin:/​sbin:/​bin. When you name a command with no slash in it, the shell searches that list, left to right, and runs the FIRST directory’s copy it finds. That single rule — first match wins — is the whole mechanism, and everything else in this section is its consequence.',
  },
  {
    kind: 'para',
    text: 'The pinned list deserves a slow read, because its order is a design, not an accident. Six directories, standing in a line like children at a drinking tap. /usr/local/sbin and /usr/local/bin come first — the local lanes, the administrator’s own software. Then /usr/sbin and /usr/bin — the system’s admin lane and user lane. Then /sbin and /bin — the boot-critical basics. The craft commands for working with the list are few and honest, and they live in the algorithm block — including the one-line change that puts a directory at the head of the list, and why that one line is also the shadow attack of this lesson in miniature.',
  },
  {
    kind: 'algorithm',
    title: 'The command path — read it, change it',
    lines: [
      { code: 'echo PATH', note: 'prints the ordered list — the directories, colon by colon (the shell variable reference sigil is deliberately left unwritten in this book; the command form is the same in every shell manual)' },
      { code: 'PATH = dir + PATH', note: 'prepends dir — the shell now looks in dir before every other directory' },
      { code: 'PATH = PATH + dir', note: 'appends dir — the shell now looks in dir last' },
    ],
    note: 'A mistyped expansion can wipe the list — the honest repair is to close the terminal and start a new shell; the damage dies with the session. And read the prepend form with this lesson’s eyes: an EARLIER entry shadows every later one. That colon is where the shadow attack lives.',
  },
  {
    kind: 'figure',
    caption: 'The PATH walk. Top: the ordered list /​usr​/local​/sbin:/​usr​/local​/bin:/​usr​/sbin:/​usr​/bin:/​sbin:/​bin, drawn as six numbered directories searched left to right. Middle: two resolution traces — ls misses in the first three directories and is found at /usr/bin (the first match, orange); ifconfig is found one lane earlier at /usr/sbin; the later directories are never reached. Bottom: the shadow attack named honestly — a fake ls planted in /usr/local/bin runs instead of the real one, because the earlier entry is the first match; and the local lanes explained: /usr/local holds the administrator’s own software, searched before the system’s.',
    svg: os81PathWalkSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the PATH for ls.',
    steps: [
      'Take the name ls and the ordered list: /usr/local/sbin, /usr/local/bin, /usr/sbin, /usr/bin, /sbin, /bin — the walk is left to right, and it stops at the first match.',
      'So, the first two directories: /usr/local/sbin holds no ls (the administrator’s own admin software), and /usr/local/bin holds no ls either (the local user lane) — two misses, and the walk continues.',
      'Now, /usr/sbin: this is the admin lane — ifconfig and useradd live here — but it holds no ls, so the third probe also misses.',
      'Check /usr/bin: found — the first directory in the list that contains ls, so /usr/bin/ls is the program that runs, and /sbin and /bin are never searched at all.',
      'Hence the rule with its teeth out: the first match wins, which means ORDER is meaning — an entry earlier in the list shadows every later copy of the same name, which is the shadow attack below.',
    ],
  },
  {
    kind: 'para',
    text: 'Now name the attack, because the rule that finds your commands is the same rule an attacker would use. Suppose a fake ls — a small script, harmless-looking, mean underneath — is planted in /usr/local/bin, a directory the walk reaches second. You type ls. The shell walks the list. The fake is the first match. The fake runs. The real /usr/bin/ls is never reached. Nothing was broken into and no password was cracked — the list itself was the weak spot. This is why administrators treat their PATH as a security document: the first-match rule makes every earlier entry a position of power, and a writable directory early in the list is a loaded one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The shadow attack, priced',
    text: 'The first-match rule has two faces. As a convenience, it lets you override a system command by installing your own earlier in the list — the /usr/local lanes exist for exactly that. As an attack surface, it lets anyone who can write to an earlier directory replace a command name you trust: the fake ls in /usr/local/bin shadows the real /usr/bin/ls. The honest defenses: know your list (the algorithm block prints it in one line), keep writable directories out of the front of it, and remember that the first match wins — always, and for everyone, including people you did not invite.',
  },
  {
    kind: 'para',
    text: 'Close the section by reading the list’s design intent, because it explains the order you will meet on every Linux machine. The local lanes come first so the administrator’s own software overrides the system’s — /usr/local exists precisely so that locally installed programs win over the distribution’s copies. Then the system lanes, admin before user: /usr/sbin before /usr/bin. Then the boot-critical basics last, /sbin and /bin, where the minimal tools a system needs to come up live. One directory from the census is conspicuously absent from the list: /dev, the devices — you do not run a device, you read it and write it, which is 8.2’s whole point, already visible from the map’s edge. The tree says where everything is. The list says which program runs first. The next section climbs the tree itself.',
  },
]

// ==================== seat 81 — part-os81-b.ts ====================

// ==================== seat 8.1, part b — The Hierarchy and the Shell Lever ====================
// Figure builders: THE DOT-DOT WALK (climbing toward the root) + THE PERMISSIONS TRIO (r=4 w=2 x=1) — both used in this part.

function os81DotDotWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The dot-dot walk from /home/ash/bin: the chain root, home, ash, bin drawn left to right as a three-deep path, with three amber arcs climbing back above it — one dot-dot lands at /home/ash, two land at /home, three land at the root. A badge under the root notes that a fourth dot-dot stays at the root. A ledger walks each step of the climb, and the rule band states: dot-dot at the root stays the root — the walk is total, no failure, no escape above the tree." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os81dA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
    <marker id="os81dG" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
  </defs>
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE DOT-DOT WALK — CLIMBING TOWARD THE ROOT</text>

  <path d="M 680 96 Q 592 40 505 96" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81dA)"/>
  <rect x="522" y="40" width="140" height="20" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="592" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${F}>.. once → /home/ash</text>

  <path d="M 505 96 Q 377 30 250 96" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81dA)"/>
  <rect x="307" y="22" width="140" height="20" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="377" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${F}>.. twice → /home</text>

  <path d="M 250 96 Q 162 22 85 96" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81dA)"/>
  <rect x="92" y="10" width="120" height="20" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="152" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${F}>.. thrice → /</text>

  <rect x="40" y="96" width="90" height="44" rx="8" fill="#2563eb"/>
  <text x="85" y="123" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff" ${F}>/</text>
  <line x1="130" y1="118" x2="248" y2="118" stroke="#2563eb" stroke-width="1.6" marker-end="url(#os81dG)"/>
  <rect x="250" y="96" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="305" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>home</text>
  <line x1="360" y1="118" x2="448" y2="118" stroke="#2563eb" stroke-width="1.6" marker-end="url(#os81dG)"/>
  <rect x="450" y="96" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="505" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>ash</text>
  <line x1="560" y1="118" x2="628" y2="118" stroke="#2563eb" stroke-width="1.6" marker-end="url(#os81dG)"/>
  <rect x="630" y="96" width="100" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="680" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>bin</text>
  <text x="380" y="160" text-anchor="middle" font-size="10" fill="#334155" ${F}>the three-deep path: home · ash · bin — each box the child of the one to its left</text>

  <line x1="85" y1="140" x2="85" y2="152" stroke="#7c3aed" stroke-width="1.4"/>
  <rect x="25" y="152" width="120" height="22" rx="11" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="85" y="167" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed" ${F}>.. again: stays /</text>

  <rect x="26" y="190" width="708" height="168" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>THE CLIMB, STEP BY STEP — from /home/ash/bin</text>
  <text x="380" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>start: /home/ash/bin — three names deep (home · ash · bin)</text>
  <text x="380" y="256" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>.. once → /home/ash (bin’s parent)</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>.. twice → /home (ash’s parent)</text>
  <text x="380" y="300" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>.. three times → / (home’s parent — the root)</text>
  <text x="380" y="322" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b" ${F}>a fourth .. stays at / — the root is its own parent</text>

  <rect x="26" y="370" width="708" height="44" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="388" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE RULE — .. at the root stays the root</text>
  <text x="380" y="404" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the walk is total: every climb ends at / and rests there — no failure, no escape above the tree</text>
</svg>`
}

function os81PermissionsTrioSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cellX = [104, 150, 196, 250, 296, 342, 396, 442, 488]
  const modeRow = (y: number, digits: string, cells: string[], triplet: string, use: string) => {
    const cellSvg = cells
      .map((ch, i) => `<rect x="${cellX[i]}" y="${y + 8}" width="42" height="40" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="${cellX[i] + 21}" y="${y + 34}" text-anchor="middle" font-size="13" font-weight="700" fill="${ch === '-' ? '#64748b' : '#1e293b'}" ${halo} ${F}>${ch}</text>`)
      .join('\n  ')
    return `<rect x="36" y="${y + 8}" width="56" height="40" rx="6" fill="#2563eb"/>
  <text x="64" y="${y + 34}" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff" ${F}>${digits}</text>
  ${cellSvg}
  <text x="640" y="${y + 26}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>${triplet}</text>
  <text x="640" y="${y + 44}" text-anchor="middle" font-size="10" fill="#334155" ${F}>${use}</text>`
  }
  return `<svg viewBox="0 0 760 510" role="img" aria-label="The permissions trio: three class columns — user the owner, group, other everyone else — each with r, w, x slots priced 4, 2, 1. Three pinned modes expanded row by row: 755 equals rwx r-x r-x, for directories and programs; 644 equals rw- r-- r--, the everyday file; 700 equals rwx with dashes for group and other, the private directory. A price band gives 7 is 4+2+1, 6 is 4+2, 5 is 4+1, 4 is 4, 0 is 0; a walk band: on a 644 file the other class reads only, group reads only, the owner reads and writes; and a command band: chmod 644 sets all nine bits at once." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE PERMISSIONS TRIO — r = 4 · w = 2 · x = 1 PER CLASS</text>

  <text x="64" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>the mode</text>
  <text x="171" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>user — the owner</text>
  <text x="317" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>group</text>
  <text x="463" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>other — everyone</text>
  <text x="640" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>read aloud</text>

  ${modeRow(60, '755', ['r', 'w', 'x', 'r', '-', 'x', 'r', '-', 'x'], 'rwxr-xr-x', 'directories and programs')}
  ${modeRow(132, '644', ['r', 'w', '-', 'r', '-', '-', 'r', '-', '-'], 'rw-r--r--', 'the everyday file')}
  ${modeRow(204, '700', ['r', 'w', 'x', '-', '-', '-', '-', '-', '-'], 'rwx------', 'the private directory')}

  <rect x="36" y="276" width="688" height="72" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="380" y="296" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>THE PRICE — one digit per class, classes left to right: user · group · other</text>
  <text x="380" y="316" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>r = 4 · w = 2 · x = 1 → 7 = rwx (4+2+1) · 6 = rw- (4+2) · 5 = r-x (4+1) · 4 = r-- · 0 = ---</text>
  <text x="380" y="334" text-anchor="middle" font-size="10" fill="#64748b" ${F}>price each triplet, then read the three digits left to right — that is the whole octal mode</text>

  <rect x="36" y="360" width="688" height="86" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo} ${F}>THE 644 WALK — who may do what to the everyday file</text>
  <text x="380" y="400" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the other class holds r-- → READ ONLY — anyone may read the file, and nobody else may change a byte</text>
  <text x="380" y="418" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the group class holds r-- → read only — the same deal as the world</text>
  <text x="380" y="436" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the owner holds rw- → read AND write — the only class that may change the file</text>

  <rect x="36" y="458" width="688" height="44" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="476" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE COMMAND — chmod 644 file: the absolute form sets all nine bits at once</text>
  <text x="380" y="492" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>chmod 755 for directories and programs · chmod 700 for the private directory — the three you will actually type</text>
</svg>`
}

export const blocks81b: Block[] = [
  { kind: 'heading', text: 'The Dot-Dot Walk: Climbing Toward the Root' },
  {
    kind: 'para',
    text: 'The single-tree section left the two special names half-told; cash them now. The dot names the current entry. The dot-dot names the parent. Both are ordinary names to the resolver — a path may contain them anywhere, and the walk simply honours them: . means stay here, .. means go up one. Their natural habitat is the relative path, resolved from the current working directory rather than from the root. And their most instructive use is the climb: applying .. repeatedly, to walk a deep path back up toward the top of the tree, like climbing the stairs of a tall house one floor at a time.',
  },
  {
    kind: 'para',
    text: 'Our own walker, ash, keeps personal programs in a private bin directory — /home/ash/bin — a classic arrangement: a personal tools drawer under the home, three levels deep. Watch the climb from there, because the pins walk it and so will you. One .. lands at /home/ash, because ash is bin’s parent. A second .. lands at /home, because home is ash’s parent. A third .. lands at / — the root — because the root is home’s parent. And a fourth .. lands at / again: at the root, the dot-dot stays the root. It is like climbing to the top floor of a house: one more step up, and there is simply no more up — you stay where you are. Three names, three hops, and then the walk rests — that rest is the rule, not a special case, and it is what makes the tree total.',
  },
  {
    kind: 'figure',
    caption: 'The dot-dot walk from /home/ash/bin. The chain root → home → ash → bin drawn as a three-deep path, with three amber arcs climbing back above it: .. once lands at /home/ash, .. twice at /home, .. three times at / — and the badge under the root marks the fourth .. staying where it is. The ledger walks each step, and the rule band states the point of the design: .. at the root stays the root, so the walk is total — no failure, no escape above the tree.',
    svg: os81DotDotWalkSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Climb the dot-dots from /home/ash/bin.',
    steps: [
      'Take the start: /home/ash/bin — three names below the root (home, then ash, then bin), a personal tools directory under ash’s home.',
      'So, the first .. : bin’s parent is ash, and the walk lands at /home/ash.',
      'Now the second: ash’s parent is home, and the walk lands at /home — two dot-dots, two levels up.',
      'Check the third: home’s parent is the root, and the walk lands at / — the climb is over: three names, three hops.',
      'Hence the rule with its edge case on the table: apply .. a fourth time and you stay at / — the root is its own parent — so the climb never fails and never escapes the tree.',
    ],
  },
  {
    kind: 'para',
    text: 'The rule deserves its box, because it is the tree’s quiet guarantee: every path, from any starting point, resolves. Imagine a tree where .. above the root raised an error. Half the generated paths in every script would become landmines. Imagine a tree where .. above the root climbed higher. The tree would become a lie — there would be something above the root, and the root would not be the root. Unix chose the third way: the root is its own parent. Every chain of dot-dots terminates at the root in finitely many steps, and then rests there. The design price is one odd-looking clause; the design win is a resolver with no failure case at all.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The rooted-tree resolution rule',
    text: 'For every directory d in the single tree, .. names d’s parent; for the root /, .. names the root itself. In five-year-old words: climbing up always finds a parent — and at the very top, the parent of the top is the top itself, so the climb always ends somewhere and never falls off the tree. Consequently every path resolves: absolute paths descend from the root, relative paths resolve from the current working directory, and any chain of dot-dots reaches the root in finitely many steps and stays there. The tree has one top, and it has no outside.',
  },
  {
    kind: 'para',
    text: 'The working directory itself is process state, not a fact about files: each process carries its own current working directory, and the cd command changes the shell’s. That clause is load-bearing, and it returns in the shell-lever section as a fork-and-exec question with a surprising answer — cd is a built-in, run by the shell itself, because a child process could never change its parent’s directory. For now, take the navigation census as banked: pwd prints the working directory; cd with no argument takes you home; the tilde ~ is the short form some programs accept for the home. And most daily work happens in relative paths, because you are usually already near what you need.',
  },
  {
    kind: 'para',
    text: 'The everyday grammar of relative paths is up-then-down, and the dot-dot is its up stroke. From /home/ash/bin, the path .. names /home/ash; ../.. names /home; ../../.. names the root. A sibling is one dot-dot plus a name: from /home/ash/bin, ../notes names the notes directory beside bin under /home/ash — up one level, then down into the room next door. Read such a path exactly as the resolver does, left to right, honouring each name in turn: up, then down, then arrive. There is no second parser and no shortcut — the same three-line algorithm from the single-tree section runs every path you will ever type.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The dot’s other job: dot files',
    text: 'Do not confuse the dot-dot with the dot files — files and directories whose NAMES begin with a dot, like .bashrc or the .ssh directory. They are ordinary files with a naming convention: ls does not list them unless you ask with the show-all option, and shell globs do not match them unless the pattern itself starts with a dot. The dot-dot is a name the resolver treats specially; the dot files are files the tools hide politely. Two different ideas wearing the same character — the examination enjoys the confusion, so keep it sorted.',
  },
  { kind: 'heading', text: 'The Permissions Trio: Pricing r, w, x' },
  {
    kind: 'para',
    text: 'The tree says where everything is; it says nothing about who may touch what. That is the mode — the first thing a long listing shows you. The leading character is the file’s type: a dash for a regular file, d for a directory. The nine characters after it are the permissions, read as three triplets, left to right: the user class (the file’s owner), the group class, and the other class — everyone else on the system, sometimes called the world. Three classes, three permissions each: r for read, w for write, x for execute. That is the entire vocabulary. Everything else in this section is arithmetic — and you already know how to add.',
  },
  {
    kind: 'para',
    text: 'The arithmetic — this lesson’s own, and the engine of a hundred examination items — prices each permission like coins in a pocket: r = 4, w = 2, x = 1. Each class’s triplet prices to one digit by adding its coins; the three digits, left to right, are the octal mode. Full power rwx = 4 + 2 + 1 = 7. Read-and-write rw- = 4 + 2 = 6. Read-and-execute r-x = 4 + 1 = 5. Read-only r-- = 4. Nothing --- = 0. Price each class, read the digits left to right — user, group, other — and the mode is yours. The mechanism is small enough to deserve an equation and a figure, and it gets both.',
  },
  {
    kind: 'equation',
    latex: 'r=4,\\;\\; w=2,\\;\\; x=1 \\qquad 7=\\text{rwx}=4+2+1,\\;\\; 6=\\text{rw-}=4+2,\\;\\; 5=\\text{r-x}=4+1',
    note: 'Each class prices to one digit; the three digits read left to right — user, group, other. The equation is the whole of the chmod arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The permissions trio. The three classes left to right — user (the owner), group, other — each holding r, w, x cells priced 4, 2, 1. Three pinned modes expanded row by row: 755 = rwxr-xr-x (directories and programs), 644 = rw-r--r-- (the everyday file), 700 = rwx------ (the private directory). The price band gives the digit table; the walk band walks a 644 file — the other class READS ONLY, the group reads only, the owner reads and writes.',
    svg: os81PermissionsTrioSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Price three modes cold.',
    steps: [
      'Take the price table: r = 4, w = 2, x = 1 — one digit per class, classes read user, group, other, left to right.',
      'So, 755: the user digit 7 = 4+2+1 = rwx; the group digit 5 = 4+1 = r-x; the other digit 5 = r-x — rwxr-xr-x, the classic mode for directories and programs.',
      'Now, 644: 6 = 4+2 = rw-; 4 = r--; 4 = r-- — rw-r--r--, the everyday file: the owner writes, everyone reads.',
      'Take 700: 7 = rwx; 0 = ---; 0 = --- — rwx------, the private directory: the owner does everything, everyone else nothing.',
      'Check the reverse direction — read the triplet, price the digit: rw-r--r-- prices to 6, 4, 4 — that is, 644. The map runs both ways.',
      'Hence the cold skill: see the digits, write the triplets; see the triplets, write the digits. Nothing slower than counting on fingers survives contact with this table.',
    ],
  },
  {
    kind: 'formula',
    name: 'The three modes to know cold',
    latex: '755=\\text{rwx}\\,\\text{r-x}\\,\\text{r-x},\\quad 644=\\text{rw-}\\,\\text{r--}\\,\\text{r--},\\quad 700=\\text{rwx}\\,\\text{---}\\,\\text{---}',
    note: 'Directories and programs take 755; the everyday file takes 644; the private directory takes 700. Price each digit from r = 4, w = 2, x = 1.',
  },
  {
    kind: 'para',
    text: 'Now walk a mode the way the examination does — not what is 644 in letters, but what may each class DO. Take the 644 file. The other class holds r--: read only — anyone on the system may read the file, and nobody but the owner may change a byte of it. The group class holds the same r--: read only. The owner holds rw-: read and write. The question flips direction but never mechanism: price the triplet, then read off the powers. What can the other class do to a 644 file? Read only. What can the owner do? Read and write. Two one-line answers, and the entire reasoning is the digit 4 versus the digit 6.',
  },
  {
    kind: 'para',
    text: 'The command that writes the mode is chmod, and the form worth drilling is the absolute one: chmod 644 file sets all nine bits at once — an absolute change, as the manuals name it, because it states every class explicitly rather than adding to or subtracting from what is there. The symbolic form exists too — chmod go+r file grants read to group and other — and it is honest craft for small adjustments; but the digits are the examination currency, because they are one step from the triplets and one step back. The three modes this lesson prices are the three you will actually type: 755 for directories and programs, 644 for the everyday file, 700 for the private directory.',
  },
  {
    kind: 'para',
    text: 'One more honesty, because it is the classic mistake in the wild: directories have modes too, and their x does not mean run — it means enter. A readable directory can be listed; an executable directory can be entered, so that the files inside can be accessed by name; most real work needs both — it is the difference between reading a door’s label and walking through the door. The trap arrives with absolute modes: an administrator who prices a directory 644 strips its execute bit by accident — rw- lets you list the directory but never enter it, and every path through it fails. The rule of thumb the census suggests: directories keep the x — 755 when others may look, 700 when they may not. The same nine bits, read with a different verb.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic slips',
    text: 'First: reading the classes right to left. The mode reads user, group, other, left to right — always. Second: believing 644 lets others write. The other triplet of 644 is r--, read only; the owner’s 6 is the only write in the file. Third: stripping a directory’s x with an absolute mode — a 644 directory can be listed but not entered, and every path through it dies. Each slip is one misplaced digit; each is also a ready-made distractor in the examination’s hands.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the permissions arithmetic',
    text: 'The r = 4, w = 2, x = 1 table is a repeat mark of the first rank. Convert this mode to octal; convert this octal to letters; what may the other class do to this file — every one of those is a one-step item once the table is yours, and this section has walked each form at least once. Price 755, 644 and 700 cold before moving on: they are the three you will meet, and the three the paper expects you to meet.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'mode', def: 'a file’s permission setting — nine bits read as three triplets: user, group, other, left to right, each triplet holding some mix of r, w and x.' },
      { term: 'permission bit', def: 'one read, write or execute slot in the mode — called a bit because underneath it really is a series of bits, like tiny on/off switches.' },
      { term: 'the three classes', def: 'user (the file’s owner), group (any user in the file’s group), and other (everyone else on the system — sometimes called the world).' },
    ],
  },
]

// ==================== seat 81 — part-os81-c.ts ====================

// ==================== seat 8.1, part c — The Hierarchy and the Shell Lever ====================
// Figure builder: THE SHELL REPL CYCLE (used as this part’s body figure and in two exercise solutions).

function os81ShellReplSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 410" role="img" aria-label="The shell lever as a REPL cycle. The shell lane runs read, expand, resolve, fork, wait, with arrows left to right and a loop back over the top to read — the prompt returns and the loop begins again. Below the fork, the child lane: exec in the child — the image is replaced — then the exit status, which flows up into the wait. A dashed shortcut bypasses fork and exec for built-ins like cd, which run in the shell itself. Bottom bands give the census sentence — read, expand, resolve through PATH, fork, exec in the child, wait — and the survival honesty: exec happens in the child, so the shell is never replaced." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os81rA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
    <marker id="os81rG" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
    <marker id="os81rO" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SHELL LEVER — THE REPL CYCLE</text>

  <path d="M 636 92 L 636 60 L 104 60 L 104 88" fill="none" stroke="#2563eb" stroke-width="1.4" marker-end="url(#os81rG)"/>
  <text x="370" y="52" text-anchor="middle" font-size="10" fill="#334155" ${halo} ${F}>the prompt returns — the loop begins again</text>

  <rect x="56" y="92" width="96" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="104" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>read</text>
  <text x="104" y="132" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>the line, as typed</text>
  <line x1="152" y1="119" x2="170" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="172" y="92" width="120" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="232" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>expand</text>
  <text x="232" y="132" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>glob · variable · quote</text>
  <line x1="292" y1="119" x2="310" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="312" y="92" width="132" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="378" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>resolve</text>
  <text x="378" y="132" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>through PATH — first match</text>
  <line x1="444" y1="119" x2="462" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="464" y="92" width="100" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="514" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>fork</text>
  <text x="514" y="132" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>make the child</text>
  <line x1="564" y1="119" x2="582" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="584" y="92" width="104" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="636" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>wait</text>
  <text x="636" y="132" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>for the exit status</text>

  <line x1="514" y1="146" x2="514" y2="206" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#os81rO)"/>

  <rect x="440" y="210" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="515" y="230" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>exec</text>
  <text x="515" y="248" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>in the child — image replaced</text>
  <line x1="590" y1="235" x2="606" y2="235" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="610" y="210" width="130" height="50" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="675" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>exit status</text>
  <text x="675" y="248" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>the child’s last word</text>
  <line x1="675" y1="210" x2="675" y2="152" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <path d="M 378 146 C 420 186, 540 186, 596 150" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4" marker-end="url(#os81rA)"/>
  <text x="385" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo} ${F}>built-ins: run in the shell</text>

  <rect x="36" y="286" width="688" height="56" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo} ${F}>THE CENSUS — read · expand (glob, variable, quote) · resolve through PATH · fork · exec in the child · wait</text>
  <text x="380" y="326" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the pipeline character | of 8.3 wires one command’s stdout to the next’s stdin through the pipe</text>

  <rect x="36" y="352" width="688" height="46" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="370" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE SURVIVAL HONESTY — exec happens in the CHILD: the shell itself is never replaced</text>
  <text x="380" y="388" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>chapter 2’s fork and exec return as the lever’s load-bearing pair — fork makes the child, exec replaces it</text>
</svg>`
}

export const blocks81c: Block[] = [
  { kind: 'heading', text: 'The Shell Lever: A REPL That Runs Programs' },
  {
    kind: 'para',
    text: 'The map is walked; now the lever. What is the shell? The honest first sentence: a shell is a program that runs commands — the ones you type at a terminal, and the ones saved in shell scripts, the text files of commands that important parts of the system are made of. It is also a small programming environment: it has variables, and it can wire programs together — which is why Unix culture breaks tasks into small components and lets the shell manage them. Every shell in use descends from one ancestor, and the lineage matters enough to box.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The Bourne lineage',
    text: 'The Bourne shell — /bin/sh — was written at Bell Labs for the early versions of Unix, and every Unix system needs a version of it to function correctly. Linux’s default is bash, the Bourne-again shell — the pun is official — and on a Linux system /bin/sh is normally a link to bash. The practical consequence is a quiet gift: what this lesson walks on bash carries across the family, and the core commands correspond so directly to system calls that knowing them is a short walk from knowing the kernel’s own interface list.',
  },
  {
    kind: 'para',
    text: 'The shell’s shape is a loop, and the census names its six moves. Read the line. Expand the words. Resolve the command through PATH. Fork. Exec in the child. Wait for the exit status. Then the prompt returns and the loop begins again — read, expand, resolve, fork, exec, wait, repeat. Each move is small. The sequence is the lever that lifts the whole machine, because the middle moves ARE chapter 2: fork makes the child, exec replaces the child’s image with the program you named. The shell never becomes your command — it arranges for a child to become it, and stands there holding the exit status when the child is done.',
  },
  {
    kind: 'algorithm',
    title: 'The shell lever — the six moves of one command',
    lines: [
      { code: 'read the line from the prompt', note: 'the R of the REPL — nothing has run yet' },
      { code: 'expand the words', note: 'globs to filenames, variables to values, quotes to suppression — before any program runs' },
      { code: 'resolve the command through PATH', note: 'the ordered list, left to right — the first match wins' },
      { code: 'fork', note: 'chapter 2’s census returns: the child is a copy of the shell' },
      { code: 'exec in the child', note: 'the child’s image is replaced by the binary — the shell survives' },
      { code: 'wait for the exit status', note: 'the prompt returns when the status is collected — then the loop begins again' },
    ],
    note: 'The pipeline character | is this census doubled and wired: the shell forks both children and pipes one command’s stdout to the other’s stdin — lesson 8.3 traces it end to end.',
  },
  {
    kind: 'figure',
    caption: 'The shell lever. The shell lane: read the line → expand the words (glob, variable, quote) → resolve through PATH (first match wins) → fork → wait, with the loop returning over the top to read — the prompt comes back. The child lane below the fork: the child execs the binary (the image is replaced) and its exit status flows up into the wait. The dashed shortcut marks the built-ins (cd): no fork, no exec — the move runs inside the shell itself. The lower bands give the census sentence and the survival honesty — exec happens in the child, so the shell is never replaced.',
    svg: os81ShellReplSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the census on a real line — our own: ls *.txt, typed in a directory holding some text notes. Read: the shell takes the line as typed; nothing has run. Expand: the star is a glob, and the shell expands it BEFORE running anything — *.txt becomes the names of the matching files, so the program, when it runs, receives real filenames and never the star. Resolve: the first word, ls, is looked up through the PATH — the walk of this lesson’s fourth section — and lands at /usr/bin, the first matching directory. Fork: the shell makes a child. Exec: the child becomes /usr/bin/ls, with the expanded names as its arguments. Wait: the shell collects the child’s exit status, and the prompt returns. Six moves, one command, and the loop is ready for the next line.',
  },
  {
    kind: 'para',
    text: 'Expand is the move beginners miss, and the manuals state its law precisely: the shell performs expansions before running commands, and only then — a star that reaches a command unexpanded stays a star, and the command decides what it means. The census keeps three families. Globs: the star matches any number of characters, and the question mark matches exactly one. Variables: the shell replaces a variable’s name with its value. Quotes: single quotes suppress the expansion — echo with a quoted star prints the star itself. The echo program is the honest lens for all three, because its whole job is to print its arguments after expansion — which makes it the shell’s own debugging instrument. Say the line, run echo on it, and the expansion is no longer a mystery.',
  },
  {
    kind: 'para',
    text: 'Why fork AND exec — why two moves where one seems to do? Because the shell must survive. Exec replaces the image of the process that calls it, all of it: same process ID, new program. If the shell exec’d your command directly, the shell would be gone — your terminal would run ls, and when ls finished, nothing would come back and no prompt would ever return. So fork makes a disposable copy first. The child’s exec replaces the copy. The parent — your shell, with its variables, its working directory, its history — waits through the whole affair and returns. The exit status the wait collects is the command’s last word, carried back into the loop. That pair of moves is chapter 2’s census, worn every single time you press enter.',
  },
  {
    kind: 'para',
    text: 'One class of commands breaks the pattern, and the reason is worth the detour. cd changes the working directory — but the working directory is per-process state, and a subprocess cannot change its parent’s directory. Run cd as an ordinary program and watch it fail: the shell forks a child, the child changes ITS working directory, the child exits, and the shell’s directory — the one you are actually typing at — never moved. So cd is a built-in: the shell executes it inside itself, no fork, no exec, no child. The exception proves the census — the fork/exec lane is for commands that may safely be other processes, and the commands that must change the shell itself stay home. Notice what just happened: the dot-dot walk of this lesson and the fork/exec census of chapter 2 met in one command, and neither had to bend.',
  },
  {
    kind: 'para',
    text: 'One more character belongs to the census, previewed here and traced properly in 8.3: the pipe, written |. It wires one command’s standard output to the next command’s standard input — the two streams the kernel gives every process at birth, alongside a third for diagnostics. The shell creates the pipe, forks the children, and wires the ends: the first command writes, the second reads, and the two run at the same time. Chapter 2’s inter-process communication returns as user-space craft, one character long — and the signals return with it. The full trace, byte by byte, is the next lesson’s engine. Here the lever only needs to know that the pipe exists, because the | is typed into the same line and read by the same loop.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The lever, named',
    text: 'A REPL is the smallest possible shape for a program that runs programs: read, act, return. The shell’s genius is that the acting is delegated — fork, exec, wait — so the loop itself stays tiny while the machinery it lifts stays arbitrary. That is the practice pole’s quiet thesis: the manager you studied for seven chapters is operated, at the terminal, by a loop you could write yourself — and every large system you will ever administer is downstream of the enter key.',
  },
  {
    kind: 'para',
    text: 'The lesson’s two engines close into one sentence: the tree is the map, the shell is the lever. The map was censused — eight top directories under one root, mount grafting filesystems into the tree, paths resolved from the root down, dot-dots climbing and then resting at the top. The lever was censused — read, expand, resolve through PATH, fork, exec in the child, wait, with the built-ins as the honest exception. And the method of the whole practice pole is now visible in the rear-view mirror: census the thing, walk it on your own example, price the arithmetic cold. Every lesson ahead in this chapter uses that method within its first three paragraphs.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the single tree — one root /; mount grafts filesystems in at mount points; no drive letters, ever — the 8.4 contrast waits',
      'the path resolution walk — /var/log/syslog = root → var → log → syslog: one hop per name, from the root down',
      'the dot-dot walk — from /home/ash/bin: .. lands at /home/ash, again at /home, again at / — and .. at the root stays the root',
      'the PATH walk — the ordered list /​usr​/local​/sbin:/​usr​/local​/bin:/​usr​/sbin:/​usr​/bin:/​sbin:/​bin; ls resolves at /usr/bin, ifconfig and useradd at /usr/sbin; the first match wins, and the shadow attack lives in that clause',
      'the permissions arithmetic — r = 4, w = 2, x = 1; 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------; the classes read user, group, other, left to right',
      'the shell lever — read, expand (glob, variable, quote), resolve through PATH, fork, exec in the child, wait; and cd is a built-in because a child cannot change its parent’s directory',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'This seat’s repeat marks, named: the FHS paths (the log at /var/log, the configuration at /etc, the live process view at /proc, the devices at /dev), the permissions arithmetic (price this triplet, walk that 644 file), the first-match rule of the PATH walk, and the six moves of the shell lever. Each returns as a one-line answer once the census is yours, and each has walked through this lesson in exactly the form the examination uses.',
  },
  {
    kind: 'para',
    text: 'The tree’s strangest leaves have been waiting since the census: the device files under /dev — entries that look like files, but the kernel routes their reads and writes to device drivers instead of to disk storage. That is 8.2’s whole subject, and it completes a thought this lesson only started. If the shell lever can touch the whole machine, it is because the map already contains the machine — disks, terminals, even the null sink, all filed as leaves of the one tree. After the devices come the signals and the pipes of 8.3 (the | cashed in full, and the exit status priced), and then the other pole: 8.4 sets the Windows answer beside this one — drive letters against the single tree, the registry against /etc, the MFT against the inode table — and prices both honestly. The practice pole has more floors; the lever is already in your hand.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'shell', def: 'the program that runs commands — it reads your line, expands the words, resolves the command through PATH, and turns it into a running process.' },
      { term: 'REPL', def: 'the loop shape of an interactive interpreter — read a line, act on it, return for the next; the shell’s six-move census is this loop made concrete.' },
      { term: 'glob', def: 'a shell pattern — the star matches any number of characters, the question mark exactly one — expanded to filenames before the command runs.' },
      { term: 'environment variable', def: 'a named value every process carries and passes to its children; PATH is the one that names the command search list.' },
      { term: 'built-in', def: 'a command the shell executes inside its own process, with no fork and no exec — cd is the classic case, because a child cannot change its parent’s working directory.' },
      { term: 'pipeline', def: 'commands wired by | — the pipe carries one command’s standard output to the next command’s standard input; 8.3 traces one end to end.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Under the FHS census, which top directory is the live kernel view — running processes and kernel parameters exposed as browsable files?',
        options: [
          '/var — the variable data, where programs record what changes over time as they run.',
          '/etc — the configuration, the text files that set the system up.',
          '/proc — the live kernel view: system statistics through a browsable directory-and-file interface.',
          '/usr — the bulk, the large second hierarchy where most of the user-space system lives.',
          '/dev — the device files, entries that look like files but reach device drivers.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census line: /proc is the live kernel view — it exposes running processes and kernel parameters as files you can browse and read, so the kernel’s state is not a rumour but a directory. Option 0 misfiles the record lane: /var holds the variable data — system logging, caches, the files programs create and manage — it is what the system WROTE, not a live view of what the system IS. Option 1 is the setup lane: /etc holds the configuration in text files, one service to a file — written by administrators, not generated by the running kernel. Option 3 is the storage lane: /usr is the bulk of the user-space system, a large static hierarchy, not a live one. Option 4 is the hardware lane: /dev holds the device files — 8.2’s subject — which route reads and writes to drivers, not to the kernel’s statistics.',
      },
      {
        q: 'The PATH variable reads /​usr​/local​/sbin:/​usr​/local​/bin:/​usr​/sbin:/​usr​/bin:/​sbin:/​bin. You type ls. Which program runs?',
        options: [
          '/usr/bin/ls — /usr/bin is the first directory in the ordered list that contains an ls.',
          '/bin/ls — /bin is the traditional home of the basic commands, so it wins by seniority.',
          '/sbin/ls — system executables live in the sbin lane, and ls is one of them.',
          '/usr/sbin/ls — the admin lane is searched before the user lane for every command.',
          '/usr/local/bin/ls — the local lane is searched last, which is what makes it safe.',
        ],
        answer: 0,
        explain:
          'Option 0 is the first-match rule at work: the shell searches the ordered list left to right — /usr/local/sbin holds no ls, /usr/local/bin holds no ls, /usr/sbin holds no ls, and then /usr/bin, which holds ls — so /usr/bin/ls runs, and /sbin and /bin are never reached at all. Option 1 is the history trap: /bin does hold binaries, but tradition is not the rule, the ORDER is — and by the time the walk could reach /bin, the first match has long since won. Option 2 misfiles the lane twice: /sbin holds system executables for system management, and it is searched after /usr/bin in this list anyway. Option 3 names the right directory for the wrong command: /usr/sbin is exactly where ifconfig and useradd resolve, but it holds no ls, so it cannot answer this walk. Option 4 inverts the rule and the order: /usr/local/bin is searched second — early, not last — and being reached early is precisely what would let a local ls shadow the system one; nothing about the local lane is safe by being late, because it is not late.',
      },
      {
        q: 'A long listing shows the mode rwxr-xr-x. What is the octal mode?',
        options: [
          '644 — read and write for the owner, read for everyone else.',
          '755 — full power for the owner, read-and-execute for group and other.',
          '700 — full power for the owner, nothing for anyone else.',
          '744 — full power for the owner, read-only for group and other.',
          '555 — read-and-execute for all three classes, and nobody may write.',
        ],
        answer: 1,
        explain:
          'Option 1 prices the triplets left to right: user rwx = 4+2+1 = 7, group r-x = 4+1 = 5, other r-x = 4+1 = 5 — 755, the classic mode for directories and programs. Option 0 is the everyday FILE mode: 644 is rw-r--r--, and the listing shows an x, which 644 never does. Option 2 is the private mode: 700 is rwx------, with dashes for group and other — but the listing shows r-x in both trailing classes. Option 3 prices the trailing triplets wrong: r-- prices to 4, but r-x prices to 5, and the listing shows x in both. Option 4 drops the owner’s write: r-x in every class would price to 555, but the user triplet is rwx, which prices to 7, not 5 — the owner may write here.',
      },
      {
        q: 'From /home/ash/bin you apply .. four times. Where do you land?',
        options: [
          '/home — two dot-dots reach it, and further dot-dots stay there.',
          '/home/ash — one dot-dot reaches it, and the walk cannot pass a user’s home directory.',
          'An error — the resolver refuses a .. above the top of the tree.',
          'Above the root — the parent of the root directory, the directory that holds /.',
          '/ — three dot-dots reach the root, and the fourth stays there: .. at the root is the root.',
        ],
        answer: 4,
        explain:
          'Option 4 walks it exactly: .. from /home/ash/bin lands at /home/ash, the second at /home, the third at / — and the fourth changes nothing, because the resolution rule makes the root its own parent: .. at the root stays the root. Option 0 stops two steps early and invents a freeze: /home IS reached after two dot-dots, but nothing holds the walk there — home has a parent, and it is the root. Option 1 stops one step early and invents a wall: a user’s home directory is an ordinary directory with an ordinary parent, and the walk sails through it. Option 2 invents a failure the design specifically excludes: the root-is-its-own-parent rule exists so that no .. ever errors — every chain resolves, which is what makes the tree total. Option 3 invents a level the tree does not have: the root has no parent, no directory holds /, because / is the whole namespace — there is no above.',
      },
      {
        q: 'Which ordering is the shell-lever census — the six moves between one prompt and the next?',
        options: [
          'read the line → resolve through PATH → expand the words → fork → exec in the child → wait.',
          'read the line → expand the words → fork → resolve through PATH → exec in the child → wait.',
          'read the line → fork → expand the words → exec in the child → wait — resolution is the kernel’s job, not the shell’s.',
          'read the line → expand the words → resolve through PATH → fork → exec in the child → wait.',
          'read the line → expand the words → resolve through PATH → exec → fork → wait.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census as pinned: read the line, expand the words (glob, variable, quote), resolve the command through PATH, fork, exec in the child, wait for the exit status — then the loop returns to the prompt. Option 0 swaps expand and resolve, which breaks the star: expansion happens on the words of the line first — including the first word, which may itself come from a variable or a glob — so a shell that resolved before expanding could look up the wrong name or hunt for a literal star. Option 1 swaps expand and fork: forking before expanding would hand the child the raw, unexpanded line, doing the work twice or in the wrong process — the census expands in the shell, then makes the child. Option 2 drops the resolve move and gives it to the kernel, but the PATH walk is the SHELL’s own job: the kernel’s exec takes a path to an image, and deciding which path — the ordered-list walk — is user-space craft. Option 4 inverts fork and exec, which is not an ordering but an impossibility: exec replaces the image of the process that calls it, so exec before fork would replace the SHELL itself — the prompt would never return; the fork exists precisely so that the child is the one replaced.',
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
            q: 'Read the path /var/log/syslog aloud, hop by hop, from the root down — name each entry and what it is, and say why the walk never guesses.',
            solution: [
              'Take the path as four names: the leading / is the root itself, then var, then log, then syslog — the walk starts at the root and descends one name at a time.',
              'So, the first hop: from the root, take the var child — /var, the variable data, where programs record what changes as they run.',
              'Now the second: var’s log child — /var/log, the system logging lane, where the running system writes its record.',
              'Check the last name: syslog is a file, not another directory — the descent stops at the entry the path names.',
              'Hence the walk in one line: / → var → log → syslog — the root, its var child, the log child of var, the syslog file; and it never guesses because a path is an itinerary, not a search: the resolver follows it name by name, left to right, with no lookups and no shortcuts.',
            ],
            answer:
              '/var/log/syslog = the root → var → log → syslog: the variable-data directory, its logging lane, the file — one hop per name, from the root down.',
          },
          {
            q: 'Give the eight top directories of the FHS census their honest one-liners, and place three finds: a system log, a user’s personal directory, and a live view of a running process.',
            solution: [
              'Take the census in the order the tree teaches it: /bin the binaries, /etc the configuration, /home the users, /var the variable data.',
              'So, the second half: /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices.',
              'Now place the finds: a system log is variable data a program records — /var/log; a user’s personal directory is a home — /home, where our walker ash lives at /home/ash; a running process viewed as files is the live kernel view — /proc.',
              'Check /tmp and /dev for contrast: /tmp is the scratch — world-writable, often wiped at boot, home of nothing you keep; /dev is the devices — the tree’s strangest leaves, 8.2’s subject.',
              'Hence the legend is complete: eight names, eight jobs, one tree — and every find above is a one-liner, not a memory feat.',
            ],
            answer:
              '/bin binaries · /etc configuration · /home users · /var variable data · /usr bulk · /tmp scratch · /proc live kernel view · /dev devices — the log at /var/log, the user under /home, the process under /proc.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price three modes cold — 755, 644, 700 — as rwx triplets; then walk a 644 file: what may the owner do, what may group, what may other?',
            solution: [
              'Take the price table: r = 4, w = 2, x = 1 — one digit per class, and the classes read user, group, other, left to right.',
              'So, 755: the user digit 7 = 4+2+1 = rwx; the group digit 5 = 4+1 = r-x; the other digit 5 = r-x — rwxr-xr-x, the mode for directories and programs.',
              'Now, 644: 6 = 4+2 = rw-; 4 = r--; 4 = r-- — rw-r--r--, the everyday file.',
              'Take 700: 7 = rwx; 0 = ---; 0 = --- — rwx------, the private directory.',
              'Check the 644 walk class by class: the other class holds r-- — READ ONLY; the group holds r-- — read only; the owner holds rw- — read AND write.',
              'Hence the one-line answer the examination wants: on a 644 file the owner reads and writes, group reads, other reads — and nobody but the owner changes a byte.',
            ],
            answer:
              '755 = rwxr-xr-x; 644 = rw-r--r--; 700 = rwx------ — and on a 644 file the owner reads and writes while group and other read only.',
          },
          {
            q: 'The PATH reads /​usr​/local​/sbin:/​usr​/local​/bin:/​usr​/sbin:/​usr​/bin:/​sbin:/​bin. Where do ls, ifconfig, and useradd resolve? Then price the shadow attack: a fake ls is planted in /usr/local/bin — which program runs when you type ls, and why?',
            solution: [
              'Take the rule first: the PATH is an ordered list, searched left to right, and the FIRST match wins — the walk stops at the first directory that holds the name.',
              'So, ls: /usr/local/sbin — no ls; /usr/local/bin — no ls; /usr/sbin — no ls; /usr/bin — ls. First match: /usr/bin/ls.',
              'Now, ifconfig: /usr/local/sbin — no; /usr/local/bin — no; /usr/sbin — ifconfig. First match: /usr/sbin/ifconfig.',
              'Check useradd: the same admin lane — /usr/sbin/useradd, found at the third directory in the list.',
              'So, the shadow: the fake ls sits in /usr/local/bin, which is searched second — BEFORE /usr/bin — so the fake is the first match, and IT runs; the real /usr/bin/ls is never reached and never misses.',
              'Hence the honesty: the first-match rule is not a convenience, it is the attack surface — whoever controls an EARLIER entry controls the command name; order is the security.',
            ],
            answer:
              'ls → /usr/bin, ifconfig → /usr/sbin, useradd → /usr/sbin; the planted fake in /usr/local/bin runs because it is the first match — it shadows the real /usr/bin/ls.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Trace the shell lever on the line ls *.txt — all six moves of the census, in order, saying what each move does to THIS line.',
            solution: [
              'Take the census: read the line, expand the words, resolve through PATH, fork, exec in the child, wait — six moves, in exactly that order.',
              'So, read: the shell takes ls *.txt from the prompt — nothing has run yet; the line is only in hand.',
              'Now, expand: the star is a glob, and the shell expands it BEFORE running anything — *.txt becomes the names of the matching files in the current directory, so the command, when it runs, sees real filenames and never the star.',
              'So, resolve: the first word — ls — is looked up through the PATH: the local lanes and /usr/sbin hold no ls; /usr/bin does — first match, /usr/bin/ls.',
              'Now, fork: the shell makes a child — chapter 2’s census returns — and the shell itself survives with its variables, its working directory, its history.',
              'So, exec: the CHILD becomes /usr/bin/ls, with the expanded filenames as its arguments; the image replaced is the child’s, never the shell’s.',
              'Check wait: the shell collects the child’s exit status, and only then returns the prompt — the loop closes and the REPL stands ready for the next line.',
              'Hence the trace in one line: read → expand (star to filenames) → resolve (/usr/bin/ls, first match) → fork → exec in the child → wait for the exit status.',
            ],
            answer:
              'read the line; expand *.txt to the matching filenames; resolve ls at /usr/bin (first match); fork the child; exec /usr/bin/ls in the child with the expanded words; wait for the exit status — then the prompt returns.',
            figures: [
              {
                caption:
                  'The six moves drawn for this exact trace: read and expand in the shell (the star becomes filenames before anything runs), the resolve cell walking the ordered PATH to the first match at /usr/bin, the fork that makes the child, the exec that replaces the child — never the shell — and the wait that collects the exit status before the prompt returns.',
                svg: os81ShellReplSvg(),
              },
            ],
          },
          {
            q: 'Why is cd a shell built-in rather than a program in /usr/bin? Answer with the fork/exec census, then walk cd .. from /home/ash/bin three times — where do you land, and what does a fourth cd .. change?',
            solution: [
              'Take the lever: every ordinary command runs by the census — the shell forks a child, the child execs the program, the shell waits; the child is a separate process.',
              'So, the trap for cd: each process carries its own current working directory, and a child cannot change its parent’s working directory. If cd were a program, the child would change ITS directory and then die — the shell’s directory, the one you type at, would never move.',
              'Now, the design answer: the shell executes cd inside its own process — a built-in, no fork, no exec — so the directory that changes is the shell’s own.',
              'So, the walk: from /home/ash/bin, cd .. lands at /home/ash (bin’s parent); a second cd .. lands at /home (ash’s parent); a third lands at / — the root, home’s parent.',
              'Check the fourth: cd .. at the root stays at the root — the root is its own parent, so the walk is total and nothing ever climbs above the tree.',
              'Hence the two censuses meet: the dot-dot rule is why no cd .. ever fails, and the fork/exec rule is why cd must live inside the shell — the built-in is the fork/exec honesty worn as an exception.',
            ],
            answer:
              'cd must run in the shell itself because a forked child could never change the parent shell’s working directory; from /home/ash/bin, cd .. walks /home/ash → /home → /, and the fourth stays at / — the root is its own parent.',
            figures: [
              {
                caption:
                  'The lever with the built-in shortcut marked: for cd, the loop skips fork and exec entirely — the move runs in the shell’s own process, the only place the working directory can be changed — while ordinary commands take the full lane through the child, whose exit status flows back into the wait.',
                svg: os81ShellReplSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 82 — part-os82-a.ts ====================

// ==================== seat 8.2, part a — Devices as Files: the opening + the device-file census ====================
// Figure builders: THE MOUNT GRAFT (8.1’s single tree, redrawn) + THE DEVICE LEDGER (sda / tty / null and the comma) — both used in this part.

function os82MountGraftSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 720 330" role="img" aria-label="The mount graft: a standalone ext4 filesystem on the partition /dev/sdb1 is spliced into the single tree at the mount point /backup by the command mount /dev/sdb1 /backup. One tree, many filesystems — a path like /backup/docs/notes.txt then resolves root, backup, docs, notes, crossing filesystems without changing step." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="360" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">One tree, many filesystems — the mount graft</text>

  <rect x="16" y="44" width="200" height="232" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="116" y="68" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>the ext4 filesystem</text>
  <text x="116" y="84" text-anchor="middle" font-size="12" fill="#334155" ${halo}>on the partition /dev/sdb1</text>
  <text x="116" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>its own root</text>
  <line x1="116" y1="116" x2="66" y2="152" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="116" y1="116" x2="116" y2="152" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="116" y1="116" x2="166" y2="152" stroke="#2563eb" stroke-width="1.2"/>
  <text x="66" y="170" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>docs/</text>
  <text x="116" y="170" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>media/</text>
  <text x="166" y="170" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>notes.txt</text>
  <text x="116" y="252" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>no path from / reaches it yet</text>

  <text x="335" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">the graft command</text>
  <rect x="240" y="124" width="190" height="52" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="335" y="146" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>mount</text>
  <text x="335" y="164" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>/dev/sdb1 /backup</text>
  <line x1="216" y1="150" x2="231" y2="150" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="240,150 231,146 231,154" fill="#7c3aed"/>
  <polyline points="335,176 335,204 584,204" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="590,204 582,200 582,208" fill="#7c3aed"/>

  <rect x="436" y="44" width="268" height="232" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="570" y="68" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>the single tree — one root</text>
  <text x="570" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b" ${halo}>/</text>
  <line x1="570" y1="114" x2="462" y2="132" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="510" y2="132" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="558" y2="132" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="606" y2="132" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="654" y2="132" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="462" y="146" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>bin</text>
  <text x="510" y="146" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>etc</text>
  <text x="558" y="146" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>home</text>
  <text x="606" y="146" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>dev</text>
  <text x="654" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>backup</text>
  <line x1="654" y1="150" x2="654" y2="160" stroke="#7c3aed" stroke-width="1.2"/>
  <rect x="590" y="160" width="104" height="76" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="642" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>grafted root</text>
  <text x="642" y="196" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>docs/</text>
  <text x="642" y="212" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>media/</text>
  <text x="642" y="228" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>notes.txt</text>
  <text x="570" y="254" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>backup was an ordinary directory —</text>
  <text x="570" y="270" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the door the graft was spliced into</text>

  <text x="360" y="300" text-anchor="middle" font-size="12.5" fill="#334155">after the graft, a path like /backup/docs/notes.txt resolves from the root down —</text>
  <text x="360" y="316" text-anchor="middle" font-size="12.5" fill="#1e293b">root → backup (the mount point) → docs → notes — crossing filesystems without changing step</text>
  </g>
</svg>`
}

function os82DeviceLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const col = (x: number, name: string, sub: string, lsline: string, t1: string, t2: string, t3: string, t4: string): string =>
    `<rect x="${x}" y="44" width="228" height="192" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="${x + 114}" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>${name}</text>
  <text x="${x + 114}" y="86" text-anchor="middle" font-size="12" fill="#7c3aed" ${halo}>${sub}</text>
  <text x="${x + 114}" y="108" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${lsline}</text>
  <text x="${x + 114}" y="134" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${t1}</text>
  <text x="${x + 114}" y="152" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${t2}</text>
  <text x="${x + 114}" y="170" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${t3}</text>
  <text x="${x + 114}" y="188" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${t4}</text>`
  return `<svg viewBox="0 0 760 350" role="img" aria-label="The device ledger: three census columns — /dev/sda the block device (leading b, fixed chunks, random access, kernel-buffered, the whole first disk at 8, 0), /dev/tty the character stream (leading c, no size, no going back, the current process’s terminal), /dev/null the sink (1, 3, accepts everything, keeps nothing). The bottom band anatomizes the ls -l line brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1: the letter b names the kind, 8 names the driver family, 1 names the instance — the comma where a size would be is the tell." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The device ledger — three census columns, one tell</text>
  ${col(16, '/dev/sda', 'block device — the leading b', 'brw-rw---- 1 root disk 8, 0', 'fixed-size chunks', 'random access to any block', 'kernel-buffered', 'the whole first disk (8, 0)')}
  ${col(266, '/dev/tty', 'character device — the leading c', 'crw-rw-rw- — a stream, no size', 'a stream of characters', 'no size — reads just read', 'cannot back up and re-read', 'the current process’s terminal')}
  ${col(516, '/dev/null', 'character device — the sink', 'crw-rw-rw- 1 root root 1, 3', 'accepts every byte', 'keeps nothing at all', 'the classic redirect target', 'write succeeds; data gone')}
  <rect x="16" y="252" width="728" height="84" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="380" y="274" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo}>where a regular file shows its byte size, a device shows major, minor — the comma is the tell</text>
  <text x="380" y="302" text-anchor="middle" font-size="13.5" fill="#1e293b" ${halo}>brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1</text>
  <text x="230" y="326" text-anchor="middle" font-size="12" fill="#7c3aed" ${halo}>the letter b names the kind</text>
  <text x="424" y="326" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>8 names the driver</text>
  <text x="580" y="326" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>1 names the instance</text>
  </g>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson81: Lesson = {
  id: 'os-hierarchy-and-shell-lever',
  number: '8.1',
  title: 'The Hierarchy and the Shell Lever',
  concepts: ['the single tree: one root, mount grafts, the drive-letter contrast', 'the path resolution walk: /var/log/syslog read root down', 'the FHS census: bin, etc, home, var, usr, tmp, proc, dev', 'the PATH walk: the first match wins, the shadow attack', 'the permissions trio: r4 w2 x1, the 755/644/700 arithmetic', 'the shell lever: read, expand, resolve, fork, exec, wait'],
  objectives: ['resolve absolute and relative paths with the dot-dot rule', 'recite the FHS one-liners', 'resolve a command through the PATH list and name the shadow risk', 'price a permission mask in octal and per class', 'narrate the shell REPL cycle', 'connect the shell lever to ch.2 fork/exec'],
  prerequisites: ['os-unit-7-completion-review', 'os-a-linux-boots-the-live-tour'],
  sources: ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks81a, ...blocks81b, ...blocks81c],
}

