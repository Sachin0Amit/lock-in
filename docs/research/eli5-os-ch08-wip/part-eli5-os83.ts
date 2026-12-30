import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

