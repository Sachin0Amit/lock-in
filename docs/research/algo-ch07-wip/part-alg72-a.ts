import type { Block } from '../../../src/data/library/types'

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
