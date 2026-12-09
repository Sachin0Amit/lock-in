import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.1, part a — The Hierarchy and the Shell Lever ====================
// Figure builders: THE SINGLE TREE (the FHS census) + THE PATH WALK (first match wins) — both used in this part.

function os81SingleTreeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dirs: [string, string, string][] = [
    ['/bin', 'the binaries — the ready-to-run programs', 'the basic commands, in binary form'],
    ['/etc', 'the configuration — the system’s setup files', 'text files — one service, one file'],
    ['/home', 'the users — the personal directories', 'one subtree per regular user — /home/ash'],
    ['/var', 'the variable data — what programs record', 'system logging, caches — /var/log'],
    ['/usr', 'the bulk — most of the user-space system', 'a large second hierarchy — /usr/bin, /usr/sbin'],
    ['/tmp', 'the scratch — small, temporary files', 'world-writable, often wiped at boot'],
    ['/proc', 'the live kernel view — system statistics', 'processes and kernel parameters as files'],
    ['/dev', 'the devices — the device files', 'looks like a file, reaches a driver — 8.2'],
  ]
  const leftCol = dirs
    .slice(0, 4)
    .map(([name, line, note], i) => {
      const y = 136 + i * 74
      return `<line x1="30" y1="${y + 33}" x2="52" y2="${y + 33}" stroke="#d97706" stroke-width="1.4"/>
  <rect x="52" y="${y}" width="316" height="66" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="66" y="${y + 20}" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>
  <text x="66" y="${y + 38}" font-size="10.5" fill="#0f766e" ${halo} ${F}>${line}</text>
  <text x="66" y="${y + 54}" font-size="10" fill="#65a30d" ${F}>${note}</text>`
    })
    .join('\n  ')
  const rightCol = dirs
    .slice(4)
    .map(([name, line, note], i) => {
      const y = 136 + i * 74
      return `<line x1="730" y1="${y + 33}" x2="708" y2="${y + 33}" stroke="#d97706" stroke-width="1.4"/>
  <rect x="392" y="${y}" width="316" height="66" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="406" y="${y + 20}" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>
  <text x="406" y="${y + 38}" font-size="10.5" fill="#0f766e" ${halo} ${F}>${line}</text>
  <text x="406" y="${y + 54}" font-size="10" fill="#65a30d" ${F}>${note}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 584" role="img" aria-label="The single tree: the root directory / at the top, with the eight FHS directories as two columns of branches — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. Two lower bands: mount grafts a filesystem into the tree at a mount point, never a new drive letter — the 8.4 contrast; and path resolution from the root down — /var/log/syslog equals the root, then var, then its log child, then the syslog file." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE SINGLE TREE — ONE ROOT, THE FHS CENSUS</text>

  <rect x="310" y="42" width="140" height="34" rx="8" fill="#16a34a"/>
  <text x="380" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>/ — the root</text>
  <line x1="380" y1="76" x2="380" y2="102" stroke="#16a34a" stroke-width="1.6"/>
  <line x1="30" y1="102" x2="730" y2="102" stroke="#16a34a" stroke-width="1.6"/>
  <line x1="30" y1="102" x2="30" y2="391" stroke="#d97706" stroke-width="1.4"/>
  <line x1="730" y1="102" x2="730" y2="391" stroke="#d97706" stroke-width="1.4"/>

  ${leftCol}
  ${rightCol}

  <rect x="24" y="444" width="712" height="58" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="466" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>MOUNT GRAFTS A FILESYSTEM INTO THE TREE — at a mount point, as a subtree</text>
  <text x="380" y="486" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>a new disk never appears as a new drive letter — one namespace for everything (the 8.4 contrast)</text>

  <rect x="24" y="514" width="712" height="58" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="536" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo} ${F}>PATH RESOLUTION — /var/log/syslog = / → var → log → syslog</text>
  <text x="380" y="556" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>resolved from the root down, one hop per name: the root, its var child, the log child, the syslog file</text>
</svg>`
}

function os81PathWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dirNames = ['/usr/local/sbin', '/usr/local/bin', '/usr/sbin', '/usr/bin', '/sbin', '/bin']
  const dirBoxes = dirNames
    .map((name, i) => {
      const x = 126 + i * 104
      return `<rect x="${x}" y="100" width="98" height="52" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="${x + 49}" y="119" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 49}" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  const walkCells = (y: number, marks: string[]) =>
    marks
      .map((m, i) => {
        const x = 126 + i * 104
        const hit = m.startsWith('*')
        const label = hit ? m.slice(1) : m
        if (hit) {
          return `<rect x="${x}" y="${y}" width="98" height="46" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="${x + 49}" y="${y + 20}" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${F}>${label}</text>
  <text x="${x + 49}" y="${y + 37}" text-anchor="middle" font-size="10" font-weight="700" fill="#ea580c" ${F}>FIRST MATCH</text>`
        }
        const later = m === 'not reached'
        return `<rect x="${x}" y="${y}" width="98" height="46" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.1"${later ? ' stroke-dasharray="4 3"' : ''}/>
  <text x="${x + 49}" y="${y + 28}" text-anchor="middle" font-size="10" fill="${later ? '#0f766e' : '#65a30d'}" ${F}>${label}</text>`
      })
      .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The PATH walk: the ordered list PATH equals /usr/local/sbin, /usr/local/bin, /usr/sbin, /usr/bin, /sbin, /bin, drawn as six numbered directories searched left to right. Below, two resolution traces: ls misses in the first three directories and is found at /usr/bin — the first match; ifconfig is found one lane earlier at /usr/sbin; the later directories are never reached. A red band names the shadow attack: a fake ls planted in /usr/local/bin, searched second, runs instead of the real /usr/bin/ls — the first match wins. A teal band explains the local lanes: /usr/local holds the administrator’s own software, searched before the system’s." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE PATH WALK — THE ORDERED LIST, FIRST MATCH WINS</text>

  <rect x="36" y="36" width="688" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="380" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>PATH = /usr/local/sbin : /usr/local/bin : /usr/sbin : /usr/bin : /sbin : /bin</text>
  <text x="380" y="70" text-anchor="middle" font-size="10" fill="#65a30d" ${F}>the ordered list — searched left to right, colon by colon</text>

  ${dirBoxes}

  <rect x="26" y="168" width="92" height="46" rx="8" fill="#16a34a"/>
  <text x="72" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>ls</text>
  <text x="72" y="205" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>the walk</text>
  ${walkCells(168, ['no ls', 'no ls', 'no ls', '*ls', 'not reached', 'not reached'])}

  <rect x="26" y="226" width="92" height="46" rx="8" fill="#16a34a"/>
  <text x="72" y="247" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>ifconfig</text>
  <text x="72" y="263" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>the walk</text>
  ${walkCells(226, ['no ifconfig', 'no ifconfig', '*ifconfig', 'not reached', 'not reached', 'not reached'])}

  <rect x="36" y="290" width="688" height="64" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="312" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE SHADOW ATTACK — a fake ls planted in /usr/local/bin (searched second) runs INSTEAD of /usr/bin/ls</text>
  <text x="380" y="334" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the first match wins — order is the security; useradd, like ifconfig, resolves at /usr/sbin, the admin lane</text>

  <rect x="36" y="366" width="688" height="48" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${F}>WHY THE LOCAL LANES COME FIRST</text>
  <text x="380" y="402" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>/usr/local is where the administrator’s own software goes — searched before the system’s /usr/bin</text>
</svg>`
}

export const blocks81a: Block[] = [
  { kind: 'heading', text: 'The Practice Pole: The Manager Touched by Hand' },
  {
    kind: 'para',
    text: 'Seven chapters of theory stand behind this page. Chapter 1 walked the boot tour — the firmware loads the bootloader, the bootloader loads the kernel, the kernel starts the first process — and answered the question in its title: an operating system is the manager standing between programs and the machine. Chapters 2 through 5 built the machine room: processes and threads, the scheduler’s queue, synchronization, the deadlock census. Chapter 7 opened the storage drawer — inodes, extents, the ext4 journal and its durability ledger. The theory is built. This chapter is the practice pole: the seat where the manager is touched by hand, on a real Linux system, at the command line.',
  },
  {
    kind: 'para',
    text: 'The pole runs on two engines, and they give this lesson its name. The first is the hierarchy: Linux keeps everything — programs, configuration, logs, the devices themselves, even a live view of the running kernel — in ONE tree with ONE root. There is no second namespace and no drive letters: one root, one tree, everything in it. The second engine is the shell lever: a small program that reads your line, turns the first word into a running process, and hands you back its exit status. The tree is the map; the shell is the lever that moves machinery on the map. Every later lesson in this chapter — the device files of 8.2, the pipes and signals of 8.3, the Windows pole of 8.4 — is walked on this map with this lever.',
  },
  {
    kind: 'para',
    text: 'The earlier chapters return by name, which is the practice pole’s whole method. Chapter 1’s boot tour ended with the kernel handing the machine to user processes; the shell is the user process you actually converse with. Chapter 2’s fork and exec — the process-creation census — return as the shell’s load-bearing move: the shell never becomes your command; it makes a child that does. Chapter 7’s filesystems return as leaves: each ext4 world you met there is grafted into the single tree as a subtree, indistinguishable from any other directory until you look behind the mount. If you own those chapters, this lesson is not new machinery. It is machinery you already own, picked up and held in the hand.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a practice pole at all',
    text: 'Because an abstraction you have only read about is rented, not owned. The GATE and NET examination lines keep this ground alive — the FHS paths and the permissions arithmetic are repeat marks, questions that return year after year in small costume changes — and repeat marks reward exactly the walking this lesson does. And the walks here are our own: the paths we resolve, the modes we price, and the ledgers we trace are this book’s examples, built on the pinned census the next three sections assemble.',
  },
  { kind: 'heading', text: 'The Single Tree' },
  {
    kind: 'para',
    text: 'Start with the shape, because everything else is a consequence of it. The Unix directory hierarchy begins at the root directory, written / — a lone slash, the only entry in the system with no parent. Every other file and directory descends from it. The separator between names is the forward slash (never the backslash), so a path reads as a list of names with slashes between: /usr/lib names the lib child of the usr child of the root. A Windows refugee feels the difference first: a Windows machine offers C: and D:, several small trees, one per drive, while a Linux machine offers exactly one tree, whatever disks live underneath it. Lesson 8.4 prices that contrast properly from the Windows side; here the Unix answer is stated plainly — one namespace, one root, everything in it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The single tree',
    text: 'Linux mounts every filesystem into ONE rooted tree. The root directory / is the top; an absolute path names an entry by walking from the root down; and mount grafts a whole filesystem into the tree at a mount point — an ordinary directory whose contents become the grafted filesystem’s contents. Nothing in user space ever names a disk. User space names paths.',
  },
  {
    kind: 'para',
    text: 'That last sentence carries chapter 7 on its back. The filesystems you met there — the inode tables, the extents, the journal — are each self-contained worlds, and mount is the grafting operation that hides the seams. When you plug in a USB stick, its filesystem does not appear as a second root or a new drive letter; it appears beneath a mount point, and its files become leaves of the one tree like any others. The device is still there — 8.2 will show you exactly where — but the namespace pretends it is not: the map stays a single tree no matter how many filesystems feed it. One tree, many filesystems: the tree is the interface, the mount is the trick that keeps it true.',
  },
  {
    kind: 'para',
    text: 'A path is the tree’s addressing scheme, and the resolver walks it from the top down. When a program — or the library code it calls — meets the absolute path /var/log/syslog, the walk is: start at the root /; take the var child; take its log child; arrive at syslog, the file the path names. Four names, one file, three hops. There is no search and no guesswork: the path IS the itinerary, and the resolver follows it name by name, left to right. The algorithm block states the walk as the resolver runs it — learn it once here, and every path you ever type decodes for free.',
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
    text: 'Read the algorithm once more with the census eye, because the pattern is the pin: an absolute path is resolved from the root down, one hop per name, ending at the last name. The first name after the slash (var) is a child of the root; the last name (syslog) is the entry itself. If the last name names a directory, the walk could continue — /var/log is a perfectly good path, ending one hop early at the logging lane. And if the walk meets a name that does not exist, it stops with the honest error — no such file or directory — which is the resolver’s way of saying the itinerary is well-formed but the destination is not there. The tree never shrugs; it answers.',
  },
  {
    kind: 'para',
    text: 'Two names get special treatment everywhere in the tree: the dot and the dot-dot. A single dot (.) names the current entry — the path . is where you already are, and ./notes names the notes child of it. Two dots (..) name the parent — the directory one level up. Neither is a trick of the cd command; both are ordinary names to the resolver, and both matter most in relative paths — paths that do not begin with /. A relative path is resolved from the current working directory, the directory the process is in right now, rather than from the root. The full dot-dot walk — the climb from a three-deep path up to the root, and the rule that stops the climb there — gets its own section and its own figure below. First, the census: what the tree actually holds.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'root directory', def: 'the directory named / — the single top of the whole filesystem tree; every absolute path begins its descent here.' },
      { term: 'path', def: 'a string of names separated by slashes that names one entry by walking from a starting directory to it.' },
      { term: 'absolute path', def: 'a path that begins with / — it is resolved from the root down, so it names the same entry from anywhere in the tree.' },
      { term: 'relative path', def: 'a path that does not begin with / — it is resolved from the current working directory.' },
      { term: 'mount point', def: 'an ordinary directory where a filesystem is grafted into the single tree; the grafted filesystem’s contents appear beneath it.' },
      { term: 'current working directory', def: 'the directory a process is in right now — each process carries its own, and relative paths resolve against it.' },
    ],
  },
  { kind: 'heading', text: 'The FHS Census' },
  {
    kind: 'para',
    text: 'What lives at the top of the tree? The honest answer is a standard: the Filesystem Hierarchy Standard, the FHS, is the map’s legend — the agreement that gives the top directories their meanings, so that a program, a package, and a person from any distribution can agree on where things are. The census this lesson walks has eight top directories, each with its honest one-liner. Learn the one-liners and the tree stops being a maze; it becomes a filing system you can navigate with your eyes shut. The figure draws the census; the table prints it; the illustration reads it aloud.',
  },
  {
    kind: 'figure',
    caption: 'The single tree. The root directory / at the top, grafted to the eight FHS directories — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices — each with its honest one-liner. The lower bands give the two rules that make the tree work: mount grafts a filesystem in at a mount point (never a new drive letter — the 8.4 contrast), and an absolute path resolves from the root down — /var/log/syslog = root → var → log → syslog.',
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
      'Take /bin and /usr together: /bin the binaries — the ready-to-run programs, most of them in binary form; /usr the bulk — most of the user-space system, a second large hierarchy whose names rhyme with the root’s (/usr/bin, /usr/sbin, /usr/lib), because /usr holds the same kinds of things, just most of them.',
      'So, /etc: the configuration — the system’s setup files kept in text, one service to a file, which is why administrators practically live in this directory.',
      'Now, /home: the users — one personal subtree per regular user; our walker ash lives at /home/ash, and the dot-dot walk later in this lesson climbs exactly that path.',
      'Check /var: the variable data — the record a running system keeps of itself; system logging lives under /var/log, and our resolution walk’s destination, syslog, is one of its files.',
      'Now, /tmp: the scratch — world-writable, often wiped at boot, the shared table nobody owns and nothing survives on; the census line is a warning as much as a description.',
      'Hence the last two, kept honest for their own lessons: /proc the live kernel view — running processes and kernel parameters exposed as browsable files — and /dev the devices — the leaves that look like files but reach drivers, which 8.2 opens.',
    ],
  },
  {
    kind: 'para',
    text: 'Two of the eight deserve a second reading, because the examination likes them. /usr is the bulk: a whole second hierarchy under the root, holding most of the user-space programs and data, with /usr/local reserved for the administrator’s own installed software — the place locally built tools go without touching the distribution’s copies. And /var is the variable data: the running system’s own record — system logging under /var/log, caches, the files programs create and manage as they run. When something misbehaves, /var/log is where the story is written; the census line for /var is not decoration, it is the first place an administrator looks.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the FHS paths',
    text: 'The FHS paths are repeat marks. Where does the system keep the log — /var/log. The configuration — /etc. A user’s personal files — /home. The live view of a running process — /proc. A device you read and write — /dev. Each is a one-line answer once the census is yours, and each one-liner in this section is the exact line the examination wants. Walk the figure once with a finger and the whole question family is retired.',
  },
  { kind: 'heading', text: 'The PATH Resolution Walk: First Match Wins' },
  {
    kind: 'para',
    text: 'Now the second engine, approached through a puzzle you have been meeting without noticing. You type ls and press enter. The shell is just a program — it did not come with ls built in — so how did the word ls become the program /usr/bin/ls? The answer is an environment variable: PATH, an ordered list of directories separated by colons. On the system this lesson walks, it reads /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin. When you name a command with no slash in it, the shell searches that list, left to right, and runs the FIRST directory’s copy it finds. That single rule — first match wins — is the whole mechanism, and everything else in this section is its consequence.',
  },
  {
    kind: 'para',
    text: 'The pinned list deserves a slow read, because its order is a design, not an accident. Six directories. /usr/local/sbin and /usr/local/bin come first — the local lanes, the administrator’s own software. Then /usr/sbin and /usr/bin — the system’s admin lane and user lane. Then /sbin and /bin — the boot-critical basics. The craft commands for working with the list are few and honest, and they live in the algorithm block — including the one-line change that puts a directory at the head of the list, and why that one line is also the shadow attack of this lesson in miniature.',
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
    caption: 'The PATH walk. Top: the ordered list /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin, drawn as six numbered directories searched left to right. Middle: two resolution traces — ls misses in the first three directories and is found at /usr/bin (the first match, orange); ifconfig is found one lane earlier at /usr/sbin; the later directories are never reached. Bottom: the shadow attack named honestly — a fake ls planted in /usr/local/bin runs instead of the real one, because the earlier entry is the first match; and the local lanes explained: /usr/local holds the administrator’s own software, searched before the system’s.',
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
    text: 'Now name the attack, because the rule that finds your commands is the same rule an attacker would use. Suppose a fake ls — a small script, harmless-looking, malicious underneath — is planted in /usr/local/bin, a directory the walk reaches second. You type ls; the shell walks the list; the fake is the first match; the fake runs; the real /usr/bin/ls is never reached and never misses. Nothing was broken into and no password was cracked — the list itself was the vulnerability. This is why administrators treat their PATH as a security document: the first-match rule makes every earlier entry a position of power, and a writable directory early in the list is a loaded one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The shadow attack, priced',
    text: 'The first-match rule has two faces. As convenience, it lets you override a system command by installing your own earlier in the list — the /usr/local lanes exist for exactly that. As attack surface, it lets anyone who can write to an earlier directory replace a command name you trust: the fake ls in /usr/local/bin shadows the real /usr/bin/ls. The honest defenses: know your list (the algorithm block prints it in one line), keep writable directories out of the front of it, and remember that the first match wins — always, and for everyone, including people you did not invite.',
  },
  {
    kind: 'para',
    text: 'Close the section by reading the list’s design intent, because it explains the order you will meet on every Linux machine. The local lanes come first so the administrator’s own software overrides the system’s — /usr/local exists precisely so that locally installed programs win over the distribution’s copies. Then the system lanes, admin before user: /usr/sbin before /usr/bin. Then the boot-critical basics last, /sbin and /bin, where the minimal tools a system needs to come up live. One directory from the census is conspicuously absent from the list: /dev, the devices — you do not run a device, you read it and write it, which is 8.2’s whole point, already visible from the map’s edge. The tree says where everything is; the list says which program runs first. The next section climbs the tree itself.',
  },
]
