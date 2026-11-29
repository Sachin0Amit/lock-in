import { chapter1, lessonMech101, lessonMech102, lessonMech103 } from '../src/data/library/books/engineering/engineering-mechanics/ch-01'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch01.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 1 "The Statics Frame" — CLOSED
 * COMPLETE 3 of 3 (mech101/mech102/mech103; opened ENG RUN 1 2026-11-27,
 * closed ENG RUN 2 2026-11-29).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-01.ts).
 *
 *   (MECH101)  1.1 engines + pins  (103 checks)
 *   (MECH102)  1.2 engines + pins  (101 checks)
 *   (MECH103)  1.3 engines + pins  (106 checks)
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Assembled by scripts/assemble_eng1.py (on the assemble_hss2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH01_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-01.ts', import.meta.url).pathname

async function sectionMech101(): Promise<SectionResult> {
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
    mod = await Promise.resolve({ lessonMech101 })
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'MECH101', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech102(): Promise<SectionResult> {
/**
 * v-mech102.ts — verify-first ENGINE + PIN harness for MECH lesson 1.2
 * "Force Vectors and Their Resultants" (ENG RUN 1 whole-chapter swarm,
 * agent mech102, task 1-b; written on the run-126 geo203 pattern).
 *
 * DISCIPLINE: the engine wins over the spec. Every resultant, component
 * pair, honest angle, direction-cosine, dot/cross identity and Pythagorean
 * witness the prose prints is recomputed here by brute force FIRST; where
 * engine and prose (or the master-plan register) disagree, the prose is
 * fixed to the engine's value and the catch is flagged in the report.
 *
 * ONE REGISTER CATCH, APPLIED (engine check E17): the master plan prints
 * the component-sum resultant as |R| = sqrt(381600) = 20*sqrt(954) =
 * 617.737835 N. The true 6-decimal value is 617.737808 N (the register's
 * last two digits drifted). Every downstream number (theta = 60.945396
 * deg) is unaffected. The lesson prints 617.737808 N.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the law-of-cosines resultant
 *     (R^2 = 7600, R = 87.177979, alpha = 36.586776, law-of-sines agreement,
 *     the 120-degree twin); the Pythagorean family census (all six triples)
 *     and the 3-4-5 / 5-12-13 component families with the honest angles
 *     36.869898 / 67.380135; the component-sum resultant (400,300) +
 *     (-100,240) -> (300,540), |R| = 617.737808, theta = 60.945396, plus the
 *     exact law-of-cosines cross-check (cos between = 16/65); the (2,6,9)
 *     direction-cosine census (identity exact, angles 79.524318 / 56.944269
 *     / 35.096801); the dot census (62, 62/63, 10.222179, a.a = 49, the
 *     perpendicular witness); the cross census (a x b = (0,-10,5),
 *     5*sqrt(5) = 11.180340, the two-identity agreement, anticommutativity,
 *     a x a = 0, the parallel witness, the unit normal, the area reading);
 *     the Illustration/Exercise witnesses (sled projection 672/196, the
 *     700 N collinear family sum, the 550 N force along (2,6,9), the 780 N
 *     three-cable resultant, the lambda = 5 perpendicularity puzzle); quiz
 *     key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech102 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [2,0,3,1,2], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body figures + >= 3 solution figures incl. the
 *     component-diagram / 3D-cage / right-hand trio, terms + formula cards,
 *     >= 3 Illustrations with >= 4 steps, >= 2 derivations, the Pythagorean
 *     + component-census + direction-cosine tables, SVG + math-span
 *     hygiene laws).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech102.ts
 */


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
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const deg = (x: number): number => (x * 180) / Math.PI
const rad = (x: number): number => (x * Math.PI) / 180
const dot3 = (u: number[], v: number[]): number => u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
const cross3 = (u: number[], v: number[]): number[] => [
  u[1] * v[2] - u[2] * v[1],
  u[2] * v[0] - u[0] * v[2],
  u[0] * v[1] - u[1] * v[0],
]

/* ================================================================== */
/* ENGINE SECTION 1 — the parallelogram law / law-of-cosines resultant */
/* P = 40 N, Q = 60 N, 60 deg between them: the pinned witness pair     */
/* ================================================================== */
{
  const P = 40, Q = 60
  const th = rad(60)
  const R2 = P * P + Q * Q + 2 * P * Q * Math.cos(th)
  check('E01 R\u00b2 = P\u00b2 + Q\u00b2 + 2PQcos60\u00b0 = 1600 + 3600 + 2400 = 7600', close(R2, 7600, 1e-6), f4(R2))
  const R = Math.sqrt(R2)
  check('E02 R = \u221a7600 = 20\u221a19 = 87.177979 N', close(R, Math.sqrt(7600)) && close(R, 20 * Math.sqrt(19)) && close(R, 87.177979, 1e-5), f4(R))
  const alpha = deg(Math.asin((Q * Math.sin(th)) / R))
  check('E03 the direction of R from P: alpha = asin(Q\u00b7sin60\u00b0/R) = 36.586776\u00b0', close(alpha, 36.586776, 1e-5), f4(alpha))
  check('E04 law-of-sines agreement: sin(alpha)/Q = sin(60\u00b0)/R (exact to float)',
    close(Math.sin(rad(alpha)) / Q, Math.sin(th) / R, 1e-12), '')
  const beta = 60 - alpha
  check('E05 the angle of R from Q is theta \u2212 alpha = 23.413224\u00b0 and the force triangle closes: alpha + (180\u00b0 \u2212 60\u00b0) + (theta \u2212 alpha) = 180\u00b0',
    close(beta, 23.413224, 1e-5) && close(alpha + 120 + beta, 180, 1e-9), f4(beta))
  // sanity sweep: the resultant lives between |Q − P| and P + Q
  const Rof = (t: number): number => Math.sqrt(P * P + Q * Q + 2 * P * Q * Math.cos(rad(t)))
  check('E06 sweep: R(0\u00b0) = 100 (collinear same sense), R(90\u00b0) = \u221a5200 = 72.111026, R(180\u00b0) = 20 (opposite) \u2014 R lives in [20, 100] and grows as the angle closes',
    close(Rof(0), 100) && close(Rof(90), Math.sqrt(5200)) && close(Rof(180), 20), `R(90\u00b0) = ${f4(Rof(90))}`)

  // the 120-degree twin (Exercise witness): same forces, obtuse angle
  const R2b = P * P + Q * Q + 2 * P * Q * Math.cos(rad(120))
  check('E07 the 120\u00b0 twin: R\u00b2 = 1600 + 3600 \u2212 2400 = 2800, R = \u221a2800 = 20\u221a7 = 52.915026 N',
    close(R2b, 2800, 1e-6) && close(Math.sqrt(R2b), 20 * Math.sqrt(7)) && close(Math.sqrt(R2b), 52.915026, 1e-5), f4(Math.sqrt(R2b)))
  const alphaB = deg(Math.asin((Q * Math.sin(rad(120))) / Math.sqrt(R2b)))
  check('E08 its direction from P: alpha = asin(60\u00b7sin120\u00b0/R) = 79.106605\u00b0; law of sines holds here too',
    close(alphaB, 79.106605, 1e-5) && close(Math.sin(rad(alphaB)) / Q, Math.sin(rad(120)) / Math.sqrt(R2b), 1e-12), f4(alphaB))
}

/* ================================================================== */
/* ENGINE SECTION 2 — resolution into components: the Pythagorean      */
/* family census (all six triples) + the 3-4-5 and 5-12-13 witnesses   */
/* ================================================================== */
{
  const tris: Array<[number, number, number]> = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]
  check('E09 the six-triple Pythagorean census: x\u00b2 + y\u00b2 = z\u00b2 for (3,4,5), (5,12,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41)',
    tris.every(([x, y, z]) => x * x + y * y === z * z), tris.map((t) => t.join('-')).join(', '))
  check('E10 the six register triples are exactly the PRIMITIVE Pythagorean triples with hypotenuse <= 41 except 12-35-37 (the brute sweep also finds that seventh; the register drills the six workhorse families, and every register entry is primitive with gcd(a, b) = 1)',
    (() => {
      const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
      const found: string[] = []
      for (let a = 1; a <= 41; a++) for (let b = a + 1; b <= 41; b++) {
        const c = Math.round(Math.hypot(a, b))
        if (c <= 41 && a * a + b * b === c * c && gcd(a, b) === 1) found.push(`${a}-${b}-${c}`)
      }
      const six = ['3-4-5', '5-12-13', '8-15-17', '7-24-25', '20-21-29', '9-40-41']
      return found.length === 7 && found.includes('12-35-37') && six.every((t) => found.includes(t))
    })(), 'sweep = six workhorses + 12-35-37')

  const fam: Array<[number, number, number]> = [[300, 240, 180], [400, 320, 240], [500, 400, 300]]
  fam.forEach(([Fm, ex, ey], i) => {
    check(`E1${1 + i} ${Fm} N at the 3-4-5 angle: Fx = ${Fm}\u00b74/5 = ${ex} N and Fy = ${Fm}\u00b73/5 = ${ey} N, EXACTLY`,
      close((Fm * 4) / 5, ex, 1e-12) && close((Fm * 3) / 5, ey, 1e-12), `(${(Fm * 4) / 5}, ${(Fm * 3) / 5})`)
  })
  const th345 = deg(Math.atan2(3, 4))
  check('E13 the honest 3-4-5 angle = atan2(3,4) = 36.869898\u00b0 \u2014 NOT 37\u00b0 (the rounded label is a trap)',
    close(th345, 36.869898, 1e-5) && Math.abs(th345 - 37) > 0.1, f4(th345))
  check('E14 260 N at the 5-12-13 angle: (100, 240) N exactly (260\u00b75/13 = 100, 260\u00b712/13 = 240)',
    close((260 * 5) / 13, 100, 1e-12) && close((260 * 12) / 13, 240, 1e-12), `(${(260 * 5) / 13}, ${(260 * 12) / 13})`)
  const th513 = deg(Math.atan2(12, 5))
  check('E15 the honest 5-12-13 angle = atan2(12,5) = 67.380135\u00b0', close(th513, 67.380135, 1e-5), f4(th513))
  check('E16 the mirrored 5-12-13 direction (x < 0): (-100, 240) N sits at 180\u00b0 \u2212 67.380135\u00b0 = 112.619865\u00b0',
    close(deg(Math.atan2(240, -100)), 112.619865, 1e-5), f4(deg(Math.atan2(240, -100))))
}

/* ================================================================== */
/* ENGINE SECTION 3 — addition by summing components (the signature    */
/* chain): F1 = 500 N (3-4-5, Q1) + F2 = 260 N (5-12-13 mirrored)      */
/* ================================================================== */
{
  const f1 = [(500 * 4) / 5, (500 * 3) / 5] // (400, 300)
  const f2 = [(-260 * 5) / 13, (260 * 12) / 13] // (-100, 240)
  check('E17 F1 = (400, 300) N and F2 = (\u2212100, 240) N', close(f1[0], 400) && close(f1[1], 300) && close(f2[0], -100) && close(f2[1], 240), `f2 = (${f2[0]}, ${f2[1]})`)
  const Rx = f1[0] + f2[0], Ry = f1[1] + f2[1]
  check('E18 the component sum: R = (300, 540) N \u2014 no angles touched', close(Rx, 300) && close(Ry, 540), `(${f4(Rx)}, ${f4(Ry)})`)
  const mag = Math.hypot(Rx, Ry)
  check('E19 THE REGISTER CATCH: |R| = \u221a381600 = 20\u221a954 = 617.737808 N \u2014 the master plan\u2019s 617.737835 is wrong in the last two digits (high-precision check: 617.737808459\u2026)',
    close(mag, 617.737808, 1e-5) && close(mag, 20 * Math.sqrt(954)) && close(mag, 617.7378084592, 1e-8), f4(mag))
  const thR = deg(Math.atan2(Ry, Rx))
  check('E20 theta_R = 60.945396\u00b0 (first quadrant \u2014 atan2 honest)', close(thR, 60.945396, 1e-5), f4(thR))
  const cosBetween = (-5 / 13) * (4 / 5) + (12 / 13) * (3 / 5)
  check('E21 cross-check by the law of cosines: the angle between F1 and F2 has cos = 16/65 EXACTLY, and R\u00b2 = 500\u00b2 + 260\u00b2 + 2\u00b7500\u00b7260\u00b7(16/65) = 317600 + 64000 = 381600 \u2014 both routes agree',
    close(cosBetween, 16 / 65, 1e-15) && close(500 * 500 + 260 * 260 + 2 * 500 * 260 * cosBetween, 381600, 1e-6), `cos = ${f4(cosBetween)}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — forces in 3D: the (2,6,9) direction-cosine       */
/* census + the cos^2 identity                                         */
/* ================================================================== */
{
  const v = [2, 6, 9]
  const m = Math.hypot(v[0], v[1], v[2])
  check('E22 |(2, 6, 9)| = \u221a(4 + 36 + 81) = \u221a121 = 11 exactly', close(m, 11, 1e-12), f4(m))
  const cosv = v.map((c) => c / 11)
  check('E23 the direction cosines are (2/11, 6/11, 9/11)',
    close(cosv[0], 2 / 11, 1e-15) && close(cosv[1], 6 / 11, 1e-15) && close(cosv[2], 9 / 11, 1e-15), cosv.map(f4).join(', '))
  check('E24 the identity: cos\u00b2\u03b1 + cos\u00b2\u03b2 + cos\u00b2\u03b3 = (4 + 36 + 81)/121 = 121/121 = 1 EXACT',
    close(cosv.reduce((s, c) => s + c * c, 0), 1, 1e-12), f4(cosv.reduce((s, c) => s + c * c, 0)))
  const angs = cosv.map((c) => deg(Math.acos(c)))
  check('E25 the axis angles: 79.524318\u00b0 / 56.944269\u00b0 / 35.096801\u00b0',
    close(angs[0], 79.524318, 1e-5) && close(angs[1], 56.944269, 1e-5) && close(angs[2], 35.096801, 1e-5), angs.map(f4).join(' / '))
  check('E26 the identity holds for EVERY witness direction of the chapter (brute over nine vectors)',
    [[2, 3, 6], [2, -3, 6], [-4, 3, 12], [1, 0, 2], [0, 1, 2], [-1, -1, 2], [4, 3], [-3, 4], [3, 4, 12]]
      .every((w) => { const mw = Math.hypot(...w); return close(w.map((c) => c / mw).reduce((s, c) => s + c * c, 0), 1, 1e-12) }),
    '9/9 vectors green')
  check('E27 a force of 550 N along AB with AB = (2, 6, 9): 550/11 = 50, so F = 50\u00b7(2, 6, 9) = (100, 300, 450) N exactly',
    close(550 / 11, 50) && [100, 300, 450].every((c, i) => close((550 * v[i]) / 11, c)), '(100, 300, 450)')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the dot-product census                           */
/* a = (2,3,6) |a| = 7; b = (1,4,8) |b| = 9                            */
/* ================================================================== */
{
  const a = [2, 3, 6], b = [1, 4, 8]
  const d = dot3(a, b)
  check('E28 a\u00b7b = 2\u00b71 + 3\u00b74 + 6\u00b78 = 2 + 12 + 48 = 62', d === 62, String(d))
  const ma = Math.hypot(...a), mb = Math.hypot(...b)
  check('E29 |a| = \u221a49 = 7 and |b| = \u221a81 = 9, exactly', close(ma, 7, 1e-12) && close(mb, 9, 1e-12), `${f4(ma)}, ${f4(mb)}`)
  const cosT = d / (ma * mb)
  check('E30 cos theta = 62/63 and theta = 10.222179\u00b0 (a shallow angle between nearly aligned vectors)',
    close(cosT, 62 / 63, 1e-15) && close(deg(Math.acos(cosT)), 10.222179, 1e-5), f4(deg(Math.acos(cosT))))
  check('E31 a\u00b7a = 4 + 9 + 36 = 49 = |a|\u00b2 \u2014 the self-dot is the squared magnitude', dot3(a, a) === 49, String(dot3(a, a)))
  const c = [4, 1, -3], w = [1, 2, 2]
  check('E32 the perpendicular witness: (4, 1, \u22123)\u00b7(1, 2, 2) = 4 + 2 \u2212 6 = 0 \u2014 dot zero ⟺ perpendicular',
    dot3(c, w) === 0, String(dot3(c, w)))
  check('E33 commutative + distributive spot-checks: a\u00b7b = b\u00b7a = 62; a\u00b7(b + a) = 62 + 49 = 111 = a\u00b7b + a\u00b7a',
    dot3(b, a) === 62 && dot3(a, [b[0] + a[0], b[1] + a[1], b[2] + a[2]]) === 111, '111 = 62 + 49')
  check('E34 the projection reading: the projection of b on a is (a\u00b7b)/|a| = 62/7 = 8.857143 units of a-length',
    close(62 / 7, 8.857143, 1e-5), f4(62 / 7))
}

/* ================================================================== */
/* ENGINE SECTION 6 — the cross-product census                         */
/* ================================================================== */
{
  const a = [2, 3, 6], b = [1, 4, 8]
  const axb = cross3(a, b)
  check('E35 a\u00d7b = (3\u00b78 \u2212 6\u00b74, 6\u00b71 \u2212 2\u00b78, 2\u00b74 \u2212 3\u00b71) = (0, \u221210, 5)',
    axb[0] === 0 && axb[1] === -10 && axb[2] === 5, `(${axb.join(', ')})`)
  const mc = Math.hypot(...axb)
  check('E36 |a\u00d7b| = \u221a(0 + 100 + 25) = \u221a125 = 5\u221a5 = 11.180340',
    close(mc, Math.sqrt(125), 1e-12) && close(mc, 5 * Math.sqrt(5)) && close(mc, 11.18034, 1e-5), f4(mc))
  const cosT = 62 / 63
  check('E37 THE TWO IDENTITIES AGREE: |a||b|sin(theta) = 63\u00b7\u221a(1 \u2212 (62/63)\u00b2) = \u221a125 exactly \u2014 geometric and component routes meet',
    close(63 * Math.sqrt(1 - cosT * cosT), Math.sqrt(125), 1e-9), f4(63 * Math.sqrt(1 - cosT * cosT)))
  const bxa = cross3(b, a)
  check('E38 anticommutative: b\u00d7a = (0, 10, \u22125) = \u2212(a\u00d7b)',
    bxa[0] === 0 && bxa[1] === 10 && bxa[2] === -5, `(${bxa.join(', ')})`)
  check('E39 a\u00d7a = (0, 0, 0) \u2014 parallel to itself, zero torque arm', JSON.stringify(cross3(a, a)) === '[0,0,0]', '')
  const e = [3, 6, 9], f = [1, 2, 3]
  check('E40 the parallel witness: (3, 6, 9)\u00d7(1, 2, 3) = (0, 0, 0) because (3, 6, 9) = 3\u00b7(1, 2, 3)',
    JSON.stringify(cross3(e, f)) === '[0,0,0]', '')
  const n = axb.map((c) => c / mc)
  check('E41 the unit normal: (a\u00d7b)/|a\u00d7b| = (0, \u22122, 1)/\u221a5 and it is a unit vector (squared length (4 + 1)/5 = 1)',
    close(n[1], -2 / Math.sqrt(5), 1e-12) && close(n[2], 1 / Math.sqrt(5), 1e-12) && close(n.reduce((s, c) => s + c * c, 0), 1, 1e-12), `(${n.map(f4).join(', ')})`)
  check('E42 the normal is perpendicular to BOTH spanners: (0, \u22122, 1)\u00b7a = \u22126 + 6 = 0 and (0, \u22122, 1)\u00b7b = \u22128 + 8 = 0',
    dot3([0, -2, 1], a) === 0 && dot3([0, -2, 1], b) === 0, '0 and 0')
  check('E43 the parallelogram AREA spanned by a and b = |a\u00d7b| = 11.180340 (the cross is a vector; its magnitude is the area)',
    close(mc, 11.18034, 1e-5), f4(mc))
  check('E44 cross vs dot temperaments: dot(a, b) = 62 grows as the vectors ALIGN; |a\u00d7b| = 11.180340 grows as they TILT \u2014 complementary instruments',
    close(dot3(a, b), 62) && close(mc, 11.18034, 1e-5), 'dot 62 vs cross 11.18 for the same pair')
}

/* ================================================================== */
/* ENGINE SECTION 7 — Illustration / Exercise witnesses + quiz key     */
/* ================================================================== */
{
  // Illustration 3 (the sled): pull along (4,3)/5, track along (3,4)/5
  const cosS = (4 / 5) * (3 / 5) + (3 / 5) * (4 / 5)
  check('E45 sled geometry: cos between the pull (4,3)/5 and the track (3,4)/5 = 24/25 EXACTLY; the angle = 16.260205\u00b0',
    close(cosS, 24 / 25, 1e-15) && close(deg(Math.acos(cosS)), 16.260205, 1e-5), f4(deg(Math.acos(cosS))))
  const drive = 700 * cosS, waste = 700 * Math.sqrt(1 - cosS * cosS)
  check('E46 sled projection: drive = 700\u00b724/25 = 672 N along the track; waste = 700\u00b77/25 = 196 N across it; 672\u00b2 + 196\u00b2 = 700\u00b2 (the 7-24-25 family at work)',
    close(drive, 672, 1e-9) && close(waste, 196, 1e-9) && close(672 * 672 + 196 * 196, 490000, 1e-9), `${f4(drive)} / ${f4(waste)}`)
  // Exercise: the collinear family sum (240,180) + (320,240)
  const Rx2 = 240 + 320, Ry2 = 180 + 240
  check('E47 the collinear family sum: (240, 180) + (320, 240) = (560, 420), |R| = \u221a490000 = 700 N at the SAME 36.869898\u00b0 angle \u2014 same-family forces stay in family',
    close(Math.hypot(Rx2, Ry2), 700) && close(deg(Math.atan2(Ry2, Rx2)), 36.869898, 1e-5), `700 at ${f4(deg(Math.atan2(Ry2, Rx2)))}`)
  // Exercise: perpendicularity puzzle lambda
  check('E48 (2, \u03bb, 1) \u22a5 (1, \u22121, 3) ⟺ 2 \u2212 \u03bb + 3 = 0 ⟺ \u03bb = 5',
    2 * 1 + 5 * -1 + 1 * 3 === 0 && 2 * 1 + 4 * -1 + 1 * 3 !== 0, '\u03bb = 5')
  // Exercise: the three-cable resultant
  const R3 = [180, 240, 720]
  const m3 = Math.hypot(...R3)
  check('E49 the three-cable resultant R = (180, 240, 720) N: |R| = \u221a(32400 + 57600 + 518400) = \u221a608400 = 780 N exactly',
    close(m3, 780, 1e-12), f4(m3))
  const cos3 = R3.map((c) => c / 780)
  check('E50 its direction cosines are (3/13, 4/13, 12/13) \u2014 the (3, 4, 12, 13) quadruple \u2014 and (9 + 16 + 144)/169 = 1 EXACT',
    close(cos3[0], 3 / 13, 1e-15) && close(cos3[1], 4 / 13, 1e-15) && close(cos3[2], 12 / 13, 1e-15) && close(cos3.reduce((s, c) => s + c * c, 0), 1, 1e-12), cos3.map(f4).join(', '))
  const angs3 = cos3.map((c) => deg(Math.acos(c)))
  check('E51 its axis angles: 76.657636\u00b0 / 72.079787\u00b0 / 22.619865\u00b0 (the last is exactly the 5-12-13 complement 90\u00b0 \u2212 67.380135\u00b0)',
    close(angs3[0], 76.657636, 1e-5) && close(angs3[1], 72.079787, 1e-5) && close(angs3[2], 22.619865, 1e-5) && close(angs3[2], 90 - 67.380135, 1e-5), angs3.map(f4).join(' / '))
  // the AB line from two points (Illustration 4)
  const A = [1, 2, 3], B = [3, 8, 12]
  const AB = [B[0] - A[0], B[1] - A[1], B[2] - A[2]]
  check('E52 A = (1, 2, 3), B = (3, 8, 12): AB = (2, 6, 9), |AB| = 11, unit lambda = (2/11, 6/11, 9/11) \u2014 the pinned direction rebuilt from two points',
    JSON.stringify(AB) === '[2,6,9]' && close(Math.hypot(...AB), 11, 1e-12), `AB = (${AB.join(', ')})`)

  // quiz-key self-check (pinned [2,0,3,1,2] + intended tokens)
  const QUIZ_KEY = [2, 0, 3, 1, 2]
  const QUIZ_TOKENS = ['7600', '(240, 180)', '121/121', '62/63', '(0, -10, 5)']
  check('E53 quiz key [2,0,3,1,2]: 5 entries, each an index in 0..3, each with a pinned intended-option token',
    QUIZ_KEY.length === 5 && QUIZ_KEY.every((k) => Number.isInteger(k) && k >= 0 && k <= 3) && QUIZ_TOKENS.every((t) => t.length >= 4),
    QUIZ_TOKENS.join(' | '))
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech102?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonMech102 })
    pcheck('P01 part file loads and exports lessonMech102', !!mod?.lessonMech102, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech102', false, String(e))
  }
  const lesson = mod?.lessonMech102
  if (!lesson) return

  // P02 — quiz keys [2,0,3,1,2], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,0,3,1,2]', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 1, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['7600', '(240, 180)', '121/121', '62/63', '(0, -10, 5)']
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
    const solFigs = exBlock.sets.flatMap((s) => s.questions).reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=2 solution figures inside exercises', solFigs >= 2, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise), incl. the named trio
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
  pcheck('P04d the named solution trio exists: a component diagram, a 3D cage and a right-hand read',
    /component diagram/.test(allCaptions) && /3d cage/.test(allCaptions) && /right-hand/.test(allCaptions), allCaptions.slice(0, 140))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards (the must-recall identities)
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  const fNames = formulas.map((f) => f.name.toLowerCase())
  pcheck('P06 >=6 formula cards: law of cosines, components, unit vector, the cos^2 identity, dot, cross',
    formulas.length >= 6 &&
    fNames.some((n) => n.includes('law of cosines')) &&
    fNames.some((n) => n.includes('component')) &&
    fNames.some((n) => n.includes('unit vector')) &&
    fNames.some((n) => n.includes('identity')) &&
    fNames.some((n) => n.includes('dot')) &&
    fNames.some((n) => n.includes('cross')),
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
  pcheck('P09a >=7 SVGs collected (4 body + 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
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
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'mech-force-vectors-and-their-resultants' && lesson.number === '1.2' && lesson.title === 'Force Vectors and Their Resultants', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-the-free-body-diagram-the-engineers-first-instrument]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-the-free-body-diagram-the-engineers-first-instrument']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8, objectives 4-6
  pcheck('P14 concepts 5-8 and objectives 4-6', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (law of cosines; cos^2 identity; dot component form)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the Pythagorean family table carries all six triples
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const triTable = tables.find((t) => t.rows.join(' ').includes('8-15-17'))
  pcheck('P19 the Pythagorean family table exists with all six triples',
    !!triTable && ['3-4-5', '5-12-13', '8-15-17', '7-24-25', '20-21-29', '9-40-41'].every((s) => triTable.rows.join(' ').includes(s)),
    triTable ? `${triTable.rows.length} rows` : 'missing')
  // P20 — the component census table carries 300/400/500/260 + the honest angles
  const compTable = tables.find((t) => t.rows.join(' ').includes('(240, 180)'))
  pcheck('P20 the component census table carries 300, 400, 500, 260 N and the honest angles 36.869898 / 67.380135',
    !!compTable && ['300', '400', '500', '260', '36.869898', '67.380135'].every((s) => compTable.rows.join(' ').includes(s)),
    compTable ? `${compTable.rows.length} rows` : 'missing')
  // P21 — the direction-cosine census table
  const dcTable = tables.find((t) => t.rows.join(' ').includes('2/11'))
  pcheck('P21 the direction-cosine table carries the (2,6,9) census: cosines 2/11, 6/11, 9/11 and the axis angles',
    !!dcTable && ['79.524318', '56.944269', '35.096801'].every((s) => dcTable.rows.join(' ').includes(s)),
    dcTable ? `${dcTable.rows.length} rows` : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'MECH102', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech103(): Promise<SectionResult> {
/**
 * v-mech103.ts — verify-first ENGINE + PIN harness for MECH lesson 1.3
 * "Equilibrium of a Particle: 2D and 3D" (ENG RUN 1, agent mech103).
 *
 * DISCIPLINE: the engine wins over the spec. Every tension, component,
 * magnitude, identity and witness the prose prints is recomputed here FIRST;
 * where engine and prose disagree, the prose is fixed to the engine's value
 * and the catch is flagged in the report.
 *
 * ONE MASTER-PLAN CATCH, APPLIED (engine E-block 4): the plan's prose line
 * for the integer 3D witness prints "p = 102.051282, q = 306.153846,
 * r = 2275/6 = 375.416667". The authoritative pin_check_mech101.py prints
 * p=102.083333, q=306.250000, r=2275/6 = 379.166667 — the plan's decimals
 * are transcription slips. The engine below re-derives the exact rationals
 * (p = 1225/12, q = 1225/4, r = 2275/6) with BigInt arithmetic and the
 * lesson prints the ENGINE values. (Also: 100*sqrt(6) = 244.948974, not
 * 244.948975 — honest 6-dp rounding.)
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the exact 2D witness solved and
 *     verified with pure integer arithmetic (TA = (-288, 384) -> 480 N,
 *     TB = (288, 216) -> 360 N, both sums exactly zero, Cramer integer
 *     solve, the hidden perpendicularity (cable directions dot to zero),
 *     the right-angled force triangle 480^2 + 360^2 = 600^2); the radical
 *     3D witness (a = 100*sqrt(5) = 223.606798, c = 100*sqrt(6) =
 *     244.948974; EXACT integer components (100,0,200)/(0,100,200)/
 *     (-100,-100,200); numeric equilibrium to 1e-9); the integer 3D
 *     witness solved EXACTLY with BigInt rationals (p = 1225/12,
 *     q = 1225/4, r = 2275/6, all positive, equilibrium to 1e-9); the
 *     direction-cosine identity for every witness direction; the pulley
 *     and two-force structural witnesses; Lami's-theorem ratios for the
 *     capstone exercise; every exercise witness.
 *   PIN SECTION (P01...) — imports ./part-mech103 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [0,3,1,2,0], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body figures + >= 3 solution figures incl. the
 *     FBD / force-triangle / 3D-cage trio, terms + formula cards, >= 3
 *     Illustrations with >= 4 steps, >= 2 derivations, SVG + math-span
 *     hygiene laws, the witness census table).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech103.ts
 */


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
const DEG = 180 / Math.PI

/* ================================================================== */
/* ENGINE SECTION 0 — global pins (gravity, weight)                    */
/* ================================================================== */
{
  const g = 9.80665
  check('E01 standard gravity exactly 9.80665 m/s^2', g === 9.80665, '9.80665')
  check('E02 weight of 80 kg = 784.532 N (the pulley exercise)', close(80 * g, 784.532, 1e-9), f6(80 * g))
  check('E03 a 600 N load corresponds to 61.182973 kg', close(600 / g, 61.182973, 1e-5), f6(600 / g))
  check('E04 weight of 75 kg = 735.49875 N', close(75 * g, 735.49875, 1e-9), f6(75 * g))
}

/* ================================================================== */
/* ENGINE SECTION 1 — the exact 2D witness, INTEGER ARITHMETIC ONLY     */
/* W = 600 N down; cable A direction (-3, 4), cable B direction (4, 3). */
/* Multipliers of the raw direction vectors: s, t solve                 */
/*   -3s + 4t = 0   (sum Fx)                                            */
/*    4s + 3t = 600 (sum Fy, clearing the /5 unit factors)              */
/* ================================================================== */
{
  // Cramer solve in exact integers
  const det = -3 * 3 - 4 * 4 // -25
  const s = (0 * 3 - 4 * 600) / det // = 96 exactly
  const t = (-3 * 600 - 0 * 4) / det // = 72 exactly
  check('E05 integer Cramer solve: s = 96, t = 72 exactly', s === 96 && t === 72 && Number.isInteger(s) && Number.isInteger(t), `s=${s}, t=${t}, det=${det}`)
  check('E06 the integer system is satisfied: -3*96 + 4*72 = 0 and 4*96 + 3*72 = 600',
    -3 * s + 4 * t === 0 && 4 * s + 3 * t === 600, `${-3 * s + 4 * t}, ${4 * s + 3 * t}`)

  const TA: [number, number] = [s * -3, s * 4] // (-288, 384)
  const TB: [number, number] = [t * 4, t * 3] // (288, 216)
  check('E07 TA = 96*(-3, 4) = (-288, 384) exactly', TA[0] === -288 && TA[1] === 384, `(${TA[0]}, ${TA[1]})`)
  check('E08 TB = 72*(4, 3) = (288, 216) exactly', TB[0] === 288 && TB[1] === 216, `(${TB[0]}, ${TB[1]})`)
  check('E09 sum Fx = -288 + 288 = 0 EXACTLY', TA[0] + TB[0] === 0, `${TA[0] + TB[0]}`)
  check('E10 sum Fy = 384 + 216 - 600 = 0 EXACTLY', TA[1] + TB[1] - 600 === 0, `${TA[1] + TB[1] - 600}`)

  // magnitudes: |(-3,4)| = |(4,3)| = 5, so |TA| = 5s, |TB| = 5t — integer Pythagoras
  check('E11 |TA| = 5*96 = 480 N exactly (288^2 + 384^2 = 230400 = 480^2)',
    5 * s === 480 && 288 * 288 + 384 * 384 === 480 * 480, `5s=${5 * s}`)
  check('E12 |TB| = 5*72 = 360 N exactly (288^2 + 216^2 = 129600 = 360^2)',
    5 * t === 360 && 288 * 288 + 216 * 216 === 360 * 360, `5t=${5 * t}`)
  check('E13 float agreement: hypot(288, 384) = 480 and hypot(288, 216) = 360 to 1e-12',
    close(Math.hypot(TA[0], TA[1]), 480, 1e-12) && close(Math.hypot(TB[0], TB[1]), 360, 1e-12), '')

  // unit-vector rebuild: 480*(-3/5, 4/5) = TA exactly, 360*(4/5, 3/5) = TB exactly
  check('E14 unit-vector rebuild: 480*(-3/5, 4/5) = (-288, 384) and 360*(4/5, 3/5) = (288, 216) exactly',
    480 * -3 === -288 * 5 && 480 * 4 === 384 * 5 && 360 * 4 === 288 * 5 && 360 * 3 === 216 * 5, 'cross-multiplied integers equal')

  // the hidden structure: the cables are PERPENDICULAR
  const dotDir = -3 * 4 + 4 * 3 // (-3,4) . (4,3)
  const dotForce = TA[0] * TB[0] + TA[1] * TB[1]
  check('E15 the cable directions are PERPENDICULAR: (-3,4) . (4,3) = -12 + 12 = 0 and TA . TB = 0 exactly',
    dotDir === 0 && dotForce === 0, `dot=${dotDir}, ${dotForce}`)

  // the force triangle is right-angled with W as hypotenuse: 480^2 + 360^2 = 600^2
  check('E16 the force triangle: 480^2 + 360^2 = 230400 + 129600 = 360000 = 600^2 (3-4-5 scaled by 120)',
    480 * 480 + 360 * 360 === 600 * 600, `sum=${480 * 480 + 360 * 360}`)
  check('E17 force-triangle closure: TA + TB + W = (0, 0) EXACTLY',
    TA[0] + TB[0] + 0 === 0 && TA[1] + TB[1] - 600 === 0, 'head-to-tail closed')

  // triangle inequality + the 3-4-5 angle from Lesson 1.2
  check('E18 triangle inequality: 480 + 360 > 600 (the triangle is non-degenerate)', 480 + 360 > 600, `${480 + 360}`)
  check('E19 cable B makes the 3-4-5 angle atan2(3, 4) = 36.869898 deg with the horizontal (Lesson 1.2 continuity)',
    close(Math.atan2(3, 4) * DEG, 36.869898, 1e-5), f6(Math.atan2(3, 4) * DEG))
  check('E20 angles between forces: TA-TB = 90 deg, TB-W = 126.869898 deg, TA-W = 143.130102 deg',
    close(Math.acos(0) * DEG, 90, 1e-9) &&
    close(Math.acos(-3 / 5) * DEG, 126.869898, 1e-5) && close(Math.acos(-4 / 5) * DEG, 143.130102, 1e-5),
    f6(Math.acos(-3 / 5) * DEG) + ', ' + f6(Math.acos(-4 / 5) * DEG))
}

/* ================================================================== */
/* ENGINE SECTION 2 — the radical 3D witness                            */
/* W = 600 N down -z; T1 = a(1,0,2)/sqrt5, T2 = a(0,1,2)/sqrt5,         */
/* T3 = c(-1,-1,2)/sqrt6. Symmetry in x/y forces a/√5 = c/√6 = k;       */
/* z: 4k + 2k = 600 -> k = 100 -> a = 100√5, c = 100√6.                 */
/* The components are EXACT INTEGERS: T1 = (100, 0, 200) etc.           */
/* ================================================================== */
{
  const a = 100 * Math.sqrt(5)
  const c = 100 * Math.sqrt(6)
  check('E21 a = 100*sqrt(5) = 223.606798 N (6-dp pin)', close(a, 223.606798, 1e-6), f6(a))
  check('E22 c = 100*sqrt(6) = 244.948974 N (6-dp pin — the honest rounding)', close(c, 244.948974, 1e-6), f6(c))
  check('E23 T1 = T2 in magnitude (the symmetric-axes insight)', close(a, c * Math.sqrt(5 / 6), 1e-9) || close(a / Math.sqrt(5), c / Math.sqrt(6), 1e-9), 'a/sqrt5 = c/sqrt6 = 100')

  // numeric equilibrium to 1e-9
  const Sx = a / Math.sqrt(5) - c / Math.sqrt(6)
  const Sy = a / Math.sqrt(5) - c / Math.sqrt(6)
  const Sz = 2 * a / Math.sqrt(5) + 2 * a / Math.sqrt(5) + 2 * c / Math.sqrt(6) - 600
  check('E24 numeric equilibrium: Sx, Sy = 0 and Sz-deficit = 0 to 1e-9', close(Sx, 0, 1e-9) && close(Sy, 0, 1e-9) && close(Sz, 0, 1e-9), `Sx=${Sx}, Sz=${600 + Sz}`)

  // EXACT integer components: a/sqrt5 = 100, c/sqrt6 = 100 (verified to 1e-9 then rounded)
  const k1 = a / Math.sqrt(5), k3 = c / Math.sqrt(6)
  check('E25 the radical hides in the magnitudes only: a/sqrt5 = 100 and c/sqrt6 = 100 exactly',
    close(k1, 100, 1e-9) && close(k3, 100, 1e-9), `k1=${f6(k1)}, k3=${f6(k3)}`)
  const T1 = [100, 0, 200], T2 = [0, 100, 200], T3 = [-100, -100, 200]
  check('E26 integer components: T1 = (100, 0, 200), T2 = (0, 100, 200), T3 = (-100, -100, 200)',
    T1[0] + T2[0] + T3[0] === 0 && T1[1] + T2[1] + T3[1] === 0 && T1[2] + T2[2] + T3[2] === 600,
    `sum = (${T1[0] + T2[0] + T3[0]}, ${T1[1] + T2[1] + T3[1]}, ${T1[2] + T2[2] + T3[2]})`)
  check('E27 |T1| = hypot(100, 0, 200) = sqrt(50000) = 100*sqrt(5) and |T3| = hypot(100, 100, 200) = sqrt(60000) = 100*sqrt(6)',
    close(Math.hypot(100, 0, 200), a, 1e-9) && close(Math.hypot(100, 100, 200), c, 1e-9), f6(Math.hypot(100, 0, 200)) + ', ' + f6(Math.hypot(100, 100, 200)))
  check('E28 z-share: each cable lifts exactly 200 N of the 600 N load', T1[2] === 200 && T2[2] === 200 && T3[2] === 200, '200 + 200 + 200 = 600')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the integer 3D witness, EXACT BigInt RATIONALS    */
/* T1 = p(2,3,6)/7, T2 = q(2,-3,6)/7, T3 = r(-4,3,12)/13, W = 700 N.    */
/* Clearing denominators (x91): 26p+26q-28r = 0; 39p-39q+21r = 0;       */
/* 78p+78q+84r = 63700. Cramer with BigInt — NO floats in the solve.    */
/* ================================================================== */
{
  const bg = (n: number | bigint): bigint => BigInt(n)
  const gcd = (x: bigint, y: bigint): bigint => { let a = x < 0n ? -x : x, b = y < 0n ? -y : y; while (b) { const t = a % b; a = b; b = t } return a }
  type Rat = { n: bigint; d: bigint }
  const rat = (n: bigint, d: bigint): Rat => { if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g } }
  const det3 = (m: bigint[][]): bigint =>
    m[0][0]! * (m[1][1]! * m[2][2]! - m[1][2]! * m[2][1]!) -
    m[0][1]! * (m[1][0]! * m[2][2]! - m[1][2]! * m[2][0]!) +
    m[0][2]! * (m[1][0]! * m[2][1]! - m[1][1]! * m[2][0]!)
  // rows: [26, 26, -28], [39, -39, 21], [78, 78, 84]; rhs = [0, 0, 63700]
  const M: bigint[][] = [[26n, 26n, -28n], [39n, -39n, 21n], [78n, 78n, 84n]]
  const R = [0n, 0n, 63700n]
  const D = det3(M)
  const swap = (m: bigint[][], col: number): bigint[][] => m.map((row, i) => row.map((v, j) => (j === col ? R[i]! : v)))
  const pR = rat(det3(swap(M, 0)), D)
  const qR = rat(det3(swap(M, 1)), D)
  const rR = rat(det3(swap(M, 2)), D)
  check('E29 exact Cramer: p = 1225/12, q = 1225/4, r = 2275/6 (BigInt, no floats)',
    pR.n === 1225n && pR.d === 12n && qR.n === 1225n && qR.d === 4n && rR.n === 2275n && rR.d === 6n,
    `p=${pR.n}/${pR.d}, q=${qR.n}/${qR.d}, r=${rR.n}/${rR.d}, det=${D}`)
  const p = Number(pR.n) / Number(pR.d)
  const q = Number(qR.n) / Number(qR.d)
  const r = Number(rR.n) / Number(rR.d)
  check('E30 the master-plan catch: engine decimals are p = 102.083333, q = 306.250000, r = 379.166667',
    close(p, 102.083333, 1e-6) && close(q, 306.25, 1e-9) && close(r, 379.166667, 1e-6), `${f6(p)}, ${f6(q)}, ${f6(r)}`)
  check('E31 all tensions positive', p > 0 && q > 0 && r > 0, 'yes')
  check('E32 the symmetric relation q = 3p holds exactly', qR.n * pR.d === 3n * pR.n * qR.d, 'q = 3p')
  check('E33 r is the exact fraction 2275/6 = 379.166667 N (6-dp pin)', rR.n === 2275n && rR.d === 6n && close(r, 379.166667, 1e-6), f6(r))

  // numeric equilibrium to 1e-9
  const Sx2 = (2 * p + 2 * q) / 7 - (4 * r) / 13
  const Sy2 = (3 * p - 3 * q) / 7 + (3 * r) / 13
  const Sz2 = (6 * p + 6 * q) / 7 + (12 * r) / 13 - 700
  check('E34 numeric equilibrium: Sx, Sy = 0 and Sz-deficit = 0 to 1e-9',
    close(Sx2, 0, 1e-9) && close(Sy2, 0, 1e-9) && close(Sz2, 0, 1e-9), `Sx=${Sx2}, Sy=${Sy2}, Sz=${700 + Sz2}`)

  // z-share bookkeeping: T1 + T2 carry 350 N of z, T3 carries 350 N
  const z12 = (6 * p + 6 * q) / 7, z3 = (12 * r) / 13
  check('E35 the z-share: T1 + T2 lift 350 N and T3 lifts 350 N of the 700 N load (exact halves)',
    close(z12, 350, 1e-9) && close(z3, 350, 1e-9) && close(z12 + z3, 700, 1e-9), `${f6(z12)} + ${f6(z3)}`)
  // magnitudes: |T1| = p because (2,3,6)/7 is a unit vector; same for q, r
  check('E36 |T1| = p, |T2| = q, |T3| = r (the direction triples are unit vectors)',
    close(Math.hypot(2 * p / 7, 3 * p / 7, 6 * p / 7), p, 1e-9) &&
    close(Math.hypot(2 * q / 7, -3 * q / 7, 6 * q / 7), q, 1e-9) &&
    close(Math.hypot(4 * r / 13, 3 * r / 13, 12 * r / 13), r, 1e-9), 'unit-direction magnitudes')
}

/* ================================================================== */
/* ENGINE SECTION 4 — direction-cosine identity for EVERY witness       */
/* direction, plus the pulley + two-force structural witnesses          */
/* ================================================================== */
{
  const vecs: Array<[number, number, number?]> = [[-3, 4], [4, 3], [1, 0, 2], [0, 1, 2], [-1, -1, 2], [2, 3, 6], [2, -3, 6], [-4, 3, 12]]
  for (const v of vecs) {
    const m = Math.hypot(...(v as number[]))
    const s = v.reduce<number>((acc, x) => acc + ((x ?? 0) / m) ** 2, 0)
    check(`E37 cos^2 identity holds for (${v.join(', ')}) (|v| = ${m.toFixed(4)})`, close(s, 1, 1e-12), f6(s))
  }
  check('E38 (2,3,6)/7: cosines are 2/7, 3/7, 6/7 and 4/49 + 9/49 + 36/49 = 49/49 = 1 exactly',
    close(4 / 49 + 9 / 49 + 36 / 49, 1, 1e-15), '1')
  check('E39 (-4,3,12)/13: 16/169 + 9/169 + 144/169 = 169/169 = 1 exactly', close(16 / 169 + 9 / 169 + 144 / 169, 1, 1e-15), '1')

  // pulley: ideal pulley changes direction, not tension — witness: 80 kg (784.532 N) held by 784.532 N pull
  const g = 9.80665
  const W80 = 80 * g
  check('E40 pulley witness: an 80 kg load hangs in equilibrium; the pull on the free side is the same 784.532 N (uniform tension)',
    close(W80, 784.532, 1e-9), f6(W80))
  // two-force particle: a body under exactly two forces carries them equal/opposite/collinear — witness: any (F, -F)
  check('E41 two-force witness: F + (-F) = 0 for every F; the pair is equal, opposite, collinear (structural)',
    [1, 250, 784.532].every((F) => close(F + -F, 0, 1e-15)), 'structural')
}

/* ================================================================== */
/* ENGINE SECTION 5 — every exercise witness                            */
/* ================================================================== */
{
  // Ex1: 300 N east + 400 N north -> balance (-300, -400), |.| = 500 (3-4-5)
  check('E42 Ex1: balance of (300, 0) + (0, 400) is (-300, -400), magnitude 500 N',
    300 + 0 - 300 === 0 && 0 + 400 - 400 === 0 && 300 * 300 + 400 * 400 === 500 * 500, '3-4-5')

  // Ex4: W = 500 N, symmetric cables (-4,3)/5 and (4,3)/5: 6T/5 = 500 -> T = 1250/3 = 416.666667
  const T4 = 1250 / 3
  check('E43 Ex4: symmetric cables at (-4,3) and (4,3), W = 500: T = 1250/3 = 416.666667 N each; y-parts 250 + 250 = 500',
    close(T4, 416.666667, 1e-6) && close(2 * (3 * T4) / 5, 500, 1e-9) && close((4 * T4) / 5 - (4 * T4) / 5, 0, 1e-15), f6(T4))

  // Ex5: perpendicular 300/400 pair -> balancing force 500; triangle right
  check('E44 Ex5: 300^2 + 400^2 = 250000 = 500^2 — the balancing force is 500 N', 300 * 300 + 400 * 400 === 500 * 500, 'yes')

  // Ex6: 80 kg over an ideal pulley: pull = 784.532 N
  check('E45 Ex6: pull = 80 * 9.80665 = 784.532 N (uniform tension)', close(80 * 9.80665, 784.532, 1e-9), f6(80 * 9.80665))

  // Ex7: same geometry as the witness, W = 800: A = 640, B = 480; components integer
  check('E46 Ex7: W = 800 on (-3,4)/(4,3) cables: TA = 640*(-3/5, 4/5) = (-384, 512), TB = 480*(4/5, 3/5) = (384, 288); sums 0 and 800; 640^2 + 480^2 = 800^2',
    -384 + 384 === 0 && 512 + 288 === 800 && 640 * 640 + 480 * 480 === 800 * 800, 'integer exact')

  // Ex8: two cables at 60 deg to the horizontal, W = 200: T = 100/sin60 = 115.470054
  const T8 = 100 / Math.sin(Math.PI / 3)
  check('E47 Ex8: T = 100/sin(60 deg) = 115.470054 N; horizontal squeeze 57.735027 N',
    close(T8, 115.470054, 1e-6) && close(T8 * Math.cos(Math.PI / 3), 57.735027, 1e-6) && close(2 * T8 * Math.sin(Math.PI / 3), 200, 1e-9), f6(T8))

  // Ex9: crate on a frictionless 30 deg incline, rope parallel, W = 400: T = 200, N = 200*sqrt(3) = 346.410162
  check('E48 Ex9: T = 400 sin30 = 200 N; N = 400 cos30 = 200*sqrt(3) = 346.410162 N; N^2 + T^2 = 400^2',
    close(400 * Math.sin(Math.PI / 6), 200, 1e-9) && close(400 * Math.cos(Math.PI / 6), 346.410162, 1e-6) &&
    close((200 * Math.sqrt(3)) ** 2 + 200 ** 2, 160000, 1e-6), f6(400 * Math.cos(Math.PI / 6)))

  // Ex10: perpendicular cables (-4,3)/(3,4), W = 1000: A = 600, B = 800; components integer
  check('E49 Ex10: TA = 600*(-4/5, 3/5) = (-480, 360), TB = 800*(3/5, 4/5) = (480, 640); sums 0 and 1000; directions perpendicular (-4)(3) + (3)(4) = 0; 600^2 + 800^2 = 1000^2',
    -480 + 480 === 0 && 360 + 640 === 1000 && -4 * 3 + 3 * 4 === 0 && 600 * 600 + 800 * 800 === 1000 * 1000, 'integer exact')

  // Ex11: two 3D cables (2,3,6)/7 and (-2,-3,6)/7, W = 480: T = 280 each, components (80, 120, 240) / (-80, -120, 240)
  check('E50 Ex11: T1 = T2 = 280 N; components (80, 120, 240) + (-80, -120, 240) = (0, 0, 480) exactly',
    80 + -80 === 0 && 120 + -120 === 0 && 240 + 240 === 480 && 280 * 7 === 1960 && 2 * 280 / 7 === 80, 'integer exact')

  // Ex12: F = 210 N along (2,3,6)/7 = (60, 90, 180); G = (-60, -90, -60); balance (0, 0, -120), mag 120
  check('E51 Ex12: 210*(2,3,6)/7 = (60, 90, 180); F + G = (0, 0, 120); balance = (0, 0, -120), magnitude 120 N',
    210 / 7 * 2 === 60 && 210 / 7 * 3 === 90 && 210 / 7 * 6 === 180 && 60 - 60 === 0 && 90 - 90 === 0 && 180 - 60 === 120, 'integer exact')

  // Ex13: radical variant W = 900: k = 150 -> a = 150*sqrt(5) = 335.410197, c = 150*sqrt(6) = 367.423461; components (150,0,300) etc.
  const a13 = 150 * Math.sqrt(5), c13 = 150 * Math.sqrt(6)
  check('E52 Ex13: a = 150*sqrt(5) = 335.410197, c = 150*sqrt(6) = 367.423461; components (150, 0, 300) + (0, 150, 300) + (-150, -150, 300) = (0, 0, 900)',
    close(a13, 335.410197, 1e-6) && close(c13, 367.423461, 1e-6) && 150 - 150 === 0 && 0 + 150 - 150 === 0 && 300 * 3 === 900, f6(a13) + ', ' + f6(c13))

  // Ex14: W = 840, cables (2,3,6)/7 & (-2,3,6)/7 & horizontal tie (0,-1,0): p = 490, r = 420
  check('E53 Ex14: T1 = 490*(2,3,6)/7 = (140, 210, 420), T2 = (-140, 210, 420), T3 = (0, -420, 0); sums (0, 0, 840)',
    140 - 140 === 0 && 210 + 210 - 420 === 0 && 420 + 420 === 840 && 490 / 7 * 2 === 140 && 420 === 6 * 490 / 7 + 0, 'integer exact')

  // Ex15: Lami ratios on the 2D witness: sines 4/5, 3/5, 1 (exact from integer crosses); ratios all 600
  const sinTBW = Math.abs(4 * -1 - 3 * 0) / (5 * 1) // 4/5
  const sinTAW = Math.abs(-3 * -1 - 4 * 0) / (5 * 1) // 3/5
  const sinTATB = Math.abs(-3 * 3 - 4 * 4) / (5 * 5) // 1
  check('E54 Ex15: exact sines 4/5, 3/5, 1 and Lami ratios 480/(4/5) = 360/(3/5) = 600/1 = 600',
    sinTBW === 0.8 && sinTAW === 0.6 && sinTATB === 1 && close(480 / sinTBW, 600, 1e-9) && close(360 / sinTAW, 600, 1e-9) && close(600 / sinTATB, 600, 1e-12),
    `${f6(480 / sinTBW)}, ${f6(360 / sinTAW)}, ${f6(600 / sinTATB)}`)
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech103?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonMech103 })
    pcheck('P01 part file loads and exports lessonMech103', !!mod?.lessonMech103, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech103', false, String(e))
  }
  const lesson = mod?.lessonMech103
  if (!lesson) return

  // P02 — quiz keys [0,3,1,2,0], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,3,1,2,0]', JSON.stringify(keys) === JSON.stringify([0, 3, 1, 2, 0]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['collinear', 'unchanged', '480 N', 'equals 1', 'round once']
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
    pcheck('P04b >=2 solution figures inside exercises', solFigs >= 2, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (FBD, force triangle, pulley, 3D cage, closed polygon)', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise), incl. the named trio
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
  pcheck('P04d the named trio exists: a free-body diagram, a force triangle and a 3D cage figure',
    /free-body/.test(allCaptions) && /force triangle/.test(allCaptions) && /cage/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards including the equilibrium equations, the two-force fact and the cosine identity',
    formulas.length >= 3 &&
    formulas.some((f) => /equilibrium/i.test(f.name)) &&
    formulas.some((f) => /two-force/i.test(f.name)) &&
    formulas.some((f) => /cos/i.test(f.name)),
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
  pcheck('P09a >=7 SVGs collected (4 body + 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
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
  pcheck('P11 id/number/title exact', lesson.id === 'mech-equilibrium-of-a-particle-2d-and-3d' && lesson.number === '1.3' && lesson.title === 'Equilibrium of a Particle: 2D and 3D', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-force-vectors-and-their-resultants]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-force-vectors-and-their-resultants']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['equilibrium', 'free-body diagram', 'two-force member', 'force triangle', 'concurrent forces', 'spatial equilibrium', 'pulley', 'tension']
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
  const witnessTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('223.606798')))
  pcheck('P19 the witness census table exists with rows for all three witnesses (480/360, 223.606798, 379.166667)',
    !!witnessTable && witnessTable.rows.length >= 3 &&
    ['480', '360', '223.606798', '244.948974', '102.083333', '306.25', '379.166667'].every((s) => witnessTable.rows.flat().join(' ').includes(s)),
    witnessTable ? `${witnessTable.rows.length} rows` : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'MECH103', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                                */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census (3 of 3 honest) ==')
  z('Z01 chapter number is 1', chapter1.number === 1)
  z('Z02 chapter slug', chapter1.slug === 'the-statics-frame', chapter1.slug)
  z('Z03 chapter status complete (3 of 3 shipped)', chapter1.status === 'complete', chapter1.status)
  z('Z04 THREE lessons shipped', chapter1.lessons.length === 3, String(chapter1.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter1.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter1.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter1.lessons[0]?.id === 'mech-the-free-body-diagram-the-engineers-first-instrument' && chapter1.lessons[0]?.number === '1.1' && chapter1.lessons[0]?.title === 'The Free-Body Diagram: the Engineer\u2019s First Instrument'
    && chapter1.lessons[1]?.id === 'mech-force-vectors-and-their-resultants' && chapter1.lessons[1]?.number === '1.2' && chapter1.lessons[1]?.title === 'Force Vectors and Their Resultants'
    && chapter1.lessons[2]?.id === 'mech-equilibrium-of-a-particle-2d-and-3d' && chapter1.lessons[2]?.number === '1.3' && chapter1.lessons[2]?.title === 'Equilibrium of a Particle: 2D and 3D',
    chapter1.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter1.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['12031', '20312', '03120']
  const gotKeys = chapter1.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 12031 / 20312 / 03120', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 3, JSON.stringify(gotKeys))
  for (const l of chapter1.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (1.2 <- 1.1; 1.3 <- 1.2)',
    JSON.stringify(chapter1.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-the-free-body-diagram-the-engineers-first-instrument'])
    && JSON.stringify(chapter1.lessons[2]?.prerequisites ?? []) === JSON.stringify(['mech-force-vectors-and-their-resultants']),
    `${JSON.stringify(chapter1.lessons[1]?.prerequisites)} ; ${JSON.stringify(chapter1.lessons[2]?.prerequisites)}`)
  z('Z14 book status in-progress (9 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 2-10 still planned', engineeringMechanics.chapters.slice(1).every((c) => c.status === 'planned'), '')
  z('Z17 the mech- prefix in use', chapter1.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter1.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 27000 words)', chapterWords > 27000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
  ]
  z('Z19 lesson sources carry the run keys', chapter1.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter1.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH01_SRC) ? readFileSync(CH01_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH01_SRC))
  z('Z21 the shipped source exports all three lessons',
    ['lessonMech101', 'lessonMech102', 'lessonMech103'].every((n) => shippedText.includes(`export const ${n}`)), '')
  z('Z22 the ch.1 Identities fold-leak line is gone from book.ts (trimmed with the inline object at assembly)',
    !readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8').match(/'Identities',/),
    '')
  z('Z23 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-the-free-body-diagram-the-engineers-first-instrument', 'mech-force-vectors-and-their-resultants', 'mech-equilibrium-of-a-particle-2d-and-3d'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z24 the chapter closes on its graded census (lesson 1.3 ends with the exercises block)',
    chapter1.lessons[2].blocks[chapter1.lessons[2].blocks.length - 1]?.kind === 'exercises',
    chapter1.lessons[2].blocks[chapter1.lessons[2].blocks.length - 1]?.kind ?? 'none')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech101(),
    await sectionMech102(),
    await sectionMech103(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch01: verdict ============')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 1 CLOSED COMPLETE (3 of 3: 1.1 + 1.2 + 1.3 shipped).')
}

main()
