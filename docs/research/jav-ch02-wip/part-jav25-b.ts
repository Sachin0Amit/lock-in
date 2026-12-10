import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part B — the selection-sort passes figure + the sorting section
// ---------------------------------------------------------------------------

function jav25PassesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 392" role="img" aria-label="Selection sort’s four passes on the ledger, drawn as four panels. Each panel shows the array before the pass — green cells the sorted prefix, the amber cell the minimum the scan found — and the array after the pass below it, with a purple arc marking the swap. Pass 1 trades 154 with 412; pass 2 finds 265 already minimal and swaps nothing; pass 3 trades 301 with 388; pass 4 trades 388 with 412; the final row is all green — sorted.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="20" ${ff} font-size="12" fill="#64748b">green = sorted prefix · amber = the scan’s minimum · purple arc = the swap</text>`)

  // one 5-cell row; returns nothing, pushes cells
  const row = (x0: number, y: number, vals: number[], prefix: number, minIdx: number, dim: boolean[]) => {
    for (let i = 0; i < 5; i++) {
      const x = x0 + 50 * i
      let fill = '#e2e8f0'
      let stroke = '#94a3b8'
      let color = '#1e293b'
      if (i < prefix) {
        fill = '#059669'
        stroke = ''
        color = '#ffffff'
      } else if (i === minIdx) {
        fill = '#d97706'
        stroke = ''
        color = '#ffffff'
      }
      if (dim[i] && fill === '#e2e8f0') {
        stroke = ''
        color = '#64748b'
      }
      parts.push(`<rect x="${x}" y="${y}" width="46" height="30" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
      parts.push(`<text x="${x + 23}" y="${y + 20}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${vals[i]}</text>`)
    }
  }
  const swapArc = (xa: number, xb: number, yCells: number) => {
    const y = yCells - 4
    const yc = y - 22
    parts.push(`<path d="M ${xa} ${y} Q ${(xa + xb) / 2} ${yc} ${xb} ${y}" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
    parts.push(`<polygon points="${xa - 6},${y - 4} ${xa + 6},${y - 4} ${xa},${y + 4}" fill="#7c3aed"/>`)
    parts.push(`<polygon points="${xb - 6},${y - 4} ${xb + 6},${y - 4} ${xb},${y + 4}" fill="#7c3aed"/>`)
  }
  const bracket = (x0: number, k: number, y: number, label: string, color: string) => {
    const w = 50 * (k - 1) + 46
    parts.push(`<path d="M ${x0} ${y - 4} L ${x0} ${y + 2} L ${x0 + w} ${y + 2} L ${x0 + w} ${y - 4}" fill="none" stroke="${color}" stroke-width="2"/>`)
    parts.push(`<text x="${x0 + w / 2}" y="${y + 18}" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="${color}">${label}</text>`)
  }
  const sideLabel = (x: number, y: number, t: string) => {
    parts.push(`<text x="${x}" y="${y}" ${ff} font-size="12" fill="#64748b">${t}</text>`)
  }

  // ---- panel 1: pass 1 (top-left) ----
  parts.push(`<text x="24" y="48" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 1 — scan cells 0 to 4, minimum 154</text>`)
  row(24, 80, [412, 265, 388, 154, 301], 0, 3, [false, false, false, false, false])
  swapArc(47, 197, 80)
  sideLabel(280, 98, 'before')
  for (let i = 0; i < 5; i++) {
    parts.push(`<text x="${47 + 50 * i}" y="124" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  row(24, 136, [154, 265, 388, 412, 301], 1, -1, [false, false, false, false, false])
  sideLabel(280, 154, 'after')
  bracket(24, 1, 176, 'sorted: 1', '#059669')

  // ---- panel 2: pass 2 (top-right) ----
  parts.push(`<text x="402" y="48" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 2 — scan cells 1 to 4, minimum 265</text>`)
  row(402, 80, [154, 265, 388, 412, 301], 1, 1, [false, false, false, false, false])
  parts.push(`<text x="402" y="124" ${ff} font-size="12" fill="#64748b">no swap — 265 already sits at the front of the scan</text>`)
  sideLabel(658, 98, 'before')
  row(402, 136, [154, 265, 388, 412, 301], 2, -1, [false, false, false, false, false])
  sideLabel(658, 154, 'after')
  bracket(402, 2, 176, 'sorted: 2', '#059669')

  // ---- panel 3: pass 3 (bottom-left) ----
  parts.push(`<text x="24" y="232" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 3 — scan cells 2 to 4, minimum 301</text>`)
  row(24, 264, [154, 265, 388, 412, 301], 2, 4, [false, false, false, false, false])
  swapArc(147, 247, 264)
  sideLabel(280, 282, 'before')
  row(24, 320, [154, 265, 301, 412, 388], 3, -1, [false, false, false, false, false])
  sideLabel(280, 338, 'after')
  bracket(24, 3, 360, 'sorted: 3', '#059669')

  // ---- panel 4: pass 4 (bottom-right) ----
  parts.push(`<text x="402" y="232" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 4 — scan cells 3 to 4, minimum 388</text>`)
  row(402, 264, [154, 265, 301, 412, 388], 3, 4, [false, false, false, false, false])
  swapArc(575, 625, 264)
  sideLabel(658, 282, 'before')
  row(402, 320, [154, 265, 301, 388, 412], 5, -1, [false, false, false, false, false])
  sideLabel(658, 338, 'after')
  bracket(402, 5, 360, 'sorted: all 5 — 4 passes, 3 swaps', '#059669')

  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25b: Block[] = [
  { kind: 'heading', text: 'Sorting: Four Passes to Order' },
  {
    kind: 'para',
    text: 'Why sort at all? Because order is a purchase, and what it buys is the halving. Binary search’s 20-probe promise on a million entries is available only to arranged data; the sorted array is the ticket, and sorting is the price of the ticket. The club has its own reasons too: a ranked ledger answers who logged the most without a special maximum walk, it reads the season in one glance from lightest training load to heaviest, and it lets the distance file line up row by row with the city records. This lesson builds the order twice by hand — selection sort and insertion sort — and then shows the one-line industrial call the platform ships for the job.',
  },
  {
    kind: 'para',
    text: 'Selection sort grows a sorted prefix from the left edge of the array. An invariant — a statement that stays true at every step — carries the whole argument: after pass k, the first k cells hold the k smallest ledger values, in order. Each pass scans the unsorted region to the right of the prefix, finds its minimum, and swaps that minimum into position k, growing the prefix by exactly one cell. For an array of n cells the work is n - 1 passes, because when one cell remains unsorted it must already be the largest; the club’s five cells therefore need 4 passes. The honest surprise of this algorithm is how few of those passes actually move anything.',
  },
  {
    kind: 'algorithm',
    title: 'selectionSort — the prefix grows, in Java',
    lines: [
      { code: 'static void selectionSort(int[] a) {' },
      { code: '    for (int i = 0; i < a.length - 1; i++) {', note: 'passes 0 through a.length - 2 — the last cell lands sorted for free' },
      { code: '        int min = i; // the champion so far' },
      { code: '        for (int j = i + 1; j < a.length; j++) {', note: 'the scan — every unsorted cell challenges the champion' },
      { code: '            if (a[j] < a[min]) {' },
      { code: '                min = j; // a smaller value claims the crown' },
      { code: '            }' },
      { code: '        }' },
      { code: '        int swap = a[i];' },
      { code: '        a[i] = a[min];' },
      { code: '        a[min] = swap;', note: 'the trade — a self-swap when min == i, which moves nothing' },
      { code: '    }' },
      { code: '}' },
    ],
    note: 'The scan shrinks by one cell every pass; the swap is at most one per pass — the census this lesson counts is 4 passes and 3 real swaps on the ledger.',
  },
  {
    kind: 'para',
    text: 'Watch the ledger pass by pass. Pass 1 scans all five cells for the minimum, finds Divya’s 154 at index 3, and trades it with the 412 at index 0 — the array becomes {154, 265, 388, 412, 301}, and the sorted prefix is one cell old. Pass 2 scans indices 1 through 4, finds the minimum is 265, already sitting at index 1 — nothing moves, the code’s swap is a self-swap, and the honest count records zero swaps for this pass. Pass 3 scans indices 2 through 4, finds 301 at index 4, and trades it with the 388 at index 2, giving {154, 265, 301, 412, 388}. Pass 4 scans the last two cells, finds 388 at index 4, and trades it with 412 — and the ledger arrives at {154, 265, 301, 388, 412}. Four passes, and only 3 of them moved anything.',
  },
  {
    kind: 'para',
    text: 'Notice what each pass does not do: it never re-examines the prefix. Once 154 sits in cell 0, no later pass reads that cell again — the invariant guarantees it is finished, and the scan starts at i + 1 precisely to honor that guarantee. This is the first algorithm in the chapter whose loop bounds are not 0 to a.length - 1: the inner scan’s job shrinks as the outer loop succeeds, and reading the two loops together — the growing i, the shrinking j — is reading the algorithm. The figure below draws all four passes with the prefix in green and each pass’s chosen minimum in amber.',
  },
  {
    kind: 'figure',
    caption:
      'Selection sort’s four passes on the ledger. In each panel the top row is the array before the pass — green cells are the finished sorted prefix, the amber cell is the minimum the scan found — and the purple arc marks the swap; the bottom row is the array after the pass with the grown prefix bracketed. Pass 1 trades 154 into cell 0; pass 2 finds 265 already minimal and swaps nothing; pass 3 trades 301 with 388; pass 4 trades 388 with 412. Four passes, 3 real swaps, the ledger sorted.',
    svg: jav25PassesSvg(),
  },
  {
    kind: 'table',
    caption: 'The pass census for selection sort on the ledger',
    head: ['Pass', 'Scan range', 'Minimum found', 'Action', 'Array after the pass'],
    rows: [
      ['1', 'cells 0 to 4', '154 at index 3', '154 trades with 412', '{154, 265, 388, 412, 301}'],
      ['2', 'cells 1 to 4', '265 at index 1', 'none — already in place', '{154, 265, 388, 412, 301}'],
      ['3', 'cells 2 to 4', '301 at index 4', '301 trades with 388', '{154, 265, 301, 412, 388}'],
      ['4', 'cells 3 to 4', '388 at index 4', '388 trades with 412', '{154, 265, 301, 388, 412}'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Count the selection-sort swaps, pass by pass',
    steps: [
      'Take the raw ledger {412, 265, 388, 154, 301} and the pass rule: scan the unsorted region, trade its minimum to the region’s left edge.',
      'So, pass 1 scans cells 0 to 4: the champion starts at 412, drops to 265, drops again to 154 — the minimum lives at index 3 — and the trade exchanges cells 0 and 3, leaving {154, 265, 388, 412, 301}. That is swap number 1.',
      'Now, pass 2 scans cells 1 to 4, and 265 already fronts that region: 388 loses to 265, 412 loses, 301 loses — the minimum is 265 at index 1, the trade is a self-swap, and the honest count records nothing.',
      'Check pass 3: the region over cells 2 to 4 holds 388, 412 and 301; the minimum is 301 at index 4; cells 2 and 4 trade — swap number 2 — and the array becomes {154, 265, 301, 412, 388}.',
      'Then pass 4 scans cells 3 and 4, finds 388 at index 4, trades it with 412 — swap number 3 — and the ledger closes at {154, 265, 301, 388, 412}.',
      'Hence: 4 passes and 3 swaps, with the pass census confirming that only pass 2 sat still.',
    ],
    answer: '4 passes, 3 swaps — pass 2 trades nothing; passes 1, 3 and 4 each trade exactly one pair; the final array is {154, 265, 301, 388, 412}.',
  },
  {
    kind: 'para',
    text: 'Insertion sort is the card player’s algorithm, and it walks the same road in the opposite shoe. Where selection sort scans ahead and trades the minimum backward, insertion sort takes the next unsorted value — call it the key — and walks it leftward past larger values until it meets a smaller one or the wall at index 0. Written with adjacent swaps, each leftward step is a trade between neighbors: the key bubbles left one cell at a time. The sorted prefix still grows one cell per pass, but the passes now do different amounts of work, because how far the key travels depends on how disordered the ledger happens to be at that spot — a nearly sorted array barely makes it work at all.',
  },
  {
    kind: 'algorithm',
    title: 'insertionSort — the swap-adjacent walk, in Java',
    lines: [
      { code: 'static void insertionSort(int[] a) {' },
      { code: '    for (int i = 1; i < a.length; i++) {', note: 'pass i takes cell i’s value as the key' },
      { code: '        int j = i;' },
      { code: '        while (j > 0 && a[j - 1] > a[j]) {', note: 'the wall test: stop at index 0 or at a smaller neighbor — && short-circuits, as lesson 2.2 pinned' },
      { code: '            int swap = a[j - 1];' },
      { code: '            a[j - 1] = a[j];' },
      { code: '            a[j] = swap; // trade with the left neighbor' },
      { code: '            j--;' },
      { code: '        }' },
      { code: '    }' },
      { code: '}' },
    ],
    note: 'Every pass ends with the prefix one cell longer and still in order — the same invariant selection sort maintains, reached by neighbor-sized steps.',
  },
  {
    kind: 'para',
    text: 'The same ledger under insertion sort tells a different counting story with the same ending. Pass 1 takes the key 265 and trades it left past 412 — one adjacent swap — leaving {265, 412, 388, 154, 301}. Pass 2 takes the key 388, trades it past 412, and stops at the wall of 265 — one swap again. Pass 3 takes the key 154 and walks it all the way home: past 412, past 388, past 265 — three swaps — leaving {154, 265, 388, 412, 301}. Pass 4 takes the key 301, trades it past 412 and past 388, and stops behind 265 — two swaps. The final array is the familiar {154, 265, 301, 388, 412}, reached in 4 passes and 7 adjacent swaps: more trades than selection sort’s 3, but every one of them a tiny neighbor-sized step.',
  },
  {
    kind: 'table',
    caption: 'The pass census for insertion sort on the ledger',
    head: ['Pass', 'Key', 'Adjacent swaps', 'Array after the pass'],
    rows: [
      ['1', '265', '1 — past 412', '{265, 412, 388, 154, 301}'],
      ['2', '388', '1 — past 412', '{265, 388, 412, 154, 301}'],
      ['3', '154', '3 — past 412, 388, 265', '{154, 265, 388, 412, 301}'],
      ['4', '301', '2 — past 412, 388', '{154, 265, 301, 388, 412}'],
    ],
  },
  {
    kind: 'para',
    text: 'Put the two censuses side by side and the lesson’s honest arithmetic stands out: both algorithms made 4 passes, both arrived at {154, 265, 301, 388, 412}, yet selection sort spent 3 swaps while insertion sort spent 7. Neither number is a verdict. A swap is a different unit in the two programs — a long-range trade in one, a neighbor-step in the other — and the real cost census, which shape wins as arrays grow and by how much, is the Algorithms shelf’s to prove. What this chapter owns is the trace: the pass you can number, the swap you can point at, and the invariant you can check after every line. That trace is exactly what the exam registers will ask you to produce.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Merge sort, named — and left to its owning shelf',
    text: 'The third classic sort, merge sort, splits the array in half, sorts each half, and interleaves the two sorted halves by repeatedly taking the smaller front value. On the club’s five cells the split census is pinned: 5 splits as 2 + 3, the 3 splits again as 1 + 2, and everything bottoms out at single cells after 3 levels of splitting — the base-2 logarithm of 5 is about 2.32, and the ceiling gives 3. Why the interleaving always yields one fully sorted array — the invariant that the merge step preserves — is a proof, and proofs of that shape live on the Algorithms shelf. This chapter names the algorithm, counts its splits, and honors the border: the Java you would write for it is two loops you already own, plus the recursion that is the next section of this very lesson.',
  },
  {
    kind: 'para',
    text: 'When the club actually needs the ledger sorted, the honest everyday Java move is the bench the platform ships. Arrays.sort takes the array and rearranges it in place — the same array object, its cells reassigned — using an industrial-strength quicksort variant tuned for primitive arrays. One caution rides along from lesson 2.4’s two-worlds honesty: in place means the original order is gone, and since the join order is itself information — who arrived first — the careful move is to sort a copy and keep the original untouched. The Arrays utility bench holds the printer too: Arrays.toString renders an array as one bracketed, comma-separated line, which is how every trace in this lesson would appear on a console.',
  },
  {
    kind: 'algorithm',
    title: 'The industrial bench — Arrays.sort and its printer',
    lines: [
      { code: 'int[] ranking = Arrays.copyOf(km, km.length);', note: 'a copy — the join order survives the sort' },
      { code: 'Arrays.sort(ranking);', note: 'in place: ranking’s own cells are reassigned into order' },
      { code: 'System.out.println(Arrays.toString(ranking));', note: 'the printer — one line, brackets, commas' },
    ],
    note: 'The console line reads [154, 265, 301, 388, 412] — the sorted state, produced without a hand-written loop.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Count-the-passes — the free-response habit',
    text: 'AP CS A and the OCA/OCP registers ask sorting questions in one shape: given this array and this algorithm, what does the array look like after pass k — and how many swaps happen in total? The habit that scores is the one this section drilled. Draw the row of cells, mark the sorted prefix, scan the rest for the minimum (or walk the key left), write the array after each pass, and only then count. Students lose points guessing the count; nobody loses points drawing five boxes.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'selection sort', def: 'grow a sorted prefix by scanning the unsorted region for its minimum and trading it to the region’s left edge; n - 1 passes, and only the passes whose minimum was not already in place trade.' },
      { term: 'pass', def: 'one round of a sorting algorithm — in selection sort, one scan-and-trade that grows the prefix by one cell; in insertion sort, one key’s walk leftward.' },
      { term: 'sorted prefix', def: 'the left-hand cells already in final order — the invariant both hand sorts maintain; it grows by exactly one cell per pass.' },
      { term: 'insertion sort', def: 'take each key and trade it left past larger neighbors until it lands; 4 passes and 7 adjacent swaps on the ledger, the same sorted result as selection sort.' },
      { term: 'in-place sort', def: 'a sort that rearranges the given array’s own cells rather than building a new array — the original order is not preserved, so sort a copy when the order matters.' },
      { term: 'merge sort', def: 'split, sort each half, interleave the sorted halves; on 5 cells the split census is 5 → 2 + 3 → singles over 3 levels — the proof lives on the Algorithms shelf.' },
    ],
  },
  {
    kind: 'para',
    text: 'There is one more way to repeat work in Java, and it does not use a loop keyword at all. A method can call itself — hand a smaller piece of the problem to a fresh copy of its own code — and the technique, recursion, is the backbone of half the algorithms on the Algorithms shelf, merge sort included. It is also where the call stack, a mechanism you have used invisibly since chapter 1, finally steps into the light. The ledger’s sum, the one the for loop computed as 1,520 in lesson 2.4, is about to be computed again from the inside out.',
  },
]
