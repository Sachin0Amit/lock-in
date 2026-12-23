import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 — part B: insertion fixup   */
/*  priced on the register, the two rotation mini-witnesses, and the   */
/*  guarantee proof (black-height ≥ h/2 → n ≥ 2^bh − 1 → bh ≤          */
/*  lg(n+1) → h ≤ 2 lg(n+1)) with the witness check 9 ≥ 2³ − 1 = 7.    */
/*  Figure builders: alg52RecolorCascadeSvg, alg52WitnessGrowthSvg,    */
/*  alg52SingleRotationSvg, alg52DoubleRotationSvg,                    */
/*  alg52GuaranteeChartSvg.                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the insert-36 cascade alone: the three-node family
   (parent 41R, child 36R, uncle 8R, grandparent 23B) before and after
   the flip, the recolor arrow labeled, the root coda stamped.       */
function alg52RecolorCascadeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420" role="img" aria-label="The insert-36 recolor cascade in two frames. Before: the grandparent 23B is black, its children 8R and 41R are red, and the new node 36R hangs under 41R, so a red-red edge exists between 41R and 36R with the uncle 8R also red. After: parent 41 and uncle 8 have flipped to black and grandparent 23 has flipped to red and then been re-blacked as the root coda, while 36 stays red legally under the now-black 41. The arrow between the frames is labeled flip parent and uncle to black, flip grandparent to red, then the root re-black coda, and the bill reads 3 recolors, 0 rotations, with h 3 and bh 3: every root-to-NIL walk gains exactly one black." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INSERT-36 CASCADE — UNCLE RED, SO ONLY COLORS MOVE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the family: parent 41R · child 36R · uncle 8R · grandparent 23B — clause 4 fires, clause 5 never needs surgery</text>
  <text x="210" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">BEFORE — 36 arrives red under 41R</text>
  <line x1="210" y1="130" x2="120" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="210" y1="130" x2="300" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="300" y1="205" x2="255" y2="275" stroke="#94a3b8" stroke-width="1.4"/>
  <ellipse cx="278" cy="240" rx="62" ry="56" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="210" cy="130" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="210" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="120" cy="205" r="15" fill="#dc2626"/>
  <text x="120" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="300" cy="205" r="15" fill="#dc2626"/>
  <text x="300" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="255" cy="275" r="15" fill="#dc2626"/>
  <text x="255" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">36R</text>
  <text x="210" y="322" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">clause 4 violated: red parent 41R over red child 36R</text>
  <text x="210" y="340" text-anchor="middle" font-size="11.5" fill="#334155">uncle 8R is red too — the uncle-red law applies</text>
  <line x1="392" y1="210" x2="556" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="566,210 550,204 550,216" fill="#2563eb"/>
  <text x="475" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">flip parent + uncle to black</text>
  <text x="475" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">flip grandparent to red</text>
  <text x="475" y="232" text-anchor="middle" font-size="11.5" fill="#334155">then the coda: the root re-blacks itself</text>
  <text x="475" y="250" text-anchor="middle" font-size="11.5" fill="#334155">(clause 2 — one more recolor)</text>
  <text x="770" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">AFTER — clause 4 restored, clause 5 intact</text>
  <line x1="770" y1="130" x2="680" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="770" y1="130" x2="860" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="860" y1="205" x2="815" y2="275" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="770" cy="130" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="770" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="680" cy="205" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="680" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="860" cy="205" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="860" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">41B</text>
  <circle cx="815" cy="275" r="15" fill="#dc2626"/>
  <text x="815" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">36R</text>
  <rect x="628" y="312" width="80" height="26" rx="6" fill="#e2e8f0"/>
  <text x="668" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8: R→B</text>
  <rect x="718" y="312" width="84" height="26" rx="6" fill="#e2e8f0"/>
  <text x="760" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">41: R→B</text>
  <rect x="812" y="312" width="148" height="26" rx="6" fill="#e2e8f0"/>
  <text x="886" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">23: R→B (root coda)</text>
  <rect x="690" y="354" width="170" height="30" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="775" y="374" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">(3, 0) · h 3 · bh 3</text>
  <text x="500" y="408" text-anchor="middle" font-size="11.5" fill="#64748b">every root-to-NIL walk gains exactly one black — bh rises 2 → 3; BST order and clause 5 never needed a rotation</text>
</svg>`
}

/* Body figure — the witness tree's growth in three frames: after
   23+41+8, after the 36 cascade with its color flips stamped, and
   the final nine-key tree with every node's color.                 */
function alg52WitnessGrowthSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 430" role="img" aria-label="The witness tree's growth in three frames. Frame one, after inserts 23, 41 and 8: a black root 23B over two red children 8R and 41R, with black NIL sentinel squares drawn under every missing child, reading h 2 and bh 2. Frame two, after insert 36: the cascade has flipped 8 and 41 to black and the root coda has re-blacked 23 after its brief red turn, so the tree reads 23B with 8B and 41B, and the new red 36R hangs under 41B; the bill is 3 recolors, 0 rotations, h 3, bh 3. Frame three, the final tree after all nine keys: root 23B; left subtree 8B with red children 3R and 14R; right subtree 41R with black children 36B and 55B; and 55B with red children 47R and 61R — five red nodes, four black, h 4 levels, bh 3, with the in-order strip 3R 8B 14R 23B 36B 41R 47R 55B 61R printed beneath in each key's own color." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WITNESS GROWS — THREE FRAMES FROM THE REGISTER</text>
  <text x="530" y="46" text-anchor="middle" font-size="12" fill="#64748b">after 23 + 41 + 8 · after the 36 cascade · the final tree, all nine keys colored</text>
  <text x="175" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">after 23, 41, 8</text>
  <line x1="175" y1="150" x2="105" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="175" y1="150" x2="245" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="105" y1="220" x2="82" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="105" y1="220" x2="124" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="245" y1="220" x2="222" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="245" y1="220" x2="264" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="175" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="175" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="105" cy="220" r="14" fill="#dc2626"/>
  <text x="105" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="245" cy="220" r="14" fill="#dc2626"/>
  <text x="245" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <rect x="75" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="117" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="215" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="257" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="175" y="296" text-anchor="middle" font-size="11" fill="#64748b">the black squares are the NIL sentinels</text>
  <rect x="112" y="310" width="126" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="175" y="327" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">h 2 · bh 2 · (0, 0)</text>
  <text x="515" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">after 36 — cascade ×2 + root coda</text>
  <line x1="515" y1="150" x2="425" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="515" y1="150" x2="605" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="605" y1="220" x2="560" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="515" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="515" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="425" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="425" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="605" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="605" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41B</text>
  <circle cx="560" cy="290" r="14" fill="#dc2626"/>
  <text x="560" y="295" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">36R</text>
  <rect x="330" y="238" width="72" height="24" rx="6" fill="#e2e8f0"/>
  <text x="366" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">8: R→B</text>
  <rect x="648" y="238" width="76" height="24" rx="6" fill="#e2e8f0"/>
  <text x="686" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">41: R→B</text>
  <rect x="586" y="116" width="128" height="24" rx="6" fill="#e2e8f0"/>
  <text x="650" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">23: B→R→B (coda)</text>
  <rect x="438" y="330" width="154" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>
  <text x="515" y="347" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">(3, 0) · h 3 · bh 3</text>
  <text x="875" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">the final tree — all nine keys</text>
  <line x1="860" y1="150" x2="765" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="860" y1="150" x2="955" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="765" y1="220" x2="715" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="765" y1="220" x2="810" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="955" y1="220" x2="905" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="955" y1="220" x2="1000" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="1000" y1="290" x2="950" y2="355" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="1000" y1="290" x2="1040" y2="355" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="860" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="860" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="765" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="765" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="955" cy="220" r="14" fill="#dc2626"/>
  <text x="955" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="715" cy="290" r="13" fill="#dc2626"/>
  <text x="715" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3R</text>
  <circle cx="810" cy="290" r="13" fill="#dc2626"/>
  <text x="810" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">14R</text>
  <circle cx="905" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="905" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">36B</text>
  <circle cx="1000" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="1000" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">55B</text>
  <circle cx="950" cy="355" r="13" fill="#dc2626"/>
  <text x="950" y="359" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">47R</text>
  <circle cx="1040" cy="355" r="13" fill="#dc2626"/>
  <text x="1040" y="359" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">61R</text>
  <rect x="720" y="386" width="290" height="26" rx="6" fill="#e2e8f0"/>
  <text x="865" y="403" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">(6, 0) total · h 4 levels · bh 3 · 5 red / 4 black</text>
  <text x="875" y="424" text-anchor="middle" font-size="11.5" font-weight="700"><tspan fill="#dc2626">3R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">8B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">14R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">23B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">36B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">41R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">47R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">55B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">61R</tspan></text>
</svg>`
}

/* Body figure — the [10, 5, 1] straight-line case: before (red-red
   over a black NIL uncle), the recolor pair, the single right-
   rotation arc at 10, and the after tree 5B(1R, 10R).              */
function alg52SingleRotationSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 410" role="img" aria-label="The single-rotation mini-witness on inserts 10, 5 and 1. Before: root 10B with red left child 5R and 5R's red left child 1R, so a red-red edge runs from 5R to 1R while the uncle of 1 is the black NIL sentinel; the frame marks the straight-line shape, left child over left child. The middle lane stamps the same two recolors the cascade family uses, 5 to black and 10 to red, and draws one right-rotation arc at 10, labeled as the only structural move. After: 5B is the root with red children 1R and 10R, black sentinels under each, reading bh 2 and 2 levels, with the third insert's bill of 1 recolor and 1 rotation. The footer records that BST order survives the rotation because 1, then 5, then 10 is the in-order both before and after." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">MINI-WITNESS [10, 5, 1] — STRAIGHT LINE: ONE RIGHT ROTATION AT 10</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">per-insert ops (1, 0), (0, 0), (1, 1) — the third insert meets red parent 5R and a black NIL uncle</text>
  <text x="190" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">BEFORE — straight line: left over left</text>
  <line x1="190" y1="140" x2="120" y2="215" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="190" y1="140" x2="262" y2="180" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="120" y1="215" x2="88" y2="280" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="120" y1="215" x2="152" y2="255" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="88" y1="280" x2="66" y2="322" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="88" y1="280" x2="110" y2="322" stroke="#94a3b8" stroke-width="1.1"/>
  <ellipse cx="102" cy="248" rx="58" ry="58" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="190" cy="140" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="190" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="120" cy="215" r="14" fill="#dc2626"/>
  <text x="120" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="88" cy="280" r="13" fill="#dc2626"/>
  <text x="88" y="284" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <rect x="255" y="176" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="146" y="253" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="60" y="322" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="104" y="322" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="190" y="352" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">clause 4 violated: red parent 5R over red child 1R</text>
  <text x="190" y="370" text-anchor="middle" font-size="11.5" fill="#334155">the uncle is the NIL sentinel — black, so colors alone cannot repair this</text>
  <path d="M 132 172 Q 185 62 258 104" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>
  <polygon points="266,109 250,108 255,96" fill="#7c3aed"/>
  <text x="490" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">ONE right rotation at 10</text>
  <text x="490" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">the arc: 5 rises over 10 and takes the root</text>
  <rect x="392" y="164" width="196" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="490" y="181" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">recolor 5: R→B</text>
  <rect x="392" y="196" width="196" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="490" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">recolor 10: B→R</text>
  <text x="490" y="248" text-anchor="middle" font-size="11.5" fill="#334155">colors first, then the lift —</text>
  <text x="490" y="266" text-anchor="middle" font-size="11.5" fill="#334155">structure moves exactly once, the tallies never notice</text>
  <text x="800" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">AFTER — root 5B, children 1R and 10R</text>
  <line x1="800" y1="150" x2="720" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="800" y1="150" x2="880" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="720" y1="220" x2="698" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="720" y1="220" x2="740" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="880" y1="220" x2="858" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="880" y1="220" x2="902" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="800" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="800" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5B</text>
  <circle cx="720" cy="220" r="14" fill="#dc2626"/>
  <text x="720" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="880" cy="220" r="14" fill="#dc2626"/>
  <text x="880" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10R</text>
  <rect x="692" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="734" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="852" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="896" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="698" y="300" width="204" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="800" y="317" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">in-order: 1R · 5B · 10R</text>
  <rect x="698" y="334" width="204" height="26" rx="6" fill="#e2e8f0"/>
  <text x="800" y="351" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">bh 2 · 2 levels · bill (1, 1)</text>
  <text x="500" y="392" text-anchor="middle" font-size="11.5" fill="#64748b">BST order survives the rotation: 1 &lt; 5 &lt; 10 — the in-order walk reads the same before and after</text>
</svg>`
}

/* Body figure — the [10, 1, 5] zigzag case in three frames: the
   zigzag violation, the left pre-rotation at 1, the same two
   recolors, and the right rotation at 10 into the final tree.      */
function alg52DoubleRotationSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 430" role="img" aria-label="The double-rotation mini-witness on inserts 10, 1 and 5, drawn in three frames. Frame A: root 10B with red left child 1R and 1R's red right child 5R — a zigzag, with the uncle of 5 the black NIL sentinel, so clause 4 is violated and colors alone cannot repair it. The first arrow performs one left rotation at 1, lifting 5 into 1's place. Frame B: the straight-line shape, root 10B with red left child 5R and 5R's red left child 1R, where the same two recolors as the straight-line witness fire, 5 to black and 10 to red. The second arrow performs one right rotation at 10. Frame C: the final tree 5B with red children 1R and 10R, bh 2 and 2 levels, identical in-order to the single-rotation witness — the third insert's bill is 1 recolor and 2 rotations, and the footer prices the cap: no insertion ever needs more than two rotations." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">MINI-WITNESS [10, 1, 5] — ZIGZAG: LEFT AT 1, THEN RIGHT AT 10</text>
  <text x="530" y="46" text-anchor="middle" font-size="12" fill="#64748b">per-insert ops (1, 0), (0, 0), (1, 2) — the two-rotation family, plus the same two recolors</text>
  <text x="160" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">A — zigzag: 5 hangs right of 1R</text>
  <line x1="160" y1="150" x2="105" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="160" y1="150" x2="232" y2="190" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="105" y1="225" x2="152" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="105" y1="225" x2="78" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <ellipse cx="128" cy="258" rx="50" ry="56" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="160" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="160" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="105" cy="225" r="14" fill="#dc2626"/>
  <text x="105" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="152" cy="290" r="13" fill="#dc2626"/>
  <text x="152" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5R</text>
  <rect x="226" y="186" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="72" y="260" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="160" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">red parent 1R, black NIL uncle,</text>
  <text x="160" y="352" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">child on the wrong side — the zigzag</text>
  <line x1="298" y1="210" x2="398" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="408,210 392,204 392,216" fill="#2563eb"/>
  <text x="353" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">FIRST: one LEFT</text>
  <text x="353" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">rotation at 1</text>
  <text x="535" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">B — straight now: left over left</text>
  <line x1="535" y1="150" x2="465" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="535" y1="150" x2="607" y2="190" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="465" y1="225" x2="425" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="465" y1="225" x2="512" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="535" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="535" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="465" cy="225" r="14" fill="#dc2626"/>
  <text x="465" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="425" cy="290" r="13" fill="#dc2626"/>
  <text x="425" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <rect x="601" y="186" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="506" y="260" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="562" y="240" width="124" height="24" rx="6" fill="#e2e8f0"/>
  <text x="624" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">recolor 5: R→B</text>
  <rect x="562" y="270" width="124" height="24" rx="6" fill="#e2e8f0"/>
  <text x="624" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">recolor 10: B→R</text>
  <text x="535" y="334" text-anchor="middle" font-size="11.5" fill="#334155">the same two recolors as the</text>
  <text x="535" y="352" text-anchor="middle" font-size="11.5" fill="#334155">straight-line case fire here</text>
  <line x1="668" y1="210" x2="768" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="778,210 762,204 762,216" fill="#2563eb"/>
  <text x="723" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">THEN: one RIGHT</text>
  <text x="723" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">rotation at 10</text>
  <text x="910" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">C — the final tree</text>
  <line x1="910" y1="150" x2="830" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="910" y1="150" x2="990" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="830" y1="225" x2="808" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="225" x2="850" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="990" y1="225" x2="968" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="990" y1="225" x2="1010" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="910" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="910" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5B</text>
  <circle cx="830" cy="225" r="14" fill="#dc2626"/>
  <text x="830" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="990" cy="225" r="14" fill="#dc2626"/>
  <text x="990" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10R</text>
  <rect x="802" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="844" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="962" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="1004" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="800" y="296" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="910" y="313" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">in-order: 1R · 5B · 10R</text>
  <rect x="800" y="330" width="220" height="26" rx="6" fill="#e2e8f0"/>
  <text x="910" y="347" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">bh 2 · 2 levels · bill (1, 2)</text>
  <text x="910" y="382" text-anchor="middle" font-size="11.5" fill="#334155">same final tree as [10, 5, 1] — the rotations converge</text>
  <text x="530" y="412" text-anchor="middle" font-size="11.5" fill="#64748b">the cap, priced: no insertion ever needs more than two rotations — one to straighten a zigzag, one to finish</text>
</svg>`
}

/* Body figure — the guarantee chart: the ceiling 2 lg(n+1) against
   the perfect floor ceil lg(n+1) at n = 7, 15, 1023, 1 000 000,
   paired bars on one honest axis.                                  */
function alg52GuaranteeChartSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" role="img" aria-label="The guarantee chart: paired bars comparing the red-black ceiling 2 lg of n plus 1 against the perfect-BST floor, the ceiling of lg of n plus 1, at n equals 7, 15, 1023 and 1,000,000. The blue ceiling bars read 6, 8, 20 and 39.86; the green floor bars read 3, 4, 10 and 20. At every power of two the ratio is exactly two, so the guarantee never exceeds double the perfect shape. The annotation stamps the exact million-key arithmetic: lg 1000001 = 19.931568, doubled = 39.863137, hence at most 39 edges per hunt, where the chain disease paid 999,999." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CEILING VS THE PERFECT FLOOR — 2 lg(n+1) NEVER DOUBLES PAST IT</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">blue bars: the red-black ceiling 2 lg(n+1) · green bars: the perfect-BST floor ceil lg(n+1)</text>
  <rect x="100" y="58" width="14" height="14" fill="#2563eb"/>
  <text x="122" y="70" font-size="11.5" fill="#334155">ceiling 2 lg(n+1)</text>
  <rect x="100" y="82" width="14" height="14" fill="#059669"/>
  <text x="122" y="94" font-size="11.5" fill="#334155">perfect floor ceil lg(n+1)</text>
  <line x1="90" y1="320" x2="950" y2="320" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="240" x2="950" y2="240" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="160" x2="950" y2="160" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="80" x2="950" y2="80" stroke="#e2e8f0" stroke-width="1"/>
  <text x="82" y="324" text-anchor="end" font-size="11" fill="#94a3b8">10</text>
  <text x="82" y="244" text-anchor="end" font-size="11" fill="#94a3b8">20</text>
  <text x="82" y="164" text-anchor="end" font-size="11" fill="#94a3b8">30</text>
  <text x="82" y="84" text-anchor="end" font-size="11" fill="#94a3b8">40</text>
  <rect x="182" y="352" width="46" height="48" fill="#2563eb"/>
  <rect x="232" y="376" width="46" height="24" fill="#059669"/>
  <text x="205" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">6</text>
  <text x="255" y="368" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">3</text>
  <rect x="382" y="336" width="46" height="64" fill="#2563eb"/>
  <rect x="432" y="368" width="46" height="32" fill="#059669"/>
  <text x="405" y="328" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">8</text>
  <text x="455" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">4</text>
  <rect x="582" y="240" width="46" height="160" fill="#2563eb"/>
  <rect x="632" y="320" width="46" height="80" fill="#059669"/>
  <text x="605" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">20</text>
  <text x="655" y="312" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">10</text>
  <rect x="782" y="81" width="46" height="319" fill="#2563eb"/>
  <rect x="832" y="240" width="46" height="160" fill="#059669"/>
  <text x="805" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">39.86</text>
  <text x="855" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">20</text>
  <line x1="90" y1="400" x2="950" y2="400" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="230" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 7</text>
  <text x="430" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 15</text>
  <text x="630" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 1023</text>
  <text x="830" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 1 000 000</text>
  <text x="500" y="446" text-anchor="middle" font-size="11.5" fill="#334155">at n = 1 000 000: lg 1000001 = 19.931568, 2 × = 39.863137 → 39 edges max — the chain disease paid 999 999</text>
  <text x="500" y="464" text-anchor="middle" font-size="11" fill="#64748b">the ratio ceiling / floor stays exactly 2 at every power of two — the guarantee never exceeds double the perfect shape</text>
</svg>`
}

export const blocks52b: Block[] = [
  {
    kind: 'heading',
    text: 'Fixup priced: cascades, rotations, and the proof',
  },
  {
    kind: 'para',
    text: 'Every insertion is three moves. First the ordinary BST walk finds the new node\'s parent — colors play no role in the descent. Second, the newcomer is painted red on arrival, and the reason is worth pausing on: painting it black would add a black to its own walks and to nobody else\'s, breaking clause 5\'s fresh tallies instantly, while red changes no tally at all — red is the only color that can enter the tree for free. Third comes the fixup loop, whose invariant is worth stating precisely: at every instant exactly one clause is potentially broken, clause 4, and only along the single edge between the tracked node and its parent; clauses 1, 2, 3 and 5 are untouched by construction. Each loop iteration either eliminates the violation outright or pushes it two levels up the tree, and the coda — re-black the root if the climb ever reaches it — is a hard stop. Termination is structural, not hopeful.',
  },
  {
    kind: 'para',
    text: 'The loop reads exactly one piece of the world before it acts: the color of the tracked node\'s uncle, the grandparent\'s other child. If the parent is black, nothing is broken and the loop never starts — the six quiet rows of the census. If the parent is red and the uncle is red too, the repair is pure color: parent and uncle flip to black, grandparent flips to red, and the violation — if any survives — now sits two levels higher, where the same law applies again. If the parent is red but the uncle is black, no recolor can work, and the law turns structural: the shape of the violation, straight line or zigzag, decides whether one rotation or two will finish the job. Three shapes, three bills — the complete case law of insertion:',
  },
  {
    kind: 'list',
    items: [
      'Uncle red → the recolor cascade: parent and uncle flip to black, grandparent flips to red, the violation climbs two levels and may repeat; the root re-black coda ends every climb. Witness lines: insert 36 bills (3, 0) and insert 47 bills (2, 0).',
      'Uncle black, straight line → one rotation: recolor the parent to black and the grandparent to red — the same two flips the cascade uses — then rotate the grandparent once toward the child. Witness: [10, 5, 1], whose third insert bills (1, 1).',
      'Uncle black, zigzag → two rotations: one pre-rotation at the parent straightens the zigzag into a line, the same two recolors fire, and one rotation at the grandparent finishes. Witness: [10, 1, 5], whose third insert bills (1, 2).',
    ],
  },
  {
    kind: 'para',
    text: 'Walk the expensive lines of the census now, starting with insert 36. The BST descent goes right at 23 and left at 41, hanging the newcomer 36R under 41R — two comparisons, no color opinion. The audit finds the family: parent 41R red, uncle 8R red, grandparent 23B black. The uncle-red law fires: 41 and 8 flip to black (two recolors) and 23 flips to red — the red-red edge is gone because 36 now sits under a black parent. Then the coda: the grandparent that just turned red is the root, clause 2 demands a black root, and one more recolor re-blacks it. The census line reads 36 → (3, 0): three flips, zero rotations, h rising to 3 and bh rising to 3.',
  },
  {
    kind: 'para',
    text: 'What the cascade did to clause 5 deserves its own sentence, because it is the whole point of the move. Before the insert, every root-to-NIL walk carried two blacks — the root\'s and the sentinel\'s. After it, every walk carries three: 23B → 8B → NIL, 23B → 41B → 36R → NIL, 23B → 41B → NIL, all three tallying identically. The cascade raised the entire black skeleton by one level in a single move, every walk gained the same black, clause 5 was preserved throughout, and not one pointer moved. That is what "pure recolor" means mechanically: the currency grew, the structure did not.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2. The insert-36 cascade alone: the three-node family (parent 41R, child 36R, uncle 8R, grandparent 23B) before and after the flip, the arrow labeled with the two black flips and the grandparent red, the root re-black coda stamped, bill (3, 0) boxed.',
    svg: alg52RecolorCascadeSvg(),
  },
  {
    kind: 'para',
    text: 'Read Figure 2 as the cascade\'s anatomy lesson. The dashed ring in the before-frame marks the only broken clause — the red-red edge from 41R to 36R — and the uncle\'s redness is what licenses the color-only repair. The after-frame shows why the newcomer 36 stays red legally: its parent is now the black 41B, so clause 4 holds without touching the child at all. The three stamp chips name the flips in order, 8: R→B, 41: R→B, and 23: R→B as the root coda, and the bill chip totals them the way the engine counts — individually, three recolors, not "a cascade" as one opaque event. The arrow between frames carries the honest headline: only colors moved.',
  },
  {
    kind: 'para',
    text: 'Insert 47 runs the same law one level higher. The descent goes right at 23, right at 41, left at 55, hanging 47R under 55R — and the family reads parent 55R red, uncle 36R red (36 has been red since its own insert, never recolored since), grandparent 41B black. The uncle-red cascade fires once: 55 flips to black, 36 flips to black, 41 flips to red — two recolors — and the climb stops immediately, because 41\'s new parent is the black root 23B. The census line reads 47 → (2, 0), h rising to 4 while bh stays 3. Notice the contrast with insert 36: there the cascade grew the black skeleton, here it merely moved blackness around — 36 gained a black, 41 lost one, and every walk through the right subtree still tallies exactly three. Height grew inside the contract because a key landed deep; the currency did not need to.',
  },
  {
    kind: 'para',
    text: 'Assemble the whole run — the register 23, 41, 8, 36, 55, 3, 47, 61, 14, landed in that order — and the final tree is this, by parents: root 23B; left subtree 8B with children 3R (left) and 14R (right); right subtree 41R with children 36B (left) and 55B (right); and 55B\'s children 47R (left) and 61R (right). Five red nodes, four black; bh 3; height 4 levels, 3 edges; in-order 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R. Draw it once by hand from the parent list and check the tallies yourself: 23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL, and 23B → 41R → 55B → 47R → NIL each collect exactly three blacks, sentinel included.',
  },
  {
    kind: 'figure',
    caption: 'Figure 3. The witness tree\'s growth in three frames: after 23, 41, 8 (black root, two red children, the NIL sentinels drawn); after 36 (the cascade\'s flips stamped R→B with the root\'s B→R→B coda); and the final nine-key tree with every node\'s color, the in-order strip 3R 8B 14R 23B 36B 41R 47R 55B 61R printed beneath in each key\'s own color.',
    svg: alg52WitnessGrowthSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 3 tells the register\'s story at a glance. Frame one is the quiet after 23, 41 and 8: a black root over two red children, sentinels drawn, h 2 and bh 2 — the shape clause 4 is happiest with. Frame two catches the cascade mid-invoice: the tree after 36 with its flips stamped, 8 and 41 darkened, 23 shown as B→R→B to honor the root\'s brief red turn, and the bill (3, 0) with h 3 and bh 3. Frame three is the finished nine-key tree, every color in place, with the totals chip reading (6, 0) · h 4 levels · bh 3 · 5 red / 4 black. The in-order strip beneath frame three is the pinned final state, each key in its own color — the exercise ladder will make you reproduce both the shape and the strip from memory.',
  },
  {
    kind: 'para',
    text: 'Now the structural half of the law, and the honest reason rotations exist at all. With a black uncle, no pure recolor can work: paint the red parent black and its own walk gains a black that the walks through the black uncle\'s side never match — clause 5 breaks at the grandparent the moment clause 4 is repaired. The fix must therefore move structure, and the rotation is exactly that move: a strictly local re-parenting of two nodes and one subtree, constant time, which swings the black-uncle side so that the tallies rebalance. Two properties make rotations safe. They preserve BST order exactly — the in-order walk reads the same before and after, only the pointers change — and they restore clause 5 in one stroke, because the subtree that was too heavy by one black is slid underneath the new root where the recolored parent\'s black can cover it. Insertion never needs more than two: one to straighten a zigzag into a line, one to finish.',
  },
  {
    kind: 'para',
    text: 'The straight-line case first, on mini-witness [10, 5, 1]. Insert 10 arrives as root and pays the familiar coda: (1, 0). Insert 5 lands as the red left child of the black root: (0, 0). Insert 1 walks left at 10, left at 5, and hangs as 5R\'s left child — red parent 5R, uncle the black NIL sentinel, child aligned with its parent: the straight line. The law fires: recolor 5 to black, recolor 10 to red — the same two flips the cascade family uses — and then ONE right rotation at 10 lifts 5 into the root\'s place, dropping 10 to the red right child. The census line reads (1, 1): one recolor pair plus one rotation. The final tree is 5B with red children 1R and 10R — in-order 1R, 5B, 10R — with bh 2 and 2 levels, every walk through it tallying the root\'s black plus the sentinel\'s.',
  },
  {
    kind: 'figure',
    caption: 'Figure 4. The [10, 5, 1] straight-line case: before (red parent 5R over red child 1R, black NIL uncle, sentinels drawn), the recolor pair stamped, the single right-rotation arc at 10 drawn as the only structural move, and the after tree 5B with red children 1R and 10R — bill (1, 1).',
    svg: alg52SingleRotationSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 4 rewards a slow read of its middle lane, because the order of operations is the whole craft. The recolor chips come first — 5: R→B, 10: B→R — and only then does the violet arc swing 5 over 10. The sequence matters: recoloring first puts a black where the rotation will leave it, so the rotation lands with clause 5 already balanced and clause 4 already repaired. The footer carries the property that makes the whole maneuver legal: BST order survives, because 1 is smaller than 5 is smaller than 10 and the in-order walk reads 1, 5, 10 in both frames. The rotation changed parents, not order — that is the definition of the move.',
  },
  {
    kind: 'para',
    text: 'The zigzag case second, on mini-witness [10, 1, 5]. The first two inserts are the register\'s twins again: 10 root with its (1, 0) coda, 1 red left child with (0, 0). Insert 5 walks left at 10, then right at 1 — and hangs as 1R\'s right child: red parent, black NIL uncle, child on the wrong side. The zigzag law fires in two beats. Beat one: ONE left rotation at 1 lifts 5 into 1\'s place and drops 1 to 5\'s left child — the violation is now a straight line, the same shape Figure 4 started from. Beat two: the same two recolors — 5 to black, 10 to red — and ONE right rotation at 10 finishes exactly as before. The census line reads (1, 2): one recolor pair, two rotations. The final tree is identical in-order to the straight-line witness, 1R, 5B, 10R with root 5B, bh 2, 2 levels — two different insertion stories, one converged destination.',
  },
  {
    kind: 'figure',
    caption: 'Figure 5. The [10, 1, 5] zigzag case in three frames: the zigzag violation, the one left rotation at 1 that straightens it, the same two recolors stamped on frame B, and the one right rotation at 10 into the final tree 1R · 5B · 10R — identical to the straight-line witness, bill (1, 2).',
    svg: alg52DoubleRotationSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 5\'s three frames are the case law\'s two-rotation family laid end to end, and the frame captions are the law itself: A shows the zigzag with its red-red ring, the first arrow performs the left pre-rotation at 1, frame B shows the straightened line with the recolor pair stamped, the second arrow performs the right rotation at 10, and frame C shows the converged final tree. The footer states the cap the whole seat has been circling: no insertion ever needs more than two rotations. That cap is the guarantee\'s fine print and the reason engineers trust the structure — structural work per insertion is constant, forever, no matter how large the tree grows.',
  },
  {
    kind: 'para',
    text: 'Price the asymmetry honestly before the proof. Rotations: at most two per insert, constant structural work, forever. Recolors: the cascade can climb the whole tree — each uncle-red round moves the violation two levels up, so a run of red uncles pays two flips per level, O(lg n) flips in the worst case. The main witness showed the cascade mode (six flips, zero rotations across nine inserts); the mini-witnesses showed the structural mode (one rotation, or two, exactly when an uncle is black). Real libraries choose red-black largely because of this asymmetry: color flips are cheap, cache-friendly writes, while the expensive thing — restructuring — is bounded and rare. The cure is priced to be paid mostly in paint.',
  },
  {
    kind: 'para',
    text: 'Everything is now on the table for the seat\'s spine: the four-step proof of the guarantee. The cast is small and each clause has already done its work. Clause 5 makes the black tally one number, the black-height bh — the currency. Clauses 2, 3 and 4 blacken both endpoints of every walk and forbid adjacent reds — the halving. Clause 5 plus induction on the blacks gives the doubling floor — the population count. The logarithm and the chain are algebra. What follows is the derivation block exactly as the exam bench prices it, each step a full sentence with the witness numbers stamped beside it.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 1. The guarantee: h ≤ 2 lg(n+1), in four priced steps',
    statement: 'Chain two inequalities — the walk-level halving (blacks at least half of every walk) and the tree-level doubling floor (n at least 2 to the bh minus 1) — and the logarithm finishes the job.',
    steps: [
      {
        label: 'Step 1 — blacks ≥ half the walk',
        formula: 'bh \\ge h/2',
        explanation: 'Walk any root-to-NIL path: clause 4 forbids two reds in a row and clauses 2–3 blacken both endpoints, so reds never outnumber blacks along the walk and the black tally bh is at least half its length — the witness reads bh 3 ≥ h/2 = 2, with the deepest walk 23B → 41R → 55B → 47R → NIL alternating black and red all the way down.',
      },
      {
        label: 'Step 2 — the doubling floor',
        formula: 'n \\ge 2^{bh} - 1',
        explanation: 'Climb from a sentinel toward the root: each black added to the tally at least doubles the internal population gathered above it, because the black node contributes itself and joins two child walks that each carry one fewer black — the induction closes at 2 to the bh minus 1 internal nodes. Read on the witness: bh 3 floors n at 2³ − 1 = 7, and the tree carries 9 ≥ 7 — the check closes honestly, two nodes of slack.',
      },
      {
        label: 'Step 3 — take the logarithm',
        formula: 'bh \\le \\lg(n+1)',
        explanation: 'Algebra on step 2: n ≥ 2 to the bh minus 1 rearranges to n + 1 ≥ 2 to the bh, and the logarithm is monotone, so bh ≤ lg(n+1) — the witness reads 3 ≤ lg 10 ≈ 3.32, the currency bounded by the population it lives in.',
      },
      {
        label: 'Step 4 — chain the two',
        formula: 'h \\le 2\\,bh \\le 2\\,\\lg(n+1)',
        explanation: 'Multiply the ends: step 1 gives h ≤ 2·bh and step 3 gives bh ≤ lg(n+1), so h ≤ 2 lg(n+1) — the guarantee, and the answer to seat 5.1\'s chain disease; the witness reads h 4 ≤ 2 × 3.32 = 6.64, inside the ceiling with two levels of headroom.',
      },
    ],
    result: 'A red-black tree of n keys never exceeds 2 lg(n+1) levels: 6 at n = 7 against a perfect floor of 3; 8 at n = 15 against 4; 20 at n = 1023 against 10; 39.863137 at n = 1,000,000 — 39 edges — against 20. The witness carries 9 nodes ≥ 2³ − 1 = 7 — honest, with slack.',
  },
  {
    kind: 'formula',
    name: 'The red-black height guarantee',
    latex: 'h \\le 2\\,\\lg(n+1)',
    note: 'the chain disease capped: any red-black tree of n keys stands at most 2 lg(n+1) levels tall — 39 edges at n = 1,000,000, against the chain\'s 999,999.',
  },
  {
    kind: 'formula',
    name: 'The doubling floor',
    latex: 'n \\ge 2^{bh} - 1',
    note: 'a tree whose walks carry bh blacks holds at least 2 to the bh minus 1 keys — the step that turns clause 5 into a population count.',
  },
  {
    kind: 'para',
    text: 'Put the ceiling next to the floor it must never double past, and the guarantee table writes itself. At n = 7 the ceiling 2 lg 8 reads 6 while the perfect-BST floor ceil lg 8 reads 3 — exactly double, and the floor is only reachable by a tree that is perfect, seven keys in three flawless levels. At n = 15 the pair is 8 against 4; at n = 1023 it is 20 against 10; at n = 1,000,000 the exact arithmetic reads lg 1000001 = 19.931568, doubled to 39.863137, so 39 edges buy any hunt in a million-key tree — where the chain disease paid 999,999 edges at the same size. At every power of two the ratio is exactly 2: the guarantee never exceeds double the perfect shape. That is the honest shape of the contract — not perfection, but perfection\'s price times two, collected in full.',
  },
  {
    kind: 'table',
    head: ['n', 'ceiling 2 lg(n+1)', 'perfect floor ceil lg(n+1)', 'what the pair teaches'],
    rows: [
      ['7', '6', '3', 'exactly double — and the floor needs a perfect tree to reach'],
      ['15', '8', '4', 'one power of two moves both numbers; the ratio never moves'],
      ['1023', '20', '10', 'ten levels of perfect shape, twenty of guaranteed red-black shape'],
      ['1 000 000', '39.86 → 39 edges', '20', 'lg 1000001 = 19.931568, 2 × = 39.863137 — the chain paid 999 999'],
    ],
  },
  {
    kind: 'figure',
    caption: 'Figure 6. The ceiling 2 lg(n+1) against the perfect floor ceil lg(n+1) at n = 7, 15, 1023 and 1,000,000: paired bars 6/3, 8/4, 20/10 and 39.86/20 — the ceiling never exceeds double the perfect shape, and the million-key row prices the exact arithmetic.',
    svg: alg52GuaranteeChartSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 6 draws the contract at four scales, and the reading discipline is the same as any honest chart in this book: compare the pair, then check the ratio. The blue ceiling bars grow 6, 8, 20, 39.86 while the green floor bars grow 3, 4, 10, 20 — both double per power of two, and the gap between them is never more than the doubling the proof allows. The tallest pair carries the seat\'s emotional payload: a million keys inside thirty-nine edges, with the exact arithmetic — 19.931568 doubled to 39.863137 — stamped in the annotation strip, and the chain disease\'s 999,999 printed beside it as the counterfactual. What the chart cannot show, the derivation already did: the ceiling is a proof, not an observation.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The guarantee, boxed',
    text: 'Any red-black tree keeping all five clauses on n keys stands at most 2 lg(n+1) levels tall — h ≤ 2·bh chained with bh ≤ lg(n+1). At n = 1,000,000 that is 2 × 19.931568 = 39.863137, so 39 edges buy any hunt; the chain disease paid 999,999 at the same size. The witness sits at h 4 inside its ceiling of 6.64 at n = 9, and the guarantee never exceeds double the perfect floor at any size the table checks.',
  },
  {
    kind: 'para',
    text: 'Part C turns the seat from reading into recall. The exercise ladder drills the three skills the bench actually prices: reading a colored tree against the five clauses and counting blacks on walks; tracing the two mini-witnesses and classifying fixup cases by the uncle\'s color and the shape of the violation; and re-walking the four-step proof until each clause\'s contribution is a sentence you own rather than a line you recognize. The quiz then checks the whole seat in five questions — census, black-height, cascade, rotation cap, and the bound itself. Every number in the drills is one the register already printed; the only new work is making your hand produce them cold.',
  },
]
