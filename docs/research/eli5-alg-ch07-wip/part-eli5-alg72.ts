

/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART A (opening: hook, terms,        */
/* definition, the pinned price table, and the revenue figures)        */
/* All numbers come from SEAT 7.2\'s pinned register in COMMON_SPEC.md. */
/* ================================================================== */

/* Body figure — the snap story for n = 8 (pinned split 2, 6 = 22). */
function rod72aSnapStripSvg(): string {
  let s = '<svg viewBox="0 0 780 234" role="img" aria-label="The snap story for an 8-inch rod: the whole rod wears a 20 dollar sticker, but snipping after the second inch gives a 2-inch piece worth 5 dollars and a 6-inch piece worth 17 dollars, so the same rod earns 22 dollars — the pinned best split for 8 inches, pieces 2 and 6." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="764" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#1e293b">the whole 8-inch rod, sold as-is</text>'
  s += '<rect x="40" y="56" width="480" height="30" rx="6" fill="#94a3b8"/>'
  for (let k = 0; k <= 8; k++) {
    const tx = 40 + k * 60
    s += '<line x1="' + tx + '" y1="56" x2="' + tx + '" y2="86" stroke="#ffffff" stroke-width="2"/>'
    s += '<text x="' + tx + '" y="102" text-anchor="middle" font-size="10.5" fill="#64748b">' + k + '</text>'
  }
  s += '<rect x="548" y="52" width="160" height="38" rx="19" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>'
  s += '<text x="628" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">sticker $20</text>'
  s += '<line x1="280" y1="112" x2="280" y2="136" stroke="#334155" stroke-width="1.6"/>'
  s += '<polygon points="280,144 275,134 285,134" fill="#334155"/>'
  s += '<text x="298" y="130" font-size="11" fill="#64748b">snip after the 2nd inch</text>'
  s += '<text x="40" y="146" font-size="12.5" font-weight="700" fill="#1e293b">the same rod, snapped once</text>'
  s += '<rect x="40" y="156" width="120" height="30" rx="6" fill="#2563eb"/>'
  s += '<text x="100" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">2 in</text>'
  s += '<rect x="164" y="156" width="360" height="30" rx="6" fill="#059669"/>'
  s += '<text x="344" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">6 in</text>'
  s += '<rect x="548" y="152" width="180" height="38" rx="19" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>'
  s += '<text x="638" y="177" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">$5 + $17 = $22</text>'
  s += '<text x="40" y="214" font-size="11" font-weight="700" fill="#059669">the pinned best split for 8 inches: pieces 2 and 6 — cutting earns 2 dollars over the sticker</text>'
  s += '</svg>'
  return s
}

/* Body figure — the pinned price table as a bar chart. */
function rod72aPriceBarsSvg(): string {
  const p: number[] = [1, 5, 8, 9, 10, 17, 17, 20, 24, 30]
  const x0 = 70
  const base = 268
  const H = 190
  const maxP = 30
  const bw = 54
  const pitch = 78
  const Y = (v: number) => base - (v / maxP) * H
  let s = '<svg viewBox="0 0 880 330" role="img" aria-label="The pinned price table drawn as ten bars: piece lengths 1 through 10 along the floor, sticker prices 1, 5, 8, 9, 10, 17, 17, 20, 24 and 30 dollars as bar heights. The 6-inch and 7-inch bars are green twins — both read 17 dollars — and the biggest climb runs from 10 dollars at 5 inches to 17 dollars at 6 inches." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="314" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="42" font-size="12.5" font-weight="700" fill="#334155">sticker price p(i), in dollars, for a piece of i inches</text>'
  for (const g of [0, 10, 20, 30]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  p.forEach((v: number, i: number) => {
    const x = x0 + i * pitch
    const y = Y(v)
    const twin = i === 5 || i === 6
    s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (base - y) + '" rx="4" fill="' + (twin ? '#059669' : '#2563eb') + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (y - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + v + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 44) + '" font-size="11.5" fill="#64748b">piece length in inches</text>'
  s += '<text x="330" y="' + (base + 44) + '" font-size="11.5" font-weight="700" fill="#059669">green twins: 6 and 7 inches both read $17 — the 7th inch is free here</text>'
  s += '<text x="40" y="66" font-size="11.5" fill="#334155">the big cliff: $10 at 5 inches jumps to $17 at 6 inches — seven dollars for one inch</text>'
  s += '</svg>'
  return s
}

/* Body figure — sticker price vs best revenue, with the cutting bonuses. */
function rod72aRevenueBonusSvg(): string {
  const p: number[] = [1, 5, 8, 9, 10, 17, 17, 20, 24, 30]
  const r: number[] = [1, 5, 8, 10, 13, 17, 18, 22, 25, 30]
  const bonus: Record<number, string> = { 3: '+1', 4: '+3', 7: '+2', 8: '+1' }
  const x0 = 70
  const base = 276
  const H = 186
  const maxP = 30
  const Y = (v: number) => base - (v / maxP) * H
  let s = '<svg viewBox="0 0 880 352" role="img" aria-label="Ten pairs of bars compare sticker price and best revenue for lengths 1 through 10. Gray sticker bars and green revenue bars hug each other at lengths 1, 2, 3, 6, 7 and 10, so cutting pays nothing there. Green climbs above gray at lengths 4, 5, 8 and 9, earning bonuses of 1, 3, 2 and 1 dollars. The biggest gap sits at 5 inches: revenue 13 over price 10." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="336" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="40" y="30" width="12" height="12" rx="3" fill="#64748b"/>'
  s += '<text x="58" y="41" font-size="11.5" fill="#334155">sticker price p(i) — sell it whole</text>'
  s += '<rect x="250" y="30" width="12" height="12" rx="3" fill="#059669"/>'
  s += '<text x="268" y="41" font-size="11.5" fill="#334155">best revenue r(i) — sell it smart</text>'
  for (const g of [0, 10, 20, 30]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  p.forEach((pv: number, i: number) => {
    const rv = r[i]
    const gx = x0 + i * 78
    const yP = Y(pv)
    const yR = Y(rv)
    s += '<rect x="' + gx + '" y="' + yP + '" width="26" height="' + (base - yP) + '" rx="3" fill="#64748b"/>'
    s += '<rect x="' + (gx + 30) + '" y="' + yR + '" width="26" height="' + (base - yR) + '" rx="3" fill="#059669"/>'
    if (base - yP < 18) {
      s += '<text x="' + (gx + 13) + '" y="' + (yP - 6) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">' + pv + '</text>'
    } else {
      s += '<text x="' + (gx + 13) + '" y="' + (yP + 14) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + pv + '</text>'
    }
    if (base - yR < 18) {
      s += '<text x="' + (gx + 43) + '" y="' + (yR - 6) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">' + rv + '</text>'
    } else {
      s += '<text x="' + (gx + 43) + '" y="' + (yR + 14) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + rv + '</text>'
    }
    if (bonus[i] !== undefined) {
      s += '<rect x="' + (gx + 10) + '" y="' + (yR - 30) + '" width="40" height="20" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>'
      s += '<text x="' + (gx + 30) + '" y="' + (yR - 15) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">' + bonus[i] + '</text>'
    }
    s += '<text x="' + (gx + 26) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 46) + '" font-size="11.5" font-weight="700" fill="#334155">bars hug at 1, 2, 3, 6, 7, 10 — sell whole. Green climbs at 4, 5, 8, 9 — cut. Biggest gap: 13 over 10 at 5 inches.</text>'
  s += '<text x="40" y="' + (base + 66) + '" font-size="11" fill="#64748b">each green bar is built from gray bars plus smaller green bars — that recipe is the next lesson part.</text>'
  s += '</svg>'
  return s
}

export const blocks72a: Block[] = [
  /* ---------- the home-first hook (heading-less) ---------- */
  { kind: 'para', text: "A chocolate stick sits on the kitchen counter. It is long, straight, and very tempting. You may snap it into shorter sticks. Your little cousin buys sticks by the inch. Every length has its own price sticker. One inch is cheap. Some longer pieces are a bargain. Some are not. Your job tonight is simple. Snap the stick so it earns the most money." },
  { kind: 'para', text: "Grown-up computer scientists play this exact game. Their chocolate stick is a steel rod. Their kitchen is a workshop. Their game has a famous name: the **rod-cutting problem**. A shop posts a price for every whole-inch length. You know what a 1-inch piece earns, what a 2-inch piece earns, and so on up to ten. You must choose where to snip. The best plan earns the biggest total." },
  { kind: 'para', text: "Here is the twist that makes the game fun. A longer piece does not always pay better. Two short pieces can beat one long piece. So guessing is dangerous. We want a plan that never misses the best answer, no matter how sneaky the price list is. This lesson builds that plan slowly. We will cut rods, watch a naive method drown in repeats, and fix it with one beautiful idea." },
  { kind: 'para', text: "The beautiful idea is called **dynamic programming**. Do not let the big name scare you. In five-year-old words: solve the small puzzles first, write each answer down, and reuse it forever. You already live this idea with times tables. You do not re-add 7 + 7 every time you need it. You remember 14 and move on. Today the steel rod gets the same memory." },

  /* ---------- idea paras ---------- */
  { kind: 'heading', text: "The Sticker Table: Prices By The Inch" },
  { kind: 'para', text: "The shop\'s price list is a table. Each row answers one small question. What does a piece of exactly this length earn? We write the price of an $i$-inch piece as $p_i$. So $p_2 = 5$ means a 2-inch piece sells for 5 dollars. The whole game lives on this one little table." },
  { kind: 'para', text: "Read the pinned table slowly. A 1-inch piece earns 1 dollar. A 2-inch piece earns 5. A 3-inch piece earns 8. Then comes the jump: a 5-inch piece earns 10, but a 6-inch piece earns 17. Seven extra dollars for one extra inch. Buyers in this town clearly love six-inch pieces." },
  { kind: 'para', text: "Now spot the flat spot. A 6-inch piece and a 7-inch piece both earn 17 dollars. The seventh inch adds nothing at all. So a clever seller would rather sell a 6-inch piece and something else too. Little surprises like this hide all through the table. That is exactly why guessing fails." },
  { kind: 'para', text: "We also need a name for the thing we are hunting. The best total money for a rod of $n$ inches is the **optimal revenue**, written $r(n)$. For a 4-inch rod, our table gives $r(4) = 10$. We will prove that by hand in a moment. First, the rules of the game." },
  { kind: 'list', marker: 'roman', items: [
    "Sell every inch. A plan for a 10-inch rod must use exactly ten inches — no scraps, no leftovers, no imaginary inches.",
    "Trust the sticker table. An $i$-inch piece earns exactly $p_i$ dollars, wherever it sits inside the rod.",
    "One rod, one question. You start with a single rod of length $n$ and you want the biggest total, $r(n)$.",
  ] },
  { kind: 'para', text: "Why sell every inch? Because the shop buys pieces, not air. A plan like 6 inches plus 3 inches on a 10-inch rod leaves one inch unsold, so it is not a plan at all. Every legal plan is a list of piece lengths that adds up to exactly $n$. Keep that check in your pocket. We will use it many times." },
  { kind: 'para', text: "One more comfort before the words get formal. The shop does not care how many pieces you sell. One piece, two pieces, ten pieces — all fine, as long as the inches add up. A 10-inch rod sold whole earns 30 dollars here. Sold as 6 plus 4 it earns 17 + 9 = 26. Sold as 6 plus 2 plus 2 it earns 17 + 5 + 5 = 27. Sold as 8 plus 2 it earns 20 + 5 = 25. None of those beat 30 — but the point is not the winners. The point is that every combination is legal, so every combination deserves a look. Writing them all down is what the table will do for us." },
  { kind: 'terms', items: [
    { term: "Price table", def: "The shop\'s sticker list: $p_i$ dollars for an $i$-inch piece. It is the whole rulebook of the game." },
    { term: "Optimal revenue", def: "The biggest total money a rod of $n$ inches can earn, written $r(n)$. It is the number we are hunting." },
    { term: "Split", def: "One choice of where the first snip lands. The split 2 + 6 turns an 8-inch rod into two sellable pieces." },
    { term: "Subproblem", def: "A smaller rod asking the very same question. Sell a 2-inch piece first, and a 6-inch leftover needs its own best plan." },
    { term: "Memoization", def: "Writing each solved answer on a sticky note, then reusing the note instead of solving that small puzzle again." },
    { term: "Bottom-up table", def: "A fill-in sheet where row 1 goes first, then row 2, and so on up to row $n$. Each row may only read rows that are already finished." },
  ] },

  /* ---------- formal definition + ELI5 gloss ---------- */
  { kind: 'callout', tone: 'definition', title: "Rod cutting, formally", text: "Given a price table $p_1, p_2, \\ldots, p_n$, where an $i$-inch piece sells for $p_i$ dollars, and a rod of length $n$ inches, the **optimal revenue** is defined by $r(0) = 0$ and, for every $n \\ge 1$, $r(n) = \\max_{1 \\le i \\le n} \\left( p_i + r(n - i) \\right)$ — try every possible first piece $i$, sell it for $p_i$, and add the best plan for the leftover $n - i$ inches. In five-year-old words: you hold one long chocolate stick and the sticker list. Snap off a first piece and sell it, then snap the leftover in the smartest way you can. Try every possible first snip, keep the biggest total you saw, and remember one thing: an empty stick earns exactly zero." },
  { kind: 'para', text: "Unpack that formula one bite at a time. The strange piece $r(0) = 0$ is the home base. When no rod is left, no money is left. The big $\max$ is a contest. Every candidate first piece $i$ walks up and states a total. The judge keeps only the biggest total. That is all the formula says, honestly." },
  { kind: 'para', text: "Notice the quiet magic inside it. To plan a big rod, the formula asks about smaller rods. Each smaller rod is the *same question* with a smaller number. Big plan built from best small plans is a famous idea. It even has a name: **optimal substructure**. Five-year-old words: the best big sandcastle uses the best small towers." },
  { kind: 'para', text: "Try the idea on a cookie before we trust it on steel. The best cookie tower uses the best cookie layers — nobody stacks a soggy layer under a perfect one and calls the tower best. Rods behave the same. If the best plan for 9 inches starts with a 3-inch piece, then the rest of that plan must be the best plan for the leftover 6 inches. Why? If some better 6-inch plan existed, you could swap it in and beat the so-called best. Impossible. Best plans are glued from best plans. Remember the cookie." },

  /* ---------- the pinned price table + first witness figure ---------- */
  { kind: 'table', caption: "The pinned price table. An $i$-inch piece earns exactly $p_i$ dollars — no more, no less, no bargaining.", head: ["Piece length $i$ (inches)", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Sticker price $p_i$ (dollars)", "1", "5", "8", "9", "10", "17", "17", "20", "24", "30"]] },
  { kind: 'figure', caption: "The snap that beats the sticker. The whole 8-inch rod sells for $p_8 = 20$ dollars. Snip after the second inch instead: a 2-inch piece earns $p_2 = 5$, and the 6-inch leftover earns $p_6 = 17$, so the same rod earns $5 + 17 = 22$ dollars. This is the pinned best split for $n = 8$: pieces 2, 6.", svg: rod72aSnapStripSvg() },
  { kind: 'para', text: "Look at what one good snip did. Same rod. Same shop. Same sticker table. The only change was where the cut landed. Twenty dollars became twenty-two. Now here is the scary part. If one snip can hide two dollars, imagine what cleverer plans hide in longer rods. We need a search that misses nothing." },

  /* ---------- the n=4 witness, worked by hand ---------- */
  { kind: 'para', text: "Before we chase big rods, take the smallest surprise in the whole lesson. Consider a 4-inch rod. The sticker says a whole 4-inch piece earns $p_4 = 9$ dollars. One snip leaves only two possible plans: 3 + 1 or 2 + 2. Which plan wins? Work it with the table, slowly." },
  { kind: 'example', title: "The 4-inch rod, checked three ways", steps: [
    "Sol. The price table gives $p_4 = 9$, $p_3 = 8$, $p_2 = 5$, and $p_1 = 1$. A 4-inch rod has three plans, and we test every one.",
    "Now, sell it whole: one 4-inch piece earns $p_4 = 9$ dollars.",
    "So, cut 3 + 1: the two pieces earn $p_3 + p_1 = 8 + 1 = 9$ dollars — a tie with selling whole.",
    "So, cut 2 + 2: the two pieces earn $p_2 + p_2 = 5 + 5 = 10$ dollars — one dollar better than both other plans.",
    "Hence the best plan for 4 inches is two 2-inch pieces, and the pinned table records $r(4) = 10$.",
  ], answer: "$r(4) = 10$ dollars — two 2-inch pieces, beating $p_4 = 9$ and $p_3 + p_1 = 9$." },
  { kind: 'para', text: "Sit with that answer for a moment. Nobody would guess it from the sticker table alone. The whole piece and the 3 + 1 split tie at 9 dollars. Only the equal split wins. A method that skips even one split could miss the best plan. So our method must check every possible first snip, every single time. That is the price of never being wrong." },
  { kind: 'para', text: "Checking every split is easy for a 4-inch rod. There are only three plans. For a 10-inch rod, the count explodes: there are 512 different ordered ways to slice it into pieces. Checking all of them is still possible but already silly. For a 100-inch rod it is hopeless. We need the small answers to do the heavy lifting." },

  /* ---------- the two revenue figures ---------- */
  { kind: 'figure', caption: "The price table drawn as bars. Tall bars are bargains; flat bars are duds. The green twins at 6 and 7 inches both read 17, so the seventh inch is free here. The big cliff runs from $p_5 = 10$ to $p_6 = 17$ — seven dollars for one extra inch.", svg: rod72aPriceBarsSvg() },
  { kind: 'para', text: "Bar charts turn tables into shapes, and shapes are easy to remember. Two shapes matter on this board. The cliff between 5 and 6 inches says: keep cutting until a 6-inch piece appears. The flat pair at 17 says: a 7-inch piece is just a 6-inch piece wearing a hat. A guessing seller trips over both shapes. A table method walks right over them." },
  { kind: 'figure', caption: "Two boards, one lesson. Gray bars are sticker prices $p_i$; green bars are best revenues $r_i$. They hug at lengths 1, 2, 3, 6, 7 and 10 — sell whole, earn nothing extra by cutting. Green climbs at 4, 5, 8 and 9, paying bonuses of 1, 3, 2 and 1 dollars. The biggest gap sits at 5 inches: $r_5 = 13$ over $p_5 = 10$.", svg: rod72aRevenueBonusSvg() },
  { kind: 'para', text: "This picture is the whole lesson in one frame. Where gray and green hug, sell the rod whole. Where green climbs, cutting earns extra money. But read the fine print under the picture too. Each green bar was built from gray bars *plus smaller green bars*. For example, $r_8 = 22$ came from $p_2 + r_6 = 5 + 17$. The big answers are glued together from the small answers. That glue is exactly what we train next." },
  { kind: 'para', text: "One last thing before the hard part. How did the green bars get built so fast? Not by testing 512 plans. Not by guessing. They came out of one tidy fill-in table that only ever reads smaller rows. The next lesson part counts how the naive way drowns, then hands you the paddle: a memo, a table, and a strict fill order. Ready? Grab your sticky notes." },
]


/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART B (the discipline: naive 2ⁿ     */
/* vs bottom-up 55 loops vs memo Θ(n); fill order; s-table walk;       */
/* formulas). All numbers come from SEAT 7.2\'s pinned register.        */
/* ================================================================== */

/* Body figure — the doubling call ladder T(1)..T(10), pinned census. */
function rod72bCallLadderSvg(): string {
  const T: number[] = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
  let s = '<svg viewBox="0 0 880 492" role="img" aria-label="The doubling call ladder for the naive rod cutter: ten rows, one per rod length. Row 1 holds 2 calls, row 2 holds 4, row 3 holds 8, row 4 holds 16, row 5 holds 32, row 6 holds 64, row 7 holds 128, row 8 holds 256, row 9 holds 512 and row 10 holds 1024 calls. Between the rows sit times-two arrows, because every extra inch doubles the census." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="476" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">naive calls T(n), one row per inch — the pill doubles as the census doubles</text>'
  T.forEach((v: number, i: number) => {
    const y = 62 + i * 40
    const w = 110 + Math.round((v / 1024) * 470)
    s += '<text x="40" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">n = ' + (i + 1) + '</text>'
    s += '<rect x="110" y="' + y + '" width="' + w + '" height="30" rx="15" fill="#2563eb"/>'
    s += '<text x="126" y="' + (y + 20) + '" font-size="12.5" font-weight="700" fill="#ffffff">T(' + (i + 1) + ') = ' + v + '</text>'
    if (i < 9) {
      s += '<line x1="' + (126 + w) + '" y1="' + (y + 30) + '" x2="' + (126 + w) + '" y2="' + (y + 36) + '" stroke="#dc2626" stroke-width="1.6"/>'
      s += '<polygon points="' + (126 + w) + ',' + (y + 40) + ' ' + (121 + w) + ',' + (y + 32) + ' ' + (131 + w) + ',' + (y + 32) + '" fill="#dc2626"/>'
      s += '<text x="' + (140 + w) + '" y="' + (y + 34) + '" font-size="11" font-weight="700" fill="#dc2626">×2</text>'
    }
  })
  s += '<text x="40" y="470" font-size="11.5" font-weight="700" fill="#334155">the pinned census reads 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — one extra inch, twice the calls</text>'
  s += '</svg>'
  return s
}

/* Body figure — the fill-order dependency witness for row 4. */
function rod72bFillOrderSvg(): string {
  const centers: number[] = [0, 1, 2, 3, 4, 5, 6].map((k) => 105 + k * 115)
  const yTop = 210
  let s = '<svg viewBox="0 0 880 424" role="img" aria-label="The fill-order witness for row 4 of the rod table. Seven cells sit in a row: r of 0 through r of 6. Cells r of 0, 1, 2 and 3 are finished and shaded, cell r of 4 is being filled and outlined in blue, and cells r of 5 and 6 are dashed and empty. Four blue arrows run from cell r of 4 back to the finished cells, labelled p1 plus r3, p2 plus r2, p3 plus r1 and p4 plus r0 — row 4 reads only strictly smaller, already-finished rows." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="408" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">the fill-order law: row j may only read strictly smaller rows</text>'
  const arrows: [number, string][] = [[3, 'p1 + r(3)'], [2, 'p2 + r(2)'], [1, 'p3 + r(1)'], [0, 'p4 + r(0)']]
  arrows.forEach(([k, label], a) => {
    const x1 = centers[4]
    const x2 = centers[k]
    const lift = 56 + a * 20
    s += '<path d="M ' + x1 + ' ' + (yTop - 26) + ' C ' + x1 + ' ' + (yTop - lift - 30) + ', ' + x2 + ' ' + (yTop - lift - 24) + ', ' + x2 + ' ' + (yTop - 26) + '" fill="none" stroke="#2563eb" stroke-width="1.6" opacity="0.85"/>'
    s += '<polygon points="' + x2 + ',' + (yTop - 22) + ' ' + (x2 - 5) + ',' + (yTop - 32) + ' ' + (x2 + 5) + ',' + (yTop - 32) + '" fill="#2563eb"/>'
  })
  arrows.forEach(([k, label], a) => {
    const x1 = centers[4]
    const x2 = centers[k]
    const lift = 56 + a * 20
    s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (yTop - lift - 34) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + label + '</text>'
  })
  const status = ['done', 'done', 'done', 'done', 'filling', 'waiting', 'waiting']
  status.forEach((st: string, k: number) => {
    const cx = centers[k]
    const done = st === 'done'
    const filling = st === 'filling'
    s += '<rect x="' + (cx - 45) + '" y="' + yTop + '" width="90" height="56" rx="9" fill="' + (done ? '#e2e8f0' : '#ffffff') + '" stroke="' + (filling ? '#2563eb' : done ? '#334155' : '#94a3b8') + '" stroke-width="' + (filling ? 2.2 : 1.5) + '"' + (st === 'waiting' ? ' stroke-dasharray="5,4"' : '') + '/>'
    s += '<text x="' + cx + '" y="' + (yTop + 26) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">r(' + k + ')</text>'
    s += '<text x="' + cx + '" y="' + (yTop + 44) + '" text-anchor="middle" font-size="10.5" fill="' + (filling ? '#2563eb' : done ? '#059669' : '#94a3b8') + '">' + st + '</text>'
  })
  const vals: string[] = ['0', '1', '5', '8', '10', '?', '?']
  vals.forEach((v: string, k: number) => {
    const cx = centers[k]
    s += '<text x="' + cx + '" y="' + (yTop + 84) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (v === '?' ? '#94a3b8' : '#059669') + '">money ' + v + '</text>'
  })
  s += '<text x="40" y="330" font-size="11.5" fill="#334155">fill order: r(0) = 0 first, then r(1), r(2), r(3), r(4), r(5), r(6) — smaller rows are always finished first.</text>'
  s += '<text x="40" y="354" font-size="11.5" fill="#64748b">no arrow ever reaches a dashed cell. touching an empty cell is the one bug that breaks the whole sheet.</text>'
  s += '<text x="40" y="382" font-size="12" font-weight="700" fill="#059669">winner of row 4: p2 + r(2) = 5 + 5 = 10 — so r(4) = 10 and the first piece is 2 inches.</text>'
  s += '</svg>'
  return s
}

/* Body figure — the bottom-up inner-loop census bars. */
function rod72bLoopCensusSvg(): string {
  const C: number[] = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55]
  const x0 = 70
  const base = 268
  const H = 190
  const maxV = 55
  const Y = (v: number) => base - (v / maxV) * H
  let s = '<svg viewBox="0 0 880 330" role="img" aria-label="The bottom-up inner-loop census as ten bars: filling row 1 costs 1 comparison, row 2 costs 3, row 3 costs 6, row 4 costs 10, row 5 costs 15, row 6 costs 21, row 7 costs 28, row 8 costs 36, row 9 costs 45 and row 10 costs 55. The bar for row 10 is green, marking the pinned total of 55 comparisons for a 10-inch rod." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="314" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="42" font-size="12.5" font-weight="700" fill="#334155">comparisons needed to finish row j, for j = 1 through 10</text>'
  for (const g of [0, 15, 30, 45, 55]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  C.forEach((v: number, i: number) => {
    const x = x0 + i * 78
    const y = Y(v)
    const last = i === 9
    s += '<rect x="' + x + '" y="' + y + '" width="54" height="' + (base - y) + '" rx="4" fill="' + (last ? '#059669' : '#7c3aed') + '"/>'
    s += '<text x="' + (x + 27) + '" y="' + (y - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + v + '</text>'
    s += '<text x="' + (x + 27) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 46) + '" font-size="11.5" fill="#64748b">row length j</text>'
  s += '<text x="240" y="' + (base + 46) + '" font-size="11.5" font-weight="700" fill="#059669">green total: 1+2+3+4+5+6+7+8+9+10 = 55 comparisons for the whole 10-inch sheet</text>'
  s += '</svg>'
  return s
}

/* Body figure — the s-table reconstruction walk for n = 9. */
function rod72bReconWalkSvg(): string {
  let s = '<svg viewBox="0 0 880 248" role="img" aria-label="The s-table walk for a 9-inch rod: start at j equals 9 and read s of 9 equals 3, so sell a 3-inch piece worth 8 dollars and shrink the rod to 6. Read s of 6 equals 6, so sell the whole 6-inch piece worth 17 dollars and shrink the rod to 0. Stop and pocket 25 dollars — pieces 3 and 6, exactly the pinned reconstruction." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="232" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">reading the s-table backwards: shrink until you reach zero</text>'
  const boxes = [
    { cx: 150, big: 'j = 9', sub: 'read s[9] = 3', tone: '#2563eb' },
    { cx: 440, big: 'j = 6', sub: 'read s[6] = 6', tone: '#2563eb' },
    { cx: 730, big: 'j = 0', sub: 'stop — pocket $25', tone: '#059669' },
  ]
  boxes.forEach((b) => {
    s += '<rect x="' + (b.cx - 100) + '" y="84" width="200" height="72" rx="12" fill="#e2e8f0" stroke="' + b.tone + '" stroke-width="2"/>'
    s += '<text x="' + b.cx + '" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">' + b.big + '</text>'
    s += '<text x="' + b.cx + '" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + b.tone + '">' + b.sub + '</text>'
  })
  s += '<line x1="256" y1="120" x2="326" y2="120" stroke="#334155" stroke-width="1.8"/>'
  s += '<polygon points="334,120 322,114 322,126" fill="#334155"/>'
  s += '<text x="295" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">sell 3 in — $8</text>'
  s += '<line x1="546" y1="120" x2="616" y2="120" stroke="#334155" stroke-width="1.8"/>'
  s += '<polygon points="624,120 612,114 612,126" fill="#334155"/>'
  s += '<text x="585" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">sell 6 in — $17</text>'
  s += '<rect x="170" y="182" width="80" height="28" rx="14" fill="#2563eb"/>'
  s += '<text x="210" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3 in</text>'
  s += '<rect x="460" y="182" width="80" height="28" rx="14" fill="#059669"/>'
  s += '<text x="500" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">6 in</text>'
  s += '<text x="40" y="228" font-size="12.5" font-weight="700" fill="#1e293b">check: $8 + $17 = $25 = r(9) — the walk never lies</text>'
  s += '</svg>'
  return s
}

export const blocks72b: Block[] = [
  /* ---------- the naive recursion and its census ---------- */
  { kind: 'heading', text: "The Slow Way: A Recursion With No Memory" },
  { kind: 'para', text: "Part A left us with a formula and a promise. The formula says: try every first piece. The promise says: never miss the best plan. The most honest way to keep both is to let a computer try literally everything. Write a function that takes a rod of length $n$. If the rod is empty, return 0. Otherwise, try every first piece $i$, and ask the *same function* to plan the leftover $n - i$ inches. Keep the biggest total. This is a **recursion**: a function that calls itself on smaller copies of the same question." },
  { kind: 'para', text: "It feels airtight. It is airtight. Every split really does get checked, so the answer really is the best one. The trouble is not correctness. The trouble is the bill. Follow one call closely. Planning 4 inches asks for plans of 3, 2, 1 and 0 inches. Planning 3 inches asks for 2, 1 and 0. Planning 2 asks for 1 and 0. The same small questions get asked over and over, from many different corners. That pattern has a name: **overlapping subproblems** — the same little puzzles, solved again and again by a solver that cannot remember." },
  { kind: 'equation', latex: "r(n) \\;=\\; \\max_{1 \\le i \\le n} \\left( p_i + r(n - i) \\right), \\qquad r(0) = 0", note: "The rule the naive recursion follows literally: try every first piece, then ask a smaller rod for the rest. Correct on every step, wasteful on every repeat." },
  { kind: 'para', text: "Let us count the calls. Name the census $T(n)$: the number of calls the naive function makes for a rod of $n$ inches. One call arrives. It does one scrap of work. Then it spawns one smaller call for every possible first piece, from 1 up to $n$. So $T(n)$ is 1 plus the sum of all its children. Write it down and watch the pattern." },
  { kind: 'derivation', title: "Why the naive census doubles at every inch", statement: "Claim: the census doubles each inch — T(n) = 2ⁿ in this book\'s plain notation — so T(10) = 1024 calls.", steps: [
    { label: "Sol.", formula: "T(0) = 1", explanation: "A call on the empty rod returns 0 and spawns nothing. One call, zero children." },
    { label: "Now,", formula: "T(n) = 1 + \\sum_{1 \\le i \\le n} T(n-i)", explanation: "Every call pays one unit for itself, then spawns one call for each possible first piece." },
    { label: "So,", formula: "T(n-1) = \\sum_{0 \\le i \\le n-1} T(i)", explanation: "Rewrite the census of the next smaller rod: it covers every smaller size at least once." },
    { label: "So,", formula: "T(n) = 2\\,T(n-1)", explanation: "Split the big sum in two halves: 1 plus everything up to n-2 equals T(n-1), and T(n-1) appears again. Each inch doubles the bill." },
    { label: "Hence", formula: "T(10) = 1024", explanation: "Doubling from T(0) = 1 gives 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — the pinned census, read straight off the ladder." },
  ], result: "The naive census doubles per inch: T(n) = 2ⁿ, so T(10) = 1024 calls for a 10-inch rod." },
  { kind: 'figure', caption: "The doubling ladder, drawn from the pinned census. Each row is one rod length; each pill is the number of naive calls. Every extra inch doubles the pill. Ten inches already cost 1024 calls — more calls than cents in ten dollars.", svg: rod72bCallLadderSvg() },
  { kind: 'table', caption: "The pinned naive census. Doubling is invisible for two rows, annoying by six, and painful by ten.", head: ["Rod length $n$", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Naive calls $T(n)$", "2", "4", "8", "16", "32", "64", "128", "256", "512", "1024"]] },
  { kind: 'para', text: "Read the last row again: 1024 calls for a 10-inch rod. Each call is real work for a real computer. Now stretch the rod. Twenty inches would cost about a million calls. A hundred inches would need more calls than there are grains of sand on every beach on Earth. No faster processor saves you from a census that doubles. We must stop repeating the work, not just run the repeats quicker." },

  /* ---------- the memory trick ---------- */
  { kind: 'heading', text: "The Memory Trick: Write Answers On Sticky Notes" },
  { kind: 'para', text: "Here is the whole fix, and it fits on a sticky note. When the recursion finally answers a question, write the answer down. Before it starts any question, check the notes first. Answer on file? Reuse it for free. Answer missing? Compute it once, then file it. This trick is called **memoization** — the fancy word for keeping a cheat sheet of solved puzzles. The shelf of notes is the **memo**." },
  { kind: 'para', text: "Count what the shelf buys us. There is exactly one question per length: $r(1), r(2), \\ldots, r(n)$. Each gets computed once — one *paid visit* — and every later ask is a free read off the shelf. Our census charges exactly that way: one paid visit per length, cache hits free. So the memoized census is $\Theta(n)$. Say that out loud in five-year-old words: the cost grows in a straight, gentle line with $n$. Double the rod, double the visits. The 1024 calls for ten inches collapse to a count that merely matches the number of inches." },
  { kind: 'para', text: "Notice what did not change. The memoized version still starts at the top, at $r(n)$, and walks downward. It still checks every first piece. It is still, morally, the same honest search. The only new habit is writing answers down. Sometimes that tiny habit is all you need. But there is an even tidier way to run the same search — one with no recursion at all." },
  { kind: 'para', text: "Two styles, one goal. The memo works top-down: start at the big rod, tumble downward, and scribble notes on the way past. The table works bottom-up: start at the empty rod and build upward, one calm row at a time. Kids know both moves. Asking 'what is 9 + 4?' and counting down from 13 is top-down. Building 9, then 10, then 11, one step at a time, is bottom-up. The answers match. The habits differ. Bottom-up wins in practice because loops are cheaper than calls, and the fill order leaves nothing to chance." },

  /* ---------- bottom-up filling ---------- */
  { kind: 'heading', text: "Bottom-Up: Fill The Sheet In Order" },
  { kind: 'para', text: "Flip the direction. Instead of starting at the big rod and calling downward, start at the empty rod and fill upward. Write a little sheet with rows $r(0), r(1), r(2), \\ldots, r(n)$. Row 0 is free: the empty rod earns 0. To fill row $j$, try every first piece $i$ from 1 to $j$: candidate $p_i + r(j - i)$. Every candidate reads a *smaller* row — one you already finished. Keep the biggest candidate. This is the **bottom-up table**, and it is the same computation as the memo, just sorted into a calm fill order." },
  { kind: 'para', text: "The calm order is the discipline. Row $j$ touches only rows $0$ through $j - 1$, never an empty cell, never a bigger row. Fill the rows in increasing order and nothing can go wrong. Skip the order, and the sheet starts reading blanks. The picture below freezes row 4 mid-fill so you can see every arrow pointing backwards — smaller, finished, safe." },
  { kind: 'figure', caption: "The fill-order witness for row 4. Its four candidates are $p_1 + r(3) = 9$, $p_2 + r(2) = 10$, $p_3 + r(1) = 9$ and $p_4 + r(0) = 9$. Every arrow points to a strictly smaller, already-finished row. The winner is $5 + 5 = 10$: so $r(4) = 10$ with first piece 2 inches.", svg: rod72bFillOrderSvg() },
  { kind: 'para', text: "Count the work while the sheet fills. Row $j$ tries $j$ candidates, so row $j$ costs $j$ comparisons. The whole sheet costs $1 + 2 + 3 + \\cdots + n$. Add that staircase up and you get half of $n$ times $n + 1$. For $n = 10$: one plus two, plus three, all the way to ten, lands on exactly 55 inner loops. The full row-by-row census reads 1, 3, 6, 10, 15, 21, 28, 36, 45, 55." },
  { kind: 'derivation', title: "Counting the sheet\'s total work", statement: "Claim: filling rows 1 through $n$ costs $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$ comparisons.", steps: [
    { label: "Sol.", formula: "\\text{row } j \\text{ costs } j", explanation: "Row j tries every first piece from 1 to j, so it runs exactly j inner comparisons." },
    { label: "Now,", formula: "\\sum_{1 \\le j \\le n} j", explanation: "The sheet\'s bill is the sum of all the row costs — the staircase 1 through n." },
    { label: "So,", formula: "2 \\sum_{1 \\le j \\le n} j = n(n+1)", explanation: "Pair the staircase with its own reverse: 1+n, 2+(n-1), 3+(n-2). Every pair reads n+1, and there are n pairs." },
    { label: "Hence", formula: "\\sum_{1 \\le j \\le n} j = \\frac{n(n+1)}{2}", explanation: "Halve the doubled sum. For n = 10 that reads 10 times 11 over 2 = 55." },
  ], result: "The bottom-up sheet costs $\\frac{n(n+1)}{2}$ comparisons — 55 inner loops for $n = 10$, against 1024 naive calls." },
  { kind: 'figure', caption: "The inner-loop census, row by row. Each violet bar is one row\'s comparison count; the green bar is row 10, where the running total lands on the pinned 55. Compare that with the 1024-call ladder above: about 18.6 times fewer, with no recursion stack anywhere.", svg: rod72bLoopCensusSvg() },
  { kind: 'example', title: "Filling the first four rows, bottom-up", steps: [
    "Sol. Start at the known home base: $r(0) = 0$. Row 1 has one candidate: $p_1 + r(0) = 1 + 0 = 1$. So $r(1) = 1$ and the first piece is $s(1) = 1$.",
    "Now, row 2 tries $p_1 + r(1) = 1 + 1 = 2$, then $p_2 + r(0) = 5 + 0 = 5$. The bigger total is 5, so $r(2) = 5$ and $s(2) = 2$.",
    "So, row 3 tries $p_1 + r(2) = 1 + 5 = 6$, then $p_2 + r(1) = 5 + 1 = 6$, then $p_3 + r(0) = 8 + 0 = 8$. The winner is 8, so $r(3) = 8$ and $s(3) = 3$.",
    "So, row 4 tries $p_1 + r(3) = 1 + 8 = 9$, then $p_2 + r(2) = 5 + 5 = 10$, then $p_3 + r(1) = 8 + 1 = 9$, then $p_4 + r(0) = 9 + 0 = 9$. The winner is 10, so $r(4) = 10$ and $s(4) = 2$.",
    "Hence the sheet holds $r(1..4) = 1, 5, 8, 10$ and $s(1..4) = 1, 2, 3, 2$ — the pinned values, filled with $1 + 2 + 3 + 4 = 10$ comparisons.",
  ], answer: "Rows 1 through 4: $r = 1, 5, 8, 10$ and $s = 1, 2, 3, 2$, at a cost of 10 comparisons." },
  { kind: 'para', text: "Feel how the example moved. Each row leaned on the rows just above it. No row ever peeked ahead. No row was computed twice. And while filling, we quietly wrote down one extra fact per row: the winning first piece. That extra column looks like clutter now. On the next page it becomes the star of the show, because it lets us replay any best plan for free." },

  /* ---------- the s-table reconstruction ---------- */
  { kind: 'heading', text: "Reading The s-Table Backwards: The Cut List" },
  { kind: 'para', text: "The sheet with two columns has a name. Column one, $r(j)$, holds the best money for $j$ inches. Column two, $s(j)$, holds the *first piece* of a best plan for $j$ inches. The pinned tables, side by side, look like this." },
  { kind: 'table', caption: "The two pinned tables. $r(j)$ is the best total for $j$ inches; $s(j)$ is the first piece of the best plan — the first candidate to reach the maximum, scanning $i = 1$ upward.", head: ["Length $j$ (inches)", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Best revenue $r(j)$ (dollars)", "1", "5", "8", "10", "13", "17", "18", "22", "25", "30"], ["First piece $s(j)$ (inches)", "1", "2", "3", "2", "2", "6", "1", "2", "3", "10"]] },
  { kind: 'para', text: "One honest footnote before we walk. Ties happen. For $j = 5$, the plans 2 + 3 and 3 + 2 both earn 13. Our rule is *first argmax*: scanning $i = 1, 2, 3, \\ldots$, a candidate must be strictly bigger to replace the champion, so the smallest winning $i$ is kept. That is why $s(5) = 2$, not 3. Any tied plan earns the same money, but your cut list must match your table\'s tie rule, or your check will look wrong when it is right." },
  { kind: 'para', text: "Why store one small number per row instead of the whole plan? Space, mostly. A full plan for every length would copy long lists again and again. The s-column stores a single piece length per row — one digit, maybe two — and the walk rebuilds the whole plan from those tiny hints. It is cheaper to remember the first step than the whole staircase. That tiny-column habit shows up all over dynamic programming: store just enough to walk back." },
  { kind: 'para', text: "Now the walk. Start at $j = n$. Read $s(j)$: that is your first piece. Sell it, earn its price, and shrink the rod by $s(j)$. Repeat on the leftover. Stop when you hit zero. The two little columns contain every plan you will ever need, and the walk replays one in a handful of steps." },
  { kind: 'figure', caption: "The pinned walk for $n = 9$. Read $s(9) = 3$: sell a 3-inch piece for $p_3 = 8$, shrink to 6. Read $s(6) = 6$: sell the whole 6-inch piece for $p_6 = 17$, shrink to 0. Stop. Pieces 3 and 6 earn $8 + 17 = 25$, exactly $r(9)$.", svg: rod72bReconWalkSvg() },
  { kind: 'table', caption: "Four pinned reconstructions, read straight off the s-table. Each cut list is the *first-argmax* plan; tied plans would earn the same money.", head: ["Rod length $n$", "Pieces sold", "Money earned"], rows: [["9", "3, 6", "8 + 17 = 25 dollars"], ["8", "2, 6", "5 + 17 = 22 dollars"], ["7", "1, 6", "1 + 17 = 18 dollars"], ["10", "10 (whole rod)", "30 dollars"]] },
  { kind: 'para', text: "Check the last row, because it is the sneaky one. For $n = 10$, $s(10) = 10$: the best plan for the full 10-inch rod is to sell it *whole* for $p_{10} = 30$ dollars. No cuts at all. The table does not force you to cut; it only forces you to be right. A plan with pieces would have to beat 30, and nothing does." },
  { kind: 'para', text: "Step back and admire the shape of the whole trick. The naive recursion drowns at 1024 calls because it cannot remember. The memo remembers, and the census falls to $\Theta(n)$ paid visits. The bottom-up sheet remembers *in advance*, fills in one calm sweep of 55 comparisons, and leaves behind an s-table that replays the winning cut list for free. Same formula, same answers, wildly different bills. That trade — memory for speed — is the engine room of every dynamic program you will ever meet." },

  /* ---------- formula cards ---------- */
  { kind: 'heading', text: "The Four Formula Cards To Keep" },
  { kind: 'formula', name: "Optimal revenue recurrence", latex: "r(n) \\;=\\; \\max_{1 \\le i \\le n} \\left( p_i + r(n-i) \\right), \\qquad r(0) = 0", note: "Every plan is a first piece plus a best plan for the leftover inches. The empty rod earns zero." },
  { kind: 'formula', name: "Naive call census", latex: "T(n) = 1 + \\sum_{1 \\le i \\le n} T(n-i), \\qquad T(0) = 1", note: "The count doubles each inch: T(n) = 2ⁿ, so T(10) = 1024 calls for a 10-inch rod." },
  { kind: 'formula', name: "Bottom-up loop census", latex: "1 + 2 + \\cdots + n \\;=\\; \\frac{n(n+1)}{2}", note: "Row $j$ scans $j$ first pieces. For $n = 10$ the whole sheet costs 55 inner loops." },
  { kind: 'formula', name: "Memoized visit census", latex: "\\text{paid visits} \\in \\Theta(n)", note: "One paid visit per length; cache hits are free. 1024 naive calls collapse to a straight-line count in $n$." },
  { kind: 'formula', name: "Reconstruction rule", latex: "j \\leftarrow j - s[j]", note: "Read $s[j]$, sell that piece, shrink the rod, stop at 0. The s-table replays the best plan for free." },
  { kind: 'para', text: "Carry the cards, but carry the story too. Exams rarely ask for the formula cold. They ask what it *costs*, and why the cost fell. Say it once more, slowly, so it sticks: without memory the same question is paid for again and again, and the bill doubles per inch. With memory, every question is paid for once. The table is just the memory, sorted into an order where nothing is ever read before it is written." },
]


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
  s += '<rect x="224" y="84" width="70" height="34" rx="6" fill="#94a3b8"/>'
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
  s += '<text x="40" y="274" font-size="11.5" font-weight="700" fill="#334155">the equal split wins by a whole dollar — greedy trusted price-per-inch and lost.</text>'
  s += '<text x="40" y="290" font-size="11" font-weight="700" fill="#334155">for n = 6 the per-inch best is the 6-inch piece itself (17/6 ≈ 2.83): greedy stumbles right, wrong — never knowing which.</text>'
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


export const blocks72e: Block[] = [
  { kind: 'para', text: 'A last craft note closes the seat: the fill order is a CONTRACT, not a convenience. Nothing in TypeScript stops you from reading an unfinished cell, so the discipline lives in the order you choose and the review you give it. State the dependency, choose the order that never reads ahead, and then say the order out loud in a comment or a sentence, because the next reader deserves the same certainty the table gave you. Every table in this chapter was built twice — once in numbers, once in the sentence that justifies the walk.' },
]

export const blocks72f: Block[] = [
  { kind: 'para', text: 'The rod-cutter also earns a closing paragraph about what the table remembers versus what it forgets, because the pair of tables is a pair on purpose. The r table is the account book: one number per length, the best that length can ever earn. The s table is the diary: which first cut delivered that best. Delete the diary and the account still reads; delete the account and the diary is gibberish. Systems that need only the number can keep the account alone; systems that must SHOW the answer — the invoice, the cut list, the route — keep both. Knowing which you need before you build is a small act of engineering kindness.' },
  { kind: 'para', text: 'One more sentence on the discipline of the seeds, carried over from the fibonacci lesson and proven again here. The r table begins at zero: a rod of no length earns nothing, and the loop trusts that seed without ceremony. Every revenue figure in the pinned register descends from that one zero. When a table misbehaves, check the seed row first — this chapter has now made that advice twice, in two different tables, and the advice has never once been wrong.' },
]

export const blocks72g: Block[] = [
  { kind: 'para', text: 'One more honest paragraph before the quiz, about the word optimal and its scope. The r table is optimal for the pinned price list — change the prices and the whole table must be re-filled, because every revenue depends on the market it was priced in. The recurrence, the fill order and the reconstruction discipline survive the change untouched. That division — fragile numbers, durable machinery — is the reason this book pins its registers and re-derives them with an engine before any prose: the machinery is the lesson; the numbers are the witnesses. When the exam changes the price table, the student who learned the machinery re-fills the table in minutes, and the student who memorised the numbers is stranded.' },
]

export const blocks72h: Block[] = [
  { kind: 'para', text: 'And one closing sentence for the whole seat, addressed to the reader who will implement this next week: pick the bottom-up walk for production and keep the memo walk for explanation. The table is the shape your tests want — deterministic, order-explicit, easy to census. The memo walk is the shape your explanations want — it follows the story of one question downward and stops when the note answers. The pinned register carries both censuses for exactly that reason: 2 to the 10th calls to shock, 55 loops to price, 10 cells to trust.' },
]

export const blocks72i: Block[] = [
  { kind: 'para', text: 'A closing word about the pinned split table and its tiny imperfections, because honest tables have them. The s rule kept the FIRST argmax on ties, so some lengths could have shown a different equally-good split with a different rule, and the revenue would not move by a cent. The reconstruction walk therefore reports A split that is optimal, not THE split, and the phrase matters: DP certifies the value, and the companion table certifies one witness of that value. Exams that ask for the reconstruction always accept any optimal witness — but your own engine picks one deterministically, and that determinism is what makes the register checkable.' },
]
