import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 — part C: the heapsort      */
/*  cross-reference (structure belongs to the data-structures book;    */
/*  the sift census is OURS), the guarantee-vs-gamble close, the       */
/*  5-item quiz (key [2, 0, 4, 2, 3]) and the 12-exercise ladder       */
/*  with two solution-strip figures.                                   */
/*  Figure builders: alg42HeapSiftSvg (build-heap census, 14 boxed),   */
/*  alg42MergeStripSvg + alg42LomutoStripSvg (solution strips).        */
/* ------------------------------------------------------------------ */

/* Body figure — the build-heap sift census on the ten-key witness
   [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]: the array drawn as a tree, the
   five sift bills stamped beside the sifted nodes, total 14 boxed. */
function alg42HeapSiftSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The build-heap sift census on the ten-key witness four one three two sixteen nine ten fourteen eight seven. The array is drawn as a tree: node a1 holds 4, a2 holds 1, a3 holds 3, a4 holds 2, a5 holds 16, a6 holds 9, a7 holds 10, a8 holds 14, a9 holds 8, a10 holds 7. Sifting from node a5 down to a1 bills 1, 2, 2, 3 and 6 comparisons respectively, and the total 14 is boxed. The general ceiling is 2 n comparisons, twenty here. The bill is ours, engine-computed on this witness." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BUILD-HEAP SIFT CENSUS — TEN KEYS, FOURTEEN COMPARISONS</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">witness [4, 1, 3, 2, 16, 9, 10, 14, 8, 7] · sift from the last parent a5 down to the root a1</text>
  <line x1="500" y1="122" x2="350" y2="170" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="500" y1="122" x2="650" y2="170" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="192" x2="270" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="192" x2="430" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="650" y1="192" x2="570" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="650" y1="192" x2="730" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="270" y1="262" x2="210" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="270" y1="262" x2="330" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="430" y1="262" x2="470" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <circle cx="500" cy="100" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="500" y="105" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">4</text>
  <text x="472" y="96" text-anchor="end" font-size="11" fill="#64748b">a1</text>
  <rect x="528" y="90" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="554" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s5 · 6</text>
  <circle cx="350" cy="170" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <text x="322" y="166" text-anchor="end" font-size="11" fill="#64748b">a2</text>
  <rect x="378" y="160" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="404" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s4 · 3</text>
  <circle cx="650" cy="170" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="650" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <text x="622" y="166" text-anchor="end" font-size="11" fill="#64748b">a3</text>
  <rect x="678" y="160" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="704" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s3 · 2</text>
  <circle cx="270" cy="240" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="270" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <text x="242" y="236" text-anchor="end" font-size="11" fill="#64748b">a4</text>
  <rect x="298" y="230" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="324" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s2 · 2</text>
  <circle cx="430" cy="240" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="430" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">16</text>
  <text x="402" y="236" text-anchor="end" font-size="11" fill="#64748b">a5</text>
  <rect x="458" y="230" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="484" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s1 · 1</text>
  <circle cx="570" cy="240" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="570" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">9</text>
  <text x="542" y="236" text-anchor="end" font-size="11" fill="#64748b">a6</text>
  <circle cx="730" cy="240" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="730" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">10</text>
  <text x="702" y="236" text-anchor="end" font-size="11" fill="#64748b">a7</text>
  <circle cx="210" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="210" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">14</text>
  <text x="182" y="306" text-anchor="end" font-size="11" fill="#64748b">a8</text>
  <circle cx="330" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="330" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
  <text x="302" y="306" text-anchor="end" font-size="11" fill="#64748b">a9</text>
  <circle cx="470" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="470" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
  <text x="442" y="306" text-anchor="end" font-size="11" fill="#64748b">a10</text>
  <text x="560" y="140" font-size="11" fill="#64748b">a sift of one level bills 1–2:</text>
  <text x="560" y="156" font-size="11" fill="#64748b">pick the larger child, compare, sink</text>
  <rect x="800" y="86" width="176" height="150" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="812" y="106" font-size="11.5" font-weight="700" fill="#334155">s1 · sift at a5 (16): 1</text>
  <text x="812" y="128" font-size="11.5" font-weight="700" fill="#334155">s2 · sift at a4 (2): 2</text>
  <text x="812" y="150" font-size="11.5" font-weight="700" fill="#334155">s3 · sift at a3 (3): 2</text>
  <text x="812" y="172" font-size="11.5" font-weight="700" fill="#334155">s4 · sift at a2 (1): 3</text>
  <text x="812" y="194" font-size="11.5" font-weight="700" fill="#334155">s5 · sift at a1 (4): 6</text>
  <text x="812" y="220" font-size="10.8" fill="#64748b">parents a6…a10 are the only</text>
  <text x="812" y="232" font-size="10.8" fill="#64748b">nodes that own children</text>
  <rect x="800" y="252" width="176" height="46" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="888" y="272" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">1 + 2 + 2 + 3 + 6 = 14</text>
  <text x="888" y="290" text-anchor="middle" font-size="11.5" fill="#334155">the build bill, boxed</text>
  <text x="60" y="368" font-size="12.5" font-weight="700" fill="#7c3aed">what each sift pays for:</text>
  <text x="60" y="386" font-size="12" fill="#334155">every level of descent costs a larger-child pick</text>
  <text x="60" y="404" font-size="12" fill="#334155">(1 comparison for two children, 1 for one)</text>
  <text x="60" y="422" font-size="12" fill="#334155">plus one node-versus-child comparison</text>
  <text x="560" y="384" text-anchor="middle" font-size="12" fill="#64748b">the sifted heap reads [16, 14, 10, 8, 7, 9, 3, 2, 4, 1] — every parent now dominates its children —</text>
  <text x="560" y="402" text-anchor="middle" font-size="12" fill="#64748b">and 14 sits well under the general ceiling 2n = 20 for this witness; the bill is OURS, engine-computed,</text>
  <text x="560" y="420" text-anchor="middle" font-size="12" fill="#64748b">never a borrowed figure — the structure belongs to the data-structures book, the arithmetic is ours</text>
</svg>`
}

/* Solution figure — the merge walk strip: two sorted runs, one pass,
   tick marks at each comparison, the free ride for the survivor. */
function alg42MergeStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="Solution strip: merging the sorted runs two five and one eight in one pass. Tick one compares two with one and emits one. Tick two compares two with eight and emits two. Tick three compares five with eight and emits five. The remaining eight rides free. Output one two five eight, three comparisons total." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">SOLUTION STRIP — MERGING [2, 5] AND [1, 8] IN ONE PASS</text>
  <text x="500" y="44" text-anchor="middle" font-size="11.5" fill="#64748b">tick by tick: three comparisons, then the survivor rides free</text>
  <line x1="165" y1="154" x2="165" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="165" y1="98" x2="225" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="225" y1="98" x2="285" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="225" y1="154" x2="345" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="100" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">run L</text>
  <rect x="140" y="64" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="165" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <rect x="200" y="64" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="225" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5</text>
  <text x="100" y="142" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">run R</text>
  <rect x="140" y="120" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="165" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="200" y="120" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="225" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">8</text>
  <text x="100" y="212" text-anchor="end" font-size="11.5" font-weight="700" fill="#059669">merged</text>
  <rect x="140" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="165" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="200" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="225" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <rect x="260" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5</text>
  <rect x="320" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="345" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
  <line x1="195" y1="228" x2="195" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="195" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 1</text>
  <line x1="255" y1="228" x2="255" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="255" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 2</text>
  <line x1="315" y1="228" x2="315" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="315" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 3</text>
  <rect x="560" y="64" width="400" height="130" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="576" y="90" font-size="11.5" font-weight="700" fill="#2563eb">tick 1 · compare 2 vs 1 → emit 1</text>
  <text x="576" y="118" font-size="11.5" font-weight="700" fill="#2563eb">tick 2 · compare 2 vs 8 → emit 2</text>
  <text x="576" y="146" font-size="11.5" font-weight="700" fill="#2563eb">tick 3 · compare 5 vs 8 → emit 5</text>
  <text x="576" y="176" font-size="11.5" font-weight="700" fill="#64748b">run L empty → 8 appended free</text>
  <rect x="560" y="206" width="400" height="40" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="760" y="231" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">3 comparisons — the 2 + 2 merge at its ceiling, as on the witness</text>
</svg>`
}

/* Solution figure — the Lomuto partition walk strip: five keys, one
   pivot, four scan ticks, the seam swap, the bill 4. */
function alg42LomutoStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="Solution strip: Lomuto partition of three six one seven two with pivot two. Tick one scans three, bigger, stays. Tick two scans six, bigger, stays. Tick three scans one, at most the pivot, joins the small side with a swap. Tick four scans seven, bigger, stays. The pivot swaps into the seam and lands at rank two: one two three seven six. Four comparisons, the bill n minus one." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">SOLUTION STRIP — LOMUTO PARTITION OF [3, 6, 1, 7, 2], PIVOT 2</text>
  <text x="500" y="44" text-anchor="middle" font-size="11.5" fill="#64748b">one scan pass, four ticks, one seam swap — the partition bills n − 1 = 4</text>
  <text x="88" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">before</text>
  <rect x="120" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="149" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <rect x="188" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="217" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>
  <rect x="256" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="285" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="324" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="353" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7</text>
  <rect x="392" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
  <text x="421" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">2</text>
  <text x="470" y="86" font-size="11" fill="#d97706">← pivot (last key, never self-compared)</text>
  <rect x="560" y="58" width="410" height="120" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="576" y="82" font-size="11.5" font-weight="700" fill="#2563eb">tick 1 · scan 3: 3 > 2 → stays put</text>
  <text x="576" y="106" font-size="11.5" font-weight="700" fill="#2563eb">tick 2 · scan 6: 6 > 2 → stays put</text>
  <text x="576" y="130" font-size="11.5" font-weight="700" fill="#2563eb">tick 3 · scan 1: 1 ≤ 2 → joins the small side (swap)</text>
  <text x="576" y="154" font-size="11.5" font-weight="700" fill="#2563eb">tick 4 · scan 7: 7 > 2 → stays put</text>
  <text x="88" y="182" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">after</text>
  <rect x="120" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="149" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="188" y="160" width="58" height="34" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="217" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">2</text>
  <rect x="256" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="285" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <rect x="324" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="353" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7</text>
  <rect x="392" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="421" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>
  <text x="470" y="182" font-size="11" fill="#2563eb">← pivot landed at rank two, in the seam</text>
  <rect x="120" y="210" width="330" height="38" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="234" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">bill: 4 comparisons — the top partition of the witness</text>
  <text x="620" y="234" font-size="11.5" fill="#64748b">then [1] is free and [3, 7, 6] bills 1 + 1: the witness totals 6</text>
</svg>`
}

export const blocks42c: Block[] = [
  {
    kind: 'heading',
    text: 'Heapsort, billed in passing',
  },
  {
    kind: 'para',
    text: 'The guarantee-versus-gamble story has a third character, and it enters this seat only as a cross-reference: **heapsort**. The heap *structure* — the array read as a binary tree, every parent dominating its children — belongs to the data-structures book, and that is where you should go for sift-up, sift-down, and the extraction loop. What belongs *here* is the census habit: heapsort\'s build phase makes no comparisons between data and algorithm luck — no pivot, no structural split — so its bill is a pure sift ledger, and we can price one on our own witness. Take $[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]$: ten keys, five of them parents (positions $a_1$ through $a_5$; leaves $a_6$ through $a_{10}$ own no children). Build-heap sifts from the last parent, $a_5$, down to the root, $a_1$, and every comparison it ever spends is spent picking larger children and sinking keys.',
  },
  {
    kind: 'para',
    text: 'The per-sift bills, each one checkable against Figure 4: at $a_5$, the key $16$ faces a single child ($7$) — one comparison, no sink. At $a_4$, the key $2$ faces two children ($14$ and $8$): one to pick $14$, one to compare and sink — two. At $a_3$, the key $3$ mirrors that shape against $9$ and $10$ — two. At $a_2$, the key $1$ sinks twice, past $16$ and then past $7$ — three. At $a_1$, the key $4$ takes the long slide, past $16$, past $14$, past $8$ — six, the deepest sift the witness allows. Sum the ledger: $1 + 2 + 2 + 3 + 6 = 14$ comparisons, and the heap stands as $[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]$, every parent dominating its children.',
  },
  {
    kind: 'figure',
    caption: 'Figure 4. The build-heap sift census on [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]: the array as a tree, the five sift bills stamped at their nodes, 14 boxed — our bill, engine-computed, never a borrowed figure.',
    svg: alg42HeapSiftSvg(),
  },
  {
    kind: 'para',
    text: 'Two honesty flags before the close. First, the general law: a sift of one level costs at most two comparisons — pick the larger child, compare — so a build over $n$ keys never exceeds $2n$ comparisons in total, and our witness\'s $14$ sits comfortably under its ceiling of $20$. That $\\le 2n$ bound is why build-heap is called *linear* without apology, and it is a genuinely guarantee-flavored number: no input can inflate it. Second, provenance: the $14$ is **our** sift bill, computed by this seat\'s engine on this seat\'s witness — it must never be quoted as somebody else\'s textbook figure. Structure by citation, arithmetic by derivation: that division of labor is the whole study-never-reproduce discipline, and this figure is its cleanest demonstration.',
  },
  {
    kind: 'heading',
    text: 'The close: guarantee versus gamble, priced',
  },
  {
    kind: 'para',
    text: 'Assemble the lesson\'s three bills into one frame. Mergesort sells the **guarantee**: a structural split pins the census, $C(n) = n \\lg n - n + 1$ at powers of two — $17$ at eight keys, $129$ at thirty-two — and no input can move the number. Quicksort sells the **gamble**: the pivot\'s rank is the free variable, the deterministic version\'s worst case is the cane at $n(n-1)/2$ — $15$ at six keys on sorted input, a tax on the most common data shape there is — and its salvation is the average, priced by the pivot-rank DP at $A(8) = 16.9214$ comparisons, with the closed form $2(n+1)H_n - 4n$ matching to the digit. Heapsort sells **certainty without gambling**: no input can push build-heap past $2n$, and the extraction loop keeps the whole sort linearithmic — in exchange for constants and cache behavior the other two do not suffer.',
  },
  {
    kind: 'para',
    text: 'Now the honest decision rule, stated as a price comparison rather than a loyalty oath. If your data might already be ordered and your worst case must be bounded, the guarantee is the purchase: mergesort, or heapsort if memory is the binding constraint. If you may randomize — and randomizing the pivot is one line — the gamble collapses into the average, and the average is a genuinely better price: $1.39\\,n \\lg n$ as $n$ grows, against mergesort\'s $1\\,n \\lg n$ bill with heavier constants per comparison. What the seat forbids is the middle vice: quoting the average as if it were a promise, or the worst case as if it were typical. Each champion\'s bill is honest exactly as stated — a guarantee, a gamble, or a sift ledger — and dishonest the moment it is dressed as one of the others.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The thesis, one breath long',
    text: 'Mergesort\'s guarantee and quicksort\'s gamble are the same divide-and-conquer skeleton priced under different split regimes — one pinned by structure, one by luck — and the entire craft of sorting in practice is choosing, or randomizing away, the split regime your data deserves.',
  },
  {
    kind: 'list',
    items: [
      'Structural split, forced bills: mergesort — C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1), exactly n lg n − n + 1 at powers of two, identical on every input.',
      'Data-chosen split, gambled bills: quicksort — partition honest at n − 1, sides chosen by the pivot rank; worst n(n−1)/2 on sorted input, best-case ladder 4 / 10 / 13 at n = 4 / 7 / 8.',
      'Random ranks, priced bills: the DP A(n) = (n − 1) + (1/n)·Σ, closed form 2(n+1)H_n − 4n, exact at n = 8 and n = 500; the asymptotic lead 1.39 n lg n with the −(4 − 2γ)n correction still priced at 0.773.',
      'No split at all, sifted bills: heapsort — build-heap ≤ 2n comparisons, our ten-key witness billing exactly 14, the extraction loop carrying the sort linearithmic.',
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The mergesort census at $n = 8$ bills exactly how many comparisons — and on which inputs?',
        options: [
          '14 — the ceiling run of the merge at half size',
          '16 — two merges of 7 plus one of 2',
          '17 — and on every input, since the split is structural',
          '24 — n lg n itself, with no discount',
          'it varies — 13 on lucky inputs, 28 on sorted ones',
        ],
        answer: 2,
        explain: 'C(8) = 8·3 − 8 + 1 = 17 exactly, and the census is input-independent: the floor/ceiling split is structural, so no arrangement of eight keys can move the bill.',
      },
      {
        q: 'The witness $[5, 2, 8, 1]$ sorts in exactly 5 comparisons. Which per-merge ledger matches that bill?',
        options: [
          '1 + 1 + 3 — the two size-2 merges, then the root merge at its ceiling',
          '2 + 3 — the split itself is billed one per child',
          '4 + 1 — one partition pass plus one final merge',
          '3 + 3 — six minus the free final key, counted twice',
          '5 + 0 — the merges are free and the split pays everything',
        ],
        answer: 0,
        explain: 'Merging [5] with [2] bills 1, [8] with [1] bills 1, and the root merge of [2, 5] with [1, 8] bills 3 — one per compared pair, the survivor appended free.',
      },
      {
        q: 'Deterministic quicksort with a last-element pivot meets an already-sorted run of 8 keys. What is the bill, and why is that answer scary in practice?',
        options: [
          '13 — the balanced best case still applies',
          '17 — mergesort\'s census, since both are linearithmic',
          '15 — the six-key cane, scaled by one rung',
          '56 — double-counted partition scans',
          '28 — the cane: every partition strips one key, 7 + 6 + … + 1',
        ],
        answer: 4,
        explain: 'Sorted input makes the last key the maximum every time, so W(n) = (n−1) + W(n−1) unrolls to n(n−1)/2 = 28 at n = 8 — and sorted data is the common case, not a pathology.',
      },
      {
        q: 'The average quicksort bill at eight keys, $A(8)$, is engine-priced at what value — and which closed form lands on it exactly?',
        options: [
          '13 — the best-case bill, since averages track best cases',
          '17 — mergesort\'s census imported as a placeholder',
          '16.9214 — matched to the digit by 2(n+1)H_n − 4n',
          '28 — the worst case, since averages must cover it',
          '2.1152 — the per-key figure misread as a total',
        ],
        answer: 2,
        explain: 'The pivot-rank DP gives A(8) = 16.9214, and 2·9·H_8 − 4·8 = 48.9214 − 32 reproduces it exactly; 2.1152 is A(8)/8, the per-key dot on Figure 3.',
      },
      {
        q: 'The honest asymptotic statement for quicksort\'s average is ≈ 1.39 n lg n. What does the engine ratio $A(500)/(2 \\cdot 500 \\ln 500) = 0.773$ tell you about quoting it?',
        options: [
          '1.0 — the asymptote is reached by n = 500',
          '0.5 — half the bill is still unaccounted for',
          '0.8456 — the γ constant misquoted as a ratio',
          '0.773 — the −(4 − 2γ)·n term is still priced in full',
          '1.39 — the lead term overcharges, so double it',
        ],
        answer: 3,
        explain: 'At five hundred keys the true average sits at 77.3% of the lead term 2n ln n: the linear correction 4 − 2γ ≈ 2.8456 per key is real money, so 1.39 n lg n must be quoted as asymptotic, never as an identity.',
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
            q: 'State the mergesort census recurrence with its base case, then evaluate $C(16)$ and $C(32)$ from it — first by recurrence, then by the power-of-two closed form.',
            solution: [
              'Take the census C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1) with C(1) = 0: two recursive halves, plus the top-level merge billed at n − 1, the number of comparisons that emit n − 1 keys before the last rides free.',
              'So, by recurrence: C(2) = 1, C(4) = 1 + 1 + 3 = 5, C(8) = 5 + 5 + 7 = 17, C(16) = 17 + 17 + 15 = 49, and C(32) = 49 + 49 + 31 = 129 — each rung adds the next merge bill to two copies of the rung below.',
              'Now, by closed form at the powers of two: C(n) = n lg n − n + 1 gives C(16) = 16·4 − 16 + 1 = 49 and C(32) = 32·5 − 32 + 1 = 129 — identical digits, the derivation and the recurrence in exact contact.',
              'Hence C(16) = 49 and C(32) = 129, and the agreement of two independent routes is the receipt that the census is exact, not asymptotic.',
            ],
            answer: 'C(16) = 49; C(32) = 129',
          },
          {
            q: 'Write the worst-case census recurrence for deterministic quicksort on sorted input with a last-element pivot, and evaluate $W(10)$ both by unrolling and by the closed form.',
            solution: [
              'Take W(n) = (n − 1) + W(n − 1) with W(1) = 0: on sorted input the last key is the maximum, so each partition bills its full n − 1 scan and strips exactly one key, leaving a single recursive side.',
              'So, unroll: W(10) = 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 — one staircase rung per stripped key, nine rungs in all, no branching anywhere.',
              'Check the sum by the triangular-number closed form: W(10) = 10·9/2 = 45, and adding the nine rungs by hand gives the same 45 — the staircase and the formula agree.',
              'Hence W(10) = 45 comparisons, and the honest caption is that this bill is reached on already-sorted data — the cane tree of Figure 2, one size larger.',
            ],
            answer: 'W(10) = 45',
          },
          {
            q: 'State the best-case recurrence for quicksort and evaluate $B(16)$ from the engine ladder $B(4) = 4$, $B(7) = 10$, $B(8) = 13$.',
            solution: [
              'Take B(n) = (n − 1) + B(⌊(n − 1)/2⌋) + B(⌈(n − 1)/2⌉) with B(1) = 0: the pivot bills its scan and retires, leaving n − 1 keys to split as evenly as the floor and ceiling allow.',
              'So, at n = 16 the pivot bills 15 and the fifteen survivors split into 7 and 8: B(16) = 15 + B(7) + B(8) — note the asymmetry is forced, because fifteen is odd.',
              'Now, substitute the engine rungs: B(7) = 10 and B(8) = 13, so B(16) = 15 + 10 + 13 = 38 — every ingredient engine-verified before the sum.',
              'Hence B(16) = 38, comfortably under mergesort\'s C(16) = 49 at the same size — the luck dividend priced at sixteen keys.',
            ],
            answer: 'B(16) = 38',
          },
          {
            q: 'The closed form for the average is $A(n) = 2(n+1)H_n - 4n$. Evaluate it at $n = 2$ and confirm it lands on the DP value $A(2) = 1$.',
            solution: [
              'Take the harmonic number first: H_2 = 1 + 1/2 = 3/2 — the only input the closed form needs beyond n itself.',
              'So, 2(n + 1)H_n at n = 2 reads 2 · 3 · 3/2 = 9, and the subtraction term 4n = 8 now has something honest to subtract from.',
              'Check against the DP by hand: A(2) = 1 + (1/2)(A(0) + A(1) + A(1) + A(0)) = 1 + 0 = 1 — the partition bills its single comparison and both sides are base cases.',
              'Hence 9 − 8 = 1 = A(2): the closed form and the DP in exact contact at the smallest nontrivial size, the habit this seat demands before any formula is quoted.',
            ],
            answer: 'A(2) = 1 — closed form and DP agree',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the merge of $[2, 5]$ with $[1, 8]$ tick by tick, bill it, and confirm it reproduces the root-merge bill of the witness $[5, 2, 8, 1]$.',
            solution: [
              'Take the two runs in their front-to-front posture: run L shows 2 then 5, run R shows 1 then 8, and the merge can only compare the two fronts on each tick.',
              'So, tick 1 compares 2 with 1: the 1 wins and is emitted. Tick 2 compares 2 with 8: the 2 wins and is emitted. Tick 3 compares 5 with 8: the 5 wins and is emitted.',
              'Now, the left run is empty, so the surviving 8 is appended with no comparison at all — the free final key that every merge bill discounts for.',
              'Check the arithmetic against the census: three ticks is a + b − 1 = 2 + 2 − 1 = 3, the ceiling bill of a 2-plus-2 merge, and the solution strip below draws the ticks.',
              'Hence the bill is 3, which is exactly the root-merge line of Figure 1 — the third and largest entry in the witness ledger 1 + 1 + 3 = 5.',
            ],
            answer: '3 comparisons; output [1, 2, 5, 8] — the root-merge bill of Figure 1',
            figures: [
              {
                caption: 'Solution strip — the merge of [2, 5] and [1, 8] as a one-pass walk with tick marks at each comparison and the free ride for the final survivor.',
                svg: alg42MergeStripSvg(),
              },
            ],
          },
          {
            q: 'Walk the Lomuto partition of $[3, 6, 1, 7, 2]$ with last-element pivot, tick by tick, and state the array after the pivot lands.',
            solution: [
              'Take the pivot as the last key, 2, and remember the scan covers only the four keys before it — the pivot is never compared against itself, so the bill tops out at n − 1 = 4.',
              'So, tick 1 scans 3: bigger, stays. Tick 2 scans 6: bigger, stays. Tick 3 scans 1: at most the pivot, so it swaps forward into the small side, the array breathing to [1, 6, 3, 7, 2]. Tick 4 scans 7: bigger, stays.',
              'Now, the seam swap: the pivot 2 trades places with the first big-side key, the 6, landing at rank two — the array reads [1, 2, 3, 7, 6] with [1] and [3, 7, 6] awaiting recursion.',
              'Check the bill: four ticks for four scanned keys, the seam swap costing comparisons — zero — which is why the partition census counts scans and never swaps.',
              'Hence the partition bills exactly 4, the top line of the witness total 4 + 1 + 1 = 6, and the solution strip below draws all four ticks and the landing.',
            ],
            answer: '4 comparisons; the array reads [1, 2, 3, 7, 6] with pivot 2 at rank two',
            figures: [
              {
                caption: 'Solution strip — the Lomuto partition of [3, 6, 1, 7, 2]: four scan ticks, the seam swap, pivot 2 landing at rank two, bill 4.',
                svg: alg42LomutoStripSvg(),
              },
            ],
          },
          {
            q: 'Merge $[1, 2]$ with $[3, 4]$ and bill it. Why is the answer *smaller* than the 3 billed by merging $[2, 5]$ with $[1, 8]$, at the same sizes?',
            solution: [
              'Take the fronts: run L shows 1 then 2, run R shows 3 then 4, and every element of L is smaller than every element of R — the runs are already ordered with respect to each other.',
              'So, tick 1 compares 1 with 3: the 1 wins and is emitted. Tick 2 compares 2 with 3: the 2 wins and is emitted.',
              'Now, run L is exhausted, so the whole of run R — both the 3 and the 4 — is appended free, with no further comparisons.',
              'Check the census: two ticks, not the ceiling a + b − 1 = 3 — this merge hit its floor, because early exhaustion skipped a comparison the interleaved witness was forced to spend.',
              'Hence merging [1, 2] with [3, 4] bills 2, and the size-pair 2 + 2 can bill 2 or 3 depending on interleaving — which is precisely why the seat\'s mergesort census charges the ceiling n − 1 and says so.',
            ],
            answer: '2 comparisons — the floor of the 2 + 2 merge, met because one run exhausts early',
          },
          {
            q: 'Sort $[2, 1, 4, 3]$ by quicksort with last-element pivots, billing every partition. Confirm the total equals the best-case census $B(4) = 4$.',
            solution: [
              'Take the top partition: pivot 3 (the last key), scan region 2, 1, 4. Tick on 2: at most the pivot, stays. Tick on 1: at most, stays. Tick on 4: bigger, stays. Bill: 3.',
              'So, the seam swap puts 3 at rank three — the array reads [2, 1, 3, 4] — with left side [2, 1] and right side [4], a one-key base case.',
              'Now, the left side partitions with pivot 1: the scan of 2 bills one comparison, 2 > 1, and the seam swap lands 1 at rank one: [1, 2]. Bill: 1.',
              'Check the ladder against the census: 3 + 1 = 4 = B(4) = 3 + B(1) + B(2), and the splits were 3-and-0 then 1-and-1 — as balanced as four keys allow.',
              'Hence the total is 4 comparisons, and this small witness shows the best case is not an abstraction: it is a specific pivot luck that an input can actually earn.',
            ],
            answer: '4 comparisons — B(4) realized on [2, 1, 4, 3]',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The flagship craft item: compute $A(4)$ by walking the four-term DP sum term by term, using $A(0) = A(1) = 0$, $A(2) = 1$, $A(3) = 8/3$.',
            solution: [
              'Take the DP at n = 4: A(4) = 3 + (1/4)·[A(0) + A(3) + A(1) + A(2) + A(2) + A(1) + A(3) + A(0)] — the partition bills 3, and the four terms are the four pivot ranks, each naming its two side sizes.',
              'So, term one and term four, the edge ranks: A(0) + A(3) = 0 + 8/3 = 8/3 apiece — the pivot at either end leaves a three-key run that recurses at the full average.',
              'Now, terms two and three, the middle ranks: A(1) + A(2) = 0 + 1 = 1 apiece — the pivot splits off a lone base-case key and a pair that bills its single comparison.',
              'Check the sum: 8/3 + 1 + 1 + 8/3 = 16/3 + 2 = 22/3, and one quarter of that is 22/12 = 11/6 — the average side-bill the four ranks contribute.',
              'Hence A(4) = 3 + 11/6 = 18/6 + 11/6 = 29/6 ≈ 4.8333, engine-exact — and the same term-by-term walk at larger n is exactly what the harmonic closed form automates.',
            ],
            answer: 'A(4) = 29/6 ≈ 4.8333',
          },
          {
            q: 'Re-derive $A(3) = 8/3$ from the three pivot-case bills, then state where each case sits on the best-to-worst spectrum.',
            solution: [
              'Take the three ranks with their side sizes and bills: rank 1 (pivot smallest) bills 2 + A(0) + A(2) = 3; rank 2 (pivot middle) bills 2 + A(1) + A(1) = 2; rank 3 (pivot largest) bills 2 + A(2) + A(0) = 3.',
              'So, the ledger is 3, 2, 3 over three equally likely ranks — two cane-shaped rows bracketing one lucky middle row, the whole spectrum of a three-key sort in three numbers.',
              'Now, average honestly: each rank arrives with probability 1/3 on a random permutation, so A(3) = (3 + 2 + 3)/3 = 8/3 ≈ 2.6667.',
              'Check the placement: B(3) = 2 and W(3) = 3 bracket the average from both sides, as an expectation must — and 8/3 sits nearer the worst, a first hint of the cane\'s pull.',
              'Hence A(3) = 8/3, the derivation of part B reproduced from raw ingredients — the exam bench\'s favorite size precisely because every bill fits on one line.',
            ],
            answer: 'A(3) = 8/3 ≈ 2.6667, between B(3) = 2 and W(3) = 3',
          },
          {
            q: 'Form the per-key point $A(8)/8$ from the engine value $A(8) = 16.9214$, and place it on Figure 3\'s ladder of dots.',
            solution: [
              'Take the engine total and divide by the key count: 16.9214 / 8 = 2.115175, which the engine rounds and prints as 2.1152 — the third dot from the left on the harmonic climb.',
              'So, the per-key bill at eight keys is a bit over two comparisons per key, sitting between the four-key dot 1.2083 and the sixteen-key dot 3.1840.',
              'Now, compare with the asymptote drawn on the figure: 1.39 lg 8 = 1.39 · 3 ≈ 4.17, more than double the actual dot — the gap is the −(4 − 2γ)n correction and the small-n wiggle, drawn to scale.',
              'Check the trend: each doubling adds roughly 1.0 to 1.2 comparisons per key, the visible pace at which the dots chase the dashed line without reaching it.',
              'Hence A(8)/8 = 2.1152, engine-exact, and the honest caption is that per-key averages, not slogans, are what the figure plots.',
            ],
            answer: 'A(8)/8 = 2.1152 — the third dot of Figure 3',
          },
          {
            q: 'Asymptotic honesty, final drill: interpret the engine ratio $A(500)/(2 \\cdot 500 \\ln 500) = 0.773$, and state what may and may not be claimed about $1.39\\,n \\lg n$ at $n = 500$.',
            solution: [
              'Take the ratio apart: the denominator 2 · 500 · ln 500 is the lead term of the asymptotic expansion alone, the 1.39 n lg n slogan in its natural-log dress, with no corrections.',
              'So, a ratio of 0.773 says the true average at five hundred keys is 77.3% of that lead term — the closed form 2(n + 1)H_n − 4n is still discounting it by the −(4 − 2γ)n term, about 2.85 comparisons per key.',
              'Now, what may be claimed: A(n) ~ 2n ln n + O(n), true as n → ∞, with the harmonic closed form exact at every n the engine checks, n = 8 and n = 500 included.',
              'Check what may not: "quicksort averages 1.39 n lg n at n = 500" — false at that size by 23%, and false in spirit at every finite size, because the asymptote is a direction, not a destination.',
              'Hence the honest sentence: the average is linearithmic, its lead coefficient is 1.39 in base-2 logs, and the correction term is priced in full at n = 500 with ratio 0.773 — quoted exactly that way or not at all.',
            ],
            answer: '0.773 — the −(4 − 2γ)·n correction is still priced; 1.39 n lg n is asymptotic only',
          },
        ],
      },
    ],
  },
]
