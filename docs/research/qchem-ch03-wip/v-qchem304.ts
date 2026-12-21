import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemM as lesson } from './part-qchem304'

/* v-qchem304 — seat M engine (EXAM-GAP LANE RUN 40, rotation slot 10):
 * ENGINE (recompute EVERY pinned number of spec-qchemM.md from constants —
 * the pin_check_qchem3.py register, GREEN 266/266) + PINS (audit the part
 * file: identity, census, hygiene, palette/TeX/SVG laws).
 * final line: `qchemM TOTAL: N pass, M fail` — exit 1 on any fail.
 * run: cd /home/z/my-project && bun docs/research/qchem-ch03-wip/v-qchem304.ts */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)
const eq = (name: string, got: number, want: number, tol: number) => echeck(name, Math.abs(got - want) <= tol, `got ${got} want ${want}`)

/* CODATA-2018 exact set (the spec register) */
const h = 6.62607015e-34, hb = 1.054571817e-34, c = 299792458, eC = 1.602176634e-19
const me = 9.1093837015e-31, u = 1.66053906660e-27, alpha = 7.2973525693e-3, NA = 6.02214076e23
const m_alpha = 4.001506179127 * u // 6.6447e-27 kg (He-4 atom mass)

/* ---------- derived pinned ledger (recomputed, never copied) ---------- */
/* the 4 eV work-function register */
const kappa_4eV = Math.sqrt(2 * me * 4.0 * eC) / hb // m^-1
const delta_4eV_A = 1e10 / kappa_4eV // decay length in Å
const T_per_A = Math.exp(-2 * kappa_4eV * 1e-10) // transmission per extra 1 Å
const cut_1A = 1 / T_per_A
/* rectangular barrier, E << V0: T ~ 16 (E/V0) exp(-2 kappa a); electron E = 1 eV, V0 = 2 eV */
const kappa_1eV = Math.sqrt(2 * me * 1.0 * eC) / hb // m^-1
const T_rect = (a_nm: number) => 16 * (1.0 / 2.0) * Math.exp(-2 * kappa_1eV * a_nm * 1e-9)
/* alpha decay register */
const v_alpha_Ra = Math.sqrt(2 * 4.784e6 * eC / m_alpha) // m/s at E_alpha = 4.784 MeV
const gamow = (Z_d: number, E_MeV: number): number => {
  const v = Math.sqrt(2 * E_MeV * 1e6 * eC / m_alpha)
  return 2 * Math.PI * Z_d * 2 * alpha * c / v
}
const G_Ra = gamow(86, 4.784), G_Po214 = gamow(82, 7.833), G_Po218 = gamow(84, 6.115)
const dG = G_Ra - G_Po214
const rate_ratio_model = Math.exp(dG)
const T_ratio_obs = 1600.0 * 3.156e7 / 1.643e-4
const R_Rn = 1.2 * Math.pow(222, 1 / 3) // fm
const V_top = 2 * 86 * 1.439965 / R_Rn // MeV
const b_out = 2 * 86 * 1.439965 / 4.784 // outer turning point, fm (V(b) = E_alpha)
const lam_alpha_fm = h / (m_alpha * v_alpha_Ra) * 1e15 // de Broglie wavelength, fm
const lnT = [Math.log(1600.0 * 3.156e7), Math.log(310.0 * 60), Math.log(1.643e-4)]
const invE = [1 / Math.sqrt(4.784), 1 / Math.sqrt(6.115), 1 / Math.sqrt(7.833)]
const slope1 = (lnT[0] - lnT[1]) / (invE[0] - invE[1])
const slope2 = (lnT[1] - lnT[2]) / (invE[1] - invE[2])
/* ammonia inversion register */
const nu_inv = c * 0.7933 * 100.0 // Hz
const E_split_eV = h * nu_inv / eC
const V_bar_kJmol = h * c * 2020.0 * 100.0 * NA / 1000.0
const nu_umb = c * 950.0 * 100.0

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 constants exact (h, c, e, me, u, alpha, NA)', h === 6.62607015e-34 && c === 299792458 && eC === 1.602176634e-19 && me === 9.1093837015e-31 && u === 1.66053906660e-27 && alpha === 7.2973525693e-3 && NA === 6.02214076e23)
echeck('E02 hbar = 1.054571817e-34 = h/2pi', hb === 1.054571817e-34 && near(hb, h / (2 * Math.PI), 1e-9))
echeck('E03 m_alpha = 4.001506179127 u = 6.6447e-27 kg', near(m_alpha, 6.6447e-27, 1e-4))
eq('E04 kappa (4 eV) = 1.0244e10 m^-1', Math.round((kappa_4eV / 1e10) * 1e4) / 1e4, 1.0244, 2e-4)
eq('E05 decay length (4 eV) = 0.976 A', Math.round(delta_4eV_A * 1e3) / 1e3, 0.976, 0.005)
eq('E06 STM transmission per extra 1 A = 0.1286', Math.round(T_per_A * 1e4) / 1e4, 0.1286, 5e-4)
eq('E07 STM current cut per extra 1 A = 7.78x', Math.round(cut_1A * 1e2) / 1e2, 7.78, 0.05)
eq('E08 T at 2 A gap = T^2 = 1.65e-02', T_per_A * T_per_A, 1.65e-2, 3.3e-4)
eq('E09 T at 3 A gap = T^3 = 2.13e-03', T_per_A ** 3, 2.13e-3, 4.3e-5)
eq('E10 T at 4 A gap = T^4 = 2.73e-04', T_per_A ** 4, 2.73e-4, 5.5e-6)
eq('E11 cumulative cut after 2 extra A = 7.78^2 = 60.5', cut_1A * cut_1A, 60.5, 1.2)
eq('E12 cumulative cut after 3 extra A = 7.78^3 = 471', cut_1A ** 3, 471, 9)
eq('E13 kappa (1 eV) = 5.122 nm^-1', Math.round((kappa_1eV / 1e9) * 1e3) / 1e3, 5.122, 5e-3)
eq('E14 kappa ratio kappa_4eV/kappa_1eV = 2 exactly', kappa_4eV / kappa_1eV, 2, 1e-6)
eq('E15 rectangular barrier T at 1 nm = 2.8390e-04', T_rect(1), 2.8390e-04, 2e-8)
eq('E16 the exponential alone exp(-2 kappa a) = 3.55e-05', T_rect(1) / 8, 3.55e-5, 7e-7)
eq('E17 rectangular barrier T at 2 nm = 1.006e-08', T_rect(2), 1.006e-8, 2e-10)
eq('E18 rectangular barrier T at 3 nm = 3.54e-13', T_rect(3), 3.54e-13, 8e-15)
eq('E19 1/T_rect = 3522 (about one in 3522 crosses)', 1 / T_rect(1), 3522, 8)
eq('E20 alpha speed at 4.784 MeV = 1.5186e7 m/s', Math.round((v_alpha_Ra / 1e7) * 1e4) / 1e4, 1.5186, 1e-3)
eq('E21 alpha v/c = 0.05067', Math.round((v_alpha_Ra / c) * 1e5) / 1e5, 0.05067, 1e-5)
eq('E22 KE = m v^2/2 returns 4.784 MeV', (m_alpha * v_alpha_Ra ** 2 / 2) / eC / 1e6, 4.784, 1e-6)
eq('E23 Gamow G (Ra-226) = 155.75', Math.round(G_Ra * 1e2) / 1e2, 155.75, 0.5)
eq('E24 Gamow G/2 (Ra-226) = 77.88', Math.round((G_Ra / 2) * 1e2) / 1e2, 77.88, 0.3)
eq('E25 Gamow G (Po-214, daughter Pb-210) = 115.99', Math.round(G_Po214 * 1e2) / 1e2, 115.99, 0.1)
eq('E26 Gamow G (Po-218) = 134.48', Math.round(G_Po218 * 1e2) / 1e2, 134.48, 0.1)
eq('E27 delta-G (Ra vs Po-214) = 39.76', Math.round(dG * 1e2) / 1e2, 39.76, 0.1)
eq('E28 naive-Gamow rate ratio exp(delta-G) = 1.689e17', rate_ratio_model, 1.689e17, 5e13)
eq('E29 observed half-life ratio = 3.073e14', Math.round((T_ratio_obs / 1e14) * 1e3) / 1e3, 3.073, 0.01)
echeck('E30 the overprice rate_ratio/T_ratio_obs ~ 550 (honest window 400..700)', rate_ratio_model / T_ratio_obs > 400 && rate_ratio_model / T_ratio_obs < 700, `got ${(rate_ratio_model / T_ratio_obs).toFixed(1)}`)
echeck('E31 G ordering: G_Po214 < G_Po218 < G_Ra (higher barrier, slower)', G_Po214 < G_Po218 && G_Po218 < G_Ra)
echeck('E32 T-half ordering: 1600 y > 186 s > 1.643e-4 s', 1600 * 3.156e7 > 186 && 186 > 1.643e-4)
eq('E33 nuclear radius R(Rn-222) = 7.24 fm', Math.round(R_Rn * 1e2) / 1e2, 7.24, 0.05)
eq('E34 Coulomb barrier top = 34.20 MeV', Math.round(V_top * 1e2) / 1e2, 34.2, 0.3)
eq('E35 barrier top / alpha energy = 7.1', V_top / 4.784, 7.1, 0.2)
eq('E36 outer turning point b (V(b) = E_alpha) = 51.8 fm', b_out, 51.8, 0.5)
eq('E37 alpha de Broglie wavelength = 6.6 fm', lam_alpha_fm, 6.6, 0.5)
echeck('E38 lambda_alpha comparable to R (point-like enough for turning points)', lam_alpha_fm > 3 && lam_alpha_fm < 12)
eq('E39 Geiger-Nuttall slope leg 1 = 280.5', slope1, 280.5, 2)
eq('E40 Geiger-Nuttall slope leg 2 = 393.8', slope2, 393.8, 2)
echeck('E41 GN slopes same order (the Z-correction rides)', Math.abs(slope1 - slope2) / slope1 < 0.5)
eq('E42 Ra-226 T-half in seconds = 5.05e10', 1600.0 * 3.156e7, 5.05e10, 2e8)
eq('E43 Po-218 T-half in seconds = 186', 3.10 * 60.0, 186, 0.5)
eq('E44 NH3 inversion frequency = 23.79 GHz', Math.round((nu_inv / 1e9) * 1e2) / 1e2, 23.79, 0.05)
eq('E45 NH3 splitting = 9.84e-05 eV', E_split_eV, 9.84e-05, 5e-8)
eq('E46 NH3 inversion barrier = 24.15 kJ/mol', Math.round(V_bar_kJmol * 1e2) / 1e2, 24.15, 0.3)
eq('E47 classical/tunnelling clock ratio = 1197', Math.round(nu_umb / nu_inv), 1197, 5)
eq('E48 ammonia maser wavelength = 1.26 cm', (c / nu_inv) * 1e2, 1.26, 0.02)
eq('E49 STM current change per 0.1 A drift = 1.227 (about 23%)', Math.exp(2 * kappa_4eV * 0.1e-10), 1.227, 0.01)
eq('E50 kappa x decay length = 1 (the identity)', kappa_4eV * delta_4eV_A * 1e-10, 1.0, 1e-3)
eq('E51 alpha rest energy ~ 3727 MeV (nonrelativistic check)', (m_alpha * c * c) / eC / 1e6, 3727, 5)
eq('E52 GN x-positions 1/sqrt(E): 0.457 / 0.404 / 0.357', invE[0], 0.4573, 5e-4)
eq('E53 GN x-position Po-218 = 0.4043', invE[1], 0.4043, 5e-4)
eq('E54 GN x-position Po-214 = 0.3573', invE[2], 0.3573, 5e-4)
eq('E55 Q - E_alpha recoil share = 0.087 MeV', 4.871 - 4.784, 0.087, 1e-9)
eq('E56 amplitude at 1 A = exp(-kappa a) = 0.3588', Math.exp(-kappa_4eV * 1e-10), 0.3588, 0.003)
eq('E57 amplitude squared returns T per A (the T = psi-psi-star identity)', Math.exp(-kappa_4eV * 1e-10) ** 2, T_per_A, 5e-4)
const mp = 1.67262192369e-27, kappa_p_1eV = Math.sqrt(2 * mp * eC) / hb
eq('E58 proton kappa at 1 eV shortfall = 2.20e11 m^-1', kappa_p_1eV, 2.20e11, 2e9)
eq('E59 the mass ratio sqrt(mp/me) = 42.85', kappa_p_1eV / kappa_1eV, Math.sqrt(mp / me), 1e-6)
eq('E60 sqrt(mp/me) = 42.85 quoted', Math.sqrt(mp / me), 42.85, 0.02)
const kb = 1.380649e-23
eq('E61 Boltzmann above the NH3 barrier at 298 K = 5.9e-05', Math.exp(-(h * c * 2020 * 100) / (kb * 298)), 5.9e-05, 3e-6)
eq('E62 kT at 298 K = 207.2 cm^-1', kb * 298 / (h * c * 100), 207.2, 0.5)
eq('E63 split/barrier = 3.93e-04 (about one 2500th)', 0.7933 / 2020, 3.93e-04, 5e-6)
eq('E64 NH3 molar mass = 17.031 g/mol', 14.007 + 3 * 1.008, 17.031, 0.005)

/* ---------- PINS: audit the part file ---------- */
const src = await Bun.file(new URL('./part-qchem304.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-tunnelling-craft')
pcheck('P02 number/title', lesson.number === '3.4' && lesson.title === 'The Tunnelling Craft')
pcheck('P03 prerequisites exactly [qchem-the-box-solved, qchem-postulates-read]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['qchem-the-box-solved', 'qchem-postulates-read']))
pcheck('P04 sources = the 5 spec keys', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-rioux-ammonia', 'cern-ra226-chain']))
pcheck('P05 concepts = the 8 spec phrases in order', JSON.stringify(lesson.concepts) === JSON.stringify(['finite square well', 'barrier penetration', 'evanescent wave', 'transmission coefficient', 'Gamow factor', 'alpha decay', 'ammonia inversion', 'scanning tunnelling microscope']))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quiz = blocks.find((b) => b.kind === 'quiz') as any
const quizKey = quiz?.items?.map((q: any) => q.answer) ?? []
pcheck('P10 quiz key pinned [4,0,2,3,4]', JSON.stringify(quizKey) === JSON.stringify([4, 0, 2, 3, 4]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', !!quiz && quiz.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', !!ex && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = ex?.sets?.flatMap((s: any) => s.questions) ?? []
pcheck('P14 15 questions total', allQ.length === 15)
pcheck('P15 every solution a steps-array >= 2 lines with an answer', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 1', blocks.filter((b) => b.kind === 'derivation').length >= 1)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 3', blocks.filter((b) => b.kind === 'callout').length >= 3)
pcheck('P22 list present', blocks.some((b) => b.kind === 'list'))
pcheck('P23 table present', blocks.some((b) => b.kind === 'table'))
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.trim().startsWith('//') || line.trim().startsWith('*') || line.trim().startsWith('/*')) continue
    const scrub = line.replace(/\\u[0-9a-fA-F]{4}/g, '')
    for (const m of scrub.matchAll(/\\[a-zA-Z]/g)) {
      const i2 = m.index ?? 0
      if (i2 > 0 && scrub[i2 - 1] === '\\') continue
      bad.push(`L${i + 1}:${scrub.slice(Math.max(0, i2 - 8), i2 + 12)}`)
    }
  }
  return bad.length === 0
})(), 'lone-backslash hits')
pcheck('P26 U+2212 present in the part (minus law)', src.includes('−'))
pcheck('P27 no caret in SVG text helper args (qchemMTxt + qchemMSvg labels)', (() => {
  const txt = [...src.matchAll(/qchemMTxt\(([^)]*)\)/g)].map((m) => m[1])
  const svg = [...src.matchAll(/qchemMSvg\(([^)]*)\)/g)].map((m) => m[1])
  return [...txt, ...svg].every((s) => !/\^/.test(s))
})())
pcheck('P28 vivid palette census ONLY (the 13 spec hexes, no strays)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.length > 0 && hexes.every((hx) => vivid.has(hx))
})(), 'stray hex hits')
pcheck('P29 Sol. pill opens every first solution line (exercises + examples)', allQ.length > 0 && allQ.every((q: any) => q.solution[0].startsWith('Sol.')) && blocks.filter((b) => b.kind === 'example').every((b: any) => b.steps[0].startsWith('Sol.')))
pcheck('P30 pinned census strings present in the part', ['0.976', '0.1286', '7.78', '2.8390e-04', '1.5186', '0.05067', '155.75', '77.88', '115.99', '134.48', '39.76', '34.20', '7.24', '1.689e17', '3.073e14', '23.79', '9.84e-05', '24.15', '1197', '5.122', '0.7933', '1.0244e10'].every((s) => src.includes(s)), 'missing strings')
pcheck('P31 no caret in any plain-rendered field (superscript law)', (() => {
  const plain: string[] = []
  for (const b of blocks) {
    if (b.kind === 'para' || b.kind === 'heading') plain.push(b.text)
    else if (b.kind === 'callout') plain.push(b.title, b.text)
    else if (b.kind === 'terms') for (const t of b.items) plain.push(t.term, t.def)
    else if (b.kind === 'example') { plain.push(b.title); for (const s of b.steps) plain.push(s) }
    else if (b.kind === 'figure') plain.push(b.caption)
    else if (b.kind === 'table') { if (b.caption) plain.push(b.caption); plain.push(...b.head, ...b.rows.flat()) }
    else if (b.kind === 'list') plain.push(...b.items)
    else if (b.kind === 'quiz') for (const it of b.items) { plain.push(it.q, it.explain, ...it.options) }
    else if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) {
      plain.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]))
      if (q.answer) plain.push(q.answer)
      for (const f of q.figures ?? []) plain.push(f.caption)
    }
    else if (b.kind === 'formula') { plain.push(b.name); if (b.note) plain.push(b.note) }
    else if (b.kind === 'equation') { if (b.note) plain.push(b.note) }
  }
  plain.push(...(lesson.objectives ?? []), ...lesson.concepts)
  const scrubbed = plain.map((s) => s.replace(/\$[^$]*\$/g, ' '))
  const bad = scrubbed.filter((s) => /\^/.test(s))
  return bad.length === 0
})(), 'caret hits in plain fields')
pcheck('P32 derivation titles + step labels render PLAIN (no $)', (() => {
  const ds = blocks.filter((b) => b.kind === 'derivation') as any[]
  return ds.every((d) => !d.title.includes('$') && d.steps.every((s: any) => !s.label.includes('$')))
})())
pcheck('P33 every figure svg carries viewBox + role=img + aria-label', (() => {
  const built: string[] = []
  for (const b of blocks) if (b.kind === 'figure') built.push(b.svg)
  for (const set of ex?.sets ?? []) for (const q of set.questions) for (const f of q.figures ?? []) built.push(f.svg)
  return built.length > 0 && built.every((s) => s.includes('viewBox') && s.includes('role="img"') && s.includes('aria-label='))
})())
pcheck('P34 the five content-plan headings present as heading blocks', (() => {
  const heads = blocks.filter((b) => b.kind === 'heading').map((b) => (b as any).text)
  return ['The Wall You Can Walk Through', 'The Transmission Craft', 'The Alpha Craft', 'The Ammonia Clock', 'The STM Register'].every((s) => heads.includes(s))
})())
pcheck('P35 the alpha-honesty told (1.689e17 vs 3.073e14, ~550x overprice)', src.includes('1.689e17') && src.includes('3.073e14') && src.includes('550'))
pcheck('P36 retired hexes banned', (() => {
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
  const low = src.toLowerCase()
  return retired.every((hx) => !low.includes(hx))
})())
pcheck('P37 no blue/indigo hexes anywhere', (() => {
  const blue = ['#2563eb', '#3b82f6', '#1d4ed8', '#6366f1', '#4f46e5', '#7c3aed', '#8b5cf6', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669']
  const low = src.toLowerCase()
  return blue.every((hx) => !low.includes(hx))
})())
pcheck('P38 equation blocks >= 1', blocks.filter((b) => b.kind === 'equation').length >= 1)
pcheck('P39 every SolutionFigure carries caption + svg', allQ.every((q: any) => (q.figures ?? []).every((f: any) => typeof f.caption === 'string' && f.caption.length > 0 && typeof f.svg === 'string' && f.svg.includes('viewBox'))))
pcheck('P40 GATE CY verbatim line present (concept of tunnelling)', src.includes('concept of tunnelling') && src.includes('infinite and finite square wells'))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemM TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
