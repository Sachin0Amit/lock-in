import type { Block } from '../../../src/data/library/types'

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
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE TRANSPORT PANEL — UDP AGAINST TCP</text>

  <!-- UDP panel -->
  <rect x="24" y="44" width="348" height="330" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  ${dtext(198, 66, 'UDP — CONNECTIONLESS · FIRE-AND-FORGET', 11, '#166534', '700')}
  <line x1="90" y1="84" x2="90" y2="336" stroke="#0f766e" stroke-width="2"/>
  <line x1="306" y1="84" x2="306" y2="336" stroke="#0f766e" stroke-width="2"/>
  ${dtext(90, 354, 'client', 10, '#0f766e', '600')}
  ${dtext(306, 354, 'server', 10, '#0f766e', '600')}
  ${dtext(198, 99, 'the request', 9.5, '#166534')}
  <line x1="94" y1="110" x2="302" y2="110" stroke="#ea580c" stroke-width="1.6"/>
  ${head(302, 110, 1, 0, '#ea580c')}
  <line x1="302" y1="138" x2="94" y2="138" stroke="#ea580c" stroke-width="1.6"/>
  ${head(94, 138, -1, 0, '#ea580c')}
  <line x1="302" y1="162" x2="94" y2="162" stroke="#ea580c" stroke-width="1.6"/>
  ${head(94, 162, -1, 0, '#ea580c')}
  <line x1="302" y1="190" x2="238" y2="190" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="216" y1="182" x2="232" y2="198" stroke="#dc2626" stroke-width="2"/>
  <line x1="216" y1="198" x2="232" y2="182" stroke="#dc2626" stroke-width="2"/>
  ${dtext(198, 208, 'dropped — nobody retransmits', 9.5, '#dc2626', '700')}
  <line x1="302" y1="218" x2="94" y2="218" stroke="#ea580c" stroke-width="1.6"/>
  ${head(94, 218, -1, 0, '#ea580c')}
  ${dtext(198, 252, 'no setup · no teardown · no ACK', 9.5, '#166534')}
  ${dtext(198, 268, 'the sender fires and forgets —', 9.5, '#166534')}
  ${dtext(198, 284, 'loss + reordering land on the application', 9.5, '#166534')}
  ${dtext(198, 304, 'port numbers name the processes', 9.5, '#0f766e')}

  <!-- TCP panel -->
  <rect x="388" y="44" width="348" height="330" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  ${dtext(562, 66, 'TCP — CONNECTION-ORIENTED · RELIABLE', 11, '#166534', '700')}
  <line x1="454" y1="84" x2="454" y2="336" stroke="#0f766e" stroke-width="2"/>
  <line x1="670" y1="84" x2="670" y2="336" stroke="#0f766e" stroke-width="2"/>
  ${dtext(454, 354, 'client', 10, '#0f766e', '600')}
  ${dtext(670, 354, 'server', 10, '#0f766e', '600')}
  ${dtext(562, 96, 'the handshake opens state on both ends', 9.5, '#166534')}
  <line x1="458" y1="104" x2="666" y2="104" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3"/>
  ${head(666, 104, 1, 0, '#0f766e')}
  <line x1="666" y1="116" x2="458" y2="116" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3"/>
  ${head(458, 116, -1, 0, '#0f766e')}
  ${dtext(562, 136, 'the request — sequence numbers ride', 9.5, '#166534')}
  <line x1="458" y1="144" x2="666" y2="144" stroke="#ea580c" stroke-width="1.6"/>
  ${head(666, 144, 1, 0, '#ea580c')}
  <line x1="666" y1="172" x2="458" y2="172" stroke="#ea580c" stroke-width="1.6"/>
  ${head(458, 172, -1, 0, '#ea580c')}
  <line x1="458" y1="186" x2="666" y2="186" stroke="#d97706" stroke-width="1.3"/>
  ${head(666, 186, 1, 0, '#d97706')}
  ${dtext(562, 203, 'each packet is ACKed', 9.5, '#166534')}
  <line x1="666" y1="224" x2="604" y2="224" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="580" y1="216" x2="596" y2="232" stroke="#dc2626" stroke-width="2"/>
  <line x1="580" y1="232" x2="596" y2="216" stroke="#dc2626" stroke-width="2"/>
  ${dtext(562, 242, 'no ACK — the timer expires', 9.5, '#dc2626', '700')}
  <line x1="666" y1="258" x2="458" y2="258" stroke="#ea580c" stroke-width="2"/>
  ${head(458, 258, -1, 0, '#ea580c')}
  ${dtext(562, 276, 'the lost packet is resent', 9.5, '#166534')}
  ${dtext(562, 298, 'ACKs · timers · sequence numbers', 9.5, '#166534')}
  ${dtext(562, 314, 'an in-order, uninterrupted byte stream', 9.5, '#166534')}
  ${dtext(562, 330, 'flow + congestion control steady it', 9.5, '#166534')}

  <!-- the census band -->
  <rect x="24" y="388" width="712" height="56" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  ${dtext(380, 410, 'THE CENSUS — UDP: connectionless, fire-and-forget, no guarantees, and the fastest', 10.5, '#0f766e', '700')}
  ${dtext(380, 430, 'TCP: connection-oriented, reliable, in-order byte stream — the slower price of the guarantees', 10.5, '#166534')}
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
      .map((l, i) => `<text x="${cx}" y="${y + 36 + i * 13}" text-anchor="middle" font-size="9.5" fill="#166534" ${halo} ${F}>${l}</text>`)
      .join('\n  ')
    return `<rect x="${x}" y="${y}" width="190" height="84" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="${cx}" y="${y + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>${title}</text>
  ${body}`
  }
  return `<svg viewBox="0 0 760 476" role="img" aria-label="The design-issue ring: five cards arranged in a cycle. Failure detection — heartbeat I-am-up beats; an Are-you-up? probe by another route; with no shared memory you learn THAT something failed, never WHICH. Reconfiguration — broadcast the failure, update routing tables, stop using the site, elect a new coordinator; a partition risks two coordinators. Recovery — the repaired site rejoins: notify all, then catch up on routing tables, down-lists, undelivered messages, transaction logs and mail. Transparency — the system should look like a conventional centralized one; the interface must not tell LOCAL from REMOTE. Scalability — adapt to increased load: degrade moderately, saturate later, grow without a redesign. Orange arrows walk a failure clockwise from detection through reconfiguration to recovery; the dashed arrow closes the cycle; the dashed teal link joins the two goals." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE DESIGN-ISSUE RING — FIVE CARDS, ONE CYCLE</text>
  ${card(285, 80, 'FAILURE DETECTION', ['heartbeat: I-am-up beats; an', 'Are-you-up? probe by another', 'route — with no shared memory', 'you learn THAT, never WHICH'])}
  ${card(437, 189, 'RECONFIGURATION', ['broadcast the failure · update', 'routing tables · stop using the', 'site · elect a new coordinator —', 'a partition risks TWO of them'])}
  ${card(437, 287, 'RECOVERY', ['the repaired site rejoins:', 'notify all, then catch up —', 'routing tables, down-lists,', 'undelivered messages, logs, mail'])}
  ${card(133, 287, 'TRANSPARENCY', ['the system should look like a', 'conventional centralized one —', 'the interface must not tell', 'LOCAL from REMOTE; users roam'])}
  ${card(133, 189, 'SCALABILITY', ['adapt to increased load —', 'degrade moderately, saturate', 'later; grow without a redesign;', 'spares are reliability too'])}
  <line x1="448" y1="158" x2="492" y2="192" stroke="#ea580c" stroke-width="2"/>
  ${head(492, 192, 44, 34, '#ea580c')}
  ${dtext(505, 150, 'the failure walk', 9.5, '#ea580c', '700', 'start')}
  <line x1="532" y1="274" x2="532" y2="284" stroke="#ea580c" stroke-width="2"/>
  ${head(532, 288, 0, 1, '#ea580c')}
  <path d="M 443 305 C 420 260 402 210 385 172" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>
  ${head(385, 172, -17, -38, '#d97706')}
  <line x1="327" y1="329" x2="433" y2="329" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="5 4"/>
  ${head(327, 329, -1, 0, '#0d9488')}
  ${head(433, 329, 1, 0, '#0d9488')}
  ${dtext(380, 348, 'the standing goals', 9.5, '#0f766e', '700')}
  <rect x="24" y="392" width="712" height="60" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  ${dtext(380, 416, 'THE CENSUS — FIVE design issues: failure detection · reconfiguration · recovery from failure', 10.5, '#ea580c', '700')}
  ${dtext(380, 436, 'transparency · scalability — the first three walk a failure; the last two hold the whole system up', 10, '#166534')}
</svg>`
}

export const blocks103c: Block[] = [
  {
    kind: 'para',
    text: 'Here is the shape of the handover, and the census states it in three lines. Distributed Systems networks the managers: the one machine this book built becomes many machines that must cooperate, and the cooperating is a discipline of its own. Cloud Computing rents them at scale: the manager you now understand is rented by the hour, in the thousands, by people who will never see the machine room. And the case studies continue on the Drive — the living-system discipline that chapter 8 began and the one-page ladder completed does not end with this book; it continues where the machines are many.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The doorstep census — the book’s contract',
    text: 'Distributed Systems networks the managers · Cloud Computing rents them at scale · the case studies continue on the Drive. And one boundary is drawn honestly: the IaaS/PaaS/SaaS ladder — infrastructure, platform and software as a service — is the Cloud Computing book’s spine, not this book’s last page. This lesson DECLARES the cross-reference; it does not duplicate the theory. The two doorsteps are named, and the door itself is marked.',
  },
  {
    kind: 'para',
    text: 'Take the first doorstep slowly, because it is this book’s closer heir. Everything in this lesson — the definition census with its LOCAL/REMOTE asymmetry, the three advantages, the LAN/WAN pair and the two transports, the migration trio, the five design issues, the ladder — is the opening vocabulary of the distributed-systems study. What changes across the doorstep is the unit of study: this book managed one machine and treated the network as a door; the next book starts on the far side of that door, where the system IS many machines and the questions become consistency, coordination and agreement — how do nodes that share nothing decide anything together? You are walking through with a complete manager in your kit. The next book is the manager, networked.',
  },
  {
    kind: 'para',
    text: 'The second doorstep changes the verb: where distributed systems network the managers, cloud computing rents them at scale. The fleet is elastic — machines by the hour, storage by the terabyte — and everything this book held fixed (one manager, one machine, one owner) the cloud varies by the thousand. Chapter 9 already rehearsed the smaller version of this move: the hypervisor rents one physical machine to many systems, and the cloud rents many physical machines to anyone at all. But the theory of what is rented — infrastructure as a service, platform as a service, software as a service, the whole service ladder — is the next book’s spine, and a final chapter that pretended to teach it in three paragraphs would be lying to you twice: once about the depth, and once about the boundary. The door is declared; walk through it in the next book.',
  },
  {
    kind: 'para',
    text: 'And the case studies continue on the Drive. This book’s practice pole walked one living system end to end — the single tree, the permissions arithmetic, the journaling, the loadable modules — and the synthesis chapter mapped the whole arc onto it. The case-study discipline survives this doorstep: on the Drive, the distributed and cloud systems themselves are taken apart the same way, the manager’s census running on machines you will never touch but now completely understand. The Linux pole was one living system; the Drive is the living system, networked.',
  },
  {
    kind: 'para',
    text: 'So the book ends where it began, with one machine — except that you now know what is inside it, and what is beyond it. Ten stations, boot to guard: the manager grew a mode bit, then processes, then a scheduler, then locks and monitors, then deadlock machinery, then memory and pages, then files and journals, then a practice pole and a real tree, then the guard and the hypervisor — and this chapter laddered it onto one page, repriced its engines, and walked it to the door. The manager of one machine is one node of a larger machine. The shelf continues — Distributed Systems, then Cloud Computing, next on the shelf — and the case studies continue on the Drive. You know what a node is now: it is everything in this book, running LOCAL, with everything else REMOTE.',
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
        q: 'From the point of view of one node in a distributed system, how does the definition census classify everything?',
        options: [
          'The rest of the nodes and their resources are REMOTE; its own resources are LOCAL — the nodes are loosely coupled on a communication network.',
          'The rest are LOCAL and its own are REMOTE — the wire inverts the view, which is why remote login feels foreign.',
          'Everything is LOCAL — a distributed system is defined by transparency, so no node can even tell the network is there.',
          'The rest are VIRTUAL and its own are PHYSICAL — chapter 9’s hypervisors stand between every pair of nodes.',
          'The rest are CLIENTS and its own are SERVERS — every node in the census serves the others across the wire.',
        ],
        answer: 0,
        explain: 'The definition census is asymmetric on purpose: a distributed system is a collection of loosely coupled nodes interconnected by a communication network, and from any node’s point of view the rest of the nodes and their respective resources are remote while its own resources are local — the first option states exactly that. Option 1 inverts the asymmetry: the wire does not flip LOCAL and REMOTE, it creates the distinction. Option 2 confuses the definition with one of the design issues — transparency is the GOAL that the built system should look centralized, not a fact of the definition, and if everything were already local there would be nothing left to hide. Option 3 drags in chapter 9’s hypervisor ladder, which manages machines one level up on a single host — virtualization is not the coupling here, and the nodes are physical peers of a network. Option 4 confuses the view with one node configuration: client-server is one of the three arrangements (peer-to-peer and hybrid are the others), and even in it a server’s own resources are local to the server.',
      },
      {
        q: 'A vendor promises 99.99% availability. Priced against 525,600 minutes in a year, how much downtime does the promise buy?',
        options: [
          '5,256 minutes — about 3.65 days down a year.',
          '525.6 minutes — about 8.76 hours down a year.',
          '52,560 minutes — about five weeks down a year.',
          '525.6 seconds — a bit under nine minutes a year.',
          '52.56 minutes — under an hour down a year.',
        ],
        answer: 4,
        explain: 'Four nines leaves a 0.01% leftover, and 525,600 × 0.0001 = 52.56 minutes — under an hour — so the last option is right. Option 0 is the two-nines rung (1% → 5,256 minutes = 3.65 days), two nines short of the promise. Option 1 is the three-nines rung (0.1% → 525.6 minutes = 8.76 hours), one nine short. Option 2 slips the decimal the other way: 52,560 minutes would be a 10% leftover — a rung worse than even two nines, and not on the ladder at all. Option 3 keeps the digits of the three-nines rung but swaps the unit: 525.6 minutes is 8.76 hours, not 525.6 seconds — the ladder prices minutes, and a unit slip is the classic laundered wrong answer. The ladder’s law is the check: each added nine divides the downtime by ten — 5,256 → 525.6 → 52.56 → 5.256.',
      },
      {
        q: 'The census of THREE named advantages — the reasons a shop builds a distributed system at all — reads:',
        options: [
          'Resource sharing, load balancing, and transparency.',
          'Resource sharing, computation speedup, and reliability.',
          'Transparency, scalability, and robustness.',
          'Data migration, computation migration, and process migration.',
          'Naming, routing, and connection management.',
        ],
        answer: 1,
        explain: 'The advantages census is three named items: resource sharing (remote files, distributed databases, remote specialized hardware), computation speedup (partitioned subcomputations running concurrently, with load balancing moving work off overloaded sites), and reliability (one site fails, the rest continue, on redundancy in hardware and data) — the second option. Option 0 promotes mechanisms to headings: load balancing is the named cousin INSIDE computation speedup, and transparency is a design issue, not an advantage. Option 2 lists the design-issue family — transparency and scalability are two of the five design issues, and robustness is the umbrella over the first three of them; those are goals the built system is judged against, not the reasons for building. Option 3 recites the migration trio — the three ways work crosses the wire once the system exists. Option 4 names the communication-structure jobs — naming and name resolution, routing, connections — the wire’s own plumbing rather than the system’s payoff.',
      },
      {
        q: 'The transport census pairs the two protocols with their characters. Which pairing is the right one?',
        options: [
          'TCP is the connectionless fire-and-forget; UDP is the connection-oriented reliable stream.',
          'Both are connection-oriented — UDP merely adds port numbers to the same guarantees.',
          'UDP is the connectionless fire-and-forget; TCP is the connection-oriented reliable stream.',
          'UDP is reliable because its checksum repairs losses; TCP is fast because its handshake is optional.',
          'Neither is connection-oriented — connections live down in the network layer, where IP routes the stream.',
        ],
        answer: 2,
        explain: 'The census: UDP is the connectionless, fire-and-forget transport — no setup, no teardown, no ACK; packets can be lost and can arrive out of order, and the application copes. TCP is the connection-oriented, reliable transport — a handshake opens state on both ends, ACKs and timers retransmit losses, sequence numbers restore order, and the result is an in-order, uninterrupted byte stream, with flow control and congestion control steadying it; TCP is the slower price of those guarantees — the third option. Option 0 simply swaps the two characters. Option 1 erases the distinction the census exists to draw: UDP’s whole character is that it guarantees nothing. Option 3 invents powers for both — a checksum can detect damage, not repair loss, and the handshake is never optional in TCP; it is what connection-oriented means. Option 4 pushes connections to the wrong layer: IP routes datagrams and promises nothing, and it is the transport layer above IP that makes and keeps the connection.',
      },
      {
        q: 'The FIVE design issues a distributed system must honor — the census banked at 19.5 — are:',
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
            q: 'State the definition census and the node-configuration census cold: what is a distributed system, how does one node see the rest, and in what three ways can the nodes arrange themselves? Then classify a video call between two laptops, a file pulled from a departmental server, and a file-sharing swarm.',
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
            q: 'A vendor quotes 99.9% availability. Derive the downtime per year from 525,600 minutes, state it in hours, and give the rule that relates each added nine to the downtime.',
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
            q: 'Choose the transport for two jobs — a live clock-tick feed that tolerates an occasional lost tick, and a file transfer that must arrive whole and in order — and defend each choice with the transport census.',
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
            q: 'A job at site A must summarize three large files that live at sites B, C and D. Walk the migration trio, price each crossing, and pick one — naming the census rule that decides it.',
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
            q: 'The site serving as the system’s central deadlock-detection coordinator — chapter 5’s engine, gone fleet-wide — crashes. Walk the five design issues the survivors must now honor, in the order the failure walks them.',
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
            q: 'A shop running at two nines wants five. Derive all four rungs of the ladder from 525,600 minutes, state the 1,000× span, and name which advantage the promise prices — and what the census says the top rung is made of.',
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
            q: 'State the doorstep census: what does Distributed Systems do with the manager, what does Cloud Computing do with it, where does the IaaS/PaaS/SaaS theory live, and where do the case studies continue?',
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
