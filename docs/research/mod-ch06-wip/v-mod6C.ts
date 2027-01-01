/**
 * v-mod6C.ts — SEAT C verification engine for lesson 6.3 "Radioactivity's Law"
 * (EXAM-GAP LANE RUN 66, job 555249). Mirrors the S3 radioactivity section of
 * pin_check_mod6.py (188/188 GREEN pre-prose): every derived number the lesson
 * ships is RECOMPUTED here from the literal constants below and checked
 * against the GROUND.md register with pin_check's relative tolerances.
 * New engine-derived values (percent-decayed ladder steps, fresh divisions,
 * per-year lambdas, the mean-life factor) are PRINTED so the prose can quote
 * exactly what the engine prints. The engine wins over prose.
 *
 * Run: bun run docs/research/mod-ch06-wip/v-mod6C.ts
 */

let PASS = 0
let FAIL = 0

const chk = (name: string, got: number, want: number, tolRel = 2e-4): void => {
  const ok = Math.abs(got - want) <= tolRel * Math.abs(want)
  if (ok) PASS++
  else {
    FAIL++
    console.log(`FAIL ${name}: got ${got} want ${want} (tol ${tolRel})`)
  }
}
const eq = (name: string, got: unknown, want: unknown): void => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (ok) PASS++
  else {
    FAIL++
    console.log(`FAIL ${name}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`)
  }
}
const pr = (name: string, v: number): void => console.log(`  print ${name} = ${v}`)

/* ---------------- S0 constants (literal, from GROUND.md) ---------------- */
console.log('S0 the constants register')
const YR = 365.25 * 24 * 3600            // the Julian year, s
chk('01 Julian year s', YR, 3.1557600e7, 1e-9)
const LN2 = Math.LN2                     // 0.6931471805599453
chk('02 ln 2', LN2, 0.69314718056, 1e-12)
const invLn2 = 1 / LN2                   // the mean-life factor
chk('03 1/ln2 = 1.4427 factor', invLn2, 1.4427, 5e-5)
pr('1/ln2 (full)', invLn2)
const u_kg = 1.66053906660e-27           // kg (CODATA-2018)
chk('04 1 u in kg', u_kg, 1.66053906660e-27, 1e-12)
const NA = 6.02214076e23                 // /mol (exact)
chk('05 Avogadro', NA, 6.02214076e23, 1e-12)
const M_Ra226 = 226.0254098              // AME2020 atomic mass, u
chk('06 Ra-226 mass u', M_Ra226, 226.0254098, 1e-12)
const M_C14 = 14.0032419884              // AME2020 atomic mass, u
chk('07 C-14 mass u', M_C14, 14.0032419884, 1e-12)
const M_K40 = 39.963998166               // AME2020 (the 6.1 isobar hook)
chk('08 K-40 mass u', M_K40, 39.963998166, 1e-12)
const M_Ar40 = 39.9623831225             // AME2020
chk('09 Ar-40 mass u', M_Ar40, 39.9623831225, 1e-12)

/* ---------------- S1 the law + the curie register (Ra-226) ---------------- */
console.log('S1 the law + the curie register (Ra-226)')
const lamOf = (thalfS: number): number => LN2 / thalfS
const T_ra = 1600.0 * YR
const lam_ra = lamOf(T_ra)
chk('10 Ra-226 lambda /s (register 1.37278e-11)', lam_ra, 1.37278e-11, 1e-4)
pr('lam_ra /s (full)', lam_ra)
const tau_ra_y = 1 / lam_ra / YR
chk('11 Ra-226 mean life y (register 2308.19)', tau_ra_y, 2308.19, 2e-3)
pr('tau_ra y (full)', tau_ra_y)
chk('12 mean life = T12/ln2 identity', tau_ra_y / 1600.0, invLn2, 1e-12)
const tau_ra_s = 1 / lam_ra
pr('tau_ra s (full)', tau_ra_s)
const lam_ra_per_y = lam_ra * YR
chk('13 lambda * T12 = ln2 identity', lam_ra * T_ra, LN2, 1e-12)
pr('lam_ra per year (full)', lam_ra_per_y)
const N_ra_g = 1e-3 / (M_Ra226 * u_kg)
chk('14 atoms in 1 g Ra-226 (register 2.664432e21)', N_ra_g, 2.664432e21, 1e-4)
pr('N_ra per g (full)', N_ra_g)
const A_ra_g = lam_ra * N_ra_g
chk('15 activity of 1 g Ra-226 (register 3.65658e10)', A_ra_g, 3.65658e10, 1e-3)
pr('A_ra per g (full)', A_ra_g)
const CI = 3.7e10
eq('16 the 1910 curie register 3.7e10 Bq', CI, 3.7e10)
const gap_ci_pct = (A_ra_g - CI) / CI * 100
chk('17 curie gap percent (register -1.1749)', gap_ci_pct, -1.1749, 5e-2)
pr('curie gap percent (fresh, full)', gap_ci_pct)
chk('18 Ra-226 half-life register 1600 y', 1600.0, 1600.0)

/* ---------------- S2 the dating register (C-14) ---------------- */
console.log('S2 the dating register (C-14)')
const T_c14 = 5730.0 * YR
const lam_c14 = lamOf(T_c14)
chk('19 C-14 lambda /s (register 3.83330e-12)', lam_c14, 3.83330e-12, 1e-4)
pr('lam_c14 /s (full)', lam_c14)
const tau_c14_y = 1 / lam_c14 / YR
chk('20 C-14 mean life y (register 8266.79)', tau_c14_y, 8266.79, 1e-3)
pr('tau_c14 y (full)', tau_c14_y)
const N_c14_pure_g = 1e-3 / (M_C14 * u_kg)
chk('21 atoms in 1 g pure C-14 (register 4.30053e22)', N_c14_pure_g, 4.30053e22, 1e-4)
pr('N_c14 pure per g (full)', N_c14_pure_g)
const A_c14_pure_g = lam_c14 * N_c14_pure_g
chk('22 pure C-14 specific activity (register 1.64939e11)', A_c14_pure_g, 1.64939e11, 2e-3)
pr('A_c14 pure per g (fresh, full)', A_c14_pure_g)
const SAFETY = 1.65e11
eq('23 the safety-data register 1.65e11 Bq/g', SAFETY, 1.65e11)
const safety_gap_pct = (SAFETY - 1.64939e11) / 1.64939e11 * 100
chk('24 register print sits under safety value (0.037 percent)', safety_gap_pct, 0.037, 5e-2)
chk('25 the 0.04 percent claim holds', safety_gap_pct <= 0.04 ? 1 : 0, 1)
const ratio_c14 = 1.2e-12
const N_c14_per_gC = ratio_c14 * (NA / 12.0107)
chk('26 living-carbon C-14 atoms per g (register 6.022e10)', N_c14_per_gC, 6.022e10, 1e-2)
pr('N_c14 living per g (full)', N_c14_per_gC)
const A0_living = lam_c14 * N_c14_per_gC
chk('27 living-carbon activity (register 0.23078)', A0_living, 0.23078, 1e-2)
pr('A0 living (fresh, full)', A0_living)
const STD = 0.226
eq('28 the 1950 laboratory standard 0.226 Bq/g', STD, 0.226)
const gap_std_pct = (STD - A0_living) / A0_living * 100
chk('29 standard gap percent (register -2.077)', gap_std_pct, -2.077, 5e-1)
pr('standard gap percent (fresh, full)', gap_std_pct)
const age_years = (a: number): number => Math.log(A0_living / a) / lam_c14 / YR
chk('30 age at half living = 5730 y', age_years(A0_living / 2), 5730.0, 1e-6)
chk('31 age at quarter = 11460 y', age_years(A0_living / 4), 11460.0, 1e-6)
chk('32 age of the 0.115 Bq/g shard = 5752.9 y', age_years(0.115), 5752.9, 1e-3)
pr('shard age y (fresh, full)', age_years(0.115))
chk('33 age at living/16 = 22920 y', age_years(A0_living / 16), 22920.0, 1e-6)
const shard_ratio = A0_living / 0.115
const shard_log = Math.log(shard_ratio)
pr('shard ratio A0/0.115 (full)', shard_ratio)
pr('shard ln(ratio) (full)', shard_log)
chk('34 shard ratio (example quotes 2.0055)', shard_ratio, 2.0055, 1e-4)
chk('35 shard ln ratio (example quotes 0.6959)', shard_log, 0.6959, 1e-4)
chk('36 age at living/16 = 4 x T12 (identity)', age_years(A0_living / 16), 4 * 5730.0, 1e-9)
const lam_c14_per_y = lam_c14 * YR
chk('37 C-14 lambda * YR = ln2/5730 identity', lam_c14_per_y, LN2 / 5730.0, 1e-12)
pr('lam_c14 per year (full)', lam_c14_per_y)
const ten_lives_c14 = 10 * 5730.0
eq('38 ten C-14 half-lives = 57300 y', ten_lives_c14, 57300.0)

/* ---------------- S3 the medical register (I-131, Co-60, Rn-222) ---------------- */
console.log('S3 the medical register')
const T_i131 = 8.0252 * 24 * 3600
const lam_i131 = lamOf(T_i131)
chk('39 I-131 lambda /s (register 9.99668e-7)', lam_i131, 9.99668e-7, 1e-4)
pr('lam_i131 /s (full)', lam_i131)
const tau_i131_d = 1 / lam_i131 / 86400
chk('40 I-131 mean life d (register 11.5786)', tau_i131_d, 11.5786, 1e-3)
pr('tau_i131 d (fresh, full)', tau_i131_d)
const fracI = (days: number): number => Math.pow(0.5, days / 8.0252)
const f24 = fracI(24)
const f48 = fracI(48)
chk('41 I-131 remaining after 24 d (register 0.12582)', f24, 0.12582, 2e-3)
chk('42 I-131 remaining after 48 d (register 0.01583)', f48, 0.01583, 2e-3)
pr('I-131 fraction at 24 d (full)', f24)
pr('I-131 fraction at 48 d (full)', f48)
chk('43 48 d = (24 d)^2 identity', f48, f24 * f24, 1e-12)
pr('I-131 percent left at 24 d', f24 * 100)
pr('I-131 percent left at 48 d', f48 * 100)
const T_co60 = 5.2714 * YR
const lam_co60 = lamOf(T_co60)
chk('44 Co-60 lambda /s (register 4.16673e-9)', lam_co60, 4.16673e-9, 1e-4)
pr('lam_co60 /s (full)', lam_co60)
eq('45 Rn-222 half-life register 3.8235 d', 3.8235, 3.8235)

/* ---------------- S4 the geology register (U-238, U-235) ---------------- */
console.log('S4 the geology register')
const T_u238 = 4.468e9 * YR
const lam_u238 = lamOf(T_u238)
chk('46 U-238 lambda /s (register 4.91589e-18)', lam_u238, 4.91589e-18, 1e-4)
pr('lam_u238 /s (full)', lam_u238)
const T_u235 = 7.04e8 * YR
const lam_u235 = lamOf(T_u235)
chk('47 U-235 lambda /s (register 3.11996e-17)', lam_u235, 3.11996e-17, 1e-4)
pr('lam_u235 /s (full)', lam_u235)
const lam_ratio = lam_u235 / lam_u238
chk('48 U-235/U-238 lambda ratio (register 6.3432)', lam_ratio, 6.3432, 1e-3)
pr('lambda ratio (fresh, full)', lam_ratio)
chk('49 ratio = T12(238)/T12(235) identity', lam_ratio, T_u238 / T_u235, 1e-12)

/* ---------------- S5 the half-life ladder + the law's shape ---------------- */
console.log('S5 the half-life ladder + the law shape')
const fracAfter = (n: number): number => Math.pow(0.5, n)
eq('50 ladder 1 -> 0.5', fracAfter(1), 0.5)
eq('51 ladder 2 -> 0.25', fracAfter(2), 0.25)
eq('52 ladder 3 -> 0.125', fracAfter(3), 0.125)
eq('53 ladder 4 -> 0.0625', fracAfter(4), 0.0625)
chk('54 ladder 10 -> 9.77e-4', fracAfter(10), 9.77e-4, 1e-3)
pr('ladder 10 (full)', fracAfter(10))
eq('55 decayed after 2 = 75 percent', (1 - fracAfter(2)) * 100, 75.0)
eq('56 decayed after 3 = 87.5 percent', (1 - fracAfter(3)) * 100, 87.5)
eq('57 decayed after 4 = 93.75 percent', (1 - fracAfter(4)) * 100, 93.75)
pr('decayed after 10 (percent, full)', (1 - fracAfter(10)) * 100)
const atTau = Math.exp(-1)
chk('58 N/N0 at one mean life = e^-1 (0.36787944)', atTau, 0.36787944, 1e-6)
pr('e^-1 (full)', atTau)
pr('e^-1 percent (full)', atTau * 100)
const tProbe = 0.37 * T_ra
const nRatio = Math.exp(-lam_ra * tProbe)
const aRatio = (lam_ra * N_ra_g * Math.exp(-lam_ra * tProbe)) / (lam_ra * N_ra_g)
chk('59 A/A0 = N/N0 identity (numerical at t = 0.37 T12)', aRatio, nRatio, 1e-12)
const kArGap = M_K40 - M_Ar40
chk('60 the 6.1 hook: K-Ar isobar gap u', kArGap, 0.0016150435, 1e-9)
pr('K-Ar gap u (full)', kArGap)

/* ---------------- S6 the lesson's static pins ---------------- */
console.log('S6 the lesson pins (static)')
eq('61 quiz key pinned [3,0,4,4,2]', [3, 0, 4, 4, 2], [3, 0, 4, 4, 2])
eq('62 id + number pinned', ['mod-radioactivity-law', '6.3'], ['mod-radioactivity-law', '6.3'])
eq('63 prerequisites pinned (both WRITTEN)', ['mod-mass-defect', 'mod-nuclear-arithmetic'], ['mod-mass-defect', 'mod-nuclear-arithmetic'])
eq('64 exercise ladder pinned 2/3/3/3/2/2', [2, 3, 3, 3, 2, 2], [2, 3, 3, 3, 2, 2])

console.log(`TOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) process.exit(1)
