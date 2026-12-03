type Term = (b: { x: 0 | 1; y: 0 | 1; z: 0 | 1 }) => 0 | 1
const x: Term = (b) => b.x, y: Term = (b) => b.y, z: Term = (b) => b.z
const N = (t: Term): Term => (b) => (t(b) ? 0 : 1)
const A = (...ts: Term[]): Term => (b) => (ts.every((t) => t(b)) ? 1 : 0)
const O = (...ts: Term[]): Term => (b) => (ts.some((t) => t(b)) ? 1 : 0)
const xp = N(x), yp = N(y), zp = N(z)
const m3 = (k: number): Term => A(k & 4 ? x : xp, k & 2 ? y : yp, k & 1 ? z : zp)
const sig = (list: number[]): Term => O(...list.map(m3))
const rows: { x: 0 | 1; y: 0 | 1; z: 0 | 1 }[] = []
for (let a = 0 as 0 | 1; a < 2; a++) for (let b = 0 as 0 | 1; b < 2; b++) for (let c = 0 as 0 | 1; c < 2; c++) rows.push({ x: a as 0 | 1, y: b as 0 | 1, z: c as 0 | 1 })
const eq = (f: Term, g: Term) => rows.every((r) => f(r) === g(r))
let fails = 0
const check = (name: string, ok: boolean) => { if (!ok) { console.log('FAIL', name); fails++ } }

// — 2-variable map (functions of x,y only; z ignored) —
const m2 = (k: number): Term => A(k & 2 ? x : xp, k & 1 ? y : yp)
const sig2 = (l: number[]) => O(...l.map(m2))
check('S2(1,3)=y', eq(sig2([1, 3]), y))
check("S2(0,2)=y'", eq(sig2([0, 2]), yp))
check('S2(2,3)=x', eq(sig2([2, 3]), x))
check("S2(0,1)=x'", eq(sig2([0, 1]), xp))
check('S2(0,1,2,3)=1', eq(sig2([0, 1, 2, 3]), () => 1))
check("algebra x'y' + xy' = y'", eq(O(A(xp, yp), A(x, yp)), yp))
check('algebra x\'y + xy = y', eq(O(A(xp, y), A(x, y)), y))

// — 3-variable pinned readings —
check("S(0,2,4,6)=z'", eq(sig([0, 2, 4, 6]), zp))
check('S(3,7)=yz', eq(sig([3, 7]), A(y, z)))
check("S(0,1,2,3)=x'", eq(sig([0, 1, 2, 3]), xp))
check('S(1,3,5,7)=z', eq(sig([1, 3, 5, 7]), z))
check('S(6,7)=xy', eq(sig([6, 7]), A(x, y)))
check('S(0..7)=1', eq(sig([0, 1, 2, 3, 4, 5, 6, 7]), () => 1))
check("algebra x'z + xz = z", eq(O(A(xp, z), A(x, z)), z))
check("derived pair {0,4} = y'z'", eq(sig([0, 4]), A(yp, zp)))
check("derived pair {2,6} = yz'", eq(sig([2, 6]), A(y, zp)))

// — cyclic flagship F —
const F = sig([0, 1, 2, 5, 6, 7])
check("F: {0,1}=x'y'", eq(sig([0, 1]), A(xp, yp)))
check("F: {0,2}=x'z'", eq(sig([0, 2]), A(xp, zp)))
check("F: {1,5}=y'z", eq(sig([1, 5]), A(yp, z)))
check("F: {2,6}=yz'", eq(sig([2, 6]), A(y, zp)))
check('F: {5,7}=xz', eq(sig([5, 7]), A(x, z)))
check('F: {6,7}=xy', eq(sig([6, 7]), A(x, y)))
check("coverA x'y' + yz' + xz == F", eq(O(A(xp, yp), A(y, zp), A(x, z)), F))
check("coverB x'z' + y'z + xy == F", eq(O(A(xp, zp), A(yp, z), A(x, y)), F))
// census of F over its six pairs
const pairs = [[0, 1], [0, 2], [1, 5], [2, 6], [5, 7], [6, 7]]
for (const c of [0, 1, 2, 5, 6, 7]) {
  const cnt = pairs.filter((p) => p.includes(c)).length
  check(`F census m${c} = 2`, cnt === 2)
}
// no quad inside F: every candidate quad touches a 0
const quads = [[0, 1, 4, 5], [1, 3, 5, 7], [3, 2, 7, 6], [2, 6, 0, 4], [0, 1, 3, 2], [4, 5, 7, 6]]
for (const q of quads) check(`F has no quad ${q.join(',')} inside`, !q.every((k) => [0, 1, 2, 5, 6, 7].includes(k)))
// exhaustive minimum-cover enumeration over the six pairs (cost = literals)
const masks = [] as { pairIdx: number[]; cost: number; cover: number[] }[]
for (let s = 0; s < 64; s++) {
  const chosen = [...Array(6)].map((_, i) => (s >> i) & 1).map((v, i) => (v ? i : -1)).filter((i) => i >= 0)
  const covered = new Set(chosen.flatMap((i) => pairs[i]))
  if ([0, 1, 2, 5, 6, 7].every((k) => covered.has(k))) masks.push({ pairIdx: chosen, cost: chosen.length * 2, cover: [...covered].sort((a, b) => a - b) })
}
const minCost = Math.min(...masks.map((c) => c.cost))
const mins = masks.filter((c) => c.cost === minCost)
check('F minimum cost = 6', minCost === 6)
check('F exactly two minimum covers', mins.length === 2)
check('F min covers are A and B', JSON.stringify(mins.map((c) => c.pairIdx).sort()) === JSON.stringify([[0, 3, 4], [1, 2, 5]].sort()))

// — G flagship —
const G = sig([1, 3, 4, 5, 7])
check("G: {1,3}=x'z", eq(sig([1, 3]), A(xp, z)))
check("G: {1,5}=y'z", eq(sig([1, 5]), A(yp, z)))
check('G: {3,7}=yz', eq(sig([3, 7]), A(y, z)))
check("G: {4,5}=xy'", eq(sig([4, 5]), A(x, yp)))
check('G: {5,7}=xz', eq(sig([5, 7]), A(x, z)))
check("coverP xy' + x'z + yz == G", eq(O(A(x, yp), A(xp, z), A(y, z)), G))
check("coverQ xy' + y'z + yz == G", eq(O(A(x, yp), A(yp, z), A(y, z)), G))
check("G = z + xy'", eq(O(z, A(x, yp)), G))
const gPairs = [[1, 3], [1, 5], [3, 7], [4, 5], [5, 7]]
const census: Record<number, number> = {}
for (const c of [1, 3, 4, 5, 7]) census[c] = gPairs.filter((p) => p.includes(c)).length
check('G census = {1:2,3:2,4:1,5:3,7:2}', JSON.stringify(census) === JSON.stringify({ 1: 2, 3: 2, 4: 1, 5: 3, 7: 2 }))
// quads inside G
const gQuads = quads.filter((q) => q.every((k) => [1, 3, 4, 5, 7].includes(k)))
check('G has exactly one quad = z-quad {1,3,5,7}', gQuads.length === 1 && JSON.stringify(gQuads[0]) === JSON.stringify([1, 3, 5, 7]))
// exhaustive minimum SOP of G over {z, xy'} and all pairs
const gTerms: { t: Term; cells: number[]; lits: number; name: string }[] = [
  { t: z, cells: [1, 3, 5, 7], lits: 1, name: 'z' },
  { t: A(x, yp), cells: [4, 5], lits: 2, name: "xy'" },
  ...gPairs.filter((p) => JSON.stringify(p) !== JSON.stringify([4, 5])).map((p, i) => ({ t: sig(p), cells: p, lits: 2, name: `pair${i}` })),
]
let best = Infinity; let bestSets: string[][] = []
for (let s = 1; s < 1 << gTerms.length; s++) {
  const chosen = gTerms.filter((_, i) => (s >> i) & 1)
  const cov = new Set(chosen.flatMap((c) => c.cells))
  if ([1, 3, 4, 5, 7].every((k) => cov.has(k))) {
    const cost = chosen.reduce((a, c) => a + c.lits, 0)
    if (cost < best) { best = cost; bestSets = [chosen.map((c) => c.name)] } else if (cost === best) bestSets.push(chosen.map((c) => c.name))
  }
}
check('G minimum literal cost = 3', best === 3)
check('G unique minimum = z + xy\'', bestSets.length === 1 && JSON.stringify(bestSets[0].sort()) === JSON.stringify(['z', "xy'"].sort()))
// literal-count claims
check('F canonical = 18 literal occurrences', 6 * 3 === 18)
check('G canonical = 15', 5 * 3 === 15)
console.log(fails === 0 ? 'ALL MATH CHECKS PASS' : `${fails} FAILURES`)
