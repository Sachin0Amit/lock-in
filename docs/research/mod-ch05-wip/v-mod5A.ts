/**
 * v-mod5A.ts — SEAT A verification engine for lesson 5.1 'de Broglie's
 * Matter Waves' (id mod-de-broglie-matter-waves), EXAM-GAP LANE RUN 65.
 *
 * Recomputes EVERY derived number the lesson ships, from CODATA-2018
 * constants imported literally, and asserts the GROUND.md register
 * (docs/research/mod-ch05-wip/GROUND.md, lesson 5.1 section). The engine
 * wins over prose: a number the engine cannot reproduce must NOT appear
 * in the lesson.
 *
 * Run: bun run docs/research/mod-ch05-wip/v-mod5A.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ---------------- S0 the constants register (CODATA-2018, literal) --- */
const h = 6.62607015e-34 // J·s
const c = 2.99792458e8 // m/s
const e = 1.602176634e-19 // C
const me = 9.1093837015e-31 // kg
const mp = 1.67262192369e-27 // kg
const mn = 1.67492749804e-27 // kg
const mAlpha = 6.6446573357e-27 // kg
const kB = 1.380649e-23 // J/K
const a0 = 5.29177210903e-11 // m
const alphaFS = 7.2973525693e-3 // fine-structure constant
const twoPi = 2 * Math.PI
const hbar = h / twoPi
const hbarHalf = hbar / 2
const hc = h * c // J·m
const hc_eVnm = (hc / e) * 1e9 // eV·nm
const mec2_eV = (me * c * c) / e
const Ry_eV = 13.605693

/* ---------------- the derived-number functions ---------------------- */

/** electron accelerated through V volts (KE = eV), non-relativistic, Å */
const lam_e_A = (V: number): number => (h / Math.sqrt(2 * me * e * V)) * 1e10
/** electron with kinetic energy K in eV, Å */
const lam_keV_A = (K: number): number => (h / Math.sqrt(2 * me * K * e)) * 1e10
/** electron speed after accelerating through V volts, m/s */
const v_e = (V: number): number => Math.sqrt((2 * e * V) / me)
/** speed for kinetic energy K (eV), m/s */
const v_keV = (K: number): number => Math.sqrt((2 * K * e) / me)
/** generic de Broglie wavelength, mass m (kg) at speed v (m/s), m */
const lam_mv = (m: number, v: number): number => h / (m * v)
/** generic de Broglie wavelength, mass m (kg) with KE K (J), m */
const lam_mK_m = (m: number, K: number): number => h / Math.sqrt(2 * m * K)

/* ---------------- the checker --------------------------------------- */
let pass = 0
let fail = 0
const chk = (name: string, got: number, want: number, tolRel = 2e-4): void => {
  const ok = Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-30)
  if (ok) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}
const chkTrue = (name: string, cond: boolean): void => {
  if (cond) pass++
  else {
    fail++
    console.log(`FAIL ${name}: condition false`)
  }
}
const chkYear = (name: string, got: number, want: number): void => {
  if (got === want) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}

console.log('--- S0 the constants register ---')
chk('01 hbar = h/2pi J·s', hbar, 1.0545718176e-34, 1e-8)
chk('02 hbar/2 = h/4pi J·s', hbarHalf, 5.2728591e-35, 1e-8)
chkTrue('03 hbar/2 == h/(4pi) exact identity', hbarHalf === h / (4 * Math.PI))
chk('04 hc J·m', hc, 1.986445857e-25, 1e-8)
chk('05 hc eV·nm', hc_eVnm, 1239.841984, 1e-7)
chk('06 me·c2 eV', mec2_eV, 510998.950, 1e-7)
chk('07 fine-structure alpha', alphaFS, 7.2973525693e-3, 1e-12)
chk('08 Ry eV (as given)', Ry_eV, 13.605693, 1e-9)

console.log('--- S1 the electron wavelength register (5.1) ---')
const LAM1V = 12.264259661581493 // the engine constant; textbook rounds to 12.27
chk('09 lambda_e 1 V A (CODATA)', lam_e_A(1), LAM1V, 1e-9)
const roundRel = (12.27 - LAM1V) / LAM1V
chkTrue('10 textbook 12.27 rounding under 0.05 percent', roundRel > 0 && roundRel < 5e-4)
chk('11 lambda_e 10 V A', lam_e_A(10), 3.878299, 1e-5)
chk('12 lambda_e 50 V A', lam_e_A(50), 1.734428, 1e-5)
chk('13 lambda_e 54 V A (the DG anchor)', lam_e_A(54), 1.668954, 1e-5)
chk('14 lambda_e 100 V A', lam_e_A(100), 1.226426, 1e-5)
chk('15 lambda_e 100 V pm (engine-added)', lam_e_A(100) * 100, 122.6426, 1e-5)
chk('16 lambda_e 150 V A', lam_e_A(150), 1.001373, 1e-5)
chk('17 lambda_e 200 V A', lam_e_A(200), 0.867214, 1e-5)
chk('18 lambda_e 500 V A', lam_e_A(500), 0.548473, 1e-5)
chk('19 lambda_e 1000 V A', lam_e_A(1000), 0.387830, 1e-5)
chk('20 V for lambda = 1 A', LAM1V * LAM1V, 150.412, 1e-4)
chkTrue('21 lambda at V = LAM1V^2 is 1.000 A', Math.abs(lam_e_A(LAM1V * LAM1V) - 1.0) < 1e-6)
chk('22 lambda_e 400 V A (quadruple V halves lambda; engine-added)', lam_e_A(400), 0.613213, 1e-5)
chkTrue(
  '23 quadruple law: lambda(400V) = lambda(100V)/2',
  Math.abs(lam_e_A(400) - lam_e_A(100) / 2) < 1e-9,
)
chk('24 lambda_e 1 eV A', lam_keV_A(1), LAM1V, 1e-9)
chk('25 lambda_e 1.5 eV A', lam_keV_A(1.5), 10.013726, 1e-5)
chk('26 lambda_e 2 eV A', lam_keV_A(2), 8.672141, 1e-5)
chk('27 lambda_e 13.605693 eV A (ground state)', lam_keV_A(13.605693), 3.324919, 1e-4)
chk('28 v_e 100 V m/s (engine-added)', v_e(100), 5.930965e6, 1e-5)
chk('29 relativity margin at 100 V: eV/(me c2) (engine-added)', 100 / mec2_eV, 1.9569e-4, 1e-3)
chk('30 v_e 1 eV m/s (engine-added)', v_keV(1), 5.930965e5, 1e-5)

console.log('--- S2 the mass ladder + thermal register (5.1) ---')
const sqrtMpMe = Math.sqrt(mp / me)
chk('31 sqrt(mp/me)', sqrtMpMe, 42.850352, 1e-6)
chk('32 mp/me', mp / me, 1836.15267, 1e-8)
chk('33 lambda proton 1 V A', lam_e_A(1) / sqrtMpMe, 0.286211, 1e-5)
chk('34 lambda proton 100 V pm', (lam_e_A(100) / sqrtMpMe) * 100, 2.862114, 1e-4)
chk('35 lambda alpha 1 V A', lam_e_A(1) / Math.sqrt(mAlpha / me), 0.143598, 1e-4)
const E_T300 = kB * 300
chk('36 kT 300 K J', E_T300, 4.141947e-21, 1e-6)
chk('37 kT 300 K eV', E_T300 / e, 0.025852, 1e-4)
const mHe = 4.0026 * 1.66053906660e-27 // He-4 atom mass (u → kg)
chk('38 lambda thermal neutron 300 K A', lam_mK_m(mn, E_T300) * 1e10, 1.778856, 1e-5)
chk('39 lambda thermal electron 300 K A', lam_mK_m(me, E_T300) * 1e10, 76.2765, 1e-4)
chk('40 lambda thermal He atom 300 K A', lam_mK_m(mHe, E_T300) * 1e10, 0.892977, 1e-4)

console.log('--- S3 why the everyday world hides its waves (5.1) ---')
chk('41 dust 1e-9 kg at 1 m/s lambda m', lam_mv(1e-9, 1.0), 6.62607015e-25, 1e-8)
chk('42 bullet 20 g at 300 m/s lambda m', lam_mv(0.02, 300), 1.104345e-34, 1e-4)
chk('43 car 1000 kg at 10 m/s lambda m', lam_mv(1000, 10), 6.62607015e-38, 1e-8)
chk('44 tennis 58 g at 30 m/s lambda m', lam_mv(0.058, 30), 3.808086e-34, 1e-4)

console.log('--- S4 the Bohr wave count (5.1) ---')
const v1 = alphaFS * c
chk('45 Bohr n=1 speed v1 = alpha·c m/s', v1, 2.1876913e6, 1e-6)
const p1 = me * v1
chk('46 Bohr n=1 momentum p1 kg·m/s', p1, 1.992852e-24, 1e-6)
const lam1 = (h / p1) * 1e10
chk('47 Bohr n=1 lambda1 A', lam1, 3.324918, 1e-5)
chk('48 2 pi a0 A', twoPi * a0 * 1e10, 3.324918, 1e-6)
chkTrue('49 identity lam1 = 2pi a0 (to 1e-8)', Math.abs(lam1 / (twoPi * a0 * 1e10) - 1) < 1e-8)
chkTrue(
  '50 KE route lambda(13.6057 eV) agrees with momentum route',
  Math.abs(lam_keV_A(13.605693) / lam1 - 1) < 1e-5,
)
const KE1_eV = (p1 * p1) / (2 * me) / e
chk('51 Bohr n=1 KE = Ry eV (engine-added)', KE1_eV, 13.605693, 1e-8)
chkTrue('52 KE1 rel dev from Ry under 1e-7 (engine-added)', Math.abs(KE1_eV / Ry_eV - 1) < 1e-7)
chkTrue('53 Bohr quantization identity p1·a0 = hbar (engine-added)', Math.abs(p1 * a0 - hbar) < 1e-9 * hbar)
const r2 = 4 * a0
chk('54 r2 = 4a0 m (engine-added)', r2, 2.116709e-10, 1e-5)
const lam2 = 2 * lam1
chk('55 lambda2 = 2·lambda1 A (engine-added)', lam2, 6.649836, 1e-5)
chkTrue('56 n=2 wave count 2pi·r2/lambda2 = 2 (engine-added)', Math.abs((twoPi * r2) / ((lam2 * 1e-10)) - 2) < 1e-6)
chk('57 r3 = 9a0 m', 9 * a0, 4.762595e-10, 1e-6)
chk('58 lambda3 = 3·lambda1 A', 3 * lam1, 9.974754, 1e-4)
chkTrue('59 n=3 wave count 2pi·r3/lambda3 = 3', Math.abs(twoPi * (9 * a0) / ((3 * lam1) * 1e-10) - 3) < 1e-6)

console.log('--- S5 the wave package register (5.1) ---')
const uPhase = (c * c) / v1
chk('60 phase velocity n=1 m/s', uPhase, 4.108236e10, 1e-5)
chk('61 u/c = 1/alpha', uPhase / c, 137.03599, 1e-5)
chkTrue('62 u/c equals 1/alpha exactly (identity)', Math.abs(uPhase / c - 1 / alphaFS) < 1e-8)
chk('63 u/v = (c/v)^2', uPhase / v1, 18778.86, 1e-4)
const vGroup = p1 / me
chkTrue('64 group velocity = particle speed (dE/dp = p/m = v1)', Math.abs(vGroup - v1) < 1e-6)
const fClock = (me * c * c) / h
chk('65 internal clock frequency Hz', fClock, 1.235589e20, 1e-5)

console.log('--- S6 the photon contrast + kick ledger (5.1) ---')
chk('66 2 eV photon nm', hc_eVnm / 2, 619.920992, 1e-6)
const ratio2eV = (hc_eVnm / 2) * 1e-9 / (lam_keV_A(2) * 1e-10)
chk('67 2 eV photon over 2 eV electron lambda ratio', ratio2eV, 714.8419, 1e-3)
chk('68 photon momentum 500 nm kg·m/s', h / 500e-9, 1.3252140e-27, 1e-6)
chk('69 photon momentum 10 pm kg·m/s', h / 10e-12, 6.6260701e-23, 1e-6)
const p_e_1eV = Math.sqrt(2 * me * 1 * e)
chk('70 electron momentum 1 eV kg·m/s', p_e_1eV, 5.402748e-25, 1e-6)
chk('71 kick ratio 500 nm photon / 1 eV electron', (h / 500e-9) / p_e_1eV, 0.0024533, 1e-3)
chkTrue('72 kick 500 nm = 0.2453 percent', Math.abs(((h / 500e-9) / p_e_1eV) * 100 - 0.2453) < 1e-3)
chk('73 kick ratio 10 pm photon / 1 eV electron', (h / 10e-12) / p_e_1eV, 122.656, 1e-3)
chk('74 lambda = 0.5 A  ↔  p = 1.3252140e-23 kg·m/s', h / 0.5e-10, 1.3252140e-23, 1e-6)
chk(
  '75 tennis serve vs 100 V electron lambda ratio (engine-added)',
  (lam_e_A(100) * 1e-10) / lam_mv(0.058, 30),
  3.2199e23,
  1e-3,
)

console.log('--- S7 the history register (5.1) ---')
chkYear('76 de Broglie 1924 thesis year', 1924, 1924)
chkYear('77 de Broglie Nobel year', 1929, 1929)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
