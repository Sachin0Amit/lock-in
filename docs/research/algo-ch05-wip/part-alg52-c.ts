import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 — part C: the L1/L2/L3      */
/*  exercise ladder (4 + 4 + 4, two solution figures), the five-item   */
/*  quiz (key [4, 0, 2, 3, 1]) and the forward pointer to seat 5.3     */
/*  (augmentation teaches the guaranteed tree to carry data).          */
/*  Every number is the pinned register's: final in-order strip        */
/*  3R 8B 14R 23B 36B 41R 47R 55B 61R, bh 3, height 4 levels,          */
/*  totals 6 recolors and 0 rotations, mini-witnesses (1,0) (0,0)      */
/*  (1,1) and (1,0) (0,0) (1,2), the guarantee table 6/3, 8/4, 20/10.  */
/*  DLD slate palette; raw '<' escaped as &lt; inside SVG text;        */
/*  Unicode superscripts only; no carets anywhere.                     */
/* ------------------------------------------------------------------ */

/* Solution figure — counting blacks on three walks of the final
   witness tree: the nine-key register tree drawn with the walks
   23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL and
   23B → 41R → 55B → 47R → NIL highlighted, each chipped with
   its tally of three.                                               */
function alg52SolTreeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 530" role="img" aria-label="The solution figure for the black-count exercise: the final nine-key witness tree with three root-to-NIL walks highlighted in blue. Walk one runs 23B to 8B to 3R to the black NIL sentinel and tallies three blacks. Walk two runs 23B to 41R to 36B to the sentinel and tallies three blacks, the red 41 never entering the count. Walk three, the longest at four levels, runs 23B to 41R to 55B to 47R to the sentinel and also tallies three blacks. Three blue chips print the equal tallies, and the footer names the shared number: the black-height bh 3 — reds ride free on every walk." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — COUNTING BLACKS ON THREE WALKS OF THE FINAL TREE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the register's finished tree, all nine keys colored · three walks lit · every tally reads three</text>
  <line x1="500" y1="120" x2="320" y2="205" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="320" y1="205" x2="230" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="230" y1="290" x2="198" y2="350" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="500" y1="120" x2="680" y2="205" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="680" y1="205" x2="590" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="590" y1="290" x2="562" y2="350" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="680" y1="205" x2="760" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="760" y1="290" x2="690" y2="375" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="690" y1="375" x2="662" y2="432" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="320" y1="205" x2="410" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="230" y1="290" x2="252" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="410" y1="290" x2="382" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="410" y1="290" x2="434" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="590" y1="290" x2="614" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="760" y1="290" x2="830" y2="375" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="690" y1="375" x2="714" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="375" x2="802" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="375" x2="854" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="500" cy="120" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="500" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="320" cy="205" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="320" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="680" cy="205" r="14" fill="#dc2626"/>
  <text x="680" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="230" cy="290" r="13" fill="#dc2626"/>
  <text x="230" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3R</text>
  <circle cx="410" cy="290" r="13" fill="#dc2626"/>
  <text x="410" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">14R</text>
  <circle cx="590" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="590" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">36B</text>
  <circle cx="760" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="760" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">55B</text>
  <circle cx="690" cy="375" r="13" fill="#dc2626"/>
  <text x="690" y="379" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">47R</text>
  <circle cx="830" cy="375" r="13" fill="#dc2626"/>
  <text x="830" y="379" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">61R</text>
  <rect x="192" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="246" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="376" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="428" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="556" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="608" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="656" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="708" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="796" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="848" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="225" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 1 — 3 blacks</text>
  <text x="588" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 2 — 3 blacks</text>
  <text x="688" y="462" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 3 — 3 blacks</text>
  <rect x="40" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="190" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 1 · 23B + 8B + NIL = 3 blacks</text>
  <rect x="350" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="500" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 2 · 23B + 36B + NIL = 3 blacks</text>
  <rect x="660" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="810" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 3 · 23B + 55B + NIL = 3 blacks</text>
  <text x="500" y="516" text-anchor="middle" font-size="11.5" fill="#334155">the reds — 41R on walks 2 and 3, 47R on walk 3 — never enter a tally; the shared number IS the black-height: bh 3, height 4 levels</text>
</svg>`
}

/* Solution figure — the case-classification decision strip: three
   lanes read left to right. Uncle red → the recolor cascade, paint
   only; uncle black with a straight line → the single rotation;
   uncle black with a zigzag → the double rotation. The strip's right
   edge IS the rotation cap: two per insertion, never more.          */
function alg52SolCaseStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 445" role="img" aria-label="The solution figure for the case-classification exercise: a three-lane decision strip. Lane one, uncle red, shows grandparent 23B with red children 8R and 41R and red child 36R ringed in dashed red; the law is the recolor cascade, flipping parent and uncle to black and grandparent to red, billed three recolors and zero rotations. Lane two, uncle black with a straight line, shows 10B over 5R over 1R with the black NIL uncle squared beside 5R; the law is the two recolors and one right rotation at 10, billed one rotation. Lane three, uncle black with a zigzag, shows 10B over 1R with 5R hanging right and the NIL square beside 1R; the law is one left rotation at 1, the same recolors, then one right rotation at 10, billed two rotations. The footer states the cap: no insertion ever bills more than two rotations." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — THE CASE LAW STRIP: ONE READ SENTENCES EVERY VIOLATION</text>
  <text x="500" y="44" text-anchor="middle" font-size="12" fill="#64748b">read the uncle's color first and the child's side second — three lanes, three bills, no fourth case</text>
  <rect x="28" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="178" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">UNCLE RED</text>
  <text x="178" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the recolor cascade — paint only</text>
  <line x1="178" y1="158" x2="120" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="178" y1="158" x2="236" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="236" y1="216" x2="210" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <ellipse cx="226" cy="244" rx="44" ry="46" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5 4"/>
  <circle cx="178" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="178" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="120" cy="216" r="13" fill="#dc2626"/>
  <text x="120" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="236" cy="216" r="13" fill="#dc2626"/>
  <text x="236" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="210" cy="268" r="12" fill="#dc2626"/>
  <text x="210" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">36R</text>
  <rect x="100" y="264" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="178" y="306" text-anchor="middle" font-size="11" fill="#334155">flip 41 and 8 to black, 23 to red</text>
  <text x="178" y="324" text-anchor="middle" font-size="11" fill="#334155">the climb re-judges two levels up</text>
  <rect x="68" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="178" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (3, 0) · 0 rotations</text>
  <rect x="350" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="500" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">UNCLE BLACK · STRAIGHT LINE</text>
  <text x="500" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the single rotation</text>
  <line x1="500" y1="158" x2="444" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="444" y1="216" x2="410" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <path d="M 468 192 Q 500 122 544 160" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="550,166 536,162 543,152" fill="#7c3aed"/>
  <circle cx="500" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="500" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="444" cy="216" r="13" fill="#dc2626"/>
  <text x="444" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="410" cy="268" r="12" fill="#dc2626"/>
  <text x="410" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">1R</text>
  <rect x="466" y="268" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="500" y="306" text-anchor="middle" font-size="11" fill="#334155">recolor 5 to black, 10 to red</text>
  <text x="500" y="324" text-anchor="middle" font-size="11" fill="#334155">then ONE right rotation at 10</text>
  <rect x="390" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="500" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (1, 1) · 1 rotation</text>
  <rect x="672" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="822" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">UNCLE BLACK · ZIGZAG</text>
  <text x="822" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the double rotation</text>
  <line x1="822" y1="158" x2="766" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="766" y1="216" x2="812" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <path d="M 790 186 Q 812 140 838 168" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="844,174 830,170 837,160" fill="#7c3aed"/>
  <path d="M 836 178 Q 880 116 918 152" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="924,158 910,154 917,144" fill="#7c3aed"/>
  <circle cx="822" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="822" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="766" cy="216" r="13" fill="#dc2626"/>
  <text x="766" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="812" cy="268" r="12" fill="#dc2626"/>
  <text x="812" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">5R</text>
  <rect x="736" y="268" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="822" y="306" text-anchor="middle" font-size="11" fill="#334155">ONE left rotation at 1 straightens</text>
  <text x="822" y="324" text-anchor="middle" font-size="11" fill="#334155">same recolors, then ONE right at 10</text>
  <rect x="712" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="822" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (1, 2) · 2 rotations</text>
  <text x="500" y="402" text-anchor="middle" font-size="11.5" fill="#334155">the uncle's color chooses paint or structure; the child's side chooses one rotation or two</text>
  <text x="500" y="424" text-anchor="middle" font-size="11" fill="#64748b">the cap is the strip's right edge: no insertion ever bills more than TWO rotations — the guarantee's structural fine print</text>
</svg>`
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The Exercise Ladder: Reading the Contract Cold',
  },
  {
    kind: 'para',
    text: 'Seat 5.1 ended on the disease: the sorted-insert chain, height $n - 1$, a structure whose worst hunt was the linear scan it was built to beat. Seat 5.2 built and proved the cure — the five-clause color contract, insertion fixup priced on our own register, and the guarantee $h \\le 2\\,\\lg(n+1)$ chained through black-height — and this ladder makes you reproduce that work cold. Twelve exercises run in three rungs: four Level-1 reads that audit a colored tree clause by clause and count blacks on its walks; four Level-2 traces that run the two mini-witnesses insert by insert and sentence violations by the uncle\'s color; and four Level-3 crafts that re-walk the four-step proof, weigh the AVL cousin\'s trade-off, census the all-black extreme, and verify the guarantee table at its pinned sizes. Every number in every solution is the register\'s own — 6 recolors, 0 rotations, bh 3, height 4 levels — so each answer can be audited against the engine\'s census rather than trusted.',
  },
  {
    kind: 'exercises',
    title: 'Exercises — reading the tree, pricing the fixup, re-walking the proof',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Audit the final witness tree against all five clauses of the color contract. The tree by parents: root 23B; left subtree 8B with children 3R (left) and 14R (right); right subtree 41R with children 36B (left) and 55B (right); and 55B with children 47R (left) and 61R (right). Give the color census too.',
            solution: [
              'Clause 1: every node carries exactly one color — nine nodes, five red (3, 14, 41, 47, 61) and four black (8, 23, 36, 55), a 5-red over 4-black census.',
              'Clause 2: the root 23 is black; clause 3: all ten NIL sentinels — hanging under the five leaf positions 3R, 14R, 36B, 47R and 61R — are black by construction.',
              'Clause 4: no red node has a red child — check the five reds one by one: 3, 14, 47 and 61 have only sentinel children, and 41\'s two children are the black 36B and 55B.',
              'Clause 5: every root-to-NIL walk carries the same black count — three, sentinel included, as the next exercise walks in full.',
              'Verdict: legal on all five clauses — the register\'s finished state, in-order 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R, bh 3, height 4 levels.',
            ],
            answer: 'legal on all five clauses; census 5 red / 4 black, bh 3, height 4 levels (3 edges).',
          },
          {
            q: 'Count the black nodes on three root-to-NIL walks of the final witness tree — 23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL, and 23B → 41R → 55B → 47R → NIL — then state what the equal tallies prove and why the reds on a walk never enter the count.',
            figures: [
              {
                caption: 'The final witness tree with the three walks highlighted in blue and each tally chipped: 3, 3 and 3 — the shared tally is the black-height, bh 3, and the reds 41R and 47R ride their walks without entering any count.',
                svg: alg52SolTreeSvg(),
              },
            ],
            solution: [
              'Walk one, down the left edge: 23B (black), 8B (black), 3R (red — no tally), the NIL sentinel (black) — three blacks, even though this walk ends a level shallower than the tree\'s deepest.',
              'Walk two, through the red child: 23B, then 41R (red, skipped), then 36B (black), then the sentinel — again three blacks; the red parent 41R rode the whole walk for free.',
              'Walk three, the longest: 23B, 41R (red), 55B, 47R (red), sentinel — four levels deep yet still three blacks, because the two reds on the walk lengthen it without touching the tally.',
              'The equal tallies prove clause 5 holds and name the currency: the shared count IS the black-height, bh 3 — and since reds never enter it, a walk may stretch to twice the tally before the chain h ≤ 2·bh ≤ 2 lg(n+1) is spent.',
            ],
            answer: '3, 3 and 3 — clause 5 holds, the shared tally is the black-height bh 3, and the reds (41R, 47R) lengthen walks without entering any count.',
          },
          {
            q: 'A classmate proposes recoloring the witness tree\'s root 23 from black to red and leaving every other node\'s color in place. Rule on the proposal clause by clause, and name the repair if one exists.',
            solution: [
              'Clause 2 fails first: the root must be black, and 23R is a red root — the proposal breaks the contract at the top before any walk is even checked.',
              'Clause 4 fails too: the root\'s right child is 41R, so red parent 23R over red child 41R is exactly the adjacent-red edge the clause forbids.',
              'Clause 5 survives only in a weakened form: every walk passes through the root, so every tally drops from three blacks to two — still equal to each other, but the currency has deflated and bh falls to 2, weakening the doubling floor to n ≥ 2² − 1 = 3.',
              'The verdict is illegal on two clauses at once — and the repair is the familiar root coda from insert 23: paint the root back black, one recolor, restoring clauses 2 and 4 and the tally of three.',
            ],
            answer: 'illegal — clause 2 (red root) and clause 4 (red root over red child 41R) both break; clause 5 merely deflates to 2 on every walk; the root coda repairs it.',
          },
          {
            q: 'Now the opposite proposal: recolor 41 from red to black and leave every other node alone. Audit it against the clauses, name exactly which law breaks and where, and explain what this says about how the cascade flips its pairs.',
            solution: [
              'Clauses 1, 2 and 4 all pass: every node still carries one color, the root 23B stays black, and 41B\'s children 36B and 55B are already black, so no red-red edge exists anywhere in the tree.',
              'Clause 5 breaks, and the break is measurable: walks through the right subtree now tally 23B, 41B, 36B (or 55B), sentinel — four blacks — while walks through the left subtree tally 23B, 8B, sentinel — three.',
              'The tallies no longer agree, so the tree has no single black-height and the audit fails on the tally law alone — a color flip that satisfies every structural clause can still destroy the currency.',
              'The lesson is the cascade\'s design: the uncle-red law flips parent AND uncle to black together and the grandparent to red, moving blackness in matched pairs so every walk through the family gains or loses the same amount — insert 47\'s (2, 0) line worked for exactly this reason, 36 gaining a black while 41 lost one, every walk through the right subtree still tallying three.',
            ],
            answer: 'illegal on clause 5 alone — right walks tally 4 blacks, left walks 3; the cascade flips its pairs precisely so tallies move together.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace the single-rotation mini-witness: insert 10, then 5, then 1 into an empty red-black tree. Give each insert\'s bill as (recolors, rotations), name the case the third insert lands in, and draw the final tree in words.',
            solution: [
              'Insert 10 arrives as the root, painted red on arrival and re-blacked by the root coda — bill (1, 0), a one-node black tree of h 1.',
              'Insert 5 walks left at 10B and lands as its red left child — a red child under a black parent breaks nothing, so the bill is (0, 0).',
              'Insert 1 walks left at 10, left at 5, and hangs as 5R\'s left child: red parent 5R, uncle the black NIL sentinel, child aligned with its parent — the straight-line case. The law fires: recolor 5 to black, recolor 10 to red, then ONE right rotation at 10 lifts 5 into the root\'s place — bill (1, 1).',
              'The final tree reads root 5B with red children 1R and 10R — in-order 1R, 5B, 10R — bh 2, height 2 levels, every walk through it tallying the root\'s black plus the sentinel\'s.',
            ],
            answer: '(1, 0), (0, 0), (1, 1); the third insert lands in the straight-line case; final in-order 1R · 5B · 10R with root 5B, bh 2, 2 levels.',
          },
          {
            q: 'Trace the double-rotation mini-witness: insert 10, then 1, then 5 into an empty red-black tree. Give each insert\'s bill, name the case and its two beats, and state where the final tree lands relative to the single-rotation witness.',
            solution: [
              'Insert 10 pays the root coda (1, 0); insert 1 lands as the red left child of the black root and pays (0, 0) — the same opening as the other witness.',
              'Insert 5 walks left at 10, then RIGHT at 1, and hangs as 1R\'s right child: red parent, black NIL uncle, child on the wrong side — the zigzag case.',
              'Beat one: ONE left rotation at 1 lifts 5 into 1\'s place and drops 1 to 5\'s left child, straightening the violation into the line the other witness started from; beat two: the same two recolors — 5 to black, 10 to red — and ONE right rotation at 10 finish exactly as before. The census line reads (1, 2).',
              'The final tree is identical in-order to the single-rotation witness — root 5B with red children 1R and 10R, in-order 1R, 5B, 10R, bh 2, 2 levels — two different insertion stories converging on one destination, at the price of one extra rotation.',
            ],
            answer: '(1, 0), (0, 0), (1, 2); zigzag — one left rotation at 1, then the recolor pair and one right rotation at 10; the same final tree 1R · 5B · 10R, one rotation dearer.',
          },
          {
            q: 'Three violations arrive for sentencing. (a) Parent 41R and uncle 8R, both red, under grandparent 23B. (b) Parent 5R, uncle the black NIL sentinel, the new child aligned left-of-left under root 10B. (c) Parent 1R, uncle black, the new child hanging right of a left child under root 10B. Classify each by the case law and give each bill.',
            figures: [
              {
                caption: 'The decision strip: the uncle\'s color chooses between paint and structure — red means the recolor cascade at zero rotations; black with a straight line means one rotation; black with a zigzag means two, the strip\'s right edge being the per-insertion cap.',
                svg: alg52SolCaseStripSvg(),
              },
            ],
            solution: [
              '(a) Uncle red: the recolor cascade — parent and uncle flip to black, grandparent flips to red, and the violation, if any survives, climbs two levels to be re-judged; colors only, zero rotations. This is the insert-36 family, billed (3, 0) on the register once the root coda re-blacks 23.',
              '(b) Uncle black, straight line: no pure recolor can rebalance, so the law turns structural — recolor the parent to black and the grandparent to red, the same two flips the cascade uses, then ONE rotation at the grandparent. This is the [10, 5, 1] family, billed (1, 1).',
              '(c) Uncle black, zigzag: ONE pre-rotation at the parent straightens the line, the same two recolors fire, and ONE rotation at the grandparent finishes — the [10, 1, 5] family, billed (1, 2).',
              'Read the strip as the bench prices it: the uncle\'s color chooses between paint and structure, the child\'s side chooses one rotation or two, and no case law exists beyond the strip\'s three lanes — the two-rotation cap is just the strip\'s right edge.',
            ],
            answer: '(a) cascade, recolors only; (b) straight line, one rotation; (c) zigzag, two rotations — uncle color picks the family, shape picks the count.',
          },
          {
            q: 'Price the main witness build — insert order 23, 41, 8, 36, 55, 3, 47, 61, 14 — line by line as (recolors, rotations), total the run, and explain why the rotation total is zero and where rotations had to come from instead.',
            solution: [
              'The quiet lines: 23 → (1, 0) for the root coda; 41, 8, 55, 3, 61 and 14 each → (0, 0), every one a red child landing under a black parent with no violation to repair.',
              'The expensive lines: 36 → (3, 0), meeting red uncle 8R and paying the cascade twice over plus the root re-black; 47 → (2, 0), meeting red uncle 36R one level deeper and stopping at the black root 23B.',
              'The totals: six recolors, zero rotations across nine inserts — h ends at 4 levels, bh at 3, and the finished in-order strip reads 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R.',
              'The zero is honest and local: both violations met RED uncles, and the uncle-red law is pure paint — rotations only enter when an uncle is BLACK, which never happened in these nine landings, so the structural mode had to be demonstrated on the mini-witnesses, where it billed one rotation and then two.',
            ],
            answer: '(1,0), (0,0), (0,0), (3,0), (0,0), (0,0), (2,0), (0,0), (0,0) — totals 6 recolors, 0 rotations; every violation met a red uncle, so the run stayed pure recolor.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Re-walk the four-step guarantee proof from the clauses to h ≤ 2 lg(n+1): for each step name the clause it consumes, state the inequality it earns, and stamp the witness\'s numbers on it.',
            solution: [
              'Step 1 consumes clauses 4, 2 and 3 — no two reds in a row, black root, black sentinels — to earn bh ≥ h/2: reds never outnumber blacks on any root-to-NIL walk, and the witness reads bh 3 ≥ h/2 = 2 on its alternating deepest walk 23B → 41R → 55B → 47R → NIL.',
              'Step 2 consumes clause 5 — one black tally shared by every walk — and doubles the population by induction: each black added to the tally at least doubles the internal nodes gathered above it, earning n ≥ 2ᵇʰ − 1, and the witness reads 9 ≥ 2³ − 1 = 7, honest with two nodes of slack.',
              'Step 3 is algebra: n + 1 ≥ 2ᵇʰ with the logarithm monotone earns bh ≤ lg(n+1), and the witness reads 3 ≤ lg 10 ≈ 3.32.',
              'Step 4 chains the pair: h ≤ 2·bh from step 1 with bh ≤ lg(n+1) from step 3 earns the guarantee h ≤ 2 lg(n+1), and the witness reads h 4 ≤ 2 × 3.32 = 6.64.',
              'The discipline to carry forward: no step admires the mechanism — each consumes exactly one clause and emits exactly one inequality, which is why the proof is re-walkable cold and why the L1 drills above, by breaking one clause at a time, showed what each step was silently spending.',
            ],
            answer: 'bh ≥ h/2 (clauses 4 + 2 + 3), n ≥ 2ᵇʰ − 1 (clause 5), bh ≤ lg(n+1) (algebra), h ≤ 2 lg(n+1) — witness-stamped 3 ≥ 2, 9 ≥ 7, 3 ≤ 3.32, 4 ≤ 6.64.',
          },
          {
            q: 'The AVL tree — the red-black tree\'s stricter-balance cousin, whose engineering lives on the Data Structures shelf — holds its height near lg n (about 1.44 lg(n+1) in the worst case) but may rotate at every level of an update. Write the trade-off essay: what each structure buys, who should buy which, and what our register adds to the price list.',
            solution: [
              'AVL\'s side of the ledger: stricter balance buys shallower walks — height about 1.44 lg(n+1) against red-black\'s 2 lg(n+1) ceiling — so hunts run a constant factor faster at the same size, a real win when reads dominate and writes are rare.',
              'Red-black\'s side: the structural bill is capped — at most two rotations per insertion, forever, no matter how the tree grows — while AVL rebalancing can cascade rotations up the whole update path; updates are cheaper and, more importantly, predictable.',
              'The workload split follows: read-heavy, rarely-written tables lean AVL; write-heavy tables lean red-black, which is why the structure shows up inside schedulers and kernel maps where insertions and deletions are constant traffic.',
              'Our register\'s addendum: across nine inserts the witness billed six recolors and ZERO rotations — the cure is priced mostly in paint — and even the recolor cascade\'s O(lg n) worst case is cheap, cache-friendly color-bit writes, not pointer surgery.',
              'The division of labor closes the essay: the sibling shelf owns AVL\'s and red-black\'s engineering alike, and this book prices what both structures defend — the guarantee h ≤ 2 lg(n+1), proved in the exercise above, never more than double the perfect floor at any size the table checks.',
            ],
            answer: 'AVL buys shallower walks (about 1.44 lg(n+1)) with uncapped rotation cascades; red-black buys a hard two-rotation update cap with a 2 lg(n+1) ceiling — reads lean AVL, writes lean red-black, and our register shows the cap paid mostly in paint.',
          },
          {
            q: 'The all-black census: suppose a red-black tree contains no red nodes at all. What shape does clause 5 force, what are the height and black-height relations, where does the shape sit against the guarantee 2 lg(n+1), and where does our nine-key witness sit by the same measure?',
            solution: [
              'Clause 5 with all blacks says every root-to-NIL walk carries the same black count — but with no reds, a walk\'s black count IS its length, so every root-to-NIL walk has the same length.',
              'Equal lengths everywhere force the perfect binary tree: every internal node has two children and every leaf sits at the same depth, with n = 2ʰ − 1 nodes over h internal levels and bh = h + 1 once the sentinel joins every tally.',
              'Against the guarantee: the perfect tree has n + 1 = 2ʰ, so lg(n+1) = h exactly — the all-black shape MEETS the perfect floor ceil lg(n+1) and runs at exactly HALF the red-black ceiling 2 lg(n+1); every red in a real tree is a purchase of shape flexibility paid on top of this best case.',
              'The witness by the same measure: at n = 9 the perfect floor is ceil lg 10 = 4, and the register\'s tree stands h 4 with five reds — it happens to sit ON the floor at this size, while its ceiling 2 lg 10 ≈ 6.64 shows the room the contract allows; the honest summary is that the reds buy slack for future inserts, not extra height here.',
            ],
            answer: 'clause 5 forces the perfect tree — every walk the same length, n = 2ʰ − 1 and bh = h + 1; the all-black shape meets the floor lg(n+1), half the ceiling; the witness at n = 9 sits on the floor (h 4 = ceil lg 10) with five reds of slack.',
          },
          {
            q: 'Verify the guarantee table at the pinned sizes: compute the ceiling 2 lg(n+1) and the perfect floor ceil lg(n+1) at n = 7, 15 and 1023, state the ratio\'s law, then price n = 1,000,000 with the exact arithmetic and the chain\'s counterfactual.',
            solution: [
              'n = 7: n + 1 = 8 = 2³, so the ceiling 2 lg 8 reads 6 and the perfect floor lg 8 reads 3 — exactly double, and the floor is reachable only by the perfect seven-key tree.',
              'n = 15: n + 1 = 16 = 2⁴, so the pair is 8 against 4 — one power of two moves both numbers, the ratio never moves.',
              'n = 1023: n + 1 = 1024 = 2¹⁰, so 20 against 10 — ten levels of perfect shape, twenty of guaranteed red-black shape, the same ratio a third time.',
              'The law: at every power of two the ceiling is exactly twice the floor — the guarantee never exceeds double the perfect shape, which is what makes it a contract worth buying rather than an aspiration.',
              'n = 1,000,000: lg 1000001 = 19.931568, doubled to 39.863137 — 39 edges buy any hunt in a million-key red-black tree, against the perfect floor of 20 and the chain disease\'s 999,999 edges at the same size, the counterfactual that priced the whole seat.',
            ],
            answer: '6/3, 8/4, 20/10 — ratio exactly 2 at every power of two; at n = 1,000,000 the ceiling is 39.863137 → 39 edges against a floor of 20, where the chain paid 999,999.',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two diagrams rode with the ladder, each attached where a picture does work prose cannot: the final tree with its three walks lit up for the black-count exercise, and the decision strip that sentences a violation in one read — uncle red, straight line, or zigzag. Everything else was deliberately diagram-free, because the ladder\'s real cargo is arithmetic you can run in the margin: tallies of three, bills of (3, 0) and (1, 2), a proof whose four steps each consume one clause. The quiz now checks the seat at its five seams — the contract\'s tally law, the witness\'s black-height, the insert-36 cascade\'s three-flip bill, the two-rotation cap, and the guarantee itself — and every wrong option below is a confusion this chapter actually breeds, not noise.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'One clause of the color contract turns the many root-to-NIL walks into a single number — the black-height — and thereby feeds the guarantee\'s doubling floor. Which clause?',
        options: [
          'Clause 1: every node carries exactly one color bit, red or black — the bookkeeping clause that makes tallies possible.',
          'Clause 2: the root is black — the anchor that starts every walk\'s tally at a black.',
          'Clause 3: every NIL sentinel is black — the clause that blackens the walk\'s far endpoint.',
          'Clause 4: a red node never has a red child — the halving clause, but it only bounds reds, it does not unify the tallies.',
          'Clause 5: every root-to-NIL walk carries the SAME black count — the tally law that makes black-height well-defined and floors n at 2ᵇʰ − 1.',
        ],
        answer: 4,
        explain: 'Option E is clause 5, the equal-tally law: with every walk carrying the same black count, the black-height is one number and the doubling floor n ≥ 2ᵇʰ − 1 has something to count. A, B and C are all real clauses but bookkeeping and endpoints — one bit per node, a black root, black sentinels — and none of them equates the walks to each other. D is the halving clause: it bounds how many reds a walk may carry, but it never says two walks agree. The contract needs all five clauses, yet the currency lives on the tally law alone.',
      },
      {
        q: 'The finished witness tree — in-order 3R 8B 14R 23B 36B 41R 47R 55B 61R — has black-height',
        options: [
          '3 — every root-to-NIL walk tallies three blacks: the root 23B, one interior black (8B, 36B or 55B) and the black NIL sentinel.',
          '2 — the count of interior blacks only, forgetting that the sentinel is black and belongs to every tally.',
          '4 — that is the height in LEVELS; the tally counts only blacks, and the reds (41R, 47R) ride free.',
          '5 — the census of red nodes, imported into a count that reds never enter.',
          '9 — one per key, as if black-height counted nodes instead of blacks on a walk.',
        ],
        answer: 0,
        explain: 'Option A walks the tree correctly: down 23B → 8B → 3R → NIL the blacks are 23, 8 and the sentinel — three — and every other walk (through 36B or 55B) tallies the same, which is the pinned bh 3. B forgets the sentinel, which clause 3 makes black and every walk visits; C quotes the height, 4 levels — the reds on the deepest walk make height exceed the tally, not equal it; D counts the five red nodes, which no tally ever admits; E counts keys, a population number, not a walk currency.',
      },
      {
        q: 'Insert 36 lands under parent 41R with uncle 8R red and grandparent 23B black. The census line it bills is',
        options: [
          '(0, 0) — no violation was possible, since the grandparent was already black.',
          '(1, 0) — a single recolor of the parent, as if the cascade stopped after its first flip.',
          '(3, 0) — parent 41 and uncle 8 flip to black, grandparent 23 flips to red, then the root coda re-blacks it: three recolors, zero rotations.',
          '(3, 1) — the same three flips plus one rotation to fix the shape the colors left behind.',
          '(2, 0) — parent and uncle only, forgetting the grandparent\'s red turn and the root\'s re-black.',
        ],
        answer: 2,
        explain: 'Option C reads the register: an uncle red means the repair is pure paint — 41: R→B, 8: R→B, then 23: B→R with the root coda making it B→R→B, three recolors and no pointer moves, h rising to 3 and bh rising with it. A is wrong on its face — a red-red edge 41R–36R existed and clause 4 demands repair; B stops the cascade one flip early; D invents a rotation, which only the uncle-BLACK cases ever bill; E omits the grandpair flip, whose red turn and re-black are the second and third recolors of the pinned (3, 0).',
      },
      {
        q: 'The structural bill of red-black insertion — rotations per insertion, worst case, at any tree size — is',
        options: [
          'unbounded — a cascade of red uncles can rotate at every level it climbs.',
          'O(lg n) — the cascade\'s climb is structural work, one rotation per level.',
          'at most 1 — even a zigzag needs only the final rotation.',
          'at most 2 — one rotation to straighten a zigzag into a line, one to finish; constant structural work forever.',
          'always 0 — the main register billed 6 recolors and 0 rotations, so rotations never happen.',
        ],
        answer: 3,
        explain: 'Option D is the cap the mini-witnesses proved: the straight-line case bills exactly one rotation and the zigzag bills exactly two — a left pre-rotation to straighten, then the same single finishing rotation — and no fourth case exists. A and B confuse rotations with RECOLORS: the cascade climbs in paint, two flips per level, but never rotates. C forgets the zigzag\'s pre-rotation, which the [10, 1, 5] witness bills as (1, 2). E generalizes one honest register past its evidence — the main witness never met a black uncle, so it never rotated; the mini-witnesses did meet one, and paid.',
      },
      {
        q: 'The guarantee this seat proved about a red-black tree holding all five clauses on n keys is',
        options: [
          'h ≤ lg(n+1) — red-black trees are always perfectly balanced.',
          'h ≤ 2 lg(n+1) — at n = 1,000,000 that is 39.863137, so 39 edges buy any hunt where the chain paid 999,999.',
          'h ≤ n − 1 — the sorted-insert chain\'s own height, still legal under the contract.',
          'h ≤ 2 ln n — the random-build average the previous seat priced.',
          'h ≤ bh — the height never exceeds the black-height, since reds cannot lengthen a walk.',
        ],
        answer: 1,
        explain: 'Option B is the proved chain: bh ≥ h/2 halves every walk, n ≥ 2ᵇʰ − 1 doubles the population, the monotone logarithm bounds bh ≤ lg(n+1), and chaining the two gives h ≤ 2 lg(n+1) — 39.863137 at a million keys, 39 edges, against the chain\'s 999,999. A quotes the perfect floor, which only an all-black perfect tree ever meets; C is the chain disease the contract exists to FORBID, not a bound it keeps; D is seat 5.1\'s average-depth frame, a different register entirely; E is backwards — the halving law reads bh ≥ h/2, so height may run up to twice the tally precisely because reds DO lengthen walks.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Forward: The Guaranteed Tree Learns to Carry Data',
  },
  {
    kind: 'para',
    text: 'The seat\'s claims now stand priced and re-derivable. The five-clause contract turns color discipline into height discipline; insertion fixup paid its register — six recolors and zero rotations on the main witness, one rotation or two on the mini-witnesses, the cap of two per insertion proved by the case law\'s shortness; and the guarantee h ≤ 2 lg(n+1) closed the chain disease of seat 5.1 — 39 edges at a million keys against 999,999, never more than double the perfect floor at any size the table checks. The witness sits at h 4 inside its ceiling of 6.64, its walks all tallying three blacks, its census 5 red over 4 black — and the ladder has made every one of those numbers something your hand produces rather than something you recognize.',
  },
  {
    kind: 'para',
    text: 'One capability is still missing, and seat 5.3 supplies it. The tree now carries a GUARANTEE — height logarithmic, updates capped — but it can only answer whether a key is present; ask it rank, how many keys come before a given one, or select, which key occupies the i-th position, and the honest fallback is a full in-order traversal, $\\Theta(n)$ regardless of the guarantee. Augmentation teaches the guaranteed tree to carry data: one subtree-summary field per node, maintained by exactly the rotations and recolors this seat already priced, turns whole-subtree questions into single-path walks. The order-statistic tree is the canonical build, and its maintenance rides the (recolors, rotations) census you can now recite — the guarantee\'s machinery becomes the data\'s bookkeeping.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat, one last time',
    text: 'Seat 5.1 named the disease and priced the unprotected tree; seat 5.2 sold and proved the cure. The chain paid n − 1 levels; the contract pays at most 2 lg(n+1), collects at most two rotations per insertion, and charges the rest in paint. What remains is to spend the guarantee on something — and augmentation, the next seat\'s subject, is exactly that spending: the same walks, the same fixup bills, and one extra integer per node that turns how fast into what else it can tell you. Price the claim first, buy the structure second, teach it to carry data third — the chapter\'s arc in one sentence.',
  },
]
