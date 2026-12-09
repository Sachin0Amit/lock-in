import type { Block } from '../../../src/data/library/types'

function os52DfsWalkSolutionSvg(): string {
  return `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth-first cycle detection on a wait-for graph: a ring P1 to P2 to P3 back to P1, with P4 off to the side waiting for nobody; the walk marks P1, P2, P3 in visit order and the closing edge returns to the marked P1, finding the cycle, while P4 stands outside every ring — hungry, not deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52d-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52d-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the depth-first walk on the wait-for ring</text>
<circle cx="250" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="250" y="105" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<circle cx="450" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="450" y="105" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<circle cx="350" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="350" y="249" text-anchor="middle" font-size="13" fill="#166534">P3</text>
<line x1="278" y1="100" x2="420" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="434" y1="122" x2="367" y2="221" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="336" y1="222" x2="268" y2="123" stroke="#dc2626" stroke-width="2" marker-end="url(#os52d-c)"/>
<circle cx="212" cy="66" r="10" fill="#d97706"/>
<text x="212" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">1</text>
<circle cx="488" cy="66" r="10" fill="#d97706"/>
<text x="488" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">2</text>
<circle cx="394" cy="262" r="10" fill="#d97706"/>
<text x="394" y="266" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">3</text>
<text x="350" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 → P2 → P3 → P1</text>
<text x="350" y="192" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the ring closes — cycle</text>
<circle cx="640" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="640" y="249" text-anchor="middle" font-size="13" fill="#166534">P4</text>
<text x="640" y="294" text-anchor="middle" font-size="12" fill="#0d9488">waits for nobody</text>
<line x1="60" y1="322" x2="720" y2="322" stroke="#fcd34d" stroke-width="1"/>
<text x="390" y="344" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">walk from P1: mark P1, then P2, then P3 — the closing edge finds P1 marked: cycle</text>
<text x="390" y="362" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">P4 never joins the ring — it waits for nobody: hungry, not deadlocked</text>
</svg>`
}

function os52ReadingPanelSvg(): string {
  return `<svg viewBox="0 0 780 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reading exercise graph: P1 and P2 close a two-cycle over the single-instance resources R1 and R2, while P3 holds one instance of the two-instance resource R3 and requests another as the second instance sits free; the panel asks which processes are deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52r-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52r-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">a mixed graph — read it before you judge</text>
<rect x="158" y="61" width="64" height="38" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="174" cy="80" r="4" fill="#d97706"/>
<text x="202" y="85" text-anchor="middle" font-size="12.5" fill="#166534">R1</text>
<circle cx="115" cy="200" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="115" y="204.5" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<rect x="158" y="301" width="64" height="38" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="174" cy="320" r="4" fill="#d97706"/>
<text x="202" y="325" text-anchor="middle" font-size="12.5" fill="#166534">R2</text>
<circle cx="290" cy="200" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="290" y="204.5" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<line x1="166" y1="103" x2="131" y2="176" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="131" y1="224" x2="165" y2="297" stroke="#ea580c" stroke-width="2" marker-end="url(#os52r-req)"/>
<line x1="215" y1="297" x2="270" y2="224" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="270" y1="176" x2="215" y2="103" stroke="#ea580c" stroke-width="2" marker-end="url(#os52r-req)"/>
<text x="114" y="130" text-anchor="end" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="116" y="272" text-anchor="end" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="284" y="272" text-anchor="start" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="282" y="130" text-anchor="start" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="548" y="44" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">the free instance</text>
<text x="548" y="60" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">no assignment edge leaves it</text>
<line x1="548" y1="66" x2="548" y2="80" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2"/>
<rect x="502" y="69" width="76" height="42" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="520" cy="90" r="4" fill="#d97706"/>
<circle cx="548" cy="90" r="4" fill="#d97706"/>
<text x="569" y="95" text-anchor="middle" font-size="12.5" fill="#166534">R3</text>
<circle cx="540" cy="250" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="540" y="254.5" text-anchor="middle" font-size="13" fill="#166534">P3</text>
<line x1="521" y1="115" x2="536" y2="222" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="545" y1="224" x2="548" y2="115" stroke="#ea580c" stroke-width="2" marker-end="url(#os52r-req)"/>
<text x="540" y="294" text-anchor="middle" font-size="12" fill="#0d9488">holds one instance · requests another</text>
<line x1="60" y1="352" x2="720" y2="352" stroke="#fcd34d" stroke-width="1"/>
<text x="390" y="374" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">one dot per instance · a dot with an assignment edge is held · a dot with no edge is free</text>
</svg>`
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The Diagnosis, Priced',
  },
  {
    kind: 'para',
    text: 'Take stock of the toolkit. A grammar — circles, rectangles, dots, and two arrow kinds — that turns the kernel’s two tables into a picture any snapshot can be read from. Two verdicts — with one instance per resource on a ring, the cycle is the verdict; with several instances, the cycle is necessary but not sufficient, and the dot-count is the tell. A projection — the wait-for graph, legal exactly in the single-instance world, where it shrinks the picture to circles. And a walk — mark, recurse, unmark — that hunts rings mechanically and names the frozen set, leaving the merely hungry outside.',
  },
  {
    kind: 'para',
    text: 'Now the honest ledger of what the picture cannot do. The graph diagnoses; it does not price. When instances multiply, the verdict needs arithmetic — the allocation and request tables read together, which is lesson 5.4’s detection walk, where the same ring P1 → P2 → P3 → P1 with the hungry P4 reappears as the worked census of a full detection. And when we would rather never reach the diagnostician at all, the cures of lesson 5.3 begin from exactly the shapes drawn here: prevention breaks one of 5.1’s four conditions — a total order on resources, for instance, is a law that makes the ring un-drawable — and avoidance prices each grant against a claimed maximum before the shape can even form. Prevention is geometry turned into policy; avoidance is geometry turned into bookkeeping.',
  },
  {
    kind: 'para',
    text: 'The resource classes make the stakes concrete. Chapter 6’s virtual memory and file I/O will multiply the tables this lesson draws on — memory frames, file handles, device channels — and every one of them will pass through the same grammar: a type, a count of instances, holders and requesters. A semaphore guarding a buffer is a single-instance resource; a pool of two tape drives is a rectangle with two dots; a blocked acquire is a request edge. When you meet the Banker’s ledger in 5.3 and the detection walk in 5.4, read them as this lesson’s graph continued: the same holdings and wants, priced instead of drawn.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE S8 and UGC NET U5 examination lines treat this seat as a source of cheap, certain marks, which is the kindest thing an exam can do. The four moves — read a graph, apply the two verdicts, project, walk — each have a worked example above, and the ring P1 → P2 → P3 → P1 with the hungry P4 is the setting the exams return to. Practise until the two verdicts are reflexes: one dot convicts, several dots only suspect.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What this seat earns on the exam line',
    text: 'From this seat the exams ask four moves: read a drawn graph aloud; apply the two verdicts — single instance, the cycle is the verdict; multiple instances, necessary but not sufficient; project a single-instance system onto its wait-for graph; and run the depth-first walk to name the deadlocked set and the merely hungry. Every move is a worked example above, and the classic setting is the ring P1 → P2 → P3 → P1 with P4 free.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In a resource-allocation graph, what do the two edge kinds record, exactly?',
        options: [
          'A request edge runs from a resource to a process, and an assignment edge runs from a process to a resource.',
          'Both edge kinds run from process to resource; they differ only in the colour the drawing gives them.',
          'An assignment edge records a want, and a request edge records a hold.',
          'Request edges join two processes, and assignment edges join two resources.',
          'A request edge runs from a process to a resource and records a want; an assignment edge runs from a resource to a process and records a hold.',
        ],
        answer: 4,
        explain: 'Option 4 states the grammar exactly: wants point at rectangles, holds point out of rectangles at circles, and the direction is the meaning. Option 0 swaps the two directions — the classic reversal the read-aloud drill exists to fix. Option 1 treats direction as decoration; in this grammar the direction is the entire content, and colour merely helps the eye. Option 2 swaps the roles, asking a hold to point at a want. Option 3 describes edges no resource-allocation graph contains — edges between two processes belong to the wait-for projection, a different graph built from this one, not to the RAG itself.',
      },
      {
        q: 'A cycle is found in the resource-allocation graph of a system in which every resource type has exactly one instance. What may you conclude?',
        options: [
          'The processes on the cycle are deadlocked — with a single instance per resource, a cycle is necessary and sufficient.',
          'Nothing at all: a cycle never supports any conclusion about deadlock.',
          'The system is unsafe, so the Banker’s algorithm must pretend-grant every pending request.',
          'Only starvation is present: the cycle’s members wait a long time, but each will eventually proceed.',
          'Deadlock follows only if the resources on the cycle are also shareable.',
        ],
        answer: 0,
        explain: 'Option 0 is the single-instance law: each member of the ring waits for the only instance of a resource another member holds, both are blocked, and no release can ever come from inside the ring — the cycle is the verdict. Option 1 overstates the honesty: the caution belongs to the multiple-instance world, where a cycle is only necessary. Option 2 confuses diagnosis with avoidance — the Banker’s tables of 5.3 price grants against claimed maxima and are never invoked by a shape, and the pretend-grant happens one request at a time, followed by a safety walk, never for “every” request at once. Option 3 is the starvation reading, which belongs to a wait with no cycle — a single-instance ring never thaws, so “eventually” is exactly wrong. Option 4 inverts a condition: shareable resources break mutual exclusion, so a request for them would not even block; shareability makes deadlock less possible, not more.',
      },
      {
        q: 'Resource R has two instances. P1 and P2 each hold one, and each requests another; the projected wait-for picture shows the same two-cycle P1 → P2 → P1 as a deadlocked pair. Which statement is true?',
        options: [
          'The two-cycle proves deadlock — a cycle is always sufficient.',
          'No system whose wait-for graph contains a two-cycle can ever be deadlocked.',
          'The projection is invalid, because resource nodes may never be deleted.',
          'The cycle is necessary but not sufficient — a released instance can break the ring, so the graph alone cannot decide.',
          'One of P1, P2 must be terminated at once to break the cycle.',
        ],
        answer: 3,
        explain: 'Option 3 is the multi-instance honesty: the identical ring shape can be frozen or thawable, and which one it is depends on whether a holder can release — a fact about programs that the graph never draws. The dot-count is the tell, and the deciding arithmetic belongs to 5.4’s detection walk. Option 0 misapplies the single-instance law, whose sufficiency ends at one dot per rectangle. Option 1 overreacts in the opposite direction: with one instance per resource a two-cycle is a deadlock, so “ever” is exactly wrong. Option 2 attacks the wrong tool — the projection is the pinned shortcut for single-instance systems, and this very scenario is why its verdict must be read with the instance count in hand. Option 4 jumps to recovery, which is 5.4’s business — and no sane system aborts a process on a suspicion the graph itself admits it cannot settle.',
      },
      {
        q: 'When may an operating system replace the resource-allocation graph with a wait-for graph for the purpose of deadlock detection?',
        options: [
          'Always — the two graphs carry exactly the same information for every detection purpose.',
          'Whenever every resource is shareable, so that no process ever waits.',
          'When every resource type has a single instance — each request edge then re-points at exactly one holder.',
          'Only after the system is already known to be deadlocked.',
          'Only when the number of processes exceeds the number of resource types.',
        ],
        answer: 2,
        explain: 'Option 2 is the projection’s license: a single instance means a unique holder, so re-pointing each request at that holder loses nothing and the rectangles can be deleted. Option 0 is false precisely where it matters — with several instances, “the holder” is not one node, and the projection would erase the dot-count that the honesty of the verdicts depends on. Option 1 describes a world with no waiting at all: the wait-for graph would have no edges, which makes it useless rather than legal. Option 3 has the dependency backwards — detection is how deadlock is discovered, not something that presupposes it. Option 4 invents a counting rule that does not exist: the legality of the projection is about instances per resource type, never about how many circles there are.',
      },
      {
        q: 'During a depth-first cycle walk on a wait-for graph, the walk follows an edge into a node that is marked — that is, on the walk’s current path. What has it found?',
        options: [
          'Nothing — the node must have been finished earlier, and edges into finished nodes are always harmless.',
          'A cycle: the walk has returned to a node on its own current path, and the path segment it closes is a deadlock candidate.',
          'An ambiguity — the walk must restart from an unmarked node before anything can be concluded.',
          'A recovery obligation — the marked node must be aborted so the walk can continue.',
          'Proof that the graph is acyclic and the mark was left by mistake.',
        ],
        answer: 1,
        explain: 'Option 1 is the ring-detector’s whole sentence: marked means on the current path, so an edge back into it closes a directed ring — exactly how the walk closes P1 → P2 → P3 → P1 on the pinned three-process ring. Option 0 confuses the two seen-states: an edge into a finished node is indeed harmless, but a finished node has been unmarked, and the question says the node is marked. Option 2 misreads the discovery as a defect — the closing edge is the answer, not an error, and no restart is needed. Option 3 imports recovery, which is 5.4’s business; detection never kills, it only names. Option 4 asserts the exact opposite of what a closing edge proves.',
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
            q: 'Translate the pinned snapshot into the graph grammar: R1’s only instance is assigned to P1, R2’s only instance is assigned to P2, P1 requests an instance of R2, and P2 requests an instance of R1. Name the node kinds, the instance dots, and all four edges with their directions.',
            solution: [
              'Take the cast exactly as the pins fix it: two processes, P1 and P2, and two single-instance resources, R1 and R2.',
              'So, the nodes: P1 and P2 are circles; R1 and R2 are rectangles carrying one dot each — each dot is the type’s single instance.',
              'Now, the assignment edges run resource → process: R1 → P1 and R2 → P2, each recording a hold.',
              'Now, the request edges run process → resource: P1 → R2 and P2 → R1, each recording a want.',
              'Check the shape the four edges close: R1 → P1 → R2 → P2 → R1 — a directed ring through all four nodes.',
              'Hence this is the pinned two-cycle, the drawn form of 5.1’s circular-wait witness: each process holds exactly what the other needs.',
            ],
            answer: 'Circles P1, P2; rectangles R1, R2 with one dot each; assignments R1 → P1 and R2 → P2; requests P1 → R2 and P2 → R1 — a closed ring.',
          },
          {
            q: 'The pinned system grows: in the wait-for graph, P1 waits for P2, P2 for P3, P3 for P1, and P4 waits for nobody. Where does P4 sit in the wait-for graph, and what is its exact status?',
            solution: [
              'Take P4’s row in the census: no process holds something P4 needs, and P4 holds nothing anyone waits on.',
              'So, in the wait-for graph P4 is an isolated circle — no edge leaves it and no edge enters it.',
              'Now, apply the ring test: the only cycle in the graph is P1 → P2 → P3 → P1, and P4 stands on none of its edges.',
              'Check the single-instance verdict: only processes on a ring can be deadlocked, and P4 is on no ring.',
              'Hence P4 is not deadlocked — at worst it is hungry, in 5.1’s exact sense: indefinite waiting without a cycle.',
            ],
            answer: 'P4 is isolated in the wait-for graph — outside the ring P1 → P2 → P3 → P1, never deadlocked, at most merely hungry.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the mixed graph in the panel: three processes, three resources. Name the deadlocked set, and justify every membership — and every non-membership.',
            solution: [
              'Take the left cluster first: R1 and R2 each carry one dot — single instances — with assignments R1 → P1 and R2 → P2, and cross requests P1 → R2 and P2 → R1.',
              'So, the four edges close the ring R1 → P1 → R2 → P2 → R1, and the wait-for read is the two-cycle P1 → P2 → P1.',
              'Now, apply the single-instance law: one instance per resource on the cycle plus the cycle itself is a verdict — P1 and P2 are deadlocked.',
              'Check why no release can save them: each holds the very instance the other needs, and both are blocked — the ring is frozen.',
              'Now, the right cluster: R3 carries two dots, one with an assignment edge into P3 and one with no edge at all — a free instance.',
              'So, P3’s request for another instance can be granted from the free dot the moment the scheduler looks — P3 is not blocked forever.',
              'Check the cycle honesty: P3 → R3 → P3 is a cycle too, but two dots mean the cycle alone cannot decide — the free dot does.',
              'Hence the deadlocked set is {P1, P2}; P3 proceeds, and the free instance is exactly the detail a shape-only reader misses.',
            ],
            answer: 'Deadlocked set {P1, P2}; P3 survives — its request is satisfied by the free instance of R3.',
            figures: [
              {
                caption: 'The reading panel — the single-instance pair on the left, the two-dot resource with a free instance on the right.',
                svg: os52ReadingPanelSvg(),
              },
            ],
          },
          {
            q: 'Project the pinned single-instance pair onto its wait-for graph, step by step, and run the verdict there.',
            solution: [
              'Take the resource-allocation graph: assignments R1 → P1 and R2 → P2, requests P1 → R2 and P2 → R1, one dot per rectangle.',
              'So, delete the resource nodes R1 and R2 — legal, because each single-instance resource has at most one holder.',
              'Now, re-route the wants: P1’s request for R2 re-points at R2’s holder P2, giving P1 → P2; P2’s request for R1 re-points at P1, giving P2 → P1.',
              'Check the result: two nodes, two edges, the two-cycle P1 → P2 → P1.',
              'Now, run the verdict: the projection is truthful here because the world is single-instance, and a cycle in the wait-for graph is a verdict — both processes are deadlocked.',
              'Hence the projection lost nothing but the rectangles: the wait-for two-cycle says exactly what the resource-allocation ring said.',
            ],
            answer: 'Wait-for graph: P1 → P2 → P1 — a two-cycle; verdict: deadlock.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the depth-first walk on the wait-for ring P1 → P2 → P3 → P1 with P4 free. Report every mark and unmark, the cycle you close, the deadlocked set, and P4’s exact status.',
            solution: [
              'Take the wait-for graph as the pins fix it: P1 waits for P2, P2 for P3, P3 for P1 — and P4 waits for nobody.',
              'So, start the walk at P1: mark P1 — it is now on the current path, which reads P1.',
              'Now, follow P1’s edge to P2: unmarked, so mark it and recurse — the path reads P1 · P2.',
              'Now, follow P2’s edge to P3: unmarked again — mark it — the path reads P1 · P2 · P3.',
              'Check the next edge: P3 → P1, and P1 is marked and on the current path, not merely finished.',
              'So, the walk closes the cycle P1 → P2 → P3 → P1, and the deadlocked set is {P1, P2, P3}.',
              'Now, unwind: pop and unmark P3, then P2, then P1 — each is finished, and no later ring can pass through a finished node, because every path out of it was already walked.',
              'Hence the outer sweep visits P4 last: marked, no outgoing edges, unmarked — no cycle ever touches it, so P4 is merely hungry, not deadlocked.',
            ],
            answer: 'Cycle P1 → P2 → P3 → P1; deadlocked set {P1, P2, P3}; P4 hungry — outside every cycle.',
            figures: [
              {
                caption: 'The ring with the hungry P4 — the walk from P1 marks the ring in order and closes it at P1.',
                svg: os52DfsWalkSolutionSvg(),
              },
            ],
          },
          {
            q: 'Draw, in words, the two-instance counterexample and settle the verdict question: what exactly does the graph fail to know, and where is that knowledge found?',
            solution: [
              'Take the pins’ counterexample: one resource R with two instances; P1 holds one, P2 holds the other; each requests another instance of R.',
              'So, draw it: one rectangle R carrying two dots, assignment edges R → P1 and R → P2, and request edges P1 → R and P2 → R.',
              'Check for cycles: P1 → R → P1 and P2 → R → P2 — the graph is cyclic, and the wait-for read is the same two-cycle P1 → P2 → P1 as the deadlocked pair.',
              'Now, the honest question: is the ring frozen? If both processes must hold two instances before they can proceed, it is; if either can finish with one and release it, the freed instance satisfies the other’s request and the ring thaws.',
              'So, the shape alone cannot tell a frozen ring from a thawable one — that is the necessary-but-not-sufficient honesty, and the dot-count (two, not one) is the tell.',
              'Hence the tie is broken outside the graph: by the allocation and request arithmetic — the detection walk of 5.4, which reads the tables the picture never drew.',
            ],
            answer: 'The graph cannot know whether a holder can release; with multiple instances the cycle is necessary but not sufficient — the arithmetic decides.',
          },
        ],
      },
    ],
  },
]
