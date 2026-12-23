# SPEC tom102 — 1.2 "The Four-Bar Family and Grashof's Law"
ENG RUN 36, theory-of-machines ch.1 'Mechanisms and Inversion'. You are ONE
seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/tm-ch01-wip/part-tom102.ts`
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
Then a helper FAMILY (seat-only names, family tomB): palette const
`c102 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f102 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, and seat-prefixed helpers `tomBSvg/tomBTxt/tomBLine/tomBRect/tomBCirc/tomBDot/tomBPoly/tomBArrow/tomBBadge/tomBPill/tomBHalo` — copy the EXACT helper bodies from the banked pattern below (Svg wraps viewBox + role/aria; Txt text-anchor middle, weight 600 default; Arrow with the polygon head; Badge = circle r 11 panel fill + 10.5 dark digit (amendment-16: badge digits >= 10.5 dark-on-light, the ring carries the color); Pill width COMPUTED `Math.ceil(s.length*size*0.62+24)`; Halo = paint-order stroke white plate behind dark ink):
```ts
const c102 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f102 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomBTxt = (x: number, y: number, s: string, size = 13, color = c102.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomBLine = (x1: number, y1: number, x2: number, y2: number, color = c102.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomBCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBDot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomBPoly = (pts: [number, number][], color = c102.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBArrow = (x1: number, y1: number, x2: number, y2: number, color = c102.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomBLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomBBadge = (cx: number, cy: number, label: string): string =>
  tomBCirc(cx, cy, 11, c102.panel, c102.ink, 1.5) + tomBTxt(cx, cy + 3.5, label, 10.5, c102.ink, 'middle', '700')
const tomBPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c102.panel}" stroke="${c102.ink}" stroke-width="1.5"/>` + tomBTxt(cx, y + size + 4, s, size, c102.ink, 'middle', '700')
}
const tomBHalo = (x: number, y: number, s: string, size = 13, color = c102.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
```
Then SIX body-figure builders `tomBF1()..tomBF6()` (each returns an SVG
string, viewBox ~700x330-420), then the example/exercises/quiz, then:
```ts
export const lessonTom101: Lesson = { id: 'tom-kinematic-pairs-and-chains', number: '1.1', title: 'Kinematic Pairs and Chains', concepts: [7-9 chips], objectives: [4 strings], prerequisites: [], sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'], blocks: [ ... ] }
```
BLOCK BUDGET: >= 4 `heading`, >= 19 `para`, 6 `figure`, 1 `example` (steps
array 8 steps + answer), 1 `exercises` (12 exercises, levels L1-L6 spread
3/3/2/2/1/1, each with worked `solution` as a steps array + `answer`, >= 2
questions carrying `figures` solution SVGs via the seat helpers
{ caption, svg }), 1 `quiz` (5 items, seated key). countLessonWords floor
6,000. Escape `<` as `&lt;` inside SVG text strings.


## THE LESSON'S TEACHING ARC (against the reference ground)
The four-bar chain (quadric cycle) earned as THE basic 1-dof chain of 1.1:
four links, four turning pairs; the naming (frame/crank/rocker/coupler)
written our way; GRASHOF'S LAW as the family's constitution — the shortest
plus the longest must not exceed the sum of the remaining two for any link
to turn continuously relative to the others; the carried workshop chain
(ground 150 / crank 60 / coupler 120 / rocker 100 mm) passes it with a
10 mm margin and because the shortest is the INPUT it is a crank-rocker;
the INVERSION FAMILY read honestly: fixing the shortest → double crank
(the locomotive coupling-rod structural role); fixing the longest → double
rocker; fixing either remaining link → crank-rocker; the beam engine and
Watt's indicator named as the classic structural roles (rotary→reciprocat-
ing via the beam; the approximate-straight-line tracing point) — STRUCTURE
only, our own words, no book figure reproduced; the non-Grashof cousin
(60/200/100/150: 260 > 250) → triple rocker at EVERY ground choice; then
the transmission angle as the family's quality gauge — the angle between
coupler and rocker, worst at the two crank-ground-collinear stations;
engine reads 47.2214423° and (supplemented) 34.8316992° on the carried
chain → μ_min 34.8316992° FAILS the conventional 40° guideline — the
honest verdict priced in prose (redesign levers named: shorten the ground
or rebalance the rocker/coupler split; the numbers are ours to check).
GATE framing: Grashof classification + transmission angle are priced
topics; displacement analysis follows in ch.2.

## THE PINNED NUMBERS (engine scripts/pin_check_tm1.py 72/72 ALL GREEN —
quote EXACTLY these, never re-derive by hand)
- Carried workshop four-bar: ground d 150, crank a 60, coupler b 120,
  rocker c 100 mm; s = 60, l = 150, p = 100, q = 120; s + l = 210,
  p + q = 220; Grashof margin 10 mm; test 210 ≤ 220 TRUE.
- Inversion family census (RUN 37 adjacency correction): ground = crank (60)
  → double crank; ground = ground (150) → crank-rocker (the carried
  mechanism itself — s is adjacent to the fixed link); ground = coupler
  (120) → crank-rocker; ground = rocker (100) → double rocker (the
  rotating-coupler class); the NON-Grashof variant (60/200/100/150:
  s + l = 260 > p + q = 250, margin 10) → triple rocker at every ground
  choice.
- Transmission-angle stations: g₁ = d − a = 90 mm, g₂ = d + a = 210 mm;
  cos μ = (b² + c² − g²)/(2bc); μ₁ = 47.2214423°; μ₂ line-angle =
  145.1683008° → acute transmission read 34.8316992°; μ_min =
  34.8316992°; μ_min < 40° (the guideline FAILED — the honest verdict).
- The carried chain's mobility: n = 1.

## FIGURE PLAN (6 body figures, all seat helpers, no overlap at 390/1280,
amendment-16 badge/pill laws, dark-mode safe DLD palette only — the hexes
in c102 are the whole allowed set, NO other hex anywhere)
- tomBF1 DECK: the carried four-bar labelled (ground/crank/coupler/rocker
  with mm values and the four turning-pair badges).
- tomBF2 DECK: the Grashof test strip — s + l = 210 vs p + q = 220 as two
  stacked bars with the 10 mm margin pill (PASS verdict on the light disc).
- tomBF3 DECK: the inversion family 4-panel (fix each link → family name
  pill: double crank / crank rocker / crank rocker / double rocker).
- tomBF4 DECK: the structural roles row — beam engine, coupling rod,
  Watt's indicator as THREE schematic panels (our own stick drawings).
- tomBF5 DECK: the transmission-angle stations — the two collinear
  triangles drawn to scale (g 90 and g 210) with the μ pills.
- tomBF6 DECK: the non-Grashof cousin strip — 260 > 250 bar read + the
  triple-rocker verdict at every ground.
SOLUTION FIGURES (>= 2, in exercise solutions): a Grashof-test deck for a
new dimension set (computed live in the solution steps) + the μ_min
triangle with its supplement construction.
