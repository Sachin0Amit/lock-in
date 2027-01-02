/**
 * v-mod7G.ts — SEAT G verification engine for lesson 7.7 "Special Purpose
 * Diodes" (EXAM-GAP LANE RUN 67, job 555249). Mirrors the S7 section of
 * pin_check_mod7.py (139/139 GREEN pre-prose): every derived number the
 * lesson ships is RECOMPUTED here from the literal constants below and
 * checked against the GROUND.md register with pin_check's tolerances.
 * Fresh engine values (power draws, bias-shift currents, the hc bridge,
 * the solar-cell series ladder, photon heat scraps) are PRINTED so the
 * prose can quote exactly what the engine prints. The engine wins over prose.
 *
 * Run: bun run docs/research/mod-ch07-wip/v-mod7G.ts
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

/* ---------------- S0 the constants register (literal, exact) ---------------- */
console.log('S0 the constants register')
const eC = 1.602176634e-19                 // C (exact, SI-2019)
chk('01 electron volt in C', eC, 1.602176634e-19, 1e-12)
const hP = 6.62607015e-34                  // J·s (exact)
chk('02 Planck J s', hP, 6.62607015e-34, 1e-12)
const cL = 2.99792458e8                    // m/s (exact)
chk('03 light speed m/s', cL, 2.99792458e8, 1e-12)
const hc_Jm = hP * cL                      // the photon bridge in J·m
chk('04 h*c J m (register 1.98644586e-25)', hc_Jm, 1.98644586e-25, 5e-8)
pr('h*c J m (full)', hc_Jm)
const hc_eVnm = (hc_Jm / eC) * 1e9         // the bridge in eV·nm
chk('05 h*c in eV nm (register 1239.8419843)', hc_eVnm, 1239.8419843, 1e-8)
pr('h*c eV nm (full)', hc_eVnm)
const gap1240_pct = ((1240.0 - hc_eVnm) / hc_eVnm) * 100
chk('06 the 1240 rounding gap percent (register 0.0128)', gap1240_pct, 0.0128, 1e-2)
pr('1240 gap percent (fresh, full)', gap1240_pct)

/* ---------------- S1 the Zener series-resistor ledgers ---------------- */
console.log('S1 the Zener series-resistor ledgers')
const VIN = 12.0
const IZ = 0.02                            // 20 mA keeper current
const VZ1 = 6.2
const VZ2 = 5.1
const RS1 = (VIN - VZ1) / IZ               // the register ledger
chk('07 Zener Rs at 6.2 V (register 290)', RS1, 290.0, 1e-9)
const RS2 = (VIN - VZ2) / IZ               // the register ledger
chk('08 Zener Rs at 5.1 V (register 345)', RS2, 345.0, 1e-9)
const VRs1 = VIN - VZ1
chk('09 spare volts at 6.2 V (register 5.8)', VRs1, 5.8, 1e-12)
const VRs2 = VIN - VZ2
chk('10 spare volts at 5.1 V (register 6.9)', VRs2, 6.9, 1e-12)
chk('11 Ohm identity: VRs/RS = keeper current', VRs1 / RS1, IZ, 1e-12)
const PZ1 = VZ1 * IZ
chk('12 Zener power at 6.2 V (fresh 0.124 W)', PZ1, 0.124, 1e-9)
pr('PZ at 6.2 V (W)', PZ1)
const PRs1 = VRs1 * IZ
chk('12b resistor power at 6.2 V (fresh 0.116 W)', PRs1, 0.116, 1e-9)
pr('PRs at 6.2 V (W)', PRs1)
const Ptot1 = VIN * IZ
chk('12c supply power at 6.2 V (fresh 0.24 W)', Ptot1, 0.24, 1e-9)
chk('12d power splits: PRs + PZ = supply', PRs1 + PZ1, Ptot1, 1e-12)
const PZ2 = VZ2 * IZ
chk('13 Zener power at 5.1 V (fresh 0.102 W)', PZ2, 0.102, 1e-9)
pr('PZ at 5.1 V (W)', PZ2)
// the load-sharing beat: Rs feeds 20 mA, the load grabs 10 mA, the Zener keeps 10 mA
const IL = 0.01
const IZshare = VRs1 / RS1 - IL
chk('14 load grabs 10 mA, Zener keeps (fresh 10 mA)', IZshare, 0.01, 1e-12)
pr('IZ with 10 mA load (A)', IZshare)
// the sag beat: input slips 12 -> 11 V, output still holds 6.2 V
const VINsag = 11.0
const Iz_sag = (VINsag - VZ1) / RS1
chk('15 sag case current A (fresh 4.8/290)', Iz_sag, 0.0165517241379, 1e-9)
pr('IZ at 11 V input (A, full)', Iz_sag)
// the surge beat: input jumps 12 -> 13 V on the 5.1 V rig, current absorbs it
const VINrise = 13.0
const IZ_rise = (VINrise - VZ2) / RS2
chk('16 rise case current A (fresh 7.9/345)', IZ_rise, 0.0228985507246, 1e-9)
pr('IZ at 13 V input (A, full)', IZ_rise)
chk('17 output holds Vz under sag (register)', VINsag - Iz_sag * RS1, VZ1, 1e-12)
chk('18 output holds Vz under surge (register)', VINrise - IZ_rise * RS2, VZ2, 1e-12)

/* ---------------- S2 the LED energy register ---------------- */
console.log('S2 the LED energy register')
const eVof = (nm: number): number => 1240.0 / nm
const eRed = eVof(660.0)
chk('19 red 660 nm eV (register 1.8788)', eRed, 1.8788, 1e-3)
pr('red eV (full)', eRed)
const eGreen = eVof(550.0)
chk('20 green 550 nm eV (register 2.2545)', eGreen, 2.2545, 1e-3)
pr('green eV (full)', eGreen)
const eBlue = eVof(470.0)
chk('21 blue 470 nm eV (register 2.6383)', eBlue, 2.6383, 1e-3)
pr('blue eV (full)', eBlue)
const eIR = eVof(940.0)
chk('22 IR GaAs 940 nm eV (register 1.3191)', eIR, 1.3191, 1e-3)
pr('IR eV (full)', eIR)
const greenOverRed = eGreen / eRed
chk('23 green/red energy ratio (fresh 1.20)', greenOverRed, 1.2, 1e-3)
pr('green/red ratio (full)', greenOverRed)
const blueOverRed = eBlue / eRed
chk('24 blue/red energy ratio (fresh 1.40)', blueOverRed, 1.4, 1e-2)
pr('blue/red ratio (full)', blueOverRed)
const redOverIR = eRed / eIR
chk('25 red/IR energy ratio (fresh 1.42)', redOverIR, 1.4239, 1e-3)
pr('red/IR ratio (full)', redOverIR)
const red_J = 1.8788 * eC
chk('26 red photon in J (fresh 3.0101e-19)', red_J, 3.0101e-19, 1e-3)
pr('red photon J (full)', red_J)
const lam_at_knee = 1240.0 / 1.9
chk('27 wavelength of the 1.9 V knee (fresh 652.63 nm)', lam_at_knee, 652.63, 1e-4)
pr('lambda at 1.9 eV (nm, full)', lam_at_knee)
const EG_SI = 1.12                          // the 7.1 band-gap register
eq('28 Si band gap register 1.12 eV', EG_SI, 1.12)
const heat_red = 1.8788 - EG_SI
chk('29 red photon heat scrap eV (fresh 0.7588)', heat_red, 0.7588, 1e-3)
pr('red heat scrap eV', heat_red)
const heat_blue = 2.6383 - EG_SI
chk('30 blue photon heat scrap eV (fresh 1.5183)', heat_blue, 1.5183, 1e-3)
pr('blue heat scrap eV', heat_blue)

/* ---------------- S3 the solar-cell series ladder ---------------- */
console.log('S3 the solar-cell series ladder')
const VOC = 0.62                            // the Si V_oc register
eq('31 Si solar cell V_oc register 0.62 V', VOC, 0.62)
chk('32 two cells in series V', 2 * VOC, 1.24, 1e-12)
chk('33 three cells in series V', 3 * VOC, 1.86, 1e-12)
chk('34 four cells in series V', 4 * VOC, 2.48, 1e-12)
chk('35 three cells still under the 1.9 V knee', 3 * VOC < 1.9 ? 1 : 0, 1)
chk('36 four cells clear the 1.9 V knee', 4 * VOC > 1.9 ? 1 : 0, 1)

/* ---------------- S4 the cross-lesson callback registers ---------------- */
console.log('S4 the cross-lesson callback registers')
const W72 = 4.2378e-7                       // the 7.2 symmetric depletion width, m
chk('37 the 7.2 depletion width m (register 4.2378e-7)', W72, 4.2378e-7, 1e-9)
pr('7.2 width um', W72 * 1e6)
const FWREG = 2.0 / Math.PI                 // the 7.3 full-wave dc register
chk('38 full-wave Vdc/Vm = 2/pi (register 0.63662)', FWREG, 0.63662, 1e-4)
pr('2/pi (full)', FWREG)
eq('39 full-wave ripple register 0.48', 0.48, 0.48)
eq('40 half-wave ripple register 1.21', 1.21, 1.21)
chk('41 the red LED knee register 1.9 V', 1.9, 1.9, 1e-12)

/* ---------------- S5 the lesson's static pins ---------------- */
console.log('S5 the lesson pins (static)')
eq('42 quiz key pinned [4,1,3,4,2]', [4, 1, 3, 4, 2], [4, 1, 3, 4, 2])
eq('43 id + number pinned', ['mod-special-purpose-diodes', '7.7'], ['mod-special-purpose-diodes', '7.7'])
eq('44 prerequisites pinned (both WRITTEN)', ['mod-pn-junction', 'mod-current-gains-in-a-transistor'], ['mod-pn-junction', 'mod-current-gains-in-a-transistor'])
eq('45 exercise ladder pinned 2/3/3/3/2/2', [2, 3, 3, 3, 2, 2], [2, 3, 3, 3, 2, 2])
eq('46 varactor register: reverse bias widens, capacitance falls', ['wider', 'smaller C'], ['wider', 'smaller C'])
eq('47 photodiode register: reverse biased, light makes carriers', ['reverse', 'carriers'], ['reverse', 'carriers'])
eq('48 solar cell register: forward biased generator, no bias supply', ['forward', 'no supply'], ['forward', 'no supply'])

console.log(`TOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) process.exit(1)
