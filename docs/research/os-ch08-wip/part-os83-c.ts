import type { Block } from '../../../src/data/library/types'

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
        .map((l, j) => `<text x="${cx}" y="${166 + j * 14}" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>${l}</text>`)
        .join('\n  ')
      return `<rect x="${x}" y="132" width="172" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="${cx}" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo} ${F}>${s.t}</text>
  ${lines}`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 336" role="img" aria-label="The pipeline trace of cat data.txt piped to grep -c word. Top row: cat data.txt reads 4,096 bytes and sends stdout to the write end; the pipe carries 1 write of 4,096 bytes, which fits the about-64-kilobyte capacity; grep -c word counts 7 matching lines, reads stdin from the read end, prints 7 and exits 0. Four construction steps: the shell creates the pipe first so both ends live in the shell; forks and wires one child’s stdout to the write end and execs cat; forks again and wires the other child’s stdin to the read end and execs grep; then closes its own copies of both ends and waits. The exit status strip: cat exits 0 and grep exits 0 — the pipeline reports the LAST command’s status, 0; the first command’s fate never reaches the reported number. Priced: 1 pipe, 2 forks, 2 execs, 1 pipe write of 4,096 bytes, 7 matches printed, status 0." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE PIPELINE TRACE — cat data.txt | grep -c word</text>

  <rect x="24" y="52" width="190" height="64" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="119" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>cat data.txt</text>
  <text x="119" y="92" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>reads 4,096 bytes</text>
  <text x="119" y="110" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>stdout → the write end</text>

  <line x1="214" y1="84" x2="224" y2="84" stroke="#ea580c" stroke-width="1.8"/>
  <polygon points="224,79 224,89 232,84" fill="#ea580c"/>

  <rect x="234" y="60" width="150" height="48" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="309" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>the pipe</text>
  <text x="309" y="96" text-anchor="middle" font-size="10" fill="#166534" ${F}>1 write · 4,096 fits ≈ 64 KB</text>

  <line x1="384" y1="84" x2="394" y2="84" stroke="#ea580c" stroke-width="1.8"/>
  <polygon points="394,79 394,89 402,84" fill="#ea580c"/>

  <rect x="404" y="52" width="190" height="64" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="499" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>grep -c word</text>
  <text x="499" y="92" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>counts 7 matching lines</text>
  <text x="499" y="110" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>stdin ← the read end</text>

  <line x1="594" y1="84" x2="604" y2="84" stroke="#ea580c" stroke-width="1.8"/>
  <polygon points="604,79 604,89 612,84" fill="#ea580c"/>

  <rect x="622" y="60" width="114" height="48" rx="8" fill="#16a34a"/>
  <text x="679" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>prints 7</text>
  <text x="679" y="96" text-anchor="middle" font-size="10.5" fill="#ffffff" ${F}>exits 0</text>

  ${stepSvg}

  <rect x="24" y="236" width="712" height="56" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="1.4"/>
  <text x="380" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>the exit status: cat exits 0 · grep exits 0 — the pipeline reports the LAST command’s: 0</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#dc2626" ${F}>the shell honesty: the first command’s fate never reaches the reported number — the last command speaks</text>

  <text x="380" y="318" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>priced: 1 pipe · 2 forks · 2 execs · 1 pipe write of 4,096 bytes · 7 matches printed · status 0</text>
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
      const markFill = r.ok ? '#16a34a' : '#dc2626'
      return `<rect x="24" y="${y}" width="700" height="44" fill="${r.ok ? '#fef3c7' : '#ffedd5'}"/>
  <text x="124" y="${base}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${r.ok ? '#166534' : '#dc2626'}" ${halo} ${F}>${r.sig}</text>
  <text x="324" y="${base}" text-anchor="middle" font-size="11" fill="#166534" ${F}>${r.def}</text>
  <text x="474" y="${base}" text-anchor="middle" font-size="13" font-weight="700" fill="${markFill}" ${F}>${mark}</text>
  <text x="574" y="${base}" text-anchor="middle" font-size="13" font-weight="700" fill="${markFill}" ${F}>${mark}</text>
  <text x="674" y="${base}" text-anchor="middle" font-size="13" font-weight="700" fill="${markFill}" ${F}>${mark}</text>
  <line x1="24" y1="${y}" x2="724" y2="${y}" stroke="#fcd34d" stroke-width="1"/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 384" role="img" aria-label="The disposition census as a matrix. Columns: signal, default action, catch, block, ignore. Rows: 2 SIGINT, default terminate, catch yes, block yes, ignore yes. 15 SIGTERM, default terminate, yes yes yes. 18 SIGCONT, default continue, yes yes yes. 9 SIGKILL, default terminate, catch no, block no, ignore no. 19 SIGSTOP, default stop, no no no. The two exception rows are tinted. Notes: the two exceptions, SIGKILL and SIGSTOP, take none of it — the default action is their only answer. Blocked is not ignored — a blocked signal waits, pending, behind the mask; an ignored one is discarded. Default actions across the census: terminate, core dump, stop, continue, ignore." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE DISPOSITION CENSUS — WHAT A PROCESS MAY ANSWER</text>

  <rect x="24" y="52" width="700" height="32" fill="#16a34a"/>
  <text x="124" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>signal</text>
  <text x="324" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>default action</text>
  <text x="474" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>catch</text>
  <text x="574" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>block</text>
  <text x="674" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>ignore</text>

  ${rowSvg}
  <line x1="24" y1="304" x2="724" y2="304" stroke="#fcd34d" stroke-width="1"/>

  <text x="380" y="328" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626" ${halo} ${F}>the two exceptions — SIGKILL and SIGSTOP take none of it: the default is their only answer</text>
  <text x="380" y="348" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>blocked ≠ ignored — a blocked signal waits, pending, behind the mask; an ignored one is discarded</text>
  <text x="380" y="368" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>default actions across the census: terminate · core dump · stop · continue · ignore</text>
</svg>`
}

function os83FifoCompareSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const panels: { x: number; head: string; headFill: string; lines: string[]; chip: string; chipEdge: string; chipInk: string; foot: string }[] = [
    {
      x: 24,
      head: 'the pipe',
      headFill: '#16a34a',
      lines: ['anonymous — no filename', 'one-way byte stream', 'lives in a kernel buffer', 'capacity ≈ 64 KB', 'read blocks when empty', 'write blocks when full', 'ends inherited through fork', 'wired by the shell’s |'],
      chip: 'the shell default',
      chipEdge: '#ea580c',
      chipInk: '#ea580c',
      foot: 'reach: one fork family',
    },
    {
      x: 268,
      head: 'the FIFO',
      headFill: '#d97706',
      lines: ['a pipe with a filename', 'one-way byte stream', 'same kernel-buffer physics', 'created once, opened by path', 'unrelated processes meet', 'one opens to write, one to read', 'an entry that stores no disk bytes', '8.2’s device-file move, reused'],
      chip: 'the named meeting point',
      chipEdge: '#16a34a',
      chipInk: '#166534',
      foot: 'reach: any process, by path',
    },
    {
      x: 512,
      head: 'the unix domain socket',
      headFill: '#0d9488',
      lines: ['bidirectional — both ways', 'the local family of the socket API', 'the same calls as the network', 'a filesystem path as address', 'connection semantics', 'the client/server shape', 'two-way talk, in order', 'the heavyweight of the three'],
      chip: 'when both sides speak',
      chipEdge: '#0f766e',
      chipInk: '#0f766e',
      foot: 'reach: any process, two ways',
    },
  ]
  const panelSvg = panels
    .map((p) => {
      const cx = p.x + 112
      const lines = p.lines
        .map((l, j) => `<text x="${cx}" y="${100 + j * 16}" text-anchor="middle" font-size="10.5" fill="#166534" ${halo} ${F}>${l}</text>`)
        .join('\n  ')
      return `<rect x="${p.x}" y="52" width="224" height="256" rx="10" fill="#fef3c7" stroke="${p.headFill === '#d97706' ? '#d97706' : p.headFill}" stroke-width="1.6"/>
  <rect x="${p.x}" y="52" width="224" height="30" rx="10" fill="${p.headFill}"/>
  <text x="${cx}" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>${p.head}</text>
  ${lines}
  <rect x="${p.x + 12}" y="228" width="200" height="24" rx="6" fill="#ffedd5" stroke="${p.chipEdge}" stroke-width="1.2"/>
  <text x="${cx}" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="${p.chipInk}" ${F}>${p.chip}</text>
  <text x="${cx}" y="280" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>${p.foot}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 384" role="img" aria-label="The local IPC census as three contracts. The pipe: anonymous with no filename, one-way byte stream, lives in a kernel buffer, capacity about 64 kilobytes, read blocks when empty, write blocks when full, ends inherited through fork, wired by the shell’s vertical bar — the shell default, reach one fork family. The FIFO: a pipe with a filename, one-way byte stream, same kernel-buffer physics, created once and opened by path, unrelated processes meet, one opens to write and one to read, an entry that stores no disk bytes, 8.2’s device-file move reused — the named meeting point, reach any process by path. The unix domain socket: bidirectional both ways, the local family of the socket API, the same calls as the network, a filesystem path as address, connection semantics, the client/server shape, two-way talk in order, the heavyweight of the three — when both sides speak, reach any process two ways. Bottom: the choice walk — related and one-way, the pipe; unrelated and one-way, the FIFO; two directions or a client/server shape, the unix domain socket." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE LOCAL IPC CENSUS — THREE FAMILIES, THREE CONTRACTS</text>
  ${panelSvg}
  <rect x="24" y="326" width="712" height="42" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="380" y="344" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the choice walk: related and one-way → the pipe · unrelated and one-way → the FIFO</text>
  <text x="380" y="360" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>two directions or a client/server shape → the unix domain socket</text>
</svg>`
}

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The Pipeline Trace — and the Honest Exit' },
  {
    kind: 'para',
    text: 'One line of shell, four moving pieces, and every census of this seat on display at once: cat data.txt | grep -c word. The pipeline is 8.1’s REPL census done twice with a wire in between — and it is worth walking so slowly that nothing is left to folklore. The shell does not run cat and then run grep; it builds a small machine, and the machine runs itself. The construction has an order, the order has a reason, and the reason is the inheritance trick from the IPC census: the pipe must exist before the forks, or there would be nothing to inherit.',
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
    note: 'Our own pseudocode for the construction every vertical bar performs. The wiring order — pipe first, then forks — is what makes the ends inheritable; the shell closing its own copies is what makes the accounting honest.',
  },
  {
    kind: 'para',
    text: 'Now the run, priced with our own numbers. cat opens data.txt — 4,096 bytes — and writes them into the pipe. One pipe write: the 4,096 bytes flow into the kernel buffer and sit there, comfortably inside the ≈64-KB capacity; the write end never comes close to blocking. Downstream, grep reads the stream from its standard input — the pipe’s read end — counts 7 lines matching word, prints 7 to its own stdout, which is your terminal, and exits 0. Upstream, cat meets the end of data.txt, closes, and exits 0 as well. Both children ran simultaneously the whole time — the kernel scheduled them as it schedules any two processes, and the pipe, not the shell, synchronised them.',
  },
  {
    kind: 'para',
    text: 'And the status? The shell honesty: a pipeline’s exit status is the LAST command’s. The reported number is grep’s 0 — not cat’s 0, not a sum, not the byte count. The rule has a sharp edge worth seeing before you rely on it: the first command’s fate does not reach the reported status. If cat had stumbled — a missing file, a permissions wall — the pipeline would still report the last command’s number, and success would be grep’s to define. When a pipeline’s output looks wrong, the rule tells you where to look first: the early stages, whose failures the reported status never carries.',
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
    text: 'Step back and the whole seat is one idea wearing three costumes: the kernel manages processes, and everything you typed was a request to the manager. The process view confirms it live, with the tools of the process chapter: ps lists the processes in a snapshot, top refreshes every second and floats the busy ones to the top, and strace prints the system calls a process makes — for a pipeline child you would watch the exec into the binary, the reads from the file, the writes into the pipe, and the exit. The census you now hold is what those tools display underneath: signals as the dispositions each pid carries, pipes as kernel buffers between the pids.',
  },
  {
    kind: 'para',
    text: 'The pole flips next. Lesson 8.4 crosses to Windows, where the same manager problems — ending a runaway, connecting two programs, suspending work — are priced in a different dress: a registry instead of scattered text files, handles and messages instead of file descriptors and signals. Hold the Unix side honestly as you cross: five numbers, four dispositions, two exceptions, three IPC families — small tools, one-way wires, and a last word the system keeps for itself.',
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
    text: 'The pinned marks of this seat: the signal census — 2 the Ctrl-C interrupt, 9 the uncatchable kill, 15 the polite default of kill(1), 18/19 the resume/stop pair with Ctrl-Z as the catchable SIGTSTP cousin; the disposition census — default action, catch, block, ignore, refused to 9 and 19; the pipe physics — one-way, ≈64-KB capacity, reads block when empty, writes block when full; and the pipeline rule — the exit status is the LAST command’s. Each is a repeat mark on the operating-system papers this syllabus feeds. Price them cold before you check yourself.',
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
        explain: 'Ctrl-C is the terminal’s ask: it delivers signal 2, SIGINT, the interrupt — and SIGINT is catchable, which is how an editor can turn Ctrl-C into a save-your-work prompt instead of death. Option 0 confuses the ask with the last word: 9 is what kill -9 sends, and it is the one signal no handler ever sees. Option 2 has the polite spirit but the wrong number and a false restriction — 15 is the default of kill(1), any sender may deliver it, and a handler can be installed for it all the same. Option 3 names the stop half of the 18/19 pair: SIGSTOP cannot be caught, but Ctrl-C sends nothing of the sort — the stop request is Ctrl-Z, and it sends the catchable cousin SIGTSTP. Option 4 is the resume half: SIGCONT continues a stopped process; it does not interrupt a running one.',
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
        explain: 'Signal 9, SIGKILL, is the uncatchable kill — the operating system’s last word: no handler is consulted, no mask can hold it, no ignore disposes of it; the kernel removes the process, and nothing userland in it runs again. Option 1 is the walk for kill -15 4321: the polite default delivers 15, the handler gets its cleanup chance, and the process exits on its own terms. Option 2 describes blocking, which is real behaviour for catchable signals — a blocked signal waits, pending, behind the mask — but 9 is one of the two exceptions that take none of it. Option 3 invents a conversion: 9 and 15 are different signals with different powers, and the kernel delivers exactly the number you name. Option 4 describes 19, SIGSTOP — the other exception, the stop half of the pair; a kill -9 does not freeze, it removes.',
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
        explain: 'A read on an empty pipe blocks: with the write end still open, an empty buffer is a promise of bytes rather than an end of them, so the reader sleeps in the kernel until the writer delivers. Option 0 names a different situation — end-of-file is the answer for a pipe whose write end has been closed, not for one that is merely, momentarily empty. Option 1 invents a rewind: a pipe is a first-in-first-out byte stream — bytes leave once and never return. Option 3 confuses blocking with signalling: SIGSTOP is a signal a process can be delivered, not something a pipe does; the pipe never signals its reader, it only puts it to sleep. Option 4 invents an error condition — an empty pipe with the write end open is not a failure; it is a wait.',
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
        explain: 'The shell honesty: a pipeline’s exit status is the LAST command’s — the reported number is grep’s 0. Option 0 reverses the rule: cat’s status is precisely the one the default report does not carry. Option 1 confuses what grep printed with how it exited — the 7 went to its stdout as output, while the exit status is a separate small integer the shell collects, and grep exited 0 having found its matches. Option 2 makes the same confusion with the byte count: the 4,096 bytes were data flowing through the kernel buffer, not a report. Option 3 invents an arithmetic the shell never performs — statuses are reported, never summed.',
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
        explain: 'The FIFO is the named pipe: a filename in the tree that unrelated processes open by path — one for writing, one for reading — with the kernel-buffer physics of a pipe behind it. Option 0 fails on ancestry: an anonymous pipe has no name; its two ends exist only where fork handed them down, so two strangers cannot discover each other’s end. Option 1 would work but buys the wrong contract: a unix domain socket is bidirectional — the local family of the socket API — bringing both directions and connection semantics to a job that asked for one stream only. Option 2 carries no bytes at all: a signal is a numbered interrupt, magnificent for control and useless for content. Option 4 can hold bytes, but a regular file is not a stream — no blocking when the reader is ahead, no flow control, and the two processes must invent their own protocol for where the data ends.',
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
