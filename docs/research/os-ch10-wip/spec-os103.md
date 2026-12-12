# SPEC seat # SPEC10.3 — 'The Doorsteps: Distributed and Cloud' (part files part-os103-a/b/c.ts, blocks103a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-doorsteps-distributed-cloud, number 10.3. Sources: cs-os-osc10e-ch19 (the banked extract osc-ch19-distributed-ref.txt — the distributed ground) + cs-os-osc10e-ch20 (the case-study line).

**Arc (sections):**
1. Opening — the manager of ONE machine is built; the door out. The definition census (banked 19.1): a distributed system = loosely coupled nodes on a communication network; every node sees the rest as REMOTE, its own LOCAL; the node-configuration census: client-server, peer-to-peer, hybrid.
2. THE ADVANTAGES CENSUS (banked 19.1.1-19.1.3, three named subsections): resource sharing (remote files, distributed databases, remote specialized hardware), computation speedup (partitioned subcomputations concurrent + LOAD BALANCING), reliability (one site fails, the rest continue — redundancy in hardware and data).
3. THE NETWORK STRUCTURE (banked 19.2-19.3): LAN against WAN; naming, routing, connections; the transport census: UDP the connectionless fire-and-forget against TCP the connection-oriented reliable stream.
4. THE NETWORK VS DISTRIBUTED OS (banked 19.4): remote login, remote file transfer, cloud storage (Dropbox/Google Drive named); the migration trio: data migration, computation migration, process migration.
5. THE DESIGN ISSUES (banked 19.5, FIVE): failure detection, reconfiguration, recovery, transparency (the distributed system should look centralized), scalability; the DFS line (19.6) — ch.7's files meet the network.
6. THE FIVE-NINES LADDER (OUR OWN arithmetic, the seat's engine): 525,600 minutes per year — 99% = 3.65 DAYS down per year; 99.9% = 8.76 hours; 99.99% = 52.56 min; 99.999% = 5.256 min — a 1,000x ladder from two nines to five.
7. THE DOORSTEPS: Distributed Systems networks the managers; Cloud Computing rents them at scale (the IaaS/PaaS/SaaS theory belongs to the Cloud Computing book — the cross-reference declared); the case studies continue on the Drive.
8. Close: the book's manager is one node of a larger machine — the shelf's next books take it from here. GATE lens: the distributed/OS boundary is a named NET line (the migration trio, the design issues).

**Pinned witnesses you may print (all engine-verified in pins-os10.txt section C):** the definition + node-configuration census; the advantages census; the LAN/WAN + transport census; the migration trio; the five design issues; the five-nines ladder with all four numbers; the doorstep census.

**Quiz key (V-OS103): [0, 4, 1, 2, 3]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE DOORSTEP MAP — one machine's manager against the networked many; (2) THE FIVE-NINES LADDER — the four rungs with their down-times priced; (3) THE MIGRATION TRIO — data/computation/process crossing the wire. SOLUTION figures (2-3): the transport panel (UDP vs TCP); the design-issues ring.

**Illustrations:** Illustration 1 price the nines; Illustration 2 the migration trio. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os103DoorstepMapSvg()`; part-b: `os103NinesLadderSvg()`, `os103MigrationSvg()`; part-c: `os103TransportPanelSvg()`.

---
