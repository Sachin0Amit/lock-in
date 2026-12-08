import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// SVG builder for lesson 2.2 (part c): THE /BIN/LS WALK PANEL
// Vivid warm palette only (blue/indigo forbidden): structure #16a34a, primary
// text #166534, mid #65a30d, captions #0d9488, teal #0f766e, connectors #d97706,
// accent #ea580c, warning #dc2626, fills #fef3c7 / #ffedd5, separators #fcd34d.
// ---------------------------------------------------------------------------

function os22LsWalkSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const steps = [
    {
      n: '1', t: 'fork()', d: 'bash calls fork(); the kernel copies the address space — one call, two returns', who: 'both', door: true,
    },
    {
      n: '2', t: 'the parting of the ways', d: 'the child holds 0; the parent holds the child’s pid; both run the same next instruction', who: 'both', door: false,
    },
    {
      n: '3', t: 'execlp("/bin/ls", "ls", NULL)', d: 'the child overlays itself with ls — no return on success', who: 'child', door: true,
    },
    {
      n: '4', t: 'wait(NULL)', d: 'the parent steps off the ready queue until the child terminates', who: 'parent', door: true,
    },
    {
      n: '5', t: 'ls runs and prints', d: 'the listing appears through the inherited open files — the terminal', who: 'child', door: false,
    },
    {
      n: '6', t: 'exit()', d: 'the child terminates; its status waits in the process table — briefly a zombie', who: 'child', door: true,
    },
    {
      n: '7', t: 'the parent resumes', d: 'wait() returns the child’s pid; bash prints the completion line and carries on', who: 'parent', door: false,
    },
  ]
  const rail = `<line x1="55" y1="82" x2="55" y2="388" stroke="#fcd34d" stroke-width="1.6"/>`
  const rows = steps
    .map((s, i) => {
      const y = 70 + i * 55
      return (
        `<circle cx="55" cy="${y}" r="12" fill="#ea580c"/>` +
        `<text x="55" y="${y + 4}" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#ffffff">${s.n}</text>` +
        `<text x="82" y="${y}" ${font} font-size="13" font-weight="bold" fill="#166534">${s.t}</text>` +
        `<text x="82" y="${y + 18}" ${font} font-size="11.5" fill="#0f766e">${s.d}</text>` +
        `<text x="726" y="${y}" text-anchor="end" ${font} font-size="10.5" fill="#0d9488">${s.who}</text>` +
        (s.door
          ? `<rect x="738" y="${y - 10}" width="26" height="20" rx="3" fill="none" stroke="#d97706" stroke-width="1.4"/>` +
            `<circle cx="757" cy="${y}" r="1.8" fill="#d97706"/>`
          : '')
      )
    })
    .join('')
  const header =
    `<text x="30" y="32" ${font} font-size="13.5" font-weight="bold" fill="#166534">the fold, walked syscall by syscall</text>` +
    `<rect x="470" y="16" width="24" height="18" rx="3" fill="none" stroke="#d97706" stroke-width="1.3"/>` +
    `<circle cx="488" cy="25" r="1.6" fill="#d97706"/>` +
    `<text x="502" y="30" ${font} font-size="11" fill="#0d9488">a doorway crossing: user mode → kernel → back</text>`
  return `<svg viewBox="0 0 820 442" role="img" aria-label="The ls fold walked step by step: bash forks; the return codes part the ways — 0 in the child, the child’s pid in the parent; the child execs /bin/ls and does not return; the parent waits off the ready queue; ls prints the listing through the inherited open files; the child exits and is briefly a zombie; the parent resumes from wait. Door glyphs mark the four doorway crossings: fork, exec, wait, exit.">${header}${rail}${rows}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.2 — Fork and Exec: Creation the Unix Way
// Part c: the close — copy, then replace (arc 7), the quiz, the exercises
// ---------------------------------------------------------------------------

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'Copy, Then Replace — and What Comes Next',
  },
  {
    kind: 'para',
    text: 'Collect the lesson into one motion. Creation the Unix way is a two-step: **copy, then replace**. fork() copies — the whole address space, plus the open files, the privileges, the scheduling attributes — and returns twice, 0 in the child and the child’s pid in the parent, that single integer being the only difference between the two. exec() replaces — it overlays the copy with a new program, our flagship being execlp(“/bin/ls”, “ls”, NULL), and does not return control unless an error occurs. Between the steps there is room to work, and after them there is a handshake: wait() takes the parent off the ready queue until the child’s exit(), and the parent then resumes from the wait call, having collected the child’s pid and, if it asked, its exit status.',
  },
  {
    kind: 'para',
    text: 'The alternatives were stated honestly all along, and they belong in the summary as much as the fold does. The child may never exec at all — two concurrent copies of one program, each with its own copy of any data, is a legitimate design, and it is the engine of the arithmetic: plain forks double, giving 2ⁿ processes in all — 2ⁿ − 1 of them children — while a wait() between every two forks collapses the census to n + 1, because the parent will not fork again until the current child has been reaped. The parent may skip the wait — those children are orphans and are adopted and reaped up the tree, at the systemd root where chapter 1’s boot tour ended. And the whole discipline may be traded for Windows’ single step: CreateProcess() loads a specified program into the child at creation, inherits no address space, and expects no fewer than ten parameters where fork() expects none, with WaitForSingleObject() standing where wait() stands.',
  },
  {
    kind: 'para',
    text: 'One question is now loaded, and the next lesson pulls the trigger. The fold’s cost is the copy: an entire address space is duplicated so that one of the two processes can immediately throw most of the duplication away. What if the copy step were skipped — what if the two executions simply shared one address space, one code, one data, one heap, one set of open files, keeping only private stacks and registers apiece? That lighter execution unit is the **thread**, and the own-versus-share census that defines it is lesson 2.3’s work (its Java-side craft belongs to the Java Programming course; its census belongs here). The machine that runs all of this — the cores, the memory the copies live in — is the machine the shelf’s computer-organization course owns; the gates beneath it are digital logic’s; and the fundamentals course, chapter 5, was the first to name the system software that manages it. For this lesson the manager’s creation story is complete: every process you will ever see in a ps -el listing descends, by fork and exec, from the one process that booted first.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two-step is the honesty',
    text: 'The fold looks clumsy next to a one-call creation, and the clumsiness is the point. Copy-then-replace lets a process create a child it can immediately talk to — they begin identical — lets the child furnish the new program’s environment in the gap, and lets each step fail separately: fork can fail with no child created, exec can fail with the child still a working copy. Windows folds the same powers into one call’s ten parameters. Neither design is free; each is honest about where the complexity lives.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'fork() creates a child as a copy of the parent; both continue at the instruction after the call; the only difference is the return code — 0 in the child, the child’s pid in the parent, −1 on error.',
      'exec() — our flagship execlp(“/bin/ls”, “ls”, NULL) — overlays the calling process with a new program and does not return control unless an error occurs; the pid, the parent link and the open files survive the overlay.',
      'The child inherits privileges, scheduling attributes and open files — which is why the listing prints on the user’s terminal.',
      'wait() moves the parent off the ready queue until the child’s exit(); the parent then resumes from the wait call. Terminated-but-unwaited children are zombies; parentless children are orphans, adopted up the tree.',
      'Plain forks double: n forks create 2ⁿ processes — 3 → 8, 4 → 16 with 15 children. A wait() between every two forks collapses the census to n + 1 — 4 waited forks → 5.',
      'Windows contrasts point by point: CreateProcess() loads a specified program at creation, inherits no address space, expects no fewer than ten parameters, and pairs with WaitForSingleObject().',
    ],
  },
  {
    kind: 'para',
    text: 'Two exam lines run through this seat of the chapter — the fork-count question and the return-code question are repeat marks for the GATE CSE S8 and UGC NET U5 papers — and both yield to the same discipline: hold the tree, count the edges, and read the code for the waits and the execs. Take the check below while the census is warm.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A program calls fork() once, and the call succeeds. What does each process see as the return value?',
        options: [
          'The child sees 0; the parent sees the child’s pid, a positive integer.',
          'Both processes see the child’s pid.',
          'The parent sees 0; the child sees the parent’s pid.',
          'Both see 0, and wait() later delivers the pid.',
          'The child sees the parent’s pid; the parent sees the child’s pid.',
        ],
        answer: 0,
        explain: 'This is the return-code census: the only difference between the two processes at the seam is the value fork() returns — 0 in the child, the child’s pid in the parent, and −1 only when no child was created. “Both see the child’s pid” fails because the child needs a way to know it is the copy, and 0 is that badge. The swapped option inverts the roles and breaks the standard child branch, which tests the value against zero. The both-see-0 option invents a delivery job for wait() — wait() collects an exit status and returns a terminated child’s pid, but it is not how the parent learns the fork’s return. The last option would leave the parent unable to name its child, which is precisely what the positive return is for.',
      },
      {
        q: 'A program contains four plain fork() calls, with nothing between them and no exec anywhere. Including the original parent, how many processes exist once every fork has run?',
        options: [
          '4',
          '8',
          '15',
          '16',
          '32',
        ],
        answer: 3,
        explain: 'Every process standing before a plain fork executes it, so each round doubles the population: 1 → 2 → 4 → 8 → 16. Four plain forks give 2⁴ = 16 processes in all — the parent plus 2⁴ − 1 = 15 children. The option 4 counts the calls, not the census. The option 8 is the three-fork census, 2³ — one doubling short. The option 15 counts only the children and forgets the parent at the root. The option 32 doubles once too often, 2⁵, as if a fifth round had run.',
      },
      {
        q: 'The same four forks return, but now a wait() stands between every two of them, and each child finishes its work and exits before the parent forks again. How many processes are created in all?',
        options: [
          '2',
          '4',
          '8',
          '16',
          '5',
        ],
        answer: 4,
        explain: 'The wait collapses the census to n + 1 = 4 + 1 = 5: the parent plus four sequential children, because the parent will not execute the next fork until the current child has terminated — the chain never doubles. The option 16 is the no-wait census for the same calls. The option 8 misapplies a halving. The option 4 counts the forks, not the processes. The option 2 counts the peak alive population — parent plus current child — rather than the total created over the run.',
      },
      {
        q: 'The child process calls execlp(“/bin/ls”, “ls”, NULL), and the call succeeds. What has happened?',
        options: [
          'A second, sibling process has been created to run ls alongside the caller.',
          'The caller’s address space has been copied, and both the copy and the caller now run ls.',
          'The caller’s address space has been overlaid with /bin/ls, and control does not return to the caller’s old program.',
          'The caller has been suspended until ls terminates, then it resumes at the instruction after the call.',
          'A fresh child has been created with ls loaded, while the caller continues unchanged.',
        ],
        answer: 2,
        explain: 'exec() replaces the process’s memory space with a new program: the binary /bin/ls is loaded into memory, destroying the memory image of the program that made the call, so exec() does not return control unless an error occurs — while the pid, the parent link and the inherited open files survive the overlay. The sibling and fresh-child options describe creation, and creating processes is fork()’s job, not exec()’s. The copy option likewise smuggles in a fork. The suspend-and-resume option describes the wait() side of the handshake — what the parent does — not what exec does to the caller.',
      },
      {
        q: 'A process has terminated, but its parent has not yet called wait(). What is it called, and why does a trace of it remain?',
        options: [
          'A zombie — its process-table entry stays because it holds the exit status for the parent to collect.',
          'An orphan — its parent terminated before it did.',
          'A cascading termination — the operating system removed it together with its parent.',
          'A daemon — a long-running service process that never terminates.',
          'A swapped-out process — it was removed to disk to relieve memory pressure.',
        ],
        answer: 0,
        explain: 'That is the zombie census: the process has terminated, but its entry in the process table must remain until the parent calls wait(), because the entry is where the exit status is kept; once the parent waits, the pid and the entry are released. The orphan is the mirror case — a living child whose parent terminated first — and it gets adopted near the root. Cascading termination is the policy of removing children together with a terminating parent, not the leftover of a dead child. A daemon is a service process that keeps running, not a dead one awaiting a reap. Swapping removes a live process from memory to disk and back — it has nothing to do with a terminated process’s table entry.',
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
            q: 'State the fork() return-code census in full, then apply it: bash (pid 8416) calls fork() once and the call succeeds, and the newborn child receives pid 9298. What value does each process hold as the call’s return, and what would −1 have meant?',
            solution: [
              'Take the census first: after a successful fork(), the child holds the return code 0, the parent holds the child’s pid — a positive integer — and −1 appears only in the caller when no child was created at all.',
              'So, in this walk, the child holds 0 and bash holds 9298: one call, two returns, and the integer alone tells each process which role it is playing.',
              'Now check the idiom: the branch “the returned pid is 0” is true only in the child, the negative branch is the error path, and any positive value — 9298 here — is the parent’s path.',
              'Hence bash can already name its child for later: 9298 is the pid wait() will report when that child terminates, and the child needs no name at all — 0 is its entire badge of difference.',
            ],
            answer: 'The child holds 0; bash holds 9298; −1 would mean the fork failed and no child exists.',
          },
          {
            q: 'A straight-line program makes three plain fork() calls — no wait, no exec, nothing in between. Including the original parent, how many processes exist once every call has run, and how many of them are children?',
            solution: [
              'Take the doubling picture: every process standing before a plain fork executes it, so each round doubles the population.',
              'So the census runs 1 → 2 → 4 → 8: after the third call there are 2³ = 8 processes in all.',
              'Now separate the roles: 8 in all means the original parent plus 2³ − 1 = 7 children.',
              'Check by edges: the three rounds create 1 + 2 + 4 = 7 edges, and every edge is one child — 7 children, matching the node count minus the root.',
              'Hence three plain forks give 8 processes: one parent, seven children.',
            ],
            answer: '8 processes in all (2³); 7 of them children (2³ − 1).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Describe the tree created by four plain forks from one parent, and count it two ways: by nodes and by edges. Which way does the exam favor, and why?',
            solution: [
              'Take the tree: the parent at the root — it executes every fork — with its four children below it; the first-born then forks three times, the second-born twice, the third-born once, and the fourth-born never, giving depths of 1, 4, 6, 4 and 1 processes.',
              'So the node count is 1 + 4 + 6 + 4 + 1 = 16, which is 2⁴ — the same census the doubling gives: 1 → 2 → 4 → 8 → 16.',
              'Now the edges: every fork actually executed draws exactly one edge, and the rounds execute 1, 2, 4 and 8 forks — 1 + 2 + 4 + 8 = 15 edges.',
              'Check the relation: every node except the root is the far end of exactly one edge, so edges = nodes − 1 = children = 2⁴ − 1 = 15.',
              'Hence the method: count the edges, not the nodes. Edges are forks — one per call actually executed — and their count is always exactly the number of children.',
            ],
            answer: '16 nodes (2⁴ processes); 15 edges (2⁴ − 1 children). Favor counting edges: each edge is one fork actually executed.',
            figures: [
              {
                caption: 'The four-fork tree the audit walks: the parent at the root, its four children, the six grandchildren and the four great-grandchildren — 16 nodes joined by 15 edges, one edge per fork actually executed.',
                svg: os22ForkTreeSvg(),
              },
            ],
          },
          {
            q: 'The same program returns with a discipline change: a wait() between every two forks, and each child does its work and exits before the parent moves on. How many processes are created in all, and what is the largest number alive at any instant?',
            solution: [
              'Take the new rule: the parent will not execute the next fork until the current child has terminated — so the population never doubles.',
              'So the children appear one at a time: fork, run, exit, reaped; fork, run, exit, reaped — a pulse, not a doubling.',
              'Now count: four forks still happen, so four children are still created — one per call — plus the parent: 4 + 1 = 5 in all, which is n + 1.',
              'Check the peak: while any child runs, exactly two processes are alive — the parent and that child; between children, only the parent. The peak is 2.',
              'Hence the waits do not change how often fork() is called — they change who is alive to call it again: 5 created, at most 2 alive.',
            ],
            answer: '5 processes in all (n + 1); at most 2 alive at any instant.',
          },
          {
            q: 'Walk the flagship fold end to end: bash forks, the child execs /bin/ls, the parent waits. Name each system call in order, state what each one returns, and explain why the line after execlp() is unreachable on success.',
            solution: [
              'Take the order from the walk panel: fork(), then execlp() in the child, wait(NULL) in the parent, and exit() from the child — with the return of wait() closing the story.',
              'So the returns: fork() returns 0 in the child and the child’s pid in the parent; wait() returns the pid of the terminated child once it has terminated.',
              'Now the overlay: execlp(“/bin/ls”, “ls”, NULL) loads the ls binary over the child’s copied address space, destroying the calling program’s memory image — so the call never returns on success, and any statement after it runs only if the load failed.',
              'Check the ends: the child’s exit() — fired by default by the C run-time library — frees its resources and leaves the exit status in the process table, briefly a zombie; the parent’s wait() then returns, and the parent continues from the wait call and prints its completion line.',
              'Hence the fold in one sentence: copy, replace, wait, reap — with the return codes alone deciding who does which.',
            ],
            answer: 'fork() returns 0 / the child’s pid; wait() returns the terminated child’s pid; exec() returns nothing on success — the caller’s program is destroyed by the overlay.',
            figures: [
              {
                caption: 'The /bin/ls fold as a walk: seven numbered steps from fork() to the parent’s resume, with the four doorway crossings — fork, exec, wait, exit — marked by door glyphs, and the two user-mode steps (the parting of the ways, ls printing) needing no doorway.',
                svg: os22LsWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A program runs four waited forks — each child exits at once — and then, with only the parent left alive, two plain forks with nothing between them. How many processes are created in all, and how many are alive at the end?',
            solution: [
              'Take it in phases. Phase one: four waited forks with immediate exits create the parent plus four children — 5 in all by the n + 1 rule — and by the end of the phase every child has been reaped, so only the parent remains alive.',
              'So phase two begins with a single living process that executes two plain forks: the fifth call creates one child, leaving 2 alive, and then both processes execute the sixth call, creating two more and leaving 4 alive.',
              'Now count phase two’s creations: 1 + 2 = 3 new processes.',
              'Check the ending population: the parent, child 5, and the two children of the sixth call — one made by the parent, one by child 5 — which is 4 alive, consistent with one final doubling round from 2 processes.',
              'Hence 5 + 3 = 8 processes created in all, and 4 alive at the end — the waited phase collapsed, the plain phase doubled.',
            ],
            answer: '8 processes created in all; 4 alive at the end.',
          },
          {
            q: 'A colleague claims Windows’ CreateProcess() is “just fork() with arguments.” Give the census-level corrections, and name the Windows counterpart of wait().',
            solution: [
              'Take the address space first: fork() has the child inherit a copy of the parent’s address space; CreateProcess() requires loading a specified program into the child’s address space at creation. There is no copy step — and so no address-space inheritance to speak of.',
              'So the parameter census: fork() is passed no parameters at all, while CreateProcess() expects no fewer than ten — and the ten are not decoration; they carry what the fork-plus-gap-plus-exec discipline achieves in steps.',
              'Now the waiting: where a UNIX parent issues wait(), a Windows parent calls WaitForSingleObject() on the child’s process handle, and it returns once the child exits.',
              'Check the pattern: UNIX is copy-first-then-replace, two steps with a usable gap; Windows is load-first, one step with the furnishings packed into parameters.',
              'Hence “fork() with arguments” misses the point twice — the inheritance census and the parameter census both differ — and even the wait has a different name.',
            ],
            answer: 'CreateProcess() loads a specified program at creation (no address-space inheritance) and expects no fewer than ten parameters where fork() takes none; the parent waits via WaitForSingleObject() on the child’s handle.',
          },
        ],
      },
    ],
  },
]
