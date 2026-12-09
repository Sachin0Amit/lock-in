import type { Block } from '../../../src/data/library/types'

// ==================== seat 10.3, part b — the migration trio, the five design issues, the ladder ====================
// Figure builders: THE MIGRATION TRIO (data · computation · process crossing the wire, with the
// transfer-time rule and the driver census) and THE FIVE-NINES LADDER (the four rungs priced
// against 525,600 minutes a year, one decade per rung, the 1,000× bracket). Both used in this part.

function os103MigrationSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const wtext = (x: number, y: number, t: string, size: number, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="#ffffff" ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 560" role="img" aria-label="The migration trio: site A — the user’s machine, running the manager this book built — on the left, and site B — where the big file lives, a peer with its own manager, memory and clock — on the right. Lane 1, data migration: the bytes themselves cross from B to A, whole file or portions on demand, with modified parts shipped back. Lane 2, computation migration: the request crosses from A to B — an RPC, or a message that spawns process Q beside the data — and small results cross back. Lane 3, process migration: the runner itself crosses, the whole process, PCB and all. The rule band: when transferring the data costs more than executing it remotely, move the computation, not the data. The driver band: the network OS makes the user drive the crossing (ssh, FTP/scp, Dropbox/Google Drive); the distributed OS drives it under the hood." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE MIGRATION TRIO — THREE WAYS WORK CROSSES THE WIRE</text>

  <!-- site A -->
  <rect x="24" y="52" width="200" height="340" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(124, 74, 'SITE A — the user’s machine', 10.5, '#166534', '700')}
  <rect x="44" y="84" width="160" height="26" rx="5" fill="#16a34a"/>
  ${wtext(124, 101, 'the manager at A', 10)}
  <rect x="44" y="126" width="160" height="40" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 143, 'the copy lands here —', 9.5, '#166534')}
  ${dtext(124, 157, 'accesses turn local', 9.5, '#166534')}
  <rect x="44" y="182" width="160" height="40" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 199, 'process P at A', 9.5, '#166534', '700')}
  ${dtext(124, 213, 'wants a summary', 9.5, '#166534')}
  <rect x="44" y="250" width="160" height="40" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 267, 'process P, packed', 9.5, '#166534', '700')}
  ${dtext(124, 281, 'to move if it must', 9.5, '#166534')}
  ${dtext(124, 318, 'the whole book, one manager:', 9.5, '#0f766e')}
  ${dtext(124, 332, 'chapters 1–9 on one machine', 9.5, '#0f766e')}

  <!-- site B -->
  <rect x="536" y="52" width="200" height="340" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(636, 74, 'SITE B — where the data lives', 10.5, '#166534', '700')}
  <rect x="556" y="84" width="160" height="26" rx="5" fill="#16a34a"/>
  ${wtext(636, 101, 'the manager at B', 10)}
  <rect x="556" y="126" width="160" height="40" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 143, 'the big file lives here', 9.5, '#166534')}
  ${dtext(636, 157, '(portions on demand)', 9.5, '#166534')}
  <rect x="556" y="182" width="160" height="40" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 199, 'process Q, spawned at B', 9.5, '#166534', '700')}
  ${dtext(636, 213, 'runs beside the data', 9.5, '#166534')}
  <rect x="556" y="250" width="160" height="40" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 267, 'B receives the whole', 9.5, '#166534')}
  ${dtext(636, 281, 'process — PCB and all', 9.5, '#166534')}
  ${dtext(636, 318, 'a peer with its own manager,', 9.5, '#0f766e')}
  ${dtext(636, 332, 'memory and clock', 9.5, '#0f766e')}

  <!-- lane 1: data migration -->
  ${dtext(380, 134, '1 · DATA MIGRATION', 10.5, '#0f766e', '700')}
  <line x1="532" y1="152" x2="232" y2="152" stroke="#ea580c" stroke-width="2"/>
  ${head(232, 152, -1, 0, '#ea580c')}
  ${dtext(380, 170, 'the bytes themselves cross', 9.5, '#166534')}

  <!-- lane 2: computation migration -->
  ${dtext(380, 190, '2 · COMPUTATION MIGRATION', 10.5, '#0f766e', '700')}
  <line x1="228" y1="206" x2="532" y2="206" stroke="#ea580c" stroke-width="2"/>
  ${head(532, 206, 1, 0, '#ea580c')}
  <line x1="532" y1="220" x2="228" y2="220" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
  ${head(228, 220, -1, 0, '#d97706')}
  ${dtext(380, 238, 'the request crosses; small results return', 9.5, '#166534')}

  <!-- lane 3: process migration -->
  ${dtext(380, 258, '3 · PROCESS MIGRATION', 10.5, '#0f766e', '700')}
  <line x1="228" y1="276" x2="532" y2="276" stroke="#ea580c" stroke-width="2"/>
  ${head(532, 276, 1, 0, '#ea580c')}
  ${dtext(380, 294, 'the whole process crosses the wire', 9.5, '#166534')}

  <!-- the transfer-time rule -->
  <rect x="24" y="404" width="712" height="52" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  ${dtext(380, 426, 'THE RULE — when transferring the data costs more than executing it remotely,', 10.5, '#0f766e', '700')}
  ${dtext(380, 444, 'move the computation, not the data — send the request, not the bytes', 10.5, '#166534')}

  <!-- who drives the crossing -->
  <rect x="24" y="468" width="712" height="64" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  ${dtext(380, 490, 'WHO DRIVES — network OS: the user drives the crossing (ssh · FTP/scp · Dropbox/Google Drive)', 10.5, '#ea580c', '700')}
  ${dtext(380, 508, 'distributed OS: the system drives it — remote resources reached the same way as local ones', 10, '#166534')}
  ${dtext(380, 524, 'the trio: data migration · computation migration · process migration — any combination', 10, '#166534')}
</svg>`
}

function os103NinesLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400', anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  const rungs: { pct: string; barW: number; minutes: string; human: string }[] = [
    { pct: '99% · two nines', barW: 484, minutes: '5,256 minutes', human: '= 3.65 DAYS' },
    { pct: '99.9% · three nines', barW: 374, minutes: '525.6 minutes', human: '= 8.76 hours' },
    { pct: '99.99% · four nines', barW: 264, minutes: '52.56 minutes', human: '= under an hour' },
    { pct: '99.999% · five nines', barW: 154, minutes: '5.256 minutes', human: '= about five minutes' },
  ]
  const bars = rungs
    .map((r, i) => {
      const y0 = 58 + i * 70
      const top = i < 3
      return `<rect x="150" y="${y0}" width="${r.barW}" height="36" fill="${top ? '#fef3c7' : '#ffedd5'}" stroke="${top ? '#16a34a' : '#ea580c'}" stroke-width="${top ? 1.4 : 2}"/>
  ${dtext(140, y0 + 22, r.pct, 11, '#166534', '700', 'end')}
  ${dtext(162, y0 + 22, r.minutes, 11, '#166534', '700', 'start')}
  ${dtext(150 + r.barW + 10, y0 + 22, r.human, 10.5, '#ea580c', '700', 'start')}`
    })
    .join('\n  ')
  const dividers = [0, 1, 2]
    .map(i => {
      const yTop = 58 + i * 70 + 36
      const yBot = 58 + (i + 1) * 70 - 5
      const yMid = (yTop + yBot) / 2 + 4
      return `<line x1="155" y1="${yTop + 3}" x2="155" y2="${yBot - 6}" stroke="#d97706" stroke-width="1.6"/>
  ${head(155, yBot, 0, 1, '#d97706')}
  ${dtext(166, yMid, '÷ 10', 10, '#d97706', '700', 'start')}`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 438" role="img" aria-label="The five-nines ladder: four rungs priced against 525,600 minutes a year, bar length one decade per rung. Two nines, 99%: 5,256 minutes = 3.65 days down a year. Three nines, 99.9%: 525.6 minutes = 8.76 hours. Four nines, 99.99%: 52.56 minutes, under an hour. Five nines, 99.999%: 5.256 minutes, about five minutes — the highlighted top rung. Each ÷10 divider marks one decade, and the bracket spans the 1,000× difference from two nines to five. The lower band prices the arithmetic: a year holds 525,600 minutes (365 × 24 × 60); downtime = 525,600 × the leftover; each added nine divides the downtime by ten." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE FIVE-NINES LADDER — DOWNTIME PRICED AT 525,600 MINUTES A YEAR</text>
  ${bars}
  ${dividers}
  <path d="M 712 58 L 724 58 L 724 304 L 712 304" fill="none" stroke="#ea580c" stroke-width="1.8"/>
  ${dtext(700, 176, '1,000×', 12, '#ea580c', '700', 'end')}
  ${dtext(700, 194, 'three decades', 9.5, '#166534', '400', 'end')}
  ${dtext(380, 330, 'bar length = decades of downtime (logarithmic rungs — each rung one full decade lower)', 9.5, '#0f766e')}
  <rect x="24" y="342" width="712" height="72" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  ${dtext(380, 366, 'THE ARITHMETIC — a year holds 525,600 minutes: 365 × 24 × 60', 11, '#ea580c', '700')}
  ${dtext(380, 386, 'downtime = 525,600 × the leftover: 1% → 5,256 · 0.1% → 525.6 · 0.01% → 52.56 · 0.001% → 5.256', 10, '#166534')}
  ${dtext(380, 404, 'each added nine divides the downtime by 10 — two nines to five: 10 × 10 × 10 = the 1,000× span', 10, '#166534')}
</svg>`
}

export const blocks103b: Block[] = [
  { kind: 'heading', text: 'Crossing the Wire: the Migration Trio' },
  {
    kind: 'para',
    text: 'An operating system meets the network in one of two postures, and the census names them both. A network operating system provides an environment in which users can access remote resources — the resource-sharing advantage, made real — but the access is driven BY THE USER: you reach a remote machine by logging in to it, or you bring its data to you by transferring it across. The posture deserves a moment of respect, because it is the posture of every machine you own: all general-purpose operating systems in use today are network operating systems, and even the embedded ones in phones are. It is the simpler posture to implement — each machine keeps its own identity, its own files, its own users — and the harder one to live in, for reasons this section will price precisely.',
  },
  {
    kind: 'para',
    text: 'The first doorway is remote login, and the Internet’s facility for it is ssh. You issue the name of a far machine; an encrypted connection forms between yours and it; the networking software then builds a transparent, bidirectional link — your keystrokes travel to a process on the remote machine, and that process’s output travels back to your screen. The remote process asks you to prove yourself, and then acts as your proxy: you compute on the far machine exactly as any local user of that machine would. Notice what did not happen, though: your files did not follow you, your environment did not follow you. YOU crossed, and only you.',
  },
  {
    kind: 'para',
    text: 'The second doorway is remote file transfer. Each machine maintains its own local file system, and if you want a file that lives on another one, the file must be copied explicitly from there to here — the Internet’s tools are FTP and its more private, encrypted cousins such as sftp and scp. The exchange is one-directional and individual: one user, one file, one command; another pair wanting the opposite transfer must issue their own. The third doorway is cloud storage, and you know its names — Dropbox and Google Drive, the bank’s own named examples: upload files to a cloud server, download them to the local machine, share them with other users through a web link, all through a graphical interface. The doorways multiply; the posture never changes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The paradigm-change problem',
    text: 'Notice what all three doorways demand of the person walking through them: a change of paradigms. FTP requires a command set entirely different from the normal operating-system commands. ssh requires the user to know the appropriate commands on the REMOTE system — a laptop user who lands on a UNIX machine must speak UNIX for the duration of the session. Cloud storage requires logging in through a browser or a native application and then learning its graphical commands for upload, download and share. Users would find it more convenient not to be required to change paradigms at all — and that convenience, stated as a design brief, IS the distributed operating system: access remote resources the same way you access local ones, with the system — not the user — driving the crossing.',
  },
  {
    kind: 'para',
    text: 'So here is the second posture. In a distributed operating system, users access remote resources in the same way they access local resources, and the migration of data and processes from one site to another is under the operating system’s control. Depending on the goals of the system, it can implement three kinds of migration — data migration, computation migration, and process migration — or any combination of the three. The trio is the census’s own naming, and it is the named line at the boundary between this course and the networking course. Walk all three slowly; the figure holds them side by side.',
  },
  {
    kind: 'figure',
    caption: 'The migration trio. Site A — the user’s machine, running the manager this book built — on the left; site B — where the big file lives, a peer with its own manager, memory and clock — on the right. Lane 1, data migration: the bytes themselves cross, whole file or portions on demand, with modified parts shipped back. Lane 2, computation migration: the request crosses (an RPC, or a message that spawns process Q beside the data) and small results return. Lane 3, process migration: the runner itself crosses — the whole process, PCB and all. The rule band prices the choice: when transferring the data costs more than executing it remotely, move the computation, not the data; the driver band names who steers — the network OS makes the user drive (ssh · FTP/scp · Dropbox/Google Drive), the distributed OS drives under the hood.',
    svg: os103MigrationSvg(),
  },
  {
    kind: 'para',
    text: 'Data migration is the bytes themselves crossing. Suppose a user on site A wants data — a file, say — that resides at site B; the system can transfer it by one of two basic methods. The first transfers the entire file to site A: from that point on, all access is local, and when the user is done, a copy of the file (if it was modified) is sent back to site B. The cost profile is brutal — even if only a modest change was made to a large file, all the data must travel — and the whole-file method has in fact been tried at scale and found too inefficient; it is, if you like, an automated file-transfer desk. The second method transfers to site A only those portions of the file needed for the immediate task, ships another portion when another is required, and sends back only the parts that were modified. That is demand paging — chapter 6’s engine, with the wire as the disk and your access pattern as the working set — and most modern distributed systems take this road. Either way, data migration is more than the mere transfer: if the two sites represent characters or integers differently, the system must also perform data translations, because bytes that arrive unreadable have not arrived.',
  },
  {
    kind: 'para',
    text: 'Computation migration turns the arrow around: rather than moving the data to the computation, move the computation to the data. The canonical job needs a summary of various large files that reside at different sites, and it is more efficient to access the files where they live and return the small results to the site that initiated the work. The census states the rule plainly: if the time to transfer the data is longer than the time to execute the remote command, the remote command should be used. The machinery comes in two flavors, both old friends by now. A remote procedure call: process P invokes a predefined procedure at the far site, the procedure executes appropriately, and the results return to P — chapter 2’s RPC kit gone wide. Or a message: process P sends word to site A, and the operating system there creates a new process Q whose function is to carry out the designated task, with Q sending the needed result back through the message system when it finishes — and P may execute concurrently with Q, even with helpers running on several sites at once. Nothing forbids chaining, either: one RPC might invoke another RPC, and Q might send messages that spawn further processes at further sites still.',
  },
  {
    kind: 'para',
    text: 'Process migration is the logical extension: the process itself, submitted at one site, is not always executed at the site where it was initiated — the entire process, or parts of it, may run at different sites. The census names the reasons a shop pays for that. Load balancing: the processes, or subprocesses, are distributed across the sites to even the workload — the fleet-wide scheduler again. Computation speedup: a single process divided into subprocesses that run concurrently on different sites cuts the total turnaround time. Hardware preference: the process has characteristics that suit a specialized processor — matrix inversion belongs on a GPU — rather than a general microprocessor. Software preference: the process requires software available at only one particular site, and the software cannot move, or it is less expensive to move the process. Data access: when the data are numerous, it is more efficient to run the process remotely, beside the large database, than to transfer all the data and run locally — the transfer-time rule, worn by a process. Two complementary techniques move the work: the system can hide the migration from the user entirely, the usual choice for load balancing and speedup among homogeneous systems, or the user can be allowed — or required — to specify how the process migrates, the usual choice when a hardware or software preference is the reason for the trip.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the migration.',
    steps: [
      'Take the job: process P at site A must summarize three large files, and the files live at sites B, C and D — moving all of them to A means every byte crosses the wire just so A can keep a few summary lines.',
      'So, price the first option, data migration: three large transfers cross the wire, and even the portion method ships real bytes for a job whose outputs are small — this is the whole-file trade the Andrew file system found too inefficient, softened but not solved.',
      'Now, price the second, computation migration: send one small request to each site — an RPC to a predefined routine, or a message that spawns a helper process Q beside the data — and each summary crosses back as a small result; the census’s rule fires directly: when the time to transfer the data exceeds the time to execute the remote command, use the remote command.',
      'Check the third, process migration: it would move P itself — justified by load balancing, computation speedup, hardware preference, software preference or data access — but this job needs none of the five reasons; P runs fine at home if the summaries come to it.',
      'Hence the trio in action, each crossing the same wire differently: data migration moves the bytes, computation migration moves the request, process migration moves the runner — and for this job the pick is computation migration, three requests out, three small results back.',
    ],
  },
  {
    kind: 'para',
    text: 'One more walk before the design issues, because the world wide web is the trio running in public. Between a web server and a web client there is data migration — the server’s files stream down to the client, which is the server doing the transferring for you. There is computation migration — a web client can trigger a database operation on the web server, the work happening where the data lives. And there is even a form of process migration — code sent from the server to the client, to be executed there in the browser. A network operating system provides most of these features; a distributed operating system makes them seamless and easily accessible — and that seamlessness, says the census, is a fair share of the reason the web grew as hugely as it did.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'network operating system', def: 'an OS whose users reach remote resources by driving the crossing themselves — remote login (ssh), remote file transfer (FTP/scp), cloud storage (Dropbox, Google Drive).' },
      { term: 'distributed operating system', def: 'an OS under which users access remote resources in the same way as local ones — the migration is the system’s business, not the user’s.' },
      { term: 'data migration', def: 'the data crosses the wire — the whole file, or only the portions needed, with modified parts shipped back; translations ride along when the sites differ.' },
      { term: 'computation migration', def: 'the computation crosses instead — an RPC to a far routine, or a message that spawns a helper process at the data’s side; small results return.' },
      { term: 'process migration', def: 'the process itself crosses — the entire process, or parts of it, executing at another site, for any of five named reasons.' },
      { term: 'the transfer-time rule', def: 'if the time to transfer the data is longer than the time to execute the remote command, the remote command should be used.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the migration trio is a named line',
    text: 'At the boundary between the operating-system course and the networking course, the trio is named ground: data migration, computation migration, process migration — and the classic examination form is the scenario match. A large file and a small result: computation migration, by the transfer-time rule. A process that needs the GPU at site B: process migration, hardware preference. A user copying a file home from the server: data migration — and note who steers: under a network OS the USER drives the crossing, under a distributed OS the SYSTEM does. Every option that quietly swaps the driver is testing the second distinction, not the first.',
  },
  { kind: 'heading', text: 'The Five Design Issues' },
  {
    kind: 'para',
    text: 'Whether the system or the user drives the crossing, the designer inherits five problems, and the census of five is banked and named: failure detection, reconfiguration, recovery from failure, transparency, and scalability. The first three are one story told in three acts — robustness, the system withstanding its failures — and the last two are the standing goals the finished system is judged against. Take them in order, and take the first three as a cycle: a distributed system that can detect, reconfigure and recover is a system that treats failure as weather rather than as catastrophe.',
  },
  {
    kind: 'para',
    text: 'Act one: detection. A distributed system may suffer various kinds of hardware failure — the failure of a link, a host, or a site, and the loss of a message are the common kinds — and here is the brutal constraint that shapes everything downstream: in an environment with no shared memory, we generally cannot differentiate among link failure, site failure, host failure and message loss. We can usually detect that ONE of these failures has occurred; we cannot tell which. The instrument is the heartbeat. Sites with a direct link between them send each other an I-am-up message at fixed intervals; a site that stops hearing can wait another period, or send an Are-you-up? probe, and repeat the procedure. The cleverest move is the detour — send the Are-you-up? by another route, and if the answer comes back, the distant site is alive and the DIRECT LINK is what died. But if the time-out expires on every route, the only safe sentence remains: some type of failure has occurred. Detection, at its ceiling, learns THAT — never WHICH.',
  },
  {
    kind: 'algorithm',
    title: 'The heartbeat — failure detection with no shared memory',
    lines: [
      { code: 'sites A and B exchange I-am-up messages at fixed intervals', note: 'the heartbeat — the only window one node has on another' },
      { code: 'A misses B’s beat → wait one more period, or send Are-you-up?', note: 'one silence is evidence of nothing; the probe is the second witness' },
      { code: 'no reply within the time-out → conclude: SOME failure occurred', note: 'site down, link down, or message lost — the census cannot say which' },
      { code: 'send Are-you-up? again, by another route if one exists', note: 'a positive reply by the detour means B is up — the direct LINK failed' },
      { code: 'still nothing → the one safe sentence: something has failed', note: 'the detection ceiling — naming the failed piece is reconfiguration’s work' },
    ],
    note: 'The ceiling is the lesson: with no shared memory, no node can distinguish a dead site from a dead link from a lost message. Every robust design downstream starts from that honest ceiling rather than pretending past it.',
  },
  {
    kind: 'para',
    text: 'Act two: reconfiguration. The failure detected, the system must rearrange itself so that computation can continue. If a direct link has failed, the information must be broadcast to every site in the system, so that the various routing tables can be updated and the traffic routed around the wound. If the system believes a site has failed, then all sites must be notified, so that no one keeps calling a dead number. And if the failed site was serving as a central coordinator for some activity — deadlock detection, say, chapter 5’s engine gone fleet-wide — then the survivors must elect a new coordinator. The election is exactly where the deepest danger lives, and it deserves its own warning.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two coordinators are worse than none',
    text: 'Remember the detection act’s ceiling: it cannot tell a dead site from an unreachable one. Suppose the coordinator site is alive but cut off behind a partition. The survivors, hearing silence, elect a new coordinator — and for a while the system runs TWO. Each coordinator, sovereign in its own partition, may initiate conflicting actions: if the coordinators are responsible for implementing mutual exclusion, two processes may be executing simultaneously in their critical sections — chapter 4’s most defended invariant, broken not by a bug but by geography. The detection ceiling is not an academic footnote; it is the crack through which the whole consistency story leaks.',
  },
  {
    kind: 'para',
    text: 'Act three: recovery. When a failed link or site is repaired, it must be integrated back into the system gracefully and smoothly — a system that holds a grudge against its repaired parts has not actually recovered. The heartbeat keeps running, which is how the repair gets noticed at all. The recovered site must notify all other sites that it is up again, and then it must catch up: it may need routing-table information, the list of sites that are down, the messages that could not be delivered while it was gone, a transaction log of unexecuted transactions, even its mail. Notice the symmetry with reconfiguration — the news flows through the same channels, in the opposite direction. Leaving the system is as choreographed as entering it.',
  },
  {
    kind: 'para',
    text: 'Then the two standing goals. Transparency first: ideally, a distributed system should look to its users like a conventional, centralized system. The user interface of a transparent distributed system should not distinguish between local and remote resources — users should be able to access remote resources as though they were local, and the system itself should be responsible for locating the resources and arranging the appropriate interaction. Transparency has a second face, user mobility: it would be convenient to allow users to log in on ANY machine in the system rather than forcing them to a specific one, and a transparent system delivers it by bringing the user’s environment — the home directory, the desktop — to wherever the login happens; authentication protocols such as LDAP carry the identity across machines, and desktop virtualization carries the session. The design goal is not that the network vanish from the machine room. It is that the network vanish from the user’s desk.',
  },
  {
    kind: 'para',
    text: 'Scalability last: the capability of a system to adapt to increased service load. Systems have bounded resources and can become completely saturated — a file server’s CPU running at a punishing utilization, or its disks’ I/O requests overwhelming the subsystem — and a scalable system is defined by two measurements: it reacts to increased load more gracefully, degrading more moderately, and its resources reach a saturated state later. The traps are honest ones. Adding new resources might solve the load problem but generate additional indirect load on other resources — new machines clog the network and raise the service loads on everything they touch — and even perfect design cannot accommodate an ever-growing load. A scalable design should withstand high service load, accommodate growth of the user community, and allow simple integration of added resources; distribution of control and data is how it earns those three clauses. The storage side has its own lever, too: compression and deduplication, cutting the bytes that must be stored — and, better still, the bytes that must cross the wire at all.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'failure detection', def: 'learning THAT something failed — heartbeat I-am-up beats, Are-you-up? probes, time-outs; with no shared memory, never WHICH.' },
      { term: 'reconfiguration', def: 'the response to detection: broadcast the failure, update the routing tables, stop using the failed site’s services, elect a new coordinator.' },
      { term: 'recovery from failure', def: 'the repaired site rejoins gracefully — it announces itself and catches up on routing tables, down-lists, undelivered messages, transaction logs and mail.' },
      { term: 'transparency', def: 'the ideal that a distributed system should look to its users like a conventional, centralized one — the interface must not tell LOCAL from REMOTE.' },
      { term: 'scalability', def: 'the capability to adapt to increased service load — degrade moderately, saturate later, grow without a redesign.' },
      { term: 'distributed file system (DFS)', def: 'a file system whose clients, servers and storage devices are dispersed among the machines of a distributed system — chapter 7’s files meet the network.' },
    ],
  },
  {
    kind: 'para',
    text: 'One line closes the section, and it walks chapter 7 back onstage. A distributed file system is a file system whose clients, servers and storage devices are dispersed among the machines of a distributed system: service activity has to be carried out across the network, and instead of a single centralized data repository there are multiple and independent storage devices. The distinctive features are the multiplicity and autonomy of its clients and servers; the ideal, as always, is transparency — the DFS should appear to its clients to be a conventional, centralized file system, its client interface never distinguishing local files from remote ones, the system itself locating the files and arranging the transport. The architectures split two ways. The client-server model: NFS, the most common UNIX-based DFS, built for simple and fast crash recovery — its server is stateless, keeping no track of which client is accessing which file, so every operation must be idempotent, safe to issue more than once, and a crashed server simply comes back while the clients re-issue; and OpenAFS, built for scalability, caching whole files on the client — the same whole-file trade you met in data migration, paid this time in cache size. The cluster-based model: a metadata server keeps the mapping of which data servers hold which chunks of which files, the chunks are replicated for survival and parallel access, and the model is the home of the big-data file systems. Chapter 7 gave you the inode, the tree and the journal; the DFS gives them a passport.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Performance transparency is the hardest face',
    text: 'The transparent ideal has a cruel twin. An ideal DFS would not merely LOOK like a local file system — it would PERFORM like one. But a remote access carries overhead a local access never dreams of: the request must be delivered to the server, the response must travel back across the network, and each direction pays the CPU cost of running the communication protocol software on top of the transfer itself. Caching — bringing the data near the client so repeated accesses never leave home — is how real distributed file systems fight the gap, and the fight never entirely ends. Performance is transparency’s last, stubborn face.',
  },
  { kind: 'heading', text: 'The Five-Nines Ladder and the Two Doorsteps' },
  {
    kind: 'para',
    text: 'Reliability was the third advantage, promised conditionally on redundancy; now price it, because priced reliability is the currency the doorsteps trade in. Availability is bought and sold in nines: a year holds 525,600 minutes, an availability promise leaves a leftover fraction, and the leftover — times 525,600 — is the downtime you bought. Illustration 1 walked the arithmetic once; the derivation, the figure and the table below hold it steady. This ladder is this lesson’s own engine, and every rung is one step from the pin.',
  },
  {
    kind: 'derivation',
    title: 'Price the ladder',
    statement: 'A year holds 525,600 minutes. An availability promise p leaves a leftover fraction (1 − p) of the year down; each added nine divides the leftover by ten.',
    steps: [
      { label: 'A year in minutes', formula: '525{,}600 = 365 \times 24 \times 60', explanation: 'the denominator of every availability promise — minutes per year, the engine’s fixed point.' },
      { label: 'The leftover law', formula: '\text{downtime} = 525{,}600 \times (1 - p)', explanation: 'the promise prices the uptime; the buyer pays for the leftover.' },
      { label: 'Two nines', formula: '525{,}600 \times 0.01 = 5{,}256\ \text{min} = 3.65\ \text{days}', explanation: '99% availability — a long weekend of darkness per year.' },
      { label: 'Three nines', formula: '525{,}600 \times 0.001 = 525.6\ \text{min} = 8.76\ \text{hours}', explanation: '99.9% — one working day of outage.' },
      { label: 'Four nines', formula: '525{,}600 \times 0.0001 = 52.56\ \text{min}', explanation: '99.99% — under an hour down per year.' },
      { label: 'Five nines', formula: '525{,}600 \times 0.00001 = 5.256\ \text{min}', explanation: '99.999% — about five minutes, the ladder’s top rung.' },
    ],
    result: 'each added nine divides the downtime by $10$: from two nines to five is $10 \times 10 \times 10$ — a $1{,}000\times$ span, $3.65$ days against $5.256$ minutes.',
  },
  {
    kind: 'figure',
    caption: 'The five-nines ladder. Four rungs priced against 525,600 minutes a year: 99% (two nines) buys 5,256 minutes of downtime — 3.65 days; 99.9% (three) buys 525.6 minutes — 8.76 hours; 99.99% (four) buys 52.56 minutes — under an hour; 99.999% (five, the highlighted rung) buys 5.256 minutes — about five. Bar length is the decade count (logarithmic rungs — each ÷10 divider marks one full decade down); the bracket spans the 1,000× difference from two nines to five. The lower band prices the arithmetic: downtime = 525,600 × the leftover, each added nine dividing the downtime by ten.',
    svg: os103NinesLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder the way a service contract reads it. Two nines — 99% — sounds like a soaring promise until the arithmetic prices it at 3.65 days of downtime a year: the machine is dark for a long weekend. Three nines cuts that to 8.76 hours, one working day of outage. Four nines buys 52.56 minutes, under the hour; five nines buys 5.256 minutes, barely five minutes of darkness per year. And the ladder’s shape is its real lesson: each added nine divides the downtime by exactly ten, so the distance from two nines to five is a 1,000× difference — not an improvement but an order of magnitude, three times over. Five nines is not a slightly better two nines; it is a different species of system, and the advantages census told you what the species is made of — redundancy in hardware and in data, three decades deep.',
  },
  {
    kind: 'formula',
    name: 'the downtime ladder',
    latex: '\\text{downtime per year} = 525{,}600 \\times (1 - p)',
    note: 'p the availability promise; each added nine divides the leftover by ten — two nines to five spans a 1,000× difference.',
  },
  {
    kind: 'table',
    caption: 'The five-nines ladder, priced at 525,600 minutes a year.',
    head: ['promise', 'nines', 'leftover', 'downtime a year', 'in human time'],
    rows: [
      ['99%', 'two', '1%', '5,256 min', '3.65 days'],
      ['99.9%', 'three', '0.1%', '525.6 min', '8.76 hours'],
      ['99.99%', 'four', '0.01%', '52.56 min', 'under an hour'],
      ['99.999%', 'five', '0.001%', '5.256 min', 'about five minutes'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three arithmetic traps',
    text: 'The ladder is easy money on an examination and easy ruin for the careless, and the traps are always three. Decimal drift: 52.56 minutes (four nines) against 5.256 minutes (five) against 525.6 minutes (three) — one digit apart, a decade apart. Unit slips: 525.6 minutes is 8.76 HOURS, and writing 525.6 seconds is the classic laundered wrong answer. Rung swaps: 99% is two nines and 99.999% is five — count the nines after the decimal point, never the digits in the promise. Check every rung against 525,600 and the leftover law, and all three traps close.',
  },
  {
    kind: 'para',
    text: 'A priced promise is the doorway’s currency — because a fleet you can rent is a fleet whose availability somebody must promise in writing. And the doorsteps are where this book, and this chapter, hand the manager over. The last third of the lesson walks through both doors and closes the book behind you.',
  },
]
