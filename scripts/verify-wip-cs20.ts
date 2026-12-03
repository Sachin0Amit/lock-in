// verify-wip-cs20.ts — engine checks for CS RUN 20 orchestrator-solo seat 2.3-c
// witnesses (J column, H expansion, maxterm names, quiz arithmetic).
// All products written with explicit '.' for the mini-evaluator.
const bits = (i: number): [number, number, number] => [(i >> 2) & 1, (i >> 1) & 1, i & 1]
const vals: Record<string, number>[] = Array.from({ length: 8 }, (_, i) => {
  const [x, y, z] = bits(i)
  return { x, y, z }
})
const ev = (e: string, i: number): number => {
  const toJS = e.replace(/x'/g, '(1-x)').replace(/y'/g, '(1-y)').replace(/z'/g, '(1-z)')
    .replace(/\./g, ' & ').replace(/\+/g, ' | ')
  const f = new Function('x', 'y', 'z', 'return (' + toJS + ')')
  const [x, y, z] = bits(i)
  return f(x, y, z) as number
}
let P = 0, F = 0
const ok = (name: string, cond: boolean, detail = '') => { if (cond) P++; else { F++; console.log('FAIL ' + name + ' :: ' + detail) } }

// 1. J column [1,1,0,0,1,0,0,1] -> Sigma(0,1,4,7), Pi(2,3,5,6)
const Jcol = [1, 1, 0, 0, 1, 0, 0, 1]
const onesJ = Jcol.map((v, i) => [v, i] as [number, number]).filter(([v]) => v === 1).map(([, i]) => i)
const zerosJ = Jcol.map((v, i) => [v, i] as [number, number]).filter(([v]) => v === 0).map(([, i]) => i)
ok('J ones = {0,1,4,7}', JSON.stringify(onesJ) === '[0,1,4,7]', JSON.stringify(onesJ))
ok('J zeros = {2,3,5,6}', JSON.stringify(zerosJ) === '[2,3,5,6]', JSON.stringify(zerosJ))
const Jsop = "x'.y'.z' + x'.y'.z + x.y'.z' + x.y.z"
ok('J SOP equals column', Jcol.every((v, i) => ev(Jsop, i) === v))
const maxtermName = (i: number): string => {
  const [x, y, z] = bits(i)
  return `${x ? "x'" : 'x'}+${y ? "y'" : 'y'}+${z ? "z'" : 'z'}`
}
ok('M2 = x+y\'+z', maxtermName(2) === "x+y'+z", maxtermName(2))
ok('M3 = x+y\'+z\'', maxtermName(3) === "x+y'+z'", maxtermName(3))
ok('M5 = x\'+y+z\'', maxtermName(5) === "x'+y+z'", maxtermName(5))
ok('M6 = x\'+y\'+z', maxtermName(6) === "x'+y'+z", maxtermName(6))
const Jpos = "(x+y'+z).(x+y'+z').(x'+y+z').(x'+y'+z)"
ok('J POS equals column', Jcol.every((v, i) => ev(Jpos, i) === v))

// 2. H = xz + yz -> column [0,0,0,1,0,1,0,1], Sigma(3,5,7)
const H = 'x.z + y.z'
const Hcol = Array.from({ length: 8 }, (_, i) => ev(H, i))
ok('H column = [0,0,0,1,0,1,0,1]', JSON.stringify(Hcol) === '[0,0,0,1,0,1,0,1]', JSON.stringify(Hcol))
const onesH = Hcol.map((v, i) => [v, i] as [number, number]).filter(([v]) => v === 1).map(([, i]) => i)
ok('H ones = {3,5,7}', JSON.stringify(onesH) === '[3,5,7]', JSON.stringify(onesH))
const Hexp = "x'.y.z + x.y'.z + x.y.z"
ok('H expanded equals H', Hcol.every((v, i) => ev(Hexp, i) === v))
ok('H expansion row checks: 011 -> 1', ev(H, 3) === 1 && ev(Hexp, 3) === 1)
ok('H expansion row checks: 110 -> 0', ev(H, 6) === 0 && ev(Hexp, 6) === 0)

// 3. census names used in quiz/exercises
const colOf = (e: string) => Array.from({ length: 8 }, (_, i) => ev(e, i))
ok("m5 = xy'z one on row 101 only", JSON.stringify(colOf("x.y'.z")) === '[0,0,0,0,0,1,0,0]', JSON.stringify(colOf("x.y'.z")))
ok("M5 = x'+y+z' zero on row 101 only", JSON.stringify(colOf("x'+y+z'")) === '[1,1,1,1,1,0,1,1]', JSON.stringify(colOf("x'+y+z'")))
ok("m2 = x'yz' one on row 010 only", JSON.stringify(colOf("x'.y.z'")) === '[0,0,1,0,0,0,0,0]', JSON.stringify(colOf("x'.y.z'")))
ok("M2 = x+y'+z zero on row 010 only", JSON.stringify(colOf("x+y'+z")) === '[1,1,0,1,1,1,1,1]', JSON.stringify(colOf("x+y'+z")))

// 4. F' dual readings (quiz item 3 backing)
const Fcol = [0, 1, 0, 1, 0, 1, 0, 0]
const FpSigma = "x'.y'.z' + x'.y.z' + x.y'.z' + x.y.z' + x.y.z"
ok("F' = Sigma(0,2,4,6,7) equals 1-F", Fcol.every((v, i) => ev(FpSigma, i) === 1 - v))
const FpPi = "(x+y+z').(x+y'+z').(x'+y+z')"
ok("F' = Pi(1,3,5) equals 1-F", Fcol.every((v, i) => ev(FpPi, i) === 1 - v))

// 5. dual (x+y)(x'+z) is Pi(0,1,4,6) [part-b claim re-check]
const dualZeros = colOf("(x+y).(x'+z)").map((v, i) => [v, i] as [number, number]).filter(([v]) => v === 0).map(([, i]) => i)
ok("dual (x+y)(x'+z) zeros = {0,1,4,6}", JSON.stringify(dualZeros) === '[0,1,4,6]', JSON.stringify(dualZeros))

// 6. seat 2.R agent witnesses: H2 = x'y'z' + x'yz' + xy'z + xyz -> Sigma(0,2,5,7), Pi(1,3,4,6)
const H2 = "x'.y'.z' + x'.y.z' + x.y'.z + x.y.z"
const H2col = colOf(H2)
ok('2.R H2 column = [1,0,1,0,0,1,0,1]', JSON.stringify(H2col) === '[1,0,1,0,0,1,0,1]', JSON.stringify(H2col))
const H2pos = "(x+y+z').(x+y'+z').(x'+y+z).(x'+y'+z)"
ok('2.R H2 POS equals column', H2col.every((v, i) => ev(H2pos, i) === v))

// 7. seat 2.R agent witness K = y'z + yz' -> [0,1,1,0,0,1,1,0], K' = (y+z')(y'+z) XNOR
const K = "y'.z + y.z'"
const Kcol = colOf(K)
ok('K column = [0,1,1,0,0,1,1,0]', JSON.stringify(Kcol) === '[0,1,1,0,0,1,1,0]', JSON.stringify(Kcol))
const Kp = "(y+z').(y'+z)"
ok("K' = (y+z')(y'+z) equals 1-K", Kcol.every((v, i) => ev(Kp, i) === 1 - v))

console.log(`verify-wip-cs20: PASS ${P} / FAIL ${F}`)
if (F) process.exit(1)
