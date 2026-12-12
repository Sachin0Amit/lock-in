import type { Block } from '../../../src/data/library/types'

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
      const edge = c.red ? '#dc2626' : '#16a34a'
      return `<rect x="${x}" y="44" width="136" height="200" rx="10" fill="#fef3c7" stroke="${edge}" stroke-width="1.6"/>
  <rect x="${cx - 26}" y="58" width="52" height="34" rx="8" fill="${edge}"/>
  <text x="${cx}" y="81" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff" ${F}>${c.n}</text>
  <text x="${cx}" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>${c.name}</text>
  <text x="${cx}" y="132" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${c.l1}</text>
  <text x="${cx}" y="147" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${c.l2}</text>
  <line x1="${x + 16}" y1="158" x2="${x + 120}" y2="158" stroke="#fcd34d" stroke-width="1"/>
  <rect x="${cx - 52}" y="168" width="104" height="22" rx="11" fill="${edge}"/>
  <text x="${cx}" y="183" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${c.tag}</text>
  <text x="${cx}" y="206" text-anchor="middle" font-size="10" fill="#0f766e" ${halo} ${F}>${c.def}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 366" role="img" aria-label="The signal ledger: five cards. 2 SIGINT, the Ctrl-C interrupt, the terminal’s ask, catchable, default terminate. 9 SIGKILL, the uncatchable kill, the operating system’s last word, uncatchable, no handler is consulted. 15 SIGTERM, the polite default of kill(1), catchable, default terminate. 18 SIGCONT, resume the stopped, catchable, default continue. 19 SIGSTOP, stop the running, uncatchable, default stop. A bottom strip: the keyboard kin — Ctrl-C sends 2, Ctrl-Z sends SIGTSTP the catchable cousin of 19; the terminal asks through the catchable cousins while the kernel’s own 9 and 19 never ask, they act; kill(1) with no number sends 15, the polite ask a process may catch, answer, and then exit." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE SIGNAL LEDGER — FIVE NUMBERS TO KNOW COLD</text>
  ${cardSvg}
  <rect x="24" y="262" width="712" height="88" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="380" y="284" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>the keyboard kin — Ctrl-C sends 2; Ctrl-Z sends SIGTSTP, the catchable cousin of 19</text>
  <text x="380" y="306" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the terminal ASKS through the catchable cousins; the kernel’s own 9 and 19 never ask — they act</text>
  <text x="380" y="328" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>kill(1) with no number sends 15 — the polite ask a process may catch, answer, and then exit</text>
</svg>`
}

export const blocks83a: Block[] = [
  { kind: 'heading', text: 'The Userland Faces of the Same Machinery' },
  {
    kind: 'para',
    text: 'Chapter 2 built the process from the kernel side: fork() duplicates a running program, exec() replaces the copy with a new binary, and wait() collects the small integer exit status the process leaves behind. Chapter 2 also named the wall that follows every process around — separate address spaces mean separate worlds. One process cannot read another’s memory, cannot call another’s code, cannot even politely announce that it exists. The channels that cross that wall are the inter-process communication families — IPC for short — and the theory priced them as kernel machinery: buffers, descriptors, delivery paths.',
  },
  {
    kind: 'para',
    text: 'This practice-pole seat walks that machinery by hand, because on Linux you already operate it every day. The vertical bar between two commands wires them through a pipe — one of the IPC families — and the Ctrl-C under your finger asks the kernel to deliver a signal to the foreground process. The shell’s pipeline and the terminal’s interrupt are the userland faces of exactly the machinery the theory built: same kernel, same descriptors, same delivery paths — one keystroke each. When chapter 2 said the kernel owns the process table and the interrupts, this seat is what that ownership feels like from the keyboard.',
  },
  {
    kind: 'para',
    text: 'The method is the one this book trusts whenever the syllabus crowds: a census. Lesson 8.1 counted the FHS directories and walked the shell lever — the REPL that reads a line, expands the words, resolves the command through PATH, forks, execs and waits. Lesson 8.2 counted the device files and found a filesystem pretending to be a hardware map. This seat takes two censuses of its own. The signal census counts the numbers that matter: which interrupts exist, what each one may do to a process, and which of them cannot be refused. The local IPC census counts the channels that matter: the three families that carry bytes between processes on one machine, with no network in sight.',
  },
  {
    kind: 'para',
    text: 'Between the two censuses sits a smaller one that the examinations love: the disposition census — the four answers a process can give when a signal arrives, and the two signals that accept none of them. We will take them in order, and we will price every walk ourselves: our own kill walk on a pid we invented, our own pipeline trace with byte counts attached, our own choice walks for the IPC families. Nothing in this seat is a transcript of a manual page; it is the census method applied to a live system, the way the practice pole has worked since the first lesson of this chapter.',
  },
  {
    kind: 'para',
    text: 'Two scenes will carry the whole seat, and it is worth naming them before they arrive. Scene one: you type cat data.txt | grep -c word and press enter — the shell builds a small machine out of two forks, two execs and one pipe, and the machine runs itself. Scene two: something has run too long, and your hand falls on Ctrl-C — the terminal asks the kernel to interrupt a process on your behalf. Everything that follows is one of those two scenes slowed down until every step is visible: the signal census and the disposition census explain scene two, the local IPC census and the pipeline trace explain scene one.',
  },
  {
    kind: 'para',
    text: 'A metaphor will keep the two halves of the seat straight. The signal is the doorbell: it interrupts, it carries almost nothing, and the householder may ignore it — unless it is the kernel’s own doorbell, which cannot be ignored. The pipe is the mail slot: a one-way channel that carries bytes, in order, for as long as both houses stand. The FIFO is a mail slot with a street address that strangers can find; the unix domain socket is a telephone line, both directions at once. Every question the examinations ask about local IPC is, at bottom, a question about which of these four the job needs — and every answer this seat gives is the census pricing that choice honestly.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Nothing here is new machinery',
    text: 'The honesty this chapter runs on: a signal is the kernel’s interrupt delivery wearing userland clothes, and a pipe is chapter 2’s IPC buffer with a shell keystroke as its constructor. We are revisiting the same kernel from the command line — the abstractions you met as system calls now have keyboard shortcuts. Lesson 8.4 will flip the pole to Windows, where the same manager problems — ending a runaway, connecting two programs, suspending work — are priced in handles and messages instead of signals and file descriptors. Hold the Unix ledger honestly before you cross.',
  },
  { kind: 'heading', text: 'The Signal Census' },
  {
    kind: 'para',
    text: 'A signal is a small numbered message the kernel delivers to a process — the software cousin of the hardware interrupt. It carries almost no information: a number, and the fact that it arrived. There is no payload, no byte stream, no place to attach so much as a filename — a signal can say stop, or die, or wake, and nothing more. Delivery interrupts the process wherever it happens to be; the kernel sets the normal flow of execution aside and forces a decision. If the process has installed a handler for the number, the kernel runs the handler, and when the handler returns, the interrupted flow picks up where it left off — the signal is a detour, not a destination. What those choices are is the next census; this one counts the numbers, because the examinations ask them cold and the terminal uses them hourly.',
  },
  {
    kind: 'para',
    text: 'The census is five numbers, and we learn them the way the practice pole learns everything: as a ledger — one card each, with the name, the honest one-liner and the catchability. The figure below is that ledger; the paragraphs after it fill in the behaviour a card can only hint at.',
  },
  {
    kind: 'figure',
    caption: 'The signal ledger: five cards — 2 SIGINT the Ctrl-C interrupt, 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), and the 18 SIGCONT / 19 SIGSTOP resume/stop pair, with Ctrl-Z as the catchable SIGTSTP cousin. The red cards are the two the kernel will not let a process refuse.',
    svg: os83SignalLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Signal 2, SIGINT, is the Ctrl-C interrupt. Press Ctrl-C at a terminal and the terminal driver asks the kernel to deliver signal 2 to the foreground process — the process currently attached to your keyboard. SIGINT is catchable, and that is a deliberate kindness: a text editor installs a handler so that Ctrl-C becomes a save-your-work prompt instead of an execution, and any interactive program can treat the interrupt as a question rather than a verdict. With no handler installed — the common case for a grep or a cat in flight — the default action takes over, and for SIGINT that action is terminate.',
  },
  {
    kind: 'para',
    text: 'Signal 9, SIGKILL, is the uncatchable kill — the operating system’s last word. No handler is consulted on delivery, no signal mask can hold the number back, and no ignore disposition can dispose of it: the kernel simply removes the process. SIGKILL exists for the wedged case — the process that has broken its own handlers, or whose cleanup code itself never finishes. It is the lever you reach for last, and the kill walk later in this seat will price exactly why last is the right place for it.',
  },
  {
    kind: 'para',
    text: 'Signal 15, SIGTERM, is the polite default of kill(1) — the termination request the kill command sends when you name no number. The name is honest: TERM for terminate. But because 15 is catchable, a well-written program treats it as a knock at the door rather than a battering ram: the handler saves state, closes files, removes its lock entries, writes a farewell to its log, and then exits. The field calls this the cleanup-and-exit pattern, and the pattern is the entire reason the polite number exists — 15 buys the process one last conversation with its own data before it goes.',
  },
  {
    kind: 'para',
    text: 'Why two polite numbers, when both 2 and 15 usually end in the same termination? Because they come from different senders and promise different conversations. SIGINT arrives from the terminal — from the person at the keyboard — so a program that catches it answers the human: an editor asks about unsaved work before it goes. SIGTERM arrives from kill(1) — from the system or its administrator — so a daemon that catches it answers the machine: it saves state and steps aside quietly, asking nothing of anyone. Same default action, different etiquette, and the well-written program answers both.',
  },
  {
    kind: 'para',
    text: 'Signals 18 and 19, SIGCONT and SIGSTOP, are the resume/stop pair. Signal 19 stops a process in its tracks: the process keeps its memory, its file descriptors, its whole state — but runs not one instruction until signal 18 arrives and it resumes exactly where it froze. The pair is the machinery underneath job control: stop a background worker while you inspect the system, resume it when you are done, and nothing in between is lost. The pair has a keyboard cousin, too — Ctrl-Z sends SIGTSTP, the catchable relative of 19. The terminal’s stop request can be caught, so a well-behaved program can tidy its state before it stops, while the kernel’s own 19 cannot be argued with.',
  },
  {
    kind: 'para',
    text: 'Read the keyboard honestly and a pattern emerges: the terminal always asks through the catchable cousin. Ctrl-C sends 2 — catchable. Ctrl-Z sends SIGTSTP — catchable. The kernel, by contrast, keeps the uncatchable pair — 9 to end, 19 to stop — for when asking has failed. Your keystrokes are requests; the kernel’s own numbers are verdicts. That division of labour is not an accident of the interface but its design: a system that could not overrule its own processes would be a system you could not manage, and lesson 8.4 will show you a pole that solved the same problem with an entirely different vocabulary.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Reading the census cold.',
    steps: [
      'Take a search that has run too long: you press Ctrl-C, and the terminal asks the kernel to deliver 2, SIGINT, to the foreground process; with no handler installed, the default action — terminate — ends the search.',
      'So, next, a wedged daemon at pid 4321: you send kill 4321, naming no number, and kill(1)’s default 15, SIGTERM, is delivered as a polite request.',
      'Now, if the daemon ignores the knock: kill -9 4321 delivers 9, SIGKILL — no handler is consulted, and the kernel removes the process.',
      'Check the stop half: Ctrl-Z in your editor sends SIGTSTP, the catchable cousin; the editor tidies its state and stops as though 19 had arrived, holding all its memory.',
      'Hence the resume: the shell’s continue delivers 18, SIGCONT, and the editor runs on from the exact instruction where it froze — the pair 18/19 closes the ledger, and the whole daily grammar of control is five numbers old.',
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
      { term: 'signal', def: 'a small numbered message the kernel delivers to a process — no payload beyond the number; delivery interrupts the normal flow of execution and forces a disposition.' },
      { term: 'foreground process', def: 'the process currently attached to the terminal’s keyboard — the one Ctrl-C reaches.' },
      { term: 'catchable', def: 'a signal whose delivery can be intercepted by a handler the process installed — among our five: 2, 15, 18 and SIGTSTP.' },
      { term: 'uncatchable', def: 'a signal that consults no handler and waits on no mask — 9 and 19, the two exceptions of the disposition census.' },
      { term: 'signal handler', def: 'the function the kernel runs on delivery of a caught signal — the cleanup chance a polite number buys; when it returns, the interrupted flow resumes.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'The GATE CSE S8 and UGC NET U5 lines ask this census cold: which signal cannot be caught, blocked or ignored (9, SIGKILL — with 19, SIGSTOP as the other exception), which one Ctrl-C sends (2, SIGINT), what kill(1) sends when you name no number (15, SIGTERM), and which number resumes a stopped process (18, SIGCONT). Learn the ledger as five rows and the exceptions as a pair — these numbers are repeat marks on every operating-system paper the syllabus feeds, and the disposition census below is their favourite follow-up question.',
  },
  {
    kind: 'para',
    text: 'Five numbers, then, and one card each — but a number alone never decides an outcome. When 15 arrives at a process with a handler, the process answers; when it arrives at a process without one, the default acts; when 9 arrives, there is no question to ask at all. What a process may do when a signal lands is a census of its own — four answers, two exceptions — and it is the ground the kill walk stands on. Take the dispositions next.',
  },
]
