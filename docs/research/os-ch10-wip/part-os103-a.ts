import type { Block } from '../../../src/data/library/types'

// ==================== seat 10.3, part a — the door out, the three advantages, the wire ====================
// Figure builder: THE DOORSTEP MAP — one machine’s manager against the networked many: the definition
// census (LOCAL against REMOTE), the node-configuration census (client-server · peer-to-peer · hybrid),
// and the doorsteps band. Used in this part.

function os103DoorstepMapSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400', anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const wtext = (x: number, y: number, t: string, size: number, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="#ffffff" ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 624" role="img" aria-label="The doorstep map: on the left THIS NODE — one machine holding the kernel this book built plus its own CPU, memory, files and devices, all LOCAL; across a communication network (no shared memory, no shared clock) sit sites B, C and D, each running its own kernel, memory and clock — the rest and their resources are REMOTE. The middle row gives the node-configuration census: client-server (one node holds the resource, the client asks to use it), peer-to-peer (equal peers, each both serving and requesting), and hybrid (both patterns in one system). The lower bands state the definition census — loosely coupled nodes interconnected by a communication network — and the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies continue on the Drive." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE DOORSTEP MAP — ONE MANAGER, MANY MACHINES</text>

  <!-- left: the one node, everything LOCAL -->
  <rect x="24" y="52" width="252" height="204" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(150, 74, 'THIS NODE', 11, '#166534', '700')}
  ${dtext(150, 90, 'the manager of one machine', 9.5, '#0f766e')}
  <rect x="54" y="100" width="192" height="42" rx="6" fill="#16a34a"/>
  ${wtext(150, 117, 'the kernel', 10.5, '700')}
  ${wtext(150, 132, 'the manager this book built', 9.5)}
  <rect x="54" y="152" width="88" height="34" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(98, 173, 'its CPU', 9.5, '#166534')}
  <rect x="150" y="152" width="88" height="34" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 173, 'its memory', 9.5, '#166534')}
  <rect x="54" y="194" width="88" height="34" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(98, 215, 'its files', 9.5, '#166534')}
  <rect x="150" y="194" width="88" height="34" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 215, 'its devices', 9.5, '#166534')}
  ${dtext(150, 246, 'its own resources = LOCAL', 10.5, '#ea580c', '700')}

  <!-- middle: the communication network -->
  <line x1="276" y1="154" x2="316" y2="154" stroke="#d97706" stroke-width="1.6"/>
  ${head(282, 154, -1, 0, '#d97706')}
  ${head(310, 154, 1, 0, '#d97706')}
  <line x1="444" y1="154" x2="484" y2="154" stroke="#d97706" stroke-width="1.6"/>
  ${head(450, 154, -1, 0, '#d97706')}
  ${head(478, 154, 1, 0, '#d97706')}
  <rect x="316" y="126" width="128" height="56" rx="28" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  ${dtext(380, 148, 'the communication', 10, '#166534')}
  ${dtext(380, 164, 'network', 10, '#166534')}
  ${dtext(380, 196, 'no shared memory,', 9.5, '#0f766e')}
  ${dtext(380, 210, 'no shared clock', 9.5, '#0f766e')}
  ${dtext(380, 224, 'messages do all the work', 9.5, '#0f766e')}

  <!-- right: the many, everything REMOTE -->
  <rect x="484" y="52" width="252" height="204" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(610, 74, 'THE MANY', 11, '#166534', '700')}
  ${dtext(610, 90, 'sites B, C, D — the networked rest', 9.5, '#0f766e')}
  <rect x="500" y="100" width="72" height="72" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(536, 116, 'site B', 10, '#166534', '700')}
  <rect x="510" y="124" width="52" height="16" fill="#16a34a"/>
  ${wtext(536, 136, 'kernel', 9.5)}
  ${dtext(536, 156, 'resources', 9.5, '#0f766e')}
  <rect x="578" y="100" width="72" height="72" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(614, 116, 'site C', 10, '#166534', '700')}
  <rect x="588" y="124" width="52" height="16" fill="#16a34a"/>
  ${wtext(614, 136, 'kernel', 9.5)}
  ${dtext(614, 156, 'resources', 9.5, '#0f766e')}
  <rect x="656" y="100" width="72" height="72" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(692, 116, 'site D', 10, '#166534', '700')}
  <rect x="666" y="124" width="52" height="16" fill="#16a34a"/>
  ${wtext(692, 136, 'kernel', 9.5)}
  ${dtext(692, 156, 'resources', 9.5, '#0f766e')}
  ${dtext(610, 196, 'each runs its own kernel, its own', 9.5, '#0f766e')}
  ${dtext(610, 210, 'memory, its own clock', 9.5, '#0f766e')}
  ${dtext(610, 246, 'the rest + their resources = REMOTE', 10.5, '#ea580c', '700')}

  <!-- the node-configuration census -->
  ${dtext(380, 276, 'THE NODE-CONFIGURATION CENSUS', 11, '#0f766e', '700')}

  <rect x="24" y="288" width="228" height="176" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(138, 310, 'CLIENT–SERVER', 11, '#166534', '700')}
  <rect x="104" y="322" width="68" height="26" rx="5" fill="#16a34a"/>
  ${wtext(138, 339, 'server', 10)}
  <rect x="48" y="382" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(82, 399, 'client', 10, '#166534')}
  <rect x="160" y="382" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 399, 'client', 10, '#166534')}
  <line x1="82" y1="382" x2="118" y2="350" stroke="#ea580c" stroke-width="1.6"/>
  ${head(118, 350, 36, -32, '#ea580c')}
  <line x1="194" y1="382" x2="158" y2="350" stroke="#ea580c" stroke-width="1.6"/>
  ${head(158, 350, -36, -32, '#ea580c')}
  ${dtext(138, 424, 'one node holds the resource;', 9.5, '#166534')}
  ${dtext(138, 438, 'the client asks to use it', 9.5, '#166534')}

  <rect x="268" y="288" width="228" height="176" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(382, 310, 'PEER-TO-PEER', 11, '#166534', '700')}
  <rect x="348" y="322" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(382, 339, 'peer', 10, '#166534')}
  <rect x="282" y="382" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(316, 399, 'peer', 10, '#166534')}
  <rect x="414" y="382" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(448, 399, 'peer', 10, '#166534')}
  <line x1="354" y1="348" x2="322" y2="378" stroke="#ea580c" stroke-width="1.6"/>
  ${head(322, 378, -32, 30, '#ea580c')}
  ${head(354, 348, 32, -30, '#ea580c')}
  <line x1="410" y1="348" x2="442" y2="378" stroke="#ea580c" stroke-width="1.6"/>
  ${head(442, 378, 32, 30, '#ea580c')}
  ${head(410, 348, -32, -30, '#ea580c')}
  <line x1="352" y1="395" x2="412" y2="395" stroke="#ea580c" stroke-width="1.6"/>
  ${head(352, 395, -1, 0, '#ea580c')}
  ${head(412, 395, 1, 0, '#ea580c')}
  ${dtext(382, 424, 'no server, no client — equal peers,', 9.5, '#166534')}
  ${dtext(382, 438, 'each serves and each requests', 9.5, '#166534')}

  <rect x="512" y="288" width="228" height="176" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(626, 310, 'HYBRID', 11, '#166534', '700')}
  <rect x="592" y="322" width="68" height="26" rx="5" fill="#16a34a"/>
  ${wtext(626, 339, 'server', 10)}
  <rect x="536" y="382" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(570, 399, 'peer', 10, '#166534')}
  <rect x="648" y="382" width="68" height="26" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(682, 399, 'peer', 10, '#166534')}
  <line x1="570" y1="382" x2="606" y2="350" stroke="#ea580c" stroke-width="1.6"/>
  ${head(606, 350, 36, -32, '#ea580c')}
  <line x1="682" y1="382" x2="646" y2="350" stroke="#ea580c" stroke-width="1.6"/>
  ${head(646, 350, -36, -32, '#ea580c')}
  ${head(682, 382, 36, 32, '#ea580c')}
  <line x1="606" y1="395" x2="646" y2="395" stroke="#ea580c" stroke-width="1.6"/>
  ${head(606, 395, -1, 0, '#ea580c')}
  ${head(646, 395, 1, 0, '#ea580c')}
  ${dtext(626, 424, 'both patterns in one system —', 9.5, '#166534')}
  ${dtext(626, 438, 'the census’s third configuration', 9.5, '#166534')}

  <!-- the definition census -->
  <rect x="24" y="476" width="712" height="56" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  ${dtext(380, 500, 'THE DEFINITION CENSUS — LOOSELY COUPLED nodes on a communication network', 11, '#ea580c', '700')}
  ${dtext(380, 520, 'from any node’s view: the rest are REMOTE · its own are LOCAL · nothing shared but the wire', 10, '#166534')}

  <!-- the doorsteps -->
  <rect x="24" y="544" width="712" height="60" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  ${dtext(380, 568, 'THE DOORSTEPS — Distributed Systems networks the managers · Cloud Computing rents them at scale', 10.5, '#0f766e', '700')}
  ${dtext(380, 588, 'the case studies continue on the Drive — the manager you built is one node of a larger machine', 10, '#166534')}
</svg>`
}

export const blocks103a: Block[] = [
  { kind: 'heading', text: 'The Door Out of One Machine' },
  {
    kind: 'para',
    text: 'This book opened with a machine that could barely run one program, and chapter by chapter it built the manager: the boot sequence that starts the machine, the processes it runs, the scheduler that shares it, the synchronization that keeps them polite, the deadlock machinery that unblocks them, the memory it hands out, the files it keeps, the practice pole where you touched the living system, and the guard and the hypervisor that wrapped the whole thing in law. Lesson 10.1 laddered the result onto one page; lesson 10.2 repriced the engines on fresh numbers. One assumption survived every chapter without ever being examined: there is exactly one machine. This lesson opens the last door — the one marked NETWORK — and walks through it, because the manager this book built is about to acquire colleagues.',
  },
  {
    kind: 'para',
    text: 'On the other side of the door the cast multiplies. A distributed system is a collection of processors that do not share memory and do not share a clock — each node keeps its own local memory and its own timekeeper, and the nodes communicate with one another through a communication network instead of through shared state. Nothing you learned is repealed on the far side: every node is a complete machine with a complete manager inside it. What changes is the relationship between the machines. They are loosely coupled — joined by messages the way chapter 2’s processes were joined by pipes and mailboxes, and by nothing else. And from the point of view of any one node, the world splits cleanly in two: the rest of the nodes and their respective resources are remote, whereas its own resources are local.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The distributed system, defined',
    text: 'The census definition, banked from the ground: a distributed system is a collection of LOOSELY COUPLED nodes interconnected by a communication network. From the point of view of a specific node, the rest of the nodes and their respective resources are REMOTE, whereas its own resources are LOCAL. The nodes themselves vary wildly in size and function — small microprocessors, personal machines, large general-purpose systems — and go by several names in the literature: processors, sites, machines, hosts. A site is a location; a node is the system at that site. Hold the LOCAL/REMOTE asymmetry tight: every census in this lesson hangs from it.',
  },
  {
    kind: 'para',
    text: 'The nodes arrange themselves in three configurations, and the census names all three. In the client-server configuration, one node at one site — the server — holds a resource that another node — the client, or user — would like to use: this is the arrangement of the departmental file server and every laptop that knocks on it. In the peer-to-peer configuration there are no servers and no clients at all; the nodes share equal responsibilities and can act as both, serving and requesting in the same breath. And the hybrid configuration mixes the two — some services centralized, some exchanged peer to peer — which is what most real systems actually are. Three shapes, one wire: the configuration decides who asks whom, never whether asking is possible.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'distributed system', def: 'a collection of loosely coupled nodes interconnected by a communication network — no shared memory, no shared clock; each node runs a complete manager of its own.' },
      { term: 'node', def: 'one system at a site; the processors go by many names — processors, sites, machines, hosts — where a site is the location and the node is the machine that sits there.' },
      { term: 'LOCAL', def: 'from one node’s point of view, the resources it owns — its own CPU, memory, files and devices.' },
      { term: 'REMOTE', def: 'from one node’s point of view, everything the other nodes hold — the rest of the nodes and their respective resources.' },
      { term: 'client-server', def: 'the node configuration in which one node (the server) holds a resource that another (the client) would like to use.' },
      { term: 'peer-to-peer', def: 'the configuration with no servers and no clients — nodes share equal responsibilities and act as both.' },
      { term: 'hybrid', def: 'the third configuration: client-server and peer-to-peer mixed in one system.' },
    ],
  },
  {
    kind: 'para',
    text: 'Given the wire and message passing, the rest of the distributed edifice is the single-machine story told at a larger grain. Messages are passed between systems much as they were passed between processes in the single-computer message system of chapter 2, and given that floor, all the higher-level functionality found in standalone systems can be expanded to encompass the distributed one: file storage becomes remote file access, execution of applications becomes remote execution, and procedure calls become remote procedure calls. You have been using such a system all along — the Internet itself is the most basic distributed system most people ever meet, and every large-scale service you have touched, from cloud photo libraries to trend analysis over oceans of data to parallel scientific computation, is one more shape of the same arrangement.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep map. Left: THIS NODE — one machine with the kernel this book built and its own CPU, memory, files and devices, all LOCAL. Across the communication network (no shared memory, no shared clock — messages do all the work) sit the many: sites B, C and D, each running its own kernel, memory and clock — the rest and their resources are REMOTE. The middle row gives the node-configuration census: client-server (one node holds the resource, the client asks to use it), peer-to-peer (equal peers, each both serving and requesting) and hybrid (both patterns in one system). The lower bands state the definition census — loosely coupled nodes on a communication network — and the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies continue on the Drive.',
    svg: os103DoorstepMapSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map once more before moving on, because every later section of this lesson is a tour of one of its regions. The left panel is the book: one node, one kernel — the manager this book built — with its own CPU, memory, files and devices marked LOCAL. The right panel is the rest: sites B, C and D, each a complete machine running its own kernel, its own memory, its own clock, coupled to you by nothing but the communication network. The middle row gives the three node configurations; the bottom bands give the definition census and, beneath it, the two doorsteps — the subjects of this lesson’s final movement. The map is the whole lesson in miniature: a manager, a wire, many machines, and two doors at the bottom.',
  },
  { kind: 'heading', text: 'The Three Advantages' },
  {
    kind: 'para',
    text: 'Why would anyone build such a thing? The census answers with three named reasons — resource sharing, computation speedup, and reliability — and the names are worth memorizing exactly as they stand, because the examination asks for the trio and not for your enthusiasm. Each advantage also has a chapter of this book hiding inside it: the first is chapter 7’s files opened over the wire, the second is chapter 3’s scheduler gone fleet-wide, and the third is the failure story this book told for one machine, answered with spares.',
  },
  {
    kind: 'para',
    text: 'Resource sharing is the plainest of the three. If a number of different sites with different capabilities are connected to one another, then a user at one site may be able to use the resources available at another: a user at site A may query a database located at site B while a user at site B accesses a file that resides at site A — and neither of them books a flight. The census names the shared goods precisely: sharing files at remote sites, processing information in a distributed database, printing files at remote sites, and using remote specialized hardware — the expensive kind, such as a supercomputer or a graphics processing unit, the machine no department buys twice. The pattern is always the same: one site owns, another uses, and the wire carries the request and the result.',
  },
  {
    kind: 'para',
    text: 'Computation speedup is the second reason, and it has two faces. If a particular computation can be partitioned into subcomputations that run concurrently, then the distributed system can distribute the subcomputations among the various sites and run them at the same time — the natural shape for large-scale processing of big data sets, where a year of customer records is cut into slices, one slice per site, all slices at once. The second face is load balancing, the census’s named cousin: if a particular site is currently overloaded with requests, some of them can be moved or rerouted to other, more lightly loaded sites. Chapter 3’s scheduler solved this problem for processes on one CPU — which ready queue gets the work — and load balancing is the same decision made for jobs across a fleet; it is common among distributed-system nodes and among the services of the Internet at large.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census trap: three, not four',
    text: 'The advantages census is exactly THREE named items: resource sharing, computation speedup, and reliability. Load balancing is not a fourth advantage — it is the named mechanism INSIDE computation speedup, the way the TLB is not a fourth memory policy but the cache inside the page walk. Transparency is not an advantage either: it is one of the five design issues further on, a property of the built system rather than a reason to build it. An option list that offers four advantages, one of them load balancing or transparency, is testing whether you memorized the trio or the vibes. Memorize the trio.',
  },
  {
    kind: 'para',
    text: 'Reliability is the third reason, and it is the one this lesson will eventually price in minutes. If one site in a distributed system fails, the remaining sites can continue operating — where a single machine’s failure takes its whole workload down with it, a fleet degrades instead of dying. But the census states the caveat with unusual honesty: if the system is composed of diversified machines, each of which is responsible for some crucial function — the web server, the file system — then a single failure may halt the operation of the whole system, because the crucial function left with the machine. The condition that redeems the promise is redundancy, and the census names both kinds: with enough redundancy, in both hardware and data, the system can continue operation even if some of its nodes have failed. Two name servers instead of one, two copies of the file instead of one — reliability is not a mood, it is a parts list.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Redundancy is the condition, not the conclusion',
    text: 'Read the reliability census as a conditional, not a guarantee. “One site fails, the rest continue” holds when the failed site’s function exists elsewhere — a backup name server holds the domain’s records, a second machine holds the file’s replica. Diversified crucial machines — one web server, one file server, no understudies — turn the same failure into a whole-system halt. When an examination option says a distributed system is simply more reliable than a single machine, full stop, that option has silently dropped the condition; the honest sentence keeps it: with enough redundancy in hardware and data, the system continues even if some of its nodes have failed.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the nines.',
    steps: [
      'Take the year in minutes: 365 × 24 × 60 = 525,600 — the denominator every availability promise is priced against, and the engine of this lesson’s final section.',
      'So, take the two-nines promise, 99%: the leftover fraction is 1%, and 525,600 × 0.01 = 5,256 minutes of downtime — divide by 24 × 60 and that is 3.65 DAYS down per year, a long weekend of darkness.',
      'Now, add the third nine — 99.9%: the leftover shrinks tenfold to 0.1%, and 525,600 × 0.001 = 525.6 minutes = 8.76 hours, one working day of outage.',
      'Check the fourth and fifth nines — 99.99% and 99.999%: the leftovers 0.01% and 0.001% price to 52.56 minutes (under an hour) and 5.256 minutes (about five) — the top rung of the ladder.',
      'Hence the ladder’s law: each added nine divides the downtime by ten, so the span from two nines to five is 10 × 10 × 10 = a 1,000× difference — 3.65 days against barely five minutes, the same year, four different promises.',
    ],
  },
  {
    kind: 'table',
    caption: 'The advantages census — three named reasons, each with a chapter of this book inside it.',
    head: ['advantage', 'what it buys', 'the chapter cousin'],
    rows: [
      ['resource sharing', 'files at remote sites · distributed databases · remote specialized hardware (a supercomputer, a GPU)', 'chapter 7’s files, opened over the wire'],
      ['computation speedup', 'partitioned subcomputations run concurrently + LOAD BALANCING moves work off overloaded sites', 'chapter 3’s scheduler, gone fleet-wide'],
      ['reliability', 'one site fails, the rest continue — on redundancy in hardware and in data', 'the failure story, answered with spares'],
    ],
  },
  {
    kind: 'para',
    text: 'The three advantages ride on one shared organ: the network. Resource sharing crosses it, subcomputations scatter across it, and redundancy is only redundancy if the surviving copies can still reach one another over it. So the next question is unavoidable — what, physically and logically, is the wire? The census’s answer comes as a pair and then a stack: two kinds of network by geography, and two kinds of transport by temperament.',
  },
  { kind: 'heading', text: 'The Wire: LAN, WAN and the Two Transports' },
  {
    kind: 'para',
    text: 'There are basically two types of networks, and the difference between them is the way they are geographically distributed. Local-area networks are composed of hosts distributed over small areas — a single building, or a number of adjacent buildings — and they live in offices and homes, where all the sites are close to one another. Wide-area networks are composed of systems distributed over a large area — think of the distance across a country — and they are the long haul. The geography is not trivia: because all the sites in a LAN are close, its communication links tend to have a higher speed and a lower error rate than their wide-area counterparts, and that difference in speed and reliability is reflected directly in the design of the distributed system that sits on top.',
  },
  {
    kind: 'para',
    text: 'The LAN’s home family is Ethernet, and its wireless cousins join it in every office. A typical LAN may consist of a number of different machines — workstations, servers, laptops, tablets and phones — various shared peripheral devices such as printers and storage arrays, and one or more routers providing access to other networks. Ethernet’s shape deserves one sentence of wonder: it is a multiaccess bus with no central controller, which is exactly why new hosts can be added to the network so easily — there is no switchboard to ask, only a wire to speak on. That absence of a center is what lets a department grow its network by plugging in, and it is the quiet reason the peer-to-peer configuration is even possible.',
  },
  {
    kind: 'para',
    text: 'The WAN is the opposite temperament. Its sites are physically distributed over a large geographical area, joined by telephone lines, leased lines, optical cable, microwave links and satellite channels, and the links are controlled by routers — specialized communication processors whose whole job is directing traffic toward other routers and networks. Hosts generally live on LANs; the LANs connect to the wide area through regional networks; and the regional networks interlink into the worldwide network of networks. WANs are generally slower than LANs, though the backbone routes between major cities carry fiber at startling speeds — it is usually the last mile to homes and small shops that slows the party down. The first WAN was born as an academic research project and grew into the Internet: a distributed system you are using to read this sentence.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The academic project that ate the world',
    text: 'The first wide-area network was designed and built as a research project — a way for a wide community of users to share hardware and software conveniently and economically across distance. It grew into a worldwide network of networks: millions of computer systems, differing in speed, CPU type and operating system, agreeing on nothing except the protocols that carry their packets. The lesson for the manager is in that last clause — a distributed system does not require uniform machines, only uniform manners at the wire.',
  },
  {
    kind: 'table',
    caption: 'The network-structure census — the local area against the wide area, the Ethernet family against the routed long haul.',
    head: ['the pair', 'LAN — the local area', 'WAN — the wide area'],
    rows: [
      ['geography', 'small areas — one building or a few adjacent ones', 'a large area — the long haul across regions'],
      ['temperament', 'short links: faster, lower error rates', 'the routed road: generally slower, weather-beaten'],
      ['the family', 'the Ethernet family and its wireless cousins — a multiaccess bus, no central controller', 'routers and the long haul — telephone, leased and optical lines, microwave, satellite'],
      ['typical cast', 'workstations, servers, laptops, shared printers and storage, a router or more', 'regional networks interlinked into the worldwide network of networks'],
    ],
  },
  {
    kind: 'para',
    text: 'Naming and routing are what make the wire usable. For a process at site A to exchange information with a process at site B, each must be able to specify the other — and because networked systems share no memory, a host initially knows nothing about the processes on other hosts. The convention: remote processes are identified by the pair of a host name, unique within the network, and an identifier unique within that host. Names are for humans, who remember words; the networking hardware wants numbers, so a resolution mechanism must turn one into the other. The early answer was a canonical file of names and addresses copied to every host, which became untenable as the network grew; the lasting answer is the domain-name system — hierarchical names read from most specific to most general, resolved by name servers, cached aggressively by every host that has resolved once. Routing is the twin job: routers consult routing tables — configured by hand or populated by routing protocols — and use the network part of the destination address to pass a packet from its source network toward its destination network. The whole design is layered: each layer speaks only to its peer on the far machine, each adds its header on the way down and strips it on the way up, and the famous seven-layer model and its leaner Internet descendant are both just bookkeeping for that symmetry.',
  },
  {
    kind: 'para',
    text: 'At the top of that stack sits the census’s sharpest pairing. A host with a single network address can be running multiple server processes, all waiting for packets — and the transport layer names them with port numbers, so that a packet arrives not just at a machine but at a waiting process. The transport layer offers exactly two characters to carry it there: one that promises nothing and one that promises everything. The pairing is a named line at every level of this subject’s examinations, so take both characters slowly.',
  },
  {
    kind: 'para',
    text: 'The first character is UDP, the user datagram protocol: a bare-bones extension of IP with the addition of a port number, and that is nearly the whole description. It is connectionless — there is no connection setup at the beginning of the transmission to set up state, and no teardown at the end; the client simply starts sending. It is fire-and-forget: packets may be lost, packets may arrive at the receiver out of order, and the sender will never hear about either — it is up to the application to figure out these error cases and adjust, or to decide it does not care. What UDP sells is speed — nothing is paid for setup, for acknowledgment, for order — and the buyer must understand precisely what is not in the purchase.',
  },
  {
    kind: 'para',
    text: 'The second character is TCP, the transmission control protocol, and it is the opposite purchase. It is connection-oriented: a series of control packets between sender and receiver — the famous handshake — opens the connection and sets up state on both ends, and a matching exchange of control packets closes it gracefully. It is reliable: whenever a host sends a packet, the receiver returns an acknowledgment, and if the ACK is not received before a timer expires, the sender sends that packet again. Sequence numbers in every header let the receiver put the packets in order and notice the ones missing from the stream. The abstraction the buyer receives is an in-order, uninterrupted byte stream — send bytes here, they arrive there, in order and complete — and TCP polices the stream with flow control, so a fast sender does not overrun a slow receiver, and congestion control, so a busy sender does not drown the routers between them. All of it is machinery, and machinery takes time: TCP is slower than UDP, which is simply the honest price of the guarantees.',
  },
  {
    kind: 'table',
    caption: 'The transport census — the connectionless fire-and-forget against the connection-oriented reliable stream.',
    head: ['the pair', 'UDP', 'TCP'],
    rows: [
      ['connection', 'connectionless — no setup, no teardown, no state', 'connection-oriented — the handshake opens state on both ends'],
      ['reliability', 'fire-and-forget: loss and reordering are the application’s problem', 'ACKs + timers + retransmission — nothing is quietly given up'],
      ['order', 'datagrams may arrive out of order', 'sequence numbers restore an in-order byte stream'],
      ['the extra kit', 'almost none — that is the point', 'flow control + congestion control steady the stream'],
      ['the price', 'the fastest ride on the wire', 'slower than UDP — the guarantees are purchased, not free'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'LAN', def: 'local-area network — hosts distributed over a small area such as a single building or a few adjacent buildings; the Ethernet family’s home ground.' },
      { term: 'WAN', def: 'wide-area network — systems distributed over a large area, joined by the routed long haul: telephone lines, leased lines, optical cable, microwave and satellite channels.' },
      { term: 'naming and name resolution', def: 'a remote process is named by a host name plus an identifier; DNS resolves the hierarchical host name into the numeric address the networking hardware wants.' },
      { term: 'UDP', def: 'the user datagram protocol — the connectionless, fire-and-forget transport: no setup, no teardown, no ACK; loss and reordering are the application’s problem.' },
      { term: 'TCP', def: 'the transmission control protocol — the connection-oriented, reliable transport: handshake, ACKs, timers and sequence numbers deliver an in-order, uninterrupted byte stream.' },
      { term: 'port number', def: 'the transport-layer handle that names the waiting process on a host — how a packet finds its server among many.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the transport pair',
    text: 'The UDP/TCP census is a standing examination line, and its distractors are always the same three moves. Invert the pairing — TCP becomes the connectionless one, a simple character swap. Launder UDP — “unreliable” becomes “unusable,” which is false: it means the guarantees live in the application, and a redundant stream such as clock ticks rides UDP happily. Hide the price — TCP’s reliability is described as free, which it is not: TCP is slower than UDP, and the slowness IS the purchase. Name the two characters exactly: UDP the connectionless fire-and-forget; TCP the connection-oriented reliable byte stream.',
  },
  {
    kind: 'para',
    text: 'The wire is built and the two transports are named. What remains is the question this lesson has been walking toward since the door opened: once the packets can cross, what crosses — and who decides? The answer splits the operating systems themselves into two postures, and it hands this book its exit.',
  },
]
