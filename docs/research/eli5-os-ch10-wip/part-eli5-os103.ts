import type { Block, Lesson } from '../../src/data/library/types'
export const blocks103a: Block[] = [
  { kind: 'heading', text: 'The Door Out of One Machine' },
  {
    kind: 'para',
    text: 'This whole book was a story about ONE machine. You pressed the power button and it woke up. Then, chapter by chapter, you and the book built its manager. The boot sequence that starts the machine. The processes it runs. The scheduler that shares it. The synchronization that keeps them polite. The deadlock machinery that unblocks them. The memory it hands out. The files it keeps. The practice pole where you touched the living system. And the guard and the hypervisor that wrapped the whole thing in law. Lesson 10.1 laddered the result onto one page. Lesson 10.2 repriced the engines on fresh numbers. But one guess sat under every chapter and was never checked: there is exactly one machine. This lesson opens the last door — the one marked NETWORK — and walks through it. Because the manager this book built is about to acquire colleagues.',
  },
  {
    kind: 'para',
    text: 'Open the door and look: the cast multiplies. A **distributed system** is a collection of processors that do not share memory and do not share a clock. Each node keeps its own local memory and its own timekeeper. The nodes communicate with one another through a communication network instead of through shared state. Nothing you learned is repealed on the far side. Every node is a complete machine with a complete manager inside it. What changes is the relationship between the machines. They are **loosely coupled** — joined by messages, the way chapter 2’s processes were joined by pipes and mailboxes, and by nothing else. And from the point of view of any one node, the world splits cleanly in two: the rest of the nodes and their respective resources are **REMOTE**, whereas its own resources are **LOCAL**.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The distributed system, defined',
    text: 'The census definition, banked from the ground: a distributed system is a collection of LOOSELY COUPLED nodes interconnected by a communication network. From the point of view of a specific node, the rest of the nodes and their respective resources are REMOTE, whereas its own resources are LOCAL. In five-year-old words: it is a team of little computers. None of them can peek into another’s toy box, and none of them shares a clock. Each keeps its own memory and its own time. They work together by passing notes over a wire. From where one computer sits, its own things are LOCAL — right here. Everything the other computers hold is REMOTE — over the wire. The nodes themselves vary wildly in size and function — small microprocessors, personal machines, large general-purpose systems — and go by several names in the literature: processors, sites, machines, hosts. A site is a location; a node is the system at that site. Hold the LOCAL/REMOTE asymmetry tight: every census in this lesson hangs from it.',
  },
  {
    kind: 'para',
    text: 'The nodes can arrange themselves in three shapes, and the census names all three. In the **client-server** configuration, one node at one site — the server — holds a resource that another node — the client, or user — would like to use. It is the classroom cupboard: one keeper holds the key, and the others ask to borrow. This is the arrangement of the departmental file server and every laptop that knocks on it. In the **peer-to-peer** configuration there are no servers and no clients at all. The nodes share equal responsibilities and can act as both — serving and requesting in the same breath. And the **hybrid** configuration mixes the two — some services centralized, some exchanged peer to peer. That is what most real systems actually are. Three shapes, one wire: the configuration decides who asks whom, never whether asking is possible.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'distributed system', def: 'a collection of loosely coupled nodes interconnected by a communication network — no shared memory, no shared clock; each node runs a complete manager of its own. A team that can only pass notes.' },
      { term: 'node', def: 'one system at a site — one machine on the team; the processors go by many names — processors, sites, machines, hosts — where a site is the location and the node is the machine that sits there.' },
      { term: 'LOCAL', def: 'from one node’s point of view, the resources it owns right here — its own CPU, memory, files and devices.' },
      { term: 'REMOTE', def: 'from one node’s point of view, everything the other nodes hold — the rest of the nodes and their respective resources, over the wire.' },
      { term: 'client-server', def: 'the node configuration in which one node (the server) holds a resource that another (the client) would like to use — the cupboard and the asker.' },
      { term: 'peer-to-peer', def: 'the configuration with no servers and no clients — nodes share equal responsibilities and act as both, each a keeper and an asker at once.' },
      { term: 'hybrid', def: 'the third configuration: client-server and peer-to-peer mixed in one system.' },
    ],
  },
  {
    kind: 'para',
    text: 'Given the wire and the messages, the rest of the distributed edifice is the single-machine story told at a larger grain. Messages are passed between systems much as they were passed between processes in the single-computer message system of chapter 2. And given that floor, all the higher-level functionality found in standalone systems can be expanded to encompass the distributed one: file storage becomes remote file access, execution of applications becomes remote execution, and procedure calls become remote procedure calls. You have been using such a system all along. The Internet itself is the most basic distributed system most people ever meet. And every large-scale service you have touched — from cloud photo libraries to trend analysis over oceans of data to parallel scientific computation — is one more shape of the same arrangement.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep map. Left: THIS NODE — one machine with the kernel this book built and its own CPU, memory, files and devices, all LOCAL. Across the communication network (no shared memory, no shared clock — messages do all the work) sit the many: sites B, C and D, each running its own kernel, memory and clock — the rest and their resources are REMOTE. The middle row is the node-configuration census: client-server (one node holds the resource, the client asks to use it), peer-to-peer (equal peers, each both serving and asking) and hybrid (both patterns in one system). The lower bands state the definition census — loosely coupled nodes on a communication network — and the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies continue on the Drive.',
    svg: os103DoorstepMapSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map once more before moving on, because every later section of this lesson is a tour of one of its regions. The left panel is the book: one node, one kernel — the manager this book built — with its own CPU, memory, files and devices marked LOCAL. The right panel is the rest: sites B, C and D, each a complete machine running its own kernel, its own memory, its own clock, coupled to you by nothing but the communication network. The middle row gives the three node configurations. The bottom bands give the definition census and, beneath it, the two doorsteps — the subjects of this lesson’s final movement. The map is the whole lesson in miniature: a manager, a wire, many machines, and two doors at the bottom.',
  },
  { kind: 'heading', text: 'The Three Advantages' },
  {
    kind: 'para',
    text: 'Why would anyone build such a thing? The census answers with three named reasons — **resource sharing**, **computation speedup**, and **reliability** — and the names are worth memorizing exactly as they stand. The examination asks for the trio, not for your enthusiasm. Each advantage also has a chapter of this book hiding inside it. The first is chapter 7’s files opened over the wire. The second is chapter 3’s scheduler gone fleet-wide. The third is the failure story this book told for one machine, answered with spares.',
  },
  {
    kind: 'para',
    text: 'Resource sharing is the plainest of the three. If a number of different sites with different capabilities are connected to one another, then a user at one site may be able to use the resources available at another. A user at site A may query a database located at site B, while a user at site B accesses a file that resides at site A — and neither of them books a flight. The census names the shared goods precisely: sharing files at remote sites, processing information in a distributed database, printing files at remote sites, and using remote specialized hardware — the expensive kind, such as a supercomputer or a graphics processing unit, the machine no department buys twice. The pattern is always the same: one site owns, another uses, and the wire carries the request and the result.',
  },
  {
    kind: 'para',
    text: 'Computation speedup is the second reason, and it has two faces. If a particular computation can be partitioned into subcomputations that run concurrently, then the distributed system can distribute the subcomputations among the various sites and run them at the same time. One oven bakes one tray; ten ovens bake ten trays at once. That is the natural shape for large-scale processing of big data sets: a year of customer records is cut into slices, one slice per site, all slices at once. The second face is **load balancing**, the census’s named cousin: if a particular site is currently overloaded with requests, some of them can be moved or rerouted to other, more lightly loaded sites. Chapter 3’s scheduler solved this problem for processes on one CPU — which ready queue gets the work. Load balancing is the same decision made for jobs across a fleet. It is common among distributed-system nodes and among the services of the Internet at large.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census trap: three, not four',
    text: 'The advantages census is exactly THREE named items: resource sharing, computation speedup, and reliability. Load balancing is not a fourth advantage — it is the named mechanism INSIDE computation speedup, the way the TLB is not a fourth memory policy but the cache inside the page walk. Transparency is not an advantage either: it is one of the five design issues further on, a property of the built system rather than a reason to build it. An option list that offers four advantages, one of them load balancing or transparency, is testing whether you memorized the trio or the vibes. Memorize the trio — three names, no more.',
  },
  {
    kind: 'para',
    text: 'Reliability is the third reason, and it is the one this lesson will eventually price in minutes. If one site in a distributed system fails, the remaining sites can continue operating. Where a single machine’s failure takes its whole workload down with it, a fleet degrades instead of dying. But the census states the caveat with unusual honesty: if the system is composed of diversified machines, each of which is responsible for some crucial function — the web server, the file system — then a single failure may halt the operation of the whole system. The crucial function left with the machine. The condition that redeems the promise is redundancy, and the census names both kinds: with enough redundancy, in both hardware and data, the system can continue operation even if some of its nodes have failed. Two name servers instead of one. Two copies of the file instead of one. Reliability is not a mood, it is a parts list.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Redundancy is the condition, not the conclusion',
    text: 'Read the reliability census as a conditional, not a guarantee. “One site fails, the rest continue” holds when the failed site’s function exists elsewhere — a backup name server holds the domain’s records, a second machine holds the file’s replica. Diversified crucial machines — one web server, one file server, no understudies — turn the same failure into a whole-system halt. When an examination option says a distributed system is simply more reliable than a single machine, full stop, that option has silently dropped the condition. The honest sentence keeps it: with enough redundancy in hardware and data, the system continues even if some of its nodes have failed.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the nines.',
    steps: [
      'Take the year in minutes: 365 × 24 × 60 = 525,600 — the denominator every availability promise is priced against, and the engine of this lesson’s final section.',
      'So, take the two-nines promise, 99%. The leftover fraction is 1%, and 525,600 × 0.01 = 5,256 minutes of downtime. Divide by 24 × 60: that is 3.65 DAYS down per year — a long weekend of darkness.',
      'Now, add the third nine — 99.9%. The leftover shrinks tenfold, to 0.1%, and 525,600 × 0.001 = 525.6 minutes = 8.76 hours — one working day of outage.',
      'Check the fourth and fifth nines — 99.99% and 99.999%. The leftovers 0.01% and 0.001% price to 52.56 minutes (under an hour) and 5.256 minutes (about five) — the top rung of the ladder.',
      'Hence the ladder’s law: each added nine divides the downtime by ten. So the span from two nines to five is 10 × 10 × 10 = a 1,000× difference — 3.65 days against barely five minutes. The same year, four different promises.',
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
    text: 'The three advantages ride on one shared organ: the network. Resource sharing crosses it. Subcomputations scatter across it. Redundancy is only redundancy if the surviving copies can still reach one another over it. So the next question is unavoidable — what, physically and logically, is the wire? The census’s answer comes as a pair and then a stack: two kinds of network by geography, and two kinds of transport by temperament.',
  },
  { kind: 'heading', text: 'The Wire: LAN, WAN and the Two Transports' },
  {
    kind: 'para',
    text: 'There are basically two types of networks, and the difference between them is the way they are geographically distributed. **Local-area networks** are composed of hosts distributed over small areas — a single building, or a number of adjacent buildings. They live in offices and homes, where all the sites are close to one another. A LAN is the one schoolroom: everyone is close enough to pass notes by hand. **Wide-area networks** are composed of systems distributed over a large area — think of the distance across a country. They are the long haul. A WAN is the highway between towns: longer roads, more chances of a flat tire. The geography is not trivia. Because all the sites in a LAN are close, its communication links tend to have a higher speed and a lower error rate than their wide-area counterparts. And that difference in speed and reliability is reflected directly in the design of the distributed system that sits on top.',
  },
  {
    kind: 'para',
    text: 'The LAN’s home family is Ethernet, and its wireless cousins join it in every office. A typical LAN may consist of a number of different machines — workstations, servers, laptops, tablets and phones — various shared peripheral devices such as printers and storage arrays, and one or more routers providing access to other networks. Ethernet’s shape deserves one sentence of wonder: it is a multiaccess bus with no central controller. That is exactly why new hosts can be added to the network so easily. There is no switchboard to ask — only a wire to speak on. That absence of a center is what lets a department grow its network by plugging in. And it is the quiet reason the peer-to-peer configuration is even possible.',
  },
  {
    kind: 'para',
    text: 'The WAN is the opposite temperament. Its sites are physically distributed over a large geographical area, joined by telephone lines, leased lines, optical cable, microwave links and satellite channels. The links are controlled by **routers** — specialized communication processors whose whole job is directing traffic toward other routers and networks. Hosts generally live on LANs. The LANs connect to the wide area through regional networks. And the regional networks interlink into the worldwide network of networks. WANs are generally slower than LANs, though the backbone routes between major cities carry fiber at startling speeds — it is usually the last mile to homes and small shops that slows the party down. The first WAN was born as an academic research project and grew into the Internet: a distributed system you are using to read this sentence.',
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
    text: 'Naming and routing are what make the wire usable. For a process at site A to exchange information with a process at site B, each must be able to specify the other. Networked systems share no memory, so a host initially knows nothing about the processes on other hosts. The convention: remote processes are identified by the pair of a host name, unique within the network, and an identifier unique within that host. Names are for humans, who remember words. The networking hardware wants numbers. So a resolution mechanism must turn one into the other. The early answer was a canonical file of names and addresses copied to every host, which became untenable as the network grew. The lasting answer is the **domain-name system** — hierarchical names read from most specific to most general, resolved by name servers, cached aggressively by every host that has resolved once. Routing is the twin job. Routers consult routing tables — configured by hand or populated by routing protocols — and use the network part of the destination address to pass a packet from its source network toward its destination network. The whole design is layered: each layer speaks only to its peer on the far machine, each adds its header on the way down and strips it on the way up, and the famous seven-layer model and its leaner Internet descendant are both just bookkeeping for that symmetry.',
  },
  {
    kind: 'para',
    text: 'At the top of that stack sits the census’s sharpest pairing. A host with a single network address can be running multiple server processes, all waiting for packets. The transport layer names them with **port numbers**, so that a packet arrives not just at a machine but at a waiting process. It is like mail: the street address finds the building, and the name on the letter finds the person inside it. The transport layer offers exactly two characters to carry it there: one that promises nothing and one that promises everything. The pairing is a named line at every level of this subject’s examinations. So take both characters slowly.',
  },
  {
    kind: 'para',
    text: 'The first character is **UDP**, the user datagram protocol: a bare-bones extension of IP with the addition of a port number, and that is nearly the whole description. It is connectionless — there is no connection setup at the beginning of the transmission to set up state, and no teardown at the end. The client simply starts sending. It is fire-and-forget: packets may be lost, packets may arrive at the receiver out of order, and the sender will never hear about either. It is up to the application to figure out these error cases and adjust, or to decide it does not care. What UDP sells is speed — nothing is paid for setup, for acknowledgment, for order. And the buyer must understand precisely what is not in the purchase.',
  },
  {
    kind: 'para',
    text: 'The second character is **TCP**, the transmission control protocol, and it is the opposite purchase. It is connection-oriented: a series of control packets between sender and receiver — the famous handshake — opens the connection and sets up state on both ends, and a matching exchange of control packets closes it gracefully. It is reliable: whenever a host sends a packet, the receiver returns an acknowledgment. If the ACK is not received before a timer expires, the sender sends that packet again. Sequence numbers in every header let the receiver put the packets in order and notice the ones missing from the stream. The abstraction the buyer receives is an in-order, uninterrupted byte stream — send bytes here, they arrive there, in order and complete. TCP polices the stream with flow control, so a fast sender does not overrun a slow receiver, and congestion control, so a busy sender does not drown the routers between them. All of it is machinery, and machinery takes time. TCP is slower than UDP, which is simply the honest price of the guarantees.',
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
    text: 'The UDP/TCP census is a standing examination line, and its distractors are always the same three moves. Invert the pairing — TCP becomes the connectionless one. A simple character swap. Launder UDP — “unreliable” becomes “unusable,” which is false: it means the guarantees live in the application, and a redundant stream such as clock ticks rides UDP happily. Hide the price — TCP’s reliability is described as free, which it is not. TCP is slower than UDP, and the slowness IS the purchase. Name the two characters exactly: UDP the connectionless fire-and-forget; TCP the connection-oriented reliable byte stream.',
  },
  {
    kind: 'para',
    text: 'The wire is built and the two transports are named. What remains is the question this lesson has been walking toward since the door opened: once the packets can cross, what crosses — and who decides? The answer splits the operating systems themselves into two postures. And it hands this book its exit.',
  },
]

// ---------------------------------------------------------------------------
// 103 part part-os103-b.ts
// ---------------------------------------------------------------------------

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
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE MIGRATION TRIO — THREE WAYS WORK CROSSES THE WIRE</text>

  <!-- site A -->
  <rect x="24" y="52" width="200" height="340" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(124, 74, 'SITE A — the user’s machine', 10.5, '#1e293b', '700')}
  <rect x="44" y="84" width="160" height="26" rx="5" fill="#2563eb"/>
  ${wtext(124, 101, 'the manager at A', 10)}
  <rect x="44" y="126" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 143, 'the copy lands here —', 9.5, '#1e293b')}
  ${dtext(124, 157, 'accesses turn local', 9.5, '#1e293b')}
  <rect x="44" y="182" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 199, 'process P at A', 9.5, '#1e293b', '700')}
  ${dtext(124, 213, 'wants a summary', 9.5, '#1e293b')}
  <rect x="44" y="250" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 267, 'process P, packed', 9.5, '#1e293b', '700')}
  ${dtext(124, 281, 'to move if it must', 9.5, '#1e293b')}
  ${dtext(124, 318, 'the whole book, one manager:', 9.5, '#334155')}
  ${dtext(124, 332, 'chapters 1–9 on one machine', 9.5, '#334155')}

  <!-- site B -->
  <rect x="536" y="52" width="200" height="340" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(636, 74, 'SITE B — where the data lives', 10.5, '#1e293b', '700')}
  <rect x="556" y="84" width="160" height="26" rx="5" fill="#2563eb"/>
  ${wtext(636, 101, 'the manager at B', 10)}
  <rect x="556" y="126" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 143, 'the big file lives here', 9.5, '#1e293b')}
  ${dtext(636, 157, '(portions on demand)', 9.5, '#1e293b')}
  <rect x="556" y="182" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 199, 'process Q, spawned at B', 9.5, '#1e293b', '700')}
  ${dtext(636, 213, 'runs beside the data', 9.5, '#1e293b')}
  <rect x="556" y="250" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 267, 'B receives the whole', 9.5, '#1e293b')}
  ${dtext(636, 281, 'process — PCB and all', 9.5, '#1e293b')}
  ${dtext(636, 318, 'a peer with its own manager,', 9.5, '#334155')}
  ${dtext(636, 332, 'memory and clock', 9.5, '#334155')}

  <!-- lane 1: data migration -->
  ${dtext(380, 134, '1 · DATA MIGRATION', 10.5, '#334155', '700')}
  <line x1="532" y1="152" x2="232" y2="152" stroke="#7c3aed" stroke-width="2"/>
  ${head(232, 152, -1, 0, '#7c3aed')}
  ${dtext(380, 170, 'the bytes themselves cross', 9.5, '#1e293b')}

  <!-- lane 2: computation migration -->
  ${dtext(380, 190, '2 · COMPUTATION MIGRATION', 10.5, '#334155', '700')}
  <line x1="228" y1="206" x2="532" y2="206" stroke="#7c3aed" stroke-width="2"/>
  ${head(532, 206, 1, 0, '#7c3aed')}
  <line x1="532" y1="220" x2="228" y2="220" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
  ${head(228, 220, -1, 0, '#d97706')}
  ${dtext(380, 238, 'the request crosses; small results return', 9.5, '#1e293b')}

  <!-- lane 3: process migration -->
  ${dtext(380, 258, '3 · PROCESS MIGRATION', 10.5, '#334155', '700')}
  <line x1="228" y1="276" x2="532" y2="276" stroke="#7c3aed" stroke-width="2"/>
  ${head(532, 276, 1, 0, '#7c3aed')}
  ${dtext(380, 294, 'the whole process crosses the wire', 9.5, '#1e293b')}

  <!-- the transfer-time rule -->
  <rect x="24" y="404" width="712" height="52" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  ${dtext(380, 426, 'THE RULE — when transferring the data costs more than executing it remotely,', 10.5, '#334155', '700')}
  ${dtext(380, 444, 'move the computation, not the data — send the request, not the bytes', 10.5, '#1e293b')}

  <!-- who drives the crossing -->
  <rect x="24" y="468" width="712" height="64" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 490, 'WHO DRIVES — network OS: the user drives the crossing (ssh · FTP/scp · Dropbox/Google Drive)', 10.5, '#7c3aed', '700')}
  ${dtext(380, 508, 'distributed OS: the system drives it — remote resources reached the same way as local ones', 10, '#1e293b')}
  ${dtext(380, 524, 'the trio: data migration · computation migration · process migration — any combination', 10, '#1e293b')}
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
      return `<rect x="150" y="${y0}" width="${r.barW}" height="36" fill="${top ? '#e2e8f0' : '#e2e8f0'}" stroke="${top ? '#2563eb' : '#7c3aed'}" stroke-width="${top ? 1.4 : 2}"/>
  ${dtext(140, y0 + 22, r.pct, 11, '#1e293b', '700', 'end')}
  ${dtext(162, y0 + 22, r.minutes, 11, '#1e293b', '700', 'start')}
  ${dtext(150 + r.barW + 10, y0 + 22, r.human, 10.5, '#7c3aed', '700', 'start')}`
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
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE FIVE-NINES LADDER — DOWNTIME PRICED AT 525,600 MINUTES A YEAR</text>
  ${bars}
  ${dividers}
  <path d="M 712 58 L 724 58 L 724 304 L 712 304" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
  ${dtext(700, 176, '1,000×', 12, '#7c3aed', '700', 'end')}
  ${dtext(700, 194, 'three decades', 9.5, '#1e293b', '400', 'end')}
  ${dtext(380, 330, 'bar length = decades of downtime (logarithmic rungs — each rung one full decade lower)', 9.5, '#334155')}
  <rect x="24" y="342" width="712" height="72" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 366, 'THE ARITHMETIC — a year holds 525,600 minutes: 365 × 24 × 60', 11, '#7c3aed', '700')}
  ${dtext(380, 386, 'downtime = 525,600 × the leftover: 1% → 5,256 · 0.1% → 525.6 · 0.01% → 52.56 · 0.001% → 5.256', 10, '#1e293b')}
  ${dtext(380, 404, 'each added nine divides the downtime by 10 — two nines to five: 10 × 10 × 10 = the 1,000× span', 10, '#1e293b')}
</svg>`
}

export const blocks103b: Block[] = [
  { kind: 'heading', text: 'Crossing the Wire: the Migration Trio' },
  {
    kind: 'para',
    text: 'An operating system meets the network in one of two postures, and the census names them both. A **network operating system** provides an environment in which users can access remote resources — the resource-sharing advantage, made real. But the access is driven BY THE USER: you reach a remote machine by logging in to it, or you bring its data to you by transferring it across. You do the walking yourself — the system just hands you the road. The posture deserves a moment of respect, because it is the posture of every machine you own. All general-purpose operating systems in use today are network operating systems, and even the embedded ones in phones are. It is the simpler posture to implement — each machine keeps its own identity, its own files, its own users. And it is the harder one to live in, for reasons this section will price precisely.',
  },
  {
    kind: 'para',
    text: 'The first doorway is remote login, and the Internet’s facility for it is ssh. It is like asking to sit at a friend’s desk in another school: you type, and their computer answers. You issue the name of a far machine. An encrypted connection forms between yours and it. The networking software then builds a transparent, bidirectional link — your keystrokes travel to a process on the remote machine, and that process’s output travels back to your screen. The remote process asks you to prove yourself, and then acts as your proxy: you compute on the far machine exactly as any local user of that machine would. Notice what did not happen, though. Your files did not follow you. Your environment did not follow you. YOU crossed, and only you.',
  },
  {
    kind: 'para',
    text: 'The second doorway is remote file transfer. Each machine maintains its own local file system. If you want a file that lives on another one, the file must be copied explicitly from there to here — the Internet’s tools are FTP and its more private, encrypted cousins such as sftp and scp. The exchange is one-directional and individual: one user, one file, one command. Another pair wanting the opposite transfer must issue their own. The third doorway is cloud storage, and you know its names — Dropbox and Google Drive, the bank’s own named examples: upload files to a cloud server, download them to the local machine, share them with other users through a web link, all through a graphical interface. The doorways multiply. The posture never changes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The paradigm-change problem',
    text: 'Notice what all three doorways demand of the person walking through them: a change of paradigms. FTP requires a command set entirely different from the normal operating-system commands. ssh requires the user to know the appropriate commands on the REMOTE system — a laptop user who lands on a UNIX machine must speak UNIX for the duration of the session. Cloud storage requires logging in through a browser or a native application, and then learning its graphical commands for upload, download and share. Users would find it more convenient not to be required to change paradigms at all. And that convenience, stated as a design brief, IS the distributed operating system: access remote resources the same way you access local ones, with the system — not the user — driving the crossing.',
  },
  {
    kind: 'para',
    text: 'So here is the second posture. In a **distributed operating system**, users access remote resources in the same way they access local resources, and the migration of data and processes from one site to another is under the operating system’s control. Depending on the goals of the system, it can implement three kinds of migration — **data migration**, **computation migration**, and **process migration** — or any combination of the three. The trio is the census’s own naming, and it is the named line at the boundary between this course and the networking course. Walk all three slowly. The figure holds them side by side.',
  },
  {
    kind: 'figure',
    caption: 'The migration trio. Site A — the user’s machine, running the manager this book built — on the left; site B — where the big file lives, a peer with its own manager, memory and clock — on the right. Lane 1, data migration: the bytes themselves cross, whole file or portions on demand, with modified parts shipped back. Lane 2, computation migration: the request crosses (an RPC, or a message that spawns process Q beside the data) and small results return. Lane 3, process migration: the runner itself crosses — the whole process, PCB and all. The rule band prices the choice: when transferring the data costs more than executing it remotely, move the computation, not the data. The driver band names who steers — the network OS makes the user drive (ssh · FTP/scp · Dropbox/Google Drive), the distributed OS drives under the hood.',
    svg: os103MigrationSvg(),
  },
  {
    kind: 'para',
    text: '**Data migration** is the bytes themselves crossing. Suppose a user on site A wants data — a file, say — that resides at site B; the system can transfer it by one of two basic methods. The first transfers the entire file to site A. From that point on, all access is local, and when the user is done, a copy of the file (if it was modified) is sent back to site B. The cost profile is brutal: even if only a modest change was made to a large file, all the data must travel. And the whole-file method has in fact been tried at scale and found too inefficient — it is, if you like, an automated file-transfer desk. The second method transfers to site A only those portions of the file needed for the immediate task. It ships another portion when another is required, and sends back only the parts that were modified. That is demand paging — chapter 6’s engine, with the wire as the disk and your access pattern as the working set — and most modern distributed systems take this road. Either way, data migration is more than the mere transfer. If the two sites represent characters or integers differently, the system must also perform data translations, because bytes that arrive unreadable have not arrived.',
  },
  {
    kind: 'para',
    text: '**Computation migration** turns the arrow around: rather than moving the data to the computation, move the computation to the data. Instead of hauling all the flour to your kitchen, you walk to the bakery and ask. The canonical job needs a summary of various large files that reside at different sites, and it is more efficient to access the files where they live and return the small results to the site that initiated the work. The census states the rule plainly: if the time to transfer the data is longer than the time to execute the remote command, the remote command should be used. The machinery comes in two flavors, both old friends by now. A remote procedure call: process P invokes a predefined procedure at the far site, the procedure executes appropriately, and the results return to P — chapter 2’s RPC kit gone wide. Or a message: process P sends word to site A, and the operating system there creates a new process Q whose function is to carry out the designated task. Q sends the needed result back through the message system when it finishes — and P may execute concurrently with Q, even with helpers running on several sites at once. Nothing forbids chaining, either: one RPC might invoke another RPC, and Q might send messages that spawn further processes at further sites still.',
  },
  {
    kind: 'para',
    text: '**Process migration** is the logical extension: the process itself, submitted at one site, is not always executed at the site where it was initiated — the entire process, or parts of it, may run at different sites. The census names the reasons a shop pays for that. Load balancing: the processes, or subprocesses, are distributed across the sites to even the workload — the fleet-wide scheduler again. Computation speedup: a single process divided into subprocesses that run concurrently on different sites cuts the total turnaround time. Hardware preference: the process has characteristics that suit a specialized processor — matrix inversion belongs on a GPU — rather than a general microprocessor. Software preference: the process requires software available at only one particular site, and the software cannot move, or it is less expensive to move the process. Data access: when the data are numerous, it is more efficient to run the process remotely, beside the large database, than to transfer all the data and run locally — the transfer-time rule, worn by a process. Two complementary techniques move the work. The system can hide the migration from the user entirely — the usual choice for load balancing and speedup among homogeneous systems. Or the user can be allowed — or required — to specify how the process migrates, the usual choice when a hardware or software preference is the reason for the trip.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the migration.',
    steps: [
      'Take the job: process P at site A must summarize three large files, and the files live at sites B, C and D. Moving all of them to A means every byte crosses the wire — just so A can keep a few summary lines.',
      'So, price the first option, data migration: three large transfers cross the wire, and even the portion method ships real bytes for a job whose outputs are small. This is the whole-file trade the Andrew file system found too inefficient, softened but not solved.',
      'Now, price the second, computation migration: send one small request to each site — an RPC to a predefined routine, or a message that spawns a helper process Q beside the data. Each summary crosses back as a small result. And the census’s rule fires directly: when the time to transfer the data exceeds the time to execute the remote command, use the remote command.',
      'Check the third, process migration: it would move P itself — justified by load balancing, computation speedup, hardware preference, software preference or data access. But this job needs none of the five reasons; P runs fine at home if the summaries come to it.',
      'Hence the trio in action, each crossing the same wire differently: data migration moves the bytes, computation migration moves the request, process migration moves the runner. And for this job the pick is computation migration — three requests out, three small results back.',
    ],
  },
  {
    kind: 'para',
    text: 'One more walk before the design issues, because the world wide web is the trio running in public. Between a web server and a web client there is data migration — the server’s files stream down to the client, which is the server doing the transferring for you. There is computation migration — a web client can trigger a database operation on the web server, the work happening where the data lives. And there is even a form of process migration — code sent from the server to the client, to be executed there in the browser. A network operating system provides most of these features. A distributed operating system makes them seamless and easily accessible. And that seamlessness, says the census, is a fair share of the reason the web grew as hugely as it did.',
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
    text: 'Whether the system or the user drives the crossing, the designer inherits five problems, and the census of five is banked and named: **failure detection**, **reconfiguration**, **recovery from failure**, **transparency**, and **scalability**. The first three are one story told in three acts — robustness, the system withstanding its failures. The last two are the standing goals the finished system is judged against. Take them in order, and take the first three as a cycle. A distributed system that can detect, reconfigure and recover is a system that treats failure as weather rather than as catastrophe.',
  },
  {
    kind: 'para',
    text: 'Act one: detection. A distributed system may suffer various kinds of hardware failure — the failure of a link, a host, or a site, and the loss of a message are the common kinds. And here is the brutal constraint that shapes everything downstream: in an environment with no shared memory, we generally cannot differentiate among link failure, site failure, host failure and message loss. We can usually detect that ONE of these failures has occurred. We cannot tell which. The instrument is the **heartbeat**. It works like a friend who calls at the same time every afternoon: silence is a signal too. Sites with a direct link between them send each other an I-am-up message at fixed intervals. A site that stops hearing can wait another period, or send an Are-you-up? probe, and repeat the procedure. The cleverest move is the detour — send the Are-you-up? by another route. If the answer comes back, the distant site is alive and the DIRECT LINK is what died. But if the time-out expires on every route, the only safe sentence remains: some type of failure has occurred. Detection, at its ceiling, learns THAT — never WHICH.',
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
    text: 'Act two: reconfiguration. The failure detected, the system must rearrange itself so that computation can continue. If a direct link has failed, the information must be broadcast to every site in the system, so that the various routing tables can be updated and the traffic routed around the wound. If the system believes a site has failed, then all sites must be notified — so that no one keeps calling a dead number. And if the failed site was serving as a central coordinator for some activity — deadlock detection, say, chapter 5’s engine gone fleet-wide — then the survivors must elect a new coordinator. The election is exactly where the deepest danger lives. It deserves its own warning.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two coordinators are worse than none',
    text: 'Remember the detection act’s ceiling: it cannot tell a dead site from an unreachable one. Suppose the coordinator site is alive but cut off behind a partition. The survivors, hearing silence, elect a new coordinator — and for a while the system runs TWO. Each coordinator, sovereign in its own partition, may initiate conflicting actions. If the coordinators are responsible for implementing mutual exclusion, two processes may be executing simultaneously in their critical sections — chapter 4’s most defended invariant, broken not by a bug but by geography. The detection ceiling is not an academic footnote. It is the crack through which the whole consistency story leaks.',
  },
  {
    kind: 'para',
    text: 'Act three: recovery. When a failed link or site is repaired, it must be integrated back into the system gracefully and smoothly — a system that holds a grudge against its repaired parts has not actually recovered. The heartbeat keeps running, which is how the repair gets noticed at all. The recovered site must notify all other sites that it is up again. And then it must catch up: it may need routing-table information, the list of sites that are down, the messages that could not be delivered while it was gone, a transaction log of unexecuted transactions, even its mail. Notice the symmetry with reconfiguration — the news flows through the same channels, in the opposite direction. Leaving the system is as choreographed as entering it.',
  },
  {
    kind: 'para',
    text: 'Then the two standing goals. **Transparency** first: ideally, a distributed system should look to its users like a conventional, centralized system. The user interface of a transparent distributed system should not distinguish between local and remote resources — users should be able to access remote resources as though they were local, and the system itself should be responsible for locating the resources and arranging the appropriate interaction. Transparency has a second face, **user mobility**: it would be convenient to allow users to log in on ANY machine in the system rather than forcing them to a specific one. A transparent system delivers it by bringing the user’s environment — the home directory, the desktop — to wherever the login happens. Authentication protocols such as LDAP carry the identity across machines, and desktop virtualization carries the session. The design goal is not that the network vanish from the machine room. It is that the network vanish from the user’s desk.',
  },
  {
    kind: 'para',
    text: '**Scalability** last: the capability of a system to adapt to increased service load. In plain words: when more guests arrive, does the party survive? Systems have bounded resources and can become completely saturated — a file server’s CPU running at a punishing utilization, or its disks’ I/O requests overwhelming the subsystem. And a scalable system is defined by two measurements: it reacts to increased load more gracefully, degrading more moderately, and its resources reach a saturated state later. The traps are honest ones. Adding new resources might solve the load problem but generate additional indirect load on other resources — new machines clog the network and raise the service loads on everything they touch. And even perfect design cannot accommodate an ever-growing load. A scalable design should withstand high service load, accommodate growth of the user community, and allow simple integration of added resources; distribution of control and data is how it earns those three clauses. The storage side has its own lever, too: compression and deduplication, cutting the bytes that must be stored — and, better still, the bytes that must cross the wire at all.',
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
    text: 'One line closes the section, and it walks chapter 7 back onstage. A **distributed file system (DFS)** is a file system whose clients, servers and storage devices are dispersed among the machines of a distributed system: service activity has to be carried out across the network, and instead of a single centralized data repository there are multiple and independent storage devices. The distinctive features are the multiplicity and autonomy of its clients and servers. And the ideal, as always, is transparency — the DFS should appear to its clients to be a conventional, centralized file system, its client interface never distinguishing local files from remote ones, the system itself locating the files and arranging the transport. The architectures split two ways. The client-server model: NFS, the most common UNIX-based DFS, built for simple and fast crash recovery. Its server is stateless, keeping no track of which client is accessing which file, so every operation must be idempotent — safe to issue more than once — and a crashed server simply comes back while the clients re-issue. And OpenAFS, built for scalability: it caches whole files on the client — the same whole-file trade you met in data migration, paid this time in cache size. The cluster-based model: a metadata server keeps the mapping of which data servers hold which chunks of which files, the chunks are replicated for survival and parallel access, and the model is the home of the big-data file systems. Chapter 7 gave you the inode, the tree and the journal. The DFS gives them a passport.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Performance transparency is the hardest face',
    text: 'The transparent ideal has a cruel twin. An ideal DFS would not merely LOOK like a local file system — it would PERFORM like one. But a remote access carries overhead a local access never dreams of: the request must be delivered to the server, the response must travel back across the network, and each direction pays the CPU cost of running the communication protocol software on top of the transfer itself. Caching — bringing the data near the client so repeated accesses never leave home — is how real distributed file systems fight the gap. And the fight never entirely ends. Performance is transparency’s last, stubborn face.',
  },
  { kind: 'heading', text: 'The Five-Nines Ladder and the Two Doorsteps' },
  {
    kind: 'para',
    text: 'Reliability was the third advantage, promised conditionally on redundancy; now price it, because priced reliability is the currency the doorsteps trade in. Availability is bought and sold in nines. A year holds 525,600 minutes. An availability promise leaves a leftover fraction. And the leftover — times 525,600 — is the downtime you bought. Illustration 1 walked the arithmetic once. The derivation, the figure and the table below hold it steady. This ladder is this lesson’s own engine, and every rung is one step from the pin.',
  },
  {
    kind: 'derivation',
    title: 'Price the ladder',
    statement: 'A year holds 525,600 minutes. An availability promise p leaves a leftover fraction (1 − p) of the year down; each added nine divides the leftover by ten.',
    steps: [
      { label: 'A year in minutes', formula: '525{,}600 = 365 \\times 24 \\times 60', explanation: 'the denominator of every availability promise — minutes per year, the engine’s fixed point.' },
      { label: 'The leftover law', formula: '\\text{downtime} = 525{,}600 \\times (1 - p)', explanation: 'the promise prices the uptime; the buyer pays for the leftover.' },
      { label: 'Two nines', formula: '525{,}600 \\times 0.01 = 5{,}256\ \\text{min} = 3.65\ \\text{days}', explanation: '99% availability — a long weekend of darkness per year.' },
      { label: 'Three nines', formula: '525{,}600 \\times 0.001 = 525.6\ \\text{min} = 8.76\ \\text{hours}', explanation: '99.9% — one working day of outage.' },
      { label: 'Four nines', formula: '525{,}600 \\times 0.0001 = 52.56\ \\text{min}', explanation: '99.99% — under an hour down per year.' },
      { label: 'Five nines', formula: '525{,}600 \\times 0.00001 = 5.256\ \\text{min}', explanation: '99.999% — about five minutes, the ladder’s top rung.' },
    ],
    result: 'each added nine divides the downtime by $10$: from two nines to five is $10 \\times 10 \\times 10$ — a $1{,}000\\times$ span, $3.65$ days against $5.256$ minutes.',
  },
  {
    kind: 'figure',
    caption: 'The five-nines ladder. Four rungs priced against 525,600 minutes a year: 99% (two nines) buys 5,256 minutes of downtime — 3.65 days; 99.9% (three) buys 525.6 minutes — 8.76 hours; 99.99% (four) buys 52.56 minutes — under an hour; 99.999% (five, the highlighted rung) buys 5.256 minutes — about five. Bar length is the decade count (logarithmic rungs — each ÷10 divider marks one full decade down); the bracket spans the 1,000× difference from two nines to five. The lower band prices the arithmetic: downtime = 525,600 × the leftover, each added nine dividing the downtime by ten.',
    svg: os103NinesLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder the way a service contract reads it. Two nines — 99% — sounds like a soaring promise, until the arithmetic prices it at 3.65 days of downtime a year: the machine is dark for a long weekend. Three nines cuts that to 8.76 hours, one working day of outage. Four nines buys 52.56 minutes, under the hour. Five nines buys 5.256 minutes — barely five minutes of darkness per year. And the ladder’s shape is its real lesson: each added nine divides the downtime by exactly ten, so the distance from two nines to five is a 1,000× difference — not an improvement but an order of magnitude, three times over. Five nines is not a slightly better two nines. It is a different species of system. And the advantages census told you what the species is made of — redundancy in hardware and in data, three decades deep.',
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

// ---------------------------------------------------------------------------
// 103 part part-os103-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.3, part c — the doorsteps, the close, the quiz, the exercises ====================
// Figure builders (SOLUTION figures, used in the exercise solutions below): THE TRANSPORT PANEL
// (UDP the connectionless fire-and-forget against TCP the connection-oriented reliable stream)
// and THE DESIGN-ISSUE RING (the five design issues as a cycle — detection → reconfiguration →
// recovery — with transparency and scalability as the two standing goals).

function os103TransportPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 468" role="img" aria-label="The transport panel, UDP against TCP. Left panel, UDP — connectionless and fire-and-forget: a request crosses from client to server, the server fires a stream of datagrams back, one is dropped and nobody retransmits it; no setup, no teardown, no ACK — loss and reordering land on the application; port numbers name the processes. Right panel, TCP — connection-oriented and reliable: the handshake opens state on both ends, sequence numbers ride every packet, each packet is acknowledged, a lost packet’s timer expires and it is resent — an in-order, uninterrupted byte stream, steadied by flow and congestion control. The band beneath states the census: UDP the fastest with no guarantees, TCP the slower price of the guarantees." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TRANSPORT PANEL — UDP AGAINST TCP</text>

  <!-- UDP panel -->
  <rect x="24" y="44" width="348" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(198, 66, 'UDP — CONNECTIONLESS · FIRE-AND-FORGET', 11, '#1e293b', '700')}
  <line x1="90" y1="84" x2="90" y2="336" stroke="#334155" stroke-width="2"/>
  <line x1="306" y1="84" x2="306" y2="336" stroke="#334155" stroke-width="2"/>
  ${dtext(90, 354, 'client', 10, '#334155', '600')}
  ${dtext(306, 354, 'server', 10, '#334155', '600')}
  ${dtext(198, 99, 'the request', 9.5, '#1e293b')}
  <line x1="94" y1="110" x2="302" y2="110" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(302, 110, 1, 0, '#7c3aed')}
  <line x1="302" y1="138" x2="94" y2="138" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(94, 138, -1, 0, '#7c3aed')}
  <line x1="302" y1="162" x2="94" y2="162" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(94, 162, -1, 0, '#7c3aed')}
  <line x1="302" y1="190" x2="238" y2="190" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="216" y1="182" x2="232" y2="198" stroke="#dc2626" stroke-width="2"/>
  <line x1="216" y1="198" x2="232" y2="182" stroke="#dc2626" stroke-width="2"/>
  ${dtext(198, 208, 'dropped — nobody retransmits', 9.5, '#dc2626', '700')}
  <line x1="302" y1="218" x2="94" y2="218" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(94, 218, -1, 0, '#7c3aed')}
  ${dtext(198, 252, 'no setup · no teardown · no ACK', 9.5, '#1e293b')}
  ${dtext(198, 268, 'the sender fires and forgets —', 9.5, '#1e293b')}
  ${dtext(198, 284, 'loss + reordering land on the application', 9.5, '#1e293b')}
  ${dtext(198, 304, 'port numbers name the processes', 9.5, '#334155')}

  <!-- TCP panel -->
  <rect x="388" y="44" width="348" height="330" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(562, 66, 'TCP — CONNECTION-ORIENTED · RELIABLE', 11, '#1e293b', '700')}
  <line x1="454" y1="84" x2="454" y2="336" stroke="#334155" stroke-width="2"/>
  <line x1="670" y1="84" x2="670" y2="336" stroke="#334155" stroke-width="2"/>
  ${dtext(454, 354, 'client', 10, '#334155', '600')}
  ${dtext(670, 354, 'server', 10, '#334155', '600')}
  ${dtext(562, 96, 'the handshake opens state on both ends', 9.5, '#1e293b')}
  <line x1="458" y1="104" x2="666" y2="104" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3"/>
  ${head(666, 104, 1, 0, '#334155')}
  <line x1="666" y1="116" x2="458" y2="116" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3"/>
  ${head(458, 116, -1, 0, '#334155')}
  ${dtext(562, 136, 'the request — sequence numbers ride', 9.5, '#1e293b')}
  <line x1="458" y1="144" x2="666" y2="144" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(666, 144, 1, 0, '#7c3aed')}
  <line x1="666" y1="172" x2="458" y2="172" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(458, 172, -1, 0, '#7c3aed')}
  <line x1="458" y1="186" x2="666" y2="186" stroke="#d97706" stroke-width="1.3"/>
  ${head(666, 186, 1, 0, '#d97706')}
  ${dtext(562, 203, 'each packet is ACKed', 9.5, '#1e293b')}
  <line x1="666" y1="224" x2="604" y2="224" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="580" y1="216" x2="596" y2="232" stroke="#dc2626" stroke-width="2"/>
  <line x1="580" y1="232" x2="596" y2="216" stroke="#dc2626" stroke-width="2"/>
  ${dtext(562, 242, 'no ACK — the timer expires', 9.5, '#dc2626', '700')}
  <line x1="666" y1="258" x2="458" y2="258" stroke="#7c3aed" stroke-width="2"/>
  ${head(458, 258, -1, 0, '#7c3aed')}
  ${dtext(562, 276, 'the lost packet is resent', 9.5, '#1e293b')}
  ${dtext(562, 298, 'ACKs · timers · sequence numbers', 9.5, '#1e293b')}
  ${dtext(562, 314, 'an in-order, uninterrupted byte stream', 9.5, '#1e293b')}
  ${dtext(562, 330, 'flow + congestion control steady it', 9.5, '#1e293b')}

  <!-- the census band -->
  <rect x="24" y="388" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  ${dtext(380, 410, 'THE CENSUS — UDP: connectionless, fire-and-forget, no guarantees, and the fastest', 10.5, '#334155', '700')}
  ${dtext(380, 430, 'TCP: connection-oriented, reliable, in-order byte stream — the slower price of the guarantees', 10.5, '#1e293b')}
</svg>`
}

function os103DesignIssuesRingSvg(): string {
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
  const card = (x: number, y: number, title: string, lines: string[]) => {
    const cx = x + 95
    const body = lines
      .map((l, i) => `<text x="${cx}" y="${y + 36 + i * 13}" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo} ${F}>${l}</text>`)
      .join('\n  ')
    return `<rect x="${x}" y="${y}" width="190" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${cx}" y="${y + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${title}</text>
  ${body}`
  }
  return `<svg viewBox="0 0 760 476" role="img" aria-label="The design-issue ring: five cards arranged in a cycle. Failure detection — heartbeat I-am-up beats; an Are-you-up? probe by another route; with no shared memory you learn THAT something failed, never WHICH. Reconfiguration — broadcast the failure, update routing tables, stop using the site, elect a new coordinator; a partition risks two coordinators. Recovery — the repaired site rejoins: notify all, then catch up on routing tables, down-lists, undelivered messages, transaction logs and mail. Transparency — the system should look like a conventional centralized one; the interface must not tell LOCAL from REMOTE. Scalability — adapt to increased load: degrade moderately, saturate later, grow without a redesign. Orange arrows walk a failure clockwise from detection through reconfiguration to recovery; the dashed arrow closes the cycle; the dashed teal link joins the two goals." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE DESIGN-ISSUE RING — FIVE CARDS, ONE CYCLE</text>
  ${card(285, 80, 'FAILURE DETECTION', ['heartbeat: I-am-up beats; an', 'Are-you-up? probe by another', 'route — with no shared memory', 'you learn THAT, never WHICH'])}
  ${card(437, 189, 'RECONFIGURATION', ['broadcast the failure · update', 'routing tables · stop using the', 'site · elect a new coordinator —', 'a partition risks TWO of them'])}
  ${card(437, 287, 'RECOVERY', ['the repaired site rejoins:', 'notify all, then catch up —', 'routing tables, down-lists,', 'undelivered messages, logs, mail'])}
  ${card(133, 287, 'TRANSPARENCY', ['the system should look like a', 'conventional centralized one —', 'the interface must not tell', 'LOCAL from REMOTE; users roam'])}
  ${card(133, 189, 'SCALABILITY', ['adapt to increased load —', 'degrade moderately, saturate', 'later; grow without a redesign;', 'spares are reliability too'])}
  <line x1="448" y1="158" x2="492" y2="192" stroke="#7c3aed" stroke-width="2"/>
  ${head(492, 192, 44, 34, '#7c3aed')}
  ${dtext(505, 150, 'the failure walk', 9.5, '#7c3aed', '700', 'start')}
  <line x1="532" y1="274" x2="532" y2="284" stroke="#7c3aed" stroke-width="2"/>
  ${head(532, 288, 0, 1, '#7c3aed')}
  <path d="M 443 305 C 420 260 402 210 385 172" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>
  ${head(385, 172, -17, -38, '#d97706')}
  <line x1="327" y1="329" x2="433" y2="329" stroke="#059669" stroke-width="1.4" stroke-dasharray="5 4"/>
  ${head(327, 329, -1, 0, '#059669')}
  ${head(433, 329, 1, 0, '#059669')}
  ${dtext(380, 348, 'the standing goals', 9.5, '#334155', '700')}
  <rect x="24" y="392" width="712" height="60" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 416, 'THE CENSUS — FIVE design issues: failure detection · reconfiguration · recovery from failure', 10.5, '#7c3aed', '700')}
  ${dtext(380, 436, 'transparency · scalability — the first three walk a failure; the last two hold the whole system up', 10, '#1e293b')}
</svg>`
}

export const blocks103c: Block[] = [
  {
    kind: 'para',
    text: 'Here is the shape of the handover, and the census states it in three lines. Distributed Systems networks the managers: the one machine this book built becomes many machines that must cooperate — and the cooperating is a discipline of its own. Cloud Computing rents them at scale: the manager you now understand is rented by the hour, in the thousands, by people who will never see the machine room. And the case studies continue on the Drive — the living-system discipline that chapter 8 began and the one-page ladder completed does not end with this book. It continues where the machines are many.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The doorstep census — the book’s contract',
    text: 'Distributed Systems networks the managers · Cloud Computing rents them at scale · the case studies continue on the Drive. In five-year-old words: first, the little computers learn to share and work as one team — that is Distributed Systems, the team’s coach. Then somebody rents the whole team out by the hour to anyone who needs it — that is Cloud Computing. And the practice machines you get to take apart live on the Drive. And one boundary is drawn honestly: the IaaS/PaaS/SaaS ladder — infrastructure, platform and software as a service — is the Cloud Computing book’s spine, not this book’s last page. This lesson DECLARES the cross-reference; it does not duplicate the theory. The two doorsteps are named, and the door itself is marked.',
  },
  {
    kind: 'para',
    text: 'Take the first doorstep slowly, because it is this book’s closest heir. Everything in this lesson — the definition census with its LOCAL/REMOTE asymmetry, the three advantages, the LAN/WAN pair and the two transports, the migration trio, the five design issues, the ladder — is the opening vocabulary of the distributed-systems study. What changes across the doorstep is the unit of study. This book managed one machine and treated the network as a door. The next book starts on the far side of that door, where the system IS many machines and the questions become consistency, coordination and agreement — how do nodes that share nothing decide anything together? You are walking through with a complete manager in your kit. The next book is the manager, networked.',
  },
  {
    kind: 'para',
    text: 'The second doorstep changes the verb: where distributed systems network the managers, cloud computing rents them at scale. The fleet is elastic — machines by the hour, storage by the terabyte. And everything this book held fixed (one manager, one machine, one owner) the cloud varies by the thousand. Chapter 9 already rehearsed the smaller version of this move: the hypervisor rents one physical machine to many systems. The cloud rents many physical machines to anyone at all. But the theory of what is rented — infrastructure as a service, platform as a service, software as a service, the whole service ladder — is the next book’s spine. And a final chapter that pretended to teach it in three paragraphs would be lying to you twice: once about the depth, and once about the boundary. The door is declared; walk through it in the next book.',
  },
  {
    kind: 'para',
    text: 'And the case studies continue on the Drive. This book’s practice pole walked one living system end to end — the single tree, the permissions arithmetic, the journaling, the loadable modules — and the synthesis chapter mapped the whole arc onto it. The case-study discipline survives this doorstep. On the Drive, the distributed and cloud systems themselves are taken apart the same way — the manager’s census running on machines you will never touch but now completely understand. The Linux pole was one living system. The Drive is the living system, networked.',
  },
  {
    kind: 'para',
    text: 'So the book ends where it began, with one machine — except that you now know what is inside it, and what is beyond it. Ten stations, boot to guard: the manager grew a mode bit, then processes, then a scheduler, then locks and monitors, then deadlock machinery, then memory and pages, then files and journals, then a practice pole and a real tree, then the guard and the hypervisor. And this chapter laddered it onto one page, repriced its engines, and walked it to the door. The manager of one machine is one node of a larger machine. The shelf continues — Distributed Systems, then Cloud Computing, next on the shelf — and the case studies continue on the Drive. You know what a node is now: it is everything in this book, running LOCAL, with everything else REMOTE.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The synthesis payoff: what survives the wire',
    text: 'Run the book’s census one last time, as survivals. The mode bit and the gates still guard every node in the fleet. fork/exec/wait still make the far helpers — process Q, spawned at site B to run beside the data, is chapter 2’s trio wearing a passport. The scheduler becomes load balancing; mutual exclusion becomes the coordinator’s danger; demand paging becomes portioned data migration; chapter 7’s files become the distributed file system; the access matrix still guards each node’s objects; the hypervisor’s rental becomes the cloud’s. Nothing you learned is wasted by the wire — the wire is where it all gets hired.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the boundary is a named line',
    text: 'The distributed/OS boundary is named NET ground in the examination ledger: the migration trio (data, computation, process) and the five design issues (failure detection, reconfiguration, recovery, transparency, scalability) are the listed items, with the UDP/TCP census and the definition’s LOCAL/REMOTE asymmetry as their standard companions. The UGC NET line draws the same boundary from the other side. Expect the scenario match and the census recital — and expect the distractors to be neighbors: load balancing offered as a fourth advantage, transparency offered as part of the definition, the transport characters swapped or laundered. This lesson priced every one of them.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Distributed Systems (the doorstep)', def: 'the shelf’s next OS-side book: it networks the managers — one machine’s machinery becomes many machines’ cooperation.' },
      { term: 'Cloud Computing (the doorstep)', def: 'the shelf’s renting doorstep: it rents the managers at scale — machines by the hour, planetary fleets.' },
      { term: 'the IaaS/PaaS/SaaS ladder', def: 'the cloud service ladder — infrastructure, platform and software as a service. Its theory belongs to the Cloud Computing book; this lesson declares the cross-reference, it does not duplicate it.' },
      { term: 'availability (the nines)', def: 'the uptime promise, priced in nines against 525,600 minutes a year — each added nine divides the downtime by ten.' },
      { term: 'five nines', def: '99.999% availability — 5.256 minutes of downtime a year; the ladder’s top rung, bought with redundancy in hardware and data.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'You are one node in a distributed system. How does the definition census classify everything from your point of view?',
        options: [
          'The rest of the nodes and their resources are REMOTE; its own resources are LOCAL — the nodes are loosely coupled on a communication network.',
          'The rest are LOCAL and its own are REMOTE — the wire inverts the view, which is why remote login feels foreign.',
          'Everything is LOCAL — a distributed system is defined by transparency, so no node can even tell the network is there.',
          'The rest are VIRTUAL and its own are PHYSICAL — chapter 9’s hypervisors stand between every pair of nodes.',
          'The rest are CLIENTS and its own are SERVERS — every node in the census serves the others across the wire.',
        ],
        answer: 0,
        explain: 'The definition census is asymmetric on purpose. A distributed system is a collection of loosely coupled nodes interconnected by a communication network, and from any node’s point of view the rest of the nodes and their respective resources are remote while its own resources are local — the first option states exactly that. Option 1 inverts the asymmetry: the wire does not flip LOCAL and REMOTE, it creates the distinction. Option 2 confuses the definition with one of the design issues — transparency is the GOAL that the built system should look centralized, not a fact of the definition, and if everything were already local there would be nothing left to hide. Option 3 drags in chapter 9’s hypervisor ladder, which manages machines one level up on a single host — virtualization is not the coupling here, and the nodes are physical peers of a network. Option 4 confuses the view with one node configuration: client-server is one of the three arrangements (peer-to-peer and hybrid are the others), and even in it a server’s own resources are local to the server.',
      },
      {
        q: 'A shop promises you 99.99% availability. Priced against 525,600 minutes in a year, how much downtime does the promise buy?',
        options: [
          '5,256 minutes — about 3.65 days down a year.',
          '525.6 minutes — about 8.76 hours down a year.',
          '52,560 minutes — about five weeks down a year.',
          '525.6 seconds — a bit under nine minutes a year.',
          '52.56 minutes — under an hour down a year.',
        ],
        answer: 4,
        explain: 'Count the nines: the promise has four. Four nines leaves a 0.01% leftover, and 525,600 × 0.0001 = 52.56 minutes — under an hour — so the last option is right. Option 0 is the two-nines rung (1% → 5,256 minutes = 3.65 days), two nines short of the promise. Option 1 is the three-nines rung (0.1% → 525.6 minutes = 8.76 hours), one nine short. Option 2 slips the decimal the other way: 52,560 minutes would be a 10% leftover — a rung worse than even two nines, and not on the ladder at all. Option 3 keeps the digits of the three-nines rung but swaps the unit: 525.6 minutes is 8.76 hours, not 525.6 seconds — the ladder prices minutes, and a unit slip is the classic laundered wrong answer. The ladder’s law is the check: each added nine divides the downtime by ten — 5,256 → 525.6 → 52.56 → 5.256.',
      },
      {
        q: 'A shop builds a distributed system for THREE named reasons — the advantages census. What does it read?',
        options: [
          'Resource sharing, load balancing, and transparency.',
          'Resource sharing, computation speedup, and reliability.',
          'Transparency, scalability, and robustness.',
          'Data migration, computation migration, and process migration.',
          'Naming, routing, and connection management.',
        ],
        answer: 1,
        explain: 'The advantages census is three named items: resource sharing (remote files, distributed databases, remote specialized hardware), computation speedup (partitioned subcomputations running concurrently, with load balancing moving work off overloaded sites), and reliability (one site fails, the rest continue, on redundancy in hardware and data) — the second option. Option 0 promotes mechanisms to headings: load balancing is the named cousin INSIDE computation speedup, and transparency is a design issue, not an advantage. Option 2 lists the design-issue family — transparency and scalability are two of the five design issues, and robustness is the umbrella over the first three of them. Those are goals the built system is judged against, not the reasons for building. Option 3 recites the migration trio — the three ways work crosses the wire once the system exists. Option 4 names the communication-structure jobs — naming and name resolution, routing, connections — the wire’s own plumbing rather than the system’s payoff.',
      },
      {
        q: 'The two transports each carry a character — one promises nothing, one promises everything. Which pairing is the right one?',
        options: [
          'TCP is the connectionless fire-and-forget; UDP is the connection-oriented reliable stream.',
          'Both are connection-oriented — UDP merely adds port numbers to the same guarantees.',
          'UDP is the connectionless fire-and-forget; TCP is the connection-oriented reliable stream.',
          'UDP is reliable because its checksum repairs losses; TCP is fast because its handshake is optional.',
          'Neither is connection-oriented — connections live down in the network layer, where IP routes the stream.',
        ],
        answer: 2,
        explain: 'The census: UDP is the connectionless, fire-and-forget transport — no setup, no teardown, no ACK; packets can be lost and can arrive out of order, and the application copes. TCP is the connection-oriented, reliable transport — a handshake opens state on both ends, ACKs and timers retransmit losses, sequence numbers restore order, and the result is an in-order, uninterrupted byte stream, with flow control and congestion control steadying it. TCP is the slower price of those guarantees — the third option. Option 0 simply swaps the two characters. Option 1 erases the distinction the census exists to draw: UDP’s whole character is that it guarantees nothing. Option 3 invents powers for both — a checksum can detect damage, not repair loss, and the handshake is never optional in TCP; it is what connection-oriented means. Option 4 pushes connections to the wrong layer: IP routes datagrams and promises nothing, and it is the transport layer above IP that makes and keeps the connection.',
      },
      {
        q: 'A distributed system must honor FIVE design issues — the census banked at 19.5. Which list is it?',
        options: [
          'Failure detection, reconfiguration, recovery, naming, and routing.',
          'Failure detection, transparency, scalability, load balancing, and redundancy.',
          'Transparency, scalability, robustness, migration, and resource sharing.',
          'Failure detection, reconfiguration, recovery from failure, transparency, and scalability.',
          'Reconfiguration, recovery, transparency, scalability, and portability.',
        ],
        answer: 3,
        explain: 'The census of five: failure detection (the heartbeat and its ceiling), reconfiguration (broadcast, route around, elect anew), recovery from failure (the repaired site rejoins and catches up), transparency (look like a conventional centralized system), and scalability (adapt to increased load) — the fourth option. Option 0 replaces the last two issues with naming and routing, which are communication-structure jobs the wire performs for the system, not design issues of the system itself. Option 1 substitutes mechanisms for issues: load balancing lives inside computation speedup, and redundancy in hardware and data is the CONDITION reliability rides on — both are how you honor the census, not items of it. Option 2 mixes two design issues (transparency, scalability) with the umbrella over the first three (robustness) and two censuses from other sections (migration, resource sharing). Option 4 keeps four of the five but sneaks in portability — a compiler’s virtue, not on this census — while silently dropping failure detection, the issue every other one answers.',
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
            q: 'Say the definition census and the node-configuration census from memory: what is a distributed system, how does one node see the rest, and in what three ways can the nodes arrange themselves? Then sort three scenes — a video call between two laptops, a file pulled from a departmental server, and a file-sharing swarm.',
            solution: [
              'Take the definition: a distributed system is a collection of loosely coupled nodes interconnected by a communication network — no shared memory, no shared clock, each node running its own complete manager.',
              'So, take the view from one node: the rest of the nodes and their resources are REMOTE, while its own resources are LOCAL — every later census hangs from that asymmetry.',
              'Now, the three configurations: client-server, where one node (the server) holds a resource another (the client) wants; peer-to-peer, where there are no servers and no clients and the nodes share equal responsibilities; and hybrid, the two mixed in one system.',
              'Check the three scenes: the two laptops are peers — each sends and receives, neither owns the call — so peer-to-peer; the departmental pull is client-server — the server holds the file, the client asks to use it; the swarm is peer-to-peer at heart with server-ish trackers helping — a hybrid.',
              'Hence the cold read: one definition, one LOCAL/REMOTE asymmetry, three configurations — and every real system is some blend of the three.',
            ],
            answer: 'loosely coupled nodes on a communication network · the rest REMOTE, its own LOCAL · client-server, peer-to-peer, hybrid',
          },
          {
            q: 'A shop quotes 99.9% availability. Work out the downtime per year from 525,600 minutes, say it in hours, and give the rule that ties each added nine to the downtime.',
            solution: [
              'Take the year in minutes: 365 × 24 × 60 = 525,600 — the denominator every availability promise is priced against.',
              'So, take the leftover: 100% − 99.9% = 0.1% — the fraction of the year the promise permits to be dark.',
              'Now, multiply: 525,600 × 0.001 = 525.6 minutes of downtime.',
              'Check the conversion: 525.6 ÷ 60 = 8.76 hours down per year — one working day of outage.',
              'Hence the ladder’s rule: each added nine divides the downtime by ten — 99% buys 5,256 minutes (3.65 days), 99.99% buys 52.56 minutes, 99.999% buys 5.256 minutes, and the span from two nines to five is 10 × 10 × 10 = a 1,000× difference.',
            ],
            answer: '525.6 minutes = 8.76 hours a year; each added nine divides the downtime by ten',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Pick the transport for two jobs — a live clock-tick feed that shrugs off an occasional lost tick, and a file transfer that must arrive whole and in order. Defend each pick with the transport census.',
            solution: [
              'Take the census: UDP is the connectionless, fire-and-forget transport — no setup, no teardown, no ACK, loss and reordering land on the application; TCP is the connection-oriented, reliable transport — handshake, ACKs, timers and sequence numbers deliver an in-order, uninterrupted byte stream, at a slower pace.',
              'So, take the clock feed: a lost tick is stale the moment it is lost — retransmitting it would waste the wire and arrive too late to matter — so fire-and-forget fits, and the application simply shrugs at the gap.',
              'Now, take the file: it must arrive complete and in order, so the guarantees must live somewhere; TCP’s machinery delivers them — every packet acknowledged, a lost packet’s timer expiring, the retransmit closing the hole, the sequence numbers keeping the stream straight.',
              'Check the price: TCP is slower than UDP — the handshake, the state, the retransmissions are the purchase price of the guarantees; a redundant tick stream would not pay it, a file transfer happily does.',
              'Hence the pairing: clock on UDP, file on TCP — reliability is a purchase, and only one of the two jobs is buying.',
            ],
            answer: 'the clock-tick feed rides UDP; the file rides TCP — reliability is a purchase, not a default',
            figures: [
              {
                caption: 'The transport panel for the pairing: UDP fires and forgets — the dropped datagram is never retransmitted; TCP handshakes, ACKs, times out and resends — the byte stream arrives in order and complete.',
                svg: os103TransportPanelSvg(),
              },
            ],
          },
          {
            q: 'A job at site A must summarize three large files that live at sites B, C and D. Walk the migration trio and price each crossing. Then pick one — and name the census rule that decides it.',
            solution: [
              'Take the trio: data migration moves the bytes; computation migration moves the request — an RPC, or a message that spawns a helper process Q beside the data; process migration moves the runner itself.',
              'So, price data migration: three large files cross the wire to A — every byte traveling so A can keep a few summary lines; this is the whole-file trade the Andrew file system found too inefficient, and even the portion method ships real bytes for a small-result job.',
              'Now, price computation migration: one small request to each site — an RPC to a predefined routine, or a message that spawns Q — and each summary crosses back as a small result; the census’s rule fires directly: when the time to transfer the data exceeds the time to execute the remote command, the remote command should be used.',
              'Check process migration: it would move the summarizer itself, justified by load balancing, computation speedup, hardware preference, software preference or data access — but the job needs none of the five reasons; the summaries can come to P.',
              'Hence the pick: computation migration — three requests out, three small results back, and the large files never leave home.',
            ],
            answer: 'computation migration — three requests out, three small results back, by the transfer-time rule',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The site serving as the system’s central deadlock-detection coordinator — chapter 5’s engine, gone fleet-wide — crashes. Walk the five design issues the survivors must now honor. Walk them in the order the failure walks them.',
            solution: [
              'Take the failure first: the coordinator’s site is down — and with no shared memory, the survivors cannot tell a site failure from a link failure or a lost message; the most they can detect is that something failed.',
              'So, failure detection: the heartbeat’s I-am-up beats stop arriving; an Are-you-up? probe is sent and times out; a probe by another route that goes unanswered leaves only the safe sentence — some type of failure has occurred.',
              'Now, reconfiguration: broadcast the failure so every site updates its routing tables and stops using the dead site’s services — and elect a new deadlock-detection coordinator, the crucial and dangerous step.',
              'Check the danger and the recovery: the crashed-looking site may be alive but partitioned, so two coordinators may reign at once and break mutual exclusion — and when the real repair happens, the recovered site must announce itself and catch up on routing tables, down-lists, undelivered messages, transaction logs and mail before it rejoins.',
              'Hence the two standing issues that flank the walk: transparency — the surviving users should still see one conventional, centralized system — and scalability — the election, the catch-up and the watch must all hold as sites are added, not only as they fail.',
            ],
            answer: 'detect (heartbeat, THAT not WHICH) → reconfigure (broadcast, stop using, elect — beware two coordinators) → recover (announce, catch up, rejoin), with transparency and scalability standing over the whole walk',
            figures: [
              {
                caption: 'The design-issue ring for the coordinator crash: detection (the heartbeat), reconfiguration (broadcast, route around, elect anew — beware two coordinators), recovery (rejoin and catch up), with transparency and scalability standing on either side.',
                svg: os103DesignIssuesRingSvg(),
              },
            ],
          },
          {
            q: 'A shop running at two nines wants five. Derive all four rungs of the ladder from 525,600 minutes and state the 1,000× span. Then name which advantage the promise prices — and what the census says the top rung is made of.',
            solution: [
              'Take the year: 525,600 minutes — 365 × 24 × 60 — and the leftover law: downtime = 525,600 × (1 − p), where p is the promise.',
              'So, price the bottom rungs: 99% leaves 1%, and 525,600 × 0.01 = 5,256 minutes = 3.65 days; 99.9% leaves 0.1%, and 525,600 × 0.001 = 525.6 minutes = 8.76 hours.',
              'Now, price the top rungs: 99.99% leaves 0.01% → 52.56 minutes; 99.999% leaves 0.001% → 5.256 minutes — barely five minutes of darkness a year.',
              'Check the span: each added nine divides the downtime by ten, so two nines to five is 10 × 10 × 10 = a 1,000× difference — 3.65 days against 5.256 minutes is not an improvement, it is three orders of magnitude.',
              'Hence the census reading: the promise prices RELIABILITY, the third advantage — one site fails, the rest continue — and the top rung is made of the condition the census names: redundancy in hardware and in data, three decades deep; five nines is not luck, it is a parts list.',
            ],
            answer: '5,256 min · 525.6 min · 52.56 min · 5.256 min — a 1,000× span; the promise prices reliability, bought with redundancy in hardware and data',
          },
          {
            q: 'Say the doorstep census from memory: what does Distributed Systems do with the manager, what does Cloud Computing do with it, where does the IaaS/PaaS/SaaS theory live, and where do the case studies continue?',
            solution: [
              'Take the first doorstep: Distributed Systems networks the managers — the one machine this book built becomes many machines that must cooperate, and the cooperating is a discipline of its own.',
              'So, take the second: Cloud Computing rents the managers at scale — machines by the hour, planetary fleets; everything this book held fixed, the cloud varies by the thousand.',
              'Now, draw the boundary honestly: the IaaS/PaaS/SaaS ladder — infrastructure, platform and software as a service — is the Cloud Computing book’s spine; this lesson DECLARES the cross-reference rather than duplicating the theory.',
              'Check the case studies: they continue on the Drive — the living-system discipline that walked one Linux system end to end now takes the distributed and cloud systems apart the same way.',
              'Hence the doorsteps in one line: network the managers, then rent them at scale — and the manager leaves this book as one node of a larger machine.',
            ],
            answer: 'Distributed Systems networks the managers · Cloud Computing rents them at scale · IaaS/PaaS/SaaS belongs to the Cloud Computing book (declared, not duplicated) · the case studies continue on the Drive',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 10R part part-os10R-a.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 10.R — ‘Unit 10 and Book Completion Review’ — part A
// (builders for the two opening figures — THE BOOK-COMPLETION CENSUS
// and THE BOOK MAP — plus the FIRST third of the lesson: the opening
// unit census of the three seats, the book-completion census restated
// exactly from the pin table (10 of 10 chapters, 47 lessons, the three
// four-seat chapters ch.3 / ch.9 / ch.10), Illustration 1 the census
// recalled, and the first half of the concept map walked edge by edge.)
// Pinned ground: pins-os10.txt sections A-D, quoted exactly; quiz key
// V-OS10R [2, 1, 0, 3, 4] lives in part C.
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 1 — THE BOOK-COMPLETION CENSUS. The final shape as one
// shelf: ten chapter cards carrying their lesson pips (5, 5, 4, 5, 5,
// 5, 5, 5, 4, 4 — the three four-seat chapters edged orange), the
// summation strip 5+5+4+5+5+5+5+5+4+4 = 47 lessons on 10 of 10
// chapters, and the unit census beneath: the three seats and this
// review, each with its engine-verified witnesses.
// ---------------------------------------------------------------------
function os10RCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const chapters = [
    { n: 'CH. 1', c: 5 }, { n: 'CH. 2', c: 5 }, { n: 'CH. 3', c: 4 }, { n: 'CH. 4', c: 5 },
    { n: 'CH. 5', c: 5 }, { n: 'CH. 6', c: 5 }, { n: 'CH. 7', c: 5 }, { n: 'CH. 8', c: 5 },
    { n: 'CH. 9', c: 4 }, { n: 'CH. 10', c: 4 },
  ]
  let cards = ''
  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i]
    const x = 24 + i * 100
    const four = ch.c === 4
    const fill = four ? '#e2e8f0' : '#e2e8f0'
    const stroke = four ? '#7c3aed' : '#2563eb'
    const ink = four ? '#7c3aed' : '#1e293b'
    cards += `
<rect x="${x}" y="96" width="90" height="158" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${four ? 1.8 : 1.3}"/>
<text x="${x + 45}" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="${ink}" ${halo}>${ch.n}</text>`
    for (let j = 0; j < ch.c; j++) {
      cards += `\n<rect x="${x + 39}" y="${126 + j * 17}" width="12" height="12" rx="3" fill="${four ? '#7c3aed' : '#2563eb'}" fill-opacity="0.7"/>`
    }
    cards += `\n<text x="${x + 45}" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo}>${ch.c}</text>`
  }
  const seats = [
    {
      t: '10.1 · THE ONE-PAGE LADDER',
      l: ['ten chapters × flagship', 'mechanisms · the ten-station arc ·', 'Linux 1991, the 80386'],
    },
    {
      t: '10.2 · THE CRAFT CENSUS',
      l: ['Gantt 13.5 vs 9.5 · Banker', 'P2 → P3 → P1 · EAT 140 ns ·', 'fork: 2⁴ = 16 processes'],
    },
    {
      t: '10.3 · THE DOORSTEPS',
      l: ['the advantages census · the', 'migration trio · five design', 'issues · the five-nines ladder'],
    },
    {
      t: '10.R · THIS REVIEW',
      l: ['the book census · the concept', 'map walked edge to edge · the', 'week plan · the shelf doorstep'],
    },
  ]
  let seatCards = ''
  for (let i = 0; i < seats.length; i++) {
    const x = 24 + i * 252
    seatCards += `
<rect x="${x}" y="312" width="240" height="118" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
<text x="${x + 120}" y="334" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>${seats[i].t}</text>`
    for (let j = 0; j < seats[i].l.length; j++) {
      seatCards += `\n<text x="${x + 120}" y="${356 + j * 17}" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>${seats[i].l[j]}</text>`
    }
  }
  return `<svg viewBox="0 0 1040 470" role="img" aria-label="The book-completion census: ten chapter cards, each carrying its lesson count as a column of pips — chapters 1 and 2 with five pips, chapter 3 with four, chapters 4 through 8 with five, chapters 9 and 10 with four, the three four-seat chapters edged orange. The summation strip reads 5 plus 5 plus 4 plus 5 plus 5 plus 5 plus 5 plus 5 plus 4 plus 4 equals 47 lessons on 10 of 10 chapters. Beneath it the unit census: seat 10.1 the one-page ladder, ten chapters with flagship mechanisms, the ten-station arc and the Linux census of 1991 and the 80386; seat 10.2 the craft census — the Gantt pair at 13.5 against 9.5, the Banker walk P2 then P3 then P1, the 140-nanosecond EAT and the 16-process fork count; seat 10.3 the doorsteps — the advantages census, the migration trio, the five design issues and the five-nines ladder; and seat 10.R, this review." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="900" cy="74" r="2"/>
    <circle cx="90" cy="290" r="2"/><circle cx="640" cy="296" r="2"/><circle cx="980" cy="288" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE BOOK-COMPLETION CENSUS — the OS book closes complete</text>
  <text x="520" y="56" text-anchor="middle" font-size="11.5" fill="#059669" ${halo}>10 of 10 chapters · 47 lessons · the three four-seat chapters: ch.3, ch.9, ch.10</text>${cards}
  <text x="532" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>5 + 5 + <tspan fill="#7c3aed">4</tspan> + 5 + 5 + 5 + 5 + 5 + <tspan fill="#7c3aed">4</tspan> + <tspan fill="#7c3aed">4</tspan> = 47 lessons · 10 of 10 chapters</text>${seatCards}
  <text x="520" y="456" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the orange edges are the four-seat chapters — every count engine-verified in the pin table; the review seat is a taught lesson, not a colophon</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 2 — THE BOOK MAP. The whole arc as one route: the ten
// stations boot → process → schedule → synchronize → deadlock →
// memory → file → practice → guard → synthesis (boustrophedon, the
// route folding at deadlock), each carrying its chapter and flagship
// mechanism, ending in the doorstep strip: Distributed Systems and
// Cloud Computing, with the case studies continuing on the Drive.
// ---------------------------------------------------------------------
function os10RBookMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const arrowR = (x: number, cy: number): string =>
    `<line x1="${x + 178}" y1="${cy}" x2="${x + 195}" y2="${cy}" stroke="#d97706" stroke-width="1.6"/><polygon points="${x + 203},${cy} ${x + 195},${cy - 4.5} ${x + 195},${cy + 4.5}" fill="#d97706"/>`
  const arrowL = (x: number, cy: number): string =>
    `<line x1="${x - 4}" y1="${cy}" x2="${x - 20}" y2="${cy}" stroke="#d97706" stroke-width="1.6"/><polygon points="${x - 28},${cy} ${x - 20},${cy - 4.5} ${x - 20},${cy + 4.5}" fill="#d97706"/>`
  const box = (
    x: number, y: number, badge: string, name: string,
    l1: string, l2: string, foot: string, hot: boolean,
  ): string => {
    const fill = hot ? '#e2e8f0' : '#e2e8f0'
    const stroke = hot ? '#7c3aed' : '#2563eb'
    return `
<rect x="${x}" y="${y}" width="176" height="92" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${hot ? 1.8 : 1.3}"/>
<text x="${x + 10}" y="${y + 17}" font-size="9" font-weight="700" fill="#059669" ${halo}>${badge}</text>
<text x="${x + 10}" y="${y + 34}" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>${name}</text>
<text x="${x + 10}" y="${y + 51}" font-size="10" fill="#1e293b" ${halo}>${l1}</text>
<text x="${x + 10}" y="${y + 65}" font-size="10" fill="#1e293b" ${halo}>${l2}</text>
<text x="${x + 10}" y="${y + 81}" font-size="9.5" font-style="italic" fill="#d97706" ${halo}>${foot}</text>`
  }
  const row1 = [
    { badge: 'STATION 1', name: 'BOOT', l1: 'ch.1 · the mode bit', l2: 'the trap census', foot: 'the dual-mode manager' },
    { badge: 'STATION 2', name: 'PROCESS', l1: 'ch.2 · fork/exec/wait', l2: 'the PCB census', foot: 'the illusion begins' },
    { badge: 'STATION 3', name: 'SCHEDULE', l1: 'ch.3 · the Gantt trace', l2: 'the criteria panel', foot: 'the CPU shared' },
    { badge: 'STATION 4', name: 'SYNCHRONIZE', l1: 'ch.4 · Peterson, sema-', l2: 'phores, monitors', foot: 'the shared variable' },
    { badge: 'STATION 5', name: 'DEADLOCK', l1: 'ch.5 · the four', l2: 'conditions, the Banker', foot: 'the circular wait' },
  ]
  const row2 = [
    { badge: 'STATION 6', name: 'MEMORY', l1: 'ch.6 · the page walk', l2: 'the TLB arithmetic', foot: 'endless memory' },
    { badge: 'STATION 7', name: 'FILE', l1: 'ch.7 · the inode ladder', l2: 'the journal replay', foot: 'permanent names' },
    { badge: 'STATION 8', name: 'PRACTICE', l1: 'ch.8 · the single tree', l2: 'permissions arithmetic', foot: '/etc and /dev' },
    { badge: 'STATION 9', name: 'GUARD', l1: 'ch.9 · the access matrix', l2: 'the hypervisor ladder', foot: 'the guarded guard' },
    { badge: 'STATION 10', name: 'SYNTHESIS', l1: 'ch.10 · the one page', l2: 'craft census + doorsteps', foot: 'the manager managed' },
  ]
  let body = ''
  for (let i = 0; i < 5; i++) {
    const s = row1[i]
    body += box(24 + i * 204, 84, s.badge, s.name, s.l1, s.l2, s.foot, false)
    if (i < 4) body += `\n${arrowR(24 + i * 204, 130)}`
  }
  for (let i = 0; i < 5; i++) {
    const s = row2[i]
    body += box(840 - i * 204, 250, s.badge, s.name, s.l1, s.l2, s.foot, i === 4)
    if (i < 4) body += `\n${arrowL(840 - i * 204, 296)}`
  }
  body += `
<line x1="928" y1="180" x2="928" y2="240" stroke="#d97706" stroke-width="1.6"/>
<polygon points="928,248 923.5,240 932.5,240" fill="#d97706"/>
<line x1="112" y1="346" x2="112" y2="388" stroke="#d97706" stroke-width="1.6"/>
<polygon points="112,396 107.5,388 116.5,388" fill="#d97706"/>
<rect x="24" y="400" width="984" height="112" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
<text x="516" y="422" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo}>THE DOORSTEP — the manager’s arc ends where the network’s begins</text>
<rect x="44" y="434" width="460" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
<text x="274" y="452" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>DISTRIBUTED SYSTEMS — networks the managers</text>
<text x="274" y="470" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>loosely coupled nodes · the migration trio · the five design issues</text>
<rect x="528" y="434" width="464" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
<text x="760" y="452" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>CLOUD COMPUTING — rents the managers at scale</text>
<text x="760" y="470" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>the IaaS/PaaS/SaaS theory lives in the Cloud Computing book</text>
<text x="516" y="502" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>the case studies continue on the Drive — ch.9’s virtual machines handed over at the door</text>`
  return `<svg viewBox="0 0 1040 560" role="img" aria-label="The book map: the whole arc as one route. Row one runs boot, station 1 with chapter 1’s mode bit and trap census; process, station 2 with chapter 2’s fork/exec/wait and PCB census; schedule, station 3 with chapter 3’s Gantt trace and criteria panel; synchronize, station 4 with chapter 4’s Peterson, semaphores and monitors; deadlock, station 5 with chapter 5’s four conditions and Banker walk. The route folds down to row two: memory, station 6 with chapter 6’s page walk and TLB arithmetic; file, station 7 with chapter 7’s inode ladder and journal replay; practice, station 8 with chapter 8’s single tree and permissions arithmetic; guard, station 9 with chapter 9’s access matrix and hypervisor ladder; synthesis, station 10, chapter 10’s one page, edged orange. Below, the doorstep strip: Distributed Systems, which networks the managers, and Cloud Computing, which rents them at scale, with the case studies continuing on the Drive." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="960" cy="74" r="2"/>
    <circle cx="60" cy="540" r="2"/><circle cx="520" cy="548" r="2"/><circle cx="980" cy="544" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE BOOK MAP — the whole arc as one route: ten stations to the doorstep</text>
  <text x="520" y="56" text-anchor="middle" font-size="11" fill="#059669" ${halo}>boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis → the doorsteps</text>${body}
  <text x="520" y="540" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the concept map in one picture: ten stations, eleven edges, one doorstep — every edge named in the walk below</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 10.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson103: Lesson = {
  id: 'os-doorsteps-distributed-cloud',
  number: '10.3',
  title: 'The Doorsteps: Distributed and Cloud',
  concepts: [
        'the definition census: loosely coupled nodes, local against remote',
    'the advantages census: resource sharing, computation speedup, reliability',
    'the transport census: UDP against TCP; the migration trio',
    'the five design issues: failure detection, reconfiguration, recovery, transparency, scalability',
    'the five-nines ladder: 3.65 days to 5.256 minutes, the 1,000x span',
    'the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them',
  ],
  objectives: [
        'define a distributed system and its node configurations',
    'recite the three advantages',
    'choose between UDP and TCP for a given need',
    'name the five design issues',
    'price a nines rung cold',
    'state the two doorsteps',
  ],
  prerequisites: [
        'os-craft-census',
    'os-virtual-machines-manager-managed',
  ],
  sources: [
        'cs-os-osc10e-ch19',
    'cs-os-osc10e-ch20',
  ],
  blocks: [...blocks103a, ...blocks103b, ...blocks103c],
}

