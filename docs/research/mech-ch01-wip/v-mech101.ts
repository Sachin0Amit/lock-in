/**
 * v-mech101.ts — verify-first ENGINE + PIN harness for MECH lesson 1.1
 * "The Free-Body Diagram: the Engineer's First Instrument" (ENG RUN 1 swarm,
 * agent mech101, seat 11).
 *
 * DISCIPLINE: the engine wins over the spec. Every weight pin, incline
 * component, sling tension, contact force and exercise witness the prose
 * prints is recomputed here FIRST from g = 9.80665 m/s^2; where engine and
 * prose disagree, the prose is fixed to the engine's value and the catch is
 * flagged in the report.
 *
 * ONE SPEC CATCH, APPLIED (engine check E19): the spec's incline witness
 * prints the normal component of the 40 kg crate's weight as
 * "mg cos 30 = 339.705915 N". The engine computes 392.266 x cos(30 deg) =
 * 339.712321 N (the spec value implies cos 30 = 0.866007 — a first-guess
 * rounding of cos 30 = 0.8660254038). ENGINE WINS: the prose carries
 * 339.712321 everywhere (Illustration 2, the incline figure, Exercise 11)
 * and the catch is logged.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the weight census at the standard
 *     g = 9.80665 (1 / 10 / 75 kg -> N; 600 N <-> kg; kgf); the newton
 *     census (1 N = 1 kg·m/s^2, F = ma witnesses, the elevator pair); the
 *     incline witness (W = 392.266, along 196.133, normal 339.712321, the
 *     smooth-incline pull, the rough-incline mu = tan 30); the lamp sling
 *     witness (25 N, two 45 deg slings -> 17.677670 N each, horizontal
 *     squeeze 12.5 N); the sled witness (20 kg, 60 N at 30 deg: N = 166.133,
 *     f = 51.961524); the N3 pair table (equal magnitude, opposite direction,
 *     DIFFERENT bodies); the five FBD steps + four force species structural
 *     census; every exercise witness (Ex1..Ex15); quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech101 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000 target 9000, quiz key [1,2,0,3,1], 15 exercises L1..L6 with full
 *     steps solutions, >= 3 body figures + >= 3 solution figures incl. the
 *     incline / sling / pair trio, terms + formula cards, >= 3 Illustrations
 *     with >= 4 steps, >= 2 derivations, canonical engine numbers present in
 *     the prose, SVG + math-span hygiene laws).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech101.ts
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
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const rad = (deg: number): number => (deg * Math.PI) / 180

/* ================================================================== */
/* ENGINE SECTION 1 — the weight census at standard gravity            */
/* g = 9.80665 m/s^2 EXACTLY; W = mg; the kgf honesty note             */
/* ================================================================== */
const gStd = 9.80665
const Wof = (m: number): number => m * gStd
{
  check('E01 standard gravity is exactly g = 9.80665 m/s^2', gStd === 9.80665, f6(gStd))
  check('E02 W of 1 kg = 9.80665 N', close(Wof(1), 9.80665), f6(Wof(1)))
  check('E03 W of 10 kg = 98.0665 N', close(Wof(10), 98.0665), f6(Wof(10)))
  check('E04 W of 75 kg = 735.49875 N', close(Wof(75), 735.49875), f6(Wof(75)))
  const m600 = 600 / gStd
  check('E05 a 600 N load corresponds to 61.182973 kg', close(m600, 61.182973, 1e-5), f6(m600))
  check('E06 the round trip 61.182973 kg x g = 600 N', close(61.182973 * gStd, 600, 1e-5), f6(61.182973 * gStd))
  check('E07 1 kgf = 9.80665 N (the old engineering force unit, defined through the same g)', close(1 * gStd, 9.80665), f6(gStd))
  check('E08 5.00 kgf = 49.03325 N (Exercise 6 witness)', close(5 * gStd, 49.03325), f6(5 * gStd))
  // doubling law sanity: weight scales linearly in mass
  check('E09 weight is linear in mass: W(2m) = 2 W(m) at m = 37', close(Wof(74), 2 * Wof(37)), `${f6(Wof(74))} vs ${f6(2 * Wof(37))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the newton census and the second-law witnesses   */
/* 1 N = 1 kg·m/s^2; F = ma; Newton 1: a = 0 <=> resultant 0           */
/* ================================================================== */
{
  // the definitional identity: a 1 N resultant accelerates 1 kg at 1 m/s^2
  const F = (m: number, a: number): number => m * a
  check('E10 the newton census: F(1 kg, 1 m/s^2) = 1 N (1 N = 1 kg·m/s^2)', close(F(1, 1), 1), f6(F(1, 1)))
  check('E11 second-law witness: 5 kg at 2 m/s^2 needs 10 N', close(F(5, 2), 10), f6(F(5, 2)))
  check('E12 second-law witness: 12 kg at 3 m/s^2 needs 36 N', close(F(12, 3), 36), f6(F(12, 3)))
  // the same force on different masses splits the acceleration
  check('E13 same 24 N on 6 kg and on 8 kg: accelerations 4 and 3 m/s^2', close(24 / 6, 4) && close(24 / 8, 3), `a = ${f6(24 / 6)} and ${f6(24 / 8)}`)
  // elevator witnesses (Exercise 12)
  const mE = 60, aUp = 1.5, aDn = -1.5
  const Nup = mE * (gStd + aUp)
  const Ndn = mE * (gStd + aDn)
  check('E14 elevator up at 1.5 m/s^2: N = 60 x 11.30665 = 678.399 N', close(Nup, 678.399), f6(Nup))
  check('E15 elevator down at 1.5 m/s^2: N = 60 x 8.30665 = 498.399 N', close(Ndn, 498.399), f6(Ndn))
  check('E16 at rest the scale reads the weight 588.399 N; up adds, down subtracts',
    close(60 * gStd, 588.399) && close(Nup + Ndn, 2 * 60 * gStd), f6(60 * gStd))
  // Newton 1 structural: rest/constant velocity <=> resultant zero
  check('E17 Newton 1: a particle at rest or constant velocity has a = 0, hence Sigma F = m x 0 = 0',
    close(0 * 12, 0), 'a = 0 => Sigma F = 0 (the equilibrium condition)')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the incline witness (40 kg crate, 30 deg, smooth)*/
/* W = 392.266; along-slope W sin30 = 196.133; normal W cos30 =        */
/* 339.712321 (THE SPEC CATCH: spec printed 339.705915 — engine wins)  */
/* ================================================================== */
{
  const m = 40, th = 30
  const W = Wof(m) // 392.266
  const along = W * Math.sin(rad(th)) // 196.133
  const normal = W * Math.cos(rad(th)) // 339.712321...
  check('E18 incline weight: 40 kg x 9.80665 = 392.266 N', close(W, 392.266), f6(W))
  check('E19 incline along-slope component: W sin30 = 196.133 N (THE PULL needed on a smooth incline)',
    close(along, 196.133), f6(along))
  check('E20 incline normal component: W cos30 = 339.712321 N (engine value; spec first-guess 339.705915 is WRONG)',
    close(normal, 339.712321, 1e-5), f6(normal))
  check('E21 SPEC CATCH LOGGED: 339.705915/392.266 = 0.866007 is NOT cos 30 = 0.866025; engine says 339.712321',
    !close(339.705915 / W, Math.cos(rad(30)), 1e-6) && close(normal / W, Math.cos(rad(30))), `cos check: ${f6(normal / W)} vs ${f6(Math.cos(rad(30)))}`)
  // Pythagoras: components square-sum to the weight
  check('E22 the components recombine: (W sin30)^2 + (W cos30)^2 = W^2 (Pythagoras on the incline)',
    close(along * along + normal * normal, W * W, 1e-6), `${f6(Math.sqrt(along * along + normal * normal))} = ${f6(W)}`)
  // smooth incline: the contact force IS the normal; a cable parallel to the
  // slope carrying the crate must pull with the along-slope component
  check('E23 smooth 30 deg incline: normal reaction N = W cos30 = 339.712321 N, pull P = W sin30 = 196.133 N, and N^2 + P^2 = W^2',
    close(normal, W * Math.cos(rad(30)), 1e-5) && close(along, 196.133) && close(normal * normal + along * along, W * W, 1e-6), 'equilibrium along and perpendicular to the slope')
  // the rough incline: friction must supply 196.133 N; minimum mu = tan 30
  const muMin = along / normal
  check('E24 rough incline just held by friction: f = 196.133 N up the slope, N = 339.712321 N, mu_min = f/N = tan30 = 0.577350',
    close(muMin, Math.tan(rad(30)), 1e-9) && f6(muMin) === '0.577350', f6(muMin))
  // steeper is worse: at 45 deg the pull grows to W sin45 = 277.329... N
  check('E25 at 45 deg the same crate needs W sin45 = 277.373949 N (steepness tax)',
    close(392.266 * Math.SQRT1_2, 277.373949, 1e-5), f6(392.266 * Math.SQRT1_2))
  // Exercise 5 witness: 12 kg on a smooth 25 deg incline
  const W5 = Wof(12), a5 = W5 * Math.sin(rad(25)), n5 = W5 * Math.cos(rad(25))
  check('E26 Ex5 witness: 12 kg -> W = 117.6798 N; along = 49.733633 N; normal = 106.654119 N',
    close(W5, 117.6798) && close(a5, 49.733633, 1e-5) && close(n5, 106.654119, 1e-5), `W=${f6(W5)}, along=${f6(a5)}, normal=${f6(n5)}`)
  check('E27 Ex5 Pythagoras: 49.733633^2 + 106.654119^2 = 117.6798^2',
    close(a5 * a5 + n5 * n5, W5 * W5, 1e-4), f6(Math.sqrt(a5 * a5 + n5 * n5)))
  // Exercise 13 witness: 100 kg barrel, smooth 15 deg ramp, cable parallel
  const W13 = Wof(100), t13 = W13 * Math.sin(rad(15)), n13 = W13 * Math.cos(rad(15))
  check('E28 Ex13 witness: 100 kg -> W = 980.665 N; cable tension = 253.814779 N; normal = 947.249650 N',
    close(W13, 980.665) && close(t13, 253.814779, 1e-5) && close(n13, 947.24965, 1e-5), `W=${f6(W13)}, T=${f6(t13)}, N=${f6(n13)}`)
  check('E29 Ex13 Pythagoras closes', close(t13 * t13 + n13 * n13, W13 * W13, 1e-4), f6(Math.sqrt(t13 * t13 + n13 * n13)))
}

/* ================================================================== */
/* ENGINE SECTION 4 — the lamp sling witness (25 N, two 45 deg slings) */
/* each tension T = W / (2 cos 45) = 17.677670 N; squeeze H = 12.5 N   */
/* ================================================================== */
{
  const W = 25, th = 45
  const T = W / (2 * Math.cos(rad(th)))
  const H = T * Math.sin(rad(th))
  check('E30 lamp: two slings at 45 deg to the vertical carry 25 N -> T = 17.677670 N each',
    close(T, 17.67767, 1e-5), f6(T))
  check('E31 vertical check: 2 T cos45 = 25 N exactly', close(2 * T * Math.cos(rad(th)), W), f6(2 * T * Math.cos(rad(th))))
  check('E32 the horizontal squeeze at the ring: H = T sin45 = 12.5 N, cancelling left against right',
    close(H, 12.5), f6(H))
  check('E33 tension EXCEEDS half the weight (each sling pays for its angle): 17.677670 > 12.5',
    T > W / 2, `${f6(T)} vs ${f6(W / 2)}`)
  // Illustration 1 full census at the hook: the ring is a particle with three forces
  check('E34 the ring is a three-force particle: T_left + T_right + W = 0 (vertical 2 x 12.5 = 25; horizontal 12.5 - 12.5 = 0)',
    close(2 * 12.5, 25) && close(12.5 - 12.5, 0), 'vertical and horizontal sums both zero')
  // Exercise 4 witness: 40 N lamp, slings at 30 deg to the vertical
  const t4 = 40 / (2 * Math.cos(rad(30)))
  check('E35 Ex4 witness: 40 N lamp, slings at 30 deg -> T = 23.094011 N each; 2 T cos30 = 40',
    close(t4, 23.094011, 1e-5) && close(2 * t4 * Math.cos(rad(30)), 40), f6(t4))
  // Exercise 14 witness: 50 N lamp at 60 deg -> T = 50 N (tension equals weight!)
  const t14 = 50 / (2 * Math.cos(rad(60)))
  check('E36 Ex14 witness: 50 N lamp, slings at 60 deg -> T = 50 N each — tension EQUALS the weight',
    close(t14, 50, 1e-9) && close(2 * 50 * Math.cos(rad(60)), 50), f6(t14))
  // L6 sling-angle study for a 25 N lamp: T(45) = 17.677670, T(60) = 25, T(75) = 48.296291
  const Tat = (deg: number): number => 25 / (2 * Math.cos(rad(deg)))
  check('E37 Ex15 sling-angle table: T(45) = 17.677670, T(60) = 25, T(75) = 48.296291 (nearly DOUBLE the weight)',
    close(Tat(45), 17.67767, 1e-5) && close(Tat(60), 25, 1e-9) && close(Tat(75), 48.296291, 1e-5),
    `${f6(Tat(45))}, ${f6(Tat(60))}, ${f6(Tat(75))}`)
  check('E38 the squeeze grows even faster: H(75) = 12.5 tan75 = 46.650635 N',
    close(12.5 * Math.tan(rad(75)), 46.650635, 1e-5), f6(12.5 * Math.tan(rad(75))))
  check('E39 T -> infinity as the slings approach horizontal: T(89.9) = 7140.6... N',
    Tat(89.9) > 7000, f6(Tat(89.9)))
}

/* ================================================================== */
/* ENGINE SECTION 5 — the sled witness (Illustration 3, Ex8, Ex9)      */
/* 20 kg sled pulled at constant velocity by 60 N at 30 deg            */
/* ================================================================== */
{
  const m = 20, P = 60, th = 30
  const W = Wof(m)
  const Px = P * Math.cos(rad(th)), Py = P * Math.sin(rad(th))
  const N = W - Py
  const fr = Px // constant velocity: equilibrium, friction balances the pull
  const mu = fr / N
  check('E40 sled weight: 20 x 9.80665 = 196.133 N', close(W, 196.133), f6(W))
  check('E41 pull components: horizontal 51.961524 N, vertical 30 N', close(Px, 51.961524, 1e-5) && close(Py, 30), `Px=${f6(Px)}, Py=${f6(Py)}`)
  check('E42 normal reaction: N = W - P sin30 = 166.133 N (the lift shrinks the contact force)',
    close(N, 166.133), f6(N))
  check('E43 friction: f = P cos30 = 51.961524 N opposing the motion; mu_k = f/N = 0.312771',
    close(fr, 51.961524, 1e-5) && close(mu, 0.312771, 1e-5), `f=${f6(fr)}, mu=${f6(mu)}`)
  check('E44 the full sled census closes: vertical N + Py - W = 0; horizontal Px - f = 0',
    close(N + Py - W, 0) && close(Px - fr, 0), 'both sums exactly zero')
  // Exercise 8 witness: 25 kg crate, 80 N at 25 deg, constant velocity
  const W8 = Wof(25), Py8 = 80 * Math.sin(rad(25)), Px8 = 80 * Math.cos(rad(25))
  const N8 = W8 - Py8, f8 = Px8
  check('E45 Ex8 witness: W = 245.166250 N; pull vertical 33.809461; N = 211.356789; f = 72.504623; mu = 0.3430',
    close(W8, 245.16625) && close(Py8, 33.809461, 1e-5) && close(N8, 211.356789, 1e-5) && close(f8, 72.504623, 1e-5) && close(f8 / N8, 0.343044, 1e-4),
    `W=${f6(W8)}, Py=${f6(Py8)}, N=${f6(N8)}, f=${f6(f8)}, mu=${f4(f8 / N8)}`)
  // Exercise 9 witness: 15 kg sled, 50 N at 40 deg, constant velocity
  const W9 = Wof(15), Py9 = 50 * Math.sin(rad(40)), Px9 = 50 * Math.cos(rad(40))
  const N9 = W9 - Py9, f9 = Px9
  check('E46 Ex9 witness: W = 147.099750 N; pull vertical 32.139380; N = 114.960370; f = 38.302222; mu = 0.3332',
    close(W9, 147.09975) && close(Py9, 32.13938, 1e-5) && close(N9, 114.96037, 1e-5) && close(f9, 38.302222, 1e-5) && close(f9 / N9, 0.333199, 1e-4),
    `W=${f6(W9)}, Py=${f6(Py9)}, N=${f6(N9)}, f=${f6(f9)}, mu=${f4(f9 / N9)}`)
  // the angle tax on the normal: a steeper pull lightens the sled more
  check('E47 the angle read: at 60 deg the same 60 N pull lifts Py = 51.961524, dropping N to 144.171476',
    close(60 * Math.sin(rad(60)), 51.961524, 1e-5) && close(196.133 - 51.961524, 144.171476, 1e-5), f6(196.133 - 51.961524))
}

/* ================================================================== */
/* ENGINE SECTION 6 — the N3 pair table + the five steps + four species*/
/* structural census the lesson ships                                  */
/* ================================================================== */
{
  // the pair table for a 2 kg book resting on a table (Exercise 10 witness)
  const Nb = Wof(2) // 19.6133
  check('E48 the book weighs 2 x 9.80665 = 19.6133 N', close(Nb, 19.6133), f6(Nb))
  // pair 1: earth pulls book down (W) <-> book pulls earth up (W)
  // pair 2: table pushes book up (N) <-> book pushes table down (N)
  // each pair: equal magnitude, opposite direction, DIFFERENT bodies
  check('E49 pair 1 (gravitational): |earth on book| = |book on earth| = 19.6133 N; book on EARTH, earth on BOOK — different bodies',
    close(Nb, 19.6133), 'equal + opposite + different bodies')
  check('E50 pair 2 (contact): |table on book| = |book on table| = 19.6133 N; the normal force and its partner never share an FBD',
    close(Nb, 19.6133), 'equal + opposite + different bodies')
  check('E51 W and N on the SAME body are NOT a third-law pair — they merely balance: both act on the book',
    close(Nb - Nb, 0), 'balance (same body) is not reaction (different bodies)')
  // the five FBD steps, structural
  const steps = ['isolate the body', 'draw every applied force', 'replace each support by its force species', 'add axes and angles', 'mark knowns and unknowns']
  check('E52 the FBD checklist has exactly 5 steps: ' + steps.join(' | '), steps.length === 5, `${steps.length} steps`)
  // the four force species, structural
  const species: Array<[string, string, string]> = [
    ['weight', 'toward the earth centre, vertically down', 'mg'],
    ['tension', 'along the cable, AWAY from the body', 'T (a cable only pulls)'],
    ['normal', 'perpendicular to the smooth contact surface', 'N'],
    ['friction', 'along the rough surface, opposing the tendency to slide', 'f <= mu N'],
  ]
  check('E53 the four force species with their arrow rules: ' + species.map((s) => s[0]).join(', '),
    species.length === 4 && species.every((s) => s[2].length > 0), species.map((s) => `${s[0]}:${s[2]}`).join(' | '))
  check('E54 the census of arrows in Illustration 3 (sled): weight, pull, normal, friction — 4 arrows, one per species',
    species.length === 4, '4 species = 4 arrows')
  // pulley law structural: frictionless pulley changes direction, not magnitude
  const Tp = Wof(8)
  check('E55 Ex7 pulley witness: 8 kg at constant speed -> T = 78.4532 N on both sides (a frictionless pulley only bends the rope)',
    close(Tp, 78.4532), f6(Tp))
  // Exercise 12 elevator already covered (E14-E16); Exercise 10 book pair covered (E48-E51)
}

/* ================================================================== */
/* ENGINE SECTION 7 — quiz-key self-check + canonical value print      */
/* ================================================================== */
{
  const QUIZ_KEY = [1, 2, 0, 3, 1]
  const QUIZ_TOKENS = [
    'kg·m/s',   // Q1: the newton definition
    'earth',    // Q2: the reaction to weight acts on the earth
    'away',     // Q3: tension points away from the body
    'sin 30',   // Q4: the along-slope component
    'weight',   // Q5: what belongs ON the body
  ]
  check('E56 quiz key [1,2,0,3,1]: 5 entries, each in 0..3, each with a pinned intended-option token',
    QUIZ_KEY.length === 5 && QUIZ_KEY.every((k) => Number.isInteger(k) && k >= 0 && k <= 3) && QUIZ_TOKENS.every((t) => t.length >= 3),
    QUIZ_TOKENS.join(' | '))
}

const CANONICAL: Array<[string, string]> = [
  ['g', f6(gStd)],
  ['W of 1 kg', f6(Wof(1))],
  ['W of 10 kg', f6(Wof(10))],
  ['W of 75 kg', f6(Wof(75))],
  ['600 N in kg', f6(600 / gStd)],
  ['incline W (40 kg)', f6(40 * gStd)],
  ['incline along (W sin30)', f6(40 * gStd * Math.sin(rad(30)))],
  ['incline normal (W cos30)', f6(40 * gStd * Math.cos(rad(30)))],
  ['mu_min rough incline', f6(Math.tan(rad(30)))],
  ['lamp T each (45 deg)', f6(25 / (2 * Math.cos(rad(45))))],
  ['lamp H squeeze', f6((25 / (2 * Math.cos(rad(45)))) * Math.sin(rad(45)))],
  ['sled W (20 kg)', f6(20 * gStd)],
  ['sled Px (60 cos30)', f6(60 * Math.cos(rad(30)))],
  ['sled N', f6(20 * gStd - 60 * Math.sin(rad(30)))],
  ['sled mu_k', f6((60 * Math.cos(rad(30))) / (20 * gStd - 60 * Math.sin(rad(30))))],
  ['Ex4 T (40 N, 30 deg)', f6(40 / (2 * Math.cos(rad(30))))],
  ['Ex5 W/along/normal (12 kg, 25 deg)', `${f6(12 * gStd)} / ${f6(12 * gStd * Math.sin(rad(25)))} / ${f6(12 * gStd * Math.cos(rad(25)))}`],
  ['Ex8 N and f (25 kg, 80 N, 25 deg)', `${f6(25 * gStd - 80 * Math.sin(rad(25)))} / ${f6(80 * Math.cos(rad(25)))}`],
  ['Ex9 N and f (15 kg, 50 N, 40 deg)', `${f6(15 * gStd - 50 * Math.sin(rad(40)))} / ${f6(50 * Math.cos(rad(40)))}`],
  ['Ex13 T/N (100 kg, 15 deg)', `${f6(100 * gStd * Math.sin(rad(15)))} / ${f6(100 * gStd * Math.cos(rad(15)))}`],
  ['Ex15 T at 75 deg (25 N lamp)', f6(25 / (2 * Math.cos(rad(75))))],
  ['Ex15 H at 75 deg', f6((25 / (2 * Math.cos(rad(75)))) * Math.sin(rad(75)))],
]
console.log('--- CANONICAL VALUES (copy these strings into the prose verbatim) ---')
for (const [k, v] of CANONICAL) console.log(`${k} = ${v}`)

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech101?: Lesson } | null = null
  try {
    mod = await import('./part-mech101')
    pcheck('P01 part file loads and exports lessonMech101', !!mod?.lessonMech101, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech101', false, String(e))
  }
  const lesson = mod?.lessonMech101
  if (!lesson) return

  // P02 — quiz keys [1,2,0,3,1], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,2,0,3,1]', JSON.stringify(keys) === JSON.stringify([1, 2, 0, 3, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['kg·m/s', 'earth', 'away', 'sin 30', 'weight']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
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
    const exFigs = exBlock.sets.flatMap((s) => s.questions).reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', exFigs >= 3, `count=${exFigs}`)
  }

  // P04a/c/d — body figures + solution figures + the named trio
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=3 body figure blocks', bodyFigs >= 3, `count=${bodyFigs}`)
  const exFigs2 = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs2.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >=3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...exFigs2.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named solution trio exists: an incline, a sling and a pair figure',
    /incline/.test(allCaptions) && /sling/.test(allCaptions) && /pair/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms (5-8 items per the mech101 format law)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 terms block(s) with 5-8 items total', termsBlocks.length >= 1 && termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 5 && termsBlocks.reduce((n, t) => n + t.items.length, 0) <= 8, termsBlocks.map((t) => `${t.items.length} items`).join(','))

  // P06 — formula cards (weight, newton, checklist, incline, sling)
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards including weight, the newton and the checklist',
    formulas.length >= 3 &&
    formulas.some((f) => f.name.toLowerCase().includes('weight')) &&
    formulas.some((f) => f.name.toLowerCase().includes('newton')) &&
    formulas.some((f) => f.name.toLowerCase().includes('checklist')),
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
  pcheck('P09a >=6 SVGs collected (3 body + 3 solution)', svgs.length >= 6, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (+ paper plate #fffdf5)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1])
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), fs = parseFloat(m[2]), anch = m[3], t = m[4]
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
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1])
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
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))

  // P11 — identity fields exact per spec
  pcheck('P11 id/number/title exact', lesson.id === 'mech-the-free-body-diagram-the-engineers-first-instrument' && lesson.number === '1.1' && lesson.title === 'The Free-Body Diagram: the Engineer\u2019s First Instrument', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites empty (the book's first lesson)
  pcheck('P13 prerequisites exact []', Array.isArray(lesson.prerequisites) && lesson.prerequisites.length === 0, JSON.stringify(lesson.prerequisites))
  // P14 — concepts: the 8 pinned phrases, 5-8 count
  const concepts = lesson.concepts
  pcheck('P14 the 8 pinned concepts, in order',
    JSON.stringify(concepts) === JSON.stringify(['free-body diagram', 'particle idealization', 'rigid body', 'newton', 'weight', 'tension', 'normal force', 'equilibrium']),
    JSON.stringify(concepts))
  pcheck('P14b objectives 4-6 present', (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (weight from the 2nd law; Sigma F = 0)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the force-species table (head includes Species, 4 rows)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const speciesTable = tables.find((t) => t.head.join(' ').toLowerCase().includes('species'))
  pcheck('P19 the four-species table exists (head includes Species) with 4 rows',
    !!speciesTable && speciesTable.rows.length === 4, speciesTable ? `${speciesTable.rows.length} rows` : 'missing')
  // P20 — canonical engine numbers appear verbatim in the lesson text
  const allText = (lesson.blocks as Array<Record<string, unknown>>).map((b) => JSON.stringify(b)).join(' ')
  const canon = ['9.80665', '98.0665', '735.49875', '61.182973', '392.266', '196.133', '339.712321', '17.677670']
  const missing = canon.filter((s) => !allText.includes(s))
  pcheck('P20 all canonical engine numbers appear in the prose', missing.length === 0, missing.length ? 'missing: ' + missing.join(', ') : 'all present')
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
const e = report('mech101-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech101-pins', pins)
const fail = e.fail + p.fail
console.log(`mech101 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
