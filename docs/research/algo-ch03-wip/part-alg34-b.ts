import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.4 'The Census: Subarray,      */
/*  Strassen, Closest Pair' — part B: the middle third (Strassen's     */
/*  seven products on OUR matrices, the recombination ledger, the      */
/*  exponent margin at n = 2^10, and the exam census).                 */
/* ------------------------------------------------------------------ */

/* Body figure — the Strassen panel: the 2x2 matrices, the seven
   products M1..M7 as a ledger, and the recombination into C. */
function alg34StrassenPanelSvg(): string {
  const mat = (x: number, y: number, title: string, cells: string[]): string => {
    let art = `<text x="${x + 60}" y="${y - 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${title}</text>`
    art += `<path d="M ${x} ${y} L ${x - 8} ${y + 40} L ${x} ${y + 80}" fill="none" stroke="#334155" stroke-width="1.6"/>`
    art += `<path d="M ${x + 120} ${y} L ${x + 128} ${y + 40} L ${x + 120} ${y + 80}" fill="none" stroke="#334155" stroke-width="1.6"/>`
    const pos = [[0, 0], [62, 0], [0, 42], [62, 42]]
    for (let i = 0; i < 4; i++) {
      art += `<rect x="${x + 6 + pos[i][0]}" y="${y + 2 + pos[i][1]}" width="52" height="34" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>`
      art += `<text x="${x + 32 + pos[i][0]}" y="${y + 24 + pos[i][1]}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${cells[i]}</text>`
    }
    return art
  }
  const row = (y: number, name: string, expr: string, val: string): string =>
    `<text x="70" y="${y}" font-size="12" font-weight="700" fill="#2563eb">${name}</text>` +
    `<text x="170" y="${y}" font-size="11.5" fill="#334155">${expr}</text>` +
    `<text x="520" y="${y}" font-size="12.5" font-weight="700" fill="#059669">${val}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 380" role="img" aria-label="The Strassen panel: matrices A of 3, 1, 2, 4 and B of 5, 2, 1, 6 feed the seven products M1 through M7 valued 77, 30, minus 12, minus 16, 24, minus 7, minus 21, and the recombination C11 = M1 + M4 - M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 - M2 + M3 + M6 reproduces the classical product 16, 12, 14, 28 exactly — seven multiplications against the classical eight." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE STRASSEN PANEL — seven products reproduce the classical product</text>
  ${mat(40, 52, 'A', ['3', '1', '2', '4'])}
  ${mat(240, 52, 'B', ['5', '2', '1', '6'])}
  ${mat(470, 52, 'C (classical)', ['16', '12', '14', '28'])}
  <text x="640" y="72" font-size="11" fill="#64748b">8 mults</text>
  <text x="640" y="88" font-size="11" fill="#64748b">4 adds</text>
  <text x="440" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">the seven products — each one TWO additions around ONE multiplication</text>
  ${row(196, 'M1', '(a₁₁ + a₂₂)(b₁₁ + b₂₂) = 7 · 11', '77')}
  ${row(220, 'M2', '(a₂₁ + a₂₂)·b₁₁ = 6 · 5', '30')}
  ${row(244, 'M3', 'a₁₁·(b₁₂ − b₂₂) = 3 · (−4)', '−12')}
  ${row(268, 'M4', 'a₂₂·(b₂₁ − b₁₁) = 4 · (−4)', '−16')}
  ${row(292, 'M5', '(a₁₁ + a₁₂)·b₂₂ = 4 · 6', '24')}
  ${row(316, 'M6', '(a₂₁ − a₁₁)(b₁₁ + b₁₂) = (−1)·12', '−7')}
  ${row(340, 'M7', '(a₁₂ − a₂₂)(b₂₁ + b₂₂) = (−3)·7', '−21')}
  <text x="680" y="196" font-size="11.5" font-weight="700" fill="#7c3aed">C₁₁ = 77−16−24−21 = 16</text>
  <text x="680" y="220" font-size="11.5" font-weight="700" fill="#7c3aed">C₁₂ = −12+24 = 12</text>
  <text x="680" y="244" font-size="11.5" font-weight="700" fill="#7c3aed">C₂₁ = 30−16 = 14</text>
  <text x="680" y="268" font-size="11.5" font-weight="700" fill="#7c3aed">C₂₂ = 77−30−12−7 = 28</text>
  <text x="440" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">7 multiplications + 18 additions reproduce the classical 4×4 bill exactly — the exponent drops 3 → lg 7 ≈ 2.807</text>
</svg>`
}

export const blocks34b: Block[] = [
  {
    kind: 'heading',
    text: 'Strassen: the frame on a product',
  },
  {
    kind: 'para',
    text: 'The second census row is the shock of 1969. Multiplying two $n \\times n$ matrices is the classical $\\Theta(n^3)$ bill — $n^3$ scalar multiplications, $n^2(n-1)$ additions — and for half a century nobody had beaten it, because the obvious argument felt airtight: the output has $n^2$ entries, each entry needs $n$ products, so $n^3$ feels *forced*. Volker Strassen proved the argument is not airtight: the frame\'s third step (make the combine cheap) applies to a PRODUCT, not just a merge. Split each matrix into four $n/2 \\times n/2$ quadrants, and the classical block bill is $8$ quadrant multiplications ($C_{11} = A_{11}B_{11} + A_{12}B_{21}$ and three siblings) — $T(n) = 8T(n/2) + \\Theta(n^2)$, which the master method prices at $\\Theta(n^{\\lg 8}) = \\Theta(n^3)$: the classical bill, no gain. Strassen\'s insight is that SEVEN cleverly-dressed products carry the same information — $T(n) = 7T(n/2) + \\Theta(n^2)$, watershed $n^{\\lg 7}$, and $\\lg 7 = 2.807355$: the exponent drops below three.',
  },
  {
    kind: 'para',
    text: 'The seven products are the whole trick, and the engine\'s own 2×2 witnesses price them exactly. With $A = [[3, 1], [2, 4]]$ and $B = [[5, 2], [1, 6]]$ — this chapter\'s matrices, not the textbook\'s — the classical method bills $8$ products and lands $C = [[16, 12], [14, 28]]$ ($16 = 3 \\cdot 5 + 1 \\cdot 1$, $12 = 3 \\cdot 2 + 1 \\cdot 6$, $14 = 2 \\cdot 5 + 4 \\cdot 1$, $28 = 2 \\cdot 2 + 4 \\cdot 6$). Strassen\'s seven each take TWO additions around ONE multiplication, and the recombination spends $8$ more: $M_1 = (a_{11} + a_{22})(b_{11} + b_{22}) = 7 \\cdot 11 = 77$; $M_2 = (a_{21} + a_{22}) b_{11} = 6 \\cdot 5 = 30$; $M_3 = a_{11}(b_{12} - b_{22}) = 3 \\cdot (-4) = -12$; $M_4 = a_{22}(b_{21} - b_{11}) = 4 \\cdot (-4) = -16$; $M_5 = (a_{11} + a_{12}) b_{22} = 4 \\cdot 6 = 24$; $M_6 = (a_{21} - a_{11})(b_{11} + b_{12}) = (-1) \\cdot 12 = -7$; $M_7 = (a_{12} - a_{22})(b_{21} + b_{22}) = (-3) \\cdot 7 = -21$. The recombination $C_{11} = M_1 + M_4 - M_5 + M_7$, $C_{12} = M_3 + M_5$, $C_{21} = M_2 + M_4$, $C_{22} = M_1 - M_2 + M_3 + M_6$ then rebuilds the classical product EXACTLY — the panel below walks it.',
  },
  {
    kind: 'figure',
    caption: 'The Strassen panel on the engine\'s matrices: A = [[3,1],[2,4]] and B = [[5,2],[1,6]] feed the seven products M1..M7 = 77, 30, −12, −16, 24, −7, −21, and the four recombination lines reproduce the classical C = [[16,12],[14,28]] exactly — seven multiplications and eighteen additions against the classical eight and four.',
    svg: alg34StrassenPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The recombination ledger, entry by entry',
    steps: [
      'Take the four claims: $C_{11} = M_1 + M_4 - M_5 + M_7$, $C_{12} = M_3 + M_5$, $C_{21} = M_2 + M_4$, $C_{22} = M_1 - M_2 + M_3 + M_6$ — each output entry is a signed sum of the seven shared products.',
      'Now, the ledger on the engine\'s numbers: $C_{11} = 77 - 16 - 24 - 21 = 16$ ✓ (the classical $3 \\cdot 5 + 1 \\cdot 1$); $C_{12} = -12 + 24 = 12$ ✓ (the classical $3 \\cdot 2 + 1 \\cdot 6$); $C_{21} = 30 - 16 = 14$ ✓ (the classical $2 \\cdot 5 + 4 \\cdot 1$); $C_{22} = 77 - 30 - 12 - 7 = 28$ ✓ (the classical $2 \\cdot 2 + 4 \\cdot 6$).',
      'So, the bill at the 2×2 base: SEVEN multiplications ($M_1$ through $M_7$) and EIGHTEEN additions — ten to dress the products\' inputs, eight to recombine — against the classical EIGHT multiplications and FOUR additions.',
      'Check the trade honestly: the 2×2 base case LOSES on additions ($18 > 4$) — Strassen never wins at this size, and practical implementations cut over to the classical method at a tuned threshold. The win is asymptotic: at every size the multiplication count divides by $7/8$, and multiplications are the expensive currency once the products are big.',
      'Hence the census row: the same output at a strictly smaller exponent — the frame\'s combine step, ordinarily the cheap part, here carried the entire revolution.',
    ],
    answer: 'C = [[16,12],[14,28]] rebuilt exactly from M1..M7 — 7 mults + 18 adds vs the classical 8 + 4; the 2×2 base loses on adds and wins on the exponent.',
  },
  {
    kind: 'heading',
    text: 'The exponent margin: 7¹⁰ against 8¹⁰',
  },
  {
    kind: 'para',
    text: 'A smaller exponent is a promise about growth, and growth deserves an honest number. The recurrence $T(n) = 7T(n/2) + \\Theta(n^2)$ prices at $\\Theta(n^{\\lg 7})$ — master case 1, because $f(n) = \\Theta(n^2)$ sits BELOW the watershed $n^{\\lg 7} = n^{2.807355}$ (the leaf bank dominates the per-level work, the tree\'s bottom carries the bill). At the power-of-two scale examiners love, $n = 2^{10} = 1024$: the classical bill grows like $8^{10} = 1{,}073{,}741{,}824$ leaf multiplications, Strassen\'s like $7^{10} = 282{,}475{,}249$ — a factor of $3.801$ at a size that fits a desktop register, and the factor $8/7$ compounds WITHOUT LIMIT: at $n = 2^{20}$ it has multiplied itself again, and every doubling of $n$ multiplies the gap once more. This is the quiet shape of every exponent win: no single instance looks like a revolution, and the ratio never stops climbing.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where examinations land on Strassen',
    text: 'The GATE and UGC NET repeats are direct: state the seven-product recurrence $T(n) = 7T(n/2) + \\Theta(n^2)$ and price it ($\\Theta(n^{\\lg 7})$, case 1); give $\\lg 7 = 2.807$ against the classical $3$; and count the classical block bill ($8$ mults, $T(n) = 8T(n/2) + \\Theta(n^2) = \\Theta(n^3)$ — case 1 again, watershed exactly $n^3$). The classic traps: quoting Strassen as "fewer additions" (it spends MORE additions — eighteen against four at the 2×2 base — the win is the multiplication exponent); pricing $7T(n/2) + \\Theta(n^2)$ by case 2 (it is case 1 — $n^2$ sits strictly below the $n^{2.807}$ watershed); and the merge-sort twin $T(n) = 2T(n/2) + \\Theta(n)$ misread as case 1 (it is case 2 — $f$ rides exactly ON the watershed). The watershed comparison $f$ against $n^{\\lg a}$ is the whole method, and examiners park a key on each side of it.',
  },
  {
    kind: 'heading',
    text: 'The recombination ledger, entry by entry',
  },
  {
    kind: 'para',
    text: 'The panel showed the seven products being formed; the claim that they REPRODUCE the classical product deserves its own ledger, because the recombination is where students stop trusting the method. The four recipes are fixed: $C_{11} = M_1 + M_4 - M_5 + M_7$, $C_{12} = M_3 + M_5$, $C_{21} = M_2 + M_4$, $C_{22} = M_1 - M_2 + M_3 + M_6$. Substituting our seven values — 77, 30, −12, −16, 24, −7, −21 — into the four recipes must return the classical $C = [[16, 12], [14, 28]]$ exactly, entry by entry, or the method is a trick. The table walks every entry\'s arithmetic with nothing hidden.',
  },
  {
    kind: 'table',
    caption: 'The recombination ledger on our witness: each classical entry rebuilt from the seven products. The sums return 16, 12, 14 and 28 — the classical product reproduced exactly by seven multiplications\' worth of raw material.',
    head: ['entry', 'recipe', 'the arithmetic on our products', 'value'],
    rows: [
      ['C₁₁', 'M₁ + M₄ − M₅ + M₇', '77 − 16 − 24 − 21', '16'],
      ['C₁₂', 'M₃ + M₅', '−12 + 24', '12'],
      ['C₂₁', 'M₂ + M₄', '30 − 16', '14'],
      ['C₂₂', 'M₁ − M₂ + M₃ + M₆', '77 − 30 − 12 − 7', '28'],
    ],
  },
  {
    kind: 'para',
    text: 'The four sums are the cheap half of the ledger. The dear half is forming the products themselves: each of the seven product DEFINITIONS combines two matrix entries by addition or subtraction before the one multiplication — M₁ spends two ($A_{11} + A_{22}$, $B_{11} + B_{22}$), M₂ and M₃, M₄, M₅ spend one each, M₆ and M₇ spend two each — ten entry-additions in all, and the four recombination recipes spend eight more (three, one, one, three). Ten plus eight is **eighteen scalar additions or subtractions** against the classical base\'s four, and that is the seat\'s honest accounting: Strassen buys its multiplication from eight down to seven by SPENDING additions from four up to eighteen. At the 2×2 base the trade is a loss; the win exists only because the seven products recurse — the additions grow linearly with the block count while the multiplications grow by the factor seven, and at scale the exponent margin 2.807 against 3 drowns the additive premium. Every exam answer that says "Strassen is faster" without this ledger is only half an answer.',
  },
  {
    kind: 'para',
    text: 'One more entry deserves its line: what the recursion charges. Each level splits $n$ into $n/2$ blocks, so the multiplication tree has $7^{\\lg n} = n^{\\lg 7}$ leaves — each a 2×2 base product — while the additions accumulate $\\Theta(n^2)$ per level across $\\Theta(\\lg n)$ levels, giving $T(n) = 7\\,T(n/2) + \\Theta(n^2)$. Case 1 prices it: $n^2$ sits strictly below the watershed $n^{\\lg 7} = n^{2.807}$ (with $\\epsilon \\approx 0.807$ to spare), so the leaves dominate and the verdict is $\\Theta(n^{\\lg 7})$. The classical tree, read the same way, is $T(n) = 8\\,T(n/2) + \\Theta(n^2)$ with the watershed exactly $n^3$ — the same $\\Theta(n^2)$ combine, one extra child per node, and the whole gap between $n^{2.807}$ and $n^3$ lives in that one child. The ledger\'s moral: the exponent is decided at the branch factor, the branch factor is decided at the base, and the base\'s honest price is the eighteen-addition bill this section walked.',
  },
]
