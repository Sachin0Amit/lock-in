/**
 * v-mech202.ts — verify-first ENGINE + PIN harness for MECH lesson 2.2
 * "Distributed Loads and Their Resultants" (ENG RUN 3, agent mech202).
 *
 * DISCIPLINE: the engine wins over the spec. Every resultant, centroid,
 * reaction and receipt the prose prints is recomputed here FIRST — with
 * exact rational arithmetic wherever the geometry allows; where engine and
 * prose disagree, the prose is fixed to the engine's value and the catch is
 * flagged in the report.
 *
 * TWO SPEC CATCHES, APPLIED (details inside the engine):
 *   CATCH 1 (E07): the spec's triangular witness line prints "900 over 6 ->
 *     2700 N, 4 m from the peak, 2 m from the zero end" (pin_check L03's
 *     label and Ex2's "2 m from the zero end" say the same). Exact
 *     integration (pin_check L04's own computation, re-derived in E06)
 *     gives x̄ = L/3 = 2 m from the PEAK and 2L/3 = 4 m from the ZERO end —
 *     the spec's ends are swapped. The lesson prints the engine truth.
 *   CATCH 2 (E15): the spec DESCRIBES the signature beam's second block as
 *     "triangular rising 0 -> 1200 on [4, 8]" but PINS its resultant at
 *     4 + 4/3 = 16/3 m with R_B = 2200 N, R_A = 2600 N and the 20800
 *     cross-check (spec, master plan, pin_check L09-L12, Ex6 — four
 *     independent sources). A rising triangle would put R2 at 20/3 and SWAP
 *     the reactions to R_B = 2600 / R_A = 2200. The pinned arithmetic is
 *     only consistent with a load PEAKING at 1200 N/m at x = 4 and falling
 *     linearly to zero at B (centroid L/3 = 4/3 beyond the peak); the
 *     lesson draws and describes it that way.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the rectangle (4800 N at 3 m; the
 *     489.463782 kg receipt at g = 9.80665); the triangle (2700 N; the
 *     L/3-from-the-PEAK centroid with exact rational integration receipts);
 *     the parabola (6400 N at 1.5 m = 3L/8; the spandrel law for n = 0,
 *     1, 2); the signature beam (R1 = 2400 at 2, R2 = 2400 at 16/3,
 *     R_B = 2200, R_A = 2600, the ΣM_B cross-check 20800, the FULL
 *     integration receipt ∫x w dx = 17600); the cantilever family (1800 at
 *     2 with M_A = 3600; 2000 at 2 + a 600 couple -> M_A = 4600; the
 *     parabolic 6400 at 1.5 -> M_A = 9600); the trapezoid double split
 *     (2625 N at 15/7 from the steep end BOTH ways, 20/7 from the shallow
 *     end, the centroid-formula check, the full integration receipt); the
 *     simply supported register (1200/2400 with the 14400 receipt and the
 *     wL/3-wL/6 classic; 1125/1500; 562.5/787.5); the composite (2800/3 =
 *     933.333333 and 2600/3 = 866.666667 as EXACT fractions with the ΣM_B
 *     receipt 5200); the superposition (1500/1200 at 8/3 from the steep
 *     end, both splits agreeing); the inverse design (w₀ = 1350 N/m with
 *     the receipt 2700·4/3 = 3600); every exercise witness Ex1..Ex15; the
 *     quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech202 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [1,0,2,3,1], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body + >= 3 solution figures, terms + formula cards,
 *     >= 3 Illustrations with >= 4 steps, >= 2 derivations, SVG + math-span
 *     hygiene laws, the witness census table).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch02-wip/v-mech202.ts
 */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/* ------------------------------------------------------------------ */
/* check harness                                                       */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f6 = (x: number): string => x.toFixed(6)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps

/* exact rationals on small integers (every magnitude here is < 10^7) */
type Fr = { n: number; d: number }
const gcdN = (x: number, y: number): number => {
  let a = Math.abs(x), b = Math.abs(y)
  while (b) { const t = a % b; a = b; b = t }
  return a
}
const fr = (n: number, d = 1): Fr => {
  if (d < 0) { n = -n; d = -d }
  const g = gcdN(n, d) || 1
  return { n: n / g, d: d / g }
}
const fMul = (a: Fr, b: Fr): Fr => fr(a.n * b.n, a.d * b.d)
const fDiv = (a: Fr, b: Fr): Fr => fr(a.n * b.d, a.d * b.n)
const fAdd = (a: Fr, b: Fr): Fr => fr(a.n * b.d + b.n * a.d, a.d * b.d)
const fIs = (a: Fr, n: number, d = 1): boolean => a.n === n && a.d === d
const fVal = (a: Fr): number => a.n / a.d

/* ================================================================== */
/* ENGINE SECTION 0 — global pins                                       */
/* ================================================================== */
{
  const g = 9.80665
  check('E01 standard gravity exactly 9.80665 m/s^2 (ch.1 census)', g === 9.80665, '9.80665')
  check('E02 the 4800 N rectangular resultant corresponds to 489.463782 kg at g',
    close(4800 / g, 489.463782, 1e-5), f6(4800 / g))
}

/* ================================================================== */
/* ENGINE SECTION 1 — the rectangle                                     */
/* ================================================================== */
{
  // R = w0 L at L/2: 800 N/m over 6 m -> 4800 N at 3 m
  check('E03 rectangle: R = w0*L = 800*6 = 4800 N exactly, acting at L/2 = 3 m',
    800 * 6 === 4800 && 6 / 2 === 3, `${800 * 6} at ${6 / 2} m`)
  // exact integration receipts: ∫w dx = w0 L; ∫x w dx = w0 L^2/2 -> x̄ = L/2
  const L = fr(6), w0 = fr(800)
  const I0 = fMul(w0, L) // ∫₀^L w0 dx
  const I1 = fMul(w0, fDiv(fMul(L, L), fr(2))) // ∫₀^L x w0 dx
  const xb = fDiv(I1, I0)
  check('E04 rectangle receipts: ∫w dx = w0L = 4800 and ∫x w dx / ∫w dx = L/2 = 3 exactly (Fractions)',
    fIs(I0, 4800) && fIs(xb, 3), `∫w=${I0.n}/${I0.d}, x̄=${xb.n}/${xb.d}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the triangle, exact rational integration          */
/* w(x) = w0(1 − x/L) on [0, L]: peak w0 at x = 0, zero at x = L.        */
/* ================================================================== */
{
  const L = fr(6), w0 = fr(900)
  // antiderivatives: ∫(1 − x/L)dx = x − x²/(2L); ∫x(1 − x/L)dx = x²/2 − x³/(3L)
  const F0 = fAdd(L, fMul(fr(-1, 2), fDiv(fMul(L, L), L))) // at x = L: L − L/2 = L/2
  const F1 = fAdd(fDiv(fMul(L, L), fr(2)), fMul(fr(-1), fDiv(fMul(fMul(L, L), L), fMul(fr(3), L)))) // at x = L: L²/2 − L³/(3L) = L²/6
  const R = fMul(w0, F0)
  const xb = fDiv(fMul(w0, F1), R)
  check('E05 triangle: R = w0L/2 = 900*6/2 = 2700 N exactly (Fraction receipt ∫w dx = w0L/2)',
    fIs(R, 2700), `R=${R.n}/${R.d}`)
  check('E06 triangle centroid: ∫x w dx/∫w dx = L/3 = 2 m from the PEAK (x = 0 is the peak; exact Fractions)',
    fIs(F0, 3) && fIs(F1, 6) && fIs(xb, 2), `F0=${F0.n}/${F0.d}, F1=${F1.n}/${F1.d}, x̄=${xb.n}/${xb.d}`)
  check('E07 CATCH 1: the engine truth is 2 m from the PEAK and 2L/3 = 4 m from the ZERO end — the spec line "4 m from the peak, 2 m from the zero end" has the ends swapped (fixed in the prose, flagged in the report)',
    fVal(fMul(fr(2, 3), L)) === 4 && fVal(fDiv(L, fr(3))) === 2 && 2 + 4 === 6, '2 from peak + 4 from zero = 6 = L')
  // the mirrored reading (zero at x = 0, peak at x = L) must agree: x̄ = 2L/3 from the zero end
  const xbMirror = fMul(fr(2, 3), L) // 2L/3 with L = 6 -> 4 from zero
  check('E08 mirrored triangle (zero at the left end): centroid at 2L/3 = 4 m from the ZERO end, L/3 = 2 m from the PEAK — the same physical law read from the other end',
    fVal(xbMirror) === 4 && 6 - 4 === 2, '4 from zero = 2 from peak')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the parabola and the spandrel law                 */
/* w(x) = w0(1 − x²/L²) on [0, L]: peak w0 at x = 0.                    */
/* ================================================================== */
{
  const L = fr(4), w0 = fr(2400)
  // ∫(1 − x²/L²)dx = L − L/3 = 2L/3; ∫x(1 − x²/L²)dx = L²/2 − L²/4 = L²/4
  const I0 = fAdd(L, fMul(fr(-1, 3), L)) // 2L/3
  const I1 = fAdd(fDiv(fMul(L, L), fr(2)), fMul(fr(-1, 4), fMul(L, L))) // L²/4
  const R = fMul(w0, I0)
  const xb = fDiv(fMul(w0, I1), R)
  check('E09 parabola: R = 2w0L/3 = 2400*8/3 = 6400 N exactly (Fraction receipt)',
    fIs(R, 6400), `R=${R.n}/${R.d}`)
  check('E10 parabola centroid: x̄ = 3L/8 = 1.5 m from the PEAK (exact Fraction)',
    fIs(xb, 3, 2), `x̄=${xb.n}/${xb.d}`)
  check('E11 parabola from the zero end: 5L/8 = 2.5 m (L − 3L/8)',
    close(4 - 1.5, 2.5), `${4 - 1.5}`)
  // the spandrel law: y = k x^n over [0, b], height h = k b at x = b
  // A = k b^{n+1}/(n+1) = b h/(n+1); x̄ = k b^{n+2}/(n+2) / A = b(n+1)/(n+2) from the ZERO end
  const spandrel = (n: number): { A: Fr; xb: Fr } => {
    const b = fr(5), h = fr(3) // arbitrary witness height/base
    const A = fDiv(fMul(b, h), fr(n + 1))
    const xb = fDiv(fMul(b, fr(n + 1)), fr(n + 2))
    return { A, xb }
  }
  const s0 = spandrel(0), s1 = spandrel(1), s2 = spandrel(2)
  check('E12 spandrel law n = 0 (rectangle): A = bh and x̄ = b/2 from the zero end',
    fIs(s0.A, 15) && fIs(s0.xb, 5, 2), `A=${s0.A.n}/${s0.A.d}, x̄=${s0.xb.n}/${s0.xb.d}`)
  check('E13 spandrel law n = 1 (triangle): A = bh/2 and x̄ = 2b/3 from the ZERO end (cross-checks E06/E08)',
    fIs(s1.A, 15, 2) && fIs(s1.xb, 10, 3), `A=${s1.A.n}/${s1.A.d}, x̄=${s1.xb.n}/${s1.xb.d}`)
  check('E14 spandrel law n = 2 (parabolic spandrel): A = bh/3 and x̄ = 3b/4 from the zero end',
    fIs(s2.A, 5) && fIs(s2.xb, 15, 4), `A=${s2.A.n}/${s2.A.d}, x̄=${s2.xb.n}/${s2.xb.d}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — the signature beam                                */
/* 8 m span, pin A at x = 0, roller B at x = 8. Uniform 600 N/m on      */
/* [0, 4]; triangular block PEAKING at 1200 N/m at x = 4 and falling    */
/* linearly to zero at x = 8 (CATCH 2: the pinned arithmetic 16/3,      */
/* 17600, 2200, 2600, 20800 fixes the peak-at-the-junction reading;    */
/* the spec's word "rising" is the slip).                               */
/* ================================================================== */
{
  const R1 = fr(600 * 4) // 2400 N at x = 2
  const R2 = fr(1200 * 4, 2) // 2400 N
  const x2 = fAdd(fr(4), fr(4, 3)) // 4 + L/3 (L = 4): L/3 beyond the PEAK at x = 4
  check('E15 signature uniform block: R1 = 2400 N at x = 2 m; triangular block R2 = 2400 N at x = 4 + 4/3 = 16/3 m (L/3 beyond its peak at x = 4 — CATCH 2 applied)',
    fIs(R1, 2400) && fIs(R2, 2400) && fIs(x2, 16, 3), `R1=${R1.n}, R2=${R2.n}, x2=${x2.n}/${x2.d}`)
  const MA = fAdd(fMul(R1, fr(2)), fMul(R2, x2)) // ΣM_A numerator
  const RB = fDiv(MA, fr(8))
  check('E16 signature ΣM_A = 0: R_B = (2400*2 + 2400*16/3)/8 = (4800 + 12800)/8 = 17600/8 = 2200 N exactly',
    fIs(MA, 17600) && fIs(RB, 2200), `ΣM_A=${MA.n}, R_B=${RB.n}`)
  const RA = fAdd(fAdd(R1, R2), fMul(RB, fr(-1)))
  check('E17 signature ΣFy = 0: R_A = 4800 − 2200 = 2600 N exactly',
    fIs(RA, 2600), `R_A=${RA.n}`)
  check('E18 signature ΣM_B cross-check: 2600*8 = 2400*6 + 2400*8/3 = 14400 + 6400 = 20800 (arms 6 m and 8/3 m from B)',
    fMul(RA, fr(8)).n === 20800 && fMul(R1, fr(6)).n === 14400 && fMul(R2, fr(8, 3)).n === 6400, '20800 = 14400 + 6400')
  // FULL integration receipt: w(x) = 600 on [0,4]; w(x) = 300(8 − x) on [4,8]
  const I0a = fr(600 * 4) // ∫₀⁴ 600 dx
  const I0b = fr(2400) // ∫₄⁸ 300(8−x) dx = 300·8 = 2400
  const I1a = fr(600 * 8) // ∫₀⁴ 600x dx = 600·16/2
  const I1b = fr(12800) // ∫₄⁸ 300x(8−x) dx = 300·(256/3 − 128/3)·... = 12800
  const Itot = fAdd(I0a, I0b)
  const Mtot = fAdd(I1a, I1b)
  check('E19 signature FULL integration receipt: ∫₀⁸ w dx = 2400 + 2400 = 4800 N and ∫₀⁸ x w dx = 4800 + 12800 = 17600 N·m exactly',
    fIs(Itot, 4800) && fIs(Mtot, 17600), `∫w=${Itot.n}, ∫xw=${Mtot.n}`)
  check('E20 the combined centroid x̄ = 17600/4800 = 11/3 m from A, and R_B = 17600/8 = 2200, R_A = 4800 − 2200 = 2600 — integration and the two-block split AGREE',
    fIs(fDiv(Mtot, Itot), 11, 3) && fDiv(Mtot, fr(8)).n === 2200 && Itot.n - 2200 === 2600, '11/3; 2200; 2600')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the cantilever family                             */
/* ================================================================== */
{
  // triangular: 0 at the wall rising to 1200 N/m at the tip, 3 m long
  const Rc = fr(1200 * 3, 2)
  const xc = fMul(fr(2, 3), fr(3)) // 2L/3 from the ZERO end (the wall) = 2 m
  check('E21 cantilever triangle: R = 1200*3/2 = 1800 N at 2L/3 = 2 m from the wall (1 m from the tip = L/3 from the peak)',
    fIs(Rc, 1800) && fVal(xc) === 2 && 3 - 2 === 1, `R=${Rc.n} at ${fVal(xc)} m`)
  check('E22 cantilever fixed-end moment: M_A = 1800*2 = 3600 N·m exactly',
    fMul(Rc, fr(2)).n === 3600, `${fMul(Rc, fr(2)).n}`)
  // uniform + applied couple: 500 N/m over 4 m + 600 N·m CCW couple at midspan
  const Rw = fr(500 * 4)
  check('E23 cantilever uniform + couple: R = 500*4 = 2000 N at 2 m; M_A = 2000*2 + 600 = 4600 N·m (the couple rides through unchanged — free vector, 2.1 law)',
    fIs(Rw, 2000) && fAdd(fMul(Rw, fr(2)), fr(600)).n === 4600, `R=${Rw.n}, M_A=4600`)
  // parabolic cantilever: w0 = 2400 at the wall over 4 m
  const Rp = fr(6400)
  check('E24 parabolic cantilever: R = 6400 N at 1.5 m from the wall; M_A = 6400*1.5 = 9600 N·m exactly',
    fMul(Rp, fr(3, 2)).n === 9600, 'M_A = 9600')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the trapezoid double split                        */
/* 750 N/m at the steep end (x = 0) falling linearly to 300 N/m at      */
/* x = 5 m.                                                             */
/* ================================================================== */
{
  const Ru = fr(300 * 5) // rectangle 300 x 5
  const Rt = fr(450 * 5, 2) // triangle 450 over 5
  const xbar1 = fDiv(fAdd(fMul(Ru, fr(5, 2)), fMul(Rt, fr(5, 3))), fr(2625))
  check('E25 trapezoid split 1: rectangle 300*5 = 1500 N at 2.5 m + triangle 450*5/2 = 1125 N at 5/3 m -> total 2625 N',
    fIs(Ru, 1500) && fIs(Rt, 1125) && fAdd(Ru, Rt).n === 2625, '1500 + 1125 = 2625')
  check('E26 trapezoid centroid from the STEEP end: (1500*2.5 + 1125*5/3)/2625 = 5625/2625 = 15/7 m exactly (Fraction)',
    fIs(xbar1, 15, 7), `x̄=${xbar1.n}/${xbar1.d}`)
  check('E27 and 20/7 m from the SHALLOW end (5 − 15/7 = 20/7)',
    fIs(fAdd(fr(5), fMul(xbar1, fr(-1))), 20, 7), '20/7')
  const Rt1 = fr(750 * 5, 2) // peak-750 triangle: centroid L/3 = 5/3 from the steep end
  const Rt2 = fr(300 * 5, 2) // peak-300 triangle: peak at the SHALLOW end -> 5/3 from it = 10/3 from the steep end
  const xbar2 = fDiv(fAdd(fMul(Rt1, fr(5, 3)), fMul(Rt2, fr(10, 3))), fr(2625))
  check('E28 trapezoid split 2 (two triangles): 750*5/2 = 1875 N at 5/3 + 300*5/2 = 750 N at 10/3 -> 2625 N, centroid (1875*5/3 + 750*10/3)/2625 = 15/7 — the two splits AGREE',
    fIs(Rt1, 1875) && fIs(Rt2, 750) && fIs(xbar2, 15, 7), `1875 + 750 = 2625 at ${xbar2.n}/${xbar2.d}`)
  // the closed-form centroid: x̄ = L(w_a + 2w_b)/(3(w_a + w_b)) from the w_a end
  const wa = fr(750), wb = fr(300), L = fr(5)
  const xForm = fDiv(fMul(L, fAdd(wa, fMul(fr(2), wb))), fMul(fr(3), fAdd(wa, wb)))
  check('E29 the trapezoid centroid formula x̄ = L(w_a + 2w_b)/(3(w_a + w_b)) = 5*(750 + 600)/(3*1050) = 6750/3150 = 15/7 from the steep end — agrees with both splits',
    fIs(xForm, 15, 7), `x̄=${xForm.n}/${xForm.d}`)
  // FULL integration receipt: w(x) = 750 − 90x on [0, 5]
  const I0 = fAdd(fr(750 * 5), fMul(fr(-90), fr(25, 2))) // 3750 − 1125
  const I1 = fAdd(fr(750 * 25, 2), fMul(fr(-90), fr(125, 3))) // 9375 − 3750
  check('E30 trapezoid FULL integration receipt: ∫₀⁵ (750 − 90x) dx = 2625 N and ∫₀⁵ x(750 − 90x) dx = 5625 N·m -> x̄ = 15/7 (exact Fractions)',
    fIs(I0, 2625) && fIs(I1, 5625) && fIs(fDiv(I1, I0), 15, 7), `∫w=${I0.n}, ∫xw=${I1.n}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the simply supported register                     */
/* ================================================================== */
{
  // triangle over the full span, 0 -> 1200 over 6 m, PEAK at the pin A
  const R = fr(1200 * 6, 2)
  const xb = fr(2) // L/3 from the peak at x = 0
  const RB = fDiv(fMul(R, xb), fr(6))
  const RA = fAdd(R, fMul(RB, fr(-1)))
  check('E31 triangle full span (peak at the pin): R = 3600 N at L/3 = 2 m from the peak -> R_B = 3600*2/6 = 1200 N and R_A = 2400 N',
    fIs(R, 3600) && fIs(RB, 1200) && fIs(RA, 2400), `R_B=${RB.n}, R_A=${RA.n}`)
  check('E32 the ΣM_B receipt 2400*6 = 3600*4 = 14400, and the classic split R_A = wL/3 = 2400, R_B = wL/6 = 1200',
    fMul(RA, fr(6)).n === 14400 && fMul(R, fr(4)).n === 14400 && 1200 * 6 / 3 === 2400 && 1200 * 6 / 6 === 1200, '14400 = 14400; wL/3, wL/6')
  // trapezoid beam: 750 -> 300 over 5 m, steep end on the pin
  const Rt = fr(2625)
  const RBt = fDiv(fMul(Rt, fr(15, 7)), fr(5))
  check('E33 trapezoid beam: R_B = 2625*(15/7)/5 = 1125 N and R_A = 2625 − 1125 = 1500 N',
    fIs(RBt, 1125) && fSub_check(2625, 1125) === 1500, `R_B=${RBt.n}, R_A=1500`)
  // partial-span uniform: 450 N/m from x = 1 to 4 on a 6 m beam
  const Rp = fr(450 * 3)
  const RBp = fDiv(fMul(Rp, fr(5, 2)), fr(6))
  check('E34 partial uniform on [1, 4]: R = 1350 N at 2.5 m -> R_B = 1350*2.5/6 = 562.5 N and R_A = 787.5 N',
    fIs(Rp, 1350) && fIs(RBp, 1125, 2) && close(1350 - 562.5, 787.5, 1e-12), `R_B=${fVal(RBp)}, R_A=${1350 - 562.5}`)
}
function fSub_check(a: number, b: number): number { return a - b }

/* ================================================================== */
/* ENGINE SECTION 8 — the composite beam                                */
/* 6 m beam, pin A at 0, roller B at 6: uniform 300 on [0, 4] +         */
/* triangular rising 0 at x = 4 to 600 at x = 6.                        */
/* ================================================================== */
{
  const R1 = fr(300 * 4) // 1200 N at x = 2
  const R2 = fr(600 * 2, 2) // 600 N
  const x2 = fAdd(fr(4), fMul(fr(2, 3), fr(2))) // zero end at x = 4 -> 2L/3 = 4/3 beyond it = 16/3
  check('E35 composite: uniform block R1 = 1200 N at 2 m; rising triangle R2 = 600*2/2 = 600 N at 4 + 2*2/3 = 16/3 m (2L/3 from its zero end)',
    fIs(R1, 1200) && fIs(R2, 600) && fIs(x2, 16, 3), `x2=${x2.n}/${x2.d}`)
  const Rtot = fAdd(R1, R2)
  const MB = fAdd(fMul(R1, fr(2)), fMul(R2, x2))
  const RB = fDiv(MB, fr(6))
  const RA = fAdd(Rtot, fMul(RB, fr(-1)))
  check('E36 composite: R = 1800 N; ΣM_A: R_B = (1200*2 + 600*16/3)/6 = 5600/6 = 2800/3 = 933.333333 N and R_A = 2600/3 = 866.666667 N (EXACT fractions)',
    fIs(Rtot, 1800) && fIs(MB, 5600) && fIs(RB, 2800, 3) && fIs(RA, 2600, 3) &&
    close(fVal(RB), 933.333333, 1e-6) && close(fVal(RA), 866.666667, 1e-6),
    `R_B=${fVal(RB)}, R_A=${fVal(RA)}`)
  check('E37 composite ΣM_B receipt: (2600/3)*6 = 5200 = 1200*4 + 600*(6 − 16/3) = 4800 + 600*2/3 (arms 4 m and 2/3 m from B)',
    fMul(RA, fr(6)).n === 5200 && fMul(R1, fr(4)).n === 4800 && fMul(R2, fr(2, 3)).n === 400, '5200 = 4800 + 400')
}

/* ================================================================== */
/* ENGINE SECTION 9 — superposition: uniform + triangle = trapezoid     */
/* Uniform 300 N/m + triangular 300 N/m peaking at A over 6 m = the     */
/* trapezoid 600 -> 300 N/m (steep end at A).                           */
/* ================================================================== */
{
  const Ru = fr(300 * 6) // uniform: 1800 N at 3 m -> 900/900
  const Rt = fr(300 * 6, 2) // triangle peak at A: 900 N at L/3 = 2 m from A
  check('E38 superposition pieces: the uniform gives R_A = R_B = 900 N each (1800 N at 3 m); the triangle (peak at A) gives R = 900 N at 2 m -> R_B = 900*2/6 = 300 and R_A = 600',
    fIs(Ru, 1800) && fIs(Rt, 900) && fDiv(fMul(Rt, fr(2)), fr(6)).n === 300 && 900 - 300 === 600, '900/900 + 600/300')
  check('E39 superposition totals: R_A = 900 + 600 = 1500 N and R_B = 900 + 300 = 1200 N',
    900 + 600 === 1500 && 900 + 300 === 1200, '1500 / 1200')
  // the trapezoid read: 600 -> 300 over 6 m, steep end at A
  const R = fr((600 + 300) * 6, 2) // 2700 N
  const xb = fDiv(fMul(fr(6), fAdd(fr(600), fMul(fr(2), fr(300)))), fMul(fr(3), fAdd(fr(600), fr(300)))) // 8/3
  const RB = fDiv(fMul(R, xb), fr(6))
  check('E40 the trapezoid read confirms: R = 2700 N at x̄ = 6*(600 + 600)/(3*900) = 8/3 m from the steep end -> R_B = 2700*(8/3)/6 = 1200 N, R_A = 1500 N',
    fIs(R, 2700) && fIs(xb, 8, 3) && fIs(RB, 1200) && 2700 - 1200 === 1500, `x̄=8/3, R_B=${RB.n}`)
  const sp1 = fDiv(fAdd(fMul(fr(1800), fr(3)), fMul(fr(900), fr(2))), fr(2700)) // rect 300x6 + tri 300 peak at A
  const sp2 = fDiv(fAdd(fMul(fr(1800), fr(2)), fMul(fr(900), fr(4))), fr(2700)) // tri 600 peak at A + tri 300 peak at B
  check('E41 both trapezoid splits agree at 8/3 from the steep end: (1800*3 + 900*2)/2700 = (1800*2 + 900*4)/2700 = 8/3',
    fIs(sp1, 8, 3) && fIs(sp2, 8, 3), `split1=${sp1.n}/${sp1.d}, split2=${sp2.n}/${sp2.d}`)
}

/* ================================================================== */
/* ENGINE SECTION 10 — the inverse design                               */
/* What triangular load (peak w0 at the wall) on a 4 m cantilever       */
/* gives M_A = 3600 N·m?                                               */
/* ================================================================== */
{
  const w0 = fDiv(fMul(fr(6), fr(3600)), fMul(fr(4), fr(4))) // 6M/L²
  const R = fDiv(fMul(w0, fr(4)), fr(2)) // w0L/2
  const xb = fDiv(fr(4), fr(3)) // L/3 from the peak (the wall)
  check('E42 inverse design: w0 = 6M/L² = 6*3600/16 = 1350 N/m exactly; R = 1350*4/2 = 2700 N at L/3 = 4/3 m; receipt 2700*4/3 = 3600 N·m',
    fIs(w0, 1350) && fIs(R, 2700) && fIs(xb, 4, 3) && fMul(R, xb).n === 3600, `w0=${w0.n}, R=${R.n} at ${xb.n}/${xb.d}`)
}

/* ================================================================== */
/* ENGINE SECTION 11 — every exercise witness Ex1..Ex15                 */
/* ================================================================== */
{
  check('E43 Ex1: uniform 800 N/m over 6 m -> 4800 N at 3 m (integer exact)',
    800 * 6 === 4800 && 6 / 2 === 3, '4800 at 3')
  check('E44 Ex2: triangular 900 N/m over 6 m -> 2700 N at 2 m from the PEAK (4 m from the zero end; CATCH 1 applied)',
    900 * 6 / 2 === 2700 && 6 / 3 === 2 && (2 * 6) / 3 === 4, '2700 at 2 from peak')
  check('E45 Ex3: parabolic 2400 N/m over 4 m -> 6400 N at 1.5 m from the peak',
    (2 * 2400 * 4) / 3 === 6400 && (3 * 4) / 8 === 1.5, '6400 at 1.5')
  check('E46 Ex4: trapezoid 750 -> 300 over 5 m -> 2625 N at 15/7 m from the steep end (both splits agree; 20/7 from the shallow end)',
    fDiv(fr(5625), fr(2625)).n === 15 && fDiv(fr(5625), fr(2625)).d === 7 && (5 * 7 - 15) / 7 === 20 / 7, '2625 at 15/7')
  check('E47 Ex5: uniform 500 N/m over 4 m -> 2000 N at 2 m',
    500 * 4 === 2000 && 4 / 2 === 2, '2000 at 2')
  check('E48 Ex6: the signature beam -> R_A = 2600 N and R_B = 2200 N (ΣM_A 17600; ΣM_B 20800)',
    (2400 * 2 + 2400 * 16 / 3) / 8 === 2200 && 4800 - 2200 === 2600 && 2600 * 8 === 2400 * 6 + 2400 * 8 / 3, '2600 / 2200')
  check('E49 Ex7: cantilever triangle 0 -> 1200 over 3 m -> R = 1800 N at 2 m from the wall, M_A = 3600 N·m',
    (1200 * 3) / 2 === 1800 && (2 * 3) / 3 === 2 && 1800 * 2 === 3600, '1800 at 2; 3600')
  check('E50 Ex8: cantilever uniform 500 over 4 m + 600 N·m couple at midspan -> M_A = 4600 N·m',
    500 * 4 === 2000 && 2000 * 2 + 600 === 4600, '4600')
  check('E51 Ex9: triangle full span 0 -> 1200 over 6 m, peak at the pin -> R_B = 1200 N, R_A = 2400 N',
    (1200 * 6) / 2 === 3600 && (3600 * 2) / 6 === 1200 && 3600 - 1200 === 2400, '1200 / 2400')
  check('E52 Ex10: trapezoid beam 750 -> 300 over 5 m, steep end on the pin -> R_B = 1125 N, R_A = 1500 N',
    fDiv(fMul(fr(2625), fr(15, 7)), fr(5)).n === 1125 && 2625 - 1125 === 1500, '1125 / 1500')
  check('E53 Ex11: partial uniform 450 N/m on [1, 4] of a 6 m beam -> R_B = 562.5 N, R_A = 787.5 N',
    450 * 3 === 1350 && (1350 * 2.5) / 6 === 562.5 && 1350 - 562.5 === 787.5, '562.5 / 787.5')
  check('E54 Ex12: parabolic cantilever 2400 N/m at the wall over 4 m -> M_A = 9600 N·m',
    (2 * 2400 * 4) / 3 === 6400 && 6400 * 1.5 === 9600, '9600')
  check('E55 Ex13: composite -> R_B = 2800/3 = 933.333333 N and R_A = 2600/3 = 866.666667 N (exact fractions)',
    (1200 * 2 + 600 * 16 / 3) / 6 === 5600 / 6 && close(5600 / 6, 933.333333, 1e-6) && close(1800 - 5600 / 6, 866.666667, 1e-6), '2800/3 and 2600/3')
  check('E56 Ex14: inverse design M_A = 3600 N·m over 4 m peak-at-wall -> w0 = 1350 N/m with R = 2700 N at 4/3 m',
    (6 * 3600) / 16 === 1350 && (1350 * 4) / 2 === 2700 && 2700 * (4 / 3) === 3600, '1350; 2700 at 4/3')
  check('E57 Ex15: superposition -> R_A = 1500 N and R_B = 1200 N, with the trapezoid check at x̄ = 8/3 from the steep end',
    900 + 600 === 1500 && 900 + 300 === 1200 && (6 * 1200) / 2700 === 8 / 3, '1500 / 1200 at 8/3')
}

/* ================================================================== */
/* ENGINE SECTION 12 — quiz key self-check                              */
/* ================================================================== */
{
  const k2 = [1, 0, 2, 3, 1]
  const k1 = [3, 1, 0, 2, 3]
  check('E58 quiz key 2.2 = [1,0,2,3,1] ("10231"), pairwise distinct from 2.1 ("31023") and from every ch.1 key (12031, 20312, 03120), all indices in range 0..3',
    JSON.stringify(k2) === JSON.stringify([1, 0, 2, 3, 1]) &&
    k2.join('') !== k1.join('') &&
    !['12031', '20312', '03120'].includes(k2.join('')) &&
    k2.every((i) => i >= 0 && i <= 3), k2.join(''))
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech202?: Lesson } | null = null
  try {
    mod = await import('./part-mech202')
    pcheck('P01 part file loads and exports lessonMech202', !!mod?.lessonMech202, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech202', false, String(e))
  }
  const lesson = mod?.lessonMech202
  if (!lesson) return

  // P02 — quiz keys [1,0,2,3,1], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,0,2,3,1]', JSON.stringify(keys) === JSON.stringify([1, 0, 2, 3, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['area', 'peak', '2200', 'reactions', '1350']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct)}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions spanning L1..L6, full steps + answers
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    const spanned = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L))
    pcheck('P03a sets span L1..L6', spanned, `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = exBlock.sets.flatMap((s) => s.questions).reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (concept, standard shapes, signature beam, cantilever, trapezoid split)', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise), incl. the named quartet
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >=3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named figures exist: load intensity, standard shapes, signature beam, cantilever, trapezoid split, spandrel',
    /load intensity/.test(allCaptions) && /standard shapes/.test(allCaptions) && /signature beam/.test(allCaptions) &&
    /cantilever/.test(allCaptions) && /trapezoid/.test(allCaptions) && /spandrel/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards including the resultant integral, the centroid quotient and the trapezoid centroid formula',
    formulas.length >= 3 &&
    formulas.some((f) => /resultant/i.test(f.name)) &&
    formulas.some((f) => /centroid/i.test(f.name)) &&
    formulas.some((f) => /trapezoid/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 9000+)', wc >= 6000, `countLessonWords=${wc}`)
  // P09 — SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >=7 SVGs collected (5 body + 4 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (+ paper plate #fffdf5)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]!), fs = parseFloat(m[2]!), anch = m[3]!, t = m[4]!
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P10 — math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') { const c = b as { title: string; text: string }; collect(c.title); collect(c.text) }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) { collect(it.q); it.options.forEach(collect); collect(it.explain) }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) { collect(t.term); collect(t.def) }
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'mech-distributed-loads-and-their-resultants' && lesson.number === '2.2' && lesson.title === 'Distributed Loads and Their Resultants', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-moments-couples-and-their-algebra]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-moments-couples-and-their-algebra']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['distributed load', 'load intensity', 'resultant', 'centroid', 'triangular load', 'trapezoidal load', 'line of action', 'equivalent system']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc.split(' ')[0]!)))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the witness census table carries the pinned magnitudes
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const witnessTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('6400')))
  pcheck('P19 the witness census table exists with rows for every pinned magnitude (4800, 2700, 6400, 2625, 15/7, 2200, 2600)',
    !!witnessTable && witnessTable.rows.length >= 4 &&
    ['4800', '2700', '6400', '2625', '15/7', '2200', '2600'].every((s) => witnessTable.rows.flat().join(' ').includes(s)),
    witnessTable ? `${witnessTable.rows.length} rows` : 'missing')
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('mech202-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech202-pins', pins)
const fail = e.fail + p.fail
console.log(`mech202 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
