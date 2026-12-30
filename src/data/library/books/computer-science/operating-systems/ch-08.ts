import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 8 "The Linux Practice Pole"
 * (whole-chapter 5-of-5: CS RUN 40, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files (a recycle wiped
 * the first wave-1 delivery — the three seats relaunched clean); the
 * pins engine ALL GREEN 23/33 before any prose — OUR OWN FHS census,
 * the PATH resolution walk (ls to /usr/bin, ifconfig to /usr/sbin),
 * the chmod arithmetic (755/644/700), the signal census (2 SIGINT /
 * 9 SIGKILL / 15 SIGTERM / 18 SIGCONT / 19 SIGSTOP), the local IPC
 * census (pipe, FIFO, unix domain socket), the pipeline trace
 * (4,096 bytes, 1 pipe write, 7 matches, the LAST command's exit),
 * the device census (block vs character, major 8 the sd family), and
 * the two-pole ledger (the registry's five HKEY roots against /etc's
 * single tree).
 *
 PROVENANCE: ground = cs-os-hlw3e-ch2-3-8 (Brian Ward, How Linux Works
 * 3e ch.2 hierarchy + ch.3 devices + ch.8 processes, banked extracts)
 * + cs-os-osc10e-ch21 (the Windows 10 pole, banked) + cs-os-hlw3e-
 * ch1-5-6 (the boot-tour extracts).
 * STUDY-NEVER-REPRODUCE absolute: every page table, reference string,
 * trace, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os8.py and closed per-lesson by the Z
 * census (verify-cs-os-ch08.ts).
 */
// ==================== seat 81 — part-os81-a.ts ====================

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
  <rect x="52" y="${y}" width="316" height="66" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="66" y="${y + 20}" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="66" y="${y + 38}" font-size="10.5" fill="#334155" ${halo} ${F}>${line}</text>
  <text x="66" y="${y + 54}" font-size="10" fill="#64748b" ${F}>${note}</text>`
    })
    .join('\n  ')
  const rightCol = dirs
    .slice(4)
    .map(([name, line, note], i) => {
      const y = 136 + i * 74
      return `<line x1="730" y1="${y + 33}" x2="708" y2="${y + 33}" stroke="#d97706" stroke-width="1.4"/>
  <rect x="392" y="${y}" width="316" height="66" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="406" y="${y + 20}" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="406" y="${y + 38}" font-size="10.5" fill="#334155" ${halo} ${F}>${line}</text>
  <text x="406" y="${y + 54}" font-size="10" fill="#64748b" ${F}>${note}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 584" role="img" aria-label="The single tree: the root directory / at the top, with the eight FHS directories as two columns of branches — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. Two lower bands: mount grafts a filesystem into the tree at a mount point, never a new drive letter — the 8.4 contrast; and path resolution from the root down — /var/log/syslog equals the root, then var, then its log child, then the syslog file." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SINGLE TREE — ONE ROOT, THE FHS CENSUS</text>

  <rect x="310" y="42" width="140" height="34" rx="8" fill="#2563eb"/>
  <text x="380" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>/ — the root</text>
  <line x1="380" y1="76" x2="380" y2="102" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="30" y1="102" x2="730" y2="102" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="30" y1="102" x2="30" y2="391" stroke="#d97706" stroke-width="1.4"/>
  <line x1="730" y1="102" x2="730" y2="391" stroke="#d97706" stroke-width="1.4"/>

  ${leftCol}
  ${rightCol}

  <rect x="24" y="444" width="712" height="58" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="466" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>MOUNT GRAFTS A FILESYSTEM INTO THE TREE — at a mount point, as a subtree</text>
  <text x="380" y="486" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>a new disk never appears as a new drive letter — one namespace for everything (the 8.4 contrast)</text>

  <rect x="24" y="514" width="712" height="58" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="536" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo} ${F}>PATH RESOLUTION — /var/log/syslog = / → var → log → syslog</text>
  <text x="380" y="556" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>resolved from the root down, one hop per name: the root, its var child, the log child, the syslog file</text>
</svg>`
}

function os81PathWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dirNames = ['/usr/local/sbin', '/usr/local/bin', '/usr/sbin', '/usr/bin', '/sbin', '/bin']
  const dirBoxes = dirNames
    .map((name, i) => {
      const x = 126 + i * 104
      return `<rect x="${x}" y="100" width="98" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="${x + 49}" y="119" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 49}" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  const walkCells = (y: number, marks: string[]) =>
    marks
      .map((m, i) => {
        const x = 126 + i * 104
        const hit = m.startsWith('*')
        const label = hit ? m.slice(1) : m
        if (hit) {
          return `<rect x="${x}" y="${y}" width="98" height="46" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="${x + 49}" y="${y + 20}" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>${label}</text>
  <text x="${x + 49}" y="${y + 37}" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed" ${F}>FIRST MATCH</text>`
        }
        const later = m === 'not reached'
        return `<rect x="${x}" y="${y}" width="98" height="46" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.1"${later ? ' stroke-dasharray="4 3"' : ''}/>
  <text x="${x + 49}" y="${y + 28}" text-anchor="middle" font-size="10" fill="${later ? '#334155' : '#64748b'}" ${F}>${label}</text>`
      })
      .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The PATH walk: the ordered list PATH equals /usr/local/sbin, /usr/local/bin, /usr/sbin, /usr/bin, /sbin, /bin, drawn as six numbered directories searched left to right. Below, two resolution traces: ls misses in the first three directories and is found at /usr/bin — the first match; ifconfig is found one lane earlier at /usr/sbin; the later directories are never reached. A red band names the shadow attack: a fake ls planted in /usr/local/bin, searched second, runs instead of the real /usr/bin/ls — the first match wins. A teal band explains the local lanes: /usr/local holds the administrator’s own software, searched before the system’s." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE PATH WALK — THE ORDERED LIST, FIRST MATCH WINS</text>

  <rect x="36" y="36" width="688" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>PATH = /usr/local/sbin : /usr/local/bin : /usr/sbin : /usr/bin : /sbin : /bin</text>
  <text x="380" y="70" text-anchor="middle" font-size="10" fill="#64748b" ${F}>the ordered list — searched left to right, colon by colon</text>

  ${dirBoxes}

  <rect x="26" y="168" width="92" height="46" rx="8" fill="#2563eb"/>
  <text x="72" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>ls</text>
  <text x="72" y="205" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>the walk</text>
  ${walkCells(168, ['no ls', 'no ls', 'no ls', '*ls', 'not reached', 'not reached'])}

  <rect x="26" y="226" width="92" height="46" rx="8" fill="#2563eb"/>
  <text x="72" y="247" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>ifconfig</text>
  <text x="72" y="263" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>the walk</text>
  ${walkCells(226, ['no ifconfig', 'no ifconfig', '*ifconfig', 'not reached', 'not reached', 'not reached'])}

  <rect x="36" y="290" width="688" height="64" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="312" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE SHADOW ATTACK — a fake ls planted in /usr/local/bin (searched second) runs INSTEAD of /usr/bin/ls</text>
  <text x="380" y="334" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the first match wins — order is the security; useradd, like ifconfig, resolves at /usr/sbin, the admin lane</text>

  <rect x="36" y="366" width="688" height="48" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>WHY THE LOCAL LANES COME FIRST</text>
  <text x="380" y="402" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>/usr/local is where the administrator’s own software goes — searched before the system’s /usr/bin</text>
</svg>`
}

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

export const blocks82a: Block[] = [
  {
    kind: 'heading',
    text: 'Strange Leaves on the One Tree',
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 left us one tree and a promise at its edge. Picture the tree: one root, and eight honest directories hanging from it, each with its one-liner — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. A path resolves from the root down, one entry at a time: /var/log/syslog is the root, then var, then its log child, then the syslog file. Climbing works the same way. From /home/ash/bin, two hops of .. land on /home and then on /, and .. at the root politely stays the root. The tree looked finished. But one directory got a single census line — and it is the strangest one of the eight. This lesson walks into it.',
  },
  {
    kind: 'para',
    text: '/dev deserves the full walk, because its entries break the tree’s one big rule — that an entry is storage. The entries of /dev look like files. ls lists them with modes, owners and timestamps. The chmod arithmetic of 8.1 — r=4, w=2, x=1 per class, read user, group, other left to right — parses their permission strings exactly as it parses any real file’s. Redirection can target them, cat can read them, a shell script can open them by path. And yet nothing you write to **/dev/null** is stored anywhere, and nothing you read from **/dev/zero** ever sat on a disk. These are the strange leaves of the single tree: entries that keep the file interface while the kernel quietly rewires where the verbs actually go.',
  },
  {
    kind: 'para',
    text: 'The Unix wager, stated once and honored everywhere: same verbs, different nouns. open, read, write, close — the verbs never change. Behind them, the noun may be a disk partition, a terminal, an endless stream of zeros, or a bottomless sink. Theory called this a uniform interface; the practice pole prices it: the whole userland toolkit — cat, redirection, the permission gates, the fork-and-exec machinery of ch.2 — works on hardware because the interface never flinches. One handle, many doors. This lesson walks the strange leaves in order: what a device file is, the two numbers that route its traffic, the one tool honest enough to be dangerous, the graft that wires storage into the tree, and the machinery that keeps /dev itself alive.',
  },
  {
    kind: 'figure',
    caption: 'The graft of 8.1, redrawn, because the strange leaves and the graft are two views of one disk. Left: the ext4 filesystem lives on the partition /dev/sdb1, standing alone with its own root — no path from / reaches it. The command mount /dev/sdb1 /backup splices it into the single tree at /backup, an ordinary directory that becomes the grafted filesystem’s door. One tree, many filesystems. The /dev node names the storage; the graft wires it in.',
    svg: os82MountGraftSvg(),
  },
  {
    kind: 'para',
    text: 'Look closely at the figure before descending, because it holds this lesson’s spine. The partition /dev/sdb1 appears twice in one system, in two completely different roles. In /dev it is a leaf — a device node, a name you can point tools at, served raw. At /backup it is a graft — a mounted filesystem, serving files and directories by path. Same disk, two doors: the device node for whole-disk work (images, benchmarks, partitioning) and the mounted tree for file work. Nothing about the disk changed between the two views. Only the face it showed changed. The Mount and fstab section prices the graft side; the next two sections price the leaf side.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Same verbs, different nouns — with one honest limit',
    text: 'The file interface is a handle, and uniform handles buy the whole toolkit: cat, pipes, redirection, the permission arithmetic. But not every device capability fits read and write — setting a serial line’s transfer parameters is not reading bytes. And some devices get no file at all: network interfaces do not have device files, because the block and character interfaces fit them poorly, and the kernel offers them other interfaces instead. So the claim was never that everything is a file. The claim is this: most things you do with files, you can do with devices — and that is enough to build a practice pole on.',
  },
  {
    kind: 'heading',
    text: 'The Device-File Census',
  },
  {
    kind: 'para',
    text: 'Begin with the definition, because everything later leans on it. A **device file** — also called a **device node** — is an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver, not to disk storage. In five-year-old words: a device file is a door dressed up as a file. You open it the usual way — and behind the door stands a worker, not a box of stored papers. The worker is the **device driver**, the kernel code that actually serves the input and output. The file is a rendezvous: it is the name you open, and the driver is the code that answers. Nothing is stored behind the name. When a process writes to a device node, the kernel bypasses its usual file operations and hands the bytes to the driver the node names — the same bypass, in miniature, that this whole lesson walks.',
  },
  {
    kind: 'para',
    text: 'ls /dev on a running system prints a long list — sda, sda1, null, zero, tty, tty1, and dozens more — and ls -l reads each entry’s kind from the first character of its mode. Four letters do the census: b, c, p, s. A b marks a block device. A c marks a character device. A p marks a pipe. An s marks a socket. This section prices b and c, the two device kinds. The other two letters are road signs for 8.3: the pipe is a stream with another process at the far end instead of a driver — the kernel mechanism behind the shell’s | — and the socket is the unix domain socket of the local IPC census. Even the mode-letter table points forward.',
  },
  {
    kind: 'table',
    caption: 'The four kind letters of an ls -l mode, each with its one-line honesty.',
    head: ['Letter', 'Kind', 'The honest one-liner'],
    rows: [
      ['b', 'block device', 'served in fixed chunks; the size is fixed and easy to index, so processes get random access to any block, kernel-buffered — the disks (/dev/sda)'],
      ['c', 'character device', 'served as a stream of characters; no size, and no way back to re-read what has already passed — the terminals (/dev/tty), the sink (/dev/null)'],
      ['p', 'pipe', 'like a character device, but with another process at the far end of the stream instead of a driver — 8.3’s pipe, wired by the shell’s |'],
      ['s', 'socket', 'a named meeting point for local interprocess communication — the unix domain socket, 8.3’s IPC census'],
    ],
  },
  {
    kind: 'para',
    text: 'A **block device** serves data in fixed chunks, and its virtues follow from that one fact. In five-year-old words: a big box of building blocks, all the same size. Because every block is the same size, you can count them — and you can grab block number ten without touching blocks one through nine. That is random access. The device’s total size is fixed and easy to index, so processes get quick random access to any block in it, with the kernel’s help — and the kernel buffers the traffic, so work you repeat comes back fast. Disks are the canonical family: /dev/sda is the whole first disk, and its partitions are nodes of their own — /dev/sda1, /dev/sda2 — same family, separate entries. When you ask a disk node for a block, you get that block and only that block, in any order you like, as often as you like. The block census in one line: indexed, random-access, buffered.',
  },
  {
    kind: 'para',
    text: 'A **character device** serves a stream. In five-year-old words: hold a garden hose. The water comes one gulp at a time — and once a gulp has gone past, it is gone; you cannot ask the hose to hand it back. You read characters from it or write characters to it, and that is the entire contract. There is no size — a stream is not a container — and once the kernel has passed data along, it cannot back up and re-examine what went by: a stream has no yesterday. Terminals are the canonical family: /dev/tty is the controlling terminal of the current process, a synonym for whichever terminal that process is attached to. Printers directly attached to the machine speak this interface too. And the two most famous character devices in this book are a matched pair of plumbing fixtures: /dev/null, the sink, and /dev/zero, the source that never runs dry — dd will drink from the second one a few sections ahead.',
  },
  {
    kind: 'para',
    text: 'The comma is the tell. Run ls -l in the right directory and a regular file shows its size in bytes where a device file shows two numbers, comma-separated — brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1 sits beside crw-rw-rw- 1 root root 1, 3 Sep 6 08:37 null. Read sda1’s line with machinery you already own. The leading b: a block device. The mode proper, rw-rw----: user reads and writes (4+2=6), group disk reads and writes (6), others nothing (0) — the 8.1 arithmetic, unchanged, on a leaf that stores nothing. Owner root, group disk — the group names who may talk to the disk. And where a size would be, the pair 8, 1: a **major** and a **minor**, the two-number routing that the next section prices in full.',
  },
  {
    kind: 'figure',
    caption: 'The device ledger, drawn as three census columns. /dev/sda is a block device — leading b, fixed chunks, random access to any block, kernel-buffered, the whole first disk at 8, 0. /dev/tty is a character device — a stream with no size and no going back, the current process’s terminal. /dev/null is the sink — 1, 3, accepts everything, keeps nothing. The bottom band anatomizes the full ls -l line for sda1: the letter b names the kind, 8 names the driver family, 1 names the instance — and the comma sits where a regular file’s size would be.',
    svg: os82DeviceLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Try the sink once, with the classic warm-up: echo blah blah > /dev/null. The shell — 8.1’s REPL — forks a child, the child execs echo, and the redirected output is aimed at a file that is not a file. The kernel bypasses its usual file operations, hands the bytes to the driver behind the null node, and that driver accepts them and throws them away. The command succeeds. The data is gone by design. Why would anyone want that? Because a redirection that discards is a first-class need — scripts and daemons constantly have output they cannot use — and the tree answers with a leaf of pure refusal. /dev/null is among the most-used entries in /dev precisely because it promises so little.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read a device census line.',
    steps: [
      'Take the line: brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1. The first character of the mode is b, so the node is a block device — the fixed-chunk, random-access, kernel-buffered kind: a disk, not a stream.',
      'Now the mode proper, rw-rw----, with 8.1’s arithmetic: user rw- (4+2=6), group rw- (6), others --- (0) — permission 660, with the disk group holding the second rw-.',
      'So owner root and the disk group may talk to this node. Everyone else is refused at the same permission gate every file uses — the gate does not care that no storage sits behind the name.',
      'Check the place where a size would be: 8, 1 — major 8, minor 1. The major names the driver family (sd, the SCSI disks); the minor names the instance (partition one of the first disk). The comma is the tell.',
      'Hence the honest summary: sda1 is a rendezvous — open it, and the kernel routes your reads and writes, by those two numbers, to a driver; never to a filesystem.',
    ],
    answer:
      'A block device node (the leading b), permission 660 to root and the disk group; major 8 routes to the sd family’s driver and minor 1 names partition one of the first disk — and the node stores nothing, it forwards.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'device file (device node)',
        def: 'an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver instead of to disk storage — a door, not a storage box',
      },
      {
        term: 'device driver',
        def: 'the kernel code that serves input and output for a class of devices — the worker behind the door; the major number of a node names it',
      },
      {
        term: 'block device',
        def: 'a device served in fixed-size chunks — size fixed and easy to index, quick random access to any block, kernel-buffered; disks are the canonical family (/dev/sda)',
      },
      {
        term: 'character device',
        def: 'a device served as a stream of characters — no size, and no backing up to re-read what has passed; terminals are the canonical family (/dev/tty)',
      },
      {
        term: '/dev/null',
        def: 'the character-device sink — the driver accepts every byte written and throws it away; the classic redirect target for output you do not want',
      },
      {
        term: 'kind letter',
        def: 'the first character of an ls -l mode — b block, c character, p pipe, s socket — the one-glance device census',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two numbers where a size would be — that pair deserves its own census, because it is the entire routing mechanism of the leaf side. What exactly does the 8 name? What does the 1 name? Who reads which number, and in what order? The next section answers with the sd family’s ledger — one small table the kernel consults on every device read and write you will ever make, and one the exam lines ask about year after year.',
  },
]

// ==================== seat 82 — part-os82-b.ts ====================

// ==================== seat 8.2, part b — Devices as Files: major/minor · dd · mount and fstab · udev ====================
// Figure builders: THE MAJOR/MINOR TABLE (the sd family, body figure) + THE UDEV FLOW (hotplug to /dev entry, Illustration 3’s solution figure) — both used in this part.

function os82MajorMinorSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const row = (y: number, node: string, minor: string, names: string): string =>
    `<text x="93" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>${node}</text>
  <text x="205" y="${y}" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>block</text>
  <text x="300" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo}>8</text>
  <text x="380" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706" ${halo}>${minor}</text>
  <text x="552" y="${y}" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>${names}</text>`
  const hop = (x: number, l1: string, l2: string, stroke: string): string =>
    `<rect x="${x}" y="244" width="156" height="40" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.3"/>
  <text x="${x + 78}" y="261" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${l1}</text>
  <text x="${x + 78}" y="277" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${l2}</text>`
  return `<svg viewBox="0 0 720 340" role="img" aria-label="The sd family’s number table: sda block 8 0 the whole first disk; sda1 block 8 1 partition one of the first disk; sda2 block 8 2 partition two of the first disk. The major never moves — 8 is the one sd driver serving every node; the minor counts the instances. Below, the routing of a write to /dev/sda2: the node, then the kernel reads the major 8, then the sd driver takes the request, then the driver reads the minor 2 and serves partition two. Two numbers, two questions: who serves, which one." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="360" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The sd family — one major, many minors</text>
  <rect x="36" y="48" width="648" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="93" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>node in /dev</text>
  <text x="205" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>kind</text>
  <text x="300" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>major</text>
  <text x="380" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>minor</text>
  <text x="552" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>what the minor names</text>
  ${row(95, 'sda', '0', 'the whole first disk')}
  ${row(125, 'sda1', '1', 'partition one of the first disk')}
  ${row(155, 'sda2', '2', 'partition two of the first disk')}
  <rect x="36" y="48" width="648" height="118" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="150" y1="76" x2="150" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="260" y1="76" x2="260" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="340" y1="76" x2="340" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="420" y1="76" x2="420" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="36" y1="106" x2="684" y2="106" stroke="#94a3b8" stroke-width="1"/>
  <line x1="36" y1="136" x2="684" y2="136" stroke="#94a3b8" stroke-width="1"/>
  <line x1="260" y1="174" x2="340" y2="174" stroke="#7c3aed" stroke-width="2"/>
  <line x1="340" y1="174" x2="420" y2="174" stroke="#d97706" stroke-width="2"/>
  <text x="360" y="196" text-anchor="middle" font-size="12.5" fill="#7c3aed" ${halo}>the major never moves — 8 is the one driver (the sd family) serving every node</text>
  <text x="360" y="214" text-anchor="middle" font-size="12.5" fill="#d97706" ${halo}>the minor counts the family’s instances — 0, 1, 2: the disk, then its partitions</text>
  ${hop(16, 'a write lands on', 'the node /dev/sda2', '#2563eb')}
  ${hop(196, 'the kernel reads', 'the major: 8', '#d97706')}
  ${hop(376, 'the sd driver', 'takes the request', '#d97706')}
  ${hop(556, 'the driver reads', 'minor 2 — partition two', '#7c3aed')}
  <line x1="172" y1="264" x2="188" y2="264" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="196,264 188,260.5 188,267.5" fill="#7c3aed"/>
  <line x1="352" y1="264" x2="368" y2="264" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="376,264 368,260.5 368,267.5" fill="#7c3aed"/>
  <line x1="532" y1="264" x2="548" y2="264" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="556,264 548,260.5 548,267.5" fill="#7c3aed"/>
  <text x="360" y="314" text-anchor="middle" font-size="12.5" fill="#334155">two numbers, two questions — who serves (the major), which one (the minor)</text>
  </g>
</svg>`
}

function os82UdevFlowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 320" role="img" aria-label="A hotplug arrival, from event to /dev entry: a USB flash drive is plugged in; the kernel emits a uevent (a captured one for the flash disk sde reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add with the same field shapes); devtmpfs, kernel-side, makes the node at once in memory; udevd, user-side, loads the attributes, parses rules, sets permissions, links. /dev now shows the live entry sde (8, 64) plus the stable by-id symlink — a census of what the kernel actually sees, like /proc." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">A hotplug arrival — from event to /dev entry</text>
  <rect x="16" y="52" width="150" height="88" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.3"/>
  <text x="91" y="74" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>a USB flash drive</text>
  <text x="91" y="90" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>is plugged in —</text>
  <text x="91" y="106" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>hotplug: the kernel</text>
  <text x="91" y="122" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>sees new hardware</text>
  <line x1="166" y1="96" x2="190" y2="96" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="196,96 188,92.5 188,99.5" fill="#7c3aed"/>
  <rect x="196" y="52" width="180" height="88" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="286" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>the kernel emits a uevent</text>
  <text x="286" y="92" text-anchor="middle" font-size="12" fill="#334155" ${halo}>ACTION=change</text>
  <text x="286" y="106" text-anchor="middle" font-size="12" fill="#334155" ${halo}>DEVNAME=sde</text>
  <text x="286" y="120" text-anchor="middle" font-size="12" fill="#334155" ${halo}>MAJOR=8 MINOR=64</text>
  <text x="286" y="134" text-anchor="middle" font-size="12" fill="#334155" ${halo}>SUBSYSTEM=block</text>
  <line x1="376" y1="96" x2="400" y2="96" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="406,96 398,92.5 398,99.5" fill="#7c3aed"/>
  <rect x="406" y="52" width="164" height="88" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="488" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>devtmpfs, kernel-side</text>
  <text x="488" y="92" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>makes the node at once</text>
  <text x="488" y="108" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>in memory — no waiting</text>
  <text x="488" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>for user space</text>
  <line x1="570" y1="96" x2="594" y2="96" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="600,96 592,92.5 592,99.5" fill="#7c3aed"/>
  <rect x="600" y="52" width="144" height="88" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="672" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>udevd, user-side</text>
  <text x="672" y="90" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>loads the attributes,</text>
  <text x="672" y="106" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>parses rules, sets</text>
  <text x="672" y="122" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>permissions, links</text>
  <rect x="16" y="170" width="728" height="66" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="380" y="194" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>/dev now shows the live entry: sde (8, 64), plus the stable symlink /dev/disk/by-id/… → sde</text>
  <text x="380" y="216" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>nothing pre-created this node — /dev is a census of what the kernel actually sees, like /proc</text>
  <text x="380" y="254" text-anchor="middle" font-size="12.5" fill="#d97706">the /dev of old was a static pile — every device that might ever exist, pre-created by MAKEDEV</text>
  <text x="380" y="274" text-anchor="middle" font-size="12.5" fill="#334155">the live tree tracks arrivals with hotplug events — and updates again when devices leave</text>
  </g>
</svg>`
}

export const blocks82b: Block[] = [
  {
    kind: 'heading',
    text: 'The Major-Minor Census',
  },
  {
    kind: 'para',
    text: 'Every device node carries two numbers where the size would be, and they divide the routing labor exactly. The major number names the driver — which kernel code will serve the I/O. The minor number names the instance — which particular device, or which partition, of that driver’s family. In five-year-old words: the major is the family name, the minor is the child’s own name. One number picks the street; the other picks the door. For the sd family — the SCSI disks, a family that swallows SATA disks (they reach the kernel through a translation layer and end up speaking SCSI commands) and USB storage (which speaks the protocol directly) — the major is 8. So /dev/sda is 8, 0: the sd driver, instance zero, the whole first disk. Its partitions follow: /dev/sda1 is 8, 1 and /dev/sda2 is 8, 2 — one driver, three doors, three minors. Similar devices share the major: two hard-disk partitions like sda3 and sdb1 are both served by the same family driver through the same number.',
  },
  {
    kind: 'figure',
    caption: 'The sd family’s number ledger. The major column never moves — 8 names the one sd driver that serves every node in the family — while the minor column counts: 0 the whole first disk (sda), 1 its first partition (sda1), 2 its second (sda2). Below, a write to /dev/sda2 is routed in two hops: the kernel reads the major and dispatches to the sd driver; the driver reads the minor and serves partition two. Two numbers, two questions: who serves, and which one.',
    svg: os82MajorMinorSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the routing once, slowly, because it is a repeat mark on the exam lines. A process writes to /dev/sda2. The kernel reads the node’s major — 8 — and dispatches the request to the sd driver, the code registered against major 8. The driver reads the minor — 2 — and serves the second partition of the first disk. The kernel never asks which disk. That is the driver’s question, answered by the minor. The split of labor is the design: register drivers by number, enumerate instances by number, and a two-number name routes any request in the system to exactly one driver serving exactly one device.',
  },
  {
    kind: 'para',
    text: 'The numbers are visible from more windows than ls. /proc/devices lists every driver family the system currently has drivers for — character devices in one census, block devices in another, each line a number and a name, and the number is the major. In sysfs — the kernel’s information view under /sys — each device’s directory holds a dev file whose contents are the pair: read it for the first disk and it prints 8:0. And the numbers are the one thing you must know to make a node by hand: mknod /dev/sda1 b 8 1 creates a block node named sda1 with major 8 and minor 1. That is the command our ancestors ran after every kernel upgrade that grew new device kinds. On any modern system you never make nodes by hand; the udev section explains who does. But the census is unchanged: two numbers per node, and they are the routing.',
  },
  {
    kind: 'para',
    text: 'The names themselves follow family patterns, and the practice pole keeps the census. sd* is the SCSI-disk family — major 8. sr* are the optical drives, read-only nodes; their write path goes through the generic sg devices. nvme* names solid-state storage on the NVMe interface. The tty family serves terminals. /dev/tty is the controlling terminal of the current process. tty1 is the first virtual console. pts/0 is the first pseudoterminal — a terminal emulated in software, which is what your shell window actually is. And the serial world: ttyS0 is the first serial port, the one Windows calls COM1.',
  },
  {
    kind: 'table',
    caption: 'The device-name census — the families you meet on a running system.',
    head: ['Pattern', 'Kind', 'What it names'],
    rows: [
      ['/dev/sd*', 'block', 'the SCSI-disk family, major 8 — SATA disks arrive through a kernel translator, and USB storage speaks the protocol too'],
      ['/dev/sr*', 'block', 'the optical drives — read-only nodes; writing a disc goes through the generic sg devices instead'],
      ['/dev/nvme*', 'block', 'solid-state storage on the NVMe interface'],
      ['/dev/tty', 'character', 'the controlling terminal of the current process — a synonym for whichever terminal it is attached to'],
      ['/dev/tty1, /dev/pts/0', 'character', 'the first virtual console; the first pseudoterminal — a terminal emulated in software, the shell window'],
      ['/dev/ttyS0', 'character', 'the first serial port — the one Windows names COM1'],
      ['/dev/null', 'character', 'the sink (1, 3) — accepts everything, keeps nothing'],
      ['/dev/zero', 'character', 'the endless zero stream — the source dd drinks from'],
    ],
  },
  {
    kind: 'para',
    text: 'How do you find the name of a device in the first place? The practice pole keeps a census of finders, ranked by honesty. Only the first is reliable. The rest are fallbacks for a system where udev is not available — and even then, the kernel might simply not have a device file for your hardware.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'udevadm — ask udevd itself (udevadm info --name=…): the reliable finder, whenever udev is running',
      '/sys — walk the sysfs information view; the device’s dev file prints its major:minor pair (8:0 for the first disk)',
      'journalctl -k — read the kernel’s own messages about the devices it found at boot',
      'mount — for a disk already visible: the mounted census shows it',
      '/proc/devices — the driver families with their majors; guess the family from the name, then look in /dev for nodes carrying that major',
    ],
  },
  {
    kind: 'heading',
    text: 'The dd Honesty',
  },
  {
    kind: 'para',
    text: 'Here is **dd**, the purest demonstration of the leaf-side census — and the most dangerous thing in this lesson. Its sole function: read from an input file, write to an output file, possibly convert on the way — and never ask what the bytes mean. In five-year-old words: dd is a dump truck. It loads from one pile and dumps onto another. It never looks at the cargo, never asks what it carries, and never knocks on the door first. Its option syntax is a fossil: name=value with an equals sign, no dashes, inherited from an old IBM job-control style. if= names the input, of= the output, bs= the block size, count= the number of blocks, skip= the blocks to jump past in the input. One genuinely useful property for block devices: dd can lift a chunk from the middle of a file or device, ignoring what comes before and after — skip past, then count off.',
  },
  {
    kind: 'para',
    text: 'Our own benign run: dd if=/dev/zero of=pad.dat bs=1k count=4. The input is the zero character device — a stream of zero bytes with no end. The block size: the k abbreviation buys 1,024 bytes — 2¹⁰ — per block (b would buy 512). The count: four blocks, then stop. The arithmetic is honest and small: 4 × 1,024 = 4,096 bytes of zeros in a new file called pad.dat. The count is not decoration. /dev/zero never ends — and without a brake, dd would pour zeros into the target until the disk space or the CPU time gave out. Keep that number in mind, too: 4,096 bytes is the same order of size that 8.3 will push through a pipe.',
  },
  {
    kind: 'para',
    text: 'Now the joke, named so that it can be disarmed. Change one word: dd if=/dev/zero of=/dev/sdz. The tool is unchanged and does exactly what it did before — read the endless zero stream, write it raw to whatever of= names. But of= now names a disk node — the fictional sdz stands for any real disk you were warned about — and the zeros land on the disk raw. No filesystem consulted. No interpretation. No confirmation. No rescue. Every block on the target is overwritten in order until something stops it. That is the entire joke, and it is funny exactly once, on a machine you do not care about. The disarmament is procedural: before you run dd with a device target, run ls -l on the target — the comma tells you it is a device — and say out loud what you are about to erase.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The standing warning',
    text: 'dd is very powerful, and it is very easy to corrupt files and data on a device with one careless target. When you are not sure what a command will do, write the output to a new regular file first — of=pad.dat, never of=a disk node. The brake is count=. The target is whatever of= names. And the tool will not ask you twice, because it does not ask at all.',
  },
  {
    kind: 'para',
    text: 'The honest uses are the joke’s rehabilitations. Padding a file to an exact size — our pad.dat. Making a zeroed image to hand to a virtual machine. Copying a disk whole: if= names the disk node, of= names a regular file, and the image is a byte-for-byte copy. Benchmarking raw device throughput: time a fixed count of blocks and read the honest number. And wiping a truly disposable disk before it leaves your hands — the one case where of= legitimately names a node. Every use is the same move as the joke; only the target’s identity changes. dd is not evil. It is perfectly honest — which is a different and more dangerous thing.',
  },
  {
    kind: 'heading',
    text: 'Mount, fstab, and the Live Ledger',
  },
  {
    kind: 'para',
    text: 'Return to the opening figure, now with commands. **mount** grafts a filesystem onto the single tree at a mount point. In five-year-old words: a rose bush grows in its own pot, and you tie its stem to the big garden tree, so its flowers hang on the tree — the pot is still the pot, but the tree owns the flowers now. The **mount point** is an ordinary directory — mkdir /backup makes the door — and mount /dev/sdb1 /backup walks the leaf-graft duality: the kernel opens the sd-family node (major 8, its own minor), reads the filesystem that lives on that partition — ext4, say, the journaling ground of ch.7 — and splices that filesystem’s root into the tree at /backup. From that moment, path resolution crosses the seam without changing step: /backup/docs/notes.txt resolves root, backup, docs, notes — the 8.1 walk, with the walker never learning that a filesystem boundary was crossed. That is the entire point of the graft: the tree stays one tree.',
  },
  {
    kind: 'para',
    text: '**umount** is the honest exit. umount /backup does two things in the right order: first the buffered writes flush to the device, then the graft comes out of the tree. After it returns, /backup shows its own contents again — the ordinary, presumably empty directory you started with — and the disk is safe to unplug. The flush order is the safety rule. A filesystem that has not been umounted may still hold writes in kernel buffers, and pulling the device out from under them is how data is lost. The practice-pole rule: umount returns, then the disk leaves.',
  },
  {
    kind: 'para',
    text: 'Every graft worth keeping gets a line in the boot ledger. /etc/fstab records what mounts where with what options, and its fields are an exam favorite. Think of it as the address book the machine reads each morning: who lives where, and how to reach them. Our line: /dev/sdb1 /backup ext4 defaults 0 2 — read left to right: the device (what to mount), the mount point (where), the type (what filesystem), the options (with what options), and two maintenance numbers that close the line (the dump frequency and the check order). At boot the system reads the ledger and performs the grafts before user space needs them. The root filesystem mounts first, because everything else hangs from it; the rest follow the ledger.',
  },
  {
    kind: 'para',
    text: 'Now the honesty that bites. Device names are artifacts of discovery order: the kernel assigns sda, sdb, sdc in the order its drivers meet the disks. Suppose the bench has three disks — sda, sdb, sdc — and sdb dies. You pull it so the machine will boot. The kernel re-enumerates, and the former sdc is now sdb, with no sdc at all. An fstab that names /dev/sdb1 directly now points at the wrong disk or at nothing, and the boot aborts into a maintenance shell. The world’s answer: stop naming the disk, start naming the filesystem. Mount by UUID — the filesystem’s own universally unique identifier — or through the Logical Volume Manager’s stable mappings.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Names are not identities',
    text: 'The kernel names disks by encounter order — useful, immediate, and unstable the moment hardware changes. The stable layers name them by content: the UUID that the filesystem itself carries, and the /dev/disk/by-id symlinks that udev builds from a device’s real-world identity — maker, model, serial. An fstab that mounts by UUID survives a dead disk; an fstab that mounts by sdb does not. It is the same lesson the major-minor split taught at smaller scale: numbers for routing, names for humans, identity for neither.',
  },
  {
    kind: 'para',
    text: 'The live view closes the census. /proc/mounts is the kernel’s own ledger of what is mounted right now — not what fstab promised, but what actually holds. Run mount with no arguments and you get the same census from the command side. The two views can disagree, in the honest direction: mount something by hand, not in fstab, and /proc/mounts shows it while fstab does not. And the census composes — /proc/mounts lists the device machinery itself, because /dev is a grafted filesystem too (devtmpfs, the udev section’s kernel half) and /dev/pts is its own dedicated filesystem. The philosophy is 8.1’s /proc lesson generalized: the kernel keeps a live view of the tree it is actually holding, and the configuration files say what we asked for. Trust the live view when they differ.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Graft a filesystem, read the ledger, detach cleanly.',
    steps: [
      'Take the mount point: mkdir /backup — an ordinary directory; the graft needs a door in the tree before anything can be spliced into it.',
      'Now mount: mount /dev/sdb1 /backup — the kernel opens the sd-family node, reads the ext4 filesystem that lives on that partition, and splices its root at /backup; the opening figure becomes real.',
      'Check with a path: /backup/docs/notes.txt resolves root → backup (the mount point) → docs → notes — the walk crosses from the root filesystem into the grafted one without changing step.',
      'Check the ledger: cat /proc/mounts shows the live line for sdb1 at /backup while it holds; mount run bare prints the same census from the command side.',
      'Now detach: umount /backup — the buffered writes flush to the device first, and only then does the graft come out.',
      'Hence the safety rule: the disk may leave the machine only after umount returns; before that, the flush has not happened.',
    ],
    answer:
      'mount grafts at an ordinary directory; /proc/mounts shows the live graft; umount flushes then detaches — the full walk is mkdir, mount, use, umount.',
  },
  {
    kind: 'heading',
    text: 'udev: /dev Becomes a Live View',
  },
  {
    kind: 'para',
    text: 'One question is still open: who makes the leaves? The old answer was a pile. /dev was a static directory of every device that might ever exist — thousands of nodes for hardware your machine would never see — pre-created and shipped. Each system kept a MAKEDEV program in /dev to create groups of devices by hand. A kernel upgrade that added device kinds meant new major and minor assignments, a hunt for an updated MAKEDEV, and running it before the new hardware could work. The pile grew ungainly. A kernel-space replacement, devfs, tried to build /dev from the devices the kernel supported, but its limitations cleared the ground for the pair that won: udev plus devtmpfs.',
  },
  {
    kind: 'para',
    text: 'The design argument is worth stating, because it is a thesis of this whole book. Device-file management is bookkeeping, and bookkeeping does not belong in the kernel: unnecessary kernel complexity is dangerous, because it is exactly where system instability breeds. But the kernel must keep what only the kernel can do — talking to the hardware. And device files are needed early in boot, before user space is running and before any user-space helper could exist to create those files. So here is the tug-of-war: keep it out of the kernel, yet the kernel needs it first. The rope is settled by splitting the job in two — the next paragraph’s business.',
  },
  {
    kind: 'para',
    text: 'The mechanism, walked as a census. When the kernel detects a device at runtime — **hotplug**, say a USB flash drive arriving — it sends a notification event, a **uevent**, to the user-space daemon **udevd** (on modern systems it runs as systemd-udevd, part of the startup machinery). In five-year-old words: the kernel is the shop worker who sees a new box arrive (hotplug) and calls the news out to the whole shop (the uevent). **devtmpfs**, the kernel-side half, is an in-memory filesystem that creates the device files as the kernel needs them, so the nodes exist early without waiting for user space; it notifies udevd of each arrival. udevd, the user-space half, does not create the node — it finishes it: it loads the uevent’s attributes, parses its rules (defaults in /lib/udev/rules.d, overrides in /etc/udev/rules.d), filters and updates the event, and takes actions — setting permissions, adding symbolic links, notifying other processes that a device is available.',
  },
  {
    kind: 'algorithm',
    title: 'The udevd operation, on every uevent',
    lines: [
      {
        code: 'receive the kernel’s uevent for the device',
        note: 'hotplug: the kernel emits it the moment it sees the hardware arrive',
      },
      {
        code: 'load the attributes: ACTION, DEVNAME, DEVPATH, MAJOR, MINOR',
        note: 'a captured one for the flash disk sde reads MAJOR=8, MINOR=64',
      },
      {
        code: 'parse the rules — /lib/udev/rules.d first, then /etc/udev/rules.d',
        note: 'defaults first; the local overrides come last, so they win',
      },
      {
        code: 'filter the event, update it, act on it',
        note: 'set permissions, add the stable by-id symlinks, notify other processes',
      },
    ],
    note: 'The node itself was already made, kernel-side, by devtmpfs — udevd finishes the job in user space.',
  },
  {
    kind: 'para',
    text: 'A real captured uevent shows the kernel’s own words for a flash-disk event: ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block. This particular one is a change to a device — an arrival reads ACTION=add, with the same field shapes. Every field is a census lesson. The action says what happened. DEVNAME says which node the event concerns. MAJOR=8 is the sd family from the last section’s table. MINOR=64 is this family instance. SUBSYSTEM=block names the block world. The rules then do the interesting part. A storage rule imports the device’s stable identity — maker, model, serial — and a later directive adds the stable symlink: SYMLINK+="disk/by-id/…", which is how entries like /dev/disk/by-id/scsi-SATA_WDC…-part1 → ../../sda1 come to exist. Conditionals (== and !=) test; directives (= and +=) act. The renumbering roulette of the fstab section has its healing layer here.',
  },
  {
    kind: 'para',
    text: '**udevadm** is the tool that makes the machinery inspectable. udevadm info --query=all --name=/dev/sda prints the full dossier: the sysfs device path (P:), the node name (N:), the symlinks udevd placed (S:), and the environment extracted by the rules (E:). udevadm monitor watches uevents arrive live — each message printed twice, once as the kernel emitted it (KERNEL) and once as udevd processed it (UDEV), with filters for kernel-only, udev-only, or the full property set, and subsystem filters such as --subsystem-match=scsi. Plug a flash drive in with the monitor running, and you watch this whole section happen in real time. It is also the reliable finder from the naming census: when you need a device’s name, ask udevd.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk a hotplug arrival to its /dev entry.',
    steps: [
      'Take the arrival: a USB flash drive is plugged in — the kernel’s USB subsystem sees new hardware and registers a disk through the storage layer that speaks the SCSI protocol.',
      'Now the kernel speaks: a uevent goes out with the device’s attributes — for the flash disk sde, a captured one reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block (an arrival reads ACTION=add; the fields keep their shapes).',
      'The node exists at once: devtmpfs, kernel-side and in memory, has /dev/sde up with its major and minor — device files are needed early, and the kernel does not wait for user space.',
      'udevd takes over in user space: it loads the attributes, parses its rules, imports the device’s stable identity, sets permissions, and adds the by-id symlink — the node was made kernel-side, and now it is finished.',
      'Hence the live tree: /dev contains sde, and /dev/disk/by-id/… points at it — the entry exists because the device exists.',
      'Check the philosophy: nothing pre-created this node; /dev is a census of what the kernel actually sees — the same live view that /proc keeps, and 8.1’s census of /proc pays off here.',
    ],
    answer:
      'hotplug → uevent → devtmpfs node (kernel-side, at once) → udevd finishes it (rules, permissions, by-id symlink) → /dev/sde exists because the device does; /dev is built at runtime, not pre-piled.',
    figures: [
      {
        caption: 'The hotplug walk of Illustration 3. A USB arrival becomes a uevent (the captured sde event: ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add with the same fields); devtmpfs makes the node kernel-side at once; udevd finishes it in user space. /dev ends up a live view — the philosophy of /proc.',
        svg: os82UdevFlowSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Step back and read what /dev has become. The static pile listed every device that might ever exist. The live tree lists the devices the kernel actually sees, and it changes as hardware comes and goes — entries arrive with hotplug events and leave when devices do. It is the same philosophy as /proc, 8.1’s live kernel view: the kernel does not keep a description of a make-believe machine. It shows you the real one, now. The strange leaves turn out to be a census taken continuously. The final section closes the ledger and points at the processes waiting behind these doors.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'hotplug',
        def: 'the kernel’s detection of a device arriving (or leaving) at runtime — a USB flash drive plugged in is the canonical arrival',
      },
      {
        term: 'uevent',
        def: 'the kernel’s notification event about a device, carried to udevd with attributes such as ACTION, DEVNAME, MAJOR and MINOR',
      },
      {
        term: 'devtmpfs',
        def: 'the kernel-side, in-memory filesystem that creates device nodes as the kernel needs them — early in boot, without waiting for user space',
      },
      {
        term: 'udev (udevd)',
        def: 'the user-space daemon that receives uevents and finishes the nodes — rules, permissions, stable symlinks, notifications; on modern systems it runs as systemd-udevd',
      },
      {
        term: '/dev/disk/by-id',
        def: 'the stable-name layer udev adds — symlinks named from a device’s real identity (maker, model, serial), which survive the kernel’s renumbering by discovery order',
      },
    ],
  },
]

// ==================== seat 82 — part-os82-c.ts ====================

// ==================== seat 8.2, part c — Devices as Files: the close · the quiz · the exercises ====================
// Figure builder: THE DD PIPELINE (zero device → dd → target; the destructive joke crossed out) — used on the dd exercise’s solution figure in this part.

function os82DdPipelineSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const blocks = [260, 284, 308, 332]
    .map(
      (x) => `<rect x="${x}" y="112" width="16" height="16" fill="#e2e8f0" stroke="#d97706" stroke-width="1"/>
  <text x="${x + 8}" y="124" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>0</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The dd pipeline: /dev/zero, a character device supplying an endless stream of zero bytes, feeds dd through if=; dd moves bs-sized blocks — bs=1k, 1,024 bytes each — and stops after count=4, so 4 times 1,024 is 4,096 bytes; the output goes through of= to the target. The benign target pad.dat, a new regular file, receives exactly 4,096 zero bytes. The crossed-out target is the destructive joke: of=/dev/sdz, the endless zero stream written raw onto a real disk — named and disarmed, never on a real disk." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">dd — the byte mover that never asks</text>
  <rect x="16" y="56" width="160" height="96" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="96" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>/dev/zero</text>
  <text x="96" y="98" text-anchor="middle" font-size="12" fill="#334155" ${halo}>character device —</text>
  <text x="96" y="114" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>an endless stream</text>
  <text x="96" y="130" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>of zero bytes</text>
  <line x1="176" y1="104" x2="200" y2="104" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="206,104 198,100.5 198,107.5" fill="#7c3aed"/>
  <text x="191" y="92" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>if=</text>
  <rect x="206" y="44" width="200" height="120" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="306" y="66" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>dd</text>
  <text x="306" y="84" text-anchor="middle" font-size="12" fill="#334155" ${halo}>bs=1k — 1,024 bytes a block</text>
  <text x="306" y="100" text-anchor="middle" font-size="12" fill="#334155" ${halo}>count=4 — stop after four</text>
  ${blocks}
  <text x="306" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo}>4 × 1,024 = 4,096 bytes</text>
  <line x1="406" y1="104" x2="430" y2="104" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="436,104 428,100.5 428,107.5" fill="#7c3aed"/>
  <text x="421" y="92" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>of=</text>
  <rect x="436" y="52" width="308" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="590" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>of=pad.dat — a new regular file</text>
  <text x="590" y="92" text-anchor="middle" font-size="12" fill="#334155" ${halo}>exactly 4,096 zero bytes land — the honest use</text>
  <rect x="436" y="124" width="308" height="64" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
  <text x="590" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626" ${halo}>of=/dev/sdz — the destructive joke</text>
  <text x="590" y="162" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>the endless zero stream, raw onto a real disk</text>
  <text x="590" y="180" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>named and disarmed — never on a real disk</text>
  <line x1="444" y1="130" x2="736" y2="182" stroke="#dc2626" stroke-width="2" opacity="0.45"/>
  <rect x="16" y="208" width="728" height="76" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="380" y="232" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>dd reads from if= and writes to of=, block after block, with no interpretation at all —</text>
  <text x="380" y="254" text-anchor="middle" font-size="12.5" fill="#7c3aed" ${halo}>the brake is count=, the target is whatever of= names — and the tool asks nothing</text>
  <text x="380" y="276" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>skip= jumps blocks in the input — dd can lift a chunk from the middle of a device</text>
  </g>
</svg>`
}

export const blocks82c: Block[] = [
  {
    kind: 'heading',
    text: 'Close: Honest Machinery and Repeat Marks',
  },
  {
    kind: 'para',
    text: 'Walk the ledger once more, end to end. A device file is an entry in /dev that looks like a file but routes every read and write to a driver. Block devices serve fixed chunks with random access and buffering (/dev/sda); character devices serve streams with no size and no yesterday (/dev/tty, /dev/null). The node carries a major and a minor where a size would be — major 8 for the sd family, the minor counting instances and partitions, sda1 at 1 and sda2 at 2 — and the comma in ls -l is the tell. dd moves bytes between nodes without asking what they mean — the honest tool whose brake is count= and whose joke is of=/dev/sdz, named and disarmed. mount grafts a filesystem into the single tree at an ordinary directory; /etc/fstab records what mounts where with what options; umount flushes before it detaches; /proc/mounts keeps the live view. And /dev itself is built at runtime from the devices the kernel actually sees — devtmpfs makes the nodes kernel-side, udevd finishes them in user space, and the live tree keeps the same philosophy as /proc.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE and UGC NET lines are live for this seat, and two marks repeat year after year. First, block versus character: the leading letter of the mode, then the honest description — indexed random access into buffered chunks earns b; a stream you cannot step back in earns c. Second, the major-minor split: the major names the driver family, the minor names the instance or partition, and sda1 and sda2 differ in minor only. Close behind: the fstab field order (device, mount point, type, options, then the two maintenance numbers), the mount-umount-flush trio, /proc/mounts as the live ledger, and dd’s if-of-bs-count vocabulary. If an exam question shows you a comma where a size should be, it is asking one small question: which number is which?',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Repeat marks for the exam lines',
    text: 'The comma where the size would be, and the letter before the mode — those two marks carry most of this seat’s exam weight. The pair 8, 1 is not a size and not an inode: it is driver 8 (the sd family), instance 1 (partition one of the first disk). A block device is random-access and buffered; a character device is a stream with no size and no re-reading. umount flushes before detaching. /proc/mounts is live; /etc/fstab is a promise. udev builds /dev from what the kernel sees, not from what might exist — the same live-view philosophy as /proc.',
  },
  {
    kind: 'para',
    text: 'The deeper reading is about honesty, and it is why this chapter opened with devices at all. Every piece of machinery here is exactly what it claims: /dev/null really discards, dd really does not ask, umount really flushes, /dev really is what the kernel sees. The single tree stays single because every participant keeps its promises. And the strange leaves turn out to be the most honest part of the tree — they never pretend to be warehouses. They are doors, and they say so. That is also why the joke works: dd if=/dev/zero of=/dev/sdz is not a trap. It is the truth about dd, told at your expense. Disarm it the way you disarm any truth: by knowing it cold.',
  },
  {
    kind: 'para',
    text: 'The practice pole continues. Lesson 8.3 turns from the doors to the processes holding them: signals — the kernel’s interrupt lines to user space, from the catchable Ctrl-C interrupt to the uncatchable kill — and the local IPC census, where the p of the mode-letter table returns as the pipe behind the shell’s |, alongside the FIFO that names a pipe and the unix domain socket. The 4,096 zero bytes of our pad file will flow again there, through a kernel buffer between two forked children. And 8.4 raises the other pole: Windows prices the same manager problems with drive letters against our single tree, and a central registry against our scattered text files in /etc. Two disciplined answers to the same questions — which is exactly what a comparison is for.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'An ls -l line for a partition reads: brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1. What is the 8, 1 doing in the place where a regular file shows its size?',
        options: [
          'It is the file’s size — 8 blocks of 1 KB each, printed with a comma for the block count',
          'It is the inode number followed by the link count — how the kernel bookkeeps the entry',
          'It is the device’s bus address — PCI slot 8, function 1 — where the disk physically sits',
          'It is the major and minor device numbers: 8 names the driver family (sd), 1 names the instance (partition one of the first disk)',
          'It is the permission pair — 8 for the owning user’s bits and 1 for the disk group’s bits',
        ],
        answer: 3,
        explain:
          'The correct choice is the one that reads 8, 1 as the major and minor device numbers. A regular file prints its byte size there. A device node prints the pair that routes I/O instead: major 8 names the driver family — sd, the SCSI disks — and minor 1 names the instance, partition one of the first disk. The size reading fails because no size is ever printed there: character devices have no size at all, and the comma — not a unit — is the giveaway. The inode-and-link-count reading fails because the link count is the lone 1 just left of root in the same line, and the inode number never appears in ls -l output. The bus-address reading fails because hardware addresses belong to the kernel’s sysfs paths (the /sys view), not to a directory listing. The permission-pair reading fails because permissions are the mode string itself — brw-rw----, which 8.1’s r=4, w=2, x=1 arithmetic reads as 660 — not the numbers after it.',
      },
      {
        q: '/dev/sda is classified as a block device. What earns it that classification?',
        options: [
          'It is served in fixed-size chunks, its size is fixed and easy to index, so processes get random access to any block — and the kernel buffers it',
          'It can only be read as a stream of characters, one after another, with no way back to what has already passed',
          'It lives under /dev rather than under /sys, so the kernel treats it as storage',
          'It carries a minor number but no major number, unlike a character device',
          'It was created by udev rather than by hand with mknod, which makes it a block node',
        ],
        answer: 0,
        explain:
          'The correct choice is the fixed-chunks one. A block device is addressed in blocks. Its total size is fixed and easy to index, so the kernel gives processes quick random access to any block, and the traffic is buffered. Disks are the canonical family — /dev/sda is the whole first disk. The stream reading is the character device’s story — that is /dev/tty or /dev/null, which have no size and cannot back up to re-read what has passed. The /dev-versus-/sys reading confuses two views of one device: /dev holds the nodes you use, /sys the information you read, and both block and character devices appear in /dev. The no-major reading fails because every device node carries both a major and a minor — the major names the driver, the minor the instance. The udev-versus-mknod reading fails because who created the node has nothing to do with its kind: udev and devtmpfs create block and character nodes alike, and mknod makes either with a b or a c.',
      },
      {
        q: 'The nodes /dev/sda1 and /dev/sda2 differ in exactly one of the two numbers the kernel uses to route I/O to them. Which statement is true?',
        options: [
          'They differ in the major: each partition is served by its own driver',
          'They differ in both: each partition gets a fresh major and a fresh minor',
          'They differ in the major: 8 serves partition one, and a new major serves partition two',
          'They differ in neither: the two partitions share one node and differ only in their names',
          'They differ in the minor: both share major 8 — one sd driver — and the minor tells it which partition, 1 or 2',
        ],
        answer: 4,
        explain:
          'The correct choice is the minor reading. The whole sd family shares major 8 — that number names the one driver that serves every SCSI-speaking disk on the system. The minor distinguishes the instances: sda1 is 8, 1 and sda2 is 8, 2, and the whole first disk sda is 8, 0. The own-driver-per-partition reading fails because the major names a driver family, not a partition: one sd driver serves them all, which is precisely the point of the split. The fresh-major-and-minor reading fails for the same reason — a new major would mean a different driver, and no per-partition driver exists. The 8-then-a-new-major reading fails because the major never moves within a family; the kernel does not hand out majors per partition. The shared-node reading fails because each partition has its own node with its own pair — ls -l lists sda1 and sda2 as separate entries with separate numbers.',
      },
      {
        q: 'What did udev actually change about /dev, compared with the old static pile?',
        options: [
          'It moved the device files from /dev into /sys, so the kernel could reach them faster',
          'It took device I/O out of the kernel: udevd now serves the reads and writes itself, in user space',
          'It made /dev a live view — entries are built at runtime from the devices the kernel actually sees, arriving with hotplug events',
          'It turned every device into a character device, because hotplug events arrive as streams',
          'It abolished the major and minor numbers, replacing them with device names alone',
        ],
        answer: 2,
        explain:
          'The correct choice is the live-view one. The /dev of old was a static pile, pre-created by MAKEDEV — every device that might ever exist, whether or not the machine had it. With udev, and devtmpfs on the kernel side, /dev is built dynamically at runtime from the devices the kernel actually sees. A hotplug arrival becomes a uevent, the entry appears, and /dev becomes the same kind of live census that /proc is for processes. The moved-to-/sys reading fails because the two views coexist: /dev holds the nodes you use, /sys the information you read. The user-space-I/O reading fails because udevd never serves device reads and writes — drivers stay in the kernel; udevd manages the entries, their permissions and their stable symlinks. The all-character reading fails because block-or-character is a property of the device, not of how its node was created — disks stay block devices. The abolished-numbers reading fails because the major/minor pair is exactly what udevd stamps into the nodes it handles; the numbers route I/O and remain.',
      },
      {
        q: 'Why is dd if=/dev/zero of=/dev/sdz called the classic destructive joke?',
        options: [
          'Because /dev/zero never ends, so the command hangs forever and eats CPU until someone intervenes',
          'Because dd moves bytes without ever asking what they mean — an endless stream of zeros lands raw on whatever of= names',
          'Because dd writes to the terminal by default, so the zeros flood the screen instead of a disk',
          'Because /dev/sdz is a character device and rejects raw writes from a block tool like dd',
          'Because dd asks for confirmation, and the joke is that users always mistype the target name',
        ],
        answer: 1,
        explain:
          'The correct choice is the no-questions one. dd’s whole design is honest byte-moving: read from if=, write to of=, block after block, with no interpretation and no confirmation. /dev/zero supplies an endless stream of zero bytes. Pointed at a real disk’s node, dd overwrites it raw — hence the joke’s target name, sdz, the disk you were warned about, and hence the standing rule: never on a real disk. The hangs-forever reading fails because the danger is not a hang — count= bounds the copy and the destruction still completes; without a count the waste is real but incidental. The floods-the-terminal reading fails because dd’s default output is the standard output, and here of= names the target explicitly, so nothing reaches the screen. The character-device rejection reading fails twice over: a disk node is a block device, and character devices accept writes fine — /dev/null accepts everything. The confirmation reading fails because dd never asks — that is exactly its honesty: no prompt, no rescue, no interpretation.',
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
            q: 'The census read. Take the line: crw-rw-rw- 1 root root 1, 3 Sep 6 08:37 null. Classify the entry, name the two numbers, and say what happens to bytes written to it.',
            solution: [
              'Take the first character of the mode: c — the node is a character device, the stream kind: no size, and no way back to re-read what has passed.',
              'Now read the mode with 8.1’s arithmetic: rw- for user (4+2=6), rw- for group (6), rw- for others (6) — permission 666, the wide-open sink, owner root and group root.',
              'Check the place where a size would be: 1, 3 — major 1, minor 3. The major routes to the driver family that serves this node; the minor picks out this instance, the null device.',
              'So write to it — a redirected line like echo cleanup done > /dev/null hands the bytes to that driver, with the kernel bypassing its usual file operations.',
              'Hence the result: the driver accepts every byte and throws it away; the write succeeds and the data is gone — the sink by design.',
            ],
            answer:
              'A character device (the leading c), permission 666, major 1 with minor 3 — the null sink: writes succeed and the bytes are discarded.',
          },
          {
            q: 'Classify each entry and defend the classification in one clause: /dev/sda, /dev/tty, /dev/zero.',
            solution: [
              'Take /dev/sda: a disk — the fixed-chunk, random-access, kernel-buffered kind — so a block device, and its partitions sda1 and sda2 are nodes of their own in the same family, major 8.',
              'Now /dev/tty: a terminal — the stream kind, characters in and out, no size, no re-reading — so a character device; specifically the controlling terminal of the current process.',
              'Check /dev/zero: an endless supply of zero bytes on demand — a stream with no size, so a character device, the source that dd drinks from.',
              'Hence the one-line rule: if the honest description is random access into indexed chunks, it is a block device; if it is a stream you cannot step back in, it is a character device.',
            ],
            answer:
              '/dev/sda is a block device (fixed chunks, random access, buffered); /dev/tty and /dev/zero are character devices (streams: the controlling terminal; the endless zeros).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The sd family on the lab bench: /dev/sda is 8, 0; /dev/sda1 is 8, 1; /dev/sda2 is 8, 2. A write is aimed at /dev/sda2. Walk the routing, and say which number sda1 and sda2 differ in — and what each number names.',
            solution: [
              'Take the target’s pair: sda2 carries major 8, minor 2 — the same family as its parent disk and its sibling partition.',
              'So the kernel reads the major first: 8 — the sd (SCSI-disk) family, the one driver that serves every node whose major is 8.',
              'Now the dispatch lands in that driver, which reads the minor: 2 — the second partition of the first disk.',
              'Check the sibling: sda1 carries 8, 1 — same major, minor 1 — so the two partitions differ in minor only: 1 versus 2.',
              'Hence the split of labor: the major answers who serves (the driver), the minor answers which one (the instance or partition) — two numbers, two questions.',
            ],
            answer:
              'The kernel dispatches on major 8 to the sd driver; the driver sorts on minor — sda1 is minor 1, sda2 is minor 2; the partitions differ in minor only, because the major names the driver and the minor names the instance.',
          },
          {
            q: 'Our padding run: dd if=/dev/zero of=pad.dat bs=1k count=4. How many bytes land in pad.dat, why does the copy stop at all, and what does the same command become if of= names a disk node?',
            solution: [
              'Take the block size: bs=1k — the k abbreviation buys 1,024 bytes per block (b would buy 512).',
              'So the arithmetic is fixed: four blocks of 1,024 bytes each — 4 × 1,024 = 4,096 bytes of zeros.',
              'Now the brake: /dev/zero is a character device whose stream never ends, so count=4 is what stops the copy — without it, dd would pour zeros into the target until the disk space or the CPU time gave out.',
              'Check the target: of=pad.dat names a regular file, so the 4,096 zero bytes land in a new file — the honest use (padding, zeroed images, raw benchmarks).',
              'Hence the danger: change of= to a disk node — the joke’s of=/dev/sdz — and the same honest byte-mover writes those zeros raw onto the disk, with no interpretation, no confirmation and no rescue.',
              'So the standing rule: name the joke to disarm it — check the node with ls -l (the comma tells you it is a device) before you let of= anywhere near one.',
            ],
            answer:
              '4,096 bytes (4 × 1,024); count= is the brake on an endless stream; aimed at a disk node, the same command is the destructive joke — never on a real disk.',
            figures: [
              {
                caption: 'The dd pipeline of this exercise: /dev/zero supplies an endless zero stream; dd moves bs-sized blocks, count of them, from if= to of= without interpretation. The benign target pad.dat receives exactly 4,096 bytes; the crossed-out target is the joke’s disk node — named, and refused.',
                svg: os82DdPipelineSvg(),
              },
            ],
          },
          {
            q: 'The boot ledger. An fstab line reads: /dev/sdb1 /backup ext4 defaults 0 2. Name the six fields in order, then walk what happens from boot to a clean detach.',
            solution: [
              'Take the line field by field: the device (/dev/sdb1 — what to mount), the mount point (/backup — where), the type (ext4 — what filesystem), the options (defaults — with what options), and two maintenance numbers closing the line (the dump frequency and the check order).',
              'So at boot the system reads the ledger and grafts the filesystem that lives on sdb1 into the single tree at /backup — an ordinary directory becomes the grafted filesystem’s door, and the root filesystem mounted first because everything hangs from it.',
              'Now check a path: /backup/docs/notes.txt resolves root → backup (the mount point) → docs → notes — the walk crosses the filesystem boundary without changing step.',
              'Then the live view: while it holds, cat /proc/mounts shows the sdb1 line — the kernel’s own census of the graft (mount run bare prints the same from the command side).',
              'Now the detach: umount /backup — the buffered writes flush to the device first, and only then does the graft come out.',
              'Hence the safety rule: the disk may leave the machine only after umount returns; before that, the flush has not happened.',
            ],
            answer:
              'Fields: device, mount point, type, options, then the two maintenance numbers; boot grafts sdb1’s filesystem at /backup; umount /backup flushes the buffers, then detaches — and only then may the disk leave.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design question. Why did /dev move from MAKEDEV’s static pile to the udev-plus-devtmpfs pair? Walk a USB flash drive’s arrival through the new machinery, and name the boot-time problem that forced the split.',
            solution: [
              'Take the old world: /dev was a static pile — every device that might ever exist, pre-created by MAKEDEV and refreshed by hand at every kernel upgrade that added device kinds.',
              'So two pressures built: the pile grew ungainly (nodes for hardware the machine never had), and keeping the work in the kernel would add dangerous complexity — unnecessary kernel code is where instability breeds.',
              'Now the natural answer — do it all in user space — stumbles on boot: device files are needed early, before user space is running, so a pure user-space daemon cannot create the very nodes the boot needs.',
              'Hence the split: devtmpfs (kernel-side, in memory) creates the nodes as the kernel finds the devices; udevd (user-side, running as systemd-udevd on modern systems) receives each uevent, applies its rules, sets permissions, adds the stable by-id symlinks, and notifies other processes.',
              'Check it on a live arrival: plug in the flash drive → the kernel sees it and emits a uevent (a captured one for the flash disk sde reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add) → devtmpfs has the node up at once → udevd finishes it.',
              'Hence the philosophy lands: /dev becomes a live view of what the kernel actually sees — the same census of the present that /proc keeps — and the stable by-id layer heals the renumbering roulette that discovery-order naming inflicts.',
            ],
            answer:
              'The static pile could not scale, and kernel-side management was dangerous — but pure user-space management could not boot. So devtmpfs makes the nodes kernel-side and udevd finishes them user-side; /dev ends up a live view built from hotplug events.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 83 — part-os83-a.ts ====================

// ==================== seat 8.3, part a — Signals and the Local IPC Census: the opening + the signal census ====================
// Figure builder: THE SIGNAL LEDGER (used in this part; self-contained, no cross-file imports).

function os83SignalLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cards: { n: string; name: string; l1: string; l2: string; def: string; tag: string; red: boolean }[] = [
    { n: '2', name: 'SIGINT', l1: 'the Ctrl-C interrupt', l2: 'the terminal’s ask', def: 'default: terminate', tag: 'catchable', red: false },
    { n: '9', name: 'SIGKILL', l1: 'the uncatchable kill', l2: 'the OS’s last word', def: 'no handler is consulted', tag: 'uncatchable', red: true },
    { n: '15', name: 'SIGTERM', l1: 'the polite default', l2: 'of kill(1)', def: 'default: terminate', tag: 'catchable', red: false },
    { n: '18', name: 'SIGCONT', l1: 'resume the stopped', l2: 'half of the pair', def: 'default: continue', tag: 'catchable', red: false },
    { n: '19', name: 'SIGSTOP', l1: 'stop the running', l2: 'the other half', def: 'default: stop', tag: 'uncatchable', red: true },
  ]
  const cardSvg = cards
    .map((c, i) => {
      const x = 24 + i * 146
      const cx = x + 68
      const edge = c.red ? '#dc2626' : '#2563eb'
      return `<rect x="${x}" y="44" width="136" height="200" rx="10" fill="#e2e8f0" stroke="${edge}" stroke-width="1.6"/>
  <rect x="${cx - 26}" y="58" width="52" height="34" rx="8" fill="${edge}"/>
  <text x="${cx}" y="81" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff" ${F}>${c.n}</text>
  <text x="${cx}" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${c.name}</text>
  <text x="${cx}" y="132" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${c.l1}</text>
  <text x="${cx}" y="147" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${c.l2}</text>
  <line x1="${x + 16}" y1="158" x2="${x + 120}" y2="158" stroke="#94a3b8" stroke-width="1"/>
  <rect x="${cx - 52}" y="168" width="104" height="22" rx="11" fill="${edge}"/>
  <text x="${cx}" y="183" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${c.tag}</text>
  <text x="${cx}" y="206" text-anchor="middle" font-size="10" fill="#334155" ${halo} ${F}>${c.def}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 366" role="img" aria-label="The signal ledger: five cards. 2 SIGINT, the Ctrl-C interrupt, the terminal’s ask, catchable, default terminate. 9 SIGKILL, the uncatchable kill, the operating system’s last word, uncatchable, no handler is consulted. 15 SIGTERM, the polite default of kill(1), catchable, default terminate. 18 SIGCONT, resume the stopped, catchable, default continue. 19 SIGSTOP, stop the running, uncatchable, default stop. A bottom strip: the keyboard kin — Ctrl-C sends 2, Ctrl-Z sends SIGTSTP the catchable cousin of 19; the terminal asks through the catchable cousins while the kernel’s own 9 and 19 never ask, they act; kill(1) with no number sends 15, the polite ask a process may catch, answer, and then exit." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SIGNAL LEDGER — FIVE NUMBERS TO KNOW COLD</text>
  ${cardSvg}
  <rect x="24" y="262" width="712" height="88" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="380" y="284" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>the keyboard kin — Ctrl-C sends 2; Ctrl-Z sends SIGTSTP, the catchable cousin of 19</text>
  <text x="380" y="306" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the terminal ASKS through the catchable cousins; the kernel’s own 9 and 19 never ask — they act</text>
  <text x="380" y="328" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>kill(1) with no number sends 15 — the polite ask a process may catch, answer, and then exit</text>
</svg>`
}

export const blocks83a: Block[] = [
  { kind: 'heading', text: 'The Userland Faces of the Same Machinery' },
  {
    kind: 'para',
    text: 'Chapter 2 built the process from the kernel side. Remember the three steps? fork() copies a running program. exec() swaps the copy for a new program. wait() picks up the small integer exit status the process leaves behind — like picking up the note a friend leaves on your desk. Chapter 2 also named the wall that follows every process around. Separate address spaces mean separate rooms. One process cannot read another’s memory. It cannot call another’s code. It cannot even knock politely to say it exists. But some messages must cross that wall. The channels that do it are the **inter-process communication** families — **IPC** for short. The theory priced them as kernel machinery: buffers, descriptors, delivery paths. This lesson touches each one with your own hands.',
  },
  {
    kind: 'para',
    text: 'Here is the happy secret: on Linux you already drive this machinery every day. Type the vertical bar between two commands, and the shell wires them through a **pipe** — one of the IPC families. Press Ctrl-C, and your finger asks the kernel to deliver a **signal** to the **foreground process** — the process holding your keyboard right now. The shell’s pipeline and the terminal’s interrupt are the userland faces of exactly the machinery the theory built. Same kernel, same descriptors, same delivery paths — one keystroke each. When chapter 2 said the kernel owns the process table and the interrupts, this lesson is what that ownership feels like from your chair.',
  },
  {
    kind: 'para',
    text: 'Our method is the one this book trusts whenever the list gets long: a **census**. We count the things. We name each one. We keep the count. Lesson 8.1 counted the FHS directories and walked the shell lever — the REPL that reads a line, expands the words, resolves the command through PATH, forks, execs and waits. Lesson 8.2 counted the device files and found a filesystem pretending to be a hardware map. This lesson takes two censuses of its own. The signal census counts the numbers that matter: which interrupts exist, what each one may do to a process, and which of them cannot be refused. The local IPC census counts the channels that matter: the three families that carry bytes between processes on one machine, with no network in sight.',
  },
  {
    kind: 'para',
    text: 'Between the two big censuses sits a smaller one that the examinations love: the **disposition** census — the four answers a process can give when a signal arrives, and the two signals that accept none of them. We will take them in order. And we will price every walk ourselves: our own kill walk on a pid we invented, our own pipeline trace with byte counts attached, our own choice walks for the IPC families. Nothing in this lesson is a transcript of a manual page. It is the census method used on a live system — the way the practice pole has worked since the first lesson of this chapter.',
  },
  {
    kind: 'para',
    text: 'Two little scenes will carry the whole lesson, and it is worth naming them before they arrive. Scene one: you type cat data.txt | grep -c word and press enter. The shell builds a small machine out of two forks, two execs and one pipe — and the machine runs itself. Scene two: something has run too long, and your hand falls on Ctrl-C. The terminal asks the kernel to interrupt a process on your behalf. Everything that follows is one of those two scenes, slowed down until every step is visible. The signal census and the disposition census explain scene two. The local IPC census and the pipeline trace explain scene one. Can you guess which scene we slow down first?',
  },
  {
    kind: 'para',
    text: 'A set of home pictures will keep the two halves of the lesson straight. The signal is the doorbell. It interrupts whatever you are doing, it carries almost no news, and the householder may ignore it — unless it is the kernel’s own bell, which cannot be ignored. The pipe is the mail slot: a one-way channel that carries notes, in order, for as long as both houses stand. The FIFO is a mail slot with a street address that strangers can find. The unix domain socket is a toy telephone, both directions at once. Every question the examinations ask about local IPC is, at bottom, a question about which of these four the job needs. And every answer this lesson gives is the census pricing that choice honestly.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Nothing here is new machinery',
    text: 'The honesty this chapter runs on: a signal is the kernel’s interrupt delivery wearing userland clothes, and a pipe is chapter 2’s IPC buffer with a shell keystroke as its constructor. In five-year-old words: the kernel is the grown-up in charge of the whole computer house. A signal is the grown-up tapping a program on the shoulder. A pipe is a cardboard tube between two rooms — and your keyboard paints the tube. We are revisiting the same kernel from the command line — the abstractions you met as system calls now have keyboard shortcuts. Lesson 8.4 will flip the pole to Windows, where the same manager problems — ending a runaway, connecting two programs, suspending work — are priced in handles and messages instead of signals and file descriptors. Hold the Unix ledger honestly before you cross.',
  },
  { kind: 'heading', text: 'The Signal Census' },
  {
    kind: 'para',
    text: 'A **signal** is a small numbered message the kernel delivers to a process — the software cousin of the hardware interrupt. In five-year-old words: a signal is a tap on the shoulder. The tap says stop, or go, or wake up — and nothing else. It carries almost no information: a number, and the fact that it arrived. There is no payload, no byte stream, no place to attach so much as a filename. A signal can say stop, or die, or wake, and nothing more. Delivery interrupts the process wherever it happens to be. The kernel sets the normal flow of execution aside and forces a decision. If the process has installed a **signal handler** for the number, the kernel runs the handler. When the handler returns, the interrupted flow picks up where it left off — the signal is a detour, not a destination. What those choices are is the next census. This one counts the numbers, because the examinations ask them cold and the terminal uses them hourly.',
  },
  {
    kind: 'para',
    text: 'The census is five numbers, and we learn them the way the practice pole learns everything: as a ledger. One card each, with the name, the honest one-liner and the catchability. The figure below is that ledger. The paragraphs after it fill in the behaviour a card can only hint at.',
  },
  {
    kind: 'figure',
    caption: 'The signal ledger: five cards — 2 SIGINT the Ctrl-C interrupt, 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), and the 18 SIGCONT / 19 SIGSTOP resume/stop pair, with Ctrl-Z as the catchable SIGTSTP cousin. The red cards are the two the kernel will not let a process refuse.',
    svg: os83SignalLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Signal 2, SIGINT, is the Ctrl-C interrupt. Press Ctrl-C at a terminal and the terminal driver asks the kernel to deliver signal 2 to the foreground process — the process currently attached to your keyboard. SIGINT is **catchable**, and that is a deliberate kindness. A text editor installs a handler so that Ctrl-C becomes a save-your-work prompt instead of an ending. Any interactive program can treat the interrupt as a question rather than a verdict. With no handler installed — the common case for a grep or a cat in flight — the default action takes over. And for SIGINT that action is terminate.',
  },
  {
    kind: 'para',
    text: 'Signal 9, SIGKILL, is the **uncatchable** kill — the operating system’s last word. No handler is consulted on delivery. No signal mask can hold the number back. No ignore disposition can dispose of it. The kernel simply removes the process. Why does 9 exist? For the wedged case — the process that has broken its own handlers, or whose cleanup code itself never finishes. It is the lever you reach for last. The kill walk later in this lesson will price exactly why last is the right place for it.',
  },
  {
    kind: 'para',
    text: 'Signal 15, SIGTERM, is the polite default of kill(1) — the termination request the kill command sends when you name no number. The name is honest: TERM for terminate. But because 15 is catchable, a well-written program treats it as a knock at the door rather than a battering ram. The handler saves state, closes files, removes its lock entries, writes a farewell to its log, and then exits. The field calls this the cleanup-and-exit pattern. The pattern is the entire reason the polite number exists — 15 buys the process one last conversation with its own data before it goes.',
  },
  {
    kind: 'para',
    text: 'Why two polite numbers, when both 2 and 15 usually end in the same termination? Because they come from different senders and promise different conversations. SIGINT arrives from the terminal — from the person at the keyboard. So a program that catches it answers the human: an editor asks about unsaved work before it goes. SIGTERM arrives from kill(1) — from the system or its administrator. So a daemon that catches it answers the machine: it saves state and steps aside quietly, asking nothing of anyone. Same default action, different manners. The well-written program answers both.',
  },
  {
    kind: 'para',
    text: 'Signals 18 and 19, SIGCONT and SIGSTOP, are the resume/stop pair. It works like pausing a game. Signal 19 stops a process in its tracks: the process keeps its memory, its file descriptors, its whole state — but runs not one instruction until signal 18 arrives. Then it resumes exactly where it froze. Nothing in between is lost. The pair is the machinery underneath job control: stop a background worker while you inspect the system, resume it when you are done. The pair has a keyboard cousin, too — Ctrl-Z sends SIGTSTP, the catchable relative of 19. The terminal’s stop request can be caught, so a well-behaved program can tidy its state before it stops. The kernel’s own 19 cannot be argued with.',
  },
  {
    kind: 'para',
    text: 'Read the keyboard honestly and a pattern emerges: the terminal always asks through the catchable cousin. Ctrl-C sends 2 — catchable. Ctrl-Z sends SIGTSTP — catchable. The kernel, by contrast, keeps the uncatchable pair — 9 to end, 19 to stop — for when asking has failed. Your keystrokes are requests. The kernel’s own numbers are verdicts. That division of labour is not an accident of the interface but its design: a system that could not overrule its own processes would be a system you could not manage. Lesson 8.4 will show you a pole that solved the same problem with an entirely different vocabulary.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The five numbers, used one by one.',
    steps: [
      'Take a search that has run too long: you press Ctrl-C, and the terminal asks the kernel to deliver 2, SIGINT, to the foreground process. No handler is installed, so the default action — terminate — ends the search.',
      'So, next, a wedged daemon at pid 4321: you send kill 4321, naming no number, and kill(1)’s default 15, SIGTERM, is delivered as a polite request.',
      'Now, if the daemon ignores the knock: kill -9 4321 delivers 9, SIGKILL — no handler is consulted, and the kernel removes the process.',
      'Check the stop half: Ctrl-Z in your editor sends SIGTSTP, the catchable cousin. The editor tidies its state and stops as though 19 had arrived, holding all its memory.',
      'Hence the resume: the shell’s continue delivers 18, SIGCONT, and the editor runs on from the exact instruction where it froze. The pair 18/19 closes the ledger — and the whole daily grammar of control is five numbers old.',
    ],
    answer: 'Five numbers cover the daily grammar: 2 the interrupt, 15 the polite ask, 9 the last word, 19 the stop, 18 the resume.',
  },
  {
    kind: 'table',
    caption: 'The signal census — the ledger as a study table.',
    head: ['Number', 'Name', 'The honest one-liner', 'Catchable?'],
    rows: [
      ['2', 'SIGINT', 'the Ctrl-C interrupt — the terminal’s ask', 'yes — a handler may answer'],
      ['9', 'SIGKILL', 'the uncatchable kill — the OS’s last word', 'no — nothing is consulted'],
      ['15', 'SIGTERM', 'the polite default of kill(1)', 'yes — the cleanup chance'],
      ['18', 'SIGCONT', 'resume a stopped process', 'yes'],
      ['19', 'SIGSTOP', 'stop a running process in its tracks', 'no — the mask cannot hold it'],
      ['Ctrl-Z', 'SIGTSTP', 'the catchable cousin of 19 — the polite stop', 'yes — tidy up, then stop'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'signal', def: 'a small numbered message the kernel delivers to a process — a tap on the shoulder, no payload beyond the number; delivery interrupts the normal flow of execution and forces a disposition.' },
      { term: 'foreground process', def: 'the process currently attached to the terminal’s keyboard — the one your Ctrl-C reaches.' },
      { term: 'catchable', def: 'a signal whose delivery can be intercepted by a handler the process installed — among our five: 2, 15, 18 and SIGTSTP.' },
      { term: 'uncatchable', def: 'a signal that consults no handler and waits on no mask — 9 and 19, the two exceptions of the disposition census.' },
      { term: 'signal handler', def: 'the function the kernel runs on delivery of a caught signal — the cleanup chance a polite number buys; when it returns, the interrupted flow resumes.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'The GATE CSE S8 and UGC NET U5 lines ask this census cold: which signal cannot be caught, blocked or ignored (9, SIGKILL — with 19, SIGSTOP as the other exception), which one Ctrl-C sends (2, SIGINT), what kill(1) sends when you name no number (15, SIGTERM), and which number resumes a stopped process (18, SIGCONT). Learn the ledger as five rows and the exceptions as a pair. These numbers are repeat marks on every operating-system paper the syllabus feeds — and the disposition census below is their favourite follow-up question.',
  },
  {
    kind: 'para',
    text: 'Five numbers, then, and one card each — but a number alone never decides an outcome. When 15 arrives at a process with a handler, the process answers. When it arrives at a process without one, the default acts. When 9 arrives, there is no question to ask at all. What a process may do when a signal lands is a census of its own — four answers, two exceptions — and it is the ground the kill walk stands on. Take the dispositions next.',
  },
]

// ==================== seat 83 — part-os83-b.ts ====================

// ==================== seat 8.3, part b — Signals and the Local IPC Census: the disposition census + the kill walk + the local IPC census ====================
// Figure builder: THE PIPE (used in this part; self-contained, no cross-file imports).

function os83PipeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cells = [0, 1, 2, 3, 4, 5, 6, 7]
    .map((i) => {
      const x = 232 + i * 38
      const filled = i < 5
      return `<rect x="${x}" y="88" width="34" height="20" rx="3" ${filled ? 'fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1"' : 'fill="none" stroke="#94a3b8" stroke-width="1"'}/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 366" role="img" aria-label="The pipe: a writer process on the left — cat data.txt — sends its standard output through a write end into a kernel buffer drawn as a row of byte cells, five filled and three empty, labelled capacity about 64 kilobytes, bytes leave in the order they entered, a 4,096-byte file fits in a single write. The kernel buffer is anonymous — no filename. The buffer feeds a reader process on the right — grep -c word — through the read end. Below, two condition panels: read blocks when empty — the buffer is empty and the write end still open, the read sleeps in the kernel until bytes arrive, an empty pipe is a promise not an end; and write blocks when full — the reader is behind and the about-64-kilobyte buffer is full, the write sleeps until the reader drains bytes, blocking is flow control for free. A bottom strip: created before fork — both children inherit both ends; each closes the end it does not use — the wire behind every vertical bar the shell wires for you." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE PIPE — A ONE-WAY BYTE STREAM IN A KERNEL BUFFER</text>

  <rect x="24" y="56" width="170" height="100" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text x="109" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the writer</text>
  <text x="109" y="97" text-anchor="middle" font-size="11" fill="#64748b" ${F}>cat data.txt</text>
  <text x="109" y="115" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>stdout → the write end</text>
  <text x="109" y="133" text-anchor="middle" font-size="10" fill="#334155" ${F}>ends inherited through fork</text>

  <line x1="194" y1="106" x2="202" y2="106" stroke="#7c3aed" stroke-width="1.8"/>
  <polygon points="202,101 202,111 210,106" fill="#7c3aed"/>

  <rect x="218" y="56" width="330" height="100" rx="12" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="383" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo} ${F}>the kernel buffer — anonymous, no filename</text>
  ${cells}
  <text x="383" y="126" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>capacity ≈ 64 KB — bytes leave in the order they entered</text>
  <text x="383" y="144" text-anchor="middle" font-size="10" fill="#64748b" ${F}>a 4,096-byte file fits in a single write</text>

  <line x1="548" y1="106" x2="556" y2="106" stroke="#7c3aed" stroke-width="1.8"/>
  <polygon points="556,101 556,111 564,106" fill="#7c3aed"/>

  <rect x="566" y="56" width="170" height="100" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text x="651" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the reader</text>
  <text x="651" y="97" text-anchor="middle" font-size="11" fill="#64748b" ${F}>grep -c word</text>
  <text x="651" y="115" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>stdin ← the read end</text>
  <text x="651" y="133" text-anchor="middle" font-size="10" fill="#334155" ${F}>drains at its own pace</text>

  <text x="380" y="176" text-anchor="middle" font-size="10.5" font-weight="600" fill="#d97706" ${halo} ${F}>one way only — writer → reader ✓ · reader → writer ✗ — there is no reverse channel</text>

  <rect x="24" y="192" width="356" height="96" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="202" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>READ BLOCKS WHEN EMPTY</text>
  <text x="202" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the buffer is empty and the write end is still open</text>
  <text x="202" y="252" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the read sleeps in the kernel until bytes arrive</text>
  <text x="202" y="270" text-anchor="middle" font-size="10" fill="#334155" ${F}>an empty pipe is a promise, not an end</text>

  <rect x="380" y="192" width="356" height="96" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="558" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>WRITE BLOCKS WHEN FULL</text>
  <text x="558" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the reader is behind and the ≈64-KB buffer is full</text>
  <text x="558" y="252" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the write sleeps until the reader drains bytes</text>
  <text x="558" y="270" text-anchor="middle" font-size="10" fill="#334155" ${F}>blocking is flow control for free</text>

  <rect x="24" y="304" width="712" height="46" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="380" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>created before fork — both children inherit both ends; each closes the end it does not use</text>
  <text x="380" y="342" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>the wire behind every | the shell wires for you</text>
</svg>`
}

export const blocks83b: Block[] = [
  { kind: 'heading', text: 'The Disposition Census' },
  {
    kind: 'para',
    text: 'When a signal arrives, the outcome is not the sender’s choice and not the signal’s alone. It belongs to the receiving process, through a standing setting called the signal’s **disposition** — the process’s answer, fixed in advance, for that one number. In five-year-old words: before the doorbell ever rings, your family has already decided what each bell means. The front-door bell means a guest. The phone means come and talk. The smoke alarm means out now — and nobody gets to argue with that one. Change the number and you may change the answer: a program can catch 15 and still die instantly to 9. The census of answers has exactly four entries, and every signal in the ledger plays one of them.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Default action — the built-in, per-signal behaviour the kernel runs when the process has said nothing. The default is not one behaviour but a five-item list of its own: terminate, core dump, stop, continue, ignore. Most numbers default to terminate. The stop and continue defaults belong to the 18/19 pair. And a few numbers default to ignore — that is the kernel shrugging.',
      'Catch — the process has installed a handler for this number. The kernel interrupts the normal flow, runs the handler, and resumes the flow when it returns. Catching is the cleanup chance: it is how a polite 15 becomes save the ledger, close the file, remove the lock, exit.',
      'Block — the process’s signal mask holds this number back. A blocked signal is not lost: it waits, pending, behind the mask, and is delivered when the mask opens. Think of a note held at the door until you are ready to read it. Blocking is a delay, and the kernel remembers the debt.',
      'Ignore — the kernel discards the number outright. Nothing runs and nothing waits. The signal arrives and leaves no trace in the process at all.',
    ],
  },
  {
    kind: 'para',
    text: 'Read the five default actions one line each, because the examinations list them and the field meets them. Terminate — the process is removed from the table. The common case, the one that gave kill(1) its name. Core dump — terminate, and leave a written image of the process’s memory behind for the debugger. The after-action report of a crash. Stop — the process freezes exactly as SIGSTOP freezes it, holding everything, running nothing. Continue — the process resumes; the default that makes 18 the other half of the pair. Ignore — the kernel takes no action at all. For a few quiet numbers this is the default: the system notes the event and moves on.',
  },
  {
    kind: 'para',
    text: 'Here is the distinction the examinations probe and real programs trip on: blocked is not ignored. A blocked SIGTERM is a held letter — the envelope sits behind the mask until the process unblocks it, and then it lands. An ignored SIGTERM is a letter torn up at the mailbox. The mask delays. The ignore deletes. Neither one works against the two numbers that matter most when a process has gone wrong — and those two are the next entry in the census.',
  },
  {
    kind: 'para',
    text: 'The exceptions are 9 and 19. SIGKILL and SIGSTOP accept none of the three overrides — no handler, no mask, no ignore: the default action is the only answer each of them takes. The operating system keeps exactly two levers that userland cannot refuse, and it keeps them on purpose. It must always be able to end a process, because a runaway that has wedged its own handlers must still die. It must always be able to stop one, because job control needs a stop that cannot be argued with. Every other signal is, from the kernel’s point of view, a request the process may answer as it likes. But kill number 9 and stop number 19 are the manager’s retained authority: the last word and the handcuffs.',
  },
  {
    kind: 'table',
    caption: 'The disposition census — four answers, two exceptions.',
    head: ['Disposition', 'What the kernel does', 'The honest one-liner'],
    rows: [
      ['default action', 'runs the built-in per-signal behaviour', 'terminate · core dump · stop · continue · ignore'],
      ['catch', 'interrupts the flow, runs the handler, resumes on return', 'the cleanup chance'],
      ['block', 'holds delivery behind the signal mask — pending, not lost', 'a delay, remembered'],
      ['ignore', 'discards the signal outright', 'a deletion, forgotten'],
      ['the exceptions — 9 SIGKILL, 19 SIGSTOP', 'none of the three — the default always runs', 'the last word and the handcuffs'],
    ],
  },
  {
    kind: 'para',
    text: 'Why does catch exist at all? Because the two canonical handlers in the field are both acts of courtesy. The editor catches 2 so that Ctrl-C becomes a save prompt instead of an ending. The daemon catches 15 so that a shutdown request becomes an orderly save, close, log and exit — the cleanup-and-exit pattern. Catching turns a verdict into a conversation. And the whole etiquette of the kill walk rests on one fact: the polite numbers can be caught, while the final ones cannot.',
  },
  {
    kind: 'para',
    text: 'With both censuses in hand — the numbers and the answers — the stage is set for the walk that uses them. The kill walk is this lesson’s engine scene: one command line, one pid, and every branch of the disposition table on display in a single story. Ready? Here we go.',
  },
  { kind: 'heading', text: 'The Kill Walk' },
  {
    kind: 'para',
    text: 'First, the name, because the name lies a little. kill(1) — the command, whose manual page lives in section 1 — mostly does not kill. It delivers a message. kill takes a process id and, optionally, a signal number, and asks the kernel to deliver that signal to that process. So where does the violent name come from? From the common outcome. You send 15, the target has no handler, the default action for 15 is terminate, and the process dies. But send 15 to a process with a handler, and kill has not killed anything — it has knocked on the door. The name describes the common case, not the mechanism. That distinction is the whole etiquette of the walk.',
  },
  {
    kind: 'para',
    text: 'Our own narration, on a pid we invented for this book. The ledger daemon at pid 4321 keeps a log file and holds a handler for SIGTERM — the cleanup-and-exit pattern. You type kill -15 4321. Your shell runs kill — often as a builtin, otherwise through 8.1’s PATH resolution walk — and the command asks the kernel to deliver signal 15 to process 4321. The kernel looks up 4321’s disposition for that number. Exactly two worlds are possible, and the census names both before we walk them.',
  },
  {
    kind: 'para',
    text: 'World one: no handler is installed. The disposition is the default action, and the default for 15 is terminate — the kernel removes 4321 from the process table, and the process never runs another instruction. World two: the handler is installed. The kernel interrupts 4321 wherever it is — mid-write, mid-read, mid-sleep — and runs the handler. The handler saves the ledger, closes its file, removes its lock entry, writes a farewell to its log, and exits. The polite number exists precisely to buy that chance. That is why the field’s etiquette sends 15 first and gives the handler a beat to finish.',
  },
  {
    kind: 'para',
    text: 'Now the other command, same pid. kill -9 4321 walks the same first steps — same shell, same resolution, same request to the kernel: deliver signal 9 to 4321. And then the walk short-circuits, because there is nothing to look up. Signal 9 consults no handler and waits on no mask. The ignore disposition is not consulted either. The kernel removes the process. Nothing userland in 4321 ever runs again — no cleanup, no farewell, no half-finished handler. That is the power of the last word. And it is also its price.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The kill walk, narrated.',
    steps: [
      'Take pid 4321 — our ledger daemon, running normally in the process table, with a SIGTERM handler installed that saves state and exits.',
      'Now, you send kill -15 4321: the command asks the kernel to deliver signal 15, and the kernel checks 4321’s disposition for that number.',
      'So, a handler is installed — the kernel interrupts the daemon and runs it. The ledger is saved, the file closed, the lock removed, and the process exits on its own terms.',
      'Check the contrast: had there been no handler, the default action for 15 — terminate — would have removed the process without a word.',
      'Now, the daemon wedges — the handler itself never finishes — and you send kill -9 4321.',
      'So, signal 9 consults no handler and no mask. The kernel removes the process outright, mid-whatever-it-was-doing.',
      'Hence the etiquette: 15 is a request the process may answer; 9 is the verdict it cannot. Ask first; rule last.',
    ],
    answer: '15 buys the cleanup when a handler exists; 9 skips the question entirely.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cost of reaching for -9 first',
    text: 'A process killed with 9 gets no cleanup: half-written files, stale lock entries, unflushed logs, a ledger torn mid-line. The working etiquette — send 15, give the handler a beat, then send 9 only if the process is wedged — is not ceremony. It is the difference between a clean exit and a scene. Signal 9 exists for the broken case, and reaching for it first simply guarantees the broken case. Print kill -9 as your first move, and every reader of the terminal log knows you skipped the conversation.',
  },
  {
    kind: 'para',
    text: 'Notice, before we leave the walk, what it never had: data. The signal carried a number — 15, or 9 — and the number was the entire message. Signals are magnificent for control and useless for content. You cannot send a log line, a byte, or a file’s worth of anything through them. When two processes need to exchange bytes rather than verdicts, the local IPC census takes over — three families, and one of them is already sitting under every pipeline you have ever typed.',
  },
  { kind: 'heading', text: 'The Local IPC Census' },
  {
    kind: 'para',
    text: 'The ground returns: chapter 2’s IPC families, now as userland craft. Local means one machine — no network stack, no addresses on the wire, just processes that can name each other through the kernel. Think of three ways to pass a note inside one house: a slot in the wall, a named mailbox, a toy telephone. The census is three families, and each is a contract with three clauses: direction, address, and ancestry. Which way may the bytes flow? How do the two ends find each other? And what relationship must the two processes already share?',
  },
  {
    kind: 'para',
    text: 'The **pipe** is the anonymous one-way byte stream. In five-year-old words: a pipe is a cardboard tube between two rooms — notes go in one end and come out the other, in order, and the tube has no name written on it. Anonymous is the load-bearing word: a pipe has no filename, no entry in the tree. It is a pair of file descriptors — a write end and a read end — wrapped around a kernel buffer of roughly 64-KB capacity. The ends are created before fork(2), and that is the whole trick. A process makes the pipe, then forks, and both sides of the family inherit both ends. Each side closes the end it does not use, and the wire is live. That is exactly what the shell does between two commands — the vertical bar is this constructor compressed to one keystroke. The physics are two-sided, and both sides block. A **blocking read**: a read on an empty buffer — with the write end still open — blocks, the reader sleeping in the kernel until bytes arrive. A **blocking write**: a write on a full buffer blocks, the writer sleeping until the reader drains. Blocking here is flow control for free: the ~64-KB buffer is a shock absorber between a fast producer and a slow consumer, and no byte is ever lost to the gap between their paces.',
  },
  {
    kind: 'figure',
    caption: 'The pipe: an anonymous one-way byte stream in a kernel buffer of ≈64-KB capacity. The writer’s stdout flows through the write end into the buffer and out the read end to the reader’s stdin; a read blocks when the buffer is empty, a write blocks when it is full — blocking is the flow control.',
    svg: os83PipeSvg(),
  },
  {
    kind: 'para',
    text: 'Put our own numbers on it, as the practice pole always does. A 4,096-byte file written into an empty pipe is a single pipe write: 4,096 bytes fit inside 64 KB the way a short letter fits inside one envelope. The write end never comes close to blocking, and the reader finds all 4,096 bytes waiting. A file tens of times larger would ride the shock absorber instead — the writer sleeping whenever the buffer fills, the reader’s pace governing the flow — and that ride is exactly the pipeline trace this lesson closes with. The capacity is not a limit on how much can be sent. It is a limit on how much can be sent at once.',
  },
  {
    kind: 'para',
    text: 'The **FIFO** is a pipe with a filename. In five-year-old words: the tube grew a street address — anyone in town can find it, not just your family. Created once — the classic tool for it is mkfifo — it appears as an entry in the filesystem. But the entry stores no bytes on any disk: it is a meeting point, opened like a file and routed like a call. Any process can open that path by name — no fork relationship, no common ancestor. One of them may be a daemon started at boot; the other, a tool your shell runs hourly. One opens the path for writing, another opens it for reading, and once both ends are present the same kernel-buffer physics take over: one-way, blocking, ~64-KB. The move should feel familiar from lesson 8.2: an entry that looks like a file but routes elsewhere is the devices-as-files philosophy, extended from drivers to IPC. The /dev entries of 8.2 routed reads and writes to device drivers. The FIFO routes them to a pipe.',
  },
  {
    kind: 'para',
    text: 'One more honesty about the FIFO, because it trips the newcomer: the name persists, the bytes do not. The entry in the tree is a durable thing — you create it once, and it is still there tomorrow, ready for the next pair of strangers. But it is not a file of data. Nothing is stored in it, and when both ends close, whatever was in flight is gone; the buffer was a pipe all along, not a place. The FIFO is a named doorway, not a named container. Remembering that saves you from the classic hunt for the bytes on the disk.',
  },
  {
    kind: 'para',
    text: 'The **unix domain socket** is the bidirectional family — the local branch of the socket API. In five-year-old words: a toy telephone. Both friends can speak and hear at the same time, down one wire. These are the same socket calls you would use to talk across a network, but the address is a filesystem path: both directions on one channel, connection semantics, the client/server shape, all on one machine. When the conversation needs to be two-way — a request and its reply on one relationship — the socket family is the census answer. The pipe and the FIFO are one-way streets by construction, and no amount of politeness makes a one-way street two-way.',
  },
  {
    kind: 'para',
    text: 'And one-way is a feature, not a poverty. A one-way stream has a trivially honest contract: bytes in at one end, the same bytes out at the other, in order, once. There is no protocol to design, no handshake to botch, no way for the reader to talk back and confuse the writer. The three families are priced along exactly this line. The pipe gives you the simplest contract for related processes. The FIFO gives the same contract to strangers. The unix domain socket hands you the full two-way machinery when the conversation genuinely needs it.',
  },
  {
    kind: 'table',
    caption: 'The local IPC census — three contracts.',
    head: ['Family', 'Direction', 'Address', 'The honest one-liner'],
    rows: [
      ['the pipe', 'one way', 'none — descriptors inherited through fork', 'the shell’s |'],
      ['the FIFO', 'one way', 'a filename in the tree', 'a pipe with a name'],
      ['the unix domain socket', 'both ways', 'a filesystem path', 'the local family of the socket API'],
    ],
  },
  {
    kind: 'para',
    text: 'The census prices the choice. Related processes and a one-way stream — the pipe, wired by the shell’s bar. Unrelated processes and a one-way stream — the FIFO, met by path. Two directions, or a client and a server that must converse — the unix domain socket. Three families, three contracts. And the examinations ask the discriminating question every year: given the relation and the direction, which family serves?',
  },
  {
    kind: 'terms',
    items: [
      { term: 'pipe', def: 'an anonymous one-way byte stream in a kernel buffer — two descriptors, no name, created before fork so the ends are inherited; ≈64-KB capacity; reads block when empty, writes block when full.' },
      { term: 'FIFO', def: 'a pipe with a filename — an entry in the tree that unrelated processes open by path; the devices-as-files move of 8.2, extended to IPC.' },
      { term: 'unix domain socket', def: 'the bidirectional local family of the socket API, addressed by a filesystem path — the same calls as the network, on one machine.' },
      { term: 'capacity of a pipe', def: 'the size of the kernel buffer behind the pipe — about 64 KB; not a limit on total bytes, a limit on bytes in flight at once.' },
      { term: 'blocking read, blocking write', def: 'the pipe’s two-sided flow control: a read on an empty pipe sleeps until bytes arrive; a write on a full pipe sleeps until the reader drains.' },
    ],
  },
]

// ==================== seat 83 — part-os83-c.ts ====================

// ==================== seat 8.3, part c — Signals and the Local IPC Census: the pipeline trace + the close + the quiz + the exercises ====================
// Figure builders: THE PIPELINE TRACE (used in Illustration 3 and the L3 exercise), THE DISPOSITION TABLE and THE FIFO COMPARE (solution figures; all self-contained).

function os83PipelineTraceSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const steps: { t: string; ls: string[] }[] = [
    { t: 'step 1 — create the pipe', ls: ['the shell makes the pipe', 'first — both ends live', 'in the shell itself'] },
    { t: 'step 2 — fork and wire cat', ls: ['fork; the child wires its', 'stdout to the write end,', 'drops the read end,', 'execs cat'] },
    { t: 'step 3 — fork and wire grep', ls: ['fork again; this child', 'wires its stdin to the', 'read end, drops the', 'write end, execs grep'] },
    { t: 'step 4 — close and wait', ls: ['the shell closes its own', 'copies of both ends', 'and waits for both', 'children — no ends held'] },
  ]
  const stepSvg = steps
    .map((s, i) => {
      const x = 24 + i * 184
      const cx = x + 86
      const lines = s.ls
        .map((l, j) => `<text x="${cx}" y="${166 + j * 14}" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>${l}</text>`)
        .join('\n  ')
      return `<rect x="${x}" y="132" width="172" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.3"/>
  <text x="${cx}" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo} ${F}>${s.t}</text>
  ${lines}`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 336" role="img" aria-label="The pipeline trace of cat data.txt piped to grep -c word. Top row: cat data.txt reads 4,096 bytes and sends stdout to the write end; the pipe carries 1 write of 4,096 bytes, which fits the about-64-kilobyte capacity; grep -c word counts 7 matching lines, reads stdin from the read end, prints 7 and exits 0. Four construction steps: the shell creates the pipe first so both ends live in the shell; forks and wires one child’s stdout to the write end and execs cat; forks again and wires the other child’s stdin to the read end and execs grep; then closes its own copies of both ends and waits. The exit status strip: cat exits 0 and grep exits 0 — the pipeline reports the LAST command’s status, 0; the first command’s fate never reaches the reported number. Priced: 1 pipe, 2 forks, 2 execs, 1 pipe write of 4,096 bytes, 7 matches printed, status 0." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE PIPELINE TRACE — cat data.txt | grep -c word</text>

  <rect x="24" y="52" width="190" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text x="119" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>cat data.txt</text>
  <text x="119" y="92" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>reads 4,096 bytes</text>
  <text x="119" y="110" text-anchor="middle" font-size="10" fill="#334155" ${F}>stdout → the write end</text>

  <line x1="214" y1="84" x2="224" y2="84" stroke="#7c3aed" stroke-width="1.8"/>
  <polygon points="224,79 224,89 232,84" fill="#7c3aed"/>

  <rect x="234" y="60" width="150" height="48" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="309" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>the pipe</text>
  <text x="309" y="96" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>1 write · 4,096 fits ≈ 64 KB</text>

  <line x1="384" y1="84" x2="394" y2="84" stroke="#7c3aed" stroke-width="1.8"/>
  <polygon points="394,79 394,89 402,84" fill="#7c3aed"/>

  <rect x="404" y="52" width="190" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text x="499" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>grep -c word</text>
  <text x="499" y="92" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>counts 7 matching lines</text>
  <text x="499" y="110" text-anchor="middle" font-size="10" fill="#334155" ${F}>stdin ← the read end</text>

  <line x1="594" y1="84" x2="604" y2="84" stroke="#7c3aed" stroke-width="1.8"/>
  <polygon points="604,79 604,89 612,84" fill="#7c3aed"/>

  <rect x="622" y="60" width="114" height="48" rx="8" fill="#2563eb"/>
  <text x="679" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>prints 7</text>
  <text x="679" y="96" text-anchor="middle" font-size="10.5" fill="#ffffff" ${F}>exits 0</text>

  ${stepSvg}

  <rect x="24" y="236" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/>
  <text x="380" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the exit status: cat exits 0 · grep exits 0 — the pipeline reports the LAST command’s: 0</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#dc2626" ${F}>the shell honesty: the first command’s fate never reaches the reported number — the last command speaks</text>

  <text x="380" y="318" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>priced: 1 pipe · 2 forks · 2 execs · 1 pipe write of 4,096 bytes · 7 matches printed · status 0</text>
</svg>`
}

function os83DispositionTableSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows: { sig: string; def: string; ok: boolean }[] = [
    { sig: '2 · SIGINT', def: 'terminate', ok: true },
    { sig: '15 · SIGTERM', def: 'terminate', ok: true },
    { sig: '18 · SIGCONT', def: 'continue', ok: true },
    { sig: '9 · SIGKILL', def: 'terminate', ok: false },
    { sig: '19 · SIGSTOP', def: 'stop', ok: false },
  ]
  const rowSvg = rows
    .map((r, i) => {
      const y = 84 + i * 44
      const base = y + 27
      const mark = r.ok ? '✓' : '✗'
      const markFill = r.ok ? '#2563eb' : '#dc2626'
      return `<rect x="24" y="${y}" width="700" height="44" fill="${r.ok ? '#e2e8f0' : '#e2e8f0'}"/>
  <text x="124" y="${base}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${r.ok ? '#1e293b' : '#dc2626'}" ${halo} ${F}>${r.sig}</text>
  <text x="324" y="${base}" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>${r.def}</text>
  <text x="474" y="${base}" text-anchor="middle" font-size="13" font-weight="700" fill="${markFill}" ${F}>${mark}</text>
  <text x="574" y="${base}" text-anchor="middle" font-size="13" font-weight="700" fill="${markFill}" ${F}>${mark}</text>
  <text x="674" y="${base}" text-anchor="middle" font-size="13" font-weight="700" fill="${markFill}" ${F}>${mark}</text>
  <line x1="24" y1="${y}" x2="724" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 384" role="img" aria-label="The disposition census as a matrix. Columns: signal, default action, catch, block, ignore. Rows: 2 SIGINT, default terminate, catch yes, block yes, ignore yes. 15 SIGTERM, default terminate, yes yes yes. 18 SIGCONT, default continue, yes yes yes. 9 SIGKILL, default terminate, catch no, block no, ignore no. 19 SIGSTOP, default stop, no no no. The two exception rows are tinted. Notes: the two exceptions, SIGKILL and SIGSTOP, take none of it — the default action is their only answer. Blocked is not ignored — a blocked signal waits, pending, behind the mask; an ignored one is discarded. Default actions across the census: terminate, core dump, stop, continue, ignore." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE DISPOSITION CENSUS — WHAT A PROCESS MAY ANSWER</text>

  <rect x="24" y="52" width="700" height="32" fill="#2563eb"/>
  <text x="124" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>signal</text>
  <text x="324" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>default action</text>
  <text x="474" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>catch</text>
  <text x="574" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>block</text>
  <text x="674" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>ignore</text>

  ${rowSvg}
  <line x1="24" y1="304" x2="724" y2="304" stroke="#94a3b8" stroke-width="1"/>

  <text x="380" y="328" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626" ${halo} ${F}>the two exceptions — SIGKILL and SIGSTOP take none of it: the default is their only answer</text>
  <text x="380" y="348" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>blocked ≠ ignored — a blocked signal waits, pending, behind the mask; an ignored one is discarded</text>
  <text x="380" y="368" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>default actions across the census: terminate · core dump · stop · continue · ignore</text>
</svg>`
}

function os83FifoCompareSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const panels: { x: number; head: string; headFill: string; lines: string[]; chip: string; chipEdge: string; chipInk: string; foot: string }[] = [
    {
      x: 24,
      head: 'the pipe',
      headFill: '#2563eb',
      lines: ['anonymous — no filename', 'one-way byte stream', 'lives in a kernel buffer', 'capacity ≈ 64 KB', 'read blocks when empty', 'write blocks when full', 'ends inherited through fork', 'wired by the shell’s |'],
      chip: 'the shell default',
      chipEdge: '#7c3aed',
      chipInk: '#7c3aed',
      foot: 'reach: one fork family',
    },
    {
      x: 268,
      head: 'the FIFO',
      headFill: '#d97706',
      lines: ['a pipe with a filename', 'one-way byte stream', 'same kernel-buffer physics', 'created once, opened by path', 'unrelated processes meet', 'one opens to write, one to read', 'an entry that stores no disk bytes', '8.2’s device-file move, reused'],
      chip: 'the named meeting point',
      chipEdge: '#2563eb',
      chipInk: '#1e293b',
      foot: 'reach: any process, by path',
    },
    {
      x: 512,
      head: 'the unix domain socket',
      headFill: '#059669',
      lines: ['bidirectional — both ways', 'the local family of the socket API', 'the same calls as the network', 'a filesystem path as address', 'connection semantics', 'the client/server shape', 'two-way talk, in order', 'the heavyweight of the three'],
      chip: 'when both sides speak',
      chipEdge: '#334155',
      chipInk: '#334155',
      foot: 'reach: any process, two ways',
    },
  ]
  const panelSvg = panels
    .map((p) => {
      const cx = p.x + 112
      const lines = p.lines
        .map((l, j) => `<text x="${cx}" y="${100 + j * 16}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${halo} ${F}>${l}</text>`)
        .join('\n  ')
      return `<rect x="${p.x}" y="52" width="224" height="256" rx="10" fill="#e2e8f0" stroke="${p.headFill === '#d97706' ? '#d97706' : p.headFill}" stroke-width="1.6"/>
  <rect x="${p.x}" y="52" width="224" height="30" rx="10" fill="${p.headFill}"/>
  <text x="${cx}" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>${p.head}</text>
  ${lines}
  <rect x="${p.x + 12}" y="228" width="200" height="24" rx="6" fill="#e2e8f0" stroke="${p.chipEdge}" stroke-width="1.2"/>
  <text x="${cx}" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="${p.chipInk}" ${F}>${p.chip}</text>
  <text x="${cx}" y="280" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${p.foot}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 384" role="img" aria-label="The local IPC census as three contracts. The pipe: anonymous with no filename, one-way byte stream, lives in a kernel buffer, capacity about 64 kilobytes, read blocks when empty, write blocks when full, ends inherited through fork, wired by the shell’s vertical bar — the shell default, reach one fork family. The FIFO: a pipe with a filename, one-way byte stream, same kernel-buffer physics, created once and opened by path, unrelated processes meet, one opens to write and one to read, an entry that stores no disk bytes, 8.2’s device-file move reused — the named meeting point, reach any process by path. The unix domain socket: bidirectional both ways, the local family of the socket API, the same calls as the network, a filesystem path as address, connection semantics, the client/server shape, two-way talk in order, the heavyweight of the three — when both sides speak, reach any process two ways. Bottom: the choice walk — related and one-way, the pipe; unrelated and one-way, the FIFO; two directions or a client/server shape, the unix domain socket." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE LOCAL IPC CENSUS — THREE FAMILIES, THREE CONTRACTS</text>
  ${panelSvg}
  <rect x="24" y="326" width="712" height="42" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="380" y="344" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the choice walk: related and one-way → the pipe · unrelated and one-way → the FIFO</text>
  <text x="380" y="360" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>two directions or a client/server shape → the unix domain socket</text>
</svg>`
}

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The Pipeline Trace — and the Honest Exit' },
  {
    kind: 'para',
    text: 'One line of shell, four moving pieces, and every census of this lesson on display at once: cat data.txt | grep -c word. The pipeline is 8.1’s REPL census done twice with a wire in between — and it is worth walking so slowly that nothing is left to folklore. The shell does not run cat and then run grep. It builds a small machine, and the machine runs itself. The construction has an order. The order has a reason. And the reason is the inheritance trick from the IPC census: the pipe must exist before the forks, or there would be nothing to inherit.',
  },
  {
    kind: 'algorithm',
    title: 'The shell’s pipeline construction',
    lines: [
      { code: 'p ← pipe()', note: 'the wire exists before either child — both ends live in the shell' },
      { code: 'fork() → child 1', note: 'the first fork; the child holds copies of both pipe ends' },
      { code: 'child 1: stdout ← p.write; close p.read; exec cat', note: 'wire the write end to standard output, drop the useless end, become cat' },
      { code: 'fork() → child 2', note: 'the second fork, from the same shell' },
      { code: 'child 2: stdin ← p.read; close p.write; exec grep', note: 'wire the read end to standard input, drop the useless end, become grep' },
      { code: 'shell: close p.read, close p.write', note: 'the shell holds no ends — its copies must go' },
      { code: 'wait() ×2; report the LAST command’s status', note: 'one number reported: the last command speaks' },
    ],
    note: 'Our own pseudocode for the construction every vertical bar performs. The wiring order — pipe first, then forks — is what makes the ends inheritable. And the shell closing its own copies is what makes the accounting honest.',
  },
  {
    kind: 'para',
    text: 'Now the run, priced with our own numbers. cat opens data.txt — 4,096 bytes — and writes them into the pipe. One pipe write: the 4,096 bytes flow into the kernel buffer and sit there, comfortably inside the ≈64-KB capacity. The write end never comes close to blocking. Downstream, grep reads the stream from its standard input — the pipe’s read end — counts 7 lines matching word, prints 7 to its own stdout, which is your terminal, and exits 0. Upstream, cat meets the end of data.txt, closes, and exits 0 as well. Both children ran at the same time the whole way — the kernel scheduled them as it schedules any two processes, and the pipe, not the shell, did the synchronising.',
  },
  {
    kind: 'para',
    text: 'And the status? The shell honesty: a pipeline’s exit status is the LAST command’s. The reported number is grep’s 0 — not cat’s 0, not a sum, not the byte count. The rule has a sharp edge worth seeing before you rely on it: the first command’s fate does not reach the reported status. If cat had stumbled — a missing file, a permissions wall — the pipeline would still report the last command’s number, and success would be grep’s to define. So when a pipeline’s output looks wrong, the rule tells you where to look first: the early stages, whose failures the reported status never carries.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The trace, priced.',
    steps: [
      'Take the command line cat data.txt | grep -c word, with data.txt holding 4,096 bytes and 7 lines that match word.',
      'So the shell builds the machine: the pipe first, then two forks — child one wired to write and execed into cat, child two wired to read and execed into grep — and the shell closes its own copies of both ends.',
      'Now cat moves the file: all 4,096 bytes enter the kernel buffer in a single pipe write, far inside the ≈64-KB capacity; no block is ever reached.',
      'Check the consumer: grep drains the stream, counts 7 matching lines, prints 7 to its own stdout and exits 0; cat meets end-of-file and exits 0 too.',
      'Hence the report: the pipeline’s exit status is the last command’s — 0. One pipe, two forks, two execs, one write, seven matches.',
    ],
    answer: 'The pipeline reports 0 — the last command’s status.',
    figures: [
      {
        caption: 'The pipeline traced end to end: the shell creates the pipe, forks and wires both children, cat sends 4,096 bytes in one write, grep counts 7 matches, prints 7, exits 0 — and the pipeline reports the last command’s status.',
        svg: os83PipelineTraceSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Step back and the whole lesson is one idea wearing three costumes: the kernel manages processes, and everything you typed was a request to the manager. The process view confirms it live, with the tools of the process chapter. ps lists the processes in a snapshot. top refreshes every second and floats the busy ones to the top. strace prints the system calls a process makes — for a pipeline child you would watch the exec into the binary, the reads from the file, the writes into the pipe, and the exit. The census you now hold is what those tools display underneath: signals as the dispositions each pid carries, pipes as kernel buffers between the pids.',
  },
  {
    kind: 'para',
    text: 'The pole flips next. Lesson 8.4 crosses to Windows, where the same manager problems — ending a runaway, connecting two programs, suspending work — are priced in a different dress: a registry instead of scattered text files, handles and messages instead of file descriptors and signals. Hold the Unix side honestly as you cross: five numbers, four dispositions, two exceptions, three IPC families. Small tools, one-way wires, and a last word the system keeps for itself.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The signal census — 2 SIGINT the Ctrl-C interrupt, 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), 18/19 the SIGCONT/SIGSTOP resume/stop pair, with Ctrl-Z as the catchable SIGTSTP cousin.',
      'The disposition census — default action (terminate, core dump, stop, continue, ignore), catch, block, ignore; the two exceptions, 9 and 19, take none of the three overrides.',
      'The local IPC census — the anonymous pipe (one-way, ≈64-KB kernel buffer, reads block when empty, writes block when full), the FIFO (a pipe with a filename), the unix domain socket (bidirectional, the local family of the socket API).',
      'The pipeline rule — the exit status is the LAST command’s, and the trace’s arithmetic: 4,096 bytes in 1 pipe write, 7 matches, status 0.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks, recapped',
    text: 'The pinned marks of this lesson: the signal census — 2 the Ctrl-C interrupt, 9 the uncatchable kill, 15 the polite default of kill(1), 18/19 the resume/stop pair with Ctrl-Z as the catchable SIGTSTP cousin. The disposition census — default action, catch, block, ignore, refused to 9 and 19. The pipe physics — one-way, ≈64-KB capacity, reads block when empty, writes block when full. And the pipeline rule — the exit status is the LAST command’s. Each is a repeat mark on the operating-system papers this syllabus feeds. Price them cold before you check yourself.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'You press Ctrl-C while a search runs in your terminal. Which signal does the terminal ask the kernel to deliver to the foreground process, and can that process install a handler for it?',
        options: [
          'SIGKILL — no, delivery is final and nothing is consulted',
          'SIGINT — yes, the process may catch it and answer',
          'SIGTERM — yes, but only kill(1) is allowed to send it',
          'SIGSTOP — no, stopping cannot be caught',
          'SIGCONT — yes, it resumes the search where it froze',
        ],
        answer: 1,
        explain: 'Ctrl-C is the terminal’s ask. It delivers signal 2, SIGINT, the interrupt — and SIGINT is catchable. That is how an editor can turn Ctrl-C into a save-your-work prompt instead of death. Option 0 confuses the ask with the last word: 9 is what kill -9 sends, and it is the one signal no handler ever sees. Option 2 has the polite spirit but the wrong number and a false restriction — 15 is the default of kill(1), any sender may deliver it, and a handler can be installed for it all the same. Option 3 names the stop half of the 18/19 pair: SIGSTOP cannot be caught, but Ctrl-C sends nothing of the sort. The stop request is Ctrl-Z, and it sends the catchable cousin SIGTSTP. Option 4 is the resume half: SIGCONT continues a stopped process; it does not interrupt a running one.',
      },
      {
        q: 'A daemon with a SIGTERM handler that saves state and exits is running at pid 4321. You run kill -9 4321. What happens?',
        options: [
          'The kernel removes the process; no handler is consulted',
          'The SIGTERM handler runs first, saving state, and then the process is removed',
          'The signal waits behind the daemon’s signal mask until the mask opens',
          'The kernel converts 9 to the polite default 15 and delivers SIGTERM',
          'The daemon is stopped in its tracks, holding memory, until SIGCONT arrives',
        ],
        answer: 0,
        explain: 'Signal 9, SIGKILL, is the uncatchable kill — the operating system’s last word. No handler is consulted, no mask can hold it, no ignore disposes of it. The kernel removes the process, and nothing userland in it runs again. Option 1 is the walk for kill -15 4321: the polite default delivers 15, the handler gets its cleanup chance, and the process exits on its own terms. Option 2 describes blocking, which is real behaviour for catchable signals — a blocked signal waits, pending, behind the mask. But 9 is one of the two exceptions that take none of it. Option 3 invents a conversion: 9 and 15 are different signals with different powers, and the kernel delivers exactly the number you name. Option 4 describes 19, SIGSTOP — the other exception, the stop half of the pair. A kill -9 does not freeze; it removes.',
      },
      {
        q: 'A pipe’s write end is still open, but the kernel buffer is empty. What does a read on the pipe’s read end do?',
        options: [
          'Returns end-of-file at once, because there are no bytes',
          'Returns the previous bytes again, like a tape rewound',
          'Blocks — the reader sleeps in the kernel until bytes arrive',
          'Delivers SIGSTOP to the reader, freezing it until data exists',
          'Fails and returns an error code to the caller',
        ],
        answer: 2,
        explain: 'A read on an empty pipe blocks. With the write end still open, an empty buffer is a promise of bytes rather than an end of them — so the reader sleeps in the kernel until the writer delivers. Option 0 names a different situation: end-of-file is the answer for a pipe whose write end has been closed, not for one that is merely, momentarily empty. Option 1 invents a rewind: a pipe is a first-in-first-out byte stream, and bytes leave once and never return. Option 3 confuses blocking with signalling: SIGSTOP is a signal a process can be delivered, not something a pipe does. The pipe never signals its reader; it only puts it to sleep. Option 4 invents an error condition — an empty pipe with the write end open is not a failure. It is a wait.',
      },
      {
        q: 'The file data.txt holds 4,096 bytes and 7 lines matching word. You run cat data.txt | grep -c word; grep prints 7 and exits 0, and cat exits 0 as well. What status does the shell report for the pipeline?',
        options: [
          'The status of cat, because it is the first command',
          '7 — the count grep printed, as its exit code',
          '4,096 — the number of bytes cat moved, as its exit code',
          'The sum of both children’s statuses',
          '0 — the pipeline reports the LAST command’s status',
        ],
        answer: 4,
        explain: 'The shell honesty: a pipeline’s exit status is the LAST command’s — the reported number is grep’s 0. Option 0 reverses the rule: cat’s status is precisely the one the default report does not carry. Option 1 confuses what grep printed with how it exited. The 7 went to its stdout as output. The exit status is a separate small integer the shell collects, and grep exited 0 having found its matches. Option 2 makes the same confusion with the byte count: the 4,096 bytes were data flowing through the kernel buffer, not a report. Option 3 invents an arithmetic the shell never performs — statuses are reported, never summed.',
      },
      {
        q: 'Two processes with no fork relationship — one started by your shell, the other a long-running daemon — must exchange a one-way stream of bytes. Which local IPC family is the precise fit?',
        options: [
          'The anonymous pipe',
          'A unix domain socket',
          'A signal such as SIGTERM',
          'A FIFO — a pipe with a filename',
          'A regular file written to /tmp',
        ],
        answer: 3,
        explain: 'The FIFO is the named pipe: a filename in the tree that unrelated processes open by path — one for writing, one for reading — with the kernel-buffer physics of a pipe behind it. Option 0 fails on ancestry: an anonymous pipe has no name. Its two ends exist only where fork handed them down, so two strangers cannot discover each other’s end. Option 1 would work but buys the wrong contract: a unix domain socket is bidirectional — the local family of the socket API — bringing both directions and connection semantics to a job that asked for one stream only. Option 2 carries no bytes at all: a signal is a numbered interrupt, magnificent for control and useless for content. Option 4 can hold bytes, but a regular file is not a stream. There is no blocking when the reader is ahead, no flow control, and the two processes must invent their own protocol for where the data ends.',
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
            q: 'The census read. Name each signal by number and honest one-liner: (a) you press Ctrl-C on a search that has run too long; (b) kill 4321 with no number named; (c) kill -9 4321; (d) Ctrl-Z inside your editor; (e) the shell’s continue, resuming it.',
            solution: [
              'Take (a): Ctrl-C asks the kernel to deliver 2, SIGINT — the catchable interrupt; the search installed no handler, so the default action, terminate, ends it.',
              'So, (b): kill with no number named sends 15, SIGTERM — the polite default of kill(1), a request the target may catch and answer.',
              'Now, (c): kill -9 sends 9, SIGKILL — the uncatchable kill; no handler is consulted and the kernel removes the process.',
              'Check (d): Ctrl-Z sends SIGTSTP — the catchable cousin of 19; the editor may tidy its state, then stops as though SIGSTOP had arrived.',
              'Hence (e): the continue delivers 18, SIGCONT, and the stopped editor runs on from the exact instruction where it froze — the pair 18/19 closes the ledger.',
            ],
            answer: '2 the interrupt · 15 the polite ask · 9 the last word · SIGTSTP the catchable stop · 18 the resume.',
          },
          {
            q: 'The pipe’s physics, cold. One process holds a pipe’s write end; another holds the read end. State what happens when: (a) the reader reads while the kernel buffer is empty and the write end is open; (b) the writer writes while the ≈64-KB buffer is full; (c) the writer sends a 4,096-byte file into the empty pipe.',
            solution: [
              'Take (a): the read blocks — with the write end open, an empty pipe is a promise, and the reader sleeps in the kernel until bytes arrive.',
              'So, (b): the write blocks — the writer sleeps at the buffer’s edge until the reader drains bytes; blocking is flow control for free.',
              'Now, (c): 4,096 bytes fit inside the ≈64-KB capacity in a single pipe write; the writer never blocks and the reader finds the bytes waiting.',
              'Hence: the two sleeps are the shock absorber between producer and consumer, and the 4,096-byte file never tests it.',
            ],
            answer: 'Block on the empty read · block on the full write · one comfortable single write for 4,096 bytes.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The kill walk, cold. A ledger daemon at pid 4321 holds a SIGTERM handler that saves state and exits; a generic process at pid 1329 holds no handler at all. Narrate kill -15 4321, then kill -15 1329, then kill -9 4321.',
            solution: [
              'Take the first: kill -15 4321 asks the kernel to deliver SIGTERM, and the kernel checks 4321’s disposition for 15 — a handler is installed.',
              'So the kernel interrupts the daemon and runs the handler: the ledger is saved, the file closed, the lock removed, and the process exits — the cleanup-and-exit pattern.',
              'Now the second: kill -15 1329 delivers the same 15, but 1329 has no handler; the disposition is the default action, and the default for 15 is terminate — the kernel removes the process.',
              'Check the third: kill -9 4321 delivers SIGKILL, and there is no disposition to check — signal 9 consults no handler and waits on no mask.',
              'Hence the ledger: the polite ask buys cleanup when a handler exists (4321) and plain termination when it does not (1329); the number 9 skips the question entirely.',
            ],
            answer: 'Cleanup on 4321 · default terminate on 1329 · removed outright on the -9.',
            figures: [
              {
                caption: 'The disposition matrix: SIGINT, SIGTERM and SIGCONT accept the default, catch, block and ignore; SIGKILL and SIGSTOP — the two exceptions — accept the default action only.',
                svg: os83DispositionTableSvg(),
              },
            ],
          },
          {
            q: 'Choosing the family. A logging daemon you did not start must receive a one-way byte stream from a tool your shell runs hourly. (a) Why does the anonymous pipe fail here? (b) Which family fits, and how do the two processes meet? (c) What changes if the tool and the daemon must talk in both directions?',
            solution: [
              'Take (a): the anonymous pipe has no name — its ends exist only where fork handed them down, and the daemon and your shell tool share no ancestor; neither can discover the other’s end.',
              'So (b): the fit is the FIFO — a pipe with a filename; the daemon opens the path for reading, the tool opens the same path for writing, and the kernel-buffer physics take over once both ends meet.',
              'Check the meeting point: it is a path in the tree — the devices-as-files move of 8.2, an entry that looks like a file but routes to kernel machinery instead of disk bytes.',
              'Now (c): both directions change the family — the unix domain socket is bidirectional, the local family of the socket API, with a filesystem path as its address.',
              'Hence the census: related and one-way → the pipe; unrelated and one-way → the FIFO; two directions → the unix domain socket.',
            ],
            answer: 'No shared ancestor → the FIFO, met by path · both ways → the unix domain socket.',
            figures: [
              {
                caption: 'The local IPC census as three contracts: the anonymous pipe (fork family, one-way, no address), the FIFO (one-way, met by filename) and the unix domain socket (bidirectional, a filesystem path as address).',
                svg: os83FifoCompareSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The pipeline, cold. You run cat data.txt | grep -c word, where data.txt holds 4,096 bytes and 7 lines matching word. Walk the shell’s construction and the run, give the pipeline’s exit status, and say what changes for the writer if the file were 200,000 bytes.',
            solution: [
              'Take the construction: the shell creates the pipe first — both ends live in the shell — then forks twice; child one wires its stdout to the write end and execs cat, child two wires its stdin to the read end and execs grep.',
              'So the shell closes its own copies of both ends and waits — it holds no ends of the wire it built.',
              'Now the run: cat reads data.txt and writes all 4,096 bytes into the pipe in a single pipe write — comfortably inside the ≈64-KB capacity; no block is ever reached.',
              'Check the consumer: grep drains the stream, counts 7 matching lines, prints 7 to its own stdout and exits 0; cat meets end-of-file and exits 0 too.',
              'Hence the status: the pipeline reports the LAST command’s exit status — 0.',
              'Now the 200,000-byte case: the file cannot sit in the ≈64-KB buffer all at once — whenever the buffer fills, the writer blocks until the reader drains, so the consumer paces the producer and the bytes move at grep’s speed.',
              'Hence the wiring never changes, only the blocking does: same pipe, same forks, a busier shock absorber.',
            ],
            answer: 'Status 0 — the last command’s; the large file rides the blocking instead of skipping it.',
            figures: [
              {
                caption: 'The pipeline traced end to end: the shell creates the pipe, forks and wires both children, cat sends 4,096 bytes in one write, grep counts 7 matches, prints 7, exits 0 — and the pipeline reports the last command’s status.',
                svg: os83PipelineTraceSvg(),
              },
            ],
          },
          {
            q: 'The exceptions, cold. (a) Which two signals accept none of catch, block or ignore? (b) Why must the operating system keep them unrefusable? (c) A stopped process holds all its memory — which number resumes it, and which keyboard key asked for the stop in the first place?',
            solution: [
              'Take (a): the two exceptions are 9, SIGKILL, and 19, SIGSTOP — catch, block and ignore are all refused; the default action is the only answer each accepts.',
              'So (b): the reason is manager honesty — the system must always be able to end a runaway, because a process that has wedged its own handlers must still die; and it must always be able to freeze one, because job control needs a stop that cannot be argued with.',
              'Check (c): the resume half of the pair is 18, SIGCONT — it sets a stopped process running again from the exact instruction where it froze.',
              'Now the keyboard: Ctrl-Z sent the stop — but as SIGTSTP, the catchable cousin of 19, so a well-behaved program can tidy up before it stops.',
              'Hence the design: two unrefusable levers, 9 and 19, for the kernel — and catchable cousins, 2 for the interrupt and SIGTSTP for the stop, for the terminal’s polite asks.',
            ],
            answer: '(a) 9 and 19 · (b) the last word and the handcuffs · (c) 18 resumes; Ctrl-Z sent the catchable SIGTSTP.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 84 — part-os84-a.ts ====================

// ==================== seat 8.4, part a — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builders: THE WINDOWS LAYERS + THE REGISTRY TREE (both used in this part, self-contained).

function os84WindowsLayersSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 540" role="img" aria-label="The Windows layers drawn as a stack. User mode holds applications, the environment subsystem — the Win32 personality — and system processes and services. A dashed red line marks the user to kernel boundary. Kernel mode holds the executive — the object, process, VM, I/O, and security reference monitor managers, plus the cache, configuration, plug-and-play, and power managers — then the kernel itself — scheduling, context switching, interrupt and exception dispatch — then device drivers, including the window manager and GDI, the GUI that moved into kernel mode since NT 4.0. Below sit the hardware abstraction layer, the HAL, with its extensions, and hardware. A side panel states the hybrid honesty: microkernel-inspired layering, a user-mode personality reached by message passing like Mach, but monolithic delivery, one kernel-mode image with the GUI inside it, against the Unix price of one monolithic kernel whose personality lives in userland." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE WINDOWS LAYERS — THE HYBRID STACK</text>

  <rect x="24" y="44" width="460" height="136" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#7c3aed" ${halo} ${F}>user mode</text>
  <rect x="36" y="74" width="436" height="30" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="254" y="93" text-anchor="middle" font-size="12" fill="#1e293b" ${halo} ${F}>applications — the programs</text>
  <rect x="36" y="110" width="436" height="30" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="254" y="129" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo} ${F}>the environment subsystem — the Win32 personality (user mode)</text>
  <rect x="36" y="146" width="436" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="254" y="164" text-anchor="middle" font-size="11" fill="#1e293b" ${halo} ${F}>system processes and services — sessions · csrss · services</text>

  <line x1="24" y1="194" x2="484" y2="194" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/>
  <text x="254" y="212" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626" ${halo} ${F}>the user / kernel boundary — the trap, the system call</text>

  <rect x="24" y="222" width="460" height="196" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="36" y="242" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>kernel mode</text>
  <rect x="36" y="252" width="436" height="58" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="254" y="270" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the executive</text>
  <text x="254" y="286" text-anchor="middle" font-size="11" fill="#64748b" ${F}>object · process · VM · I/O · security reference monitor</text>
  <text x="254" y="301" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>(and the cache · configuration · plug-and-play · power managers)</text>
  <rect x="36" y="318" width="436" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="254" y="334" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b" ${halo} ${F}>the kernel — scheduling · context switching</text>
  <text x="254" y="350" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>interrupt and exception dispatch · the user/kernel switch</text>
  <rect x="36" y="366" width="436" height="40" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="254" y="382" text-anchor="middle" font-size="11" fill="#1e293b" ${halo} ${F}>device drivers — I/O stacks · file systems · filters</text>
  <text x="254" y="398" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>plus the window manager and GDI — the GUI, in the kernel since NT 4.0</text>

  <rect x="24" y="430" width="460" height="46" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>
  <text x="254" y="448" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the hardware abstraction layer (HAL) — hides chipset differences</text>
  <text x="254" y="464" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>one HAL on the AMD64 port today · HAL extensions for ARM SoCs</text>

  <rect x="24" y="486" width="460" height="30" rx="6" fill="#2563eb"/>
  <text x="254" y="506" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>hardware — CPU · chipset · devices</text>

  <rect x="500" y="44" width="236" height="472" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="618" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>THE HYBRID HONESTY</text>
  <text x="618" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>microkernel-inspired —</text>
  <text x="618" y="112" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the personality runs as a</text>
  <text x="618" y="126" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>user-mode server; clients</text>
  <text x="618" y="140" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>reach it by message passing</text>
  <text x="618" y="154" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>(ALPC) — a client-server</text>
  <text x="618" y="168" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>model like Mach</text>
  <text x="618" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>monolithic delivery —</text>
  <text x="618" y="214" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the executive, kernel, and</text>
  <text x="618" y="228" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>drivers load in kernel mode,</text>
  <text x="618" y="242" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>one image; and since NT 4.0</text>
  <text x="618" y="256" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>so do the window manager</text>
  <text x="618" y="270" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>and GDI — the GUI inside</text>
  <text x="618" y="284" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the kernel, bought for speed</text>
  <text x="618" y="312" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${F}>the Unix price —</text>
  <text x="618" y="330" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>one monolithic kernel, one</text>
  <text x="618" y="344" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>fault domain; the personality</text>
  <text x="618" y="358" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>(glibc, the shell) lives in</text>
  <text x="618" y="372" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>userland; graphics too</text>
  <rect x="512" y="392" width="212" height="108" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="618" y="410" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>THE HONEST PRICE</text>
  <text x="618" y="428" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>structure and portability,</text>
  <text x="618" y="442" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>bought with one kernel-mode</text>
  <text x="618" y="456" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>fault domain — the layers</text>
  <text x="618" y="470" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>are real, the walls are not</text>
  <text x="618" y="484" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the microkernel’s</text>
</svg>`
}

function os84RegistryTreeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const roots: [string, string][] = [
    ['HKEY_CLASSES_ROOT', 'file associations · COM registrations'],
    ['HKEY_CURRENT_USER', 'the logged-on user’s preferences'],
    ['HKEY_LOCAL_MACHINE', 'machine-wide — every user, and the boot'],
    ['HKEY_USERS', 'the loaded profiles — HKCU is its window'],
    ['HKEY_CURRENT_CONFIG', 'the current hardware profile'],
  ]
  const rootBoxes = roots
    .map(([name, line], i) => {
      const y = 118 + i * 58
      const cy = y + 22
      return `<line x1="44" y1="${cy}" x2="56" y2="${cy}" stroke="#d97706" stroke-width="1.4"/>
  <rect x="56" y="${y}" width="280" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="196" y="${y + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="196" y="${y + 34}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${line}</text>`
    })
    .join('\n  ')
  const etcLeaves = ['fstab — what mounts where', 'passwd — the account ledger', 'ssh/sshd_config — the daemon', '… one service, one text file']
    .map((t, i) => {
      const y = 163 + i * 32
      const cy = y + 13
      return `<line x1="402" y1="${cy}" x2="412" y2="${cy}" stroke="#d97706" stroke-width="1.3"/>
  <rect x="412" y="${y}" width="178" height="26" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="501" y="${y + 17}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>${t}</text>`
    })
    .join('\n  ')
  const homeLeaves = ['.bashrc', '.profile', '.config/…']
    .map((t, i) => {
      const y = 163 + i * 32
      const cy = y + 13
      return `<line x1="592" y1="${cy}" x2="602" y2="${cy}" stroke="#d97706" stroke-width="1.3"/>
  <rect x="602" y="${y}" width="124" height="26" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="664" y="${y + 17}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>${t}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 560" role="img" aria-label="The registry tree against the Unix etc tree, side by side. Left: the registry — one tree, five roots under the configuration manager and its hives: HKEY_CLASSES_ROOT for file associations and COM registrations, HKEY_CURRENT_USER for the logged-on user’s preferences, HKEY_LOCAL_MACHINE for machine-wide settings, HKEY_USERS for the loaded profiles with HKEY_CURRENT_USER as its window, HKEY_CURRENT_CONFIG for the current hardware profile; keys nest like directories and hold typed values — UNICODE string, 32-bit integer, binary. Right: the Unix answer — scattered text files: /etc holding fstab, passwd, sshd_config, one service one text file, and /home/you dotfiles like .bashrc, .profile, .config. A price panel: centralised means typed values, change events, transactions, but opaque on disk and one corruption point; text means readable, greppable, diffable, but no schema and every reader parses." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE REGISTRY TREE — FIVE ROOTS, AGAINST /etc</text>

  <rect x="24" y="42" width="344" height="418" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="196" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>the registry — one tree, five roots</text>
  <rect x="76" y="74" width="240" height="26" rx="6" fill="#2563eb"/>
  <text x="196" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the configuration manager (hives)</text>
  <line x1="76" y1="87" x2="44" y2="87" stroke="#d97706" stroke-width="1.4"/>
  <line x1="44" y1="87" x2="44" y2="394" stroke="#d97706" stroke-width="1.4"/>
  ${rootBoxes}
  <text x="196" y="414" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>keys nest like directories; each holds typed</text>
  <text x="196" y="428" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>values — UNICODE string · 32-bit integer ·</text>
  <text x="196" y="442" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>binary — in hive files on disk</text>

  <rect x="396" y="42" width="340" height="418" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="566" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>the Unix answer — scattered text files</text>
  <rect x="544" y="74" width="44" height="26" rx="6" fill="#2563eb"/>
  <text x="566" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff" ${F}>/</text>
  <line x1="566" y1="100" x2="566" y2="106" stroke="#d97706" stroke-width="1.4"/>
  <line x1="501" y1="106" x2="664" y2="106" stroke="#d97706" stroke-width="1.4"/>
  <line x1="501" y1="106" x2="501" y2="118" stroke="#d97706" stroke-width="1.4"/>
  <line x1="664" y1="106" x2="664" y2="118" stroke="#d97706" stroke-width="1.4"/>
  <rect x="412" y="118" width="178" height="30" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="501" y="137" text-anchor="middle" font-size="10.5" fill="#1e293b" ${halo} ${F}>/etc — the machine’s config</text>
  <rect x="602" y="118" width="124" height="30" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="664" y="137" text-anchor="middle" font-size="10.5" fill="#1e293b" ${halo} ${F}>/home/you — dotfiles</text>
  <line x1="412" y1="133" x2="402" y2="133" stroke="#d97706" stroke-width="1.3"/>
  <line x1="402" y1="133" x2="402" y2="272" stroke="#d97706" stroke-width="1.3"/>
  ${etcLeaves}
  <line x1="602" y1="133" x2="592" y2="133" stroke="#d97706" stroke-width="1.3"/>
  <line x1="592" y1="133" x2="592" y2="240" stroke="#d97706" stroke-width="1.3"/>
  ${homeLeaves}
  <rect x="412" y="300" width="308" height="96" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
  <text x="566" y="318" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626" ${F}>THE PRICE, BOTH WAYS</text>
  <text x="566" y="336" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>centralised: typed values, change events,</text>
  <text x="566" y="350" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>transactions — opaque on disk, one corruption</text>
  <text x="566" y="364" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>point; text: readable, greppable, diffable —</text>
  <text x="566" y="378" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>no schema, every reader parses, no events</text>

  <rect x="24" y="478" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="500" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>THE TWO-POLE CONTRAST, DRAWN — one centralised, typed tree against scattered, readable text</text>
  <text x="380" y="518" text-anchor="middle" font-size="11.5" fill="#1e293b" ${F}>both are choices with prices: the registry centralises and notifies; /etc stays transparent and toolable</text>
</svg>`
}

export const blocks84a: Block[] = [
  { kind: 'heading', text: 'The other pole: the same problems in a different dress' },
  {
    kind: 'para',
    text: 'Come and see the other shop. Three lessons have walked one machine. Lesson 8.1 climbed the single tree and pulled the shell lever. Lesson 8.2 opened the device files and watched a read travel to a driver. Lesson 8.3 counted the signals and wired the local channels. That is the Unix pole — the practice pole this chapter promised, and the one the syllabus weights most heavily. But the same syllabi name the other pole too. GATE CSE S8 and UGC NET U5 both carry Windows questions — its layers, its registry, its file system, its multiuser GUI. This lesson walks that other pole in the same discipline as the first three. Watch the ledger grow as we go.',
  },
  {
    kind: 'para',
    text: 'The method is not a tour. A tour lists features; we keep a ledger. Think of the ledger as a notebook with a row for every problem. An operating system, this book has insisted since chapter 1, is a small set of managers solving a fixed set of problems. It must name things. It must configure itself. It must store things durably — safely, so they survive. And it must share one machine among many users. Unix priced those problems one way — everything is a file, configuration is text, durability is a journal, users are sessions. Windows priced the same problems a different way — objects and handles, the registry, NTFS, terminal services. This lesson prices every Windows answer against the Unix answer you already own, row by row. Why row by row? Because the comparison is where the understanding — and the marks — live.',
  },
  {
    kind: 'para',
    text: 'Scope, honestly stated: Windows is enormous, and one lesson cannot walk it all. So we walk the four censuses the examination lines actually carry. The design census — the layers, from the hardware abstraction layer up to the environment subsystems, and the hybrid honesty of how they are composed. The registry census — the centralised configuration store, its five roots, its keys and values, set against the scattered text files of /etc. The NTFS census — a journaling file system whose master file table is the inode census’s cousin, with the small-file win and the metadata journal that bridges straight back to chapter 7’s durability ledger. And the terminal-services census — sessions, fast user switching, and the remote-desktop line, against Unix’s multi-seat honesty. Four walks, one lesson, every row priced.',
  },
  {
    kind: 'para',
    text: 'Windows 10 is the version the syllabi name, and the facts in this lesson are the ones that have held across the whole NT family — the design lineage that began as “new technology” and runs in one continuous line to the desktop you have probably used today. Where a fact is version-shy, we say so. Where a fact has held for three decades, that is itself the lesson: an operating system’s oldest decisions are usually its strongest ones. Old and still standing means well chosen.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ledger is the spine',
    text: 'Every section of this lesson ends with the same move: price the Windows answer against the Unix one. That move is not patriotism for a pole; it is the discipline of the whole book — two implementations of the same manager problems, each honest about what it centralises and what it pays. The examination lines ask the contrast directly; the ledger you build here is the answer bank. Fill in every row as you go.',
  },
  { kind: 'heading', text: 'The design census: a hybrid in layers' },
  {
    kind: 'para',
    text: 'Start with the census of goals, because the layers exist to serve them. Think of a wish list pinned above a workbench. Microsoft’s stated design goals for Windows: security, reliability, compatibility, high performance, extensibility, portability, and international support — with energy efficiency and dynamic device support added as the hardware world shifted. Read that list against Unix’s implicit goals and the family resemblance is immediate: every serious operating system wants the same seven things. So the poles differ in the prices they pay. Windows chose compatibility as a first-class constraint — a shim engine that can look bug-for-bug compatible with old versions, and thunking layers translating between bitness worlds — because its market demanded that old programs keep running. Unix, rebuilt from source for decades, could afford to break things more often.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'security — access checks on every object, exploit mitigations, digitally signed code',
      'reliability — stress testing, constant tracing, moving code out of the kernel into services',
      'compatibility — the shim engine, the thunking layers, bug-for-bug fidelity with old versions',
      'high performance — symmetric multiprocessing, per-processor data, asynchronous I/O',
      'extensibility — a layered architecture and loadable drivers for new devices and file systems',
      'portability — written in C and C++, very little assembly, and the HAL beneath it all',
      'international support — UNICODE as the native character code',
      'the newer pair — energy efficiency and dynamic device support, added as hardware shifted',
    ],
  },
  {
    kind: 'para',
    text: 'Now the layers themselves, bottom to top. The hardware abstraction layer — the HAL — is a library loaded with the kernel that hides chipset differences: how interrupts are delivered, how memory is mapped for devices, how DMA is set up, what the motherboard expects. Think of it as the translator who speaks motherboard, so the kernel never has to learn every dialect. The kernel above it is written against HAL interfaces rather than against hardware, and that is what lets one set of kernel and driver binaries serve many chipsets. The history prices the choice honestly: more than 450 HAL variants once existed to cover the PC zoo; standards and market consolidation reduced the AMD64 port of Windows 10 to a single HAL, while the ARM systems-on-chip now load HAL extensions — small libraries pulled in for the detected interrupt controller, timer, and DMA parts. The kernel layer proper is small and severe: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the switch between user mode and kernel mode through the system-call interface. Its dispatcher core is never paged out and never preempted. Small, severe, always awake.',
  },
  {
    kind: 'para',
    text: 'Above the kernel sits the executive — the kernel-mode services that every subsystem shares. Picture one big help desk that every program shares. The census this lesson pins names five managers inside it: the object manager, which names and guards the kernel’s entities; the process manager, for processes, threads, and jobs; the virtual-memory manager, for address spaces, paging, and working sets; the I/O manager, for drivers and file systems; and the security reference monitor, which performs the access check every time a handle is opened. The honest footnote: the executive contains more than two dozen services in total — the cache manager, the configuration manager that owns the registry, the plug-and-play and power managers, the advanced local procedure-call facility — and this lesson meets several of them again by name when the registry and NTFS sections need them. Above the executive, in user mode, sit the environment subsystems: the personalities. The original charter planned several — OS/2 and POSIX were both on it — and Win32 became the native one. The subsystem model is deprecated today, with the Win32 personality the survivor, and a newer mechanism carries the idea forward: Pico Providers, the machinery under the Windows Subsystem for Linux, which loads unmodified Linux ELF binaries onto a reimplementation of the Linux kernel that shares no code with Linux.',
  },
  {
    kind: 'para',
    text: 'One executive service deserves its price now, because the whole lesson leans on it. Windows names its kernel entities — files, registry keys, devices, ports, drivers, mutexes, events, processes, threads — as objects managed by the object manager, reached through opaque handles held in a per-process handle table. It works like a coat-check ticket: hand in your bag, get a ticket, show the ticket to get the bag back. The handle is that ticket. And here is the two-pole moment of the design census: the object manager maintains the Windows internal namespace, an abstract, in-memory hierarchy of directory objects — in contrast to Unix, which roots the system namespace in the file system itself. Nothing in Windows requires the disk to name a mutex; the namespace lives in memory, visible only through specialised tools. The drive letters you type are symbolic links in that namespace: \\Global??\\C: links to a device object such as \\Device\\HarddiskVolume2, the mounted volume. When the price is finally paid — when you open C:\\foo\\bar.doc — the object manager resolves the link, finds the volume’s device object, and hands the rest of the name to the file system through the object type’s parse procedure, which is exactly the grafting move a Unix mount performs at a mount point.',
  },
  {
    kind: 'figure',
    caption: 'The Windows layers as a stack — a tower of helpers, one per job. User mode holds the applications, the environment subsystem (the Win32 personality, a user-mode server), and the system processes and services; the dashed red line is the user/kernel boundary. Kernel mode holds the executive (object, process, VM, I/O, and security reference monitor managers — plus the cache, configuration, plug-and-play, and power managers), the kernel (scheduling, context switching, interrupt and exception dispatch), and the drivers — including the window manager and GDI, the GUI that moved into the kernel in NT 4.0. Beneath sit the HAL with its extensions, then hardware. The side panel states the hybrid honesty and its Unix price.',
    svg: os84WindowsLayersSvg(),
  },
  {
    kind: 'para',
    text: 'Read the stack bottom-up and the pricing writes itself. The HAL is what portability looks like when it is a layer rather than a discipline: Unix achieves the same end with a small amount of architecture-specific code inside one kernel, written per processor family rather than per chipset. The executive is what Unix folds into its monolithic kernel without naming: the object manager, the process manager, the VM manager, the I/O manager, the security reference monitor are all present in Unix too, unnamed. The environment subsystems are the microkernel’s signature move — the personality as a user-mode server — and Unix keeps its personality (glibc, the shell) in userland as well, but never formalised it as a subsystem. And the exception that proves the pricing: since Windows NT 4.0, the window manager and the graphics device interface have run in kernel mode, bought for performance at a documented cost in reliability and security — the one place where Windows is the more monolithic pole, since Unix keeps its graphics in userland.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The VMS in the family',
    text: 'The design census has a parent, and every family has stories. In 1988 Microsoft hired Dave Cutler, the architect of DEC’s VAX/VMS, and gave him the charter for a “new technology” portable operating system — NT. The HAL, the layered executive, the object namespace: that lineage is why Windows names its entities objects, and why portability was a design goal from the first line of code. When the examination asks why Windows runs on several instruction-set families, the HAL is the one-word answer — and now you know the story standing behind it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'HAL (hardware abstraction layer)',
        def: 'The library, loaded with the kernel, that hides chipset differences — interrupt delivery, device memory mapping, DMA setup, motherboard specifics — behind one virtual hardware interface, so one kernel and one driver binary set serves many chipsets. In five-year-old words: the HAL is a translator who speaks every motherboard’s language, so the kernel never has to learn them all.',
      },
      {
        term: 'kernel (the Windows layer)',
        def: 'The small, severe layer above the HAL: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the switch between user mode and kernel mode through the system-call interface. In five-year-old words: the kernel is the quiet boss who decides who runs next, and it never leaves its post.',
      },
      {
        term: 'executive',
        def: 'The kernel-mode services all subsystems share — the object manager, process manager, VM manager, I/O manager, and security reference monitor among more than two dozen in total, including the cache, configuration, plug-and-play, and power managers. In five-year-old words: the executive is the big help desk the whole computer shares.',
      },
      {
        term: 'environment subsystem',
        def: 'A user-mode personality that presents an operating-system interface to applications — Win32 is the survivor; OS/2 and POSIX were the original charter; Pico Providers (the Windows Subsystem for Linux) carry the idea today. In five-year-old words: it is the costume the machine wears so your programs feel at home.',
      },
      {
        term: 'hybrid (the Windows composition)',
        def: 'Microkernel-inspired layering — a user-mode personality and client-server message passing — with monolithic delivery: the executive, kernel, drivers, and (since NT 4.0) the graphics stack all load in kernel mode as one image. In five-year-old words: it is dressed like a team of small helpers, but it ships as one big block.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The layers priced against the Unix pole',
    steps: [
      'Take the bottom first: the HAL hides chipset differences behind one interface — the Unix price for the same portability is the architecture-specific code inside its own kernel, written per processor family, not per chipset.',
      'So, the kernel layer: scheduling, synchronisation, interrupt and exception dispatch, and the user/kernel switch — the piece Unix simply calls its kernel’s core, and Windows keeps deliberately small and severe.',
      'Now the executive: object, process, VM, I/O, and security reference monitor — the services Unix folds into its monolithic kernel without naming them as components. Windows names them, and the naming is the examinable census.',
      'Take the personalities: the environment subsystems run in user mode as servers, a client-server design like Mach — where Unix keeps its personality (glibc, the shell) in userland too, but never as a formal subsystem.',
      'Check the exception that proves the pricing: since NT 4.0 the window manager and GDI run in kernel mode, while Unix keeps graphics in userland — the one row where Windows is the more monolithic pole.',
      'Hence the census in one line: HAL, kernel, executive, subsystems — layered like a microkernel, delivered like a monolith, and every layer priced.',
    ],
    answer: 'The four layers are the HAL, the kernel, the executive, and the environment subsystems. The composition is hybrid — microkernel-inspired layering with monolithic delivery — and the GUI has lived inside the kernel since NT 4.0.',
  },
  { kind: 'heading', text: 'The registry: one tree for configuration' },
  {
    kind: 'para',
    text: 'Where does an operating system keep its configuration? The Unix answer, walked in lesson 8.1, is scattered text files: /etc is a directory of small files, one per service — readable with cat, editable with any editor, searchable with grep, comparable with diff — and the per-user half lives in the home directory as dotfiles. Every program that reads its configuration must parse text; every program that writes it must format it; nothing enforces a schema — a schema is the agreed shape of the data — and nothing sends a notification when a file changes. The Windows answer is the registry: a centralised configuration store, managed by the executive’s configuration manager, holding the state in hive files — separate hives for system information, for each user’s preferences, for software, for security, and for boot options, with packaged applications carrying their own application hives since Windows 8. One big binder instead of notes pinned everywhere.',
  },
  {
    kind: 'para',
    text: 'The shape of the store is a tree, and the word is exact. Keys are the directories of that tree; each key can hold values, and the values are typed at the Win32 API layer: a UNICODE string, a 32-bit integer, untyped binary data. Here is the small print worth a mark: the registry itself treats all values the same — the typing is a convention of the API layers above it, which is why nothing technically prevents a “32-bit integer” from being a 999-byte string — and the honest abuse follows: in practice the registry is often used as a general-purpose database and even as an interprocess-communication mechanism, because it is there, it is central, and it is typed. A store this convenient accumulates uses its designers never wrote on the charter.',
  },
  {
    kind: 'para',
    text: 'The five roots — the repeat marks — are the exam census of this section. Windows presents the registry as exactly five top-level keys, and every path you will ever be asked about starts with one of them. Learn them like five friends’ names.',
  },
  {
    kind: 'table',
    caption: 'The registry census: the five roots with their honest one-liners.',
    head: ['the root', 'the honest one-liner'],
    rows: [
      ['HKEY_CLASSES_ROOT', 'file associations and COM class registrations — which program owns which file type'],
      ['HKEY_CURRENT_USER', 'the preferences of the logged-on user — the per-user branch'],
      ['HKEY_LOCAL_MACHINE', 'machine-wide settings — they apply to every user and to the boot itself'],
      ['HKEY_USERS', 'the profile hives of all loaded users — HKEY_CURRENT_USER is the current user’s window into it'],
      ['HKEY_CURRENT_CONFIG', 'the current hardware profile — the dress the machine is wearing today'],
    ],
  },
  {
    kind: 'para',
    text: 'Two properties complete the census, both priced against /etc. First, registry keys are objects — the object manager from the design census manages them — and a key exposes an event, so a thread can register for change notification and wait: when the key or any of its values is modified, the configuration manager signals the event, and the program adapts without a restart. No text file in /etc sends an event; the Unix program must poll or reload. Second, the store is guarded: a two-phase commit transactional algorithm protects individual keys and values as they are updated, self-healing routines detect certain corruptions, and before significant changes — an operating-system update, a driver install — Windows writes a system restore point, a copy of the hives that can be rolled back to. The registry’s recovery story is engineered; /etc’s recovery story is a backup and good habits.',
  },
  {
    kind: 'figure',
    caption: 'The two configuration trees side by side. Left: the registry — one tree under the configuration manager, five roots (CLASSES_ROOT, CURRENT_USER, LOCAL_MACHINE, USERS, CURRENT_CONFIG), keys nesting like directories and holding typed values in hive files. Right: the Unix answer — /etc with one text file per service (fstab, passwd, sshd_config) and the home directory’s dotfiles. The price panel prices both: centralised typing, events, and transactions against transparency and toolability.',
    svg: os84RegistryTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Now the price, both ways, because the ledger demands it. The registry centralises: one API, typed values, change notifications, transactions, one tree to search. It pays in opacity — the on-disk format is a binary hive, not a text file; you cannot grep a hive, you cannot read one with cat, and a corrupted hive can take the boot with it, which is why the restore points exist. The Unix answer pays the mirror image: every configuration file is transparent, toolable, diffable — and independently corruptible, unschemed, and silent. A mangled fstab breaks mounting but nothing else, and the file is its own documentation, comments and all. So: centralise and type, or scatter and stay readable. This is the syllabus’s favourite contrast in both directions, and the honest answer is that each pole chose what its ecosystem needed.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The single point of failure, priced',
    text: 'The registry’s centralisation has a failure mode /etc does not: everything in one store means one corruption point for everything. Windows answers with restore points, self-healing, and transactional updates — but the honest line is that a damaged hive is a boot-time event, while a damaged text file in /etc is a one-service event. When a question asks why Unix kept text files, this asymmetry is half the answer. The other half is the tool ecosystem — grep, diff, and friends — that presupposes text. Tools need plain text the way you need readable handwriting.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The registry, walked: where a setting lives',
    steps: [
      'Take a machine-wide fact — a driver’s start configuration, which must apply to every user of the PC and to the boot itself: it lives under HKEY_LOCAL_MACHINE, the machine-wide root.',
      'So, a per-user fact — the desktop’s wallpaper, the chosen theme: HKEY_CURRENT_USER, the logged-on user’s branch, stored in that user’s hive under HKEY_USERS.',
      'Now a file-association fact — which program opens a .txt file: HKEY_CLASSES_ROOT, the file-association and COM root.',
      'Check the Unix prices for the same three facts: the driver is a line in a text file under /etc; the wallpaper is a dotfile in the home directory; the association is a desktop-environment setting — scattered, textual, per-service.',
      'Hence the rule you can carry to any question: machine-wide and boot-critical goes to HKEY_LOCAL_MACHINE; per-user goes to HKEY_CURRENT_USER; and the two roots questions ask about least — HKEY_USERS and HKEY_CURRENT_CONFIG — hold the loaded profiles and the current hardware profile.',
    ],
    answer: 'Machine-wide settings live under HKEY_LOCAL_MACHINE; per-user preferences under HKEY_CURRENT_USER, the current user’s window into HKEY_USERS; file associations under HKEY_CLASSES_ROOT; the current hardware profile under HKEY_CURRENT_CONFIG — against Unix’s /etc text files and home-directory dotfiles.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The five roots are repeat marks',
    text: 'GATE CSE S8 and UGC NET U5 have asked the registry roots as a one-liner for years: name all five, and know which one a given setting belongs under. The pairing that carries the most marks is HKEY_LOCAL_MACHINE (machine-wide) against HKEY_CURRENT_USER (the logged-on user) — everything else in the census hangs off that distinction. Say them like five friends’ names, and place any setting in seconds.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'registry',
        def: 'The centralised configuration store: a hierarchical namespace of keys holding values, managed by the executive’s configuration manager and persisted in hive files — against Unix’s scattered text files in /etc. In five-year-old words: one big binder where the whole computer keeps its settings, instead of notes pinned all over the school.',
      },
      {
        term: 'hive',
        def: 'One on-disk file of registry data — separate hives for system information, each user’s preferences, software, security, and boot options, plus per-application hives for packaged applications. In five-year-old words: a hive is one drawer of the binder — the whole drawer lives in one file.',
      },
      {
        term: 'key (registry)',
        def: 'A node of the registry tree — the directory analogue; keys nest, and each can hold values. In five-year-old words: a key is a folder inside the binder, and folders can hold smaller folders.',
      },
      {
        term: 'value (registry)',
        def: 'A typed piece of configuration data under a key — UNICODE string, 32-bit integer, or untyped binary at the Win32 API layer; the registry itself treats all values alike. In five-year-old words: a value is one index card in the folder, with the kind of writing stamped on its corner.',
      },
    ],
  },
]

// ==================== seat 84 — part-os84-b.ts ====================

// ==================== seat 8.4, part b — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builders: THE MFT ROW + THE TWO-POLE LEDGER (both used in this part, self-contained).

function os84MftRowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    'record 0 — the MFT itself',
    'record 1 — the MFT mirror',
    'record 2 — the log file',
    'volume · bitmap · boot · root dir…',
    '— more metadata files —',
    '· · ·',
    'record n — bigvid.mkv',
    'record n+1 — note.txt',
  ]
  const tableRows = rows
    .map((t, i) => {
      const topY = 90 + i * 30
      const textY = topY + 19
      const isNote = i === 7
      const fill = isNote ? `<rect x="24" y="${topY}" width="240" height="30" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>` : ''
      const sep = i === 0 || isNote ? '' : `<line x1="24" y1="${topY}" x2="264" y2="${topY}" stroke="#94a3b8" stroke-width="1"/>`
      const color = i === 4 || i === 5 ? '#64748b' : '#1e293b'
      return `${sep}
  ${fill}
  <text x="36" y="${textY}" font-size="10.5" fill="${color}" ${F}>${t}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The master file table: an array of records, one row per file. The left table shows record 0 the MFT itself, record 1 the MFT mirror, record 2 the log file, the volume, bitmap, boot and root-directory metadata files, then record n for a large video and record n+1 for a small note. Zoomed right: the large file’s record holds header, standard info, file name, and a DATA pointer cell — the bytes live in extents on the volume; the small file’s record holds header, standard info, file name, and the DATA itself, resident, the small-file win. The margin chip states the file reference: 64 bits, a 48-bit record number plus a 16-bit sequence number." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os84mA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE MASTER FILE TABLE — ONE ROW PER FILE</text>
  <text x="380" y="42" text-anchor="middle" font-size="11.5" fill="#334155" ${F}>the inode census’s cousin — even the metadata lives in files</text>

  <rect x="24" y="60" width="240" height="276" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="24" y="60" width="240" height="30" rx="8" fill="#2563eb"/>
  <text x="144" y="79" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the master file table</text>
  ${tableRows}

  <rect x="24" y="352" width="240" height="64" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="144" y="370" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>the file reference:</text>
  <text x="144" y="386" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>64-bit = 48-bit record number</text>
  <text x="144" y="402" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>+ 16-bit sequence number</text>

  <path d="M 264 289 L 288 289 L 288 122 L 294 122" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os84mA)"/>
  <path d="M 264 319 L 278 319 L 278 292 L 294 292" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os84mA)"/>

  <rect x="300" y="60" width="436" height="124" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="518" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>bigvid.mkv — the data does NOT fit: a pointer row</text>
  <rect x="312" y="92" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="357" y="113" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>header</text>
  <rect x="410" y="92" width="104" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="462" y="113" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>standard info</text>
  <rect x="522" y="92" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="567" y="113" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>file name</text>
  <rect x="620" y="92" width="104" height="34" rx="5" fill="#2563eb"/>
  <text x="672" y="113" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>DATA — pointer</text>
  <text x="518" y="144" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the record holds pointers to the extents (LCN runs) on the volume</text>
  <text x="518" y="162" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>fragmented files grow overflow records the base row points to</text>

  <rect x="300" y="228" width="436" height="124" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="518" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>note.txt — small file: the data RESIDES in the record</text>
  <rect x="312" y="260" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="357" y="281" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>header</text>
  <rect x="410" y="260" width="104" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="462" y="281" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>standard info</text>
  <rect x="522" y="260" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="567" y="281" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>file name</text>
  <rect x="620" y="260" width="104" height="34" rx="5" fill="#7c3aed"/>
  <text x="672" y="281" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>DATA — resident</text>
  <text x="518" y="312" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the bytes themselves fit inside the record — one row, one read</text>
  <text x="518" y="330" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>no extents to follow, no second seek to pay</text>

  <rect x="300" y="368" width="436" height="48" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="518" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>THE SMALL-FILE WIN — when the data fits, the record holds it directly</text>
  <text x="518" y="404" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>the MFT row is the file’s storage — one read, no extents</text>
</svg>`
}

function os84TwoPoleLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const ledger: [string, string, string[], string, string[]][] = [
    [
      'naming',
      'what things are',
      ['everything is a file', 'devices, processes, the pipe — one verb', 'set: open · read · write · close'],
      'the object namespace',
      ['typed objects reached by handles; the', 'namespace is in memory — drive letters', 'are symbolic links into it'],
    ],
    [
      'configuration',
      'where state lives',
      ['text configuration', 'scattered through /etc — one service,', 'one file; greppable, diffable, no schema'],
      'the registry',
      ['one tree, five roots, typed values in hives —', 'centralised, transactional, notifiable, but', 'opaque on disk'],
    ],
    [
      'the user seat',
      'how users are served',
      ['the terminal and the pipe', 'small tools wired by |; graphics lives in', 'userland — the shell is a program'],
      'the graphical subsystem',
      ['the window manager and GDI in the kernel', 'since NT 4.0; the API surface is Win32,', 'the sessions are the users’ seats'],
    ],
    [
      'composition',
      'how it ships',
      ['the monolithic kernel', 'one image, one fault domain — the', 'personality (glibc, the shell) in userland'],
      'the hybrid, honestly',
      ['HAL · kernel · executive · user-mode', 'subsystems — layered like a microkernel,', 'shipped as one kernel-mode image'],
    ],
  ]
  const rowBlocks = ledger
    .map(([label, sub, unixL, winT, winL], i) => {
      const y = 78 + i * 82
      const mid = y + 37
      return `<rect x="24" y="${y}" width="110" height="74" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="79" y="${y + 30}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>${label}</text>
  <text x="79" y="${y + 48}" text-anchor="middle" font-size="10" fill="#334155" ${F}>${sub}</text>
  <rect x="138" y="${y}" width="290" height="74" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="283" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${F}>${unixL[0]}</text>
  <text x="283" y="${y + 42}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${unixL[1]}</text>
  <text x="283" y="${y + 58}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${unixL[2]}</text>
  <rect x="436" y="${y}" width="300" height="74" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="586" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${F}>${winT}</text>
  <text x="586" y="${y + 42}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${winL[0]}</text>
  <text x="586" y="${y + 58}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${winL[1]}</text>
  <line x1="428" y1="${mid}" x2="436" y2="${mid}" stroke="#d97706" stroke-width="1.4"/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 470" role="img" aria-label="The two-pole ledger as a table with four rows. Naming: everything is a file, one verb set, against the object namespace — typed objects reached by handles, drive letters as symbolic links. Configuration: text configuration scattered through /etc against the registry — one tree, five roots, typed values in hives. The user seat: the terminal and the pipe, graphics in userland, against the graphical subsystem — the window manager and GDI in the kernel since NT 4.0, the Win32 API surface. Composition: the monolithic kernel against the hybrid — HAL, kernel, executive, user-mode subsystems, layered like a microkernel shipped as one kernel-mode image. The bottom band: neither column is a rebuttal — the same manager problems, two disciplined answers." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TWO-POLE LEDGER — TWO DISCIPLINED ANSWERS</text>
  <rect x="24" y="44" width="712" height="26" rx="6" fill="#334155"/>
  <text x="79" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the problem</text>
  <text x="283" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>THE UNIX POLE — lessons 8.1 to 8.3</text>
  <text x="586" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>THE WINDOWS POLE — this lesson</text>
  ${rowBlocks}
  <rect x="24" y="414" width="712" height="44" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="432" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>NEITHER COLUMN IS A REBUTTAL — the same manager problems, two disciplined answers</text>
  <text x="380" y="448" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>price both: what each centralises, what each leaves to tools, where each puts the fault domain</text>
</svg>`
}

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'NTFS: the inode’s cousin, journalled' },
  {
    kind: 'para',
    text: 'The native file system for local Windows volumes is NTFS, and the first honest sentence about it is that it is a journaling file system — the durability design chapter 7 built returns wearing different clothes. The feature census before the depth: NTFS controls access with ACLs on individual files, where the older FAT file system — still common on removable media precisely because cameras and every other device can read it — cannot restrict access at all. NTFS adds multiple data streams, UNICODE names, sparse files, compression, volume shadow copies, and very large files and file systems. The two features that carry the marks, though, are the master file table and the log. This section walks them in that order: one row first, then one promise notebook.',
  },
  {
    kind: 'para',
    text: 'Ground terms first, like learning the names of things in a new classroom. The fundamental NTFS entity is the volume — created by the logical disk management utility on a partition, occupying a device, a portion of one, or several. NTFS does not see sectors; it allocates in clusters. Think of clusters as little boxes of storage, all the same size. The cluster size is a power of two, fixed at format time — the default is 4 KB on volumes larger than 2 GB — addressed by logical cluster numbers running from the beginning of the device. Then the sentence every Unix hand should read twice: a file in NTFS is not a simple byte stream — it is a structured object consisting of typed attributes, each attribute an independent byte stream that can be created, read, written, and deleted. Standard attributes include the file name (or names, if the file has aliases such as an MS-DOS short name), the creation time, and the security descriptor; user data lives in data attributes — most files carry one unnamed data attribute, and additional named data streams can hold things like image thumbnails. Unix’s inode-plus-data model is right there underneath; the difference is that the attributes are named streams rather than fixed slots.',
  },
  {
    kind: 'para',
    text: 'The master file table — the MFT — is the inode census’s cousin, and the family resemblance is the exam’s favourite fact. Picture a class register: one row per child, every child accounted for. Every file on the volume is described by one or more records in an array: the MFT, one row per file, with the record size chosen when the file system is created (records range from 1 to 4 KB). Small attributes are resident — they live inside the MFT record itself. Large attributes are nonresident — they occupy extents on the device, and the record holds pointers to the extents, like a row that holds a map to the cubby instead of the coat. And the small-file win, stated exactly as the census pins it: for a small file, even the data attribute fits inside the record — the record holds the data directly, so reading the row returns the file, with no extents to follow and no second seek to pay. A file with many attributes, or one fragmented enough to need many pointers, outgrows a single record; it is then described by a base file record that points to overflow records holding the rest.',
  },
  {
    kind: 'figure',
    caption: 'One MFT row, zoomed twice — the class register, up close. The left table is the array — one row per file, and the first rows are the metadata itself: record 0 the MFT, record 1 the mirror, record 2 the log file. Top right: bigvid.mkv’s record holds a DATA pointer — the bytes live in extents on the volume. Bottom right: note.txt’s record holds the DATA itself, resident — the small-file win. The margin chip gives the file reference: 64 bits, a 48-bit record number plus a 16-bit sequence number.',
    svg: os84MftRowSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure’s margin with the examiner’s eye. Each file on the volume has a unique file reference: a 64-bit quantity made of a 48-bit file number — which is the record number, the array slot in the MFT — and a 16-bit sequence number, incremented every time an MFT entry is reused. Why a sequence number? It is the honesty mechanism: it lets NTFS catch a stale reference to a deleted file after the slot has been recycled for a new one. It is an internal consistency check, and the cousin is exact — the same job the inode table’s generation counters do on the Unix side. Two families, one trick.',
  },
  {
    kind: 'para',
    text: 'Now the fact that delights every census-taker: NTFS’s own metadata are stored in files. Yes — even the bookkeeping is files. The first file is the MFT itself. The second file is a copy of the first 16 entries of the MFT, the recovery spare used if the MFT is damaged. The log file — the third metadata file — records all metadata updates, and it is the bridge back to chapter 7. The next few files are special in purpose too, and the table below keeps the census. The elegance is quiet but real: because all the metadata live in actual files, the cache manager caches them with the same machinery it uses for ordinary data — one caching path, no special cases. And the directories? Each directory keeps a B+ tree index of the file names in it — every root-to-leaf path the same length — with each entry holding the name, the file reference, and a cached copy of the update timestamp and file size, so a directory listing can be generated without visiting each file’s MFT record. A tidy register makes roll call quick.',
  },
  {
    kind: 'table',
    caption: 'The NTFS metadata census — the files that describe the file system.',
    head: ['the metadata file', 'its job'],
    rows: [
      ['the MFT (record 0)', 'the table itself — one row per file on the volume'],
      ['the MFT mirror (record 1)', 'a copy of the first 16 entries — the recovery spare'],
      ['the log file (record 2)', 'records all metadata updates — the journal, the bridge to chapter 7'],
      ['the volume file', 'the volume’s name, the NTFS version, the dirty bit that summons a consistency check'],
      ['the attribute-definition table', 'which attribute types the volume uses, and what may be done to each'],
      ['the root directory', 'the top of the namespace’s B+ tree'],
      ['the bitmap file', 'which clusters are allocated and which are free'],
      ['the boot file', 'the startup code, at a fixed address, holding the physical address of the MFT'],
      ['the bad-cluster file', 'the ledger of bad areas, used in error recovery'],
    ],
  },
  {
    kind: 'para',
    text: 'The recovery design, and the bridge. In NTFS, all file-system data-structure updates are performed inside transactions. Before a metadata structure is altered, the transaction writes a log record carrying redo and undo information; after the change, it writes a commit record. Periodically — usually every five seconds — a checkpoint record is written, and records before the checkpoint can be discarded, so the log does not grow without bounds. After a crash, the first time the volume is accessed, NTFS recovers by processing the log: redo the operations of committed transactions, undo the operations of transactions that never committed. The log itself is a metadata file of fixed maximum size with two sections — the logging area, a circular queue of records, like a ring of cards that wraps around, and the restart area, holding two copies of the recovery context so that even the instructions for recovery survive a crash that damages one of them.',
  },
  {
    kind: 'algorithm',
    title: 'NTFS metadata recovery — the log walk',
    lines: [
      { code: 'before altering a metadata structure: write the log record (redo + undo)', note: 'the write-ahead promise — the record precedes the change' },
      { code: 'alter the structure — the MFT row, the bitmap, the directory index', note: 'the files NTFS keeps about files' },
      { code: 'write the commit record', note: 'the transaction succeeded; its changes must survive' },
      { code: 'checkpoint — usually every five seconds', note: 'records before the checkpoint are discardable; the log stays bounded' },
      { code: 'after a crash, at first access: scan from the restart area', note: 'recovery happens the first time the volume is touched' },
      { code: 'redo committed transactions; undo uncommitted ones', note: 'the metadata returns to a consistent state' },
    ],
    note: 'Compare fsck’s approach — check every structure on the volume, slowly, deleting what does not parse — against replaying a bounded log in seconds. Chapter 7 priced this exact trade; NTFS is the other pole’s answer on the same card.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 7 returns, wearing different clothes',
    text: 'The durability ledger of lesson 7.4 — journal the metadata changes, replay after a crash, and never promise the user data — is NTFS’s log file almost clause for clause: write-ahead records, commit markers, checkpoints, redo-then-undo. Two ecosystems that disagree about nearly everything else agreed about durability. Sit with that a moment. Given the same problem, two very different design houses wrote nearly the same answer. That convergence is the strongest evidence in this chapter that the manager problems are real.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the journal does NOT promise',
    text: 'The guarantee is honest and narrow: after recovery, the file-system metadata is consistent — the structures NTFS keeps about files. User-file contents are not guaranteed; a document mid-write at the moment of the crash may be stale or partial, with its metadata perfectly intact. The promise was the ledger, not the page. The other disambiguation the exam likes: the change journal is a different mechanism — it notifies services such as the search indexer and the file-replication service of file changes; the log file is the one that survives crashes. Two journals, two jobs. Do not mix them up.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'master file table (MFT)',
        def: 'The array of records, one row per file, that describes every file on an NTFS volume — the inode census’s cousin; the first files in the table are the file system’s own metadata. In five-year-old words: the class register of the whole volume — one row for every file, even for the register itself.',
      },
      {
        term: 'resident attribute',
        def: 'An attribute small enough to live inside the MFT record — including, for a small file, the data itself: the small-file win, the whole file returned in one read of its row. In five-year-old words: small things fit right in their row — open the row and there is the whole file.',
      },
      {
        term: 'log file',
        def: 'The metadata file that records all metadata updates with redo and undo information, commit records, and checkpoints — the write-ahead journal that makes NTFS recoverable. In five-year-old words: the promise notebook — write the plan first, and after a crash, replay the plans.',
      },
      {
        term: 'change journal',
        def: 'The other journal — a record of file changes for user-mode services such as indexing and replication; it is not the crash-recovery mechanism. In five-year-old words: a doorbell list for helper programs, not the recovery notebook.',
      },
    ],
  },
  { kind: 'heading', text: 'Terminal services: the session architecture' },
  {
    kind: 'para',
    text: 'The last census is the multiuser one, and it begins with a confession: the PC was envisioned as a personal computer — an inherently single-user machine, like one toothbrush for one mouth — yet Windows 10 is a multiuser operating system, supporting simultaneous access through distributed services or through multiple instances of the GUI via Windows Terminal Services. The unit is the session: each user logged on with the GUI has a session created to represent the environment they will use and to contain all the processes needed to run their applications. Multiple sessions exist at once on one machine — several parties in one house, each behind its own door. On client editions, though, there is a single console — all the monitors, keyboards, and mice attached to the PC — and only one session can be connected to that console at a time.',
  },
  {
    kind: 'para',
    text: 'From the logon screen displayed on that console, users create new sessions or attach to an existing one — and this is fast user switching: users preempt each other at the console of a PC without having to log off and log on. Picture one swing shared politely: you hop off mid-game, and the game keeps playing for you while the next child sits. The machine multiplexes the keyboard, mouse, and monitor between the live sessions; the first user’s processes keep running, their session intact, while the second user works. Price it against the Unix pole, where multiuser is the cradle heritage: a Unix login is a session with a controlling terminal — the timesharing design chapter 2 sketched — and sharing a Unix box traditionally meant logging out, opening another virtual terminal, or carrying the session over the network. Windows made the same capability a GUI-first object: the session, with its own subsystem instance, its own input state, its own desktop.',
  },
  {
    kind: 'para',
    text: 'The remote-desktop line extends the session across the network. A user on one PC can create a new session or connect to an existing session on another computer — the remote desktop — through the Remote Desktop Protocol, RDP. It is like a video call to another computer: its screen appears, and you may play in it. Users employ it to reach a session on a work PC from a home PC; support employs its mirroring feature, where a remote helper shares the same session as the console user — watching the actions, or taking control to resolve a problem. And the corporate form: machines dedicated as terminal servers, each handling hundreds of remote-desktop sessions — thin-client computing, where the desktop lives in the data centre and the client is a viewport. The Unix cousin is ssh — the network returns a shell — and before it the serial line; both poles answer the same manager problem, many users on one machine, with a session abstraction and a protocol to carry it.',
  },
  {
    kind: 'para',
    text: 'Session 0 is the honesty footnote that makes the architecture precise. The first session is not a user’s at all: it runs the system-wide background processes — the security subsystem, the service control manager and its services. Each session gets its own instance of the subsystem machinery, and the Win32 environment subsystem process runs in every session precisely because mouse and keyboard input must be handled per user. The session manager — the init cousin, created by the kernel at boot — establishes the sessions. So when the examination asks what is per-session, the census answers: the GUI environment, the processes, the input state, one subsystem instance; and what is shared: session 0’s services, the kernel, the executive, the one machine. Your room, your things — but one shared roof.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Sessions, priced against ttys',
    text: 'The examination line on this census is usually a two-mark statement: fast user switching keeps multiple sessions alive while only one attaches to the console, and a remote desktop is a session on another machine carried by RDP. Say those two lines and the marks are yours. For a longer answer, volunteer the Unix contrast: every Unix login is a session too — the controlling terminal, the process group — and ssh carries it over the network; Windows simply made the GUI the first-class citizen of the session rather than a program running inside it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'session',
        def: 'The per-user GUI environment on a Windows machine — the environment plus all the processes needed to run the user’s applications; multiple sessions live at once, and one console attaches to one at a time. In five-year-old words: your own room at school — your desk, your projects — inside a building everyone shares.',
      },
      {
        term: 'fast user switching',
        def: 'The console’s multiplexing of keyboard, mouse, and monitor between live sessions — users preempt each other at the console without logging off. In five-year-old words: taking turns on one swing without ending anyone’s game.',
      },
      {
        term: 'Remote Desktop Protocol (RDP)',
        def: 'The protocol that carries a session to another machine — the remote-desktop line of terminal services. In five-year-old words: the video call that shows you another computer’s room and lets you play in it.',
      },
      {
        term: 'terminal server',
        def: 'A machine dedicated to hosting many remote-desktop sessions — hundreds per server, the thin-client corporate form. In five-year-old words: one big computer that lends its room to many visitors at once.',
      },
    ],
  },
  { kind: 'heading', text: 'The two-pole ledger, closed' },
  {
    kind: 'para',
    text: 'Now draw the ledger this lesson has been keeping all along. The Unix pole, as lessons 8.1 through 8.3 walked it: everything is a file — devices, processes, the pipe. One tree rooted at /, grafted by mount, resolved from the root down. Configuration is text, scattered through /etc and the dotfiles. The tools are small and piped, the vertical bar wiring one command’s stdout into the next command’s stdin. And the composition is one monolithic kernel with its personality in userland. The Windows pole, as this lesson walked it: the object namespace — kernel entities as typed objects reached by handles, the namespace in memory, drive letters as symbolic links into it. The registry — one centralised, typed, transactional tree. The graphical subsystem — the window manager and GDI in the kernel, the Win32 API surface above. And the hybrid composition — layered like a microkernel, delivered as one kernel-mode image.',
  },
  {
    kind: 'figure',
    caption: 'The two-pole ledger drawn: four rows — naming (everything is a file against the object namespace), configuration (text in /etc against the registry), the user seat (terminal and pipe against the graphical subsystem), composition (monolithic kernel against the hybrid). The bottom band states the lesson’s thesis: neither column is a rebuttal — two disciplined answers to the same manager problems.',
    svg: os84TwoPoleLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Price the rows, one by one. Naming: Unix’s one verb set — open, read, write, close — against Windows’s typed objects and handles; the Unix namespace is the file system itself, the Windows namespace is the object manager’s in-memory tree, and the two meet exactly at the parse procedure, where a device object hands a path to the file system that owns it — Unix’s mount point, the same graft in a different dress. Configuration: scattered text against the centralised registry, each paying the other’s price — transparency against typing. The user seat: Unix’s terminal and pipe against Windows’s session and GUI, with the striking asymmetry that Unix keeps graphics in userland while Windows carried its GUI into the kernel for speed. Composition: the monolith against the hybrid, each honest about the fault domain it chose. Two disciplined answers to the same manager problems — that sentence is the lesson, and the ledger is its proof.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The two-pole ledger drawn: open a file, both ways',
    steps: [
      'Take the Unix walk first, from lesson 8.1: open /var/log/syslog, and the path resolves from the single root down — root, var, its log child, the file. Each component is a directory lookup, and the mount grafts stay invisible because the tree is one.',
      'So, the Windows walk: an application asks to open C:\\foo\\bar.doc — and the first step is a link, not a directory: \\Global??\\C: is a symbolic link to the device object \\Device\\HarddiskVolume2.',
      'Now the object manager resolves that link, finds the volume’s device object, and looks up the object type’s parse procedure — the graft point where the file system takes over the rest of the name.',
      'So, the file system parses \\foo\\bar.doc on that volume — its directory B+ tree, its MFT records — allocates a file object, and returns it. The object manager allocates an entry in the process’s handle table, and the application receives the handle.',
      'Check the census of differences on one walk: link-then-parse against mount-then-descend; handles against file descriptors; typed objects against byte-stream files; the namespace in memory against the namespace on disk.',
      'Hence the ledger’s naming row, proven: the same operation — open a file by name — prices the two poles more sharply than any feature list could.',
    ],
    answer: 'Unix: the path resolves from the single root down through directories, ending in a file descriptor. Windows: the drive letter resolves as a symbolic link to a device object, the parse procedure hands the remaining path to the file system, and the open returns a handle — mount-and-descend against link-and-parse.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ledger, not the trophy',
    text: 'The examination lines sometimes frame the two poles as a contest — which design is “better”. Resist the frame. Every row of the ledger is a priced choice. Centralisation buys typing, notifications, and transactions at the cost of opacity. Scattering buys transparency at the cost of parsing. The kernel GUI buys speed at the cost of a bigger fault domain. The disciplined answer names both prices — and that answer is the one the examiner cannot mark wrong.',
  },
]

// ==================== seat 84 — part-os84-c.ts ====================

// ==================== seat 8.4, part c — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builder: THE JOURNAL BRIDGE (used as this part’s body figure and in three exercise solutions).

function os84JournalBridgeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cells = (xs: number, labels: string[]) =>
    labels
      .map((t, i) => {
        const x = xs + i * 70
        return `<rect x="${x}" y="118" width="64" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.1"/>
  <text x="${x + 32}" y="139" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>${t}</text>`
      })
      .join('\n  ')
  return `<svg viewBox="0 0 760 440" role="img" aria-label="The journal bridge: chapter 7’s durability ledger and NTFS’s log file, side by side. Left panel, the ext4 journal — the Unix cousin: cells for tx begin, redo plus undo, commit, checkpoint; the write-ahead promise, the record hits the journal before the change; crash, replay the journal, then mount; the checkpoint trims what replay needs. Right panel, NTFS’s log file — the third metadata file, record 2 of the MFT: cells for log record, alter MFT, commit, checkpoint; before a metadata structure changes, the record with redo and undo is written first; checkpoint usually every five seconds; bounded by a circular logging area and two restart copies. A double arrow between the panels marks the SAME write-ahead pattern. The recovery band: after a crash, at first access to the volume, the log is replayed — redo the committed transactions, undo the uncommitted, the metadata returns to a consistent state. The honesty band: the file-system structures are the guarantee, the user-file contents are not — chapter 7 never promised your document, only its ledger of it, and NTFS signs the same clause." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os84jA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE JOURNAL BRIDGE — ch.7’s LEDGER AND NTFS’s LOG</text>
  <text x="380" y="42" text-anchor="middle" font-size="11.5" fill="#334155" ${F}>the durability design of lesson 7.4 returns in Windows clothes</text>

  <rect x="24" y="58" width="330" height="248" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="189" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>ch.7’s durability ledger</text>
  <text x="189" y="94" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the ext4 journal — the Unix cousin</text>
  <rect x="44" y="106" width="290" height="58" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  ${cells(56, ['tx begin', 'redo + undo', 'commit', 'checkpoint'])}
  <text x="189" y="186" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the write-ahead promise: the record</text>
  <text x="189" y="202" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>hits the journal BEFORE the change</text>
  <text x="189" y="220" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>crash → replay the journal, then mount</text>
  <text x="189" y="240" text-anchor="middle" font-size="10" fill="#334155" ${F}>the checkpoint trims what replay needs</text>

  <rect x="406" y="58" width="330" height="248" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="571" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>NTFS’s log file</text>
  <text x="571" y="94" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the third metadata file — record 2 of the MFT</text>
  <rect x="426" y="106" width="290" height="58" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  ${cells(438, ['log record', 'alter MFT', 'commit', 'checkpoint'])}
  <text x="571" y="186" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>before a metadata structure changes,</text>
  <text x="571" y="202" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the record (redo + undo) is written first</text>
  <text x="571" y="220" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>checkpoint usually every five seconds</text>
  <text x="571" y="240" text-anchor="middle" font-size="10" fill="#334155" ${F}>bounded: a circular logging area, two restart copies</text>

  <line x1="356" y1="182" x2="404" y2="182" stroke="#d97706" stroke-width="2" marker-start="url(#os84jA)" marker-end="url(#os84jA)"/>
  <text x="380" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo} ${F}>the SAME</text>
  <text x="380" y="206" text-anchor="middle" font-size="10" fill="#d97706" ${halo} ${F}>pattern</text>

  <rect x="24" y="322" width="712" height="50" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="342" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${F}>AFTER A CRASH — at first access to the volume, the log is replayed:</text>
  <text x="380" y="360" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>redo the committed transactions, undo the uncommitted — the metadata returns to a consistent state</text>

  <rect x="24" y="384" width="712" height="44" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="402" text-anchor="middle" font-size="11" fill="#334155" ${F}>THE HONESTY, KEPT BY BOTH — the file-system structures are the guarantee; the user-file contents are not</text>
  <text x="380" y="418" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>ch.7 never promised your document, only its ledger of it — and NTFS signs the same clause</text>
</svg>`
}

export const blocks84c: Block[] = [
  {
    kind: 'para',
    text: 'One bridge deserves its own figure before the ledger closes, because it is the chapter’s thesis in miniature. Lesson 7.4 built the durability ledger — journal the metadata, replay after a crash — and priced ext4’s journal as the Unix answer. NTFS’s log file is the other pole’s answer to the same problem, and the figure below sets the two walks side by side: the same records, in the same order, making the same promise, and keeping the same honest limit. Two notebooks, one rule.',
  },
  {
    kind: 'figure',
    caption: 'The journal bridge. Left: chapter 7’s durability ledger — the ext4 journal’s cells (tx begin, redo + undo, commit, checkpoint) and the write-ahead promise. Right: NTFS’s log file — the third metadata file — with its cells (log record, alter MFT, commit, checkpoint) and the five-second checkpoint. The double arrow marks the shared write-ahead pattern; the red band gives the recovery rule — redo the committed, undo the uncommitted — and the teal band the honest limit of the guarantee.',
    svg: os84JournalBridgeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure as the examiner will. The write-ahead promise — the record precedes the change — is the clause both poles kept. The checkpoint — usually every five seconds on the NTFS side — is the clause that keeps both journals bounded. And the honesty clause — the metadata is consistent after recovery, the user data is not guaranteed — is the line the examination turns into a true/false item almost every year it visits the topic. Chapter 7 gave you the pattern; this lesson has now given you the pattern twice, in two vendors’ clothes — which is the strongest kind of owning an idea: you can no longer be surprised by a third file system that journals, because you know exactly which clauses any journaling design must contain.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the five registry roots — name them cold, and place a setting under the right one',
      'the MFT facts — one row per file; resident attributes; the small-file win; the 48-bit record number plus 16-bit sequence number reference',
      'the journal clauses — write-ahead log record, commit, checkpoint, redo the committed and undo the uncommitted at first access; metadata consistent, user data not guaranteed',
      'the layers census — HAL, kernel, executive (object, process, VM, I/O, security reference monitor), environment subsystems; the hybrid honesty',
      'the session census — one console, one attached session; fast user switching keeps the others alive; RDP carries a session to another machine',
      'the two-pole contrasts — the single tree against the object namespace; /etc text against the registry; graphics in userland against graphics in the kernel',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'The registry roots and the NTFS/MFT facts are this seat’s repeat marks — the questions that return with small costume changes. The five roots appear as “which hive holds a per-user setting”; the MFT appears as “where does a small file’s data live”; the journal appears as “what is guaranteed after recovery”. Every one of those is a one-line answer once this lesson’s census is yours, and every one has walked through this lesson in exactly the form the examination uses. No costume can surprise you now.',
  },
  {
    kind: 'para',
    text: 'Both poles walked, the practice ground is complete. Chapter 8 opened with a promise — the theory of chapters 1 through 7 returned as craft you can run — and it kept the promise twice. First on the Unix side, where the tree, the device files, the signals, and the pipe all turned out to be machinery you already owned. And now on the Windows side, where the same manager problems were priced in a different dress — objects for files, the registry for /etc, the MFT for the inode table, the log for the journal, sessions for ttys. The book’s arc continues into protection and security next: chapter 9 asks who may open what, and the ground is already laid — you have met the security reference monitor’s access check at every handle, the security token, the ACL on an NTFS file, and the registry key as a securable object.',
  },
  {
    kind: 'para',
    text: 'Close the census the way this book closes every census. Windows is a hybrid in layers — HAL, kernel, executive, subsystems — microkernel-inspired, monolithically delivered. Its configuration is one tree with five roots: typed values in hives, transactional and notifiable, against scattered text. Its file system is journalled: one row per file in the master file table, the small-file win, and the durability ledger of chapter 7 built in as the log. Its users are sessions — switched at the console, carried over RDP. And the two-pole ledger is the lesson’s real deliverable: not a winner, but the priced comparison — two disciplined answers to the same manager problems, and a reader who can defend either pole’s design choices on demand. That reader is you.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement about the Windows layering is the honest one?',
        options: [
          'Windows is a pure microkernel: the file system, the I/O manager, and the graphics stack all run as user-mode servers, so a driver crash can never take the system down.',
          'The HAL is the graphical subsystem — the window manager and GDI — which is why the display survives driver failures.',
          'The environment subsystems sit below the executive in kernel mode, translating Win32 calls into hardware instructions directly.',
          'The executive sits below the kernel: the object, process, VM, I/O, and security managers run in user mode underneath the kernel layer.',
          'The layers are the HAL, the kernel, the executive, and user-mode environment subsystems — microkernel-inspired layering, monolithic delivery: the executive loads in kernel mode, and since NT 4.0 so does the GUI.',
        ],
        answer: 4,
        explain:
          'Option 4 is the census as pinned — four layers, hybrid composition, with the honest note that the executive (and since NT 4.0 the window manager and GDI) loads in kernel mode as one image. Option 0 is the classic false friend. The layering is microkernel-inspired, but the delivery is monolithic — drivers, file systems, and the graphics stack do run in kernel mode, so a driver crash very much can take the system down. Option 1 misnames the HAL: the hardware abstraction layer hides chipset differences — interrupt delivery, DMA, device memory mapping — and has nothing to do with graphics. Option 2 inverts the design: the environment subsystems are user-mode personalities above the executive, not kernel-mode code below it. Option 3 inverts the stack: the executive sits above the kernel, and its managers run in kernel mode, not user mode.',
      },
      {
        q: 'An installer must record a machine-wide driver setting — one that must apply to every user of the PC and to the boot itself. Under which registry root does it belong?',
        options: [
          'HKEY_CURRENT_USER — every setting an installer writes goes under the logged-on user’s root.',
          'HKEY_LOCAL_MACHINE — the machine-wide root: settings that apply to every user and to the boot live there.',
          'HKEY_CLASSES_ROOT — driver settings are class registrations, and classes are what that root holds.',
          'HKEY_CURRENT_CONFIG — the current hardware profile is where every driver setting belongs.',
          'HKEY_USERS — machine-wide settings are stored once for all users under the profiles root.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census line: HKEY_LOCAL_MACHINE holds machine-wide settings, and a driver’s start configuration is the canonical example. Option 0 is the classic trap — HKEY_CURRENT_USER is the logged-on user’s preferences (a wallpaper, a theme), and a setting written there vanishes for every other user. Option 2 confuses the roots: HKEY_CLASSES_ROOT holds file associations and COM class registrations — which program owns which file type — not driver settings. Option 3 over-reads the name: HKEY_CURRENT_CONFIG holds the current hardware profile, the dress the machine is wearing today, not the driver store. Option 4 misses the census: HKEY_USERS holds the loaded per-user profile hives — the current user’s branch is a window into it — so it is still per-user state, not machine-wide state. Machine-wide means every user, and the boot too.',
      },
      {
        q: 'A 610-byte note.txt is saved on an NTFS volume. What does its master file table record hold?',
        options: [
          'Only a pointer — the MFT never stores data; it stores file names and nothing else.',
          'Nothing — NTFS cannot store a file smaller than one cluster, so the file is padded to a full cluster first.',
          'The 610 bytes themselves: the data attribute is resident, and when the data fits, the record holds it directly — the small-file win.',
          'A B+ tree of extents, because every file’s data is indexed as a tree of name entries.',
          'A log record only — the bytes wait in the log file until the next checkpoint moves them into a cluster.',
        ],
        answer: 2,
        explain:
          'Option 2 is the small-file win exactly as pinned: small attributes are resident inside the MFT record, and for a small file that includes the data attribute itself — one row, one read, no extents to follow. Option 0 denies residency: names, timestamps, and security descriptors are small attributes too, and they live in the record. Option 1 invents a minimum: NTFS happily stores files far smaller than a cluster — that is precisely the case the resident design serves. A cluster is the allocation unit for nonresident data, not a floor on file size. Option 3 confuses the machinery: the B+ tree is the directory’s index of names and file references, not a storage map for a file’s own bytes. Option 4 misplaces the log: the log file journals metadata updates for crash recovery; it never queues file data for checkpoints.',
      },
      {
        q: 'The power fails mid-transaction on an NTFS volume. After the crash, at first access, what does the log’s replay guarantee?',
        options: [
          'The file-system metadata returns to a consistent state — committed transactions redone, uncommitted ones undone; user-file contents are not guaranteed.',
          'Every user file’s last completed write is recovered intact, because the journal covers user data as well as metadata.',
          'The whole volume is rolled back to the most recent shadow copy, which is why snapshots are taken at every checkpoint.',
          'The registry hives are rebuilt from the log, restoring the configuration store alongside the file system.',
          'Nothing — the volume must be scanned structure by structure, fsck-style, before it can be mounted at all.',
        ],
        answer: 0,
        explain:
          'Option 0 is the honest clause as pinned: redo the committed, undo the uncommitted, and the metadata — the structures NTFS keeps about files — is consistent; the user data was never the promise. Option 1 over-guarantees: journaling the metadata is what makes recovery fast, and the census line is metadata only. Extending transactions to user data was left as a later possibility, not the design. Option 2 confuses mechanisms: shadow copies are copy-on-write snapshots for backup and previous versions, not the crash-recovery path, and they are not taken at checkpoints. Option 3 crosses subsystems: the registry keeps its own transactional protections and restore points; the NTFS log says nothing about hives. Option 4 describes the fsck world — the slow whole-volume scan that redundant-metadata file systems used — which is precisely the design NTFS’s log replaced.',
      },
      {
        q: 'Two users share one home PC running a client edition of Windows. The second user arrives and takes the console while the first user’s programs keep running. What has the system done?',
        options: [
          'Logged the first user off entirely — their processes are terminated, because only one session may exist at a time.',
          'Split the console — both desktops are displayed side by side, each attached to the console simultaneously.',
          'Migrated the first user’s session to a remote desktop on the network, freeing the console for the new user.',
          'Fast user switching — both sessions stay alive, and the console (the monitors, keyboard, mouse) is multiplexed between them; only one session is attached at a time.',
          'Hibernated the first user’s session to secondary storage, restoring it from the log file when they return.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census as pinned: fast user switching keeps every logged-on user’s session alive and multiplexes the keyboard, mouse, and monitor between them, with only one session attached to the console at a time — no logoff required. Option 0 contradicts the design’s whole point: sessions persist precisely so the returning user resumes where they left off. Option 1 violates the one-console rule: a client edition has a single console and only one session may be connected to it; side-by-side desktops are not what the mechanism does. Option 2 describes the remote-desktop line — creating or attaching to a session on another machine over RDP. That is a different feature from console switching. Option 4 mixes recovery machinery into session state: hibernation saves memory for power, and the log file is NTFS’s journal — neither is the session store. One swing, many games still alive.',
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
            q: 'Walk the design census cold: name the Windows layers from the hardware up, with each layer’s honest one-liner, and state the hybrid honesty in one sentence.',
            solution: [
              'Take the bottom: the hardware abstraction layer — it hides chipset differences (interrupt delivery, DMA, device memory mapping) behind one virtual hardware interface.',
              'So, the kernel: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the user/kernel switch.',
              'Now the executive: the shared kernel-mode services — object manager, process manager, VM manager, I/O manager, security reference monitor, among more than two dozen in total.',
              'Take the top: the environment subsystems — user-mode personalities; Win32 is the survivor, OS/2 and POSIX were the charter, Pico Providers carry the idea today.',
              'Check the composition: microkernel-inspired layering (a user-mode personality, client-server message passing) with monolithic delivery (executive, kernel, drivers — and since NT 4.0 the GUI — in kernel mode, one image).',
              'Hence the one-sentence honesty: Windows is a hybrid — layered like a microkernel, shipped as a monolith.',
            ],
            answer:
              'HAL, kernel, executive, environment subsystems — with the hybrid composition: microkernel-inspired layering, monolithic delivery.',
          },
          {
            q: 'Walk the registry census cold: name the five roots with their honest one-liners, place (a) a machine-wide driver setting and (b) the logged-on user’s wallpaper, and give the Unix answers for the same two facts.',
            solution: [
              'Take the machine-wide root: HKEY_LOCAL_MACHINE — settings that apply to every user and to the boot itself; the driver setting lives there.',
              'So, the per-user root: HKEY_CURRENT_USER — the logged-on user’s preferences; the wallpaper lives there.',
              'Now the remaining three: HKEY_CLASSES_ROOT (file associations and COM registrations), HKEY_USERS (the loaded profiles, with HKEY_CURRENT_USER as its window), HKEY_CURRENT_CONFIG (the current hardware profile).',
              'Check the shape underneath: keys are the directories, and values are the typed leaves — UNICODE string, 32-bit integer, binary — in hive files the configuration manager owns.',
              'Hence the Unix prices for the same facts: the driver is a line in a text file under /etc, the wallpaper a dotfile in the home directory — scattered, readable, no schema, no notification.',
            ],
            answer:
              'HKEY_LOCAL_MACHINE: machine-wide; HKEY_CURRENT_USER: the logged-on user’s preferences; HKEY_CLASSES_ROOT: file associations; HKEY_USERS: the loaded profiles; HKEY_CURRENT_CONFIG: the current hardware profile — against /etc text files and home-directory dotfiles.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the MFT row: what lives in record n for (a) a 610-byte note.txt and (b) a multi-gigabyte recording? Name the small-file win, and say what happens when a file outgrows a single record.',
            solution: [
              'Take note.txt: every file is described by one or more MFT records, one row per file — and its 610-byte data attribute is small enough to be resident, living inside the record itself.',
              'So, the win, named: the small-file win — when the data fits, the record holds it directly; reading the row returns the file, with no extents and no second seek.',
              'Now the recording: its data attribute cannot fit, so it is nonresident — the bytes live in extents on the volume, and the record holds the pointers (the LCN runs).',
              'Check the growth case: a file with many attributes, or one fragmented enough to need many pointers, outgrows one record; it is described by a base file record pointing to overflow records that hold the rest.',
              'Hence the cousin, named: the MFT is the inode census’s cousin — one row per file, with residency exactly where an inode table would point outward; and the file reference (a 48-bit record number plus a 16-bit sequence number) is the row’s durable address.',
            ],
            answer:
              '(a) the 610 bytes reside in the record — a resident data attribute; (b) the record holds pointers to nonresident extents; outgrowing one record means a base file record plus overflow records.',
          },
          {
            q: 'The crash walk: an NTFS metadata transaction has written its log record but not its commit record when the power fails. Trace the recovery, and state exactly what is and is not guaranteed.',
            solution: [
              'Take the state at the crash: the log record (redo + undo information) is on disk, the metadata structure may be half-altered, and no commit record was written.',
              'So, at first access after the restart, NTFS scans from the restart area of the log file — which keeps two copies of the recovery context — and replays.',
              'Now the uncommitted transaction: its operations are undone — the metadata returns to the pre-transaction state, as if the change never began.',
              'Check a committed neighbour: a transaction whose commit record did reach the log is redone — its changes are driven home into the structures.',
              'So, the checkpoint clause: records before the last checkpoint (written usually every five seconds) are discardable, and the log stays bounded.',
              'Hence the guarantee, exactly: the metadata is consistent after recovery; the user-file contents are not guaranteed — the promise is the ledger of files, not the files.',
            ],
            answer:
              'Uncommitted: undone, as if it never began; committed: redone; the metadata ends consistent, with the log bounded by the checkpoint; user data was never the promise.',
            figures: [
              {
                caption:
                  'The journal bridge for this walk: NTFS’s log cells — record (redo + undo), alter MFT, commit, checkpoint — with the recovery band’s rule (redo the committed, undo the uncommitted) and the honesty band marking the limit of the guarantee.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Draw the two-pole ledger from memory: the four rows — naming, configuration, the user seat, composition — with each pole’s answer and one honest price per row.',
            solution: [
              'Take naming: Unix — everything is a file, one tree rooted at /, grafted by mount; Windows — the object namespace, typed objects reached by handles, drive letters as symbolic links. Price: one verb set against one type system.',
              'So, configuration: Unix — text files scattered through /etc and the dotfiles, greppable and diffable, no schema; Windows — the registry, one tree, five roots, typed values, transactions, notifications. Price: transparency against centralisation.',
              'Now the user seat: Unix — the terminal and the pipe, small tools wired by |, graphics in userland; Windows — the session and the graphical subsystem, the window manager and GDI in the kernel since NT 4.0. Price: the shell’s composability against the GUI’s integration.',
              'Take composition: Unix — the monolithic kernel, personality (glibc, the shell) in userland; Windows — the hybrid, microkernel-inspired layering delivered as one kernel-mode image. Price: simplicity against fault-domain honesty.',
              'Check the spine: every row is the same manager problem priced twice — two disciplined answers, neither a rebuttal.',
              'Hence the deliverable: not a winner, but the priced comparison you can defend from either side.',
            ],
            answer:
              'Naming: the single tree against the object namespace; configuration: /etc text against the registry; user seat: terminal and pipe against session and kernel GUI; composition: monolith against hybrid — each row priced both ways.',
            figures: [
              {
                caption:
                  'The durability row’s evidence on the journal-bridge figure: both poles kept the same write-ahead clauses — record before change, commit, checkpoint — the converged answer that the ledger prices as a tie.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
          {
            q: 'Trace the sessions: user A is logged on at the console; user B takes the console by fast user switching; user C then connects from another PC by remote desktop. At the end, how many sessions exist, who holds the console, and what carries C’s session?',
            solution: [
              'Take the start: user A logs on with the GUI and receives a session — the environment plus all the processes needed to run their applications — attached to the single console.',
              'So, user B’s arrival at the console: fast user switching — B’s session is created or attached, and the console (the monitors, keyboard, mouse) is multiplexed to it; A’s session stays alive with its processes intact, detached but not logged off.',
              'Now, user C: the remote-desktop line — C creates or attaches to a session on this machine from another PC, carried by the Remote Desktop Protocol.',
              'Check the console rule: a client edition has one console and only one session attached at a time — B holds it; A and C are attached to no console.',
              'Check the shared ground: session 0 runs the system-wide background processes, and each session carries its own subsystem instance because input is per-user.',
              'Hence the census: three user sessions — A alive and detached, B on the console, C over RDP — plus session 0: one machine, many users, solved by the session abstraction.',
            ],
            answer:
              'Three user sessions — A alive but detached, B attached to the console, C carried by RDP — plus session 0 for the system; only B holds the console.',
          },
          {
            q: 'The durability cousin, clause by clause: set lesson 7.4’s journal ledger beside NTFS’s log file, name each shared clause, and give the one-line honesty both designs keep.',
            solution: [
              'Take clause one, the write-ahead promise: the log record (redo + undo) is written before the metadata structure changes — the ext4 journal and the NTFS log file both keep it.',
              'So, clause two, the commit: a transaction’s success is marked — the commit record — so recovery can tell finished work from abandoned work.',
              'Now, clause three, the checkpoint: a marker that makes older records discardable, bounding the journal — NTFS writes one usually every five seconds.',
              'Take clause four, the replay: after a crash, redo the committed, undo the uncommitted — the metadata returns to a consistent state at first access.',
              'Check the honesty both keep: the guarantee covers the metadata — the structures about files — never the user-file contents.',
              'Hence the cousin, named: write-ahead logging, arrived at independently by both poles — the same answer to the same durability problem, which is chapter 7’s thesis proven twice.',
            ],
            answer:
              'Shared clauses: the write-ahead record, the commit marker, the checkpoint bound, and the redo-then-undo replay; shared honesty: metadata consistent, user data not guaranteed.',
            figures: [
              {
                caption:
                  'The bridge as the figure draws it: ch.7’s ext4 journal walk and NTFS’s log walk side by side — the same write-ahead cells, the same recovery rule, the same honest limit — the durability ledger in two vendors’ clothes.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 8R — part-os8R-a.ts ====================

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
      x: 20, fill: '#e2e8f0', stroke: '#059669', title: 'CH. 1 · THE BOOT TOUR',
      lines: ['the tour ended at the', 'login prompt — a cursor', 'blinking at a shell;', 'the question it left:', 'what is the person at', 'the keyboard holding?'],
    },
    {
      x: 260, fill: '#e2e8f0', stroke: '#2563eb', title: '8.1 · THE SHELL LEVER',
      lines: ['the REPL: read, expand,', 'resolve through PATH,', 'fork, exec in the child,', 'wait for the status —', 'ch.2’s fork and exec', 'back wearing work clothes'],
    },
    {
      x: 500, fill: '#e2e8f0', stroke: '#2563eb', title: 'THE SINGLE TREE',
      lines: ['one root, no drive', 'letters; mount grafts', 'volumes in at mount', 'points; the census:', '/bin /etc /home /var', '/usr /tmp /proc /dev'],
    },
    {
      x: 740, fill: '#e2e8f0', stroke: '#2563eb', title: '8.2 · THE DEVICE FILES',
      lines: ['the census promise kept:', '/dev the devices; block', 'disks vs character streams;', 'major 8 the sd family,', 'the minor the instance;', 'dd, mount/fstab, udev'],
    },
    {
      x: 980, fill: '#e2e8f0', stroke: '#2563eb', title: '8.3 · THE SIGNALS',
      lines: ['2 SIGINT the catchable', 'Ctrl-C; 9 SIGKILL the', 'uncatchable; 15 SIGTERM', 'the polite default; 18/19', 'resume/stop; Ctrl-Z the', 'SIGTSTP cousin'],
    },
    {
      x: 1220, fill: '#e2e8f0', stroke: '#2563eb', title: 'THE PIPELINE',
      lines: ['the shell creates the', 'pipe, forks the children,', 'wires stdout to stdin;', '4,096 bytes cross in', '1 write; 7 matches;', 'the LAST status reported'],
    },
    {
      x: 1460, fill: '#e2e8f0', stroke: '#2563eb', title: '8.4 · THE WINDOWS POLE',
      lines: ['the five registry roots', 'against /etc’s text files;', 'the MFT — the inode’s', 'cousin, the small-file', 'win; the two-pole ledger:', 'two disciplined answers'],
    },
    {
      x: 1700, fill: '#e2e8f0', stroke: '#059669', title: 'CH. 9 · AT THE DOOR',
      lines: ['Protection, Security and', 'Virtual Machines — the', 'trust boundary formalised;', 'the permission arithmetic', 'returns as the protection', 'matrix at the door'],
    },
  ]
  let body = ''
  for (const b of boxes) {
    const cx = b.x + 100
    let lines = ''
    for (let i = 0; i < b.lines.length; i++) {
      lines += `\n<text x="${b.x + 14}" y="${152 + i * 22}" font-size="11" fill="#1e293b">${b.lines[i]}</text>`
    }
    body += `
<rect x="${b.x}" y="96" width="200" height="214" rx="10" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>
<text x="${cx}" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#334155" ${halo}>${b.title}</text>${lines}`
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
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="140" cy="80" r="2"/><circle cx="470" cy="74" r="2"/><circle cx="900" cy="82" r="2"/><circle cx="1300" cy="72" r="2"/><circle cx="1650" cy="84" r="2"/><circle cx="1856" cy="76" r="2"/>
    <circle cx="90" cy="330" r="2"/><circle cx="620" cy="336" r="2"/><circle cx="1080" cy="326" r="2"/><circle cx="1500" cy="334" r="2"/><circle cx="360" cy="330" r="2"/><circle cx="1810" cy="328" r="2"/>
  </g>
  <text x="960" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>THE PRACTICE POLE AS ONE CHAIN — four seats, four engine-verified flagships</text>
  <text x="960" y="64" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the bridges carry the fact the next station could not have worked without</text>${body}${bridges}
  <text x="960" y="336" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>① the prompt — the tour’s last screen becomes the lever’s first read · ② the PATH — bare names resolved on the tree, the first match wins</text>
  <text x="960" y="358" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>③ the promise — /dev’s one-liner cashed: the file verbs meet drivers · ④ the terminal — the keystrokes become signals: 2, and the SIGTSTP cousin</text>
  <text x="960" y="380" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>⑤ the fork — the machinery that runs one command wires two · ⑥ the ledger — piped tools priced against the registry pole · ⑦ the boundary — ch.9’s door</text>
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
      y: 68, fill: '#e2e8f0', name: ['THE', 'EVERYTHING-', 'IS-A-FILE LINE'],
      cells: [
        ['the /proc one-liner: a', 'live kernel view shown', 'as files — read, not stored'],
        ['/dev: the file verbs', '— open, read, write, close —', 'routed to drivers'],
        ['the unix domain socket:', 'a rendezvous wearing', 'a path in the tree'],
        ['the other pole’s bet:', 'the object namespace —', 'objects, not files'],
      ],
    },
    {
      y: 206, fill: '#e2e8f0', name: ['THE', 'RESOLUTION', 'LINE'],
      cells: [
        ['the PATH walk: a bare', 'name walked to /usr/bin', '— the first match wins'],
        ['the mount point: a volume', 'grafted into the one tree', '— never a second'],
        ['the FIFO: a pipe that', 'grew a filename — openable', 'by any process'],
        ['the registry path: five', 'roots, keys and values —', 'resolution, centralised'],
      ],
    },
    {
      y: 344, fill: '#e2e8f0', name: ['THE', 'DISCIPLINE', 'LINE'],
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
    headers += `\n<text x="${colX[i] + 100}" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#059669" ${halo}>${colHeads[i]}</text>`
  }
  let body = ''
  for (const lane of lanes) {
    const c = lane.y + 59
    body += `
<text x="85" y="${c - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[0]}</text>
<text x="85" y="${c + 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[1]}</text>
<text x="85" y="${c + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[2]}</text>`
    for (let i = 0; i < 4; i++) {
      const cx = colX[i] + 100
      body += `
<rect x="${colX[i]}" y="${lane.y}" width="${colW}" height="118" rx="8" fill="${lane.fill}" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="${lane.y + 44}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][0]}</text>
<text x="${cx}" y="${lane.y + 63}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][1]}</text>
<text x="${cx}" y="${lane.y + 82}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][2]}</text>`
      if (i < 3) {
        body += `
<line x1="${colX[i] + 202}" y1="${c}" x2="${colX[i] + 212}" y2="${c}" stroke="#d97706" stroke-width="1.5"/>
${head(colX[i] + 222, c, 1, 0, '#d97706')}`
      }
    }
  }
  return `<svg viewBox="0 0 1080 500" role="img" aria-label="The three bloodlines of the Linux Practice Pole unit traced across the four seats. The everything-is-a-file line runs from /proc’s live kernel view through /dev’s driver-routed leaves and the unix domain socket’s path-addressed rendezvous to the object namespace’s opposite bet. The resolution line runs from the PATH walk through the mount point and the FIFO’s filename to the registry path. The discipline line runs from the permission arithmetic through the device mode brw-rw dash dash and the disposition census to NTFS’s journal. Each lane is read left to right." ${font}>
  <text x="540" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE THREE BLOODLINES — the file line · the resolution line · the discipline line</text>
  <line x1="156" y1="44" x2="156" y2="470" stroke="#94a3b8" stroke-width="1"/>${headers}${body}
  <text x="540" y="486" text-anchor="middle" font-size="12" fill="#059669" ${halo}>read each lane left to right — one design commitment, inherited and re-priced at every seat</text>
</svg>`
}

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

// ---------------------------------------------------------------------------
// Lesson 8.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson82: Lesson = {
  id: 'os-devices-as-files',
  number: '8.2',
  title: 'Devices as Files',
  concepts: ['the device-file census: reads and writes routed to drivers', 'block devices against character devices', 'the major-minor census: major 8 the sd family, the minor the instance', 'the dd honesty: the byte mover that never asks', 'mount and fstab: the graft and the ledger', 'udev: the dynamic /dev built from hotplug events'],
  objectives: ['explain the everything-is-a-file answer to hardware access', 'distinguish block from character devices by their access shape', 'read an ls -l device line and name the driver and instance', 'explain dd power and disarm the destructive joke', 'read an fstab line and walk a mount', 'explain why udev builds /dev dynamically'],
  prerequisites: ['os-hierarchy-and-shell-lever', 'os-the-manager-layer-and-its-illusions'],
  sources: ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}

// ---------------------------------------------------------------------------
// Lesson 8.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson83: Lesson = {
  id: 'os-signals-local-ipc-census',
  number: '8.3',
  title: 'Signals and the Local IPC Census',
  concepts: ['the signal census: 2 SIGINT, 9 SIGKILL, 15 SIGTERM, 18 SIGCONT, 19 SIGSTOP', 'the disposition census: default, catch, block, ignore — the two exceptions', 'the kill walk: the polite 15 against the uncatchable 9', 'the local IPC census: pipe, FIFO, unix domain socket', 'the pipeline trace: 4,096 bytes, 1 pipe write, 7 matches', 'the exit honesty: the pipeline status is the LAST command exit'],
  objectives: ['you can recite the signal numbers with their catchability and defaults', 'you can explain the four dispositions and the two exceptions', 'you can walk kill -15 against kill -9 on a pid', 'you can choose among the three IPC families for a given need', 'you can trace the shell construction of a pipeline', 'you can explain the block conditions on the pipe ends'],
  prerequisites: ['os-devices-as-files', 'os-thread-libraries-ipc'],
  sources: ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks83a, ...blocks83b, ...blocks83c],
}

// ---------------------------------------------------------------------------
// Lesson 8.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson84: Lesson = {
  id: 'os-windows-pole',
  number: '8.4',
  title: 'The Windows Pole: Registry, NTFS, Terminal Services',
  concepts: ['the design census: HAL, kernel, executive, subsystems — the hybrid honesty', 'the registry: five HKEY roots, keys and values, against /etc scattered text', 'NTFS: the MFT, the small-file win, the journaling bridge to ch.7', 'terminal services: sessions, fast user switching, the remote-desktop line', 'the two-pole ledger: file-tree-text-pipes against object-registry-graph'],
  objectives: ['say from memory the Windows layers and the five executive managers', 'walk the registry tree and give /etc its honest contrast', 'explain the MFT one-row-per-file and the small-file win', 'connect NTFS journaling back to the ch.7 durability ledger', 'price the two poles as disciplined answers to the same problems'],
  prerequisites: ['os-durability-journaling-recovery', 'os-unit-7-completion-review'],
  sources: ['cs-os-osc10e-ch21', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks84a, ...blocks84b, ...blocks84c],
}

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

export const chapter8: Chapter = {
  number: 8,
  slug: 'the-linux-practice-pole',
  title: 'The Linux Practice Pole',
  summary:
    'The practice pole, told small: one tree from / down (the single-root law, mount as hanging a smaller tree on a branch, PATH as the rule for finding doors), devices as files (a door with a worker behind it \u2014 block and character, major and minor, dd, mount, fstab, udev), signals and the local IPC census (the doorbell, the mail slot, the named mailbox, the toy telephone \u2014 kill, pipes, FIFOs, unix domain sockets), and the Windows pole across the room (the Registry as one big binder, NTFS and its journal, Terminal Services as the video-call room).',
  status: 'complete',
  lessons: [
    lesson81,
  lesson82,
  lesson83,
  lesson84,
  lesson8R,
  ],
  plannedLessons: [],
}
