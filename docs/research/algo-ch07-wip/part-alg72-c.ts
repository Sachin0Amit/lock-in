import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART C (craft + caveats, exam map,   */
/* keyed quiz [0,1,4,3,2], twelve exercises with 2 solution figures).  */
/* All numbers come from SEAT 7.2\'s pinned register in COMMON_SPEC.md. */
/* ================================================================== */

/* Solution figure — the greedy per-inch trap on the 4-inch witness. */
function rod72cGreedyTrapSvg(): string {
  let s = '<svg viewBox="0 0 880 306" role="img" aria-label="Two plans for the same 4-inch rod. The greedy plan trusts the best price per inch: it takes the 3-inch piece at about 2.67 dollars per inch, then a 1-inch piece, and totals 9 dollars. The table plan takes two equal 2-inch pieces at 2.50 dollars per inch each and totals 10 dollars. The equal split wins by one whole dollar, so best-price-per-inch is a trap." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="290" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">two plans for the same 4-inch rod</text>'
  s += '<text x="40" y="74" font-size="11.5" font-weight="700" fill="#7c3aed">greedy: grab the best price-per-inch first</text>'
  s += '<rect x="40" y="84" width="180" height="34" rx="6" fill="#7c3aed"/>'
  s += '<text x="130" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">3 in — $8</text>'
  s += '<rect x="228" y="84" width="60" height="34" rx="6" fill="#94a3b8"/>'
  s += '<text x="258" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">1 in — $1</text>'
  s += '<text x="52" y="132" font-size="10.5" fill="#64748b">8/3 ≈ 2.67 per inch</text>'
  s += '<text x="232" y="132" font-size="10.5" fill="#64748b">1.00 per inch</text>'
  s += '<rect x="470" y="84" width="170" height="34" rx="17" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>'
  s += '<text x="555" y="106" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">greedy total $9</text>'
  s += '<text x="40" y="186" font-size="11.5" font-weight="700" fill="#059669">the table: check every split, keep the best</text>'
  s += '<rect x="40" y="196" width="120" height="34" rx="6" fill="#2563eb"/>'
  s += '<text x="100" y="218" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">2 in — $5</text>'
  s += '<rect x="168" y="196" width="120" height="34" rx="6" fill="#2563eb"/>'
  s += '<text x="228" y="218" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">2 in — $5</text>'
  s += '<text x="52" y="244" font-size="10.5" fill="#64748b">2.50 per inch</text>'
  s += '<text x="180" y="244" font-size="10.5" fill="#64748b">2.50 per inch</text>'
  s += '<rect x="470" y="196" width="170" height="34" rx="17" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>'
  s += '<text x="555" y="218" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">best total $10</text>'
  s += '<text x="40" y="284" font-size="11.5" font-weight="700" fill="#334155">the equal split wins by a whole dollar — greedy trusted price-per-inch and lost. For n = 6 the per-inch best is the 6-inch piece (17/6 ≈ 2.83): greedy stumbles right sometimes, wrong other times, and never knows which.</text>'
  s += '</svg>'
  return s
}

/* Solution figure — compact outcome bars for the greedy-trap exercise. */
function rod72cGreedyBarsSvg(): string {
  let s = '<svg viewBox="0 0 760 250" role="img" aria-label="Outcome bars for the 4-inch greedy trap: the greedy plan 3 plus 1 earns 9 dollars and the optimal plan 2 plus 2 earns 10 dollars, drawn as two horizontal bars on a common scale. The optimal bar reaches one full dollar further, the exact gap greedy gives away." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="744" height="234" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">what each 4-inch plan actually earns</text>'
  s += '<text x="40" y="104" font-size="12" font-weight="700" fill="#7c3aed">greedy 3 + 1</text>'
  s += '<rect x="180" y="82" width="360" height="34" rx="8" fill="#7c3aed"/>'
  s += '<text x="196" y="104" font-size="12.5" font-weight="700" fill="#ffffff">$8 + $1 = $9</text>'
  s += '<text x="40" y="176" font-size="12" font-weight="700" fill="#059669">table 2 + 2</text>'
  s += '<rect x="180" y="154" width="400" height="34" rx="8" fill="#059669"/>'
  s += '<text x="196" y="176" font-size="12.5" font-weight="700" fill="#ffffff">$5 + $5 = $10</text>'
  s += '<line x1="540" y1="70" x2="540" y2="200" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5,4"/>'
  s += '<text x="548" y="66" font-size="10.5" font-weight="700" fill="#dc2626">greedy stops here</text>'
  s += '<text x="40" y="226" font-size="11.5" font-weight="700" fill="#334155">the one-dollar gap is the price of guessing — the table never guesses</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the reconstruction ledger for n = 9. */
function rod72cReconLedgerSvg(): string {
  let s = '<svg viewBox="0 0 880 298" role="img" aria-label="The reconstruction ledger for a 9-inch rod, kept while reading the s-table backwards. Step 1: rod of 9 inches, the table says s of 9 equals 3, so a 3-inch piece sells and the ledger moves from 0 to 8 dollars, leaving 6 inches. Step 2: the table says s of 6 equals 6, so the whole 6-inch piece sells, the ledger moves to 8 plus 17 equals 25 dollars, and nothing is left. Stop: total 25 dollars, the pinned r of 9." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="282" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">the s-table walk for n = 9, with a running money ledger</text>'
  const heads = ['step', 'rod left', 'table says', 'piece sold', 'earnings ledger', 'now left']
  const cols = [90, 215, 355, 495, 645, 800]
  heads.forEach((h: string, i: number) => {
    s += '<text x="' + cols[i] + '" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">' + h + '</text>'
  })
  s += '<rect x="40" y="80" width="800" height="44" rx="8" fill="#e2e8f0"/>'
  s += '<rect x="40" y="132" width="800" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>'
  s += '<rect x="40" y="184" width="800" height="44" rx="8" fill="#e2e8f0"/>'
  const row1 = ['1', '9 in', 's(9) = 3', '3 in', '$0 + $8 = $8', '6 in']
  const row2 = ['2', '6 in', 's(6) = 6', '6 in', '$8 + $17 = $25', '0 in']
  row1.forEach((v: string, i: number) => {
    s += '<text x="' + cols[i] + '" y="107" text-anchor="middle" font-size="12" font-weight="' + (i === 4 ? '700' : '500') + '" fill="' + (i === 4 ? '#059669' : '#1e293b') + '">' + v + '</text>'
  })
  row2.forEach((v: string, i: number) => {
    s += '<text x="' + cols[i] + '" y="159" text-anchor="middle" font-size="12" font-weight="' + (i === 4 ? '700' : '500') + '" fill="' + (i === 4 ? '#059669' : '#1e293b') + '">' + v + '</text>'
  })
  s += '<text x="' + cols[0] + '" y="211" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">stop</text>'
  s += '<text x="' + cols[1] + '" y="211" text-anchor="middle" font-size="12" fill="#1e293b">0 in</text>'
  s += '<text x="' + cols[2] + '" y="211" text-anchor="middle" font-size="12" fill="#94a3b8">—</text>'
  s += '<text x="' + cols[3] + '" y="211" text-anchor="middle" font-size="12" fill="#94a3b8">—</text>'
  s += '<rect x="' + (cols[4] - 70) + '" y="192" width="140" height="28" rx="14" fill="#059669"/>'
  s += '<text x="' + cols[4] + '" y="211" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">total $25</text>'
  s += '<text x="' + cols[5] + '" y="211" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">done</text>'
  s += '<text x="40" y="266" font-size="11.5" font-weight="700" fill="#334155">pieces 3 and 6 — the pinned reconstruction of n = 9, and the ledger closes on exactly r(9) = 25 dollars.</text>'
  s += '</svg>'
  return s
}

export const blocks72c: Block[] = [
  /* ---------- craft notes and caveats ---------- */
  { kind: 'heading', text: "Craft Notes: Where Guessers Get Fooled" },
  { kind: 'para', text: "You now own the full machine: a recurrence, a fill order, and an s-table walk. Before the exam drill, walk the craftsman\'s corner. Three habits separate people who merely watched this lesson from people who can *run* it. They are small habits. Each one prevents a famous, embarrassing mistake." },
  { kind: 'para', text: "Habit one: respect the fill order. Every candidate in row $j$ reads strictly smaller rows. Fill ascending and no read ever lands on an empty cell. Break the order — fill row 9 before row 6, say — and your sheet reads blanks, then prints confident nonsense. The sheet is only as honest as its order. This is the one bug that every dynamic-programming beginner writes at least once." },
  { kind: 'callout', tone: 'warn', title: "The per-inch trap", text: "A tempting shortcut says: always grab the piece with the best price per inch. On our pinned table it fails at $n = 4$. The per-inch winner among lengths 1 to 4 is the 3-inch piece at $8/3 \\approx 2.67$ dollars per inch, so greedy sells 3 + 1 for $8 + 1 = 9$ dollars — but the best plan is 2 + 2 for $5 + 5 = 10$ dollars. For $n = 6$ the per-inch best happens to be the 6-inch piece at $17/6 \\approx 2.83$, and greedy does stumble onto the optimum there. That is the trap\'s whole personality: sometimes right, sometimes wrong, and it never tells you which. The table method is right every time." },
  { kind: 'figure', caption: "The trap, drawn to scale on the 4-inch witness. Greedy chases the best per-inch prize (the 3-inch piece at about 2.67 dollars per inch) and lands on 9 dollars. The table checks all three plans and takes the equal split: 10 dollars.", svg: rod72cGreedyTrapSvg() },
  { kind: 'para', text: "Habit two: know your tie rule. For $j = 5$, the plans 2 + 3 and 3 + 2 both earn 13 dollars, and both are correct answers. Our sheet keeps the *first argmax*: scanning $i$ from 1 upward, only a strictly bigger candidate replaces the champion, so $s(5) = 2$. When you check a cut list against a table, run the same tie rule the table used. Otherwise you will flag correct plans as wrong — or wrong plans as correct." },
  { kind: 'para', text: "Habit three: check reconstructions against the money column. The walk is cheap, so checking is cheap too. Pieces 3 and 6 must total $8 + 17 = 25$ for $n = 9$, because $r(9) = 25$ is sitting right there in the table. If your walk\'s ledger and your $r$ column disagree, something is broken in the sheet. The two columns are independent witnesses of the same plan, and they must always agree." },
  { kind: 'para', text: "And habit four, the quiet one: test your sheet against known rows before trusting it. The pinned table hands you free checks. Row 4 must read 10, row 6 must read 17, row 9 must read 25. If your hand-filled sheet disagrees with any of those, hunt the bug before moving on. The wrong row almost always hides a missed candidate or an empty-cell read. Cheap checks like these turn a scary algorithm into a friendly one." },
  { kind: 'callout', tone: 'insight', title: "What this tidy model leaves out", text: "Honesty time, because clean models deserve clean footnotes. Real mills charge for every cut, and our model pretends saws are free. Real rods come in one length $n$ with no scraps, and our model sells every inch at table price. And our cost census has a convention: memoization is charged one paid visit per length with cache hits free, which reads $\\Theta(n)$; if you also charge each visit\'s scan, the memo\'s bill matches the bottom-up sheet\'s $n(n+1)/2$ loops. None of these footnotes touches the headline: 1024 doubling calls versus one calm sweep of 55 comparisons." },
  { kind: 'para', text: "Name the two conditions one last time, because exams love them. **Optimal substructure**: the best plan for a big rod is a first piece plus the best plan for a smaller rod. **Overlapping subproblems**: the same smaller rods get asked again and again. Dynamic programming is exactly the tool for that pair — solve each small puzzle once, store it, and glue the stored answers together. When either condition is missing, do not force a table onto the problem." },

  /* ---------- exam mapping ---------- */
  { kind: 'heading', text: "Where Exams Poke At This" },
  { kind: 'callout', tone: 'exam', title: "Exam-style uses of the rod lesson", text: "Four question shapes show up again and again on GATE and university papers. One: compute $r(n)$ from a small price table by hand — walk the rows and state both $r$ and $s$. Two: count the work — naive calls T(n) = 2ⁿ against the bottom-up $n(n+1)/2$ loops (55 for $n = 10$) and the memo\'s straight-line $\\Theta(n)$ census. Three: read an s-table backwards and write the cut list, like 3, 6 for $n = 9$ earning 25. Four: explain why greedy-by-price-per-inch fails while the table succeeds, using the $n = 4$ witness (9 against 10). Practise all four shapes; the numbers change, the dance does not." },
  { kind: 'para', text: "When you write an exam answer, grade yourself like a craftsman. State the recurrence in one line. State the base case $r(0) = 0$. State the fill order in one sentence. Then show the table, then the walk. That five-line skeleton earns method marks even when arithmetic slips. A bare number with no skeleton earns nothing when the number is wrong, and little praise even when it is right." },
  { kind: 'para', text: "One promise to end on. The rod table you just learned is the first citizen of a whole family. Longer rods, longer strings, bigger bags — the next lessons meet cousins of this same sheet: a table of best answers, a strict fill order, and a walk back through the choices. Learn this one deeply and every cousin will feel like a family visit. The names change. The dance does not." },

  /* ---------- keyed quiz ---------- */
  { kind: 'quiz', title: "Five quick cuts", items: [
    {
      q: "On the pinned price table, what is the best money for a 4-inch rod, and which plan earns it?",
      options: [
        "10 dollars — two 2-inch pieces",
        "9 dollars — one whole 4-inch piece",
        "9 dollars — a 3-inch piece plus a 1-inch piece",
        "8 dollars — one 3-inch piece",
        "11 dollars — a 4-inch piece plus a 1-inch piece",
      ],
      answer: 0,
      explain: "The equal split wins: p2 + p2 = 5 + 5 = 10, the pinned r(4). Both the whole piece (p4 = 9) and the 3 + 1 split (8 + 1 = 9) stop one dollar short; the 3-inch-only plan forgets an inch; and 11 dollars would sell five inches of rod from a four-inch rod, which no legal plan can do.",
    },
    {
      q: "Filling the bottom-up sheet for n = 10, how many inner-loop comparisons run in total?",
      options: ["1024", "55", "100", "45", "10"],
      answer: 1,
      explain: "Row j scans j first pieces, so the bill is 1+2+...+10 = n(n+1)/2 = 55 — the pinned census 1, 3, 6, 10, 15, 21, 28, 36, 45, 55. Option 1024 is the naive recursive call count, 100 is a hasty n-times-n guess, 45 is the row-9 running total, and 10 counts only the rows themselves.",
    },
    {
      q: "The pinned split table is s = [1, 2, 3, 2, 2, 6, 1, 2, 3, 10]. When the reconstruction walk starts on a 9-inch rod, which piece does it sell first?",
      options: [
        "A 1-inch piece, because s(1) = 1",
        "A 2-inch piece, because s(2) = 2",
        "A 6-inch piece, because s(6) = 6",
        "A 9-inch piece at the price p9 = 24",
        "A 3-inch piece, because s(9) = 3",
      ],
      answer: 4,
      explain: "The walk reads the row matching the whole rod: s(9) = 3, so the first piece is 3 inches (p3 = 8), and only then does the leftover 6 read s(6) = 6. Options A and B read rows for smaller rods that are not being asked; option C is the second step wearing the first step\'s clothes; option D confuses the uncut price with the table\'s first-piece column.",
    },
    {
      q: "The naive rod recursion makes T(10) = 1024 calls. How many calls does the same census make for n = 5?",
      options: ["10", "25", "55", "32", "64"],
      answer: 3,
      explain: "The census doubles per inch, so T(5) = 32 — the fifth entry of the pinned ladder 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. Option 64 is T(6), one inch too far; 55 is the bottom-up loop total for n = 10, a different census entirely; 10 and 25 mistake the shape of n for the shape of 2ⁿ.",
    },
    {
      q: "Why must the bottom-up sheet fill rows r(1), r(2), ..., r(n) in increasing order?",
      options: [
        "Because arrays are stored in memory from low to high",
        "Because prices grow with length, so early rows are cheaper",
        "Because row j reads strictly smaller rows r(j − i), which must be finished first",
        "Because the s-table would otherwise stay empty",
        "Because longer rods always earn more, so they belong last",
      ],
      answer: 2,
      explain: "Every candidate in row j has the shape p(i) + r(j − i) with j − i strictly smaller, so ascending order guarantees each read lands on a finished cell — that is the fill-order law witnessed by row 4\'s reads of r(3), r(2), r(1), r(0). Option A confuses the machine\'s memory with the math; option B is false (p6 = p7 = 17); option D swaps r for s; option E sneaks the greedy myth back in (r9 = 25 beats p9 = 24 only by cutting).",
    },
  ] },

  /* ---------- exercises ---------- */
  { kind: 'heading', text: "Your Turn: Twelve Cuts Of The Rod" },
  { kind: 'exercises', title: "Rod-cutting drill — all numbers from the pinned table", sets: [
    {
      level: 'L1',
      questions: [
        {
          q: "From the pinned price table, what does a 5-inch piece earn, and what does a 7-inch piece earn?",
          solution: [
            "Sol. The pinned table lists the prices p1 through p10 as 1, 5, 8, 9, 10, 17, 17, 20, 24, 30 dollars.",
            "Now, the fifth entry is the 5-inch price: p5 = 10 dollars.",
            "So, the seventh entry is the 7-inch price: p7 = 17 dollars — the same as p6, so the seventh inch adds nothing here.",
            "Hence a 5-inch piece earns 10 dollars and a 7-inch piece earns 17 dollars.",
          ],
          answer: "p5 = 10 dollars; p7 = 17 dollars.",
        },
        {
          q: "What is r(2) on the pinned table, and which plan earns it?",
          solution: [
            "Sol. A 2-inch rod has exactly two plans: sell it whole, or cut it as 1 + 1.",
            "Now, selling it whole earns p2 = 5 dollars.",
            "So, cutting it as 1 + 1 earns p1 + p1 = 1 + 1 = 2 dollars, which is smaller.",
            "Hence r(2) = 5 dollars, earned by the whole 2-inch piece, and the split table records s(2) = 2.",
          ],
          answer: "r(2) = 5 dollars, the whole 2-inch piece (s(2) = 2).",
        },
        {
          q: "The naive census starts at T(1) = 2 and doubles at every extra inch. List T(2) through T(6).",
          solution: [
            "Sol. Doubling is the whole rule here: each extra inch doubles the call count.",
            "Now, T(2) = 4 and T(3) = 8, because 4 doubled is 8.",
            "So, the run continues: T(4) = 16, T(5) = 32, and T(6) = 64.",
            "Hence the census reads 4, 8, 16, 32, 64 for lengths 2 through 6 — five entries of the pinned ladder.",
          ],
          answer: "T(2) = 4, T(3) = 8, T(4) = 16, T(5) = 32, T(6) = 64.",
        },
        {
          q: "Read s(10) from the split table and give the full cut list for a 10-inch rod.",
          solution: [
            "Sol. The pinned split table ends with s(10) = 10.",
            "Now, that says the best plan\'s first piece is the whole 10-inch rod, worth p10 = 30 dollars.",
            "So, the walk starts at 10, sells the 10-inch piece, and the leftover is 10 − 10 = 0, so the walk stops at once.",
            "Hence the cut list is no cuts at all: one whole rod for 30 dollars, matching r(10) = 30.",
          ],
          answer: "One whole 10-inch rod — 30 dollars, no cuts.",
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: "Fill row 6 by hand: list all six candidates p(i) + r(6 − i) and pick the winner. Which first piece does s(6) record?",
          solution: [
            "Sol. Row 6 reads finished rows: r(0) = 0, r(1) = 1, r(2) = 5, r(3) = 8, r(4) = 10, r(5) = 13.",
            "Now, the candidates are p1 + r5 = 1 + 13 = 14, p2 + r4 = 5 + 10 = 15, p3 + r3 = 8 + 8 = 16, p4 + r2 = 9 + 5 = 14, p5 + r1 = 10 + 1 = 11, and p6 + r0 = 17 + 0 = 17.",
            "So, the biggest candidate is 17, reached by the last one — selling the whole 6-inch piece.",
            "Hence r(6) = 17 dollars and s(6) = 6, exactly the pinned row.",
          ],
          answer: "r(6) = 17 dollars, first piece s(6) = 6 (the whole rod).",
        },
        {
          q: "Use the split table to reconstruct an 8-inch rod, then check the money against r(8).",
          solution: [
            "Sol. Start at j = 8. The table says s(8) = 2, so the first piece is 2 inches, worth p2 = 5 dollars.",
            "Now, the leftover rod is 8 − 2 = 6 inches, and s(6) = 6 says sell the whole 6-inch piece, worth p6 = 17 dollars.",
            "So, the next leftover is 6 − 6 = 0, and the walk stops with pieces 2 and 6.",
            "Hence the money check: 5 + 17 = 22 = r(8), so the walk matches the table exactly.",
          ],
          answer: "Pieces 2, 6 worth 5 + 17 = 22 dollars = r(8).",
        },
        {
          q: "How many inner comparisons fill rows 1 through 7, and which formula hands you that total?",
          solution: [
            "Sol. Row j costs j comparisons, so the bill is the staircase 1 + 2 + 3 + 4 + 5 + 6 + 7.",
            "Now, the staircase formula is n(n+1)/2, which for n = 7 reads 7 × 8 ÷ 2.",
            "So, the total is 56 ÷ 2 = 28 comparisons.",
            "Hence rows 1 through 7 cost 28 inner loops — also the seventh entry of the pinned census row 1, 3, 6, 10, 15, 21, 28.",
          ],
          answer: "28 comparisons — 7 × 8 ÷ 2 = 28.",
        },
        {
          q: "For n = 10, order the three costs from smallest to largest: naive calls, bottom-up loops, and memoized visits.",
          solution: [
            "Sol. The pinned numbers give 1024 naive calls and 55 bottom-up loops.",
            "Now, the memo census charges one paid visit per length, which reads Θ(n) — a straight-line count of about 10 paid visits for 10 lengths.",
            "So, the order is: about 10 memoized visits first, then 55 bottom-up loops, then 1024 naive calls.",
            "Hence memory shrinks the bill twice over — once for dropping the doubling recursion, once more for the calm, stack-free sweep.",
          ],
          answer: "Memoized Θ(n) visits, then 55 loops, then 1024 calls.",
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: "A seller always grabs the piece with the best price per inch. Show that this greedy rule loses money on a 4-inch rod.",
          solution: [
            "Sol. Price per inch for the small pieces: p1 = 1.00, p2 = 2.50, p3 ≈ 2.67, p4 = 2.25 dollars per inch, so the 3-inch piece wins the per-inch contest among lengths 1 to 4.",
            "Now, greedy takes the 3-inch piece first, leaving 1 inch, and sells 3 + 1 for p3 + p1 = 8 + 1 = 9 dollars.",
            "So, the table method instead finds the equal split 2 + 2, which sells for p2 + p2 = 5 + 5 = 10 dollars — a full dollar more.",
            "Hence the greedy rule earns 9 while the best plan earns 10, and the register\'s own note — for n = 6 the per-inch best is the 6-inch piece at 17/6 ≈ 2.83 — shows greedy stumbles right sometimes and wrong other times, never knowing which.",
          ],
          answer: "Greedy sells 3 + 1 for 9 dollars; the optimum is 2 + 2 for 10 dollars.",
          figures: [
            {
              caption: "Outcome bars for the same witness: greedy\'s 3 + 1 plan stops at 9 dollars; the table\'s 2 + 2 plan reaches 10.",
              svg: rod72cGreedyBarsSvg(),
            },
          ],
        },
        {
          q: "Reconstruct a 9-inch rod from the split table, keeping a running money ledger, and verify the ledger against r(9).",
          solution: [
            "Sol. Start at j = 9 with a ledger of 0 dollars. The table reads s(9) = 3.",
            "Now, sell a 3-inch piece for p3 = 8 dollars: the ledger moves to 8, and the rod shrinks to 9 − 3 = 6 inches.",
            "So, read s(6) = 6 and sell the whole 6-inch piece for p6 = 17: the ledger moves to 8 + 17 = 25, and the rod shrinks to 0, so the walk stops.",
            "Hence the pieces are 3 and 6, the ledger closes at 25 dollars, and that equals the pinned r(9) = 25 — the walk is verified.",
          ],
          answer: "Pieces 3, 6; ledger 8 + 17 = 25 = r(9).",
          figures: [
            {
              caption: "The ledger view of the pinned n = 9 walk: two reads, two sales, and a closing total of 25 dollars.",
              svg: rod72cReconLedgerSvg(),
            },
          ],
        },
        {
          q: "Fill row 8 completely: list every candidate p(i) + r(8 − i), find the maximum, and explain why s(8) = 2.",
          solution: [
            "Sol. Row 8 reads finished rows r(0) = 0 up through r(7) = 18.",
            "Now, the eight candidates are p1 + r7 = 1 + 18 = 19, p2 + r6 = 5 + 17 = 22, p3 + r5 = 8 + 13 = 21, p4 + r4 = 9 + 10 = 19, p5 + r3 = 10 + 8 = 18, p6 + r2 = 17 + 5 = 22, p7 + r1 = 17 + 1 = 18, and p8 + r0 = 20 + 0 = 20.",
            "So, the maximum is 22, reached first at i = 2; the later tie at i = 6 does not replace the champion, because only a strictly bigger candidate does.",
            "Hence r(8) = 22 with first piece s(8) = 2, and the full cut list runs 2, 6.",
          ],
          answer: "r(8) = 22, s(8) = 2 (the tie at i = 6 loses the first-argmax race).",
        },
        {
          q: "Why must the sheet fill in increasing order of j? Argue it using row 4\'s four reads as your witness.",
          solution: [
            "Sol. Every candidate in row j has the shape p(i) + r(j − i), and j − i is always strictly smaller than j.",
            "Now, row 4 reads exactly r(3), r(2), r(1) and r(0) — four rows, all smaller than 4.",
            "So, if any of those rows were still empty, row 4 would read a blank and might crown a fake winner; filling ascending guarantees every read lands on a finished cell.",
            "Hence the fill order 0, 1, 2, and so on up to n is the one discipline that makes the sheet self-contained: smaller answers are always ready before bigger rows need them.",
          ],
          answer: "Row j reads only smaller rows, so ascending order guarantees no read ever lands on an empty cell.",
        },
      ],
    },
  ] },
]
