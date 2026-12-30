import type { Block, Lesson } from '../../src/data/library/types'
export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'From Two Lists to a Picture',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 ended with a list of four rules. The rules are **mutual exclusion**, **hold and wait**, **no preemption**, and **circular wait**. Break even one rule, and a would-be deadlock melts away. Now, a hard question. Can a computer check four rules for every little group of programs, all day long? No. That would be like interviewing every toy in a giant toy box, one by one, about what it needs next. Too many toys. Too many questions. But here is the happy surprise. To run at all, the computer already keeps two simple lists. One list says who holds what. The other says who wants what. This lesson turns those two lists into a picture.',
  },
  {
    kind: 'para',
    text: 'The picture is dots and arrows on paper. Grown-ups call it a directed graph. Here, its name is the **resource-allocation graph** — a drawing of who holds what and who wants what. Two facts about this picture rule the whole lesson. First, the computer can draw it from lists it already keeps. No new tools are needed — only redrawing. Second, and far more important: the shapes in the picture can prove things. One shape is a closed ring of arrows. With one particular dot-count inside the rectangles, that ring carries a proof of deadlock. Change the dot-count, and the very same ring carries only a suspicion. A proof and a suspicion can look exactly alike. The difference will be, quite literally, one dot.',
  },
  {
    kind: 'para',
    text: 'Here is the route of our walk, with four stops. Stop one: learn the drawing rules — circles, rectangles, dots, and two kinds of arrows — until any graph can be read aloud like a story about holdings and wants. Stop two: the two cycle verdicts, the engine of the lesson. When does a ring prove deadlock? When does it only warn? Examinations love that question, so we will practise it until it feels easy. Stop three: shrink the picture with the wait-for projection. Stop four: learn the depth-first walk that hunts rings mechanically. All the while, keep 5.1’s fourth condition in your pocket. The circular wait is the condition this lesson draws — a ring in the graph is that condition made visible.',
  },
  {
    kind: 'para',
    text: 'One small thing before we draw. This lesson is the doctor’s check-up. A check-up is not a cure. The graph can tell us the sickness is there. It cannot tell us what the medicine will cost. The cures are priced in the two lessons that follow. Lesson 5.3 teaches prevention and avoidance — there the Banker’s ledger decides whether a grant keeps the system safe. Lesson 5.4 teaches detection and recovery — there the system confesses that deadlock may happen and pays to undo it. So remember the chapter’s order of operations: graph first, verdict second, price tag last.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A proof wearing a picture',
    text: 'The operating system already keeps both lists this graph needs — the allocation table and the request table. The resource-allocation graph adds no data. Not one bit. It only rearranges what already exists, so that your eye — and an algorithm — can hunt for rings. Turning bookkeeping into a picture is the entire trick. From that point on, the shapes carry the proof. In five-year-old words: the computer already wrote down who holds what and who wants what; the graph just draws that list with circles and arrows, so finding a stuck ring becomes a game of look-and-see.',
  },
  {
    kind: 'heading',
    text: 'The Drawing Rules of the Graph',
  },
  {
    kind: 'para',
    text: 'The rules are short, and each one is worth memorising exactly, like the rules of a board game. A process is a worker inside the computer. We draw each process as a circle and write its name in it — P1, P2, and so on. A resource is something processes use. We draw each resource type as a rectangle and write its name on it — R1, R2, and so on. Now the dots. Inside each rectangle sits one dot for every **instance** of that type, and an instance is one usable copy. Say a type has two identical drives. That is one rectangle carrying two dots. A type with a single copy is the same rectangle carrying one dot. The dot is the precious bit. A dot is what can be held, granted, requested, or left free. Never the rectangle itself — the dots are the prize.',
  },
  {
    kind: 'para',
    text: 'The arrows come in exactly two kinds, and their direction is their meaning. A **request edge** runs from a process circle to a resource rectangle. It says: this process wants one instance of that resource and is waiting for it. A want is drawn pointing at the thing wanted — like your hand reaching for a cookie on a high shelf. An **assignment edge** runs from a resource rectangle to a process circle. It says: one instance of that resource is currently held by that process. A hold is drawn pointing from the thing held to its holder. Memorise the pair as two little questions. Request edges answer: “who wants what?”. Assignment edges answer: “who holds what?”. Two questions, two arrow kinds. That is the whole grammar of wants and holds.',
  },
  {
    kind: 'para',
    text: 'Reading a graph aloud is the first skill, and it is mechanical — like reading words off a page. Every assignment edge becomes a sentence of the form “P1 holds an instance of R1”. Every request edge becomes one of the form “P2 wants an instance of R1”. Read all the edges, and you have spoken the entire snapshot — the holdings, the wants, and nothing else. And we really do mean nothing else. The graph does not say how long anyone has waited. It does not say what anyone will request next. It does not say which process the CPU is running right now. It is a still photograph of holdings and wants, taken at one instant.',
  },
  {
    kind: 'para',
    text: 'This snapshot honesty deserves its own paragraph, because the whole lesson rests on it. The graph is redrawn from moment to moment. When a wish is granted, its request edge flips around and becomes an assignment edge. When a holder lets go, an assignment edge is erased outright. So think carefully. A cycle in the graph is a claim about this instant. Deadlock is a claim about the whole future — that no member of some set of processes will ever proceed. When can one frozen instant settle a question about the whole future? The verdicts below answer exactly that. We will learn when a ring can never be rewritten. And we will learn when it merely has not been rewritten yet.',
  },
  {
    kind: 'para',
    text: 'Do the circles and rectangles look familiar? They should. Chapter 4’s classic one-sentence witnesses were tiny resource-allocation graphs in disguise. Take the two-lock cycle of section 4.2 — two threads each taking two mutex locks in opposite orders. That is a two-circle, two-rectangle ring, exactly like the one we draw below. Why? A mutex is a single-instance resource. A blocked lock call is a request edge. The reversed buffer and the all-left table of section 4.4 are the same disease in library clothes. Chapter 4 named the disease, one sentence per classic. This chapter owns it. And this lesson is where it becomes visible as a shape.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'resource-allocation graph', def: 'A drawing of one system snapshot: processes as circles, resource types as rectangles with one dot per instance, and request and assignment edges joining them.' },
      { term: 'process node', def: 'A circle with the process’s name inside — the busy worker that can hold instances and want instances.' },
      { term: 'resource node', def: 'A rectangle with the resource type’s name on it. The dots inside say how many instances of the type exist — one dot, one copy.' },
      { term: 'instance dot', def: 'One dot inside a resource rectangle, one dot per instance — the unit that can be held, granted, requested, or left free.' },
      { term: 'request edge', def: 'An arrow from a process circle to a resource rectangle. It says: the process wants one instance of that type and is waiting for it.' },
      { term: 'assignment edge', def: 'An arrow from a resource rectangle to a process circle. It says: one instance of that type is currently held by that process.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The grammar of the resource-allocation graph. Top: the four shapes — a process is a circle, a resource is a rectangle with one dot per instance, a request edge runs process → resource, and an assignment edge runs resource → process. Bottom: the pinned two-cycle drawn in full — assignments R1 → P1 and R2 → P2, requests P1 → R2 and P2 → R1 — with the ring read clockwise through all four nodes. Say each arrow aloud, and you have read the whole graph.',
    svg: os52RagGrammarSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the pinned graph aloud',
    steps: [
      'Take the four edges exactly as the pins fix them: assignments R1 → P1 and R2 → P2, and requests P1 → R2 and P2 → R1.',
      'So, read the holdings first: “P1 holds the only instance of R1” and “P2 holds the only instance of R2”. Two assignment edges, two dots spoken for.',
      'Now, read the wants: “P1 wants an instance of R2” and “P2 wants an instance of R1”. Both request edges point at rectangles with no free dot left.',
      'Check the shape: the four arrows close a directed ring, R1 → P1 → R2 → P2 → R1 — a cycle in the resource-allocation graph.',
      'Hence the picture speaks its one-sentence diagnosis: each process holds exactly what the other needs. That is 5.1’s circular-wait condition drawn as a ring, with mutual exclusion, hold and wait, and no preemption quietly keeping the ring together.',
    ],
    answer: 'P1 holds R1 and wants R2; P2 holds R2 and wants R1 — a closed ring, the circular wait drawn as a picture.',
  },
  {
    kind: 'table',
    caption: 'The pinned pair, edge by edge.',
    head: ['Edge', 'Kind', 'Runs', 'Reads aloud as'],
    rows: [
      ['R1 → P1', 'assignment', 'resource → process', 'P1 holds the only instance of R1'],
      ['R2 → P2', 'assignment', 'resource → process', 'P2 holds the only instance of R2'],
      ['P1 → R2', 'request', 'process → resource', 'P1 waits for an instance of R2'],
      ['P2 → R1', 'request', 'process → resource', 'P2 waits for an instance of R1'],
    ],
  },
  {
    kind: 'heading',
    text: 'When Does a Ring Convict?',
  },
  {
    kind: 'para',
    text: 'First, meet the **cycle** — the word for a ring. A cycle is a directed walk that leaves a node and returns to it. Follow the arrows head to tail. If you can come home without lifting your pencil, you have a cycle. Now the big question — in exams and in real computers. What is a cycle worth? The answer comes in two verdicts, and the border between them is the number of dots inside the rectangles on the ring. First, the easy direction, which holds in every world. If the graph has no cycle at all, there is no deadlock. Why? Deadlock requires the circular-wait condition of 5.1. And circular waiting among holders and requesters is exactly what a ring draws. No ring, no circular wait, no deadlock. So a cycle is always necessary for deadlock. The only question left is when it is also sufficient.',
  },
  {
    kind: 'para',
    text: 'Now the strong verdict. Take the pinned pair from Illustration 1 and walk its ring, edge by edge. R1’s rectangle carries one dot, and that dot is assigned to P1. P2 requests R1, so P2 can proceed only after P1 releases. But P1 requests R2, whose single dot is assigned to P2 — so P1 proceeds only after P2 releases. Each waits for the other. Each is itself blocked. The supply of releases inside this ring is zero, and it stays zero forever. That is deadlock — and nothing but the shape and the dot-count were needed to prove it.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The single-instance cycle law',
    text: 'If every resource involved in a cycle of the resource-allocation graph has exactly one instance, then the processes on that cycle are deadlocked. Conversely, in this single-instance world every deadlock shows a cycle in the graph. With one dot per rectangle on the ring, the cycle is the verdict — necessity and sufficiency in one shape. In five-year-old words: when every toy on the ring has only one copy, the toys chase each other in a circle that can never end — so when you see that one-copy ring, you may shout “deadlock”.',
  },
  {
    kind: 'derivation',
    title: 'Why a one-dot ring can never thaw',
    statement: 'Walk the pinned pair edge by edge, and see why one dot per rectangle turns a ring into a verdict.',
    steps: [
      { label: 'Assign R1', formula: 'R1 \\to P1', explanation: 'R1’s rectangle holds one dot — its only instance — and the assignment edge hands that one prize to P1.' },
      { label: 'Assign R2', formula: 'R2 \\to P2', explanation: 'Likewise R2’s only instance sits with P2. So the full supply of both resources is already inside the ring.' },
      { label: 'Request P2 → R1', formula: 'P2 \\to R1', explanation: 'P2 asks for an instance of R1. The only one is held by P1, so P2 can proceed only after P1 releases.' },
      { label: 'Request P1 → R2', formula: 'P1 \\to R2', explanation: 'P1 asks for an instance of R2. The only one is held by P2, so P1 waits on P2 in exactly the same way.' },
      { label: 'Close the ring', formula: 'P1 \\to P2 \\to P1', explanation: 'Each process waits for the other. The wait-for read of the ring is the two-cycle P1 → P2 → P1 — formalised in the next section.' },
      { label: 'No release is possible', explanation: 'A release needs a process that can run to the end. But both holders are blocked inside the ring. So the supply of releases is zero, forever.' },
    ],
    result: 'With one instance per resource on the ring, every member is blocked, and no member can ever unblock another — $\\text{the cycle is the verdict: deadlock.}$',
  },
  {
    kind: 'para',
    text: 'Notice what the ring quietly collects. The single-instance law proved deadlock from shape plus dots. But look again, and 5.1’s four conditions are all there in the drawn ring, holding it together. The instances are non-shareable — that is mutual exclusion. Each process holds one resource while waiting for another — that is hold and wait. The system will not snatch an assigned instance away — that is no preemption. And the two waits close a loop — that is circular wait. So the graph does not replace the four conditions. It displays the fourth, and lets the other three be read off the edges. That is why the circular wait is the condition this lesson owns: it is the one that has a shape.',
  },
  {
    kind: 'para',
    text: 'Now break the verdict gently — with more dots. Keep the two processes, but replace the two single-instance resources with a single resource R whose rectangle carries two dots. P1 holds one instance. P2 holds the other. Both dots are spoken for. And each process requests another instance of R. Here is the drawn graph: rectangle R with two dots, assignment edges R → P1 and R → P2, and request edges P1 → R and P2 → R. Hunt for cycles, and you find them immediately: P1 → R → P1, and P2 → R → P2. The graph is just as cyclic as the deadlocked pair. And the wait-for read of it is the same two-cycle, P1 → P2 → P1.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the two-instance counterexample',
    steps: [
      'Take the pins’ counterexample: one resource R whose rectangle carries two dots, and two processes, P1 and P2. Each holds one instance and each requests another.',
      'So, draw the edges: assignments R → P1 and R → P2 — both dots are spoken for — and requests P1 → R and P2 → R. Each request points at a rectangle with no free dot left.',
      'Now, hunt for cycles: P1 → R → P1 and P2 → R → P2 — the graph is cyclic, and the wait-for read is the same two-cycle P1 → P2 → P1 as the deadlocked pair of Illustration 1.',
      'Check the dot-count, though: R has two instances, not one, so the single-instance law does not apply — the shape alone cannot decide.',
      'Now, test the thaw: if P1 releases its instance — say its program can finish with the one it holds — a free dot appears. P2’s pending request is granted from it, P2 finishes and releases, and the ring dissolves completely.',
      'Hence the verdict’s honesty: a cycle is necessary but not sufficient when instances are multiple — whether the ring is frozen or thawable is a fact about programs, not about shapes.',
    ],
    answer: 'Same two-cycle shape, different verdict — with two instances the ring can thaw, so the graph alone cannot convict.',
  },
  {
    kind: 'para',
    text: 'And yet this ring is not a verdict, and the pins are exact about why: it is not necessarily deadlock — a released instance breaks it. Suppose P1’s program can finish its work with the one instance it holds. Then P1 releases, a free dot appears, P2’s pending request is granted from it, P2 finishes and releases — and the ring that looked frozen thaws completely. Suppose instead that both programs must hold two instances before they can proceed at all. Then the ring is frozen, and the two processes are deadlocked. And the graph looks identical in both cases. Same circles, same rectangle, same four arrows, same two dots. Whether a ring is frozen or thawable is a fact about programs, not about shapes. That is the precise sense in which a cycle with multiple instances is necessary but not sufficient.',
  },
  {
    kind: 'para',
    text: 'So the tell is the dot-count, and the discipline is to read it before you convict. One dot per rectangle on the ring? Then the cycle is the verdict. Two or more dots somewhere on the ring? Then the cycle is a lead, not a conviction. The deciding arithmetic lives in the allocation and request tables, and lesson 5.4’s detection walk is the procedure that reads them. In the meantime, the graph has told you everything a picture can: where to look, and how much suspicion is justified.',
  },
  {
    kind: 'figure',
    caption: 'The two-cycle pair, side by side. Left: one dot per rectangle — assignments R1 → P1 and R2 → P2 with cross requests P2 → R1 and P1 → R2 close a ring, and the single-instance law convicts: deadlock. Right: one rectangle R with two dots, both held, both processes requesting another — the same two-cycle shape in the wait-for read, yet a released instance can break the ring, so the cycle alone is not a verdict.',
    svg: os52TwoCyclePairSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Necessary is not sufficient — read the dots',
    text: 'The classic blunder is to find a cycle and shout deadlock. A cycle is always worth attention — it is necessary for deadlock — but it is only decisive when every resource on it carries one dot. The moment a rectangle on the ring carries two or more, the same shape may be frozen or thawable, and the picture cannot tell which. Count the dots before you convict. In five-year-old words: a circle of kids each waiting for a toy only the next kid has is truly stuck if every toy on the circle has one copy; if any toy has spare copies, the circle may open up — so count the copies first.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE line on cycle verdicts',
    text: 'For the GATE CSE S8 and UGC NET U5 lines, the two verdicts of this lesson are repeat marks. Expect them as a pair of one-liners: “cycle present, one instance per resource — deadlock”, and “cycle present, multiple instances — cannot conclude”. The second is the favourite trap. The correct option says the cycle is necessary but not sufficient — never that deadlock is impossible, and never that deadlock is certain.',
  },
  {
    kind: 'table',
    caption: 'The verdict matrix for a snapshot.',
    head: ['The snapshot shows', 'The verdict'],
    rows: [
      ['a cycle, and every resource on it has one instance', 'deadlock — the cycle is the verdict'],
      ['a cycle, but some resource on it has several instances', 'necessary, not sufficient — the ring may thaw; the arithmetic of 5.4 decides'],
      ['no cycle at all', 'no deadlock — a cycle is necessary for deadlock in the first place'],
    ],
  },
  {
    kind: 'formula',
    name: 'The single-instance cycle verdict',
    latex: '\\text{cycle in the RAG} \\;\\wedge\\; \\text{one instance per resource on it} \\;\\Longleftrightarrow\\; \\text{deadlock}',
    note: 'Read it in both directions. With single instances, a cycle proves deadlock. And a deadlock always shows a cycle — the ring is the disease’s signature.',
  },
  {
    kind: 'para',
    text: 'One more reading before we shrink the picture. A verdict convicts only the processes on the ring. Everyone else stands outside it. A process with no request edge is not waiting at all. A process whose waits lead into no ring is blocked but not deadlocked — it is merely hungry, in exactly the sense 5.1 fixed: indefinite waiting without a cycle. The rings name the frozen set. The non-rings merely name the unlucky. The next two sections make this reading mechanical: first a smaller picture that keeps only the waits, then a walk that hunts its rings.',
  },
]

// ==================== seat 52 — part-os52-b.ts ====================

function os52WaitForProjectionSvg(): string {
  return `<svg viewBox="0 0 780 336" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three steps of the projection: first the resource-allocation graph with single-instance resources R1 and R2; second, the resource nodes are deleted and each request edge is re-pointed at the holder of the resource it names; third, the wait-for graph shows only P1 and P2 with the two-cycle P1 to P2 and P2 to P1." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52w-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7c3aed"/></marker>
<marker id="os52w-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="110" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">1 · the RAG</text>
<text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">2 · delete, then re-route</text>
<text x="570" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">3 · the wait-for graph</text>
<line x1="688" y1="18" x2="708" y2="18" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="714" y="22" font-size="12" fill="#334155">request</text>
<line x1="688" y1="33" x2="708" y2="33" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<text x="714" y="37" font-size="12" fill="#334155">assign</text>
<line x1="225" y1="40" x2="225" y2="310" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="470" y1="40" x2="470" y2="310" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
<rect x="82" y="56" width="56" height="34" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="94" cy="73" r="3.5" fill="#d97706"/>
<text x="117" y="78" text-anchor="middle" font-size="12" fill="#1e293b">R1</text>
<circle cx="53" cy="175" r="22" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="53" y="179.5" text-anchor="middle" font-size="12.5" fill="#1e293b">P1</text>
<rect x="82" y="246" width="56" height="34" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="94" cy="263" r="3.5" fill="#d97706"/>
<text x="117" y="268" text-anchor="middle" font-size="12" fill="#1e293b">R2</text>
<circle cx="167" cy="175" r="22" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="167" y="179.5" text-anchor="middle" font-size="12.5" fill="#1e293b">P2</text>
<line x1="86" y1="92" x2="65" y2="154" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<line x1="66" y1="197" x2="84" y2="242" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<line x1="134" y1="242" x2="152" y2="198" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<line x1="154" y1="154" x2="136" y2="92" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="110" y="306" text-anchor="middle" font-size="12" fill="#059669">one instance each</text>
<rect x="302" y="56" width="56" height="34" rx="3" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="314" cy="73" r="3.5" fill="#94a3b8"/>
<text x="337" y="78" text-anchor="middle" font-size="12" fill="#94a3b8">R1</text>
<rect x="302" y="246" width="56" height="34" rx="3" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="314" cy="263" r="3.5" fill="#94a3b8"/>
<text x="337" y="268" text-anchor="middle" font-size="12" fill="#94a3b8">R2</text>
<circle cx="280" cy="175" r="22" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="280" y="179.5" text-anchor="middle" font-size="12.5" fill="#1e293b">P1</text>
<circle cx="380" cy="175" r="22" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="380" y="179.5" text-anchor="middle" font-size="12.5" fill="#1e293b">P2</text>
<path d="M 296,191 C 302,272 358,272 364,191" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<path d="M 364,159 C 358,60 302,60 296,159" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="330" y="300" text-anchor="middle" font-size="12" fill="#059669">resource nodes dropped</text>
<text x="330" y="316" text-anchor="middle" font-size="12" fill="#059669">requests re-pointed at holders</text>
<circle cx="545" cy="165" r="24" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="545" y="169.5" text-anchor="middle" font-size="12.5" fill="#1e293b">P1</text>
<circle cx="640" cy="165" r="24" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="640" y="169.5" text-anchor="middle" font-size="12.5" fill="#1e293b">P2</text>
<path d="M 561,146 C 575,104 610,104 624,146" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<path d="M 624,184 C 610,226 575,226 561,184" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="593" y="96" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 waits for P2</text>
<text x="593" y="242" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">P2 waits for P1</text>
<text x="592.5" y="169.5" text-anchor="middle" font-size="12" font-weight="600" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">2-cycle</text>
<text x="570" y="306" text-anchor="middle" font-size="12" fill="#059669">cycle check runs here</text>
</svg>`
}

function os52DfsWalkSvg(): string {
  return `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth-first cycle detection on a wait-for graph: a ring P1 to P2 to P3 back to P1, with P4 off to the side waiting for nobody; the walk marks P1, P2, P3 in visit order and the closing edge returns to the marked P1, finding the cycle, while P4 stands outside every ring — hungry, not deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52d-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7c3aed"/></marker>
<marker id="os52d-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the depth-first walk on the wait-for ring</text>
<circle cx="250" cy="100" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="250" y="105" text-anchor="middle" font-size="13" fill="#1e293b">P1</text>
<circle cx="450" cy="100" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="450" y="105" text-anchor="middle" font-size="13" fill="#1e293b">P2</text>
<circle cx="350" cy="244" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="350" y="249" text-anchor="middle" font-size="13" fill="#1e293b">P3</text>
<line x1="278" y1="100" x2="420" y2="100" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="434" y1="122" x2="367" y2="221" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="336" y1="222" x2="268" y2="123" stroke="#dc2626" stroke-width="2" marker-end="url(#os52d-c)"/>
<circle cx="212" cy="66" r="10" fill="#d97706"/>
<text x="212" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">1</text>
<circle cx="488" cy="66" r="10" fill="#d97706"/>
<text x="488" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">2</text>
<circle cx="394" cy="262" r="10" fill="#d97706"/>
<text x="394" y="266" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">3</text>
<text x="350" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 → P2 → P3 → P1</text>
<text x="350" y="192" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the ring closes — cycle</text>
<circle cx="640" cy="244" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="640" y="249" text-anchor="middle" font-size="13" fill="#1e293b">P4</text>
<text x="640" y="294" text-anchor="middle" font-size="12" fill="#059669">waits for nobody</text>
<line x1="60" y1="322" x2="720" y2="322" stroke="#94a3b8" stroke-width="1"/>
<text x="390" y="344" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">walk from P1: mark P1, then P2, then P3 — the closing edge finds P1 marked: cycle</text>
<text x="390" y="362" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">P4 never joins the ring — it waits for nobody: hungry, not deadlocked</text>
</svg>`
}

export const blocks52b: Block[] = [
  {
    kind: 'heading',
    text: 'The Wait-For Projection',
  },
  {
    kind: 'para',
    text: 'The resource-allocation graph carries a lot of furniture for one little question. When all we want is rings, the rectangles are scaffolding. Look: a request edge Pi → Rk and the matching assignment edge Rk → Pj say, together, one simple thing — Pi waits for Pj. The **wait-for graph** is the resource-allocation graph with the resource nodes deleted. Only the circles remain, and a single edge Pi → Pj is drawn exactly when Pi waits for a resource that Pj holds. The **projection** is the act of doing this deletion: drop every rectangle, then re-point each request edge at the holder of the resource it names. What survives is the pure story of blocking — who is stuck on whom.',
  },
  {
    kind: 'para',
    text: 'Why is the deletion honest? Because in a system where every resource type has a single instance, each rectangle carries at most one assignment edge. The holder, when there is one, is unique. A request through Rk therefore has exactly one possible target, and re-pointing it loses no information. Walk the pinned pair and see the whole construction at once. P1’s request P1 → R2 combines with R2’s assignment R2 → P2 to give the edge P1 → P2. And P2’s request P2 → R1 combines with R1’s assignment R1 → P1 to give P2 → P1. Two circles and two arrows are the entire wait-for graph. The two-cycle P1 → P2 → P1 stands there in the open — the same ring the resource-allocation graph showed, with the rectangles filed away.',
  },
  {
    kind: 'figure',
    caption: 'The wait-for projection in three steps, on the pinned pair. Left: the resource-allocation graph, single instances. Middle: the resource nodes are deleted (dashed ghosts) and each request edge is re-pointed at the holder of the resource it names — the wants are routed around the deleted rectangles. Right: the wait-for graph — two circles, two edges, the two-cycle P1 → P2 → P1. This is where the cycle check runs.',
    svg: os52WaitForProjectionSvg(),
  },
  {
    kind: 'para',
    text: 'The trade buys speed, and its honesty about cost must be stated exactly. The wait-for graph has only as many nodes as there are processes — no rectangles — so cycle checks run on a smaller graph. And a check that runs often wants to be small. When to run the check — on every unsatisfied request, or on a timer — is a policy question that lesson 5.4 prices. But the shortcut is truthful only in the single-instance world, and for a reason worth saying plainly: the projection forgets the dot-count. The multi-instance honesty of the last section lived entirely in the number of dots — the same ring shape, two different verdicts — and a graph with no rectangles cannot carry that number. Worse: with several instances, “the holder” is no longer one node. A request might be satisfiable by any instance, held by anyone. The projection inherits the honesty gap and hides the tell at the same time. So use it where every resource has one instance — and only there.',
  },
  {
    kind: 'equation',
    latex: 'P_i \\to P_j \\;\\iff\\; \\exists\\, R_k : (P_i \\to R_k) \\;\\wedge\\; (R_k \\to P_j)',
    note: 'The wait-for edge rule: Pi points at Pj exactly when a request of Pi meets the assignment of Rk to Pj. This is well-defined only when each Rk has a single instance, so its holder is unique.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A projection is honest only when its key is unique',
    text: 'Deleting the resource nodes loses nothing exactly because a single-instance resource has exactly one holder. The request’s target is unambiguous. The moment instances multiply, “the holder” is no longer a single node, and the projection would have to choose — erasing the dot-count that the honesty of the last section depended on. The shortcut and the honesty gap are two faces of the same dot. In five-year-old words: you may only erase the toy boxes when each box holds one toy, because then “who has it” still has exactly one answer; with spare toys, erasing the boxes loses the count you need.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'wait-for graph', def: 'The single-instance projection of the resource-allocation graph: resource nodes deleted, and an edge Pi → Pj drawn exactly when Pi waits for a resource instance that Pj holds.' },
      { term: 'projection', def: 'The act of building a wait-for graph: drop every resource node, then re-point each request edge at the holder of the resource it names.' },
      { term: 'cycle', def: 'A directed walk that comes home to its starting node. In a wait-for graph, a cycle is a candidate deadlock ring.' },
      { term: 'current path', def: 'The chain of marked nodes the walk is inside right now — like the trail of crumbs behind you. An edge back into it is a cycle.' },
      { term: 'finished node', def: 'A node the walk has fully explored and unmarked. Every path out of it was already walked with no ring found, so edges into it are harmless.' },
    ],
  },
  {
    kind: 'para',
    text: 'In practice, the wait-for graph is exactly where the detection question is asked. Lesson 5.4 returns to it with the full arithmetic for the multiple-instance world — the detection walk that reads allocation and request tables instead of shapes. What this lesson contributes is the shortcut’s geometry and its price tag. Here is the recipe, in four moves:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Delete every resource node — the rectangles vanish, and only the circles remain.',
      'For each request edge Pi → Rk, find Rk’s assignment edge Rk → Pj.',
      'Draw the process-to-process edge Pi → Pj — Pi now points at the holder it waits on.',
      'Search for cycles among the circles only — a ring there is the deadlock candidate.',
    ],
  },
  {
    kind: 'heading',
    text: 'Hunting Rings: the Depth-First Cycle Walk',
  },
  {
    kind: 'para',
    text: 'A verdict now needs a procedure. Given a wait-for graph: does it contain a cycle? And if so, which processes sit on one? The classical answer is a **depth-first walk** — the same walk you met on trees, now let loose on general graphs — with one extra rule: keep bookkeeping about the walk’s own past. The walk keeps three states per node. A node is unmarked before the walk has ever touched it. A node is marked while the walk is inside its subtree — marked means on the current path. A node becomes finished when the walk leaves it after exploring everything reachable from it; the leaving step is the unmark. Mark, recurse, unmark: the pins’ three verbs are the entire algorithm.',
  },
  {
    kind: 'para',
    text: 'The ring-detector is one sentence. If the walk ever follows an edge into a marked node — a node on its own current path — then the part of the path from that node around to this edge is a cycle. Everything else is the discipline that keeps the sentence true. An edge into an unmarked node is just exploration: recurse. An edge into a finished node is harmless — and this is the subtle bit. When the walk finished that node, it had already walked every path out of it. If a ring passed through it, the walk would have closed that ring during its own exploring. Only the marked state convicts.',
  },
  {
    kind: 'algorithm',
    title: 'Depth-first cycle walk on the wait-for graph',
    lines: [
      { code: 'procedure Visit(Pi):', note: 'One call per node the walk enters.' },
      { code: '  mark Pi and push it on the current path', note: 'Marked means on the path — the walk is inside this node’s subtree.' },
      { code: '  for each edge Pi → Pj:', note: 'Follow the waits, one at a time.' },
      { code: '    if Pj is on the current path: report the ring and halt', note: 'An edge back into the walk’s own path is a cycle — the deadlock candidate.' },
      { code: '    else if Pj is unmarked: Visit(Pj)', note: 'Recurse into nodes never seen before.' },
      { code: '  pop Pi and record it as finished', note: 'The unmark: every path out of Pi has now been walked without a ring.' },
      { code: 'for each process Pi:', note: 'The outer sweep starts a walk from every never-visited node.' },
      { code: '  if Pi is unmarked: Visit(Pi)', note: 'Rings can hide from bad starts; the sweep misses nothing.' },
      { code: 'report: no ring found', note: 'Every node finished cleanly — the wait-for graph is acyclic.' },
    ],
    note: 'Cost: each node is visited once and each edge followed at most once — O(V + E) with adjacency lists, O(n²) with a matrix over the n process nodes. The unmark is what keeps finished nodes from being mistaken for rings.',
  },
  {
    kind: 'para',
    text: 'Run it on the pinned three-process ring with the hungry outsider. The wait-for graph: P1 waits for P2, P2 waits for P3, P3 waits for P1 — and P4 waits for nobody. Start the walk at P1. Mark P1. Follow its edge to P2, and mark P2. Follow on to P3, and mark P3. Now follow P3’s edge — and it returns to P1. P1 is marked and on the current path. So the walk has closed the ring P1 → P2 → P3 → P1, and the deadlock candidate is exactly the set {P1, P2, P3}. Then unwind: unmark P3, unmark P2, unmark P1 — all finished. Let the outer sweep continue. It visits P4, marks it, finds no outgoing edges at all, and unmarks it. No ring ever touches P4. And the census the engine verified falls out of the walk: deadlocked {P1, P2, P3}, P4 merely hungry.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Trace the depth-first walk on the ring',
    steps: [
      'Take the wait-for graph exactly as the pins fix it: P1 waits for P2, P2 for P3, P3 for P1 — a three-ring — and P4 waits for nobody.',
      'So, start the walk at P1: mark P1 and push it on the current path, which now reads P1.',
      'Now, follow P1’s only edge to P2: P2 is unmarked, so mark it and recurse; the path reads P1 · P2.',
      'Now, follow P2’s only edge to P3: unmarked again — mark it; the path reads P1 · P2 · P3.',
      'Check the next edge: P3 → P1, and P1 is marked and on the current path, not merely finished.',
      'So, the walk closes the ring P1 → P2 → P3 → P1 — the deadlocked set is {P1, P2, P3}.',
      'Now, unwind: pop and unmark P3, then P2, then P1 — each is finished, and no later ring can pass through a finished node, because every path out of it was already walked.',
      'Hence the outer sweep reaches P4 last: marked, no outgoing edges, unmarked — it sits on no ring, and the census reads: deadlocked {P1, P2, P3}, P4 merely hungry.',
    ],
    answer: 'The walk closes P1 → P2 → P3 → P1 — deadlocked set {P1, P2, P3}; P4 waits for nobody and is only hungry.',
    figures: [
      {
        caption: 'The annotated walk — the three marks in visit order, the closing edge returning to a marked node, and P4 standing outside every ring.',
        svg: os52DfsWalkSvg(),
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The walk on the pinned ring, step by step.',
    head: ['Step', 'The walk', 'Marks on the current path', 'What it proves'],
    rows: [
      ['1', 'visit P1 — mark it', 'P1', 'the walk is inside P1’s subtree'],
      ['2', 'follow P1 → P2 — unmarked, visit', 'P1 · P2', 'the path grows'],
      ['3', 'follow P2 → P3 — unmarked, visit', 'P1 · P2 · P3', 'the path grows again'],
      ['4', 'follow P3 → P1 — P1 is on the path', 'P1 · P2 · P3', 'ring: P1 → P2 → P3 → P1'],
      ['5', 'unwind: pop P3, P2, P1 — finished', '—', 'no new ring can pass through them'],
      ['6', 'outer sweep visits P4 — no out-edges', 'P4', 'P4 sits on no ring'],
      ['7', 'verdict', '—', 'deadlocked set {P1, P2, P3}; P4 merely hungry'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'On the path is not the same as seen before',
    text: 'The walk’s mark means “on my current path”, not merely “visited”. An edge into a marked node closes a ring. An edge into a finished node — one the walk has fully explored and unmarked — is harmless. If you never unmark, the two states blur, and the walk reports phantom cycles. The unmark is not bookkeeping. It is the difference between a ring and a memory. In five-year-old words: a friend still walking the maze with you is “with you” — meeting them again means you walked in a circle; a friend who already went home is not in the maze anymore, so bumping into their empty spot means nothing at all.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the frozen set is exactly the ring',
    text: 'Every member of a wait-for cycle is blocked, and every wake-up it waits for would have to arrive from inside the ring. So the ring is frozen forever. A process outside every ring may wait a long time. But the releases it waits for can still come from outside: it is hungry, not deadlocked, in exactly 5.1’s sense. The walk’s verdict therefore splits the snapshot cleanly: rings convict, non-rings merely pity. In five-year-old words: kids in a ring each wait for the next kid’s toy, and only a kid in the ring can hand one over — so nobody in the ring ever moves; a kid outside the ring can still be handed a toy by anyone at all.',
  },
  {
    kind: 'para',
    text: 'The unmark is also why the walk never misses a real ring. The outer sweep starts a walk from every never-visited node. So if a ring exists, some walk starts inside it — and from any member, the ring’s own edges carry the walk all the way around home. If no ring exists, the story is the reverse. Every branch of every walk must eventually end — the graph is finite — and every ending node is unmarked and finished cleanly. So the walk reports a ring exactly when one exists. That is the correctness claim a diagnostician needs before trusting the tool.',
  },
  {
    kind: 'para',
    text: 'The walk’s cost is a single sweep. Each node is visited once, and each edge is followed at most once. So with adjacency lists the walk runs in O(V + E); with an adjacency matrix over the n process nodes it runs in O(n²). And n counts circles only — the projection already deleted the rectangles, so the walk’s input is as small as the single-instance world allows. That is the payoff chain of the whole lesson: tables become a graph, the graph shrinks to circles, and the circles are swept once for rings.',
  },
]

// ==================== seat 52 — part-os52-c.ts ====================

function os52DfsWalkSolutionSvg(): string {
  return `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth-first cycle detection on a wait-for graph: a ring P1 to P2 to P3 back to P1, with P4 off to the side waiting for nobody; the walk marks P1, P2, P3 in visit order and the closing edge returns to the marked P1, finding the cycle, while P4 stands outside every ring — hungry, not deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52d-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7c3aed"/></marker>
<marker id="os52d-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the depth-first walk on the wait-for ring</text>
<circle cx="250" cy="100" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="250" y="105" text-anchor="middle" font-size="13" fill="#1e293b">P1</text>
<circle cx="450" cy="100" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="450" y="105" text-anchor="middle" font-size="13" fill="#1e293b">P2</text>
<circle cx="350" cy="244" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="350" y="249" text-anchor="middle" font-size="13" fill="#1e293b">P3</text>
<line x1="278" y1="100" x2="420" y2="100" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="434" y1="122" x2="367" y2="221" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="336" y1="222" x2="268" y2="123" stroke="#dc2626" stroke-width="2" marker-end="url(#os52d-c)"/>
<circle cx="212" cy="66" r="10" fill="#d97706"/>
<text x="212" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">1</text>
<circle cx="488" cy="66" r="10" fill="#d97706"/>
<text x="488" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">2</text>
<circle cx="394" cy="262" r="10" fill="#d97706"/>
<text x="394" y="266" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">3</text>
<text x="350" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 → P2 → P3 → P1</text>
<text x="350" y="192" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the ring closes — cycle</text>
<circle cx="640" cy="244" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="640" y="249" text-anchor="middle" font-size="13" fill="#1e293b">P4</text>
<text x="640" y="294" text-anchor="middle" font-size="12" fill="#059669">waits for nobody</text>
<line x1="60" y1="322" x2="720" y2="322" stroke="#94a3b8" stroke-width="1"/>
<text x="390" y="344" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">walk from P1: mark P1, then P2, then P3 — the closing edge finds P1 marked: cycle</text>
<text x="390" y="362" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">P4 never joins the ring — it waits for nobody: hungry, not deadlocked</text>
</svg>`
}

function os52ReadingPanelSvg(): string {
  return `<svg viewBox="0 0 780 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reading exercise graph: P1 and P2 close a two-cycle over the single-instance resources R1 and R2, while P3 holds one instance of the two-instance resource R3 and requests another as the second instance sits free; the panel asks which processes are deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52r-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7c3aed"/></marker>
<marker id="os52r-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">a mixed graph — read it before you judge</text>
<rect x="158" y="61" width="64" height="38" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="174" cy="80" r="4" fill="#d97706"/>
<text x="202" y="85" text-anchor="middle" font-size="12.5" fill="#1e293b">R1</text>
<circle cx="115" cy="200" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="115" y="204.5" text-anchor="middle" font-size="13" fill="#1e293b">P1</text>
<rect x="158" y="301" width="64" height="38" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="174" cy="320" r="4" fill="#d97706"/>
<text x="202" y="325" text-anchor="middle" font-size="12.5" fill="#1e293b">R2</text>
<circle cx="290" cy="200" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="290" y="204.5" text-anchor="middle" font-size="13" fill="#1e293b">P2</text>
<line x1="166" y1="103" x2="131" y2="176" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="131" y1="224" x2="165" y2="297" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52r-req)"/>
<line x1="215" y1="297" x2="270" y2="224" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="270" y1="176" x2="215" y2="103" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52r-req)"/>
<text x="114" y="130" text-anchor="end" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="116" y="272" text-anchor="end" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="284" y="272" text-anchor="start" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="282" y="130" text-anchor="start" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="548" y="44" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">the free instance</text>
<text x="548" y="60" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no assignment edge leaves it</text>
<line x1="548" y1="66" x2="548" y2="80" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2"/>
<rect x="502" y="69" width="76" height="42" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="520" cy="90" r="4" fill="#d97706"/>
<circle cx="548" cy="90" r="4" fill="#d97706"/>
<text x="569" y="95" text-anchor="middle" font-size="12.5" fill="#1e293b">R3</text>
<circle cx="540" cy="250" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="540" y="254.5" text-anchor="middle" font-size="13" fill="#1e293b">P3</text>
<line x1="521" y1="115" x2="536" y2="222" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="545" y1="224" x2="548" y2="115" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52r-req)"/>
<text x="540" y="294" text-anchor="middle" font-size="12" fill="#059669">holds one instance · requests another</text>
<line x1="60" y1="352" x2="720" y2="352" stroke="#94a3b8" stroke-width="1"/>
<text x="390" y="374" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">one dot per instance · a dot with an assignment edge is held · a dot with no edge is free</text>
</svg>`
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The Diagnosis, Priced',
  },
  {
    kind: 'para',
    text: 'Take stock of the toolkit, like toys back in the box at bedtime. A grammar — circles, rectangles, dots, and two arrow kinds — turns the kernel’s two tables into a picture any snapshot can be read from. Two verdicts — with one instance per resource on a ring, the cycle is the verdict; with several instances, the cycle is necessary but not sufficient, and the dot-count is the tell. A projection — the wait-for graph, legal exactly in the single-instance world, where it shrinks the picture to circles. And a walk — mark, recurse, unmark — that hunts rings mechanically and names the frozen set, leaving the merely hungry outside.',
  },
  {
    kind: 'para',
    text: 'Now the honest ledger of what the picture cannot do. The graph diagnoses; it does not price. When instances multiply, the verdict needs arithmetic — the allocation and request tables read together. That is lesson 5.4’s detection walk, where the same ring P1 → P2 → P3 → P1 with the hungry P4 reappears as the worked census of a full detection. And when we would rather never reach the diagnostician at all, the cures of lesson 5.3 begin from exactly the shapes drawn here. Prevention breaks one of 5.1’s four conditions — a total order on resources, for instance, is a law that makes the ring un-drawable. And avoidance prices each grant against a claimed maximum before the shape can even form. Prevention is geometry turned into policy. Avoidance is geometry turned into bookkeeping.',
  },
  {
    kind: 'para',
    text: 'The resource classes make the stakes feel real. Chapter 6’s virtual memory and file I/O will multiply the tables this lesson draws on — memory frames, file handles, device channels. And every one of them will pass through the same grammar: a type, a count of instances, holders and requesters. A semaphore guarding a buffer is a single-instance resource. A pool of two tape drives is a rectangle with two dots. A blocked acquire is a request edge. When you meet the Banker’s ledger in 5.3 and the detection walk in 5.4, read them as this lesson’s graph continued: the same holdings and wants, priced instead of drawn.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE S8 and UGC NET U5 examination lines treat this lesson as a source of cheap, certain marks — the kindest thing an exam can do. The four moves — read a graph, apply the two verdicts, project, walk — each have a worked example above. And the ring P1 → P2 → P3 → P1 with the hungry P4 is the setting the exams return to. Practise until the two verdicts are reflexes: one dot convicts, several dots only suspect.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What this lesson earns on the exam line',
    text: 'From this lesson the exams ask four moves. Read a drawn graph aloud. Apply the two verdicts — single instance, the cycle is the verdict; multiple instances, necessary but not sufficient. Project a single-instance system onto its wait-for graph. And run the depth-first walk to name the deadlocked set and the merely hungry. Every move is a worked example above, and the classic setting is the ring P1 → P2 → P3 → P1 with P4 free.',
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
        explain: 'Option 4 states the grammar exactly: wants point at rectangles, holds point out of rectangles at circles, and the direction is the meaning. Option 0 swaps the two directions — the classic reversal the read-aloud drill exists to fix. Option 1 treats direction as decoration. In this grammar the direction is the entire content; colour merely helps the eye. Option 2 swaps the roles, asking a hold to point at a want. Option 3 describes edges that no resource-allocation graph contains — edges between two processes belong to the wait-for projection, a different graph built from this one, not to the RAG itself.',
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
        explain: 'Option 0 is the single-instance law: each member of the ring waits for the only instance of a resource another member holds. Both are blocked, and no release can ever come from inside the ring — the cycle is the verdict. Option 1 overstates the honesty: that caution belongs to the multiple-instance world, where a cycle is only necessary. Option 2 confuses diagnosis with avoidance — the Banker’s tables of 5.3 price grants against claimed maxima and are never invoked by a shape, and the pretend-grant happens one request at a time, followed by a safety walk, never for “every” request at once. Option 3 is the starvation reading, which belongs to a wait with no cycle — a single-instance ring never thaws, so “eventually” is exactly wrong. Option 4 inverts a condition: shareable resources break mutual exclusion, so a request for them would not even block. Shareability makes deadlock less possible, not more.',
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
        explain: 'Option 3 is the multi-instance honesty: the identical ring shape can be frozen or thawable, and which one it is depends on whether a holder can release — a fact about programs that the graph never draws. The dot-count is the tell, and the deciding arithmetic belongs to 5.4’s detection walk. Option 0 misapplies the single-instance law, whose sufficiency ends at one dot per rectangle. Option 1 overreacts in the opposite direction: with one instance per resource, a two-cycle is a deadlock, so “ever” is exactly wrong. Option 2 attacks the wrong tool — the projection is the pinned shortcut for single-instance systems, and this very scenario is why its verdict must be read with the instance count in hand. Option 4 jumps to recovery, which is 5.4’s business — and no sane system aborts a process on a suspicion the graph itself admits it cannot settle.',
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
        explain: 'Option 2 is the projection’s license: a single instance means a unique holder. Re-pointing each request at that holder loses nothing, so the rectangles can be deleted. Option 0 is false precisely where it matters — with several instances, “the holder” is not one node, and the projection would erase the dot-count that the honesty of the verdicts depends on. Option 1 describes a world with no waiting at all: the wait-for graph would have no edges, which makes it useless rather than legal. Option 3 has the dependency backwards — detection is how deadlock is discovered, not something that presupposes it. Option 4 invents a counting rule that does not exist: the legality of the projection is about instances per resource type, never about how many circles there are.',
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
            q: 'Draw the pinned snapshot in the graph grammar: R1’s only instance is assigned to P1, R2’s only instance is assigned to P2, P1 requests an instance of R2, and P2 requests an instance of R1. Name the node kinds, the instance dots, and all four edges with their directions.',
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

// ==================== seat 53 — part-os53-a.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.3 — figure builders (part A): the banker's ledger desk and    */
/* the work-vector walk. Self-contained; no imports beyond the types.  */
/* ------------------------------------------------------------------ */

function os53LedgerDeskSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const alloc: number[][] = [[1, 0, 1], [2, 1, 0], [1, 1, 2], [0, 1, 1], [1, 0, 1]]
  const max: number[][] = [[3, 2, 2], [4, 1, 3], [6, 2, 4], [2, 2, 2], [4, 2, 3]]
  const need: number[][] = [[2, 2, 1], [2, 0, 3], [5, 1, 2], [2, 1, 1], [3, 2, 2]]
  const cols = [69, 123, 177]
  const panels = [
    { x: 33, title: 'ALLOCATION — held now', data: alloc, fill: '#e2e8f0', ink: '#334155', bold: false },
    { x: 257, title: 'MAXIMUM CLAIM — promised', data: max, fill: '#e2e8f0', ink: '#334155', bold: false },
    { x: 481, title: 'NEED — still askable', data: need, fill: '#e2e8f0', ink: '#7c3aed', bold: true },
  ]
  let body = ''
  for (const p of panels) {
    let rows = ''
    for (let i = 0; i < 5; i++) {
      const y = 136 + i * 18
      if (i > 0) {
        rows += `<line x1="${p.x + 10}" y1="${y - 9}" x2="${p.x + 196}" y2="${y - 9}" stroke="#94a3b8" stroke-width="1"/>`
      }
      rows += `<text x="${p.x + 25}" y="${y}" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>P${i}</text>`
      for (let j = 0; j < 3; j++) {
        rows += `<text x="${p.x + cols[j]}" y="${y}" font-size="12.5" ${p.bold ? 'font-weight="600"' : ''} fill="${p.ink}" text-anchor="middle" ${halo}>${p.data[i][j]}</text>`
      }
    }
    body += `
    <rect x="${p.x}" y="72" width="206" height="150" rx="10" fill="${p.fill}" stroke="#2563eb" stroke-width="1.5"/>
    <text x="${p.x + 103}" y="90" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>${p.title}</text>
    <line x1="${p.x + 10}" y1="100" x2="${p.x + 196}" y2="100" stroke="#94a3b8" stroke-width="1"/>
    <text x="${p.x + 25}" y="114" font-size="12" fill="#334155" text-anchor="middle" ${halo}>P</text>
    <text x="${p.x + 69}" y="114" font-size="12" fill="#334155" text-anchor="middle" ${halo}>A</text>
    <text x="${p.x + 123}" y="114" font-size="12" fill="#334155" text-anchor="middle" ${halo}>B</text>
    <text x="${p.x + 177}" y="114" font-size="12" fill="#334155" text-anchor="middle" ${halo}>C</text>
    <line x1="${p.x + 10}" y1="122" x2="${p.x + 196}" y2="122" stroke="#94a3b8" stroke-width="1"/>
    ${rows}`
  }
  const chip = (x: number, w: number, label: string, vec: string, ink: string, stroke: string) => `
    <rect x="${x}" y="306" width="${w}" height="34" rx="7" fill="#e2e8f0" stroke="${stroke}" stroke-width="${stroke === '#7c3aed' ? 1.8 : 1.2}"/>
    <text x="${x + w / 2}" y="320" font-size="12" fill="#334155" text-anchor="middle" ${halo}>${label}</text>
    <text x="${x + w / 2}" y="336" font-size="13.5" font-weight="bold" fill="${ink}" text-anchor="middle" ${halo}>${vec}</text>`
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The banker's ledger: allocation, maximum claim and need tables for processes P0 through P4 over resource classes A, B and C, plus the vault computing available (4,1,2) as the total (9,4,7) minus the (5,3,5) held." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="30" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>THE BANKER'S LEDGER — five processes, three resource classes</text>
    <text x="360" y="50" font-size="12.5" fill="#059669" text-anchor="middle" ${halo}>the pool: A = 9 · B = 4 · C = 7 — every table answers to it</text>
    ${body}
    <text x="360" y="248" font-size="12.5" font-weight="bold" fill="#64748b" text-anchor="middle" ${halo}>NEED = MAXIMUM CLAIM − ALLOCATION — computed row by row</text>
    <line x1="216" y1="256" x2="504" y2="256" stroke="#d97706" stroke-width="1.2"/>
    <rect x="33" y="266" width="654" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="50" y="290" font-size="12.5" font-weight="bold" fill="#1e293b" ${halo}>THE VAULT — what the banker may lend right now</text>
    ${chip(56, 142, 'total', '(9,4,7)', '#1e293b', '#2563eb')}
    <text x="212" y="329" font-size="15" font-weight="bold" fill="#64748b" text-anchor="middle" ${halo}>−</text>
    ${chip(228, 158, 'Σ allocation', '(5,3,5)', '#1e293b', '#2563eb')}
    <text x="399" y="329" font-size="15" font-weight="bold" fill="#64748b" text-anchor="middle" ${halo}>=</text>
    ${chip(412, 158, 'available', '(4,1,2)', '#7c3aed', '#7c3aed')}
    <text x="634" y="322" font-size="12" fill="#059669" text-anchor="middle" ${halo}>the banker lends</text>
    <text x="634" y="338" font-size="12" fill="#059669" text-anchor="middle" ${halo}>only from here</text>
    <text x="360" y="380" font-size="12" fill="#059669" text-anchor="middle" ${halo}>declared in advance — the claim is a promise; the need table is the unspent part of it</text>
  </svg>`
}

function os53WorkWalkSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const steps = [
    { tag: 'start', work: '(4,1,2)', need: '', gives: '' },
    { tag: '+ P3', work: '(4,2,3)', need: 'need (2,1,1)', gives: 'gives (0,1,1)' },
    { tag: '+ P0', work: '(5,2,4)', need: 'need (2,2,1)', gives: 'gives (1,0,1)' },
    { tag: '+ P1', work: '(7,3,4)', need: 'need (2,0,3)', gives: 'gives (2,1,0)' },
    { tag: '+ P2', work: '(8,4,6)', need: 'need (5,1,2)', gives: 'gives (1,1,2)' },
    { tag: '+ P4', work: '(9,4,7)', need: 'need (3,2,2)', gives: 'gives (1,0,1)' },
  ]
  const x = (i: number) => 40 + i * 112
  const y = (i: number) => 320 - i * 38
  const arrow = (x1: number, y1: number, x2: number, y2: number) => {
    const a = Math.atan2(y2 - y1, x2 - x1)
    const bx = x2 - 9 * Math.cos(a)
    const by = y2 - 9 * Math.sin(a)
    const px = -Math.sin(a)
    const py = Math.cos(a)
    return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#d97706" stroke-width="1.5"/><polygon points="${x2},${y2} ${bx + 3.5 * px},${by + 3.5 * py} ${bx - 3.5 * px},${by - 3.5 * py}" fill="#d97706"/>`
  }
  let body = ''
  for (let i = 0; i < 6; i++) {
    const s = steps[i]
    const cx = x(i) + 44
    const last = i === 5
    const first = i === 0
    body += `
    <rect x="${x(i)}" y="${y(i)}" width="88" height="44" rx="8" fill="${last ? '#e2e8f0' : first ? '#e2e8f0' : '#e2e8f0'}" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 2 : 1.5}"/>
    <text x="${cx}" y="${y(i) + 17}" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle" ${halo}>${s.tag}</text>
    <text x="${cx}" y="${y(i) + 35}" font-size="13.5" font-weight="bold" fill="${last ? '#7c3aed' : '#1e293b'}" text-anchor="middle" ${halo}>${s.work}</text>`
    if (s.need) {
      body += `
    <text x="${cx}" y="${y(i) - 24}" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>${s.need}</text>
    <text x="${cx}" y="${y(i) - 10}" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>${s.gives}</text>`
    }
    if (i > 0) body += arrow(x(i - 1) + 90, y(i - 1) + 28, x(i) - 2, y(i) + 28)
  }
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The safety walk as a rising stair: Work starts at the vault (4,1,2); P3 is the only process whose need fits; after each process finishes and returns its allocation the work vector grows to (4,2,3), (5,2,4), (7,3,4), (8,4,6) and finally (9,4,7), the system totals." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="30" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>THE SAFETY WALK — Work grows from the vault to the whole system</text>
    <text x="360" y="50" font-size="12.5" fill="#059669" text-anchor="middle" ${halo}>P3 must open — then the index-order stair P3 → P0 → P1 → P2 → P4 finishes everyone</text>
    <text x="84" y="298" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>the vault</text>
    ${body}
    <text x="644" y="192" font-size="12" font-weight="bold" fill="#7c3aed" text-anchor="middle" ${halo}>equals the totals</text>
    <text x="360" y="384" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>only P3's need fits the vault — so all 18 safe sequences open with P3</text>
  </svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 5.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson52: Lesson = {
  id: 'os-the-resource-allocation-graph',
  number: '5.2',
  title: 'The Resource-Allocation Graph',
  concepts: ['the RAG grammar: circles for processes, rectangles with instance dots for resources, request and assignment edges', 'the single-instance law: a cycle in the RAG is deadlock', 'the multiple-instance honesty: a cycle is necessary but not sufficient', 'the wait-for projection: delete the resource nodes, keep process-to-process edges', 'the depth-first cycle walk: mark, recurse, unmark', 'the verdict table: on a cycle dead, off a cycle at worst starving'],
  objectives: ['read a resource-allocation graph aloud: say who wants what and who holds what', 'draw the two-cycle witness graph with its instance dots', 'walk the multi-instance counterexample and say why the cycle is not a verdict there', 'project a RAG onto its wait-for graph', 'run the depth-first walk and name the deadlocked set', 'decide for a given graph whether the cycle convicts'],
  prerequisites: ['os-the-four-conditions-derived', 'os-classic-problems-solved'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks52a, ...blocks52b, ...blocks52c],
}

