import type { Block } from '../../../src/data/library/types'

/* Seat 8.3 — “Traversals as Structure Discipline”. Part C: the LAST
   third: THE DISCIPLINE CENSUS (C05 — BFS’s frontier IS the level
   census; DFS’s walk IS the recursion read aloud, the seven descents a
   spanning tree), the door to 8.4’s flood question (D01), Illustration
   3, the GATE S4 lens (C06), the quiz (pinned key [2, 1, 0, 0, 3]) and
   the exercises (6 questions across L1/L2/L3, with the queue-ledger
   and comparison-plate solution figures). */

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The discipline census — traversals as structure discipline' },

  {
    kind: 'para',
    text: 'What does the parcels desk own when the queue’s walk is over? A record, certainly — the pinned order of eight names — but the record is the least of it. The walk has also, without one extra step, computed a distance table: every station wears its level, and the level is the count of tracks on the shortest ride from Ambavane. The census reads: Ambavane 0; Bhorgiri, Cheladi, Fagane 1; Dhamane, Ekveera, Hadshi, Ghodegoan 2 — so a parcel for Ekveera rides two tracks (Ambavane → Cheladi → Ekveera), a parcel for Ghodegoan rides two (Ambavane → Fagane → Ghodegoan), and nothing in the network costs more than two. The priority queue of chapter 6 — the one Dijkstra rode at 6.3 — will grow this gift into the weighted shortest-ride engine the Algorithms book owns; the seed is already here, and the seed is free: breadth-first is a distance computation wearing a queue’s clothes.',
  },
  {
    kind: 'para',
    text: 'The stack’s walk hands back a different report, and reading it aloud is the best way to hear what recursion is. The visit order is the call sequence — visit 5, Cheladi, means the machine stood five frames deep and made a call — and the finish order, Fagane, Ghodegoan, Hadshi, Cheladi, Ekveera, Dhamane, Bhorgiri, Ambavane, is the pop sequence, the recursion unwinding in strict reverse. Between the two sequences the walk has built something: seven descents, each a track from a parent to a first-touched child — a tree spanning all eight stations with V − 1 = 7 edges, chapter 5’s law alive inside the graph. The four tracks the walk never rides — Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane — are precisely the map’s freedom over that tree: a connected graph is a spanning tree plus the extra tracks that close cycles, and the stack’s walk, run once, separates the two halves and reports the tree.',
  },
  {
    kind: 'para',
    text: 'So the census reading of the two traversals — the reading this lesson’s title claims — is this: each walk is a container computing a structure report on the map. The queue’s frontier is the level census: the discipline of serving the oldest waiter produces, unasked, the hop-distance table. The stack’s walk is the recursion read aloud: the discipline of taking the newest thread produces, unasked, a spanning tree and its call sequence. Neither walk was designed to produce these reports; the reports are what the disciplines are. That is what it means for a traversal to be structure discipline rather than bookkeeping: the order is not overhead on the way to the answer — the order is the answer, and the container is the algorithm.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE DISCIPLINE CENSUS — what each walk hands back',
    text: 'BFS’s frontier IS the level census: the queue’s leaving order comes banded — 1, then 3, then 4 — and the bands are hop distances, a distance table the inspector gets for free. DFS’s walk IS the recursion read aloud: the visit order is the call sequence (one push a visit, all eight frames at visit 8), the finish order is the pop sequence, and the seven descents are a spanning tree — V − 1 edges, chapter 5’s tree law resurfacing inside the graph. Neither walk is bookkeeping: each is a structure report written by a container’s service law. The four tracks the stack scans but never rides are exactly the cycles’ worth of extra track that a tree cannot hold — the graph’s freedom over its tree, measured at four tracks on this map.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The two censuses, read off the two walks',
    steps: [
      'Take the queue’s walk first, and read it as a report rather than a record: every station wears a level — Ambavane 0; Bhorgiri, Cheladi and Fagane 1; Dhamane, Ekveera, Hadshi and Ghodegoan 2 — and each level is a hop distance.',
      'So, the report answers ride-count questions outright: a parcel for Ghodegoan rides 2 tracks at the shortest (Ambavane → Fagane → Ghodegoan); a parcel for Ekveera rides 2 (Ambavane → Cheladi → Ekveera); nothing in the network costs more than 2.',
      'Now, the stack’s walk as a report: its seven descents — Ambavane→Bhorgiri, Bhorgiri→Dhamane, Dhamane→Ekveera, Ekveera→Cheladi, Cheladi→Hadshi, Hadshi→Ghodegoan, Ghodegoan→Fagane — form a tree on all eight stations, 7 = V − 1 edges, and the four tracks the walk never descends are exactly the cycles’ worth of extra track: Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane.',
      'Check the honesty of both reports: the level table does not depend on the lists’ order — shuffle the lists and the levels stand, only the names inside a band shuffle — while the walk tree does depend on them: Fagane’s discoverer is Ghodegoan only because Ghodegoan’s frame scans before Ekveera’s list resumes; the reach never changes, the tree can.',
      'Hence the census reading: two walks, two structure reports — the queue hands the map’s distance table, the stack hands a spanning tree — and neither is bookkeeping.',
    ],
    answer: 'BFS reports the hop distances (levels 0, 1, 2 — nothing more than two tracks out); DFS reports the call sequence and a spanning tree of 7 = V − 1 descents, with the four undescended tracks naming the cycles.',
  },
  {
    kind: 'para',
    text: 'The door to lesson 8.4 opens exactly here. The traversals answer the reach question by walking — run the queue from Ambavane and the level census says everything rides within two hops. But the monsoon is coming, and with it the question that walking answers expensively: when the flood severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — is the reach still everything? The walks could answer, by re-running over the surviving 7 tracks and counting what they record; but the after-state question is asked again and again as tracks fail, and the chapter’s final discipline answers it without walking: the union-find, whose FIND and UNION keep the component census current track by track. That is the next lesson’s ground. The traversals are its doorstep — the baseline census of what one component means, before the flood asks what remains.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — order censuses, drilled cold',
    text: 'The standing families: given a drawn graph with named adjacency lists, read the BFS or DFS order — deterministic, one answer; read the level census; and the subtler family, which orders could possibly arise. The drills that pay. First, within-level order follows the lists: on the pinned lists Hadshi is recorded before Ghodegoan (Cheladi’s scan at step 3 precedes Fagane’s at step 4), and alphabetising level 2 is the classic miss. Second, level 1 is exactly the source’s list — Bhorgiri, Cheladi, Fagane, nothing else; any option that promotes Dhamane or Hadshi to level 1 refuses in one step, since no track reaches them from Ambavane directly. Third, refuse an order in one step: a level-2 station before level 1 is finished is never BFS (Dhamane third is the standing refusal), and a visit whose station is not adjacent to the previous frame’s station is never DFS. Fourth, the bill is O(V + E) on the lists — 8 visits + 22 scans here — while a matrix-based walk pays the 64-cell census of lesson 8.2 instead. Fifth, both walks share the reach, so which stations are reachable is answered identically — the order is where the disciplines show. These are census questions: everything is countable from the drawing, and the counting is the exam.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The parcels inspector starts at Ambavane, and the desk runs the queue’s walk over the pinned lists. In what order are the eight stations recorded?',
        options: [
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the deepest-first reading, which the ring produces as well',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Ghodegoan, Hadshi — the levels are right, the within-level order alphabetical',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — level 0, then level 1 in list order, then level 2 in first-touch order',
          'Ambavane, Cheladi, Hadshi, Ghodegoan, Fagane, Bhorgiri, Dhamane, Ekveera — the ring of five first, then the three inner stations',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi — seven stations; Ghodegoan is unreachable from Ambavane',
        ],
        answer: 2,
        explain:
          'The ring serves the oldest waiter first, so the bands drain in order: Ambavane’s dequeue seats Bhorgiri, Cheladi and Fagane (level 1, in list order); the level-1 drains then seat Dhamane (from Bhorgiri), Ekveera and Hadshi (from Cheladi), then Ghodegoan (from Fagane) — the pinned order of option 2, with Hadshi recorded before Ghodegoan because Cheladi’s scan at step 3 precedes Fagane’s at step 4. Option 0 is the stack’s walk — a ring never leaves for Dhamane while Cheladi and Fagane still wait. Option 1 has the right levels but alphabetises level 2: Ghodegoan is discovered from Fagane, one step after Hadshi is discovered from Cheladi — the lists fix the within-level order, and the alphabet has no vote. Option 3 is a cycle reading, not a traversal: the queue must finish level 1 before any level-2 station, and Bhorgiri is one hop out, not fifth. Option 4 drops a plainly reachable station — Ghodegoan rides two tracks, Ambavane → Fagane → Ghodegoan — and the census prints all eight.',
      },
      {
        q: 'The frontier census: the desk reads back the levels the queue’s walk assigns. Which is the engine’s level census (C02)?',
        options: [
          'level 0 — Ambavane · level 1 — Bhorgiri, Cheladi, Dhamane · level 2 — Ekveera, Fagane, Ghodegoan, Hadshi',
          'level 0 — Ambavane · level 1 — Bhorgiri, Cheladi, Fagane · level 2 — Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops',
          'level 0 — Ambavane · level 1 — Bhorgiri, Cheladi, Fagane, Hadshi · level 2 — Dhamane, Ekveera, Ghodegoan',
          'level 0 — Ambavane, Bhorgiri · level 1 — Cheladi, Fagane, Dhamane · level 2 — Ekveera, Hadshi, Ghodegoan',
          'there are no levels — the queue produces one flat order; only the stack’s recursion carves the map into bands',
        ],
        answer: 1,
        explain:
          'Option 1 is the pinned census: the source alone at level 0; its list — Bhorgiri, Cheladi, Fagane — is exactly level 1; and the four stations one more track out — Dhamane, Ekveera, Ghodegoan, Hadshi — fill level 2, so 1 + 3 + 4 = 8 and nothing sits farther than two hops. Option 0 promotes Dhamane to level 1, but there is no Ambavane–Dhamane track: Ambavane’s list runs Bhorgiri, Cheladi, Fagane, and every ride to Dhamane passes through one of them. Option 2 promotes Hadshi, whose only neighbours are Cheladi and Ghodegoan — no track reaches it in one hop from the source. Option 3 seats Bhorgiri beside the source at level 0, but level 0 is the source alone by definition, and Bhorgiri is one track out, first on the pinned list. Option 4 inverts the truth: the level census is precisely BFS’s free gift — the frontier IS the levels; it is the stack’s walk that interleaves the bands instead of completing them.',
      },
      {
        q: 'Same map, same lists, the stack’s discipline. In what order does the depth-first walk from Ambavane record the stations?',
        options: [
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the queue’s order, which a stack also produces when the lists are followed strictly',
          'Ambavane, Cheladi, Ekveera, Dhamane, Bhorgiri, Fagane, Ghodegoan, Hadshi',
          'Ambavane, Bhorgiri, Dhamane, Ghodegoan, Hadshi, Cheladi, Ekveera, Fagane — always take the neighbour of highest degree first',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Fagane, Cheladi, Hadshi, Ghodegoan — depth first means visiting the stations farthest from Ambavane first',
        ],
        answer: 0,
        explain:
          'Option 0 is the pinned walk: each visit takes the first fresh entry of the current list and descends at once — Bhorgiri from Ambavane, Dhamane from Bhorgiri, Ekveera from Dhamane, Cheladi from Ekveera, Hadshi from Cheladi, Ghodegoan from Hadshi, and finally Fagane from Ghodegoan — one unbroken eight-station corridor, the whole network on the stack at visit 8. Option 1 is impossible for a stack: after Bhorgiri (visit 2) the walk is inside Bhorgiri’s frame, whose only fresh neighbour is Dhamane — the third visit can never be Cheladi, whatever the listing. Option 2 misreads the very first step: Cheladi is second on Ambavane’s list, and the discipline takes the first fresh entry, Bhorgiri. Option 3 invents a degree rule no traversal runs — the walk follows the lists, and Dhamane’s first fresh entry is Ekveera, not Ghodegoan, so the corridor bends through Ekveera. Option 4 confuses deepest with farthest: depth-first pursues the newest thread, not the globally farthest station — Cheladi, one hop out, is visit 5, taken mid-corridor because it is Ekveera’s first fresh entry.',
      },
      {
        q: 'The order honesty (C04): what do the two walks from Ambavane share?',
        options: [
          'Both visit all eight stations — the same reachability — and both make 8 visits and 22 entry scans: every station and every track touched once, Θ(V + E)',
          'The queue visits more stations, because a wide frontier cannot miss what a narrow corridor can — the stack’s corridor skipped stations on this map',
          'BFS is Θ(V + E) but DFS is Θ(V × E) — the recursion re-scans lists on every return',
          'The two orders must agree up to within-level reordering, since reachability fixes the order',
          'Both cost the same as reading the adjacency matrix — 64 cells walked row by row',
        ],
        answer: 0,
        explain:
          'Option 0 is the honesty census: reachability is a property of the map — one component, all eight stations reachable — so both walks record all eight, each exactly once; and each walk scans the 22 list entries once each, giving the same linear bill of 8 visits + 22 scans. Option 1 fails on this map’s own census: the stack’s corridor is all eight stations long — nothing was skipped, and a corridor only misses what is unreachable. Option 2 invents a re-scan: a station’s list is opened only by that station’s single visit, so returns add pops, not scans — the finish order costs nothing extra. Option 3 overstates order: reachability fixes the set of visits, never their sequence — the second visit already differs, Cheladi for the queue against Dhamane for the stack, and no within-level reordering reconciles them. Option 4 prices the wrong representation: a matrix-based walk would read all 64 cells, but the chapter’s walks ride the lists — 30 touches against 64.',
      },
      {
        q: 'The discipline census (C05): which statement names the traversals as structure discipline, not bookkeeping?',
        options: [
          'The visit orders are implementation noise — the only content in a traversal is the set of stations reached',
          'BFS’s levels are an artifact of the listing order: a different listing would hand back different hop distances',
          'The two walks are one discipline under two names, since both reach every station',
          'BFS’s frontier IS the level census — the queue’s order hands back hop distances; DFS’s walk IS the recursion read aloud — the visit order is the call sequence, and its seven descents form a spanning tree',
          'The walks merely prepare bookkeeping for lesson 8.4’s union-find, which alone sees the network’s structure',
        ],
        answer: 3,
        explain:
          'Option 3 is the census: the queue’s discipline produces the hop-distance table for free — every station’s level is the shortest ride’s track count — and the stack’s discipline produces the call sequence and the V − 1 descents of a spanning tree: two structure reports, written by containers. Option 0 calls the orders noise, but the level census and the walk tree are exactly the structure the inspector needs. Option 1 confuses the levels with the within-level order: hop distances belong to the map — which stations connect to which — and no listing changes them; a listing only shuffles names inside a band. Option 2 erases a real difference: the walks share the reach but not the order, and each order carries its own structural report. Option 4 hands all the structure to 8.4 — yet the flood’s question, whether the reach is still everything after the cuts, is precisely a level-and-reach question the walks frame; the union-find answers its after-state version, standing on this baseline.',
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
            q: 'The queue’s walk, cold. (a) Run the breadth-first walk from Ambavane over the pinned lists and write the visit order. (b) Write the three frontier levels. (c) Which station enters the ring at step 4, discovered from which station — and why can it not enter earlier?',
            solution: [
              'Take the source and its list: Ambavane is marked and enqueued first; its list runs Bhorgiri, then Cheladi, then Fagane — the engine’s pinned order, read left to right.',
              'So, the heartbeat: dequeue Ambavane (visit 1) and seat all three fresh neighbours — Bhorgiri, Cheladi, Fagane; dequeue Bhorgiri (visit 2) and seat Dhamane; dequeue Cheladi (visit 3) and seat Ekveera and Hadshi; dequeue Fagane (visit 4) and seat Ghodegoan.',
              'Now, the ring drains: Dhamane (visit 5), Ekveera (visit 6), Hadshi (visit 7), Ghodegoan (visit 8) — no station enters twice, because each was marked at its first touch.',
              'Check the levels: level 0 holds Ambavane; level 1 holds the three one-hop stations Bhorgiri, Cheladi, Fagane; level 2 holds the four two-hop stations Dhamane, Ekveera, Hadshi, Ghodegoan — 1 + 3 + 4 = 8, the whole network within two hops.',
              'Hence (c): Ghodegoan enters at step 4, discovered from Fagane — the only level-1 station with a track to it — and it cannot enter earlier, because its other neighbours, Dhamane and Hadshi, are themselves still waiting in the ring at that moment: no station is discovered by a station that has not yet been visited.',
            ],
            answer: 'The order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; the levels: 1 — Ambavane · 3 — Bhorgiri, Cheladi, Fagane · 4 — Dhamane, Ekveera, Hadshi, Ghodegoan; Ghodegoan enters at step 4 from Fagane.',
          },
          {
            q: 'The stack’s walk, cold. (a) Run the depth-first walk from Ambavane over the pinned lists and write the visit order. (b) List the seven descents — the tree edges. (c) A connected network on V stations always yields exactly how many tree edges, and which chapter’s law does that echo?',
            solution: [
              'Take the source under the deepest-first rule: from Ambavane, the first fresh entry in its list is Bhorgiri — visit 1, then visit 2 — and the walk descends at once.',
              'So, the plunge continues: Bhorgiri’s fresh entry is Dhamane (3); Dhamane’s is Ekveera (4); Ekveera’s is Cheladi (5); Cheladi’s is Hadshi (6); Hadshi’s is Ghodegoan (7); Ghodegoan’s list — Dhamane seen, Fagane fresh — gives the last visit, Fagane (8).',
              'Now, count the frames: the eight visits are eight pushes, no pop between them — the stack holds A · B · D · E · C · H · G · F, the whole network in one corridor.',
              'Check the descents: Ambavane→Bhorgiri, Bhorgiri→Dhamane, Dhamane→Ekveera, Ekveera→Cheladi, Cheladi→Hadshi, Hadshi→Ghodegoan, Ghodegoan→Fagane — seven tree edges.',
              'Hence (c): seven tree edges on eight stations is V − 1 — chapter 5’s tree law resurfacing inside the graph: no station is descended into twice, so the descents form a tree spanning every reachable station.',
            ],
            answer: 'The order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane; the descents: Ambavane→Bhorgiri, Bhorgiri→Dhamane, Dhamane→Ekveera, Ekveera→Cheladi, Cheladi→Hadshi, Hadshi→Ghodegoan, Ghodegoan→Fagane; V − 1 = 7 tree edges — chapter 5’s tree law, alive inside the graph.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The ring’s ledger, walked in full. (a) Write the ring’s contents after each of the eight steps, front to tail. (b) At which steps is the ring widest, and how many stations does it hold? (c) Count the enqueues and the entry scans across the whole walk, and state the bill.',
            solution: [
              'Take the walk step by step, front to tail: after step 1 the ring holds Bhorgiri · Cheladi · Fagane; after step 2, Cheladi · Fagane · Dhamane; after step 3, Fagane · Dhamane · Ekveera · Hadshi.',
              'So, continuing: after step 4, Dhamane · Ekveera · Hadshi · Ghodegoan; after step 5, Ekveera · Hadshi · Ghodegoan; after step 6, Hadshi · Ghodegoan; after step 7, Ghodegoan alone; step 8 empties the ring.',
              'Now, the widest moments: steps 3 and 4, when the ring holds 4 stations — the moment level 1 finishes draining while level 2 piles in behind it.',
              'Check the census: 8 enqueues in all — one a station, never two, because marking happens at the door — and the scans sum to the handshake: 3 + 2 + 3 + 3 + 3 + 3 + 2 + 3 = 22 = 2E list entries read exactly once.',
              'Hence the bill: 8 visits plus 22 scans — 30 constant-sized touches, V + 2E — which is Θ(V + E): linear in the network itself.',
            ],
            answer: 'Widest at steps 3 and 4 with 4 stations; 8 enqueues and 22 entry scans; the bill is Θ(V + E) — every station once, every track’s two entries once.',
            figures: [
              {
                caption: 'The ring’s trace for this solution: nine rows — the source’s entry, then each of the eight steps — with the dequeued station, its list’s scan and the queue’s contents as level-coloured chips, the new entries ringed in emerald; the census footer names 8 enqueues, 22 scans and the ring never wider than 4.',
                svg: ds83QueueLedgerSvg(),
              },
            ],
          },
          {
            q: 'The stack’s ledger, walked in full. (a) Give the stack after each of the eight visits. (b) How deep does the stack stand at its deepest, and at which visit? (c) Which tracks does the walk scan but never descend — and why is Fagane’s discovery from Ghodegoan the first touch that wins?',
            solution: [
              'Take the visits with the stack underneath: visit 1 Ambavane — A; visit 2 Bhorgiri — A · B; visit 3 Dhamane — A · B · D; visit 4 Ekveera — A · B · D · E.',
              'So, the corridor continues: visit 5 Cheladi — A · B · D · E · C; visit 6 Hadshi — A · B · D · E · C · H; visit 7 Ghodegoan — A · B · D · E · C · H · G.',
              'Now, visit 8: Ghodegoan’s list runs Dhamane (seen), Fagane (fresh), Hadshi (seen) — the walk descends to Fagane and the stack holds all eight frames, A · B · D · E · C · H · G · F: the deepest moment arrives at the last visit, and no pop happens before it.',
              'Check the four scans that never descend: Ambavane–Cheladi and Ambavane–Fagane, scanned only when the recursion surfaces back at Ambavane’s remaining entries — both long since marked; Dhamane–Ghodegoan, scanned when Dhamane’s list resumes after the Ekveera branch — Ghodegoan was visited inside it; Ekveera–Fagane, scanned when Ekveera’s list resumes — Fagane was visited inside the Cheladi branch.',
              'Hence the first-touch law: Fagane sits in three lists — Ambavane’s, Ekveera’s and Ghodegoan’s — and the walk meets it first inside Ghodegoan’s frame; marking at the push means the later scans, at Ekveera and at Ambavane, find it seen. The tree changes with the listing; the reach never does.',
            ],
            answer: 'The stack deepens frame by frame to all eight at visit 8 — A · B · D · E · C · H · G · F — with no pop before the last visit; the scanned-never-descended tracks are Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan and Ekveera–Fagane; Fagane is discovered from Ghodegoan because that frame scans first.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The order honesty, on the plate. (a) Verify the census: how many visits and how many entry scans does each of the two walks make? (b) Why is the bill Θ(V + E) and not a product in V and E? (c) The inspector asks how many tracks a parcel must ride from Ambavane to Ghodegoan: which walk answers, and what does it say? (d) Why does the same reach not force the same order?',
            solution: [
              'Take the visits: each walk records each station exactly once — marking at first touch forbids seconds — so both make 8 visits, whatever the container.',
              'So, the scans: each visit reads its own list once, and the degree census 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E means both walks read the same 22 entries exactly once.',
              'Now, the bill: 8 markings plus 22 constant scans is 30 touches — linear in V + E, never a product, because no step of either walk re-reads an entry: a station’s list is opened only by that station’s single visit.',
              'Check (c): the level census answers without riding — Ghodegoan sits at level 2, so the shortest ride is 2 tracks, Ambavane → Fagane → Ghodegoan; it is the queue’s walk that hands back this table, while the stack’s order says nothing about distance — its visit 4, Ekveera, is level 2, while its visit 5, Cheladi, is level 1: the corridor dips and climbs through the bands.',
              'Hence (d): the reach is the map’s — all eight stations — but the order is the container’s service law: the queue drains level 1 before touching level 2, the stack takes the newest thread; the second visit already differs, Bhorgiri → Cheladi against Bhorgiri → Dhamane, and both are honest.',
            ],
            answer: 'Both walks: 8 visits, 22 scans, Θ(V + E); Ghodegoan is 2 tracks out — level 2, answered by the BFS level census (Ambavane → Fagane → Ghodegoan); the orders differ because the containers’ service laws differ — the reach never ordered anything.',
            figures: [
              {
                caption: 'The comparison plate for this solution: the queue’s lane sweeps the level bands — L0, then L1 L1 L1, then L2 L2 L2 L2 — while the stack’s lane interleaves them — L0, L1, L2, L2, L1, L2, L2, L1 — the same eight stations coloured by the same three levels under two disciplines, at a bill of 8 visits and 22 scans each.',
                svg: ds83CompareSvg(),
              },
            ],
          },
          {
            q: 'An examiner’s census, GATE style. Given the maintenance map with the pinned lists, consider the order Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. (a) Could the queue’s walk have produced it? (b) Could the stack’s? (c) In return — could the stack’s walk ever produce the queue’s order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan? Justify each answer with a one-step refusal or a witness.',
            solution: [
              'Take the offered order’s third station, Dhamane, and read its level: Dhamane is level 2 — its shortest ride from Ambavane runs Ambavane → Bhorgiri → Dhamane, and no track joins Ambavane to Dhamane directly.',
              'So, (a): no queue can produce it — by step 2 the ring holds Bhorgiri, Cheladi and Fagane together, all three seated during Ambavane’s own visit, and first in, first out serves all of them before any level-2 station can leave; a level-2 station recorded third, while level 1 is unfinished, refuses the BFS claim in one step.',
              'Now, (b): the stack produces it — this is the pinned depth-first walk: from Bhorgiri the only fresh neighbour is Dhamane, from Dhamane the first fresh is Ekveera, then Cheladi, Hadshi, Ghodegoan, and Fagane last from Ghodegoan — the eight-station corridor of Illustration 2, witnessed in full.',
              'Check (c): no — after visit 2 the stack stands inside Bhorgiri’s frame, whose list holds only Ambavane (seen) and Dhamane (fresh); the queue’s third station is Cheladi, and there is no Bhorgiri–Cheladi track at all — the third visit of any stack walk from Ambavane is Dhamane, whatever the listing order.',
              'Hence the census rule the examiner is drilling: test an order against the levels before you test it against the lists — a level-2 station before level 1 is finished is never BFS, and a visit not adjacent to the previous frame’s station is never DFS.',
            ],
            answer: 'The offered order is the stack’s walk and no queue’s — Dhamane (level 2) at visit 3 refuses BFS in one step; and no stack walk yields the queue’s order, because the third visit after Bhorgiri must be Dhamane — Cheladi is not even adjacent to Bhorgiri.',
          },
        ],
      },
    ],
  },
]
