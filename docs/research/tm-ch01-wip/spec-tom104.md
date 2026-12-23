# SPEC tom104 — 1.4 "Maintenance — Failure Concepts And Characteristics, Reliability, Failure"
ENG RUN 36, theory-of-machines ch.1 'Mechanisms and Inversion' (the chapter's
closing seat). You are ONE seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/tm-ch01-wip/part-tom104.ts`
(TypeScript, compile-clean against `src/data/library/types.ts`), then report
the file path + a content summary. Hard window: write the file EARLY — stage
the helpers + figures first, then the prose blocks, then example/exercises/
quiz; never hold everything in memory (the STAGED SEATS law: write-early-
often; if you cannot finish, ship what is complete — the file must ALWAYS
parse).

## THE MODULE CONTRACT (verbatim pattern from the banked som ch.9 seats)
```ts
import type { Block, Lesson } from '../../../src/data/library/types'
```
Then a helper FAMILY (seat-only names, family tomD): palette const
`c104 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f104 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, and seat-prefixed helpers `tomDSvg/tomDTxt/tomDLine/tomDRect/tomDCirc/tomDDot/tomDPoly/tomDArrow/tomDBadge/tomDPill/tomDHalo` — copy the EXACT helper bodies from the banked pattern below (Svg wraps viewBox + role/aria; Txt text-anchor middle, weight 600 default; Arrow with the polygon head; Badge = circle r 11 panel fill + 10.5 dark digit (amendment-16: badge digits >= 10.5 dark-on-light, the ring carries the color); Pill width COMPUTED `Math.ceil(s.length*size*0.62+24)`; Halo = paint-order stroke white plate behind dark ink):
```ts
const c104 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f104 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomDTxt = (x: number, y: number, s: string, size = 13, color = c104.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomDLine = (x1: number, y1: number, x2: number, y2: number, color = c104.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomDCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDDot = (x: number, y: number, color = c104.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomDPoly = (pts: [number, number][], color = c104.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDArrow = (x1: number, y1: number, x2: number, y2: number, color = c104.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomDLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomDBadge = (cx: number, cy: number, label: string): string =>
  tomDCirc(cx, cy, 11, c104.panel, c104.ink, 1.5) + tomDTxt(cx, cy + 3.5, label, 10.5, c104.ink, 'middle', '700')
const tomDPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c104.panel}" stroke="${c104.ink}" stroke-width="1.5"/>` + tomDTxt(cx, y + size + 4, s, size, c104.ink, 'middle', '700')
}
const tomDHalo = (x: number, y: number, s: string, size = 13, color = c104.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
```
Then SIX body-figure builders `tomDF1()..tomDF6()` (each returns an SVG
string, viewBox ~700x330-420), then the example/exercises/quiz, then:
```ts
export const lessonTom104: Lesson = { id: 'tom-maintenance-failure-reliability', number: '1.4', title: 'Maintenance \u2014 Failure Concepts And Characteristics, Reliability, Failure', concepts: [7-9 chips], objectives: [4 strings], prerequisites: ['tom-kinematic-pairs-and-chains'], sources: ['khurmi-gupta-theory-of-machines', 'nptel-iitkgp-kom', 'gate-pi-syllabus', 'gate-2026-me-syllabus'], blocks: [ ... ] }
```
```

## THE LESSON'S TEACHING ARC (against the reference ground)
The registry's planned title read honestly as the MAINTENANCE REGISTER —
the machine in service after ch.1's pair vocabulary is minted (this seat
closes the chapter by looking at where the pairs FAIL). Arc: failure
concepts read THROUGH the pairs of 1.1 — turning pairs fail as bearing
wear and seizure, sliding pairs as guide/way wear and stick-slip, rolling
pairs as contact fatigue (pitting), higher pairs (cams, gear teeth) as
contact fatigue and scuffing, screw pairs as thread wear; failure
characteristics: wear (progressive, measurable — a rate law), fatigue
(cyclic, the sudden late-life betrayal — named for later books; som ch.9
and machine design own the stress side), corrosion, overload, and the
faulty-design/assembly/operation triad; the bath-tub curve as the failure-
RATE life story (infant mortality → useful life with a near-constant rate
→ wear-out) drawn to scale; the reliability engine on OUR carried
register (failure rate lambda = 2×10⁻⁵ per hour): the exponential failure
law R(t) = e^(−λt), MTBF = 1/λ = 50,000 h, the three reliability stations
R(10,000) = 0.8187308 / R(20,000) = 0.6703200 / R(50,000) = 0.3678794
(the e⁻¹ station), the four-bearing series system with the EXACT identity
R_sys = R⁴ = e^(−4λt) (0.4493290 at 10,000 h — two roads agreeing at
machine precision), availability A = MTBF/(MTBF + MTTR) = 0.9992006 on
MTTR 40 h; the sliding-pair wear-life read (0.002 mm per 1,000 h against
a 0.15 mm clearance limit → 75,000 h EXACT — the wear-out regime priced
in hours, 1.5× MTBF); the maintenance families named (preventive/
corrective/condition-based) honestly as vocabulary, no invented constants.
GATE framing: this is the GATE PI/industrial maintenance register landing
inside the machines chapter; the seat hands the shelf to ch.2 (velocity
analysis) where the mechanisms of 1.1-1.3 get their motion priced.

## THE PINNED NUMBERS (engine scripts/pin_check_tm1.py 72/72 ALL GREEN —
quote EXACTLY these, never re-derive by hand)
- lambda = 2×10⁻⁵ per hour; MTBF = 1/lambda = 50,000 h EXACT.
- R(10,000 h) = 0.8187308; R(20,000 h) = 0.6703200; R(50,000 h) =
  0.3678794 (the e⁻¹ station).
- Series system of 4: R_sys = R⁴ = e^(−4·lambda·t) = 0.4493290 at
  10,000 h (the identity holds at machine precision — say so).
- MTTR = 40 h; availability A = 50000/50040 = 0.9992006; unavailability
  0.0007994.
- Wear life: 0.15 mm limit at 0.002 mm per 1,000 h → 75,000 h EXACT;
  75,000 / 50,000 = 1.5 × MTBF.

## FIGURE PLAN (6 body figures, all seat helpers, no overlap at 390/1280,
amendment-16 badge/pill laws, dark-mode safe DLD palette only — the hexes
in c104 are the whole allowed set, NO other hex anywhere)
- tomDF1 DECK: the pair-failure map — five pair kinds (turning/sliding/
  rolling/screw/higher) x their characteristic failure modes, badges.
- tomDF2 DECK: the bath-tub curve to scale (three regimes labeled,
  rate on y, time on x, the useful-life band shaded).
- tomDF3 DECK: the R(t) exponential decay to scale with the three
  stations (0.8187308 / 0.6703200 / 0.3678794) pill-flagged.
- tomDF4 DECK: the four-bearing series deck — four blocks in a chain
  with the R⁴ = e^(−4λt) identity pill.
- tomDF5 DECK: the wear-life bar — 0.002 mm/1,000 h against the 0.15 mm
  limit, the 75,000 h verdict pill.
- tomDF6 DECK: the maintenance families ladder (preventive/corrective/
  condition-based) with the availability read.
SOLUTION FIGURES (>= 2, in exercise solutions): the availability deck
(A = MTBF/(MTBF+MTTR) for a new MTTR computed in the steps) + a series-
reliability deck for a 3-unit system computed in the steps.
