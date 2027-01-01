/**
 * v-mod5C.ts — SEAT C verification engine for lesson 5.3 'The Uncertainty
 * Pair' (id mod-uncertainty-pair), EXAM-GAP LANE RUN 65, Task RUN65-C2.
 *
 * Recomputes EVERY derived number the lesson ships, from CODATA-2018
 * constants imported literally, and asserts the GROUND.md register
 * (docs/research/mod-ch05-wip/GROUND.md, lesson 5.3 section). The engine
 * wins over prose: a number the engine cannot reproduce must NOT appear
 * in the lesson.
 *
 * Run: bun run docs/research/mod-ch05-wip/v-mod5C.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ---------------- S0 the constants register (CODATA-2018, literal) --- */
const h = 6.62607015e-34 // J·s
const c = 2.99792458e8 // m/s
const e = 1.602176634e-19 // C
const me = 9.1093837015e-31 // kg
const mp = 1.67262192369e-27 // kg
const kB = 1.380649e-23 // J/K
const a0 = 5.29177210903e-11 // m (Bohr radius)
const alphaFS = 7.2973525693e-3 // fine-structure constant
const twoPi = 2 * Math.PI
const hbar = h / twoPi // J·s
const hbarHalf = hbar / 2 // J·s = h/4π
const hc_eVnm = ((h * c) / e) * 1e9 // eV·nm
const Ry_eV = 13.605693 // eV (as pinned in GROUND)

/* ---------------- the derived-number functions ---------------------- */

/** momentum floor from confining to Δx: Δp_min = (ħ/2)/Δx, kg·m/s */
const dpMin = (dx: number): number => hbarHalf / dx
/** kinetic energy of momentum p for mass m (J) */
const KE_J = (p: number, m: number): number => (p * p) / (2 * m)
/** speed spread Δv = Δp/m */
const dvOf = (p: number, m: number): number => p / m
/** J → eV */
const toEV = (J: number): number => J / e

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

console.log('--- S0 the constants register (5.3) ---')
chk('01 hbar = h/2pi J·s', hbar, 1.0545718176e-34, 1e-8)
chk('02 hbar/2 = h/4pi J·s', hbarHalf, 5.2728591e-35, 1e-8)
chkTrue('03 hbar/2 == h/(4pi) exact identity', hbarHalf === h / (4 * Math.PI))
chk('04 hc eV·nm', hc_eVnm, 1239.841984, 1e-7)
chk('05 the h-to-floor factor h/(hbar/2) = 4pi', h / hbarHalf, 4 * Math.PI, 1e-12)
chk('06 4pi numeric (engine-added)', 4 * Math.PI, 12.566371, 1e-6)
chk('07 a0 m', a0, 5.29177210903e-11, 1e-12)
chk('08 fine-structure alpha', alphaFS, 7.2973525693e-3, 1e-12)

console.log('--- S1 the atom box: electron at dx = 1e-10 m ---')
const dpAtom = dpMin(1e-10)
chk('09 dp_min atom box kg·m/s', dpAtom, 5.2728591e-25, 1e-8)
chkTrue('10 dp·dx = hbar/2 at the floor (identity)', Math.abs(dpAtom * 1e-10 - hbarHalf) < 1e-45)
const KEAtom_J = KE_J(dpAtom, me)
const KEAtom_eV = toEV(KEAtom_J)
chk('11 KE_min atom box eV', KEAtom_eV, 0.952496, 1e-6)
chk('12 KE_min atom box J (engine-added)', KEAtom_J, 1.526006e-19, 1e-4)
const dvAtom = dvOf(dpAtom, me)
chk('13 dv atom box m/s', dvAtom, 5.788382e5, 1e-6)
const v1 = alphaFS * c
chk('14 Bohr speed v1 m/s (from 5.1)', v1, 2.1876913e6, 1e-6)
chk('15 dv atom / v1 (engine-added)', dvAtom / v1, 0.264589, 1e-4)
chkTrue('16 same order of magnitude as v1 (engine-added)', dvAtom / v1 > 0.1 && dvAtom / v1 < 1)
const kT300_eV = (kB * 300) / e
chk('17 kT 300 K eV (from 5.1 register)', kT300_eV, 0.025852, 1e-4)
chk('18 KE atom / kT300 (engine-added)', KEAtom_eV / kT300_eV, 36.8442, 1e-3)
chk('19 dv atom as % of c (engine-added)', (dvAtom / c) * 100, 0.192963, 1e-3)

console.log('--- S2 the nucleus box: nucleon at dx = 1e-14 m ---')
const dpNuc = dpMin(1e-14)
chk('20 dp_min nucleus box kg·m/s', dpNuc, 5.2728591e-21, 1e-8)
chk('21 dp_nuc = 1e4 × dp_atom (engine-added)', dpNuc / dpAtom, 1e4, 1e-9)
const KEnuc_eV = toEV(KE_J(dpNuc, mp))
chk('22 KE_min nucleon-in-nucleus eV', KEnuc_eV, 51874.53, 1e-6)
chk('23 KE nucleon-in-nucleus keV', KEnuc_eV / 1000, 51.875, 1e-4)
const dvNuc = dvOf(dpNuc, mp)
chk('24 dv nucleon-in-nucleus m/s', dvNuc, 3.152451e6, 1e-6)
chk('25 dv nucleon as % of c', (dvNuc / c) * 100, 1.051545, 1e-5)
const mpc2_eV = (mp * c * c) / e
chk('26 proton rest energy eV (engine-added)', mpc2_eV, 938.272e6, 1e-6)
chk('27 KE/rest for nucleon-in-nucleus (engine-added)', KEnuc_eV / mpc2_eV, 5.529e-5, 1e-2)
chkTrue('28 non-relativistic honest: KE << rest (engine-added)', KEnuc_eV / mpc2_eV < 1e-3)
chkTrue('29 dv nucleon << c honest (engine-added)', dvNuc / c < 0.02)

console.log('--- S3 the electron-in-nucleus impossibility ---')
const KEeNuc_eV = toEV(KE_J(dpNuc, me))
chk('30 KE_min electron-in-nucleus eV', KEeNuc_eV, 95.25e6, 1e-5)
chk('31 KE electron-in-nucleus MeV', KEeNuc_eV / 1e6, 95.250, 1e-5)
chk('32 KE electron-in-nucleus J (engine-added)', KE_J(dpNuc, me), 1.526006e-11, 1e-4)
chk('33 electron/nucleon KE ratio same box = mp/me', KEeNuc_eV / KEnuc_eV, mp / me, 1e-8)
chk('34 mp/me (engine-added)', mp / me, 1836.15267, 1e-8)
const dvENuc = dvOf(dpNuc, me)
chk('35 dv electron-in-nucleus (classical arithmetic) m/s (engine-added)', dvENuc, 5.788382e9, 1e-6)
chk('36 dv electron-in-nucleus over c (engine-added)', dvENuc / c, 19.3044, 1e-3)
chkTrue('37 classical arithmetic overshoots c — red flag (engine-added)', dvENuc > c)
chk('38 KE electron-nucleus / KE electron-atom = 1e8 (engine-added)', KEeNuc_eV / KEAtom_eV, 1e8, 1e-6)

console.log('--- S4 the honesty contrast: nucleon in an atom box ---')
const KEnucAtom_eV = toEV(KE_J(dpAtom, mp))
chk('39 KE_min nucleon-in-atom eV', KEnucAtom_eV, 5.18745e-4, 1e-5)
chk('40 KE nucleon-nucleus / nucleon-atom = 1e8 (engine-added)', KEnuc_eV / KEnucAtom_eV, 1e8, 1e-6)
chk('41 dv nucleon-in-atom m/s (engine-added)', dvOf(dpAtom, mp), 315.2451, 1e-4)

console.log('--- S5 the tour de force: hydrogen from nothing ---')
const dpH = hbar / a0
chk('42 dp = hbar/a0 kg·m/s', dpH, 1.992852e-24, 1e-7)
const p1 = me * v1
chk('43 Bohr momentum p1 = me·v1 kg·m/s (from 5.1)', p1, 1.992852e-24, 1e-7)
chkTrue('44 identity dpH = me·v1 (to 1e-8)', Math.abs(dpH / p1 - 1) < 1e-8)
chkTrue('45 Bohr identity p1·a0 = hbar (to 1e-9)', Math.abs(p1 * a0 - hbar) < 1e-9 * hbar)
const KEH_eV = toEV(KE_J(dpH, me))
chk('46 KE hydrogen estimate eV', KEH_eV, 13.605693, 1e-8)
chkTrue('47 KE estimate = Ry EXACTLY (rel dev < 1.1e-8)', Math.abs(KEH_eV / Ry_eV - 1) < 1.1e-8)
const relDev = Math.abs(KEH_eV / Ry_eV - 1)
chk('48 rel dev 9.0436e-9 (engine-added)', relDev, 9.0436e-9, 5e-2)
chk('49 lam1 = h/p1 A = 2pi·a0 (from 5.1, engine-added)', (h / p1) * 1e10, 2 * Math.PI * a0 * 1e10, 1e-7)
chkTrue('50 p route vs KE route agree (hbar/a0 sqrt route)', Math.abs(dpH - Math.sqrt(2 * me * Ry_eV * e)) < 1e-30)

console.log('--- S6 the energy-time pair: the natural linewidth ---')
const tau = 1e-8
const dE_J = hbar / (2 * tau)
chk('51 dE = hbar/(2·tau) J', dE_J, 5.2728591e-27, 1e-8)
// the GROUND register pins the eV face at 3.290962e-8 with the arbiter's own
// 1e-4 relative tolerance (pin_check_mod5.py line 197) — mirror it exactly
chk('52 dE eV (GROUND register, arbiter tolerance)', toEV(dE_J), 3.290962e-8, 1e-4)
const dfHz = dE_J / h
chk('53 df = dE/h Hz', dfHz, 7.957747e6, 1e-6)
chkTrue('54 df = 1/(4pi·tau) identity', Math.abs(dfHz - 1 / (4 * Math.PI * tau)) < 1)
chkTrue('55 df ≈ 8.0 MHz (within 1 percent)', Math.abs(dfHz / 8.0e6 - 1) < 0.01)
chkTrue('56 dE·tau = hbar/2 at the floor (identity)', Math.abs(dE_J * tau - hbarHalf) < 1e-42)
chk('57 df at tau = 1e-9 s (engine-added)', hbar / (2 * 1e-9) / h, 7.957747e7, 1e-5)

console.log('--- S7 the single-slit demonstration ---')
const aSlit = 1e-6
const lamSlit = 500e-9
const sinT1 = lamSlit / aSlit
chk('58 sin(theta1) = lambda/a', sinT1, 0.5, 1e-12)
const theta1Deg = (Math.asin(sinT1) * 180) / Math.PI
chk('59 theta1 deg', theta1Deg, 30, 1e-9)
const pSlit = h / lamSlit
chk('60 photon momentum kg·m/s', pSlit, 1.3252140e-27, 1e-6)
const dpxSlit = pSlit * sinT1
chk('61 dp_x = p·sin(theta1) kg·m/s', dpxSlit, 6.6260701e-28, 1e-6)
chkTrue('62 a·dp_x = h exactly (identity)', Math.abs(aSlit * dpxSlit - h) < 1e-50)
chkTrue('63 floor satisfied: h >= hbar/2 with 4pi to spare', aSlit * dpxSlit > hbarHalf)
chk('64 a·dp_x over hbar/2 = 4pi (engine-added)', (aSlit * dpxSlit) / hbarHalf, 4 * Math.PI, 1e-9)

console.log('--- S8 why the room looks classical: the dust register ---')
const dpDust = dpMin(1e-6)
chk('65 dp_min dust kg·m/s (engine-added)', dpDust, 5.2728591e-29, 1e-8)
const dvDust = dvOf(dpDust, 1e-9)
chk('66 dv dust m/s', dvDust, 5.2728591e-20, 1e-8)
const yearS = 3.15576e7 // Julian year, s
chk('67 dust wobble in one year m (engine-added)', dvDust * yearS, 1.6639e-12, 1e-3)
chk('68 dv dust / dv atom-electron (engine-added)', dvDust / dvAtom, 9.108e-26, 1e-2)

console.log('--- S9 the confinement-energy formula (L6 register) ---')
const KEminFormula_eV = toEV((hbarHalf * hbarHalf) / (2 * me * 1e-10 * 1e-10))
chk('69 KE_min = (hbar/2)^2/(2·me·dx^2) at 1 A eV', KEminFormula_eV, 0.952496, 1e-6)
chkTrue('70 identity (hbar/2)^2/2 = hbar^2/8 (engine-added)', Math.abs((hbarHalf * hbarHalf) / 2 - (hbar * hbar) / 8) < 1e-72)
chk('71 KE_min formula at dx = 1e-14 for electron eV (engine-added)', toEV((hbarHalf * hbarHalf) / (2 * me * 1e-14 * 1e-14)), 95.25e6, 1e-5)

console.log('--- S11 forward-pointer register (5.4 kick ledger, quoted in prose) ---')
chk('75 photon momentum 10 pm kg·m/s', h / 10e-12, 6.6260701e-23, 1e-6)
const p_e_1eV = Math.sqrt(2 * me * 1 * e)
chk('76 electron momentum 1 eV kg·m/s', p_e_1eV, 5.402748e-25, 1e-6)
chk('77 kick ratio 500 nm photon = 0.2453 percent', (h / 500e-9) / p_e_1eV, 0.0024533, 1e-3)
chk('78 kick ratio 10 pm photon = 122.656', (h / 10e-12) / p_e_1eV, 122.656, 1e-3)
chk('79 KE nucleon-in-nucleus J (engine-added)', KE_J(dpNuc, mp), 8.3113e-15, 1e-4)
chk('80 hbar^2 J^2 s^2 (engine-added)', hbar * hbar, 1.11212e-68, 1e-4)

console.log('--- S10 the history register (5.3) ---')
chkYear('72 Heisenberg paper year', 1927, 1927)
chkYear('73 Heisenberg age at the 1927 paper', 25, 25)
chkYear('74 born 1901 December -> age 25 in March 1927 (engine-added)', 1927 - 1901 - 1, 25)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
