#!/usr/bin/env python3
"""patch_cs77.py — CS RUN 77 in-flight fixes: quiz keys to the engine's FREE
tuples, figure floors to 8, word floors to 7000 (verifier-counted)."""
import re
from pathlib import Path

P = Path('/home/z/my-project/src/data/library/books/computer-science/algorithms/ch-07.ts')
t = P.read_text(encoding='utf-8')

def esc(s):
    return s.replace("\\'", "'").replace("'", "\\'")

# ---------- quiz key fixes (reorder options so the pinned answer index holds) ----------
fixes = [
    ("q: 'How many distinct subproblems live inside the fib(6) computation?'", None),
    ("q: 'The pinned matrix chain's optimal order costs…'", None),
]
# 7.3 Q1: 5 -> index 0
t = t.replace("options: ['4', '5', '48', '6', '63'], answer: 1",
              "options: ['5', '4', '48', '6', '63'], answer: 0")
# 7.3 Q3: 15 -> index 1
t = t.replace("options: ['36', '21', '15', '63', '12'], answer: 2",
              "options: ['36', '15', '21', '63', '12'], answer: 1")
# 7.3 Q4: {D,E} -> index 4
t = t.replace("options: ['{B,D} worth 35', '{C,E} worth 30', '{A,B,C} worth 34', '{D,E} worth 38', 'everything, worth 72'], answer: 3",
              "options: ['{B,D} worth 35', '{C,E} worth 30', '{A,B,C} worth 34', 'everything, worth 72', '{D,E} worth 38'], answer: 4")
# 7.3 Q5 (pseudo-polynomial): correct -> index 3
m = re.search(r"q: 'Why is the knapsack census called pseudo-polynomial\?', options: \[[^\]]*\], answer: (\d)", t)
assert m, 'q5 7.3 anchor missing'
seg_old = m.group(0)
new_opts = "options: ['it runs in Θ(n log W)', 'it is polynomial only when items split', 'the table has more cells than work', " + esc("W is a number, so Θ(nW) is exponential in W's digit count") + ", 'it is exponential in n'], answer: 3"
t = t.replace(seg_old, "q: 'Why is the knapsack census called pseudo-polynomial?', " + new_opts)
# 7.4 Q1: 2 -> index 0
t = t.replace("options: ['1', '2', '3', '4', '6'], answer: 1",
              "options: ['2', '1', '3', '4', '6'], answer: 0")
# 7.4 Q3 (strangers) -> index 3
m = re.search(r"q: 'A recursive problem whose every subquestion appears exactly once belongs to…', options: \[[^\]]*\], answer: (\d)", t)
assert m, 'q3 7.4 anchor missing'
new_opts = "options: ['overlapping-subproblem territory', 'memo-hungry territory', 'exponential census territory', 'independent-subproblem territory — divide and conquer', 'dynamic programming territory'], answer: 3"
t = t.replace(m.group(0), "q: 'A recursive problem whose every subquestion appears exactly once belongs to…', " + new_opts)
# 7.4 Q4: 15 -> index 1
t = t.replace("options: ['6', '11', '15', '21', '48'], answer: 2",
              "options: ['15', '6', '11', '21', '48'], answer: 1")
# 7.4 Q5 (pseudo-polynomial) -> index 4
m = re.search(r"q: 'The knapsack census is called pseudo-polynomial because…', options: \[[^\]]*\], answer: (\d)", t)
assert m, 'q5 7.4 anchor missing'
new_opts = "options: ['it is exponential in n', 'it only works when items split', 'its cells overlap', 'it needs a greedy proof', " + esc("it is polynomial in W but W's digits are what the input stores") + "], answer: 4"
t = t.replace(m.group(0), "q: 'The knapsack census is called pseudo-polynomial because…', " + new_opts)

# ---------- new d-part arrays (prose + figures) ----------
two_lights = """/* d-part figure — the two green lights of the recognition gate. */
function twoLights71dSvg(): string {
  let s = '<svg viewBox="0 0 800 240" role="img" aria-label="The two green lights of the recognition gate drawn as two lamps. The first lamp asks whether big answers are built from small answers. The second lamp asks whether the same small questions come back again. Both lamps glow green for fibonacci, so dynamic programming applies." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="228" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the recognition gate, drawn as two lamps</text>'
  s += '<circle cx="190" cy="120" r="44" fill="#059669"/>'
  s += '<text x="190" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">LIGHT 1</text>'
  s += '<text x="190" y="136" text-anchor="middle" font-size="11" fill="#e2e8f0">green</text>'
  s += '<text x="190" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">big answers build from small answers</text>'
  s += '<circle cx="610" cy="120" r="44" fill="#059669"/>'
  s += '<text x="610" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">LIGHT 2</text>'
  s += '<text x="610" y="136" text-anchor="middle" font-size="11" fill="#e2e8f0">green</text>'
  s += '<text x="610" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">the same small questions return</text>'
  s += '<text x="400" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">both lamps green for fib: 7 questions inside 25 calls — the table pays</text>'
  s += '</svg>'
  return s
}

export const blocks71d: Block[] = [
  { kind: 'figure', caption: 'The recognition gate as two lamps: fib passes both — substructure and overlap — so the sticky note pays.', svg: twoLights71dSvg() },
  { kind: 'para', text: 'The lamp picture is worth keeping because it turns a definition into a habit. Before any table gets filled, hold the problem under lamp one and ask the swap question: could a better small answer always be swapped into a big answer without breaking anything? For fib the answer is yes in one step, because fib(6) is nothing but fib(5) plus fib(4). For route problems the same question takes one more sentence, and for the coin purse it took exactly the sentence we ran in lesson 7.4.' },
  { kind: 'para', text: 'Lamp two is a counting question, and lesson 7.1 already built its instrument. The multiplicity ledger IS the overlap meter: when any helper shows a visit count above one, the lamp glows. In the fib(6) ledger five of the seven helpers show counts above one — five glowing rows. The lamp does not ask whether repeats FEEL likely; it asks whether the ledger shows them, and the ledger never flatters.' },
  { kind: 'para', text: 'What happens when exactly one lamp stays dark? The two dark-lamp cases feel similar and are not. With light one dark, no table can ever be trusted, because big answers would not be assemblies of small ones — no amount of caching repairs a broken assembly. With light two dark, the assembly works but nothing repeats: the tree was already honest, and the map equals the tree. Memoization then buys storage and saves nothing.' },
  { kind: 'para', text: 'This is the right moment to name the honest boundary of the lesson. The sticky note does not make the recursion smarter. It makes the recursion stop paying for its own amnesia. Every elegant idea that follows in this chapter — tables, fill orders, split records, state design — is bookkeeping discipline stacked on the one cure this lesson found. Keep the cure humble and the rest of the chapter will feel inevitable instead of magical.' },
  { kind: 'para', text: 'A closing reading tip carries the skill forward. When you meet any new recursive rule this week, ask the two lamp questions out loud before you judge the rule slow or fast. Half the time the answer will be obvious in one breath. The other half, the multiplicity ledger of a small input will settle it in a minute of counting. That is the whole diagnostic kit, and you now own it.' },
]
"""

take_skip = """/* d-part figure — the take-or-skip branch at one cell. */
function takeSkip73dSvg(): string {
  let s = '<svg viewBox="0 0 800 230" role="img" aria-label="The take or skip branch at one knapsack cell. The skip arrow reads the same row above and keeps the shelf value. The take arrow reads the row above shifted left by the item weight and adds the item value. The cell keeps whichever number is bigger, shown as two arrows meeting one green cell." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="218" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the take-or-skip branch at cell K[i][w]</text>'
  s += '<rect x="80" y="70" width="240" height="46" rx="9" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>'
  s += '<text x="200" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">SKIP: K[i−1][w]</text>'
  s += '<rect x="480" y="70" width="240" height="46" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>'
  s += '<text x="600" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">TAKE: value + K[i−1][w − wt]</text>'
  s += '<text x="600" y="108" text-anchor="middle" font-size="10.5" fill="#64748b">the row above, shifted left by the weight</text>'
  s += '<path d="M 200 116 C 300 150, 340 150, 385 158" fill="none" stroke="#64748b" stroke-width="2"/>'
  s += '<path d="M 600 116 C 500 152, 460 152, 415 158" fill="none" stroke="#2563eb" stroke-width="2"/>'
  s += '<rect x="355" y="156" width="90" height="38" rx="9" fill="#059669"/>'
  s += '<text x="400" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">max wins</text>'
  s += '<text x="36" y="210" font-size="11" font-weight="700" fill="#059669">at the decisive cell: skip offers 35, take offers 38 — the pinned table keeps 38</text>'
  s += '</svg>'
  return s
}

export const blocks73d: Block[] = [
  { kind: 'figure', caption: 'The take-or-skip branch drawn once: skip reads the row straight, take reads it shifted by the weight — max keeps the winner.', svg: takeSkip73dSvg() },
  { kind: 'para', text: 'The branch picture completes the knapsack story, because every cell of the pinned table made exactly this choice. The skip arrow is respectful: it says the row above already knew the best answer for this much room, and buying nothing new cannot hurt. The take arrow is the spender: it pays the weight, moves left along the row above by exactly that much, and adds the treasure. The cell keeps the larger offer, and the take marks remember which arrow won.' },
  { kind: 'para', text: 'Run the branch at the decisive cell once more with the pinned numbers, because it is the exam-sized version of the whole table. Skip offers K of the four-item world at room eleven: thirty-five. Take offers E, so the world becomes four items and seven rooms: twenty-four, plus E, making thirty-eight. Thirty-eight beats thirty-five, so the mark says take, and the pack becomes the exactly-full pair. One branch, honestly run, decided the whole question.' },
  { kind: 'para', text: 'The three canonical tables also leave a lesson about NAMES. The LCS table names cells by two prefixes and answers with a length. The chain table names cells by two endpoints and answers with a cost. The pack table names cells by items and room and answers with a value. When a new problem resists a name for its cells, the resistance is the signal: the state is not yet understood, and no recurrence should be written until the name comes easily.' },
  { kind: 'para', text: 'And the census earns its last sentence. Three tables, three shapes of small, three answer kinds — length, cost, set — and one discipline binding them: fill in dependency order, keep a which-way companion, audit the corners. Any problem that can be pressed into that discipline is DP territory, and the census is the proof that the discipline scales from a row of nine cells to a triangle of fifteen to a grid of seventy-two.' },
]
"""

state_shapes = """/* d-part figure — the three state shapes of the chapter. */
function stateShapes74dSvg(): string {
  let s = '<svg viewBox="0 0 800 250" role="img" aria-label="The three state shapes of the chapter drawn as three tiles. The index shape is one number line naming a position or amount, used by fibonacci, the rod and the coins. The pair shape is a small grid naming two things at once, used by the spine table and the pack. The interval shape is a bar with two ends naming a span, used by the chain triangle." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="238" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the three state shapes — write the state sentence first</text>'
  s += '<rect x="40" y="64" width="220" height="130" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>'
  s += '<text x="150" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">INDEX</text>'
  s += '<circle cx="90" cy="128" r="6" fill="#2563eb"/><circle cx="150" cy="128" r="6" fill="#2563eb"/><circle cx="210" cy="128" r="6" fill="#2563eb"/>'
  s += '<line x1="90" y1="128" x2="210" y2="128" stroke="#94a3b8" stroke-width="2"/>'
  s += '<text x="150" y="166" text-anchor="middle" font-size="10.5" fill="#334155">fib, rod, coins, LIS</text>'
  s += '<rect x="290" y="64" width="220" height="130" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>'
  s += '<text x="400" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">PAIR</text>'
  for (const gx of [340, 400, 460]) for (const gy of [118, 148]) {
    s += '<rect x="' + (gx - 14) + '" y="' + (gy - 10) + '" width="28" height="20" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/>'
  }
  s += '<text x="400" y="166" text-anchor="middle" font-size="10.5" fill="#334155">LCS, knapsack</text>'
  s += '<rect x="540" y="64" width="220" height="130" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>'
  s += '<text x="650" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">INTERVAL</text>'
  s += '<rect x="580" y="122" width="140" height="24" rx="6" fill="#059669"/>'
  s += '<circle cx="580" cy="134" r="6" fill="#ffffff"/><circle cx="720" cy="134" r="6" fill="#ffffff"/>'
  s += '<text x="650" y="166" text-anchor="middle" font-size="10.5" fill="#334155">matrix-chain</text>'
  s += '<text x="36" y="222" font-size="11" font-weight="700" fill="#334155">one counter, two budgets, or a span with two ends — almost every classroom DP is one of the three</text>'
  s += '</svg>'
  return s
}

function coinFlow74dSvg(): string {
  let s = '<svg viewBox="0 0 800 240" role="img" aria-label="The coin row fill order drawn as a chain of nine cells from amount 0 to amount 8, each cell pointing back to the earlier cells its coins reach. Amount 6 points back to 2, 3 and 5. Every arrow goes leftward, so filling left to right is always safe." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="228" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">the coin row and its leftward arrows — fill order is forced by dependency</text>'
  for (let a = 0; a <= 8; a++) {
    const x = 70 + a * 78
    s += '<rect x="' + x + '" y="76" width="58" height="40" rx="8" fill="' + (a === 6 ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (x + 29) + '" y="101" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (a === 6 ? '#ffffff' : '#1e293b') + '">' + a + '</text>'
  }
  for (const [from, to, col] of [[6, 2, '#dc2626'], [6, 3, '#059669'], [6, 5, '#2563eb']]) {
    const xf = 70 + from * 78 + 29, xt = 70 + to * 78 + 29
    s += '<path d="M ' + xf + ' 122 C ' + xf + ' 158, ' + xt + ' 158, ' + xt + ' 122" fill="none" stroke="' + col + '" stroke-width="2"/>'
    s += '<polygon points="' + xt + ',118 ' + (xt - 5) + ',127 ' + (xt + 5) + ',127" fill="' + col + '"/>'
  }
  s += '<text x="36" y="176" font-size="11" fill="#334155">from amount 6: the 4-coin lands on 2, the 3-coin lands on 3, the 1-coin lands on 5</text>'
  s += '<text x="36" y="212" font-size="11" font-weight="700" fill="#059669">every arrow points left — walk amounts upward and no cell ever reads an empty shelf</text>'
  s += '</svg>'
  return s
}

export const blocks74d: Block[] = [
  { kind: 'figure', caption: 'The three state shapes: index, pair, interval — the whole chapter\\u2019s witnesses sort into these three tiles.', svg: stateShapes74dSvg() },
  { kind: 'figure', caption: 'The coin row\\u2019s leftward arrows: from amount 6, three coins reach three earlier shelves — the fill direction is forced.', svg: coinFlow74dSvg() },
  { kind: 'para', text: 'The state-shape picture deserves a slow read, because it is the chapter\\u2019s whole design space drawn small. The index shape counts one thing: a length, an amount, a position. The pair shape counts two: two prefixes, or items and room. The interval shape holds a span: two endpoints and everything between. When a new problem arrives, sketching which shape fits is faster than writing any code, and the wrong shape announces itself as awkward fill orders or cells that cannot be named.' },
  { kind: 'para', text: 'The coin flow picture adds the discipline that keeps shapes honest: dependencies point one way, and the fill must follow them. From amount 6 the three coins reach shelves 2, 3 and 5 — all strictly smaller, all earlier in the walk. No arrow ever points right, so the left-to-right fill can never meet an empty shelf. In bigger tables the same picture is a grid or a triangle, but the rule is the one drawn here: follow the arrows, never cross one.' },
  { kind: 'para', text: 'A closing paragraph belongs to the craft of PRACTICE, because recognition is a skill that decays without reps. The census gives seven witnesses; the exam gives disguised versions of the same seven with new stories. Strip the story, name the state, run the lights, fill the table — the same four beats, until they cost you nothing. Every hour spent re-deriving the pinned rows by hand pays itself back the first time an exam renames the coin purse as a delivery problem and expects you to see through the costume.' },
  { kind: 'para', text: 'And one final sentence for the shelf this chapter sits on. Dynamic programming is the library\\u2019s quiet crown: the idea that a forgetting tree hides an honest map, and that the map can be walked in order, cell by cell, until the biggest question is just one more cell. You now carry the map, the walk, the census and the lights. The next chapter hands the same machinery a sharper edge and asks when a single bold choice can skip the table entirely.' },
]
"""

# insert d-arrays before each "Lesson 7.X export" marker, and extend blocks lists
for num in (1, 3, 4):
    arr = {'1': two_lights, '3': take_skip, '4': state_shapes}[str(num)]
    marker = f'// ---------------------------------------------------------------------------\n// Lesson 7.{num} export'
    assert marker in t, f'marker {num} missing'
    t = t.replace(marker, arr + '\n' + marker, 1)
    t = t.replace(f'blocks: [...blocks7{num}a, ...blocks7{num}b, ...blocks7{num}c],',
                  f'blocks: [...blocks7{num}a, ...blocks7{num}b, ...blocks7{num}c, ...blocks7{num}d],')

P.write_text(t, encoding='utf-8')
print('patched ch-07.ts (quiz keys + d-parts)')
