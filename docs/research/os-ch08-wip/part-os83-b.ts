import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.3, part b — Signals and the Local IPC Census: the disposition census + the kill walk + the local IPC census ====================
// Figure builder: THE PIPE (used in this part; self-contained, no cross-file imports).

function os83PipeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cells = [0, 1, 2, 3, 4, 5, 6, 7]
    .map((i) => {
      const x = 232 + i * 38
      const filled = i < 5
      return `<rect x="${x}" y="88" width="34" height="20" rx="3" ${filled ? 'fill="#16a34a" fill-opacity="0.18" stroke="#16a34a" stroke-width="1"' : 'fill="none" stroke="#5eead4" stroke-width="1"'}/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 366" role="img" aria-label="The pipe: a writer process on the left — cat data.txt — sends its standard output through a write end into a kernel buffer drawn as a row of byte cells, five filled and three empty, labelled capacity about 64 kilobytes, bytes leave in the order they entered, a 4,096-byte file fits in a single write. The kernel buffer is anonymous — no filename. The buffer feeds a reader process on the right — grep -c word — through the read end. Below, two condition panels: read blocks when empty — the buffer is empty and the write end still open, the read sleeps in the kernel until bytes arrive, an empty pipe is a promise not an end; and write blocks when full — the reader is behind and the about-64-kilobyte buffer is full, the write sleeps until the reader drains bytes, blocking is flow control for free. A bottom strip: created before fork — both children inherit both ends; each closes the end it does not use — the wire behind every vertical bar the shell wires for you." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE PIPE — A ONE-WAY BYTE STREAM IN A KERNEL BUFFER</text>

  <rect x="24" y="56" width="170" height="100" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="109" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>the writer</text>
  <text x="109" y="97" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>cat data.txt</text>
  <text x="109" y="115" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>stdout → the write end</text>
  <text x="109" y="133" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>ends inherited through fork</text>

  <line x1="194" y1="106" x2="202" y2="106" stroke="#ea580c" stroke-width="1.8"/>
  <polygon points="202,101 202,111 210,106" fill="#ea580c"/>

  <rect x="218" y="56" width="330" height="100" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="383" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${halo} ${F}>the kernel buffer — anonymous, no filename</text>
  ${cells}
  <text x="383" y="126" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>capacity ≈ 64 KB — bytes leave in the order they entered</text>
  <text x="383" y="144" text-anchor="middle" font-size="10" fill="#65a30d" ${F}>a 4,096-byte file fits in a single write</text>

  <line x1="548" y1="106" x2="556" y2="106" stroke="#ea580c" stroke-width="1.8"/>
  <polygon points="556,101 556,111 564,106" fill="#ea580c"/>

  <rect x="566" y="56" width="170" height="100" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="651" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>the reader</text>
  <text x="651" y="97" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>grep -c word</text>
  <text x="651" y="115" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>stdin ← the read end</text>
  <text x="651" y="133" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>drains at its own pace</text>

  <text x="380" y="176" text-anchor="middle" font-size="10.5" font-weight="600" fill="#d97706" ${halo} ${F}>one way only — writer → reader ✓ · reader → writer ✗ — there is no reverse channel</text>

  <rect x="24" y="192" width="356" height="96" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="202" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>READ BLOCKS WHEN EMPTY</text>
  <text x="202" y="234" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the buffer is empty and the write end is still open</text>
  <text x="202" y="252" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the read sleeps in the kernel until bytes arrive</text>
  <text x="202" y="270" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>an empty pipe is a promise, not an end</text>

  <rect x="380" y="192" width="356" height="96" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="558" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>WRITE BLOCKS WHEN FULL</text>
  <text x="558" y="234" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the reader is behind and the ≈64-KB buffer is full</text>
  <text x="558" y="252" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the write sleeps until the reader drains bytes</text>
  <text x="558" y="270" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>blocking is flow control for free</text>

  <rect x="24" y="304" width="712" height="46" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="380" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>created before fork — both children inherit both ends; each closes the end it does not use</text>
  <text x="380" y="342" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>the wire behind every | the shell wires for you</text>
</svg>`
}

export const blocks83b: Block[] = [
  { kind: 'heading', text: 'The Disposition Census' },
  {
    kind: 'para',
    text: 'When a signal arrives, the outcome is not the sender’s choice and not the signal’s alone. It belongs to the receiving process, through a standing setting called the signal’s disposition — the process’s answer, fixed in advance, for that one number. Change the number and you may change the answer; a program can catch 15 and still die instantly to 9. The census of answers has exactly four entries, and every signal in the ledger plays one of them.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Default action — the built-in, per-signal behaviour the kernel runs when the process has said nothing. The default is not one behaviour but a five-item list of its own: terminate, core dump, stop, continue, ignore. Most numbers default to terminate; the stop and continue defaults belong to the 18/19 pair; and a few numbers default to ignore, which is the kernel shrugging.',
      'Catch — the process has installed a handler for this number. The kernel interrupts the normal flow, runs the handler, and resumes the flow when it returns. Catching is the cleanup chance: it is how a polite 15 becomes save the ledger, close the file, remove the lock, exit.',
      'Block — the process’s signal mask holds this number back. A blocked signal is not lost: it waits, pending, behind the mask, and is delivered when the mask opens. Blocking is a delay, and the kernel remembers the debt.',
      'Ignore — the kernel discards the number outright. Nothing runs and nothing waits; the signal arrives and leaves no trace in the process.',
    ],
  },
  {
    kind: 'para',
    text: 'Read the five default actions one line each, because the examinations list them and the field meets them. Terminate — the process is removed from the table; the common case, the one that gave kill(1) its name. Core dump — terminate and leave a written image of the process’s memory behind for the debugger; the after-action report of a crash. Stop — the process freezes exactly as SIGSTOP freezes it, holding everything, running nothing. Continue — the process resumes; the default that makes 18 the other half of the pair. Ignore — the kernel takes no action at all; for a few quiet numbers this is the default, the system noting the event and moving on.',
  },
  {
    kind: 'para',
    text: 'The distinction that examinations probe and real programs trip on: blocked is not ignored. A blocked SIGTERM is a held letter — the envelope sits behind the mask until the process unblocks it, and then it lands. An ignored SIGTERM is a letter torn up at the mailbox. The mask delays; the ignore deletes. Neither works against the two numbers that matter most when a process has gone wrong — and those two are the next entry in the census.',
  },
  {
    kind: 'para',
    text: 'The exceptions are 9 and 19. SIGKILL and SIGSTOP accept none of the three overrides — no handler, no mask, no ignore: the default action is the only answer each of them takes. The operating system keeps exactly two levers that userland cannot refuse, and it keeps them deliberately. It must always be able to end a process, because a runaway that has wedged its own handlers must still die. It must always be able to stop one, because job control needs a stop that cannot be argued with. Every other signal is, from the kernel’s point of view, a request the process may answer as it likes — but kill number 9 and stop number 19 are the manager’s retained authority: the last word and the handcuffs.',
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
    text: 'Why does catch exist at all? Because the two canonical handlers in the field are both acts of courtesy. The editor catches 2 so that Ctrl-C becomes a save prompt instead of an execution. The daemon catches 15 so that a shutdown request becomes an orderly save, close, log and exit — the cleanup-and-exit pattern. Catching turns a verdict into a conversation, and the whole etiquette of the kill walk rests on the fact that the polite numbers can be caught while the final ones cannot.',
  },
  {
    kind: 'para',
    text: 'With both censuses in hand — the numbers and the answers — the stage is set for the walk that uses them. The kill walk is this seat’s engine scene: one command line, one pid, and every branch of the disposition table on display in a single narration.',
  },
  { kind: 'heading', text: 'The Kill Walk' },
  {
    kind: 'para',
    text: 'First, the name, because the name lies a little. kill(1) — the command, whose manual page lives in section 1 — mostly does not kill. It delivers a message: kill takes a process id and, optionally, a signal number, and asks the kernel to deliver that signal to that process. The command earned its violent name from the common outcome: you send 15, the target has no handler, the default action for 15 is terminate, and the process dies. But send 15 to a process with a handler and kill has not killed anything — it has knocked on the door. The name describes the common case, not the mechanism, and the distinction is the whole etiquette of the walk.',
  },
  {
    kind: 'para',
    text: 'Our own narration, on a pid we invented for this book. The ledger daemon at pid 4321 keeps a log file and holds a handler for SIGTERM — the cleanup-and-exit pattern. You type kill -15 4321. Your shell runs kill — often as a builtin, otherwise through 8.1’s PATH resolution walk — and the command asks the kernel to deliver signal 15 to process 4321. The kernel looks up 4321’s disposition for that number, and there are exactly two possible worlds for it to find. The census names both before we walk them.',
  },
  {
    kind: 'para',
    text: 'World one: no handler is installed. The disposition is the default action, and the default for 15 is terminate — the kernel removes 4321 from the process table, and the process never runs another instruction. World two: the handler is installed. The kernel interrupts 4321 wherever it is — mid-write, mid-read, mid-sleep — and runs the handler. The handler saves the ledger, closes its file, removes its lock entry, writes a farewell to its log, and exits. The polite number exists precisely to buy that chance, which is why the field’s etiquette sends 15 first and gives the handler a beat to finish.',
  },
  {
    kind: 'para',
    text: 'Now the other command, same pid. kill -9 4321 walks the same first steps — same shell, same resolution, same request to the kernel: deliver signal 9 to 4321. And then the walk short-circuits, because there is nothing to look up. Signal 9 consults no handler and waits on no mask; the ignore disposition is not consulted either. The kernel removes the process. Nothing userland in 4321 ever runs again — no cleanup, no farewell, no half-finished handler. That is the power of the last word, and it is also its price.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The kill walk, narrated.',
    steps: [
      'Take pid 4321 — our ledger daemon, running normally in the process table, with a SIGTERM handler installed that saves state and exits.',
      'Now, you send kill -15 4321: the command asks the kernel to deliver signal 15, and the kernel checks 4321’s disposition for that number.',
      'So, a handler is installed — the kernel interrupts the daemon and runs it; the ledger is saved, the file closed, the lock removed, and the process exits on its own terms.',
      'Check the contrast: had there been no handler, the default action for 15 — terminate — would have removed the process without a word.',
      'Now, the daemon wedges — the handler itself never finishes — and you send kill -9 4321.',
      'So, signal 9 consults no handler and no mask; the kernel removes the process outright, mid-whatever-it-was-doing.',
      'Hence the etiquette: 15 is a request the process may answer; 9 is the verdict it cannot. Ask first; rule last.',
    ],
    answer: '15 buys the cleanup when a handler exists; 9 skips the question entirely.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cost of reaching for -9 first',
    text: 'A process killed with 9 gets no cleanup: half-written files, stale lock entries, unflushed logs, a ledger torn mid-line. The working etiquette — send 15, give the handler a beat, then send 9 only if the process is wedged — is not ceremony; it is the difference between a clean exit and a scene. Signal 9 exists for the broken case, and reaching for it first simply guarantees the broken case. Print kill -9 as your first move and every reader of the terminal log knows you skipped the conversation.',
  },
  {
    kind: 'para',
    text: 'Notice, before we leave the walk, what it never had: data. The signal carried a number — 15, or 9 — and the number was the entire message. Signals are magnificent for control and useless for content: you cannot send a log line, a byte, or a file’s worth of anything through them. When two processes need to exchange bytes rather than verdicts, the local IPC census takes over — three families, one of them already sitting under every pipeline you have ever typed.',
  },
  { kind: 'heading', text: 'The Local IPC Census' },
  {
    kind: 'para',
    text: 'The ground returns: chapter 2’s IPC families, now as userland craft. Local means one machine — no network stack, no addresses on the wire, just processes that can name each other through the kernel. The census is three families, and each is a contract with three clauses: direction, address, and ancestry — which way the bytes may flow, how the two ends find each other, and what relationship the two processes must already share.',
  },
  {
    kind: 'para',
    text: 'The pipe is the anonymous one-way byte stream. Anonymous is the load-bearing word: a pipe has no filename, no entry in the tree — it is a pair of file descriptors, a write end and a read end, wrapped around a kernel buffer of roughly 64-KB capacity. The ends are created before fork(2), which is the whole trick: a process makes the pipe, then forks, and both sides of the family inherit both ends; each side closes the end it does not use, and the wire is live. That is exactly what the shell does between two commands — the vertical bar is this constructor compressed to one keystroke. The physics are two-sided, and both sides block: a read on an empty buffer — with the write end still open — blocks, the reader sleeping in the kernel until bytes arrive; a write on a full buffer blocks, the writer sleeping until the reader drains. Blocking here is flow control for free: the ~64-KB buffer is a shock absorber between a fast producer and a slow consumer, and no byte is ever lost to the gap between their paces.',
  },
  {
    kind: 'figure',
    caption: 'The pipe: an anonymous one-way byte stream in a kernel buffer of ≈64-KB capacity. The writer’s stdout flows through the write end into the buffer and out the read end to the reader’s stdin; a read blocks when the buffer is empty, a write blocks when it is full — blocking is the flow control.',
    svg: os83PipeSvg(),
  },
  {
    kind: 'para',
    text: 'Put our own numbers on it, as the practice pole always does. A 4,096-byte file written into an empty pipe is a single pipe write: 4,096 bytes fit inside 64 KB the way a paragraph fits on a page. The write end never comes close to blocking, and the reader finds all 4,096 bytes waiting. A file tens of times larger would ride the shock absorber instead — the writer sleeping whenever the buffer fills, the reader’s pace governing the flow — and that ride is exactly the pipeline trace this seat closes with. The capacity is not a limit on how much can be sent; it is a limit on how much can be sent at once.',
  },
  {
    kind: 'para',
    text: 'The FIFO is a pipe with a filename. Created once — the classic tool for it is mkfifo — it appears as an entry in the filesystem, but the entry stores no bytes on any disk: it is a meeting point, opened like a file and routed like a call. Any process can open that path by name — no fork relationship, no common ancestor; one of them a daemon started at boot, the other a tool your shell runs hourly. One opens the path for writing, another opens it for reading, and once both ends are present the same kernel-buffer physics take over: one-way, blocking, ~64-KB. The move should feel familiar from lesson 8.2: an entry that looks like a file but routes elsewhere is the devices-as-files philosophy, extended from drivers to IPC. The /dev entries of 8.2 routed reads and writes to device drivers; the FIFO routes them to a pipe.',
  },
  {
    kind: 'para',
    text: 'One more honesty about the FIFO, because it trips the newcomer: the name persists, the bytes do not. The entry in the tree is a durable thing — you create it once, and it is still there tomorrow, ready for the next pair of strangers. But it is not a file of data: nothing is stored in it, and when both ends close, whatever was in flight is gone; the buffer was a pipe all along, not a place. The FIFO is a named doorway, not a named container — and remembering that saves you from the classic search for the bytes on the disk.',
  },
  {
    kind: 'para',
    text: 'The unix domain socket is the bidirectional family — the local branch of the socket API. These are the same socket calls you would use to talk across a network, but the address is a filesystem path: both directions on one channel, connection semantics, the client/server shape, all on one machine. When the conversation needs to be two-way — a request and its reply on one relationship — the socket family is the census answer; the pipe and the FIFO are one-way streets by construction, and no amount of politeness makes a one-way street two-way.',
  },
  {
    kind: 'para',
    text: 'And one-way is a feature, not a poverty. A one-way stream has a trivially honest contract: bytes in at one end, the same bytes out at the other, in order, once. There is no protocol to design, no handshake to botch, no way for the reader to talk back and confuse the writer. The three families are priced along exactly this line: the pipe gives you the simplest contract for related processes, the FIFO gives the same contract to strangers, and the unix domain socket hands you the full two-way machinery when the conversation genuinely needs it.',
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
    text: 'The census prices the choice. Related processes and a one-way stream — the pipe, wired by the shell’s bar. Unrelated processes and a one-way stream — the FIFO, met by path. Two directions, or a client and a server that must converse — the unix domain socket. Three families, three contracts, and the examinations ask the discriminating question every year: given the relation and the direction, which family serves.',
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
