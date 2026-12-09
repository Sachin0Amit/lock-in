import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Seat 5.R — figure builder (part A): THE UNIT MAP. The four seats    */
/* as one chain, ch. 4's handoff at the left doorpost, ch. 6's door   */
/* at the right, every bridge numbered and named in the legend.       */
/* Self-contained; no imports beyond the types.                       */
/* ------------------------------------------------------------------ */

function os5RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const boxes = [
    {
      x: 24, fill: '#ffedd5', stroke: '#0d9488', title: 'CH. 4 · THE HANDOFF',
      lines: ['the two-lock cycle, named', 'in one sentence: P0 holds', 'S0 and wants S1; P1 holds S1', 'and wants S0 — plus a table', 'of frozen diners, each with', 'one chopstick and a stare'],
    },
    {
      x: 288, fill: '#fef3c7', stroke: '#16a34a', title: '5.1 · THE ANATOMY',
      lines: ['the four conditions,', 'derived from the witness', '— not memorized; each', 'with its counterfactual', 'escape; starvation is a', 'queue, deadlock a ring'],
    },
    {
      x: 552, fill: '#fef3c7', stroke: '#16a34a', title: '5.2 · THE PICTURE',
      lines: ['the RAG: circles,', 'rectangles, one dot per', 'instance, two arrows;', 'one dot — the cycle IS', 'the verdict; many dots —', 'necessary, not sufficient'],
    },
    {
      x: 816, fill: '#fef3c7', stroke: '#16a34a', title: '5.3 · THE CURES, PRICED',
      lines: ['four doors, four bills;', 'the Banker on our ledger:', 'totals (9,4,7), vault', '(4,1,2); P3 the only', 'opening; Work climbs to', '(9,4,7); P0\u2019s ask refused'],
    },
    {
      x: 1080, fill: '#fef3c7', stroke: '#16a34a', title: '5.4 · THE CONFESSION',
      lines: ['the wait-for census: a', '3-cycle, hungry P4', 'outside; the matrix walk', 'healthy to (4,4,3) vs', 'stuck at (1,0,0) — the', 'set {P1,P2,P3,P4} frozen'],
    },
    {
      x: 1344, fill: '#ffedd5', stroke: '#0d9488', title: 'CH. 6 · MEMORY MGMT',
      lines: ['the resource classes', 'return as customers:', 'pages that can be saved,', 'revoked and restored —', 'the great preemptible', 'resource, at the door'],
    },
  ]
  let body = ''
  for (const b of boxes) {
    const cx = b.x + 110
    let lines = ''
    for (let i = 0; i < b.lines.length; i++) {
      lines += `\n<text x="${b.x + 14}" y="${154 + i * 22}" font-size="11.5" fill="#166534">${b.lines[i]}</text>`
    }
    body += `
<rect x="${b.x}" y="96" width="220" height="210" rx="10" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>
<text x="${cx}" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${b.title}</text>${lines}`
  }
  let bridges = ''
  for (let i = 0; i < 5; i++) {
    const x1 = boxes[i].x + 226
    const x2 = boxes[i + 1].x - 4
    const mid = (boxes[i].x + 220 + boxes[i + 1].x) / 2
    bridges += `
<line x1="${x1}" y1="201" x2="${x2 - 10}" y2="201" stroke="#d97706" stroke-width="1.8"/>
${head(x2, 201, 1, 0, '#d97706')}
<circle cx="${mid}" cy="174" r="11" fill="#d97706"/>
<text x="${mid}" y="178.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${i + 1}</text>`
  }
  return `<svg viewBox="0 0 1600 404" role="img" aria-label="The Deadlocks unit as one chain: chapter 4 hands off the named two-lock cycle to lesson 5.1, the anatomy of four conditions; the fourth condition, drawn as a ring, carries 5.1 to 5.2, the resource-allocation graph; the counterfactuals, repriced as prevention doors, carry 5.2 to 5.3, the Banker\u2019s ledger with totals (9,4,7) and vault (4,1,2); the refused premium carries 5.3 to 5.4, detection and recovery with the frozen set; and the resource classes return as chapter 6\u2019s customers." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="120" cy="80" r="2"/><circle cx="480" cy="72" r="2"/><circle cx="900" cy="82" r="2"/><circle cx="1290" cy="70" r="2"/><circle cx="1520" cy="86" r="2"/>
    <circle cx="80" cy="330" r="2"/><circle cx="640" cy="338" r="2"/><circle cx="1050" cy="326" r="2"/><circle cx="1430" cy="336" r="2"/><circle cx="290" cy="332" r="2"/>
  </g>
  <text x="800" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>THE DEADLOCKS UNIT AS ONE CHAIN — four seats, four engine-verified flagships</text>
  <text x="800" y="66" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the bridges carry the fact the next seat could not have worked without</text>${body}${bridges}
  <text x="800" y="348" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>① the ghost, named in one sentence · ② the fourth condition, drawn as a ring · ③ the counterfactuals, repriced as doors</text>
  <text x="800" y="372" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>④ the confession — let it happen, find it, pay for it · ⑤ the resource classes return as customers</text>
</svg>`
}

export const blocks5Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: "Chapter 4 ended with a warning it never cashed. Twice the tools froze on their own success — a thread took a first lock and blocked forever on a second while the holder of that second blocked on the first, and a table of philosophers each picked up one chopstick and stared at a neighbour's. Both times the verdict was a single sentence — this can deadlock — and both times we walked on, because chapter 4's business was the tools, not the disease. This unit cashed the sentence. Four seats took the deadlock apart in the only honest order there is: the anatomy (what the disease needs), the picture (what it looks like on data the kernel already keeps), the prices (what every cure charges), and the confession (what remains when both prices are refused). This lesson is the unit's closing move: it gathers the engine-verified flagships, draws the map, names the bloodlines, reprices the trades, and then demands evidence — a self-test ladder, a drill week, and a doorstep.",
  },
  {
    kind: 'para',
    text: "A completion review owes you honesty about its own shape, so here is the route before you travel it. First the census — every flagship the engine verified, quoted exactly, because a review that paraphrases its numbers will fail you in an examination hall. Second the concept map — one honest edge chain, with the bridge named on every edge. Third the three bloodlines — the condition line, the state line, the cost line — the unit's logic as opposed to its geography. Fourth the honest trades, repriced in full sentences rather than left as chips. Fifth the self-test ladder: ten questions on three rungs, three of them worked end to end, the rest keyed honestly. Sixth the drill week — keepers re-derived, forgettables merely re-named. And last the doorstep to chapter 6, where the resource classes this unit priced come back as customers. Nothing new is introduced; nothing is merely repeated.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      "**5.1 — the anatomy.** The four conditions — mutual exclusion, hold and wait, no preemption, circular wait — all four necessary, each with its counterfactual escape: make it shareable, ask atomically, let the kernel repossess, impose the total order. And the distinction the whole unit leans on: starvation versus deadlock — a queue is not a ring.",
      "**5.2 — the picture.** The resource-allocation graph: the 2-cycle walk P1/P2 over single-instance R1 and R2; the single-instance law — with one instance per resource type, a cycle in the graph is the deadlock; the multi-instance honesty — with several instances, a cycle is necessary but not sufficient; and the wait-for projection, which shrinks the single-instance picture to circles alone.",
      "**5.3 — the cures, priced.** The Banker's algorithm on our own ledger: totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2); P3 the only first move; the safe sequence P3, P0, P1, P2, P4 with Work (4,1,2) → (9,4,7); and the unsafe witness — P0 requests (2,1,1), the pretend-grant falls to available (2,0,1), zero B remain, zero safe sequences exist, and the rollback restores the tables.",
      "**5.4 — the confession.** Detection and recovery: the 3-cycle with hungry P4 standing outside it; the matrix walk that runs healthy to Work (4,4,3) versus stuck at (1,0,0) with the deadlocked set {P1,P2,P3,P4} named; and the recovery census — termination versus preemption, victims chosen by cost, total rollback, and the victim-starvation wait-count rule.",
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: four seats, four engine-verified flagships, four one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['5.1 · the anatomy', 'the four conditions, each derived from the frozen witness, each with its counterfactual escape; starvation versus deadlock', 'all four necessary simultaneously — break any one and the deadlock cannot form'],
      ['5.2 · the picture', 'the 2-cycle walk P1/P2; the single-instance law; the multi-instance honesty; the wait-for projection', 'one dot on the ring — the cycle is the deadlock; several dots — necessary, not sufficient'],
      ['5.3 · the cures, priced', 'our own ledger — totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2)', 'P3 the only first move; P3, P0, P1, P2, P4 climbs Work (4,1,2) → (9,4,7); P0\u2019s (2,1,1) leaves zero safe sequences — refused, rolled back'],
      ['5.4 · the confession', 'the 3-cycle with hungry P4; the matrix walk healthy to Work (4,4,3) versus stuck at (1,0,0); the recovery census', 'the stuck walk names the deadlocked set {P1,P2,P3,P4}; recovery by termination or preemption, victims by cost, total rollback, the wait-count rule'],
    ],
  },
  {
    kind: 'para',
    text: "Read the four rows together and a shared anatomy appears. Every seat ends in a check that fits on one line: 5.1's counterfactual walks (break one wall and the freeze thaws), 5.2's dot-count (one dot convicts, many only warn), 5.3's Work vector (does it climb to the totals?), 5.4's frozen set (who exactly is indicted?). And the numbers are ours: the ledger is this book's own — the shape of every algorithm is the classic census's, the arithmetic is this book's — which is why you may print it in an examination hall without borrowing anyone's. The deepest study advice in the unit is sitting in plain sight: every number is one subtraction from the one before it. Need rows are maximum claims minus holdings; the vault is totals minus the held column sums. You do not memorize the Banker's walk — you re-derive it, and it takes ninety seconds.",
  },
  {
    kind: 'para',
    text: "Use the review in three passes, and resist the urge to read it once. Pass one: the census and the map — remind yourself what the unit owns and how the seats depend on each other. Pass two, a day later and cold: the self-test ladder, no notes, graded against the bar and not against the feeling of having understood. Pass three, spread across the week: the drill plan, keepers re-derived from nothing and forgettables merely re-named. The review is deliberately the unit's hardest lesson, because it is the only one that asks you to produce rather than recognize — the same standard the examination will apply, applied first by you.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One disease, four rooms',
    text: "The unit is one disease toured through four rooms, and each room answers the question the previous room left open. What does the freeze need? — the anatomy. What does it look like on data the kernel already keeps? — the picture. What does each cure cost? — the prices. And what does honesty cost when both cures are refused? — the confession. The GATE and NET registers read the same way: four question families — conditions, verdicts, arithmetic, recovery — and every deadlock question you will ever meet is one of the four wearing a different coat.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'deadlock', def: 'A set of processes, each holding a resource and waiting for one that another member of the set holds, so that no member can ever proceed — the disease is the closed pattern, never one blocked process.' },
      { term: 'the four conditions', def: 'Mutual exclusion, hold and wait, no preemption, circular wait — jointly necessary for deadlock; each one\u2019s negation is a prevention door.' },
      { term: 'resource-allocation graph', def: 'The kernel\u2019s two tables rearranged: processes as circles, resources as rectangles with one dot per instance, request edges from process to resource, assignment edges from resource to process.' },
      { term: 'wait-for graph', def: 'The single-instance projection of the resource-allocation graph — resource nodes deleted, request edges re-pointed at holders; a cycle here is a deadlock.' },
      { term: 'safe state', def: 'A resource-allocation state in which a safe sequence exists — an order in which every process can be granted its full remaining claim, run to completion, and release everything.' },
      { term: 'unsafe state', def: 'A state with no safe sequence — the processes hold the wheel. Unsafe is not deadlocked: it is a fact about the worst case, not the present.' },
      { term: 'detection walk', def: 'The matrix walk on allocation and request tables — never claims — that finishes every process or names the frozen set.' },
      { term: 'victim', def: 'The process recovery chooses to pay for breaking the ring — selected by cost, rolled back totally, and counted so it is not chosen forever.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: "A unit map is honest only if its edges are real — every arrow must carry a specific fact the next seat could not have worked without. The chain runs: chapter 4 hands off a named cycle; 5.1 derives the four conditions that cycle needs; 5.2 draws the fourth condition as a ring and prices nothing; 5.3 prices the counterfactuals as doors and hires the banker; 5.4 confesses that the prices are usually refused, and pays for the freeze instead; chapter 6 receives the resource classes as customers. Five bridges, five facts. Walk them once, aloud, and the unit's order stops being a syllabus accident and becomes a proof's order.",
  },
  {
    kind: 'figure',
    caption: 'The unit as one chain. Chapter 4\u2019s named cycle crosses to 5.1\u2019s anatomy; the fourth condition, drawn as a ring, carries 5.1 to 5.2\u2019s picture; the counterfactuals, repriced as doors, carry 5.2 to 5.3\u2019s Banker; the refused premium carries 5.3 to 5.4\u2019s confession; and the resource classes return as chapter 6\u2019s customers. The numbered bridges are read in the legend beneath.',
    svg: os5RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: "Bridge one — the ghost, named. Chapter 4 could say this can deadlock but could not say why: the two-lock cycle and the frozen diners were verdicts without causes, anatomy-free warnings, so 5.1's first job was dissection — the system model, the witness, and the four conditions read off it. Bridge two — the fourth condition, drawn. Circular wait was the one condition chapter 4 had already shown us twice, in the ring of locks and the ring of diners; 5.2's graph makes it visible and searchable, and the graph costs nothing — it adds no data, only arrangement, because the kernel already keeps the allocation and request tables it is drawn from. Bridge three — the honesty that forces arithmetic. 5.2's own counterexample (two dots, both held, the same 2-cycle shape and no verdict) is the reason 5.3 needs tables at all: with several instances per class the shape cannot rule, so the Banker's walk is precisely the verdict the graph cannot supply — run one step into the future on declared claims, or run on the present's actual requests, which is 5.4's detection.",
  },
  {
    kind: 'para',
    text: "Bridge four — the refused premium. 5.3's own close priced the banker out of most kernels: the claim fiction — arbitrary threads cannot honestly declare maximum claims — is the deepest reason Linux and Windows ship the ostrich instead; and when neither prevention nor avoidance is affordable, 5.4's confession is what remains: let it happen, walk the request tables, name the frozen set, and pay the victims. Bridge five — the resource classes return as customers. Memory pages were this unit's canonical preemptible resource, the third counterfactual's licence to repossess; chapter 6 takes them up in earnest — saved, revoked, restored — and the kernel's who-holds-what bookkeeping grows into address translation. When you open chapter 6, its first move should feel like a handoff you have already priced.",
  },
  {
    kind: 'para',
    text: "Now read the chain backward, because the backward reading is the one examinations test. You cannot price a cure for a condition you have not derived — 5.3's doors are 5.1's counterfactuals with budgets, and a student who memorizes doors without walls cannot say which door fails where. You cannot draw the ring before you know the waits close — 5.2's grammar is worth nothing until 5.1 has said what a circular wait is. And you cannot honestly detect what you have not defined — 5.4's frozen set is 5.1's set definition, walked on tables. Every seat is the previous seat's unfinished sentence; that is why the unit reads as one lesson wearing four numbers, and why this review can honestly draw it as a single chain.",
  },
]
