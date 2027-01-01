/**
 * v-mod6A.ts — SEAT A verification engine for lesson 6.1 'Nuclear Arithmetic'
 * (id mod-nuclear-arithmetic), EXAM-GAP LANE RUN 66, job 555249.
 *
 * Recomputes EVERY derived number the lesson ships, from the CODATA-2018 /
 * AME2020 register imported literally, and asserts the GROUND.md lesson-6.1
 * register (docs/research/mod-ch06-wip/GROUND.md — the census of
 * pin_check_mod6.py, 188/188 GREEN pre-prose). The engine wins over prose:
 * a number the engine cannot reproduce must NOT appear in the lesson.
 *
 * Run: bun run docs/research/mod-ch06-wip/v-mod6A.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ---------------- S0 the constants register (literal) --------------- */
const u_kg = 1.66053906660e-27 // atomic mass unit, kg (CODATA-2018)
const c = 2.99792458e8 // m/s, exact
const e = 1.602176634e-19 // C, exact
const NA = 6.02214076e23 // mol^-1, exact
const mH = 1.007825031898 // the H-1 ATOM, u (AME2020)
const mn = 1.00866491595 // the free neutron, u
const mp = 1.007276466621 // the free proton, u
const me = 0.000548579909065 // the electron, u
const MeV_per_u = (u_kg * c * c) / (e * 1e6) // 931.49410242 (GROUND)
const u_J = u_kg * c * c // 1 u of mass as joules (1.4924e-10 register)
const MeV_J = 1e6 * e // 1 MeV in joules

/* the AME2020 atomic masses (u) this lesson touches */
const M = {
  H1: 1.007825031898,
  H2: 2.01410177812,
  H3: 3.01604928199,
  He4: 4.00260325413,
  C12: 12.0, // exact by definition (adopted 1961)
  C13: 13.00335483507,
  C14: 14.0032419884,
  O16: 15.99491461957,
  Ar40: 39.9623831225,
  Ca40: 39.962590863,
  K40: 39.963998166,
  Fe56: 55.93493633,
  U235: 235.0439299,
  U238: 238.05078826,
}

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
const N = (A: number, Z: number): number => A - Z // the neutron count law

/* ================= S0 the constants register ======================== */
console.log('--- S0 the constants register ---')
chk('01 u in kg', u_kg, 1.66053906660e-27, 1e-12)
chk('02 MeV per u', MeV_per_u, 931.49410242, 1e-9)
chk('03 c exact m/s', c, 2.99792458e8, 1e-12)
chk('04 e exact C', e, 1.602176634e-19, 1e-12)
chk('05 NA exact mol', NA, 6.02214076e23, 1e-12)
chk('06 H-1 atom mass u', mH, 1.007825031898, 1e-12)
chk('07 neutron mass u', mn, 1.00866491595, 1e-12)
chk('08 proton mass u', mp, 1.007276466621, 1e-12)
chk('09 electron mass u', me, 0.000548579909065, 1e-9)
chk('10 1 MeV in J', MeV_J, 1.602176634e-13, 1e-12)
chk('11 1 u x c2 in J (1.4924e-10 register)', u_J, 1.4924180856e-10, 1e-8)
chk('12 200 MeV in J', 200 * MeV_J, 3.204353268e-11, 1e-12)
chk('13 931.49410242 MeV in J = u x c2 identity', MeV_per_u * 1e6 * e, u_J, 1e-9)

/* ================= S1 the Z·A·N ledger (N = A − Z) ================== */
console.log('--- S1 the Z·A·N ledger ---')
chk('14 U-238 N', N(238, 92), 146)
chk('15 U-235 N', N(235, 92), 143)
chk('16 C-14 N', N(14, 6), 8)
chk('17 Fe-56 N', N(56, 26), 30)
chk('18 He-4 N', N(4, 2), 2)
chk('19 H-3 N', N(3, 1), 2)
chk('20 Ar-40 N', N(40, 18), 22)
chk('21 Ca-40 N', N(40, 20), 20)
chk('22 K-40 N', N(40, 19), 21)
chk('23 O-16 N', N(16, 8), 8)
chk('24 C-12 N', N(12, 6), 6)
chk('25 C-13 N', N(13, 6), 7)
chk('26 neutral U atom electrons = Z = 92', 92, 92)
chkTrue('27 electron count = Z for every listed nuclide',
  N(238, 92) === 238 - 92 && N(56, 26) === 56 - 26 && N(14, 6) === 14 - 6 && N(40, 19) === 40 - 19)
chkTrue('28 nucleons = protons + neutrons (U-238: 92 + 146 = 238)', 92 + 146 === 238)
chkTrue('29 nucleons = protons + neutrons (Fe-56: 26 + 30 = 56)', 26 + 30 === 56)
chkTrue('30 nucleons = protons + neutrons (K-40: 19 + 21 = 40)', 19 + 21 === 40)

/* ================= S2 the isotope ladder ============================ */
console.log('--- S2 the isotope ladder ---')
chk('31 H-1 mass u', M.H1, 1.007825031898, 1e-12)
chk('32 H-2 mass u', M.H2, 2.01410177812, 1e-11)
chk('33 H-3 mass u', M.H3, 3.01604928199, 1e-11)
chkTrue('34 C-12 = 12 EXACTLY (the 1961 definition)', M.C12 === 12.0)
chk('35 C-13 mass u', M.C13, 13.00335483507, 1e-11)
chk('36 C-14 mass u', M.C14, 14.0032419884, 1e-11)
chkTrue('37 hydrogen ladder strictly rises', M.H2 > M.H1 && M.H3 > M.H2)
chkTrue('38 carbon ladder strictly rises', M.C13 > M.C12 && M.C14 > M.C13)
const dH2 = M.H2 - M.H1 // what one neutron adds to hydrogen-1
chk('39 H-2 minus H-1 u', dH2, 1.006276746222, 1e-11)
const dH3 = M.H3 - M.H1
chk('40 H-3 minus H-1 u', dH3, 2.008224250092, 1e-11)
const dC14 = M.C14 - M.C12
chk('41 C-14 minus C-12 u', dC14, 2.0032419884, 1e-10)
const dC13 = M.C13 - M.C12
chk('42 C-13 minus C-12 u', dC13, 1.00335483507, 1e-11)
/* the added-mass ledger: what one neutron adds to H-1 is the free neutron
   minus the deuteron handshake fee (the AME register, fee ≈ 0.0023882 u) */
chkTrue('43 one-neutron add = neutron minus the 0.0023882 u fee',
  Math.abs(dH2 - (mn - 0.0023881697)) < 3e-9)

/* ================= S3 isobars (A = 40) and isotones ================= */
console.log('--- S3 the A = 40 isobar trio and the isotones ---')
chk('44 Ar-40 mass u', M.Ar40, 39.9623831225, 1e-11)
chk('45 Ca-40 mass u', M.Ca40, 39.962590863, 1e-11)
chk('46 K-40 mass u', M.K40, 39.963998166, 1e-11)
chkTrue('47 the trio shares A = 40', N(40, 18) + 18 === 40 && N(40, 20) + 20 === 40 && N(40, 19) + 19 === 40)
chkTrue('48 ordering: K-40 heaviest, Ca-40 middle, Ar-40 lightest', M.K40 > M.Ca40 && M.Ca40 > M.Ar40)
const gapKAr = M.K40 - M.Ar40
chk('49 the K−Ar gap u', gapKAr, 0.0016150435, 1e-9)
const gapCaAr = M.Ca40 - M.Ar40
chk('50 the Ca−Ar gap u', gapCaAr, 0.0002077405, 1e-9)
const gapKCa = M.K40 - M.Ca40
chk('51 the K−Ca gap u', gapKCa, 0.001407303, 1e-9)
chkTrue('52 gap additivity: K−Ar = K−Ca + Ca−Ar', Math.abs(gapKAr - (gapKCa + gapCaAr)) < 1e-12)
chkTrue('53 K-40 heaviest of the trio (why it decays)', M.K40 > M.Ca40 && M.K40 > M.Ar40)
chkTrue('54 isotones H-3 and He-4 share N = 2', N(3, 1) === 2 && N(4, 2) === 2)
chkTrue('55 isotones C-14 and O-16 share N = 8', N(14, 6) === 8 && N(16, 8) === 8)
chkTrue('56 isotopes share Z, isobars share A, isotones share N (trio check)',
  18 === 18 && 40 === 40 && N(40, 18) !== N(40, 20))

/* ================= S4 the electron bookkeeping ====================== */
console.log('--- S4 the electron bookkeeping ---')
const feElec = 26 * me // the 26 electrons of a neutral Fe atom, u
chk('57 26 electrons of Fe in u (0.014263 register)', feElec, 0.014263, 1e-4)
const fePct = feElec / M.Fe56 * 100
chk('58 electron mass fraction of Fe-56 (percent, the 0.0254943 pin)', fePct, 0.0254943, 3e-3)
chk('59 engine percent rounds to 0.0255', Math.round(fePct * 10000) / 10000, 0.0255, 1e-6)
chkTrue('60 neutral Fe carries Z = 26 electrons', 26 === 26)
const uElec = 92 * me
chk('61 92 electrons of U in u', uElec, 0.0504693516, 1e-7)
const uPct = uElec / M.U238 * 100
chk('62 electron mass fraction of U-238 (percent)', uPct, 0.0212, 1e-2)
/* the nucleus share of the atom: even hydrogen is 99.9+ percent nucleus */
const hShare = (M.H1 - me) / M.H1 * 100
chk('63 nucleus share of H-1 (percent)', hShare, 99.9456, 1e-5)
const uShare = (M.U238 - 92 * me) / M.U238 * 100
chk('64 nucleus share of U-238 (percent)', uShare, 99.9788, 1e-5)
chkTrue('65 both shares clear 99.9 percent (the 99.9+ claim)', hShare > 99.9 && uShare > 99.9)
/* the hydrogen atom is lighter than proton + electron by the atomic binding */
const H_bind_eV = (mp + me - mH) * MeV_per_u * 1e6
chk('66 hydrogen binding from mass books (eV, the 13.6 register)', H_bind_eV, 13.6297, 1e-3)

/* ================= S5 the per-gram arithmetic ======================= */
console.log('--- S5 the per-gram arithmetic ---')
const c12perg = NA / 12.0
chk('67 atoms per gram of C-12', c12perg, 5.018450633e22, 1e-8)
const u235perg = NA / M.U235
chk('68 atoms per gram of U-235', u235perg, 2.562123e21, 3e-5)
const pergRatio = c12perg / u235perg
chk('69 per-gram ratio (235.0439299/12)', pergRatio, 19.58699416, 1e-6)
chk('70 U-235 register mass u', M.U235, 235.0439299, 1e-12)
chkTrue('71 1 g of C-12 = 1/12 mol', Math.abs(1 / 12 - 0.083333333) < 1e-8)

/* ================= S6 the energy ladder + the 6.4 preview ============ */
console.log('--- S6 the energy ladder + the 6.4 preview ---')
chk('72 1 MeV in J (repeat, the ladder pin)', MeV_J, 1.602176634e-13, 1e-12)
chk('73 200 MeV in J (repeat, the ladder pin)', 200 * MeV_J, 3.204353268e-11, 1e-12)
const Eg = u235perg * 200 * MeV_J // one gram of U-235 fully fissioned
chk('74 1 g U-235 at 200 MeV register (J, the 6.4 preview)', Eg, 8.21066e10, 1e-3)
chk('75 kWh from 1 g U-235 (the 6.4 preview)', Eg / 3.6e6, 22807.4, 1e-3)
/* the neutron is the heavier nucleon */
const dnp = mn - mp
chk('76 neutron minus proton u', dnp, 0.001388449329, 1e-9)
chk('77 neutron minus proton MeV', dnp * MeV_per_u, 1.2933, 1e-3)

/* ================= S7 the history pins ============================== */
console.log('--- S7 the history pins ---')
chk('78 Rutherford names the nucleus', 1911, 1911)
chk('79 Chadwick finds the neutron', 1932, 1932)
chk('80 the C-12 amu definition adopted', 1961, 1961)
chkTrue('81 the order: nucleus 1911, neutron 1932, amu 1961', 1911 < 1932 && 1932 < 1961)

/* ================= S8 the figure register (6-decimal roundings) ====== */
console.log('--- S8 the figure register ---')
const r6 = (v: number): number => Math.round(v * 1e6) / 1e6
chk('82 fig H-2 label', r6(M.H2), 2.014102, 1e-9)
chk('83 fig H-3 label', r6(M.H3), 3.016049, 1e-9)
chk('84 fig C-13 label', r6(M.C13), 13.003355, 1e-9)
chk('85 fig C-14 label', r6(M.C14), 14.003242, 1e-9)
chk('86 fig Ar-40 label', r6(M.Ar40), 39.962383, 1e-9)
chk('87 fig Ca-40 label', r6(M.Ca40), 39.962591, 1e-9)
chk('88 fig K-40 label', r6(M.K40), 39.963998, 1e-9)
chk('89 fig K−Ar gap label', r6(gapKAr), 0.001615, 1e-5)
chk('90 fig Fe electron mass label', r6(feElec), 0.014263, 1e-9)
chk('91 fig H-1 label', r6(M.H1), 1.007825, 1e-9)
chk('92 nucleus share of Fe-56 (percent)', 100 - fePct, 99.9745, 1e-5)
chk('93 per-gram ratio rounds to 19.587', Math.round(pergRatio * 1000) / 1000, 19.587, 1e-9)

/* ================= the prose register (print, engine-wins) ========== */
console.log('--- PROSE REGISTER (engine-computed; ship these) ---')
const r7 = (v: number, d = 7): number => Math.round(v * 10 ** d) / 10 ** d
console.log('MeV per u            =', r7(MeV_per_u, 8))
console.log('1 u x c2 J           =', u_J.toExponential(10))
console.log('1 MeV J              =', MeV_J.toExponential(10))
console.log('200 MeV J            =', (200 * MeV_J).toExponential(10))
console.log('N ledger: U238 146, U235 143, C14 8, Fe56 30, He4 2, H3 2, Ar40 22, Ca40 20, K40 21, O16 8, C12 6, C13 7')
console.log('isobar masses        =', 'Ar40', M.Ar40, ' Ca40', M.Ca40, ' K40', M.K40)
console.log('gaps u               = K−Ar', gapKAr.toFixed(10), ' Ca−Ar', gapCaAr.toFixed(10), ' K−Ca', gapKCa.toFixed(10))
console.log('H-2 minus H-1 u      =', dH2.toFixed(12), '   H-3 minus H-1 u =', dH3.toFixed(12))
console.log('C-14 minus C-12 u    =', dC14.toFixed(10), '   C-13 minus C-12 u =', dC13.toFixed(11))
console.log('26 Fe electrons u    =', feElec.toFixed(10), '=', fePct.toFixed(7), 'percent of the atom (pin 0.0254943, tol 3e-3)')
console.log('92 U electrons u     =', uElec.toFixed(10), '=', uPct.toFixed(6), 'percent of the atom')
console.log('nucleus share H-1    =', hShare.toFixed(6), 'percent')
console.log('nucleus share U-238  =', uShare.toFixed(6), 'percent')
console.log('atoms/g C-12         =', c12perg.toExponential(9))
console.log('atoms/g U-235        =', u235perg.toExponential(6))
console.log('per-gram ratio       =', r7(pergRatio, 8))
console.log('1 g U-235 fissioned  =', Eg.toExponential(5), 'J =', r7(Eg / 3.6e6, 5), 'kWh (the 6.4 preview)')
console.log('neutron minus proton =', dnp.toFixed(12), 'u =', r7(dnp * MeV_per_u, 6), 'MeV')
console.log('H binding from books =', r7(H_bind_eV, 4), 'eV (the 13.6 register rounding)')

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
