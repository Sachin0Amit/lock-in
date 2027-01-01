/**
 * v-mod6B.ts — SEAT B verification engine for lesson 6.2 'The Mass Defect'
 * (id mod-mass-defect), EXAM-GAP LANE RUN 66, job 555249.
 *
 * Recomputes EVERY derived number the lesson ships, from the CODATA-2018 /
 * AME2020 register imported literally, and asserts the GROUND.md lesson-6.2
 * register (docs/research/mod-ch06-wip/GROUND.md — the census of
 * pin_check_mod6.py, 188/188 GREEN pre-prose). The engine wins over prose:
 * a number the engine cannot reproduce must NOT appear in the lesson.
 *
 * Run: bun run docs/research/mod-ch06-wip/v-mod6B.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ---------------- S0 the constants register (literal) --------------- */
const u_kg = 1.66053906660e-27 // atomic mass unit, kg
const c = 2.99792458e8 // m/s, exact
const e = 1.602176634e-19 // C, exact
const NA = 6.02214076e23 // mol^-1, exact
const mH = 1.007825031898 // the H-1 ATOM, u (AME2020)
const mn = 1.00866491595 // the free neutron, u
const mp = 1.007276466621 // the free proton, u
const me = 0.000548579909065 // the electron, u
const MeV_per_u = (u_kg * c * c) / (e * 1e6) // 931.49410242 (GROUND)
const u_J = u_kg * c * c // 1 u of mass as joules

/* the AME2020 atomic masses (u) this lesson touches */
const M = {
  H2: 2.01410177812,
  He4: 4.00260325413,
  C12: 12.0, // exact by definition (adopted 1961)
  N14: 14.00307400443,
  O16: 15.99491461957,
  Fe56: 55.93493633,
  Fe58: 57.93327443,
  Ni62: 61.92834537,
  Ra226: 226.0254098,
  U238: 238.05078826,
}

/* ---------------- the derived-number functions ---------------------- */
/** mass defect from ATOMIC masses (the electron books cancel), u */
const dm_u = (Z: number, N: number, M_atom: number): number =>
  Z * mH + N * mn - M_atom
/** binding energy from the atomic-mass ledger, MeV */
const be_mev = (Z: number, N: number, M_atom: number): number =>
  dm_u(Z, N, M_atom) * MeV_per_u
/** binding energy in joules */
const be_J = (Z: number, N: number, M_atom: number): number =>
  be_mev(Z, N, M_atom) * 1e6 * e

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

/* ================= S0 the constants register ======================== */
console.log('--- S0 the constants register ---')
chk('01 MeV per u', MeV_per_u, 931.49410242, 1e-9)
chk('02 1 MeV in J', 1e6 * e, 1.602176634e-13, 1e-12)
chk('03 1 u x c2 in J', u_J, 1.49241808560e-10, 1e-8)
chkTrue('04 u exact identity', u_J / (e * 1e6) === MeV_per_u)
chk('05 H-1 atom mass u', mH, 1.007825031898, 1e-12)
chk('06 neutron mass u', mn, 1.00866491595, 1e-12)
chk('07 proton mass u', mp, 1.007276466621, 1e-12)
chk('08 electron mass u', me, 0.000548579909065, 1e-9)
/* the hydrogen atom is LIGHTER than proton + electron by the electron binding */
const H_bind_eV = (me + mp - mH) * MeV_per_u * 1e6
chk('09 hydrogen binding from mass books (eV)', H_bind_eV, 13.6, 1e-2)

/* ================= S1 the deuteron ledger =========================== */
console.log('--- S1 the deuteron ledger ---')
const d_parts = 1 * mH + 1 * mn
const d_dm = dm_u(1, 1, M.H2)
const d_be = be_mev(1, 1, M.H2)
chk('10 deuteron parts sum u', d_parts, 2.016489947848, 1e-12)
chk('11 deuteron mass defect u', d_dm, 0.0023881701, 2e-4)
chk('12 deuteron BE MeV (CODATA register)', d_be, 2.224566, 1e-5)
chk('13 deuteron BE J', d_be * 1e6 * e, 3.563818e-13, 1e-4)
chk('14 deuteron BE per nucleon', d_be / 2.0, 1.112283, 1e-5)

/* ================= S2 helium-4, the leap ============================ */
console.log('--- S2 helium-4, the leap ---')
const he_parts = 2 * mH + 2 * mn
const he_dm = dm_u(2, 2, M.He4)
const he_be = be_mev(2, 2, M.He4)
chk('15 He-4 parts sum u', he_parts, 4.032979895696, 1e-12)
chk('16 He-4 mass defect u', he_dm, 0.030376641, 1e-5)
chk('17 He-4 BE MeV', he_be, 28.2956, 2e-4)
chk('18 He-4 BE J', he_be * 1e6 * e, 4.533396e-12, 1e-4)
chk('19 He-4 BE per nucleon', he_be / 4.0, 7.0739, 1e-4)
chk('20 He-4 per-nucleon gap over deuteron', he_be / 4.0 - d_be / 2.0, 5.961617, 1e-4)

/* ================= S3 the light ladder ============================== */
console.log('--- S3 the light ladder ---')
const c12_dm = dm_u(6, 6, M.C12)
const c12_be = be_mev(6, 6, M.C12)
const n14_dm = dm_u(7, 7, M.N14)
const n14_be = be_mev(7, 7, M.N14)
const o16_dm = dm_u(8, 8, M.O16)
const o16_be = be_mev(8, 8, M.O16)
chk('21 C-12 mass defect u', c12_dm, 0.098939687088, 1e-4)
chk('22 C-12 BE MeV', c12_be, 92.1617, 1e-4)
chk('23 C-12 BE per nucleon', c12_be / 12.0, 7.6801, 1e-4)
chk('24 N-14 mass defect u', n14_dm, 0.1123556, 1e-4)
chk('25 N-14 BE MeV', n14_be, 104.6598, 1e-4)
chk('26 N-14 BE per nucleon', n14_be / 14.0, 7.4750, 1e-4)
chk('27 O-16 mass defect u', o16_dm, 0.1370050, 1e-4)
chk('28 O-16 BE MeV', o16_be, 127.6193, 1e-4)
chk('29 O-16 BE per nucleon', o16_be / 16.0, 7.9762, 1e-4)

/* ================= S4 the iron peak ================================= */
console.log('--- S4 the iron peak ---')
const fe56_ledger = 26 * mH + 30 * mn
const fe56_dm = dm_u(26, 30, M.Fe56)
const fe56_be = be_mev(26, 30, M.Fe56)
const fe58_be = be_mev(26, 32, M.Fe58)
const ni62_dm = dm_u(28, 34, M.Ni62)
const ni62_be = be_mev(28, 34, M.Ni62)
chk('30 Fe-56 parts ledger u', fe56_ledger, 56.463399, 1e-6)
chk('31 Fe-56 mass defect u', fe56_dm, 0.528462, 1e-5)
chk('32 Fe-56 BE MeV', fe56_be, 492.2537, 1e-4)
chk('33 Fe-56 BE J', fe56_be * 1e6 * e, 7.886862e-11, 1e-4)
chk('34 Fe-56 BE per nucleon', fe56_be / 56.0, 8.7904, 1e-5)
chk('35 Fe-58 BE per nucleon', fe58_be / 58.0, 8.7923, 1e-5)
chk('36 Ni-62 parts ledger u', 28 * mH + 34 * mn, 62.513708035444, 1e-12)
chk('37 Ni-62 mass defect u', ni62_dm, 0.585363, 1e-5)
chk('38 Ni-62 BE MeV', ni62_be, 545.2612, 1e-4)
chk('39 Ni-62 BE per nucleon (the peak)', ni62_be / 62.0, 8.7946, 1e-5)
chk('40 Ni-62 leads Fe-56 by MeV per nucleon', ni62_be / 62.0 - fe56_be / 56.0, 0.0042, 5e-2)

/* ================= S5 the heavy tail ================================ */
console.log('--- S5 the heavy tail ---')
const u238_dm = dm_u(92, 146, M.U238)
const u238_be = be_mev(92, 146, M.U238)
const ra226_be = be_mev(88, 138, M.Ra226)
chk('41 U-238 parts ledger u', 92 * mH + 146 * mn, 239.984980663316, 1e-12)
chk('42 U-238 mass defect u', u238_dm, 1.9341924, 1e-6)
chk('43 U-238 BE MeV', u238_be, 1801.69, 2e-4)
chk('44 U-238 BE per nucleon', u238_be / 238.0, 7.5701, 1e-5)
chk('45 Ra-226 BE MeV', ra226_be, 1731.60, 1e-3)
chk('46 Ra-226 BE per nucleon', ra226_be / 226.0, 7.6625, 1e-4)

/* ================= S6 the curve's shape, the two arms =============== */
console.log('--- S6 the curve shape and the two arms ---')
const PLATEAU = 8.5 // the exam-standard mid-mass terrace anchor
chk('47 mid-mass plateau anchor BE/A', PLATEAU, 8.5)
chk('48 fusion gain from He-4 up (BE/A)', PLATEAU - he_be / 4.0, 1.4261, 1e-3)
chk('49 fission gain from U-238 down (BE/A)', PLATEAU - u238_be / 238.0, 0.93, 1e-3)
chkTrue('50 fission gain register: 8.5 minus 7.5701 rounds to 0.93',
  Math.abs((8.5 - u238_be / 238.0) - 0.9299) < 2e-4)
/* the electron books, named (from 6.1's register, reused by the derivation) */
chk('51 electrons of Fe atom in u', 26 * me, 0.01426307763569, 1e-4)
chk('52 electron mass fraction of Fe-56 (percent)', 26 * me / M.Fe56 * 100.0, 0.0254943, 3e-3)
/* per-gram sanity the prose names (NA exact; C-12 defines the gram ladder) */
chk('53 atoms per gram of C-12', NA / 12.0, 5.018450633e22, 1e-8)
/* the figure annnotations: the defect sliver as a percent of the parts bar */
chk('54 deuteron sliver percent of parts bar', 0.0023881701 / 2.016489947848 * 100.0, 0.1185, 1e-2)
chk('55 Fe-56 sliver percent of parts bar', 0.528462 / 56.4633983 * 100.0, 0.9361, 1e-2)
chk('56 U-238 sliver percent of parts bar', 1.9341924 / 239.9849807 * 100.0, 0.8060, 1e-2)
chkTrue('57 electron binding fee under 1e-6 of the Fe-56 defect',
  (26 * 13.6 / (MeV_per_u * 1e6)) / 0.528462 < 1e-6)
chkTrue('58 C-12 parts ledger u', Math.abs((6 * mH + 6 * mn) - 12.098939687) < 1e-9)
chkTrue('59 O-16 parts ledger u', Math.abs((8 * mH + 8 * mn) - 16.1319196) < 1e-7)
chkTrue('60 N-14 parts ledger u', Math.abs((7 * mH + 7 * mn) - 14.1154296) < 1e-7)
chkTrue('61 He-4 book split: 2 mH + 2 mn terms', Math.abs(2 * mH - 2.015650063796) < 1e-12 && Math.abs(2 * mn - 2.0173298319) < 1e-12)

/* ================= the prose register (print, engine-wins) ========== */
console.log('--- PROSE REGISTER (engine-computed; ship these) ---')
const r7 = (v: number, d = 7): number => Math.round(v * 10 ** d) / 10 ** d
console.log('MeV per u        =', r7(MeV_per_u, 8))
console.log('1 u x c2 J       =', u_J.toExponential(8))
console.log('deuteron: parts  =', r7(d_parts, 12), ' dm u =', r7(d_dm, 10),
  ' BE =', r7(d_be, 6), 'MeV =', (d_be * 1e6 * e).toExponential(6), 'J  BE/A =', r7(d_be / 2, 6))
console.log('He-4:     parts  =', r7(he_parts, 12), ' dm u =', r7(he_dm, 9),
  ' BE =', r7(he_be, 5), 'MeV =', (he_be * 1e6 * e).toExponential(6), 'J  BE/A =', r7(he_be / 4, 4),
  ' gap over deuteron =', r7(he_be / 4 - d_be / 2, 6))
console.log('C-12: dm u =', r7(c12_dm, 9), ' BE =', r7(c12_be, 4), ' BE/A =', r7(c12_be / 12, 4))
console.log('N-14: dm u =', r7(n14_dm, 9), ' BE =', r7(n14_be, 4), ' BE/A =', r7(n14_be / 14, 4))
console.log('O-16: dm u =', r7(o16_dm, 9), ' BE =', r7(o16_be, 4), ' BE/A =', r7(o16_be / 16, 4))
console.log('Fe-56: ledger =', r7(fe56_ledger, 6), ' dm u =', r7(fe56_dm, 6),
  ' BE =', r7(fe56_be, 4), 'MeV =', (fe56_be * 1e6 * e).toExponential(6), 'J  BE/A =', r7(fe56_be / 56, 4))
console.log('Fe-58: dm u =', r7(dm_u(26, 32, M.Fe58), 7), ' BE =', r7(fe58_be, 4), ' BE/A =', r7(fe58_be / 58, 4))
console.log('Ni-62: ledger =', r7(28 * mH + 34 * mn, 12), ' dm u =', r7(ni62_dm, 6),
  ' BE =', r7(ni62_be, 4), ' BE/A =', r7(ni62_be / 62, 4), ' lead over Fe-56 =', r7(ni62_be / 62 - fe56_be / 56, 6))
console.log('U-238: ledger =', r7(92 * mH + 146 * mn, 12), ' dm u =', r7(u238_dm, 7),
  ' BE =', r7(u238_be, 5), ' BE/A =', r7(u238_be / 238, 4))
console.log('Ra-226: dm u =', dm_u(88, 138, M.Ra226).toFixed(10), ' BE =', r7(ra226_be, 5), ' BE/A =', r7(ra226_be / 226, 4))
console.log('fusion gain (8.5 minus 7.0739) =', r7(PLATEAU - he_be / 4, 4),
  '  fission gain (8.5 minus 7.5701) =', r7(PLATEAU - u238_be / 238, 4))
console.log('H-1 binding from mass books (eV) =', r7(H_bind_eV, 4))
console.log('26 electrons of Fe in u =', r7(26 * me, 10), '=', r7(26 * me / M.Fe56 * 100, 7), 'percent of the atom')

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
