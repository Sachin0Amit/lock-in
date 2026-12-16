import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg14TimelineStripSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const films = [
    { name: 'Ashfall (1–4)', s: 1, e: 4, pick: 0 },
    { name: 'Blue Umbrella (3–5)', s: 3, e: 5, pick: 2 },
    { name: 'Crimson Tide (0–2)', s: 0, e: 2, pick: 1 },
    { name: 'Dune Sea (5–7)', s: 5, e: 7, pick: 3 },
    { name: 'Echo Park (4–6)', s: 4, e: 6, pick: 0 },
    { name: 'Frost Line (6–9)', s: 6, e: 9, pick: 0 },
    { name: 'Granite Peak (2–8)', s: 2, e: 8, pick: 0 },
    { name: 'High Tide (8–10)', s: 8, e: 10, pick: 4 },
  ]
  const x = (h: number) => 170 + h * 68

  let s =
    `<svg viewBox="0 0 940 456" role="img" aria-label="The film timeline: eight films as bars on the 0-to-10 hour line — Ashfall 1 to 4, Blue Umbrella 3 to 5, Crimson Tide 0 to 2, Dune Sea 5 to 7, Echo Park 4 to 6, Frost Line 6 to 9, Granite Peak 2 to 8, High Tide 8 to 10 — with the four picks filled and numbered: Crimson Tide, Blue Umbrella, Dune Sea and High Tide." font-family="${font}">`
  s += `<rect x="20" y="14" width="900" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="470" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE FESTIVAL TIMELINE — eight films on the 0-to-10 hour line</text>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="64" x2="${x(h)}" y2="360" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>`
  }
  films.forEach((f, i) => {
    const y = 72 + i * 38
    s += `<text x="36" y="${y + 13.5}" font-size="12.5" font-weight="${f.pick ? '700' : '400'}" fill="#1e293b">${f.name}</text>`
    s += f.pick
      ? `<rect x="${x(f.s)}" y="${y}" width="${(f.e - f.s) * 68}" height="18" rx="3" fill="#059669"/>`
      : `<rect x="${x(f.s)}" y="${y}" width="${(f.e - f.s) * 68}" height="18" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    if (f.pick) {
      s += `<rect x="856" y="${y}" width="52" height="18" rx="9" fill="#059669"/>`
      s += `<text x="882" y="${y + 13}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">PICK ${f.pick}</text>`
    }
  })
  s += `<line x1="${x(0)}" y1="372" x2="${x(10)}" y2="372" stroke="#1e293b" stroke-width="1.6"/>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="372" x2="${x(h)}" y2="378" stroke="#1e293b" stroke-width="1.2"/>`
    s += `<text x="${x(h)}" y="394" text-anchor="middle" font-size="12" fill="#64748b">${h}</text>`
  }
  s += `<text x="876" y="394" font-size="12" fill="#64748b">hour</text>`
  s += `<text x="470" y="416" text-anchor="middle" font-size="12" fill="#64748b">the picks chain along the line — each starts at or after the last end: the screen frees at 2, then 5, then 7, then 10</text>`
  s += `<text x="470" y="438" text-anchor="middle" font-size="12" fill="#64748b">Blue Umbrella ends at 5 exactly as Dune Sea begins — back-to-back is legal; Granite Peak, 6 hours, blocks four films at once</text>`
  s += '</svg>'
  return s
}

export function alg14ClashGraphSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const B: [number, number] = [250, 140]
  const C: [number, number] = [510, 140]
  const M: [number, number] = [250, 330]
  const P: [number, number] = [510, 330]
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const VR = 38
  const seg = (A: [number, number], Z: [number, number], stroke: string, sw: number, dash = false): string => {
    const d = Math.hypot(Z[0] - A[0], Z[1] - A[1])
    const ux = (Z[0] - A[0]) / d
    const uy = (Z[1] - A[1]) / d
    return `<line x1="${A[0] + ux * VR}" y1="${A[1] + uy * VR}" x2="${Z[0] - ux * VR}" y2="${Z[1] - uy * VR}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 5"' : ''}/>`
  }
  const pull = (V: [number, number], G: [number, number]): string => {
    const d = Math.hypot(G[0] - V[0], G[1] - V[1])
    const ux = (G[0] - V[0]) / d
    const uy = (G[1] - V[1]) / d
    return `${V[0] + ux * VR},${V[1] + uy * VR}`
  }
  const G1: [number, number] = [(B[0] + C[0] + M[0]) / 3, (B[1] + C[1] + M[1]) / 3]
  const G2: [number, number] = [(B[0] + C[0] + P[0]) / 3, (B[1] + C[1] + P[1]) / 3]

  let s =
    `<svg viewBox="0 0 760 424" role="img" aria-label="The exam-clash graph: four subject vertices — Biology, Chemistry, Maths, Physics — joined by five student edges: Ada on Biology-Chemistry, Ben on Biology-Maths, Chen on Biology-Physics, Devi on Chemistry-Maths and Eshwar on Chemistry-Physics. Two shaded triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — force three colours, so the graph is not 2-colourable; the missing Maths-Physics edge is dashed, and the slot chips read Biology slot 1, Chemistry slot 2, Maths and Physics slot 3." font-family="${font}">`
  s += `<rect x="20" y="14" width="720" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="380" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE CLASH GRAPH — four subjects, five students as edges</text>`
  s += `<polygon points="${pull(B, G1)} ${pull(C, G1)} ${pull(M, G1)}" fill="#059669" fill-opacity="0.12"/>`
  s += `<polygon points="${pull(B, G2)} ${pull(C, G2)} ${pull(P, G2)}" fill="#7c3aed" fill-opacity="0.12"/>`
  s += seg(B, M, '#059669', 1.8)
  s += seg(C, M, '#059669', 1.8)
  s += seg(B, P, '#7c3aed', 1.8)
  s += seg(C, P, '#7c3aed', 1.8)
  s += seg(M, P, '#94a3b8', 1.4, true)
  s += seg(B, C, '#1e293b', 2)
  s += `<text x="380" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>Ada</text>`
  s += `<text x="238" y="239" text-anchor="end" font-size="12" font-weight="700" fill="#059669" ${halo}>Ben</text>`
  s += `<text x="416" y="264" text-anchor="start" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>Chen</text>`
  s += `<text x="344" y="264" text-anchor="end" font-size="12" font-weight="700" fill="#059669" ${halo}>Devi</text>`
  s += `<text x="522" y="239" text-anchor="start" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>Eshwar</text>`
  s += `<text x="310" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#059669" ${halo}>triangle 1</text>`
  s += `<text x="450" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>triangle 2</text>`
  const vertices = [
    { c: B, t: 'Biology' },
    { c: C, t: 'Chemistry' },
    { c: M, t: 'Maths' },
    { c: P, t: 'Physics' },
  ]
  for (const v of vertices) {
    s += `<circle cx="${v.c[0]}" cy="${v.c[1]}" r="38" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
    s += `<text x="${v.c[0]}" y="${v.c[1] + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v.t}</text>`
  }
  s += `<text x="380" y="356" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>no edge — no student takes both</text>`
  const chips = [
    { x: 250, y: 72, t: 'SLOT 1' },
    { x: 510, y: 72, t: 'SLOT 2' },
    { x: 250, y: 374, t: 'SLOT 3' },
    { x: 510, y: 374, t: 'SLOT 3' },
  ]
  for (const ch of chips) {
    s += `<rect x="${ch.x - 30}" y="${ch.y}" width="60" height="19" rx="9.5" fill="#2563eb"/>`
    s += `<text x="${ch.x}" y="${ch.y + 13.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${ch.t}</text>`
  }
  s += `<text x="380" y="410" text-anchor="middle" font-size="12.5" fill="#1e293b">a triangle cannot wear two colours — three slots forced; the missing edge lets Maths and Physics share slot 3</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Middle third — the film festival and the exam timetable             */
/* ------------------------------------------------------------------ */

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'Story one — the film festival: intervals on a line' },

  {
    kind: 'para',
    text: 'The first story arrives the way real ones do: over tea, in the teller’s own words, with no object in sight. A hostel is running a one-day festival on its single projector screen, open from hour 0 to hour 10. Eight films are shortlisted, each fixed on the clock — it starts on a whole hour and ends on a whole hour — and the programmer’s friend wants to watch as many of the eight as she can. She may not watch two at once: the moment one film is still running, the next is a clash. The shortlist as she reads it out: Ashfall from 1 to 4, Blue Umbrella from 3 to 5, Crimson Tide from 0 to 2, Dune Sea from 5 to 7, Echo Park from 4 to 6, Frost Line from 6 to 9, Granite Peak from 2 to 8, and High Tide from 8 to 10. Her question, verbatim: “what is the biggest set of films I can watch?”',
  },
  {
    kind: 'table',
    caption: 'The festival as the programmer listed it — eight films on the 0-to-10 hour line; the length column is the end hour minus the start.',
    head: ['film', 'start', 'end', 'hours long'],
    rows: [
      ['Ashfall', '1', '4', '3'],
      ['Blue Umbrella', '3', '5', '2'],
      ['Crimson Tide', '0', '2', '2'],
      ['Dune Sea', '5', '7', '2'],
      ['Echo Park', '4', '6', '2'],
      ['Frost Line', '6', '9', '3'],
      ['Granite Peak', '2', '8', '6'],
      ['High Tide', '8', '10', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'Watch the seat 1.3 pass run on this story, because every part of it will be visible. What does the question read? Each film’s start and each film’s end — the two numbers that decide every clash — and nothing else: not the director, not the language, not which friend has already seen half the list. Abstraction strips each film to a pair of hours, and a pair of hours on the day’s clock is an interval on a line — a start, an end, and the stretch between. What does the question ask for? “The biggest set” — a selection in which order does not matter, and the trigger word set fires on the shelf. The festival, modelled: choose the largest subset of non-overlapping intervals from the eight — the object the literature knows as interval scheduling. A story about a projector has become a question about a shelf object, and shelf objects come with rules.',
  },
  {
    kind: 'para',
    text: 'Because the object is known, a first rule is cheap to guess at, and the cheap guess here is a classic trap. The longest films are the centrepieces, the reasoning runs; book the epic first and fit the rest around it. Longest-film-first, stated as a sweep: sort the films by length, longest first, and take each film that can follow the last one taken. The sweep opens with Granite Peak — 6 hours, hour 2 to hour 8, the longest film by a factor of two — and from that moment the screen is promised until hour 8. A sweep that has committed never looks back: every later film that starts before hour 8 is refused. Ashfall, Blue Umbrella, Crimson Tide, Dune Sea, Echo Park and Frost Line fall in a row — six refusals — and High Tide, which starts exactly at 8, alone closes the day. The tally: 2 films of 8. The 6-hour epic ate the afternoon whole, and the trap rule has no way to notice. Seat 1.2’s discipline applies verbatim: a plausible rule deserves a small counterexample before it deserves your afternoon, and this festival is one.',
  },
  {
    kind: 'para',
    text: 'The disciplined rule for this object is earliest-end-first: sort the films by the hour they end, sweep down that order, and take a film exactly when it starts at or after the end of the last film taken — back-to-back is legal, because the projector needs no gap. The rule looks almost too weak to work: it never reads a film’s length at all. On this festival it picks 4 of the 8 films, double the trap’s count, and chapter 8 will prove — by the exchange argument — that no rule can do better on any festival of this shape. That proof is a named debt, not an unpaid one; this lesson’s job is the walk and the audit, which Illustration 1 now performs on the real eight films.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The festival picked — the earliest-end sweep',
    steps: [
      'Take the eight films sorted by end hour: Crimson Tide (0,2), Ashfall (1,4), Blue Umbrella (3,5), Echo Park (4,6), Dune Sea (5,7), Granite Peak (2,8), Frost Line (6,9), High Tide (8,10).',
      'So, open the slate with Crimson Tide — it ends first, at hour 2 — and the screen is next free at hour 2.',
      'Now, Ashfall starts at 1, before 2 — refused; Blue Umbrella starts at 3, at or after 2 — taken, and the screen frees at hour 5.',
      'Check the middle: Echo Park starts at 4, before 5 — refused; Dune Sea starts exactly at 5, and back-to-back is legal — taken, freeing the screen at 7.',
      'Check the long tail: Granite Peak starts at 2 and Frost Line at 6, both before 7 — refused; High Tide starts at 8, at or after 7 — taken.',
      'Hence the slate closes at four films — Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8, double the trap’s 2.',
    ],
    answer: 'The earliest-end-first rule picks Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of the 8 films.',
  },
  {
    kind: 'algorithm',
    title: 'The earliest-end sweep — the interval object’s rule',
    lines: [
      { code: 'EARLIEST-END-FIRST(F)', note: 'F holds the eight films, each a pair (start, end) of hours.' },
      { code: 'sort F by end hour, earliest first', note: 'the sweep’s order: the film that frees the screen soonest is considered first.' },
      { code: 'slate = the empty list' },
      { code: 'lastEnd = 0', note: 'the screen opens at hour 0.' },
      { code: 'for each film f in the sorted F', note: 'the sweep — one pass, never looking back.' },
      { code: '    if f.start ≥ lastEnd then', note: 'back-to-back is legal: starting exactly at lastEnd passes.' },
      { code: '        append f to slate', note: 'the take.' },
      { code: '        lastEnd = f.end', note: 'the screen is next free at f.end.' },
      { code: 'return slate', note: 'the engine’s census on this festival: 4 of 8 — Crimson Tide, Blue Umbrella, Dune Sea, High Tide.' },
    ],
    note: 'A skeleton in the chapter’s working style — seat 1.5 owns the full pseudocode conventions. Chapter 8’s exchange argument proves no rule beats it; this seat walks and audits only.',
  },
  {
    kind: 'figure',
    caption:
      'The eight films as bars on the 0-to-10 hour line. The four picks — Crimson Tide (0,2), Blue Umbrella (3,5), Dune Sea (5,7), High Tide (8,10) — are filled and numbered in sweep order; the four refused films are hollow. The picks chain along the line, each starting at or after the previous end: 2, then 5, then 7, then 10 — the screen never idles inside a gap twice. Granite Peak, the 6-hour epic, spans the whole midday and blocks four films at once.',
    svg: alg14TimelineStripSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure for structure, not for taste in films. The four picked bars chain along the line: Crimson Tide runs 0 to 2 and Blue Umbrella begins at 3; Blue Umbrella ends at 5 and Dune Sea begins at exactly 5 — back-to-back, legal, seamless; Dune Sea ends at 7 and High Tide begins at 8. Every refused bar overlaps that chain somewhere: Ashfall straddles the first join, Echo Park the second, Granite Peak all three at once. And that is why the trap failed structurally rather than mechanically — longest-first optimised length, a number the question never asked to maximise. The question asks for count, and count rewards the film that frees the screen earliest, because an early end blocks the least of the afternoon. That last sentence is the seed of chapter 8’s proof.',
  },
  {
    kind: 'para',
    text: 'Recap the move itself, because it is this seat’s thesis in one pass. The story arrived as a friend’s sentence; decomposition read it as eight films with two numbers each; abstraction stripped each film to an interval; pattern recognition matched the shape to the shelf — a subset of non-overlapping intervals; algorithm design then chose among the object’s known rules, and the audit of the two candidate rules was the story’s answer. Nothing in it was about films. The examination boards rehearse exactly this recognition: a GATE or UGC NET item will describe talks, appointments or broadcasts on a timeline and ask either the object or the rule — the object is a subset of intervals on a line, the rule is earliest end first, and the trap they set is the longest-first booking, which on a day like this strands the whole afternoon behind a single epic.',
  },

  { kind: 'heading', text: 'Story two — the exam timetable: a clash graph' },

  {
    kind: 'para',
    text: 'The second story belongs to the examinations office, and it arrives as a list. Five students — Ada, Ben, Chen, Devi and Eshwar — are each enrolled in exactly two of the college’s four science subjects: Biology, Chemistry, Maths and Physics. Exam week must assign each subject a slot, one subject’s paper per slot, under one iron constraint: no student may be made to sit two papers in the same slot, which means the two subjects a student studies must land in different slots. The office asks the question it asks every term: how few slots does this college need? The list, exactly as the office holds it:',
  },
  {
    kind: 'table',
    caption: 'The enrollment — five students, each in exactly two of the four subjects.',
    head: ['student', 'the two subjects'],
    rows: [
      ['Ada', 'Biology, Chemistry'],
      ['Ben', 'Biology, Maths'],
      ['Chen', 'Biology, Physics'],
      ['Devi', 'Chemistry, Maths'],
      ['Eshwar', 'Chemistry, Physics'],
    ],
  },
  {
    kind: 'para',
    text: 'Run the 1.3 pass again and watch it fire on a different shelf. What does the question read? Pairwise facts, and only those: Ada forces Biology and Chemistry apart; Ben forces Biology and Maths apart; Chen, Devi and Eshwar each force their pair apart too. Nothing else is read — not the dates, not the rooms, not the paper lengths, not even the students’ names once their forcing is recorded. The trigger word is relationship, and the object is a graph. Build it from the office’s nouns: one vertex per subject, four vertices in all; one edge per student, joining the two subjects that student studies, five edges in all. Biology-Chemistry for Ada, Biology-Maths for Ben, Biology-Physics for Chen, Chemistry-Maths for Devi, Chemistry-Physics for Eshwar. The timetable story is now a structure — four vertices, five edges — and the office’s question has become the graph’s question: how few colours?',
  },
  {
    kind: 'para',
    text: 'The census reads straight off the graph, with almost no computing at all. Biology is the busiest vertex: its adjacency — the list of the vertices it touches — is Chemistry, Maths and Physics, every other vertex in the graph. Maths and Physics, by contrast, share no edge: no student studies both, and the structure records that mercy. Hidden in the five edges are two triangles — three vertices pairwise joined. Biology-Chemistry-Maths is one: Ada, Ben and Devi supply its three edges. Biology-Chemistry-Physics is the other: Ada, Chen and Eshwar. Now translate the slots: assigning each subject a slot is colouring the graph — one colour per vertex, adjacent vertices differently coloured, each colour a slot. A triangle can never wear two colours, because its three vertices are pairwise adjacent and pairwise different: three colours are forced on the triangle’s own three vertices alone. The clash graph is not 2-colourable — no two-colour assignment exists — so three exam slots are forced. Three also suffice: Maths and Physics, sharing no edge, may share a slot. The office has its answer, and the answer was read, not computed.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The clash graph coloured — three slots forced',
    steps: [
      'Take the four subjects as vertices and add one edge per student: Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics — five edges on four vertices.',
      'So, colour Biology with slot 1; its adjacency is Chemistry, Maths and Physics, so none of those three may take slot 1.',
      'Now, colour Chemistry with slot 2; Maths touches both Biology and Chemistry, so both colours used so far are forbidden to it — Maths takes slot 3.',
      'Check Physics: it touches Biology and Chemistry but not Maths — no edge joins Maths and Physics — so Physics may reuse slot 3.',
      'Hence the timetable: Biology slot 1, Chemistry slot 2, Maths and Physics slot 3 — and the two triangles prove two slots impossible, since a triangle demands three colours on its own three vertices.',
    ],
    answer: 'Three exam slots: Biology in slot 1, Chemistry in slot 2, Maths and Physics together in slot 3.',
  },
  {
    kind: 'figure',
    caption:
      'The exam-clash graph: four subject vertices, five student edges. Biology’s adjacency is Chemistry, Maths and Physics; the two triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — are shaded, and each demands three colours, so the graph is not 2-colourable. The missing Maths-Physics edge is the modelled mercy: no student takes both, so they share slot 3. Each edge carries its student’s name — the enrollment table, worn as a graph.',
    svg: alg14ClashGraphSvg(),
  },
  {
    kind: 'para',
    text: 'Recap the move on this story, because the recap is where the object-choice shows its power. The enrollment table was honest — five students, four subjects, nothing hidden — but a table does not display triangles; you cannot see one in a table. The graph does: the adjacency of Biology, the two triangles, the missing Maths-Physics edge and the three slots it permits are all read off the drawing at a glance. That is what choosing the object does — it chooses what becomes visible. The machinery this story touched belongs onward: graph colouring and the bipartite test — 2-colourability by another name — are chapter 6’s ground, and the adjacency structures belong to the Data Structures book. The modelling seat’s job ends at the naming and the reading; the graph chapters begin there.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the courier, on the models that were refused. As a sequence or a permutation the timetable is unread — the iron rule is pairwise, and nothing in an ordering records that Biology clashes with Chemistry while Maths does not clash with Physics. A tree fails because no hierarchy is present — the subjects clash among equals. Only the graph wears a pairwise constraint comfortably, and the trigger word relationship is what tells you so. When a model is forced by the shape of the constraint rather than suggested by the nouns, the modelling is at its most secure — and its census, like the two triangles, is immediate.',
  },
]
