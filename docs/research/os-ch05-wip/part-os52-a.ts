import type { Block } from '../../../src/data/library/types'

function os52RagGrammarSvg(): string {
  return `<svg viewBox="0 0 780 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The grammar of the resource-allocation graph: processes are circles, resources are rectangles with one dot per instance, request edges run from process to resource, assignment edges run from resource to process; below, the pinned two-cycle graph assigns R1 to P1 and R2 to P2 while P1 requests R2 and P2 requests R1, closing a ring." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52g-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52g-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the grammar of the picture</text>
<circle cx="105" cy="60" r="17" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="105" y="64.5" text-anchor="middle" font-size="12" fill="#166534">P</text>
<text x="105" y="92" text-anchor="middle" font-size="12" fill="#0d9488">process = circle</text>
<rect x="267" y="44" width="66" height="34" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="284" cy="61" r="4" fill="#d97706"/>
<circle cx="302" cy="61" r="4" fill="#d97706"/>
<text x="322" y="65.5" text-anchor="middle" font-size="12" fill="#166534">R</text>
<text x="300" y="92" text-anchor="middle" font-size="12" fill="#0d9488">resource = rectangle</text>
<text x="300" y="106" text-anchor="middle" font-size="12" fill="#0d9488">one dot per instance</text>
<circle cx="450" cy="60" r="13" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="450" y="64" text-anchor="middle" font-size="12" fill="#166534">P</text>
<rect x="508" y="48" width="40" height="26" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<circle cx="527" cy="61" r="3.5" fill="#d97706"/>
<line x1="465" y1="60" x2="504" y2="60" stroke="#ea580c" stroke-width="2" marker-end="url(#os52g-req)"/>
<text x="487" y="92" text-anchor="middle" font-size="12" fill="#0d9488">request edge</text>
<text x="487" y="106" text-anchor="middle" font-size="12" fill="#0d9488">process → resource</text>
<rect x="640" y="48" width="40" height="26" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<circle cx="660" cy="61" r="3.5" fill="#d97706"/>
<circle cx="725" cy="60" r="13" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="725" y="64" text-anchor="middle" font-size="12" fill="#166534">P</text>
<line x1="684" y1="60" x2="706" y2="60" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<text x="690" y="92" text-anchor="middle" font-size="12" fill="#0d9488">assignment edge</text>
<text x="690" y="106" text-anchor="middle" font-size="12" fill="#0d9488">resource → process</text>
<line x1="30" y1="118" x2="750" y2="118" stroke="#fcd34d" stroke-width="1"/>
<rect x="356" y="164" width="68" height="42" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="376" cy="185" r="4.5" fill="#d97706"/>
<text x="401" y="190" text-anchor="middle" font-size="13" fill="#166534">R1</text>
<circle cx="165" cy="300" r="30" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="165" y="305" text-anchor="middle" font-size="14" fill="#166534">P1</text>
<rect x="356" y="399" width="68" height="42" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="376" cy="420" r="4.5" fill="#d97706"/>
<text x="401" y="425" text-anchor="middle" font-size="13" fill="#166534">R2</text>
<circle cx="615" cy="300" r="30" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="615" y="305" text-anchor="middle" font-size="14" fill="#166534">P2</text>
<line x1="352" y1="204" x2="195" y2="288" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<line x1="192" y1="314" x2="350" y2="404" stroke="#ea580c" stroke-width="2" marker-end="url(#os52g-req)"/>
<line x1="428" y1="404" x2="584" y2="318" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<line x1="584" y1="288" x2="432" y2="206" stroke="#ea580c" stroke-width="2" marker-end="url(#os52g-req)"/>
<text x="258" y="230" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="258" y="372" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="522" y="370" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="522" y="230" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="390" y="284" text-anchor="middle" font-size="12.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">read the ring clockwise:</text>
<text x="390" y="304" text-anchor="middle" font-size="13" font-weight="600" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">R1 → P1 → R2 → P2 → R1</text>
<text x="390" y="326" text-anchor="middle" font-size="12.5" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">each wants what the other holds</text>
<text x="390" y="350" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one dot each — the ring is a deadlock</text>
</svg>`
}

function os52TwoCyclePairSvg(): string {
  return `<svg viewBox="0 0 780 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two resource-allocation graphs compared: on the left each resource has one instance and the two-process ring is a deadlock; on the right one resource R has two instances, both held, each process requesting another — the same two-cycle shape in the wait-for read, yet a released instance can break it, so the cycle alone is not a verdict." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52p-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52p-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="200" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">I · one instance each</text>
<text x="575" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">II · two instances of R</text>
<line x1="312" y1="18" x2="334" y2="18" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="342" y="22" font-size="12" fill="#0f766e">request</text>
<line x1="312" y1="36" x2="334" y2="36" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<text x="342" y="40" font-size="12" fill="#0f766e">assign</text>
<line x1="390" y1="14" x2="390" y2="416" stroke="#fcd34d" stroke-width="1"/>
<rect x="170" y="48" width="60" height="36" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="184" cy="66" r="4" fill="#d97706"/>
<text x="209" y="71" text-anchor="middle" font-size="12.5" fill="#166534">R1</text>
<circle cx="92" cy="196" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="92" y="200" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<rect x="170" y="308" width="60" height="36" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="184" cy="326" r="4" fill="#d97706"/>
<text x="209" y="331" text-anchor="middle" font-size="12.5" fill="#166534">R2</text>
<circle cx="308" cy="196" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="308" y="200" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<line x1="166" y1="84" x2="109" y2="175" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="110" y1="218" x2="166" y2="312" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<line x1="234" y1="312" x2="290" y2="217" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="290" y1="178" x2="234" y2="84" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="200" y="176" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait-for: P1 → P2 → P1</text>
<text x="200" y="198" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">DEADLOCK</text>
<text x="200" y="220" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">no release can ever occur</text>
<text x="200" y="408" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one instance each — the cycle IS the verdict</text>
<rect x="537" y="68" width="76" height="40" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="553" cy="88" r="4" fill="#d97706"/>
<circle cx="571" cy="88" r="4" fill="#d97706"/>
<text x="597" y="93" text-anchor="middle" font-size="12.5" fill="#166534">R</text>
<circle cx="475" cy="250" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="475" y="254" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<circle cx="675" cy="250" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="675" y="254" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<line x1="546" y1="112" x2="490" y2="226" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="499" y1="228" x2="556" y2="112" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<line x1="604" y1="112" x2="660" y2="226" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="651" y1="228" x2="594" y2="112" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="575" y="300" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait-for: P1 → P2 → P1</text>
<text x="575" y="320" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the same 2-cycle shape</text>
<text x="575" y="348" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">not necessarily a deadlock</text>
<text x="575" y="408" text-anchor="middle" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">two instances — a release can break the ring</text>
</svg>`
}

export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'From Words to a Picture',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 ended with a checklist: **mutual exclusion**, **hold and wait**, **no preemption**, and **circular wait** — four conditions, each named, each with a counterfactual that dissolves a would-be deadlock by breaking exactly one of them. A checklist is honest, but it is also unwieldy: no operating system can interview every process about its future intentions, and no examiner can verify four conditions for every subset of a running system by hand. What the system can do — what it must already do, simply to schedule anything — is keep two tables: who holds what, and who wants what. This lesson turns those tables into a picture.',
  },
  {
    kind: 'para',
    text: 'The picture is a directed graph — a set of nodes joined by arrows, each arrow pointing one way along its edge — and its name here is the **resource-allocation graph**. Two claims organise everything we do with it. First, the graph is drawn from data the kernel already maintains, so drawing it costs bookkeeping, not new instruments. Second, and far more important: the graph’s shapes decide what the picture can prove. With one particular shape — a closed ring — and one particular dot-count inside the rectangles, the picture carries a proof of deadlock. Change the dot-count, and the very same ring carries only a suspicion. The difference between a proof and a suspicion will be, quite literally, a dot.',
  },
  {
    kind: 'para',
    text: 'Here is the seat’s route. We begin with the grammar — circles, rectangles, dots, and the two arrow kinds — until any graph can be read aloud as sentences about holdings and wants. Then come the two cycle verdicts, which are the engine of the lesson and a favourite of the examinations: when a ring proves, and when it only warns. We shorten the picture with the wait-for projection, and we finish with the depth-first walk that hunts rings mechanically. Throughout, keep 5.1’s fourth condition in view: the circular wait is the condition this seat draws — a ring in the graph is that condition made visible.',
  },
  {
    kind: 'para',
    text: 'One framing sentence before we draw. This is the diagnostician’s seat. A diagnosis is not a cure: the graph tells us whether the disease is present, not what the treatment costs. The cures are priced in the two seats that follow — lesson 5.3 on prevention and avoidance, where the Banker’s ledger decides whether a grant keeps the system safe, and lesson 5.4 on detection and recovery, where the system confesses that deadlock may happen and pays to undo it. Graph first, verdict second, price tag last: that is the chapter’s order of operations.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A proof wearing a picture',
    text: 'The operating system already keeps both tables this graph needs — the allocation table and the request table. The resource-allocation graph adds no data; it re-arranges what exists so that the eye, and the algorithm, can hunt for rings. Turning bookkeeping into a picture is the entire trick: from that point on, the shapes carry the proof.',
  },
  {
    kind: 'heading',
    text: 'The Grammar of the Graph',
  },
  {
    kind: 'para',
    text: 'The census is short, and every rule in it is a convention worth memorising exactly. Processes are drawn as circles, labelled with their names — P1, P2, and so on. Resources are drawn as rectangles, labelled with the resource type’s name — R1, R2, and so on. Inside each rectangle sits one dot for every **instance** of that type, where an instance is one usable copy: a resource type with two instances — two identical drives, say — is one rectangle carrying two dots, and a type with a single copy is the same rectangle carrying one. The dot is the unit that can be held, granted, requested, or left free — never the rectangle itself.',
  },
  {
    kind: 'para',
    text: 'The arrows come in exactly two kinds, and their direction is their meaning. A **request edge** runs from a process circle to a resource rectangle: it says that this process wants one instance of that resource and is waiting for it — a want, drawn pointing at the thing wanted. An **assignment edge** runs from a resource rectangle to a process circle: it says that one instance of that resource is currently held by that process — a hold, drawn pointing from the thing held at its holder. Memorise the pair as two questions: request edges answer “who wants what?”, assignment edges answer “who holds what?”.',
  },
  {
    kind: 'para',
    text: 'Reading a graph aloud is the first skill, and it is mechanical. Every assignment edge becomes a sentence of the form “P1 holds an instance of R1”, and every request edge becomes one of the form “P2 wants an instance of R1”. Read all the edges and you have spoken the entire snapshot — the holdings, the wants, and nothing else. This matters because the graph carries no other information: not how long anyone has waited, not what anyone will request next, and not which process the CPU is running right now. It is a still photograph of holdings and wants, taken at one instant.',
  },
  {
    kind: 'para',
    text: 'The snapshot honesty deserves its own paragraph, because the whole lesson rests on it. Grants and releases rewrite the graph from moment to moment: a grant turns a request edge around into an assignment edge, and a release erases an assignment edge outright. So a cycle in the graph is a claim about this instant, while deadlock is a claim about the whole future — that no member of some set of processes will ever proceed. The verdicts below are precisely the cases in which the instant’s shape settles the future’s question: we will learn exactly when a ring can never be rewritten, and when it merely has not been rewritten yet.',
  },
  {
    kind: 'para',
    text: 'If the objects look familiar, they should. Chapter 4’s classic one-sentence witnesses were tiny resource-allocation graphs in disguise. The two-lock cycle of section 4.2 — two threads each taking two mutex locks in opposite orders — is a two-circle, two-rectangle ring exactly like the one we draw below, because a mutex is a single-instance resource and a blocked lock call is a request edge. The reversed buffer and the all-left table of section 4.4 are the same disease in library clothes. Chapter 4 named the disease in a sentence per classic; this chapter owns it, and this lesson is where it becomes visible as a shape.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'resource-allocation graph', def: 'A directed graph drawing one system snapshot: processes as circles, resource types as rectangles with one dot per instance, and request and assignment edges between them.' },
      { term: 'process node', def: 'A circle labelled with the process’s name — the active party that can hold instances and want instances.' },
      { term: 'resource node', def: 'A rectangle labelled with the resource type’s name; the dots inside it say how many instances of the type exist.' },
      { term: 'instance dot', def: 'A dot inside a resource rectangle, one per instance — the unit that can be held, granted, requested, or free.' },
      { term: 'request edge', def: 'A directed edge from a process circle to a resource rectangle: the process wants one instance of that type and is waiting for it.' },
      { term: 'assignment edge', def: 'A directed edge from a resource rectangle to a process circle: one instance of that type is currently held by that process.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The grammar of the resource-allocation graph. Top: the four shapes — a process is a circle, a resource is a rectangle with one dot per instance, a request edge runs process → resource, and an assignment edge runs resource → process. Bottom: the pinned two-cycle drawn in full — assignments R1 → P1 and R2 → P2, requests P1 → R2 and P2 → R1 — with the ring read clockwise through all four nodes.',
    svg: os52RagGrammarSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the pinned graph aloud',
    steps: [
      'Take the four edges exactly as the pins fix them: assignments R1 → P1 and R2 → P2, and requests P1 → R2 and P2 → R1.',
      'So, read the holdings first: “P1 holds the only instance of R1” and “P2 holds the only instance of R2” — two assignment edges, two dots spoken for.',
      'Now, read the wants: “P1 wants an instance of R2” and “P2 wants an instance of R1” — two request edges, both pointing at rectangles whose supply is already exhausted.',
      'Check the shapes: the four arrows close a directed ring, R1 → P1 → R2 → P2 → R1 — a cycle in the resource-allocation graph.',
      'Hence the one-sentence diagnosis the picture speaks: each process holds exactly what the other needs — 5.1’s circular-wait condition drawn as a ring, with mutual exclusion, hold and wait, and no preemption quietly holding the ring together.',
    ],
    answer: 'P1 holds R1 and wants R2; P2 holds R2 and wants R1 — a closed ring, the drawn form of the circular wait.',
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
    text: 'The Cycle Verdicts',
  },
  {
    kind: 'para',
    text: 'A **cycle** is a directed walk that leaves a node and returns to it: follow the arrows head to tail, and if you can come home without lifting the pencil, you have a cycle. The examination question — and the engineering question — is what a cycle is worth, and the answer comes in two verdicts whose border is the number of dots inside the rectangles on the ring. First, the easy direction, which holds in every world: if the graph has no cycle at all, there is no deadlock. Deadlock requires the circular-wait condition of 5.1, and circular waiting among holders and requesters is exactly what a ring draws — no ring, no circular wait, no deadlock. A cycle is therefore always necessary for deadlock; the only question is when it is also sufficient.',
  },
  {
    kind: 'para',
    text: 'Now the strong verdict. Take the pinned pair from Illustration 1 and walk its ring edge by edge. R1’s rectangle carries one dot, and that dot is assigned to P1; P2 requests R1, so P2 can proceed only after P1 releases. But P1 requests R2, whose single dot is assigned to P2 — so P1 proceeds only after P2 releases. Each waits for the other, and each is itself blocked: the supply of releases inside this ring is zero, and it stays zero forever. That is deadlock, and nothing but the shape and the dot-count were needed to prove it.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The single-instance cycle law',
    text: 'If every resource involved in a cycle of the resource-allocation graph has exactly one instance, then the processes on that cycle are deadlocked. Conversely, in this single-instance world every deadlock shows a cycle in the graph. With one dot per rectangle on the ring, the cycle is the verdict — necessity and sufficiency in one shape.',
  },
  {
    kind: 'derivation',
    title: 'Why the single-instance ring cannot thaw',
    statement: 'The pinned pair, walked edge by edge, shows why one dot per rectangle turns a ring into a verdict.',
    steps: [
      { label: 'Assign R1', formula: 'R1 \\to P1', explanation: 'R1’s rectangle holds one dot — its only instance — and the assignment edge hands that instance to P1.' },
      { label: 'Assign R2', formula: 'R2 \\to P2', explanation: 'Likewise R2’s only instance sits with P2, so the full supply of both resources is already inside the ring.' },
      { label: 'Request P2 → R1', formula: 'P2 \\to R1', explanation: 'P2 asks for an instance of R1; the only one is held by P1, so P2 can proceed only after P1 releases.' },
      { label: 'Request P1 → R2', formula: 'P1 \\to R2', explanation: 'P1 asks for an instance of R2; the only one is held by P2, so P1 waits on P2 in exactly the same way.' },
      { label: 'Close the ring', formula: 'P1 \\to P2 \\to P1', explanation: 'Each process waits for the other: the wait-for read of the ring is the two-cycle P1 → P2 → P1, formalised in the next section.' },
      { label: 'No release is possible', explanation: 'A release requires a process that can run to completion, but both holders are blocked inside the ring — the supply of releases is zero, forever.' },
    ],
    result: 'With one instance per resource on a ring, every member is blocked and no member can ever unblock another — $\\text{the cycle is the verdict: deadlock.}$',
  },
  {
    kind: 'para',
    text: 'Notice what the ring quietly collects. The single-instance law proved deadlock from shape plus dots, but 5.1’s four conditions are all present in the drawn ring, holding it together: the instances are non-shareable (mutual exclusion), each process holds one resource while waiting for another (hold and wait), the system will not snatch an assigned instance away (no preemption), and the two waits close a loop (circular wait). The graph does not replace the four conditions — it displays the fourth and lets the other three be read off the edges. That is why the circular wait is the condition this seat owns: it is the one that has a shape.',
  },
  {
    kind: 'para',
    text: 'Now break the verdict gently — with more dots. Keep the two processes, but replace the two single-instance resources with a single resource R whose rectangle carries two dots. P1 holds one instance, P2 holds the other — both dots are spoken for — and each process requests another instance of R. The drawn graph: rectangle R with two dots, assignment edges R → P1 and R → P2, and request edges P1 → R and P2 → R. Hunt for cycles and you find them immediately: P1 → R → P1, and P2 → R → P2. The graph is just as cyclic as the deadlocked pair — and the wait-for read of it is the same two-cycle, P1 → P2 → P1.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the two-instance counterexample',
    steps: [
      'Take the pins’ counterexample: one resource R whose rectangle carries two dots, and two processes, P1 and P2, that each hold one instance and each request another.',
      'So, draw the edges: assignments R → P1 and R → P2 — both dots are spoken for — and requests P1 → R and P2 → R, each pointing at a rectangle with no free dot left.',
      'Now, hunt for cycles: P1 → R → P1 and P2 → R → P2 — the graph is cyclic, and the wait-for read is the same two-cycle P1 → P2 → P1 as the deadlocked pair of Illustration 1.',
      'Check the dot-count, though: R has two instances, not one, so the single-instance law does not apply — the shape alone cannot decide.',
      'Now, test the thaw: if P1 releases its instance — say its program can finish with the one it holds — a free dot appears, P2’s pending request is granted from it, P2 finishes and releases, and the ring dissolves completely.',
      'Hence the verdict’s honesty: a cycle is necessary but not sufficient when instances are multiple — whether the ring is frozen or thawable is a fact about programs, not about shapes.',
    ],
    answer: 'Same two-cycle shape, different verdict — with two instances the ring can thaw, so the graph alone cannot convict.',
  },
  {
    kind: 'para',
    text: 'And yet this ring is not a verdict, and the pins are exact about why: it is not necessarily deadlock — a released instance breaks it. Suppose P1’s program can finish its work with the one instance it holds: then P1 releases, a free dot appears, P2’s pending request is granted from it, P2 finishes and releases, and the ring that looked frozen thaws completely. Suppose instead that both programs must hold two instances before they can proceed at all: then the ring is frozen and the two processes are deadlocked. The graph looks identical in both cases — same circles, same rectangle, same four arrows, same two dots. Whether a ring is frozen or thawable is a fact about programs, not about shapes, and that is the precise sense in which a cycle with multiple instances is necessary but not sufficient.',
  },
  {
    kind: 'para',
    text: 'So the tell is the dot-count, and the discipline is to read it before convicting. One dot per rectangle on the ring: the cycle is the verdict. Two or more dots somewhere on the ring: the cycle is a lead, not a conviction — the deciding arithmetic lives in the allocation and request tables, and lesson 5.4’s detection walk is the procedure that reads them. In the meantime the graph has told you everything a picture can: where to look, and how much suspicion is justified.',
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
    text: 'The classic blunder is to find a cycle and shout deadlock. A cycle is always worth attention — it is necessary for deadlock — but it is only decisive when every resource on it carries one dot. The moment a rectangle on the ring carries two or more, the same shape may be frozen or thawable, and the picture cannot tell which. Count the dots before you convict.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE line on cycle verdicts',
    text: 'For the GATE CSE S8 and UGC NET U5 lines, the two verdicts of this seat are repeat marks. Expect them as a pair of one-liners: “cycle present, one instance per resource — deadlock”, and “cycle present, multiple instances — cannot conclude”. The second is the favourite trap: the correct option says the cycle is necessary but not sufficient, never that deadlock is impossible, and never that deadlock is certain.',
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
    note: 'Read both directions: with single instances, a cycle proves deadlock, and a deadlock always shows a cycle — the ring is the disease’s signature.',
  },
  {
    kind: 'para',
    text: 'One more reading before we shorten the picture. A verdict convicts only the processes on the ring — everyone else stands outside it. A process with no request edge is not waiting at all, and a process whose waits lead into no ring is blocked but not deadlocked: it is merely hungry, in exactly the sense 5.1 fixed — indefinite waiting without a cycle. The rings name the frozen set; the non-rings merely name the unlucky. The next two sections make this reading mechanical: first a smaller picture that keeps only the waits, then a walk that hunts its rings.',
  },
]
