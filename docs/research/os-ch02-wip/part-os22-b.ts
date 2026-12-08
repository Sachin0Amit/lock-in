import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// SVG builders for lesson 2.2 (part b): THE FORK TREE, THE WAIT-COLLAPSED CHAIN
// Vivid warm palette only (blue/indigo forbidden): structure #16a34a, primary
// text #166534, mid #65a30d, captions #0d9488, teal #0f766e, connectors #d97706,
// accent #ea580c, warning #dc2626, fills #fef3c7 / #ffedd5, separators #fcd34d.
// ---------------------------------------------------------------------------

function os22ForkTreeSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  // the true 16-process tree of four plain forks: depths hold 1, 4, 6, 4, 1
  const nodes: { x: number; y: number; root?: boolean }[] = [
    { x: 490, y: 62, root: true },
    { x: 220, y: 132 }, { x: 400, y: 132 }, { x: 580, y: 132 }, { x: 760, y: 132 },
    { x: 150, y: 202 }, { x: 225, y: 202 }, { x: 300, y: 202 }, { x: 365, y: 202 }, { x: 435, y: 202 }, { x: 580, y: 202 },
    { x: 100, y: 272 }, { x: 175, y: 272 }, { x: 240, y: 272 }, { x: 365, y: 272 },
    { x: 100, y: 342 },
  ]
  const edgeEnds = [
    { x: 220, y: 132 }, { x: 400, y: 132 }, { x: 580, y: 132 }, { x: 760, y: 132 },
    { x: 150, y: 202 }, { x: 225, y: 202 }, { x: 300, y: 202 },
    { x: 365, y: 202 }, { x: 435, y: 202 },
    { x: 580, y: 202 },
    { x: 100, y: 272 }, { x: 175, y: 272 },
    { x: 240, y: 272 },
    { x: 365, y: 272 },
    { x: 100, y: 342 },
  ]
  const starts = [
    { x: 490, y: 62 }, { x: 490, y: 62 }, { x: 490, y: 62 }, { x: 490, y: 62 },
    { x: 220, y: 132 }, { x: 220, y: 132 }, { x: 220, y: 132 },
    { x: 400, y: 132 }, { x: 400, y: 132 },
    { x: 580, y: 132 },
    { x: 150, y: 202 }, { x: 150, y: 202 },
    { x: 225, y: 202 },
    { x: 365, y: 202 },
    { x: 100, y: 272 },
  ]
  const edges = starts
    .map((s, i) => `<line x1="${s.x}" y1="${s.y}" x2="${edgeEnds[i].x}" y2="${edgeEnds[i].y}" stroke="#d97706" stroke-width="1.2"/>`)
    .join('')
  const circles = nodes
    .map(
      (n) =>
        `<circle cx="${n.x}" cy="${n.y}" r="13" fill="${n.root ? '#ffedd5' : '#fef3c7'}" stroke="${n.root ? '#ea580c' : '#16a34a'}" stroke-width="${n.root ? 1.8 : 1.5}"/>` +
        (n.root ? `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" ${font} font-size="11" font-weight="bold" fill="#166534">P</text>` : ''),
    )
    .join('')
  const depthLabels = [
    { y: 66, t: 'depth 0 · 1 (the parent)' },
    { y: 136, t: 'depth 1 · 4' },
    { y: 206, t: 'depth 2 · 6' },
    { y: 276, t: 'depth 3 · 4' },
    { y: 346, t: 'depth 4 · 1' },
  ]
    .map((l) => `<text x="24" y="${l.y}" ${font} font-size="12" fill="#166534">${l.t}</text>`)
    .join('')
  const census = [
    { x: 60, t: 'start · 1' }, { x: 230, t: 'fork 1 · 2' }, { x: 400, t: 'fork 2 · 4' }, { x: 570, t: 'fork 3 · 8' }, { x: 740, t: 'fork 4 · 16' },
  ]
  const censusBoxes = census
    .map(
      (b, i) =>
        `<rect x="${b.x}" y="396" width="100" height="34" rx="6" fill="${i === 4 ? '#ffedd5' : '#fef3c7'}" stroke="${i === 4 ? '#ea580c' : '#16a34a'}" stroke-width="${i === 4 ? 1.6 : 1.3}"/>` +
        `<text x="${b.x + 50}" y="417" text-anchor="middle" ${font} font-size="12.5" fill="#166534">${b.t}</text>`,
    )
    .join('')
  const doublings = [0, 1, 2, 3]
    .map((i) => {
      const gapL = 60 + i * 170 + 100
      const gapR = 60 + i * 170 + 170
      return (
        `<line x1="${gapL}" y1="413" x2="${gapR - 6}" y2="413" stroke="#d97706" stroke-width="1.6"/>` +
        `<path d="M ${gapR} 413 L ${gapR - 8} 408.5 L ${gapR - 8} 417.5 Z" fill="#d97706"/>` +
        `<text x="${(gapL + gapR) / 2}" y="404" text-anchor="middle" ${font} font-size="11" fill="#d97706">×2</text>`
      )
    })
    .join('')
  const header =
    `<text x="24" y="30" ${font} font-size="13" font-weight="bold" fill="#166534">four plain forks: the tree of the 16</text>` +
    `<text x="876" y="30" text-anchor="end" ${font} font-size="12.5" fill="#0f766e">16 nodes = 2⁴ processes</text>` +
    `<text x="876" y="50" text-anchor="end" ${font} font-size="12.5" fill="#0f766e">15 edges = 15 children (2⁴ − 1)</text>` +
    `<text x="24" y="386" ${font} font-size="11.5" fill="#0d9488">the census by round:</text>` +
    `<text x="24" y="458" ${font} font-size="12" fill="#166534">the counting method: count the EDGES — each edge is one fork actually executed, one child</text>`
  return `<svg viewBox="0 0 900 470" role="img" aria-label="The process tree of four plain fork calls: the parent P at the root; the five depths hold 1, 4, 6, 4 and 1 processes — sixteen nodes in all, joined by fifteen edges, one edge per child, which is 2⁴ minus 1. Below, the census by round: 1, 2, 4, 8, 16 — the population doubles after each fork.">${header}${depthLabels}${edges}${circles}${censusBoxes}${doublings}</svg>`
}

function os22WaitChainSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const laneY = 100
  const boxTop = 200
  const kids = [
    { x: 80, name: 'child 1' }, { x: 265, name: 'child 2' }, { x: 450, name: 'child 3' }, { x: 635, name: 'child 4' },
  ]
  const rightHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 9} ${y - 4.5} L ${x - 9} ${y + 4.5} Z" fill="${c}"/>`
  const downHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 4.5} ${y - 9} L ${x + 4.5} ${y - 9} Z" fill="${c}"/>`
  const upHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 4.5} ${y + 9} L ${x + 4.5} ${y + 9} Z" fill="${c}"/>`
  const axis =
    `<line x1="60" y1="30" x2="840" y2="30" stroke="#16a34a" stroke-width="1.5"/>` +
    rightHead(840, 30, '#16a34a') +
    `<text x="846" y="34" ${font} font-size="12" fill="#65a30d">time</text>`
  const parentLane =
    `<line x1="60" y1="${laneY}" x2="840" y2="${laneY}" stroke="#16a34a" stroke-width="2"/>` +
    rightHead(840, laneY, '#16a34a') +
    `<text x="60" y="80" ${font} font-size="13" font-weight="bold" fill="#166534">PARENT — the only process that forks</text>` +
    `<rect x="640" y="56" width="200" height="26" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3"/>` +
    `<text x="740" y="73" text-anchor="middle" ${font} font-size="12" fill="#166534">5 processes in all (n + 1)</text>`
  const childBoxes = kids
    .map(
      (k) =>
        `<rect x="${k.x}" y="${boxTop}" width="150" height="56" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>` +
        `<text x="${k.x + 75}" y="222" text-anchor="middle" ${font} font-size="12.5" font-weight="bold" fill="#166534">${k.name}</text>` +
        `<text x="${k.x + 75}" y="240" text-anchor="middle" ${font} font-size="10.5" fill="#0d9488">fork → run → exit()</text>`,
    )
    .join('')
  const arrows = kids
    .map((k) => {
      const fx = k.x + 30
      const ex = k.x + 120
      return (
        // fork: parent lane down into the child
        `<line x1="${fx}" y1="104" x2="${fx}" y2="192" stroke="#ea580c" stroke-width="1.7"/>` +
        downHead(fx, boxTop, '#ea580c') +
        `<text x="${fx + 8}" y="148" ${font} font-size="11" fill="#ea580c">fork()</text>` +
        // exit: child back up to the parent's wait
        `<line x1="${ex}" y1="196" x2="${ex}" y2="106" stroke="#d97706" stroke-width="1.7"/>` +
        upHead(ex, laneY, '#d97706') +
        `<text x="${ex - 40}" y="148" ${font} font-size="11" fill="#d97706">exit()</text>`
      )
    })
    .join('')
  // the wait windows on the parent lane, between each exit and the next fork
  const windows = kids
    .map((k, i) => {
      const wStart = k.x + 126
      const wEnd = i < 3 ? kids[i + 1].x + 24 : 838
      const mid = (wStart + wEnd) / 2
      return (
        `<line x1="${wStart}" y1="${laneY}" x2="${wEnd}" y2="${laneY}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>` +
        (i < 3 ? `<text x="${mid}" y="96" text-anchor="middle" ${font} font-size="11" fill="#d97706">wait()</text>` : `<text x="${mid + 14}" y="126" text-anchor="middle" ${font} font-size="11" fill="#d97706">wait returns</text>`)
      )
    })
    .join('')
  const notes = [
    `<text x="60" y="300" ${font} font-size="12" fill="#0f766e">at most two processes alive at any instant — the parent and its current child</text>`,
    `<text x="60" y="320" ${font} font-size="12" fill="#166534">the census collapses to n + 1 = 5 — the chain never doubles</text>`,
    `<text x="60" y="340" ${font} font-size="12" fill="#dc2626">the same four forks without the waits: 16 processes (2⁴)</text>`,
  ].join('')
  return `<svg viewBox="0 0 900 358" role="img" aria-label="The wait-collapsed chain: the parent forks one child at a time — fork, run, exit — with a wait between every two forks, so the population never doubles and the census is n plus 1, which is 5 processes for four forks, with at most two alive at any instant; without the waits, the same four forks would create 16 processes.">${axis}${parentLane}${windows}${childBoxes}${arrows}${notes}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.2 — Fork and Exec: Creation the Unix Way
// Part b: the wait/exit pairing, the fold as one program, the fork-count
// arithmetic (arc 4–6)
// ---------------------------------------------------------------------------

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'wait() and exit(): The Handshake That Ends a Childhood',
  },
  {
    kind: 'para',
    text: 'The fork left us with two processes and a question of order. UNIX’s answer for the common case — the parent has nothing useful to do until the child finishes — is wait(). When the parent issues wait(NULL), the kernel moves it off the ready queue entirely: the parent is no longer a candidate for the CPU; it is waiting, in the vocabulary of lesson 2.1’s five states, and it stays off that queue until the child terminates. (The ready queue and the discipline that dispatches from it belong to the scheduling chapter; we name the queue here and borrow nothing further.) The moving is worth pausing on: nothing about the parent is destroyed, nothing is restarted — the process simply ceases, for a while, to be schedulable.',
  },
  {
    kind: 'para',
    text: 'Termination arrives by exit(). A process terminates when it finishes executing its final statement and asks the operating system to delete it by using the exit() system call — explicitly, as exit(1) with a status value, or implicitly, because under normal termination the C run-time library, linked into ordinary executables, includes a call to exit() by default. At that point the operating system reclaims the process’s resources — physical and virtual memory, open files, I/O buffers, all of it. But one record deliberately survives the reclamation: the exit status, kept where the parent can collect it.',
  },
  {
    kind: 'para',
    text: 'The collection is the return side of the handshake. wait() returns the process identifier of the terminated child, so a parent with several children can tell which one finished, and its parameter lets the parent obtain the child’s exit status. In our flagship the parent calls wait(NULL) — “I don’t need to read the status, just tell me when it’s over”; the richer idiom passes the address of a status variable and reads the child’s parting report out of it. When the child completes, the parent resumes from the wait call — not from the beginning, not from the fork: from the wait, exactly where it stood when it stepped off the queue.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'wait()', def: 'the system call that moves the parent off the ready queue until a child terminates; it returns the terminated child’s pid and can collect its exit status.' },
      { term: 'exit()', def: 'the system call that terminates the calling process, frees its resources, and leaves its exit status for the parent to collect.' },
      { term: 'zombie process', def: 'a process that has terminated but whose parent has not yet called wait(); its process-table entry remains because it holds the exit status.' },
      { term: 'orphan process', def: 'a child whose parent terminated without waiting for it; the tree adopts it near the root.' },
      { term: 'cascading termination', def: 'the policy, on some systems, of terminating all of a process’s children when the parent terminates.' },
    ],
  },
  {
    kind: 'para',
    text: 'The honesty of this discipline has two famous monster names. When a process terminates but its parent has not yet called wait(), the departed process is a **zombie**: its resources are gone, but its entry in the process table must remain, because that entry is where the exit status is kept. Every process passes through this state when it terminates — generally briefly, because a well-behaved parent reaps quickly. Once the parent calls wait(), the zombie’s process identifier and its process-table entry are released, and the name is free for a newborn to use. Linux administrators call the collection **reaping**, and the Linux userspace view banked for this course (the HLW companion) walks the same reap from the shell’s side of the table.',
  },
  {
    kind: 'para',
    text: 'The mirror image is the **orphan**: a parent that never calls wait() at all and then terminates, leaving its children behind. Traditional UNIX systems addressed this by assigning the init process — the root of the hierarchy — as the new parent for orphans, and init periodically invoked wait(), allowing any orphan’s exit status to be collected and its pid and process-table entry to be released. Although most Linux systems have replaced init with systemd, the role survives: systemd can serve the same adopting-and-reaping function, and Linux also allows processes other than systemd to inherit orphans and manage their termination. Some systems refuse to let a child outlive its parent at all — if a process terminates, the operating system initiates cascading termination and removes the children with it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Zombie versus orphan',
    text: 'A zombie is a dead child whose living parent has not yet collected the status — the parent owes a wait(). An orphan is a living child whose parent has died — the tree re-adopts it near the root. The words are mirrors: in one case the parent survives and owes; in the other the child survives and is owed nothing.',
  },
  {
    kind: 'para',
    text: 'Now set the whole UNIX discipline beside the Windows one, because the contrast teaches both. Processes are created in the Windows API with CreateProcess(), which resembles fork() in that a parent creates a new child process. The differences are census-level. First, the address space: whereas fork() has the child inheriting a copy of the parent’s address space, CreateProcess() requires loading a specified program into the child’s address space at creation — no copy step, no inheritance of the parent’s memory. Second, the parameters: fork() is passed no parameters at all, while CreateProcess() expects no fewer than ten. And the waiting has its counterpart too — where a UNIX parent calls wait(), a Windows parent calls WaitForSingleObject() on the child’s process handle and proceeds once the child exits. One discipline copies first and then replaces; the other loads in a single step.',
  },
  {
    kind: 'table',
    caption: 'Creation, two ways: the copy-then-replace fold against the single-step load.',
    head: ['Aspect', 'UNIX: fork() + exec()', 'Windows: CreateProcess()'],
    rows: [
      ['child’s address space', 'a copy of the parent’s, made by fork()', 'a specified program is loaded at creation — no inheritance of the parent’s space'],
      ['parameters', 'fork() takes none', 'no fewer than ten'],
      ['the pattern', 'copy first, then perhaps exec() a new program over the copy', 'one call loads the program — there is no copy step'],
      ['the parent waits via', 'wait(), which returns the terminated child’s pid', 'WaitForSingleObject() on the child’s process handle'],
    ],
  },
  {
    kind: 'heading',
    text: 'The Fold: fork + exec + wait as One Program',
  },
  {
    kind: 'para',
    text: 'Assemble it. Six lines, the shape a shell runs for every command you type at a prompt — the flagship of this whole lesson. The walk: bash forks; the child execs /bin/ls; the parent waits; the listing prints; the child exits; the parent resumes and prints its completion line. Before we walk it sentence by sentence, here is the program as an algorithm, in the C-shaped idiom you will meet in every systems text and every code review.',
  },
  {
    kind: 'algorithm',
    title: 'The fold: a shell running one command',
    lines: [
      { code: 'pid ← fork()', note: 'the doorway: the kernel copies bash’s address space and creates the child' },
      { code: 'if pid < 0 then report the failure; exit(1)', note: '−1 means no child was created' },
      { code: 'if pid = 0 then execlp("/bin/ls", "ls", NULL)', note: 'the child overlays itself with ls — no return on success' },
      { code: 'else wait(NULL)', note: 'the parent steps off the ready queue until the child terminates' },
      { code: 'print "listing complete"', note: 'reached only after the child’s exit() has let wait() return' },
      { code: 'exit(0)', note: 'the parent terminates and is collected in turn by its own parent up the tree' },
    ],
    note: 'Four of the six lines are system calls; the whole fold is the doorway of chapter 1.2 used four times.',
  },
  {
    kind: 'para',
    text: 'Read it first at the level of intent. The parent wanted a listing, but instead of becoming ls and losing itself forever, it made a disposable copy of itself, sent the copy to become ls, and stood at the door until the copy’s job was done. That is the Unix theory of creation in one sentence: copy yourself, replace the copy, wait for the replacement to finish. Every command you have ever typed into a shell has been served by some variation of those six lines.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The /bin/ls fold, walked syscall by syscall',
    steps: [
      'Take the parent: bash, pid 8416, running the six-line flagship and about to call fork(). The kernel copies the whole address space — text, data, heap, stack — into a new process, the child, and both processes continue at the instruction after the call.',
      'So the return code parts them: the child holds 0, so the branch “if pid is 0” is true only there; the parent holds the child’s pid, so it falls through to the else branch. One call, two casts, decided by a single integer.',
      'Now the child, still a copy of bash, execs: execlp(“/bin/ls”, “ls”, NULL) loads the ls binary over the copy and starts it. The child’s memory image of the flagship is destroyed, and control never returns to the line after the call.',
      'Now the parent: wait(NULL) moves it off the ready queue. It is not spinning, not polling, not busy — it simply is not a candidate for the CPU until the child terminates.',
      'Meanwhile the child — now ls — does its work: it reads the directory and prints the listing through the terminal’s inherited open file, exactly where the user is looking.',
      'Check the exit: ls finishes, and the run-time library’s default exit() fires. The kernel stores the exit status, reclaims the child’s memory, files and buffers, and leaves the process-table entry holding the status — briefly, a zombie.',
      'Hence the resume: wait() returns, handing the parent the terminated child’s pid, and the parent continues from the wait call, prints the completion line, and exits in turn — to be collected by its own parent up the tree.',
    ],
    answer: 'Four doorways — fork, exec, wait, exit — one listing printed, and the parent never stopped being bash.',
  },
  {
    kind: 'para',
    text: 'Now the doorway pass over the same walk. Four of the six lines are system calls, and each is the same crossing: fork() — across with nothing, back with a new process; exec() — across with the name of a binary, back into a different program; wait() — across, and the caller does not come back until the child’s termination releases it; exit() — across, and the caller never comes back at all. The timeline figure earlier drew these as amber ticks; you can now name each tick from memory, say what crosses, and say who comes back.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why two steps earn their keep',
    text: 'The copy step looks wasteful until you notice what fits in the gap: the child, still running the parent’s code between fork() and exec(), can close pipe ends, redirect descriptors, and otherwise furnish the new program’s room before the tenant moves in. Windows’ one-step CreateProcess() carries the same furnishings as parameters — no fewer than ten of them. The fold is not eccentric; it is a separation of powers — create the vessel, then load the cargo.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the arithmetic, because the disciplined fold is a choice, not a law. The parent that forks and never waits also exists: it continues concurrently with the child, and the shell’s background form of a command is exactly that — an ampersand after the command, and the parent runs on without waiting. The bill still comes due: when such a parent exits before its children, the children are orphans and are adopted and reaped up the tree, by the discipline of the previous section. Nothing in the creation census enforces good behavior; the census only guarantees that somebody is always keeping the books.',
  },
  {
    kind: 'heading',
    text: 'The Fork-Count Arithmetic',
  },
  {
    kind: 'para',
    text: 'Now the numerical register — the part of this census that examinations love. The question is always some version of this: a program contains n fork() calls with nothing between them, no exec, no wait; how many processes exist once every call has run? The answer has a one-line proof if you hold the right picture: every process that stands before a plain fork executes it. Nothing in straight-line code distinguishes the copies — they all hold the same program, the same data, the same next instruction — so each round of forking doubles the population, and the census after n plain forks is $2^{n}$ processes in all: the original parent plus $2^{n} - 1$ children.',
  },
  {
    kind: 'formula',
    name: 'The plain-fork census',
    latex: 'P(n) = 2^{n}',
    note: 'n plain forks from one parent create 2ⁿ processes in all — the parent plus 2ⁿ − 1 children. Three forks: 8. Four forks: 16, of which 15 are children.',
  },
  {
    kind: 'derivation',
    title: 'The doubling census',
    statement: 'Count the population after each round of plain forks in a program that makes four fork() calls.',
    steps: [
      { label: 'Round 0', formula: 'P = 1', explanation: 'Before any call, one process exists: the parent, loaded and about to run.' },
      { label: 'Round 1', formula: 'P = 2', explanation: 'The first fork() is executed once, creating one child. Two processes now stand before the second call, and both will execute it.' },
      { label: 'Round 2', formula: 'P = 4', explanation: 'Both of them fork, so two children appear at once. The population has doubled twice.' },
      { label: 'Round 3', formula: 'P = 8', explanation: 'All four fork. Three calls have now produced 2³ = 8 processes — one parent and seven children.' },
      { label: 'Round 4', formula: 'P = 16', explanation: 'All eight fork: eight more children appear, sixteen processes in all.' },
    ],
    result: 'Four plain forks yield $2^{4} = 16$ processes in all — the parent plus $2^{4} - 1 = 15$ children.',
  },
  {
    kind: 'para',
    text: 'Hold the pinned anchors as you read anything numerical in this lesson: three plain forks create 8 processes, of which 7 are children; four plain forks create 16 processes, 15 of them children. The figure below draws the four-fork tree in full — not the tidy perfect binary tree of a diagram habit, but the honest shape those four calls actually build, with the parent at the root and every edge one act of creation.',
  },
  {
    kind: 'figure',
    caption: 'The four-fork tree. The parent sits at the root; the five depths hold 1, 4, 6, 4 and 1 processes — 16 nodes in all (2⁴), joined by 15 edges, one edge per child (2⁴ − 1). The census strip shows the population after each round: 1 → 2 → 4 → 8 → 16.',
    svg: os22ForkTreeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four-fork tree, counted two ways',
    steps: [
      'Take the nodes first. Count every circle in the tree: 1 at the root, 4 in the first depth, 6 in the second, 4 in the third, 1 in the fourth — 16 nodes, which is 2⁴, the whole census.',
      'So try the children alone: 15 of the 16 are somebody’s child, and only the root is the original parent — 2⁴ − 1 = 15.',
      'Now count the edges instead. Every edge is one act of creation: one process called fork() and one child came into being. No edge, no child.',
      'Check the rounds: the first fork creates 1 edge, the second 2, the third 4, the fourth 8 — and 1 + 2 + 4 + 8 = 15 edges exactly, matching the children.',
      'Hence the method the exam wants: count the edges, not the nodes. Edges are forks; nodes are processes; and the difference between the two counts is always exactly one — the parent at the root.',
    ],
    answer: '16 nodes (2⁴ processes); 15 edges (2⁴ − 1 children).',
  },
  {
    kind: 'para',
    text: 'Why does the census collapse so completely under a wait? Take the same four forks and put wait() between every two of them, with each child doing its work and exiting at once. The parent forks child 1 — two processes alive — then waits: it will not execute the second fork until child 1 has terminated, and child 1 never forks at all, because its work is done and it exits. So the population never doubles; it pulses — one alive, two alive, one alive, two alive — as a single child at a time is born, runs, and is reaped. The total ever created is the parent plus one child per call: n + 1. For our four waited forks, that is 5 processes — the same four calls that would otherwise have doubled into 16.',
  },
  {
    kind: 'formula',
    name: 'The wait-collapsed census',
    latex: 'P = n + 1',
    note: 'With a wait() between every two forks — each child exiting before the next — the census collapses from 2ⁿ to n + 1: the chain never doubles. Four waited forks: 5 processes.',
  },
  {
    kind: 'figure',
    caption: 'The wait-collapsed chain. The same four forks, each followed by a wait(): children appear one at a time — fork, run, exit, reaped — so the census collapses to n + 1 = 5 processes, with at most two alive at any instant. Without the waits, the same four calls would double into 16.',
    svg: os22WaitChainSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Wait-collapsing on the same tree',
    steps: [
      'Take the four-fork tree of the previous figure and change one thing: after every creation, the parent waits, and each child exits as soon as its work is done.',
      'So no child ever executes the next fork — the deep branches of the tree, all fifteen of its edges, are never grown. What remains is the root with, at any moment, at most one edge below it.',
      'Now count: four forks still happen, so four children are still created — but one at a time. The census is the parent plus the children: 4 + 1 = 5, which is n + 1.',
      'Check the pulse: while any child runs, exactly two processes are alive — the parent and that child. The other three children have already been reaped and released.',
      'Hence the contrast worth memorizing: the same four fork() calls, two censuses — 2⁴ = 16 without the waits, 4 + 1 = 5 with them. The waits do not change how often fork is called; they change who is alive to call it again.',
    ],
    answer: 'With the waits: 5 processes in all; at most 2 alive at any instant.',
  },
  {
    kind: 'equation',
    latex: '2^{4} = 16 \\qquad \\text{versus} \\qquad 4 + 1 = 5',
    note: 'The same four fork() calls: the plain census doubles to 16, the waited census collapses to 5. A wait() between every two forks is the whole difference.',
  },
  {
    kind: 'para',
    text: 'One more census seals the meaning of the word “copy.” When the parent forks, the child receives its own copy of any data — so in a four-fork program, all 16 eventual processes hold their own private versions of every global. Suppose the parent’s global n holds 4, the number of forks it is about to make: the child’s copy also holds 4, and if the child sets its n to 0 — its return code, say — the parent’s n is untouched at 4. Sixteen processes, sixteen private values, zero communication. A child that execs throws its copy away with the rest of the address space; a child that keeps running is a second, independent holder of the same starting state. The next lesson asks the heretical question that this waste invites: what if the copy were never made at all — what if the two simply shared?',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE · UGC NET: the two repeat marks',
    text: 'The GATE CSE S8 and UGC NET U5 exam lines treat the fork-count question and the return-code question as repeat marks. The counting method that survives every variant: count the edges — one edge per fork actually executed — and remember that every process standing before a plain fork executes it. Then read the listing for the two census-changers: a wait() between forks collapses the count toward n + 1, and an exec() changes a process’s program but never changes the count of processes.',
  },
]
