# SPEC tom103 — 1.3 "The Slider-Crank and Its Inversions"
ENG RUN 36, theory-of-machines ch.1 'Mechanisms and Inversion'. You are ONE
seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/tm-ch01-wip/part-tom103.ts`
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
Then a helper FAMILY (seat-only names, family tomC): palette const
`c103 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, and seat-prefixed helpers `tomCSvg/tomCTxt/tomCLine/tomCRect/tomCCirc/tomCDot/tomCPoly/tomCArrow/tomCBadge/tomCPill/tomCHalo` — copy the EXACT helper bodies from the banked pattern below (Svg wraps viewBox + role/aria; Txt text-anchor middle, weight 600 default; Arrow with the polygon head; Badge = circle r 11 panel fill + 10.5 dark digit (amendment-16: badge digits >= 10.5 dark-on-light, the ring carries the color); Pill width COMPUTED `Math.ceil(s.length*size*0.62+24)`; Halo = paint-order stroke white plate behind dark ink):
```ts
const c103 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomCTxt = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomCLine = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCDot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomCPoly = (pts: [number, number][], color = c103.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCArrow = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomCBadge = (cx: number, cy: number, label: string): string =>
  tomCCirc(cx, cy, 11, c103.panel, c103.ink, 1.5) + tomCTxt(cx, cy + 3.5, label, 10.5, c103.ink, 'middle', '700')
const tomCPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c103.panel}" stroke="${c103.ink}" stroke-width="1.5"/>` + tomCTxt(cx, y + size + 4, s, size, c103.ink, 'middle', '700')
}
const tomCHalo = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
```
Then SIX body-figure builders `tomCF1()..tomCF6()` (each returns an SVG
string, viewBox ~700x330-420), then the example/exercises/quiz, then:
```ts
export const lessonTom103: Lesson = { id: 'tom-slider-crank-inversions', number: '1.3', title: 'The Slider-Crank and Its Inversions', concepts: [7-9 chips], objectives: [4 strings], prerequisites: ['tom-kinematic-pairs-and-chains'], sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'], blocks: [ ... ] }
```
```

## THE LESSON'S TEACHING ARC (against the reference ground)
The single slider-crank chain as the four-bar's sliding cousin: one sliding
pair + three turning pairs, all lower; the engine reading (frame/crank/
connecting rod/cross-head) in our words; the carried engine register
(r 50 mm, l 200 mm, lambda = 0.25); the EXACT piston displacement law from
inner dead centre $x(\theta) = r(1-\cos\theta) + l\left(1-\sqrt{1-\lambda^2\sin^2\theta}\right)$ earned
geometrically (the rod obliquity term separated from the crank term); the
table at 0/30/45/60/90/120/180 degrees; the STROKE IDENTITY x(180°) = 2r
EXACT; the two-roads honesty — the two-term approximation
$x \approx r(1-\cos\theta) + \tfrac{r\lambda}{4}(1-\cos 2\theta)$ lands 56.25 vs the exact 56.3508327
at 90° (delta 0.1008327 mm = 0.10% of stroke — the approximation's price
read aloud); the rod-angle amplitude asin(lambda) = 14.4775122°; then the
FOUR INVERSIONS as the 1.1 vocabulary cashing out (fix frame → the engine
itself; fix crank → the Gnome rotary aero engine (historical, honest);
fix rod → oscillating cylinder engine; fix cylinder → pendulum pump/bull
engine) with the DOF-INVARIANCE law (every inversion n = 1 — fixing a link
changes the mechanism, never the count); then the QUICK-RETURN family on
OUR register (AC 240, CB 90, AP 600): the extreme-position geometry, the
timing engine sin(90° − α/2) = CB/AC, alpha = 135.9513743°, time ratio
(360° − α)/α = 1.6480056, stroke 2·AP·(CB/AC) = 450 mm EXACT; the Whitworth
cousin named (crank grounded; slotted bar oscillates; stroke 2·PD; the
ratio read in the alpha/beta form). No book figure or example numbers
reproduced — OUR registers only.

## THE PINNED NUMBERS (engine scripts/pin_check_tm1.py 72/72 ALL GREEN —
quote EXACTLY these, never re-derive by hand)
- lambda = 50/200 = 0.25.
- x(0°) 0; x(30°) 8.2673814 mm; x(45°) 17.7944641 mm; x(60°) 29.7437581 mm;
  x(90°) 56.3508327 mm; x(120°) 79.7437581 mm; x(180°) 100 mm.
- Stroke identity: x(180°) − x(0°) = 2r = 100 mm EXACT.
- Approximation at 90°: 56.25 mm; delta 0.1008327 mm = 0.1008327% of
  stroke (0.18% of the read).
- Rod-angle amplitude: asin(0.25) = 14.4775122°.
- Inversion census: all four inversions n = 1 (invariance).
- QUICK-RETURN (AC 240, CB 90, AP 600): sin(90° − α/2) = 0.375;
  90° − α/2 = 22.0243128°; α = 135.9513743°; time ratio (360° − α)/α =
  1.6480056; stroke = 2·AP·(CB/AC) = 450 mm EXACT.

## FIGURE PLAN (6 body figures, all seat helpers, no overlap at 390/1280,
amendment-16 badge/pill laws, dark-mode safe DLD palette only — the hexes
in c103 are the whole allowed set, NO other hex anywhere)
- tomCF1 DECK: the engine slider-crank labelled at theta = 60° (frame/
  crank/rod/cross-head, r 50, l 200, the sliding pair badge).
- tomCF2 DECK: the piston law earned — the obliquity decomposition panel
  (the crank term + the rod term with the sqrt term pill).
- tomCF3 DECK: the x(theta) curve to scale 0-180° with the exact curve
  and the two-term approximation overlaid (the 90° delta flagged).
- tomCF4 DECK: the four inversions 4-panel (fix frame / fix crank / fix
  rod / fix cylinder — each panel a small stick schematic + name pill).
- tomCF5 DECK: the quick-return geometry at the extreme stations (AP1/
  AP2 tangent to the crank circle, alpha marked, AC/CB/AP values).
- tomCF6 DECK: the timing engine strip — the alpha/360 arc bar with the
  cutting vs return time pills and the 1.6480056 ratio verdict.
SOLUTION FIGURES (>= 2, in exercise solutions): the 90° two-roads deck
(exact vs approximation bars) + a stroke-geometry deck for a new
dimension set computed in the solution steps.
