import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 2.2 'Stopping Potential' (part-mod2B.ts)
 * Modern Physics ch.2 — the EXAM-GAP LANE RUN 27 swarm, task 2-B.
 * The seat died empty twice on the gateway wall; ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder and the run-2 precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/mod-ch02-wip/pin_check_mod2.py (101/101 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN; the Beiser ch.2 + Millikan 1916 ground is
 * absorbed, not copied (provenance: einstein-1905, millikan-1916,
 * jee-main-2026-syllabus).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + helpers (the RUN 27 vivid warm set — no blue/indigo) */
/* ------------------------------------------------------------------ */
const c2B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
}
const f2B = 'ui-sans-serif, system-ui, sans-serif'
const r2B = (v: number): number => Math.round(v * 100) / 100

const mod2BTxt = (
  x: number, y: number, s: string, size = 12, fill = c2B.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text x="${x}" y="${y}" font-family="${f2B}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const mod2BLine = (
  x1: number, y1: number, x2: number, y2: number, stroke = c2B.tealInk, sw = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`

const mod2BRect = (
  x: number, y: number, w: number, h: number, fill: string, stroke = 'none', sw = 0, rad = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rad ? ` rx="${rad}"` : ''}/>`

const mod2BCirc = (cx: number, cy: number, r: number, fill: string, stroke: string, sw = 1.6): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2BSvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

const mod2BArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.8): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const L = 7
  const ax = x2 - L * Math.cos(ang)
  const ay = y2 - L * Math.sin(ang)
  const p1 = `${x2},${y2}`
  const p2 = `${ax + L * 0.5 * Math.sin(ang)},${ay - L * 0.5 * Math.cos(ang)}`
  const p3 = `${ax - L * 0.5 * Math.sin(ang)},${ay + L * 0.5 * Math.cos(ang)}`
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/><polygon points="${p1} ${p2} ${p3}" fill="${stroke}"/>`
}

/* ------------------------------------------------------------------ */
/* body figure 1 — the photocell circuit                               */
/* ------------------------------------------------------------------ */
const mod2BFig1 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 720, 420, c2B.white))
  // evacuated bulb envelope
  p.push(`<ellipse cx="250" cy="200" rx="150" ry="130" fill="#fffdf5" stroke="${c2B.tealInk}" stroke-width="2"/>`)
  // emitter plate (cathode, left)
  p.push(mod2BRect(170, 110, 14, 180, c2B.orange))
  p.push(mod2BTxt(150, 92, 'EMITTER (the photocathode)', 12, c2B.orange, 'start', 'bold'))
  p.push(mod2BTxt(148, 320, 'metal under study', 11, c2B.mid, 'start', 'normal', 'italic'))
  // collector ring (anode, right)
  p.push(`<path d="M 330 100 L 330 300 M 352 100 L 352 300 M 330 100 L 352 100 M 330 300 L 352 300" stroke="${c2B.teal}" stroke-width="3" fill="none"/>`)
  p.push(mod2BTxt(368, 92, 'COLLECTOR', 12, c2B.teal, 'start', 'bold'))
  p.push(mod2BTxt(366, 320, 'catches the photoelectrons', 11, c2B.mid, 'start', 'normal', 'italic'))
  // light in
  p.push(mod2BLine(30, 150, 60, 150, c2B.amber, 2, ''))
  p.push(mod2BLine(30, 170, 60, 170, c2B.amber, 2, ''))
  p.push(mod2BLine(30, 190, 60, 190, c2B.amber, 2, ''))
  p.push(mod2BArrow(60, 170, 150, 170, c2B.amber))
  p.push(mod2BTxt(24, 132, 'light of frequency f', 12, c2B.amber, 'start', 'bold'))
  // electrons crossing
  p.push(mod2BCirc(250, 160, 5, c2B.orange, c2B.orange, 1))
  p.push(mod2BTxt(244, 148, 'e⁻', 11, c2B.orange))
  p.push(mod2BCirc(270, 220, 5, c2B.orange, c2B.orange, 1))
  p.push(mod2BTxt(264, 244, 'e⁻', 11, c2B.orange))
  p.push(mod2BCirc(255, 265, 5, c2B.orange, c2B.orange, 1))
  p.push(mod2BTxt(240, 285, 'e⁻', 11, c2B.orange))
  // external circuit: emitter -> meter -> battery -> collector
  p.push(mod2BLine(177, 200, 177, 370, c2B.tealInk))
  p.push(mod2BLine(177, 370, 300, 370, c2B.tealInk))
  // microammeter circle on the top wire
  p.push(mod2BCirc(240, 370, 22, c2B.white, c2B.tealInk, 2))
  p.push(mod2BTxt(228, 375, 'mA', 12, c2B.tealInk, 'middle', 'bold'))
  p.push(mod2BLine(262, 370, 341, 370, c2B.tealInk))
  p.push(mod2BLine(341, 370, 341, 300, c2B.tealInk))
  // variable battery (reverse bias) under the bulb
  p.push(mod2BLine(230, 370, 230, 402, c2B.tealInk))
  p.push(mod2BLine(214, 402, 226, 402, c2B.tealInk, 3))
  p.push(mod2BLine(234, 412, 246, 412, c2B.tealInk, 3))
  p.push(mod2BLine(214, 412, 226, 412, c2B.tealInk, 1.6))
  p.push(mod2BLine(234, 402, 246, 402, c2B.tealInk, 1.6))
  p.push(mod2BLine(246, 402, 246, 370, c2B.tealInk))
  p.push(mod2BLine(246, 370, 262, 370, c2B.tealInk))
  p.push(mod2BTxt(258, 430, 'variable reverse battery', 11.5, c2B.amber, 'start', 'bold'))
  p.push(mod2BTxt(30, 402, 'the photocurrent reads zero exactly when the', 11.5, c2B.mid, 'start'))
  p.push(mod2BTxt(30, 418, 'reverse potential equals the stopping potential V', 11.5, c2B.mid, 'start'))
  return mod2BSvg(720, 440, 'The photocell circuit: light strikes the emitter, photoelectrons cross to the collector, and a variable reverse battery opposes them; the microammeter reads zero at the stopping potential.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the V_s–f parallel lines (Na and Cs)                */
/* ------------------------------------------------------------------ */
const mod2BFig2 = (): string => {
  const p: string[] = []
  const x0 = 90, y0 = 330, x1 = 660, ytop = 60
  const fx = (f: number): number => x0 + ((f - 3.5) / (8.5 - 3.5)) * (x1 - x0)   // f in 1e14 Hz
  const vy = (v: number): number => y0 - ((v + 2.8) / (4.2 + 2.8)) * (y0 - ytop) // v from -2.8..4.2
  p.push(mod2BRect(0, 0, 720, 430, c2B.white))
  // axes
  p.push(mod2BArrow(x0, y0, x1 + 18, y0, c2B.tealInk, 2))
  p.push(mod2BArrow(x0, y0, x0, ytop - 12, c2B.tealInk, 2))
  p.push(mod2BTxt(x1 + 12, y0 + 22, 'f  (×10¹⁴ Hz)', 12.5, c2B.tealInk, 'end', 'bold'))
  p.push(mod2BTxt(x0 - 14, ytop - 4, 'V', 12.5, c2B.tealInk, 'end', 'bold'))
  p.push(mod2BTxt(x0 - 14, ytop - 20, 's', 12.5, c2B.tealInk, 'end', 'bold'))
  // zero line
  p.push(mod2BLine(x0, vy(0), x1, vy(0), c2B.mid, 1, '4 4'))
  p.push(mod2BTxt(x0 - 10, vy(0) + 4, '0', 11, c2B.mid, 'end'))
  // the two parallel lines: V_s = (h/e) f − φ/e
  // Na: f0 5.5130e14, slope 4.1357 per 1e14 -> V = 4.1357*(f/1e14-5.5130)
  const naV = (f: number): number => 4.135667697 * (f - 5.5130)
  const csV = (f: number): number => 4.135667697 * (f - 4.5942)
  p.push(mod2BLine(fx(5.6), vy(naV(5.6)), fx(8.3), vy(naV(8.3)), c2B.orange, 2.4))
  p.push(mod2BLine(fx(4.7), vy(csV(4.7)), fx(8.3), vy(csV(8.3)), c2B.teal, 2.4))
  // threshold markers
  p.push(mod2BCirc(fx(5.5130), vy(0), 4.5, c2B.white, c2B.orange, 2))
  p.push(mod2BTxt(fx(5.5130), y0 + 26, '5.513', 11, c2B.orange, 'middle', 'bold'))
  p.push(mod2BTxt(fx(5.5130), y0 + 40, 'f₀ Na', 11, c2B.orange, 'middle'))
  p.push(mod2BCirc(fx(4.5942), vy(0), 4.5, c2B.white, c2B.teal, 2))
  p.push(mod2BTxt(fx(4.5942), y0 + 26, '4.594', 11, c2B.teal, 'middle', 'bold'))
  p.push(mod2BTxt(fx(4.5942), y0 + 40, 'f₀ Cs', 11, c2B.teal, 'middle'))
  // intercept markers on the V axis
  p.push(mod2BCirc(x0, vy(-2.280), 4.5, c2B.white, c2B.orange, 2))
  p.push(mod2BTxt(x0 + 12, vy(-2.280) + 4, '−2.280 = −φ/e Na', 11, c2B.orange, 'start'))
  p.push(mod2BCirc(x0, vy(-1.900), 4.5, c2B.white, c2B.teal, 2))
  p.push(mod2BTxt(x0 + 12, vy(-1.900) + 14, '−1.900 = −φ/e Cs', 11, c2B.teal, 'start'))
  // slope bracket between the Na line at two f's
  const bx1 = fx(7.0), by1 = vy(naV(7.0)), bx2 = fx(8.0), by2 = vy(naV(8.0))
  p.push(mod2BLine(bx1, by1 + 26, bx2, by2 + 26, c2B.amber, 1.4, ''))
  p.push(mod2BLine(bx1, by1 + 20, bx1, by1 + 32, c2B.amber, 1.4, ''))
  p.push(mod2BLine(bx2, by2 + 20, bx2, by2 + 32, c2B.amber, 1.4, ''))
  p.push(mod2BTxt((bx1 + bx2) / 2, by1 + 48, 'slope = h/e = 4.136×10⁻¹⁵ V·s', 11.5, c2B.amber, 'middle', 'bold'))
  p.push(mod2BTxt(fx(6.1), vy(naV(6.1)) - 12, 'sodium', 12, c2B.orange, 'start', 'bold'))
  p.push(mod2BTxt(fx(5.1), vy(csV(5.1)) + 24, 'cesium', 12, c2B.teal, 'start', 'bold'))
  // working-point ticks: the 400 nm and 500 nm photons
  p.push(mod2BLine(fx(7.4948), y0, fx(7.4948), vy(0) - 6, c2B.mid, 1, '3 3'))
  p.push(mod2BTxt(fx(7.4948), y0 + 14, '7.495', 10.5, c2B.mid, 'middle'))
  p.push(mod2BLine(fx(5.9958), y0, fx(5.9958), vy(0) - 6, c2B.mid, 1, '3 3'))
  p.push(mod2BTxt(fx(5.9958), y0 + 14, '5.996', 10.5, c2B.mid, 'middle'))
  p.push(mod2BTxt(x0, y0 + 56, 'the two lines are PARALLEL — one slope (h/e) for every metal; only the intercept −φ/e moves', 11.5, c2B.mid, 'start', 'normal', 'italic'))
  return mod2BSvg(720, 430, 'Stopping potential versus frequency for sodium and cesium: two parallel lines of slope h/e with different intercepts and different threshold frequencies.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the I–V families at three intensities               */
/* ------------------------------------------------------------------ */
const mod2BFig3 = (): string => {
  const p: string[] = []
  const x0 = 110, y0 = 320, x1 = 640, ytop = 70
  const vx = (v: number): number => x0 + ((v + 1.4) / (1.8 + 1.4)) * (x1 - x0) // v in -1.4..1.8
  const iy = (i: number): number => y0 - (i / 2.2) * (y0 - ytop)              // i in 0..2.2 (arb.)
  p.push(mod2BRect(0, 0, 720, 400, c2B.white))
  p.push(mod2BArrow(x0, y0, x1 + 16, y0, c2B.tealInk, 2))
  p.push(mod2BArrow(x0, y0, x0, ytop - 12, c2B.tealInk, 2))
  p.push(mod2BTxt(x1 + 10, y0 + 22, 'V (volts)', 12.5, c2B.tealInk, 'end', 'bold'))
  p.push(mod2BTxt(x0 - 14, ytop - 4, 'I', 12.5, c2B.tealInk, 'end', 'bold'))
  // forward region is positive V to the right; stopping point at V_s = -0.820
  // three intensity families (same f = Na 400 nm): saturation 0.5, 1.0, 2.0 (arb units)
  const fam = (sat: number, color: string, dash: string): void => {
    // flat saturation to the right of V=0, knee rising from the stopping point
    p.push(mod2BLine(vx(0), iy(sat), x1 - 30, iy(sat), color, 2.2, dash))
    p.push(mod2BLine(vx(-0.82), iy(0), vx(-0.28), iy(sat * 0.92), color, 2.2, dash))
    p.push(mod2BLine(vx(-0.28), iy(sat * 0.92), vx(0), iy(sat), color, 2.2, dash))
  }
  fam(0.6, c2B.mid, '4 3')
  fam(1.1, c2B.teal, '')
  fam(2.0, c2B.orange, '')
  p.push(mod2BTxt(x1 - 28, iy(2.0) - 10, '2.0× intensity', 11.5, c2B.orange, 'end', 'bold'))
  p.push(mod2BTxt(x1 - 28, iy(1.1) - 10, '1.0× intensity', 11.5, c2B.teal, 'end', 'bold'))
  p.push(mod2BTxt(x1 - 28, iy(0.6) - 10, '0.5× intensity', 11.5, c2B.mid, 'end', 'bold'))
  // the stopping-potential rail: all three families die at the SAME V
  p.push(mod2BLine(vx(-0.82), y0, vx(-0.82), iy(2.0) - 14, c2B.red, 1.8, '5 3'))
  p.push(mod2BCirc(vx(-0.82), iy(0), 4.5, c2B.white, c2B.red, 2))
  p.push(mod2BTxt(vx(-0.82) - 8, y0 + 22, '−0.820', 11, c2B.red, 'middle', 'bold'))
  p.push(mod2BTxt(vx(-0.82) - 8, y0 + 38, 'V_s (Na, 400 nm)', 11, c2B.red, 'middle'))
  p.push(mod2BTxt(x0 + 4, y0 + 56, 'brightness buys CURRENT, never the stopping point — all three curves hit zero at the same −0.820 V', 11.5, c2B.mid, 'start', 'normal', 'italic'))
  return mod2BSvg(720, 400, 'Photocurrent versus applied potential at three lamp intensities and one frequency: the saturation current scales with intensity while the stopping potential stays fixed.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — thresholds and the dead zones on the f axis         */
/* ------------------------------------------------------------------ */
const mod2BFig4 = (): string => {
  const p: string[] = []
  const x0 = 70, y = 250, x1 = 660
  const fx = (f: number): number => x0 + ((f - 2.5) / (9.0 - 2.5)) * (x1 - x0) // f in 1e14 Hz
  p.push(mod2BRect(0, 0, 720, 360, c2B.white))
  // dead-zone bands (below each f0)
  p.push(mod2BRect(x0, y - 44, fx(4.5942) - x0, 44, c2B.panel))
  p.push(mod2BRect(x0, y, fx(5.5130) - x0, 44, c2B.panel2))
  p.push(mod2BLine(x0, y, x1, y, c2B.tealInk, 2))
  p.push(mod2BArrow(x0, y, x1 + 14, y, c2B.tealInk, 2))
  // thresholds
  p.push(mod2BLine(fx(4.5942), y - 52, fx(4.5942), y + 52, c2B.teal, 2))
  p.push(mod2BTxt(fx(4.5942), y + 76, 'Cs threshold', 11.5, c2B.teal, 'middle', 'bold'))
  p.push(mod2BTxt(fx(4.5942), y + 92, '4.594×10¹⁴ Hz', 11, c2B.teal, 'middle'))
  p.push(mod2BLine(fx(5.5130), y - 60, fx(5.5130), y + 60, c2B.orange, 2))
  p.push(mod2BTxt(fx(5.5130), y - 72, 'Na threshold', 11.5, c2B.orange, 'middle', 'bold'))
  p.push(mod2BTxt(fx(5.5130), y - 88, '5.513×10¹⁴ Hz', 11, c2B.orange, 'middle'))
  // the two photon markers
  p.push(mod2BCirc(fx(5.0), y + 22, 5, c2B.white, c2B.red, 2))
  p.push(mod2BTxt(fx(5.0) + 10, y + 27, '600 nm photon — dead for Na (E 2.066 < φ 2.28)', 11, c2B.red, 'start', 'bold'))
  p.push(mod2BCirc(fx(7.4948), y - 26, 5, c2B.white, c2B.teal, 2))
  p.push(mod2BTxt(fx(7.4948) - 10, y - 30, '400 nm photon — ejects from BOTH', 11, c2B.teal, 'end', 'bold'))
  // band labels
  p.push(mod2BTxt(x0 + 8, y - 12, 'no ejection for Cs (any brightness)', 10.5, c2B.mid, 'start'))
  p.push(mod2BTxt(x0 + 8, y + 32, 'no ejection for Na', 10.5, c2B.mid, 'start'))
  p.push(mod2BTxt(x0, y + 128, 'below its threshold a metal stays silent at every intensity — the photon census, not the brightness, decides', 11.5, c2B.mid, 'start', 'normal', 'italic'))
  return mod2BSvg(720, 360, 'Threshold frequencies of sodium and cesium on the frequency axis with the no-ejection dead zones and the 600 nm and 400 nm photon markers.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */
const mod2BSol1 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 640, 190, c2B.white))
  p.push(mod2BRect(16, 16, 608, 40, c2B.panel, c2B.sep, 1.2, 8))
  p.push(mod2BTxt(320, 42, 'THE INTERCEPT IDENTITY ON THE SODIUM LINE AT 400 nm', 12, c2B.tealInk, 'middle', 'bold'))
  const row = (y: number, label: string, value: string, color: string): void => {
    p.push(mod2BTxt(30, y, label, 12.5, color, 'start', 'bold'))
    p.push(mod2BTxt(610, y, value, 12.5, color, 'end'))
  }
  row(84, '(h/e)·f  at 400 nm', '3.0996 V', c2B.tealInk)
  row(110, 'V_s measured at 400 nm', '0.8196 V', c2B.orange)
  p.push(mod2BLine(28, 122, 612, 122, c2B.sep, 1.4))
  row(146, 'difference = φ', '2.2800 eV = φ(Na) ✓', c2B.teal)
  p.push(mod2BTxt(320, 176, '(h/e)·f − V_s = φ — the y-intercept hands over the work function with no new apparatus', 11.5, c2B.mid, 'middle', 'normal', 'italic'))
  return mod2BSvg(640, 190, 'The intercept identity: the photon energy term minus the stopping potential recovers the sodium work function.', p.join(''))
}

const mod2BSol2 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 640, 190, c2B.white))
  p.push(mod2BRect(16, 16, 288, 120, c2B.panel, c2B.sep, 1.2, 8))
  p.push(mod2BRect(336, 16, 288, 120, c2B.panel2, c2B.sep, 1.2, 8))
  p.push(mod2BTxt(160, 40, 'WHAT DOUBLING BUYS', 11.5, c2B.tealInk, 'middle', 'bold'))
  p.push(mod2BTxt(160, 66, 'saturation current ×2', 12.5, c2B.teal, 'middle'))
  p.push(mod2BTxt(160, 88, 'photon arrival rate ×2', 12, c2B.tealInk, 'middle'))
  p.push(mod2BTxt(160, 112, 'more electrons per second', 11, c2B.mid, 'middle'))
  p.push(mod2BTxt(480, 40, 'WHAT DOUBLING LEAVES', 11.5, c2B.tealInk, 'middle', 'bold'))
  p.push(mod2BTxt(480, 66, 'V_s = 0.820 V, unmoved', 12.5, c2B.orange, 'middle'))
  p.push(mod2BTxt(480, 88, 'K_max = hν − φ, unchanged', 12, c2B.tealInk, 'middle'))
  p.push(mod2BTxt(480, 112, 'one photon, one electron', 11, c2B.mid, 'middle'))
  p.push(mod2BTxt(320, 166, 'brightness feeds the census of electrons, not the energy of each one', 11.5, c2B.mid, 'middle', 'normal', 'italic'))
  return mod2BSvg(640, 190, 'Doubling the intensity doubles the photocurrent but leaves the stopping potential unchanged.', p.join(''))
}

const mod2BSol3 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 640, 190, c2B.white))
  p.push(mod2BRect(16, 16, 608, 40, c2B.panel, c2B.sep, 1.2, 8))
  p.push(mod2BTxt(320, 42, 'HOW A GRAPH WEIGHS PLANCK\u2019S CONSTANT', 12, c2B.tealInk, 'middle', 'bold'))
  const row = (y: number, label: string, value: string, color: string): void => {
    p.push(mod2BTxt(30, y, label, 12.5, color, 'start', 'bold'))
    p.push(mod2BTxt(610, y, value, 12.5, color, 'end'))
  }
  row(84, 'slope of the V_s–f line', '4.1357×10⁻¹⁵ V·s', c2B.orange)
  row(110, 'multiply the slope by e', '× 1.602176634×10⁻¹⁹ C', c2B.tealInk)
  p.push(mod2BLine(28, 122, 612, 122, c2B.sep, 1.4))
  row(146, 'h = slope × e', '6.626×10⁻³⁴ J·s ✓', c2B.teal)
  p.push(mod2BTxt(320, 176, 'Millikan\u2019s 1916 register: the slope alone is Planck\u2019s constant in volts per hertz', 11.5, c2B.mid, 'middle', 'normal', 'italic'))
  return mod2BSvg(640, 190, 'The slope of the stopping-potential line multiplied by the electron charge yields Planck\u2019s constant.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonMod2B: Lesson = {
  id: 'mod-stopping-potential',
  number: '2.2',
  title: 'Stopping Potential',
  concepts: [
    'stopping potential', 'photocell', 'reverse bias', 'threshold frequency',
    'saturation current', 'h over e slope', 'intensity independence', 'Millikan 1916',
  ],
  objectives: [
    'describe the photocell circuit and explain what the stopping potential measures',
    'derive V_s = (h/e)f − φ/e from Einstein\u2019s equation and read both its slope and its intercept',
    'explain how a stopping-potential graph weighs Planck\u2019s constant and why every metal\u2019s line shares the same slope',
    'state and justify the intensity-independence law: brightness moves the photocurrent, never the stopping point',
    'compute stopping potentials at any wavelength from the pinned register and locate a metal\u2019s dead zone',
  ],
  prerequisites: ['mod-einsteins-equation', 'mod-plancks-postulate'],
  sources: ['codata-2018', 'millikan-1916', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Circuit That Weighs an Electron' },
    { kind: 'para', text: 'Lesson 2.1 handed us the accounting rule: a photon of frequency f delivers exactly h·f of energy, and an escaping electron pays the single toll φ, so the fastest electrons leave with K_max = h·f − φ. That rule is arithmetic on paper until an instrument turns it into a voltage you can read off a dial. The instrument is the photocell, and the reading is the stopping potential — the single most exam-productive bridge in all of modern physics, because one clean measurement on one clean graph yields Planck\u2019s constant itself. This lesson builds the bridge: the circuit, the line law it enforces, the graph that weighs h, and the intensity law the graph refuses to break.' },
    { kind: 'para', text: 'The cell works like this. Inside an evacuated bulb sit two electrodes: the emitter, a plate of the metal under study, and the collector, a ring or plate facing it. Light of a chosen frequency f falls on the emitter; if f clears the threshold, photoelectrons leave the surface with a spread of kinetic energies from zero up to K_max. The external circuit connects emitter to collector through a microammeter and a variable battery — wired so that the collector sits at a NEGATIVE potential relative to the emitter. That is the reverse bias: the electric field between the electrodes now pushes the electrons backwards, draining their kinetic energy during the crossing.' },
    { kind: 'para', text: 'Now turn the dial. As the reverse potential grows, the slower electrons fail first — they arrive with energy to spare but not enough, and the field returns them home. The microammeter\u2019s reading falls as the potential climbs, and at one precise value it hits zero: even the FASTEST electrons, the ones that escaped with the full K_max, cannot make the crossing. That dial reading is the stopping potential V_s. The name is exact — it is the potential difference that exactly stops the fastest electron, converting every electronvolt of its kinetic energy into every volt of electrostatic climb: K_max = e·V_s. One equation, two energies, no calibration constants in between.' },
    { kind: 'para', text: 'Two pieces of laboratory honesty make the reading trustworthy. The first is the vacuum: the bulb is evacuated precisely so that the electrons fly freely — a single collision with an air molecule would randomise their energies and blur the sharp ceiling on which the whole measurement rests. The second is the surface: a work function is a property of the FIRST few atomic layers, so any oxide film or adsorbed gas quietly rewrites φ. This is why careful photocell work deposits fresh metal inside the vacuum — Millikan\u2019s rotating knife-wheel shavings were not theatre but the difference between a line and a smudge. Every number this chapter quotes belongs to a clean surface, and exam registers quote the same convention.' },
    { kind: 'para', text: 'Why is this one reading so valuable that an entire lesson grows around it? Because direct energy measurement at these scales is hopeless — an electron freed with a fraction of a trillionth of a joule cannot be weighed on any balance — but energy converts to potential with the single fixed exchange rate e, and potentials are the one quantity electrical meters read natively. The photocell is thus a TRANSULATOR: it turns an invisible kinetic energy into a dial voltage, exactly as a thermocouple turns temperature into voltage. The stopping potential inherits the photon ledger\u2019s sharpness (the ceiling K_max is exact), the electron charge\u2019s exactness (the exchange rate e is a defined SI constant), and the graph\u2019s simplicity (one straight line, two constants). Few instruments in the undergraduate cabinet deliver a fundamental constant from three dial readings; this one delivers the quantum of action itself, which is why the examiners return to it every year.' },
    { kind: 'figure', svg: mod2BFig1(), caption: 'The photocell circuit. Light strikes the emitter; photoelectrons cross the evacuated gap toward the collector; the variable reverse battery opposes them, and the microammeter reads zero exactly when the reverse potential equals the stopping potential.' },
    { kind: 'callout', tone: 'definition', title: 'Stopping potential, operationally', text: 'The stopping potential V_s is the minimum reverse potential difference between emitter and collector at which the photocurrent is exactly zero. At that setting even the most energetic photoelectron — one that escaped with K_max = h·f − φ — is turned back, because the electrostatic climb e·V_s consumes precisely its kinetic energy: K_max = e·V_s. Every slower electron is stopped a fortiori.' },
    { kind: 'terms', items: [
      { term: 'stopping potential', def: 'the reverse potential difference that reduces the photocurrent to exactly zero; it measures the maximum kinetic energy of the photoelectrons through K_max = e·V_s' },
      { term: 'reverse bias', def: 'the wiring in which the collector is held negative with respect to the emitter, so the field opposes the photoelectrons\u2019 crossing' },
      { term: 'photocurrent', def: 'the rate at which photoelectrons arrive at the collector, read on the microammeter; proportional to the emission rate when every emitted electron is collected' },
      { term: 'saturation current', def: 'the photocurrent\u2019s ceiling, reached once the potential difference assists or no longer impedes the electrons — every electron the light frees per second is collected; it scales with the light\u2019s intensity' },
      { term: 'threshold frequency', def: 'the frequency f₀ below which no photoemission occurs at any intensity; on the stopping-potential line it is the f-intercept, f₀ = φ/h' },
      { term: 'photocathode', def: 'the emitter surface of a practical photocell, chosen for a small work function so that the threshold sits as far into the visible as possible — cesium\u2019s 1.90 eV (λ₀ = 652.5 nm) is the classic choice' },
      { term: 'stopping-potential line', def: 'the straight line V_s = (h/e)·f − φ/e that a cell\u2019s dial readings trace against frequency; universal slope h/e, metal-set intercept −φ/e' },
    ] },

    { kind: 'heading', text: 'From Einstein\u2019s Equation to the Line Law' },
    { kind: 'para', text: 'The bridge from energy accounting to circuit reading is one substitution. Einstein\u2019s equation fixes the fastest electron\u2019s kinetic energy, and the instrument converts kinetic energy into potential. Put the two together and the photon\u2019s frequency appears on one side, the dial reading on the other.' },
    { kind: 'derivation', title: 'The stopping-potential line', statement: 'Starting from Einstein\u2019s photoelectric equation $K_\\max = h\\nu - \\varphi$ and the photocell reading $K_\\max = eV_s$, show that the stopping potential obeys the line law $V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}$.', steps: [
      { label: 'Set the two facts', explanation: 'The physics: the fastest electron leaves the emitter with $K_\\max = h\\nu - \\varphi$, the photon\u2019s energy less the one toll φ. The circuit: the electron climbs the reverse potential difference $V_s$, and the crossing just fails when $K_\\max = eV_s$.' },
      { label: 'Equate', explanation: 'Set the two expressions of the same energy equal: $eV_s = h\\nu - \\varphi$ — the dial reading in volts is the photon\u2019s ledger minus the toll.' },
      { label: 'Divide by the charge', explanation: 'Divide both sides by e: $V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}$ — a STRAIGHT LINE in the frequency ν.' },
      { label: 'Read the graph constants', explanation: 'The slope is h/e = 4.1357×10⁻¹⁵ V·s (no surface property); the V_s-intercept is −φ/e (the metal\u2019s fingerprint); the f-crossing is φ/h (the threshold).' },
    ], result: '$V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}$ — slope $h/e$, intercept $-\\varphi/e$' },
    { kind: 'equation', latex: 'V_s = \\frac{h}{e}\\,\\nu - \\frac{\\varphi}{e}', note: 'where h/e = 4.135667697×10⁻¹⁵ V·s (Planck\u2019s constant over the electron charge, exact to the CODATA-2018 digits) and −φ/e is the metal\u2019s own fingerprint in volts.' },
    { kind: 'para', text: 'Read the line law as an examiner reads it. The slope h/e belongs to NO metal — it is nature\u2019s constant, the same 4.1357×10⁻¹⁵ V·s for sodium, cesium, platinum, anything. The intercept −φ/e belongs to the surface — sodium\u2019s sits at −2.280 V, cesium\u2019s at −1.900 V. And the line\u2019s crossing of the V_s = 0 axis happens at the threshold frequency f₀ = φ/h, the frequency whose photon carries exactly the toll and nothing more. Every exam question about this graph is one of those three reads: a slope, an intercept, or a crossing.' },
    { kind: 'example', title: 'The cesium cell at 400 nm: one division and one subtraction', steps: [
      'Sol. Split the photon\u2019s ledger from the metal\u2019s toll.',
      'Take the photon: E = hc/λ = 1239.842/400 = 3.100 eV (the chapter\u2019s pinned register).',
      'Take the toll: cesium\u2019s work function is φ = 1.90 eV — the most generous of the common photocathodes.',
      'Now, subtract: K_max = 3.100 − 1.900 = 1.200 eV, and since K_max = e·V_s, the stopping potential reads 1.200 V.',
      'Hence the dial would show 1.200 V of reverse bias before the 400-nm photocurrent dies — a number the pin engine confirms to four decimals (1.2000 V).',
    ] },
    { kind: 'para', text: 'Notice what the example did NOT use: no distance, no lamp brightness, no crossing time. The stopping potential is set by the photon\u2019s frequency and the surface\u2019s toll alone. That insensitivity is not a design accident but a law of nature, and it gets its own section below — after the graph has paid off its principal promise, the weighing of h.' },

    { kind: 'heading', text: 'The Line That Weighs Planck\u2019s Constant' },
    { kind: 'para', text: 'Here is the experiment that made the photoelectric effect physics\u2019 most precise early proving ground. Measure V_s at several frequencies for ONE metal; plot the dial readings against frequency; the points fall on a straight line. The slope of that line is h/e — Planck\u2019s constant expressed in volts per hertz. Multiply the slope by the electron charge (whose value was already pinned by Millikan\u2019s own oil-drop work) and h falls out of a tabletop apparatus.' },
    { kind: 'para', text: 'This is precisely what Robert Millikan did in the years straddling 1916 — in an irony he himself enjoyed, having set out to DISPROVE the light-quantum he considered reckless, and ending with the measurement that pinned it. His apparatus refined the photocell: a rotating knife-wheel inside the vacuum shaved fresh metal surfaces immediately before each run, because a contaminated surface shifts φ and would smear the line. His published slopes gave h to within about half a percent of the then-accepted value — and the modern CODATA-2018 constants say the slope should be 4.135667697×10⁻¹⁵ V·s, a number this chapter treats as exact throughout.' },
    { kind: 'figure', svg: mod2BFig2(), caption: 'Stopping potential against frequency for two photocathodes. Sodium\u2019s line crosses zero at 5.513×10¹⁴ Hz, cesium\u2019s at 4.594×10¹⁴ Hz; the lines are parallel with slope h/e = 4.136×10⁻¹⁵ V·s, and their V_s-axis intercepts sit at −φ/e (−2.280 V and −1.900 V).' },
    { kind: 'callout', tone: 'insight', title: 'Why every metal\u2019s line is parallel', text: 'The slope h/e contains no property of the surface — it is the exchange rate between photon frequency and electron energy, fixed for all matter. The metal only decides WHERE the line sits: a generous toll (small φ) slides the whole line up and left, moving the f-intercept toward lower frequencies and raising the intercept −φ/e. Parallelism is the graph\u2019s statement that Einstein\u2019s equation has exactly two parts: a universal photon term and a local surface term.' },
    { kind: 'example', title: 'The intercept hands over the work function: the sodium line at 400 nm', steps: [
      'Sol. Split the line\u2019s two payments at one frequency.',
      'Take the photon term: (h/e)·f at 400 nm equals the photon energy in volts — 3.0996 V.',
      'Take the dial: the sodium stopping potential measured at 400 nm is 0.8196 V (the pin engine\u2019s four-decimal value).',
      'Now, subtract: (h/e)·f − V_s = 3.0996 − 0.8196 = 2.2800 V — and the intercept identity says this difference IS φ.',
      'Check: sodium\u2019s pinned work function is 2.28 eV. The graph hands over the toll with no new apparatus.',
      'Hence one straight line measures BOTH constants: its slope weighs h, its intercept weighs φ.',
    ] },
    { kind: 'para', text: 'The working-point ticks on the figure mark where our two registered wavelengths sit for the chapter\u2019s metals: the 400-nm photon at f = 7.495×10¹⁴ Hz and the 500-nm photon at 5.996×10¹⁴ Hz. Between the ticks and the thresholds, every stopping potential this chapter asks you to compute is one subtraction away — photon energy in electronvolts from the register, less the work function in electronvolts, read as volts because one electronvolt of kinetic energy equals one volt of stopping potential.' },
    { kind: 'list', items: [
      'the slope read: any two points on a metal\u2019s line give slope = ΔV_s/Δf, and slope × e = h — the graph weighs Planck\u2019s constant without a single new instrument;',
      'the intercept read: extend the line to f = 0 and the V_s-axis crossing sits at −φ/e; equivalently, (h/e)·f − V_s = φ at every point — the toll handed over in volts;',
      'the crossing read: the line\u2019s f-intercept is the threshold frequency f₀ = φ/h — below it the register refuses at every brightness;',
      'the offset read: two metals\u2019 lines are exactly parallel (one slope h/e), so their horizontal separation at any V_s level is (φ₁ − φ₂)/h — the fingerprint difference measured in hertz.',
    ] },
    { kind: 'example', title: 'The cesium cell at 350 nm: the same division and subtraction, one row deeper', steps: [
      'Sol. Split the photon from the toll as always.',
      'Take the photon: E = 1239.842/350 = 3.542 eV.',
      'Take the toll: cesium\u2019s φ = 1.90 eV, so K_max = 3.542 − 1.900 = 1.642 eV.',
      'Now, the dial: V_s = 1.642 V — the register\u2019s cesium 350-nm row, confirmed by the pin engine to three decimals.',
      'Hence the same one-subtraction pattern serves every row of the table; the register is the shortcut, the line law is the reason.',
    ] },

    { kind: 'heading', text: 'Brightness Does Not Move the Line' },
    { kind: 'para', text: 'The second great law of the photocell is an absence. Crank the lamp — double its intensity at the SAME frequency — and the microammeter\u2019s saturation reading doubles: twice the photon rate, twice the electron rate, one-for-one. But the stopping potential does not move. The dial still dies at exactly the same reverse bias, because the FASTEST electron\u2019s energy K_max = h·f − φ depends on the frequency and the toll, not on how many photons per second arrive. Brightness buys census, not energy.' },
    { kind: 'figure', svg: mod2BFig3(), caption: 'Photocurrent against applied potential at one frequency for three lamp intensities. The saturation currents scale with brightness, but all three curves reach zero current at the same stopping potential, −0.820 V for sodium at 400 nm.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the two readings answer different questions', text: 'The commonest exam trap concedes too much to brightness. Current (and the saturation current) measures HOW MANY electrons per second cross — it scales with intensity. Stopping potential measures HOW MUCH ENERGY the fastest electron carries — it scales with frequency and ignores intensity entirely. A question that hands you a doubled lamp and asks for V_s wants the unchanged number; a question that asks for the new photocurrent wants the doubled one. Two dials, two answers, one lamp.' },
    { kind: 'example', title: 'The doubled lamp at sodium, 400 nm', steps: [
      'Sol. Split the census from the energy.',
      'Take the photon: still 400 nm, still 3.100 eV; the toll still 2.28 eV.',
      'Now, the census: twice the photon rate gives twice the emission rate, so the saturation current doubles.',
      'Now, the energy: K_max = 3.100 − 2.28 = 0.820 eV, so V_s = 0.820 V — unchanged by the doubling.',
      'Hence the microammeter reads twice the current at every potential, and dies at the same −0.820 V.',
    ] },
    { kind: 'para', text: 'The quantum explanation is one line — one photon is absorbed by one electron in one event, so no electron can wait for a second photon to top it up. The classical wave theory, which spreads the light\u2019s energy across the surface and expects the energy per electron to grow with brightness, cannot say this; lesson 2.3 runs the full failure census and the hours-versus-instant time-lag arithmetic. Here the law stands as the photocell\u2019s own signature: a frequency-tuned energy meter that brightness cannot bribe.' },
    { kind: 'para', text: 'One more piece of circuit craft belongs here, because examiners ask it and the figure shows it. The saturation current is not merely \u201clarge bias\u201d — it is the regime in which EVERY freed electron is collected: the collector sits positive enough (or the reverse bias removed) that even the slowest electron crosses. Below saturation, at small reverse biases, the slower electrons are turned back mid-flight and only the fast tail arrives; that is why the curves of the figure bend rather than step. The knee between the two regimes carries no new physics — it is the electron population\u2019s energy spread read through a voltage window — but knowing which regime a reading belongs to keeps the dial honest: V_s is read where the current dies, the saturation census is read where the curve flattens, and the two reads never interfere.' },

    { kind: 'heading', text: 'Reading the Cell Like an Examiner' },
    { kind: 'para', text: 'Every exam question set on this lesson is one of four moves, and the four moves can be rehearsed in advance. The SUBTRACTION move hands a wavelength and a metal and asks for V_s: one division by the wavelength (or one row of the register) and one subtraction of the toll. The SLOPE move shows two dial readings at two frequencies and asks for h: one ΔV_s/Δf and one multiplication by e. The INTERCEPT move hides the work function in the graph and asks for φ: one subtraction, (h/e)·f − V_s, or one extension of the line to the V_s axis. The VERDICT move gives a wavelength below threshold and asks what the meter shows: the honest answer is that there is no current and V_s is undefined — the trap is answering \u201czero\u201d, which confuses \u201cno stopping needed\u201d with \u201cno electrons at all\u201d.' },
    { kind: 'para', text: 'The register table plus the four moves cover the whole exam surface of Unit 17\u2019s photoelectric half. What the moves have in common is worth naming: they never need the lamp\u2019s brightness, the electrode spacing, or the crossing time. The stopping potential is a frequency-and-surface quantity, full stop. A question that tries to smuggle intensity into a V_s answer is testing exactly this lesson\u2019s discipline — the doubled-lamp family of the figure dies at one rail, and the rail is set by the photon\u2019s colour, not its count.' },
    { kind: 'example', title: 'The threshold hunt from two register rows: where does cesium stop answering', steps: [
      'Sol. Split the two rows that bracket the opening.',
      'Take the 600-nm row: E = 2.066 eV against φ = 1.90 eV — the photon clears the toll, V_s = 0.166 V.',
      'Take the 652.5-nm row: E = 1239.842/652.5 = 1.900 eV — the photon carries exactly the toll, K_max = 0, V_s = 0.',
      'Now, beyond: at 700 nm the photon carries 1.771 eV, a 0.129 eV SHORTFALL — no ejection at any brightness.',
      'Hence cesium\u2019s window closes at 652.5 nm, the red edge of the visible band: the reason cesium photocathodes are the classic choice for meters that must answer to visible light.',
    ] },

    { kind: 'heading', text: 'The Registers and the Dead Zones' },
    { kind: 'para', text: 'Everything the line law promises can be tabulated once and reused all season. Below are the stopping-potential registers for the two teaching metals, sodium and cesium, computed from the pinned photon ladder (hc = 1239.842 eV·nm) and the pinned tolls (φ(Na) = 2.28 eV, φ(Cs) = 1.90 eV). Beyond each metal\u2019s threshold wavelength the register simply refuses: the photon\u2019s energy is less than the toll, no electron leaves at any brightness, and the stopping potential is not small — it is undefined.' },
    { kind: 'table', caption: 'Stopping potentials (in volts, from V_s = E(λ) − φ) and the no-ejection verdicts. Photon energies from hc = 1239.842 eV·nm.', head: ['λ (nm)', 'E(λ) eV', 'V_s Na (φ 2.28)', 'V_s Cs (φ 1.90)'], rows: [
      ['200', '6.199', '3.919', '4.299'],
      ['300', '4.133', '1.853', '2.233'],
      ['350', '3.542', '1.262', '1.642'],
      ['400', '3.100', '0.820', '1.200'],
      ['500', '2.480', '0.200', '0.580'],
      ['600', '2.066', 'none (2.066 < 2.28)', '0.166'],
      ['652.5', '1.900', 'none', '≈ 0 (at λ₀)'],
    ] },
    { kind: 'figure', svg: mod2BFig4(), caption: 'The two metals\u2019 dead zones on the frequency axis. Below f₀ the register refuses at every brightness: the 600-nm photon (5.0×10¹⁴ Hz, 2.066 eV) sits inside sodium\u2019s dead zone while still working for cesium; the 400-nm photon ejects from both.' },
    { kind: 'para', text: 'Read the table as the examiner reads it. The 600-nm row is the verdict row: for sodium the photon energy 2.066 eV falls SHORT of the 2.28 eV toll by 0.214 eV, and no dial setting — and no lamp wattage — can create an electron that was never freed. For cesium the same photon clears the 1.90 eV toll with 0.166 eV to spare, and a small reverse bias of 0.166 V stops the current. Same light, two metals, opposite verdicts: the surface decides. The verdict rows are also the cheapest marks on the paper: no subtraction beyond the one comparison, and the examiner is watching for the word UNDEFINED rather than the number zero.' },
    { kind: 'para', text: 'The table also rewards a horizontal read. Because the two lines are exactly parallel, the frequency GAP between them is the same at every stopping-potential level: Δf = (φ_Na − φ_Cs)/h. Compute it once: the toll difference is 2.28 − 1.90 = 0.38 eV = 6.088×10⁻²⁰ J, and dividing by h gives 6.088×10⁻²⁰/6.62607015×10⁻³⁴ = 9.188×10¹³ Hz — the constant horizontal offset the figure shows between the sodium and cesium lines. A graph read this way is a differential measurement: it cancels the shared photon physics and isolates the two surfaces\u2019 fingerprints, which is precisely how examiners like the comparison questions framed.' },
    { kind: 'example', title: 'The parallel-offset read: weighing the toll difference in hertz', steps: [
      'Sol. Split the shared slope from the offsets.',
      'Take the two tolls: φ(Na) = 2.28 eV and φ(Cs) = 1.90 eV, a difference of 0.38 eV.',
      'Take the conversion: 0.38 × 1.602176634×10⁻¹⁹ = 6.088×10⁻²⁰ J.',
      'Now, divide by h: 6.088×10⁻²⁰ / 6.62607015×10⁻³⁴ = 9.188×10¹³ Hz — the horizontal gap between the two parallel lines at ANY V_s level.',
      'Check against the thresholds: f₀(Na) − f₀(Cs) = 5.5130×10¹⁴ − 4.5942×10¹⁴ = 9.188×10¹³ Hz — the same number, as the parallel construction demands.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'The official JEE Main 2026 syllabus (Unit 17, \u201cDual Nature of Matter and Radiation\u201d, NTA information bulletin) names \u201cPhotoelectric effect\u2026 Einstein\u2019s photoelectric equation\u201d verbatim, and its questions live almost entirely on this lesson\u2019s graph: read the slope to get h, read the intercept to get φ, locate the threshold, or re-run a register subtraction at a new wavelength. NEET\u2019s physics asks the same ground through threshold and intensity-independence one-liners. AP Physics 2\u2019s quantum unit sets stopping-potential free-response parts in exactly the slope-plus-intercept shape of this lesson\u2019s two examples. The pinned numbers to carry: slope 4.1357×10⁻¹⁵ V·s, the sodium register row (400 nm → 0.820 V), the cesium row (400 nm → 1.200 V), and the 600-nm dead-zone verdict for sodium.' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The stopping potential of a photocell is',
        options: ['the potential difference that accelerates electrons to the collector at saturation', 'the reverse potential difference at which the photocurrent just falls to zero', 'the work function of the emitter measured in volts', 'the potential at which the photocurrent reaches its saturation ceiling', 'the photon\u2019s energy divided by the electron charge'],
        answer: 1,
        explain: 'The stopping potential is defined operationally: raise the reverse bias until even the fastest photoelectron fails to cross, and the microammeter reads zero. Option 3 describes the saturation condition, not the stopping one; option 2 confuses the toll (an energy in eV) with the dial reading (which equals K_max, the energy LEFT AFTER the toll); and option 4 names the photon\u2019s full energy h·f, ignoring that the electron paid φ to leave.',
      },
      {
        q: 'On a graph of stopping potential against frequency, the slope of the line for ANY metal equals',
        options: ['the work function φ of that metal', 'Planck\u2019s constant h itself, in joule-seconds', 'h/e = 4.1357×10⁻¹⁵ V·s, the same for every metal', 'the threshold frequency f₀ of that metal', 'φ/e, which differs from metal to metal'],
        answer: 2,
        explain: 'The line law V_s = (h/e)·f − φ/e makes the slope h/e — a universal constant containing no surface property, which is why sodium\u2019s and cesium\u2019s lines in the figure are exactly parallel. The metal sets the intercept −φ/e (option 4) and the f-axis crossing f₀ = φ/h (option 3), never the slope. Planck\u2019s constant in joule-seconds (option 1) is slope × e, one multiplication away.',
      },
      {
        q: 'The lamp intensity is doubled while the frequency stays fixed. The stopping potential',
        options: ['doubles, because twice the energy arrives per second', 'halves, because the energy spreads over more electrons', 'rises to the new saturation value', 'falls, because the electrons shield each other', 'stays exactly the same; only the photocurrent rises'],
        answer: 4,
        explain: 'Intensity sets the photon ARRIVAL RATE, which sets how many electrons per second escape — the photocurrent. The fastest electron\u2019s energy K_max = h·f − φ depends only on the frequency and the toll, so the reverse bias that stops it is unmoved. The figure\u2019s three intensity families all die at the same −0.820 V rail: brightness buys census, never energy.',
      },
      {
        q: 'A metal\u2019s threshold frequency is best read off the V_s–f line as',
        options: ['the f-intercept, where the line crosses V_s = 0', 'the slope divided by the electron charge', 'the V_s-axis intercept of the line', 'the saturation current divided by the charge', 'twice the slope of the line'],
        answer: 0,
        explain: 'At the threshold the photon carries exactly the toll, so K_max = 0 and the stopping potential is zero — the line crosses the f-axis at f₀ = φ/h (sodium: 5.513×10¹⁴ Hz; cesium: 4.594×10¹⁴ Hz). The V_s-axis intercept (option 2) instead reads −φ/e, the work function in volts; the slope (options 1 and 4) is h/e and has nothing to do with the crossing.',
      },
      {
        q: 'For sodium (φ = 2.28 eV) illuminated at 500 nm (E = 2.480 eV), the stopping potential is',
        options: ['4.760 V, the sum of the photon energy and the toll', '2.480 V, the photon energy read as volts', '0.580 V, the cesium subtraction', '0.214 V, the shortfall that blocks ejection', '0.200 V'],
        answer: 4,
        explain: 'K_max = E − φ = 2.480 − 2.28 = 0.200 eV, and one electronvolt of kinetic energy equals one volt of stopping potential: V_s = 0.200 V. Option 1 adds what the electron PAYS; option 2 forgets the toll entirely; option 3 is the right arithmetic for the WRONG metal (cesium, φ = 1.90); and option 4 quotes the 600-nm shortfall for sodium — that photon never ejects at all.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Define the stopping potential of a photocell and connect it to the maximum kinetic energy of the photoelectrons in one equation.',
          solution: [
            'Sol. Split the definition from the conversion.',
            'Take the definition: V_s is the minimum reverse potential difference at which the photocurrent is exactly zero — even the fastest electron fails to reach the collector.',
            'Now, the conversion: an electron of charge e climbing a potential difference V_s loses exactly e·V_s of kinetic energy.',
            'Hence at the stopping point the fastest electron\u2019s whole kinetic budget is spent: K_max = e·V_s.',
          ],
          answer: 'the reverse potential difference that reduces the photocurrent to zero; K_max = e·V_s converts it to the fastest electron\u2019s kinetic energy',
        },
        {
          q: 'Explain why the photocurrent must vanish exactly at V_s rather than fade gradually to zero beyond it.',
          solution: [
            'Sol. Split the electron census by energy.',
            'Take the spread: emitted electrons carry kinetic energies from zero up to the sharp ceiling K_max = h·f − φ — no electron exceeds it.',
            'Now, raise the reverse bias: at e·V_s below K_max the fastest electrons still cross and the meter reads them; at e·V_s = K_max the last of the population just fails.',
            'Hence the current dies exactly at V_s: the energy ceiling is sharp because the photon ledger is exact — there is no electron above the ceiling to arrive late.',
          ],
          answer: 'because the photoelectron energy distribution has a sharp ceiling K_max = e·V_s — no electron carries more, so the current cuts off exactly there',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A cesium photocathode (φ = 1.90 eV) is illuminated at 500 nm. Compute the stopping potential.',
          solution: [
            'Sol. Split the photon\u2019s energy from the toll.',
            'Take the photon: E = hc/λ = 1239.842/500 = 2.480 eV.',
            'Take the toll: φ(Cs) = 1.90 eV, so K_max = 2.480 − 1.900 = 0.580 eV.',
            'Now, read the dial: V_s = K_max/e = 0.580 V.',
            'Hence the register\u2019s cesium 500-nm row: 0.580 V.',
          ],
          answer: 'V_s = 0.580 V',
        },
        {
          q: 'A sodium emitter (φ = 2.28 eV) is illuminated at 300 nm. Compute the stopping potential.',
          solution: [
            'Sol. Split the ledger as always.',
            'Take the photon: E = 1239.842/300 = 4.133 eV.',
            'Take the toll: K_max = 4.133 − 2.28 = 1.853 eV.',
            'Now, the dial: V_s = 1.853 V.',
            'Hence the sodium 300-nm row of the register stands at 1.853 V.',
          ],
          answer: 'V_s = 1.853 V',
        },
        {
          q: 'The lamp driving a sodium cell at 400 nm is doubled in intensity. State what happens to (a) the saturation photocurrent and (b) the stopping potential, with reasons.',
          solution: [
            'Sol. Split the census from the energy — the two dials.',
            'Take (a): twice the photon rate gives twice the emission rate, so the saturation current doubles.',
            'Take (b): the fastest electron still escapes with K_max = 3.100 − 2.28 = 0.820 eV, set by frequency and toll alone.',
            'Now, the verdict: V_s stays at 0.820 V — brightness buys census, never the stopping point.',
            'Hence (a) doubles, (b) is unchanged at 0.820 V.',
          ],
          answer: '(a) the saturation current doubles; (b) V_s is unchanged at 0.820 V',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Use the intercept identity (h/e)·f − V_s = φ on the sodium line at 400 nm, where (h/e)·f = 3.0996 V and V_s = 0.8196 V, and state what it recovers.',
          figures: [{ svg: mod2BSol1(), caption: 'The intercept identity panel: the photon term 3.0996 V minus the dial 0.8196 V recovers the sodium work function 2.2800 eV.' }],
          solution: [
            'Sol. Split the two graph payments at one frequency.',
            'Take the photon term: (h/e)·f at 400 nm = 3.0996 V.',
            'Take the dial: V_s = 0.8196 V.',
            'Now, subtract: 3.0996 − 0.8196 = 2.2800 V.',
            'Hence the identity recovers φ(Na) = 2.2800 eV — the work function, with no new apparatus.',
          ],
          answer: 'φ(Na) = 2.2800 eV — the intercept identity hands over the work function',
        },
        {
          q: 'Compute cesium\u2019s threshold frequency from its work function (φ = 1.90 eV), then its threshold wavelength, using h = 6.62607015×10⁻³⁴ J·s and e = 1.602176634×10⁻¹⁹ C.',
          solution: [
            'Sol. Split the toll into joules, then into a frequency.',
            'Take the toll: φ = 1.90 eV = 1.90 × 1.602176634×10⁻¹⁹ = 3.044×10⁻¹⁹ J.',
            'Now, the frequency: f₀ = φ/h = 3.044×10⁻¹⁹ / 6.62607015×10⁻³⁴ = 4.594×10¹⁴ Hz.',
            'Now, the wavelength: λ₀ = c/f₀ = 2.998×10⁸ / 4.594×10¹⁴ = 6.525×10⁻⁷ m = 652.5 nm.',
            'Hence cesium opens at 4.594×10¹⁴ Hz — 652.5 nm, the red edge of the visible band (the pin engine\u2019s four-significant register).',
          ],
          answer: 'f₀(Cs) = 4.594×10¹⁴ Hz; λ₀ = 652.5 nm',
        },
        {
          q: 'Sodium is illuminated at 200 nm. Compute the maximum kinetic energy of the photoelectrons and the stopping potential.',
          solution: [
            'Sol. Split the ledger at the deep-ultraviolet row.',
            'Take the photon: E = 1239.842/200 = 6.199 eV.',
            'Take the toll: K_max = 6.199 − 2.28 = 3.919 eV.',
            'Now, the dial: V_s = 3.919 V — the register\u2019s largest sodium entry.',
            'Hence K_max = 3.919 eV and V_s = 3.919 V.',
          ],
          answer: 'K_max = 3.919 eV; V_s = 3.919 V',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A stopping-potential experiment on an unknown metal yields lines of slope 4.1357×10⁻¹⁵ V·s. Using e = 1.602176634×10⁻¹⁹ C, compute what the slope weighs, and name the constant.',
          figures: [{ svg: mod2BSol3(), caption: 'The slope readout: multiplying the line slope 4.1357×10⁻¹⁵ V·s by the electron charge weighs h = 6.626×10⁻³⁴ J·s.' }],
          solution: [
            'Sol. Split the slope from its meaning.',
            'Take the line law: the slope of V_s against f is h/e — universal for every metal.',
            'Now, multiply: h = slope × e = 4.1357×10⁻¹⁵ × 1.602176634×10⁻¹⁹ = 6.626×10⁻³⁴ J·s.',
            'Check: the CODATA-2018 value of h is 6.62607015×10⁻³⁴ J·s — the graph\u2019s product lands on it.',
            'Hence the slope weighs Planck\u2019s constant: h = 6.626×10⁻³⁴ J·s.',
          ],
          answer: 'h = slope × e = 6.626×10⁻³⁴ J·s — Planck\u2019s constant',
        },
        {
          q: 'Sodium (φ = 2.28 eV) is illuminated at 600 nm. State, with the arithmetic, whether photoemission occurs, and what a stopping-potential reading would be.',
          solution: [
            'Sol. Split the verdict from the consequence.',
            'Take the photon: E = 1239.842/600 = 2.066 eV.',
            'Take the toll: φ(Na) = 2.28 eV — the photon falls SHORT by 0.214 eV.',
            'Now, the verdict: no electron is freed at any intensity; the dead zone of the figure swallows the 600-nm row.',
            'Hence there is no photoemission, and the stopping potential is not zero — it is UNDEFINED, because there is no current to stop.',
          ],
          answer: 'no emission (2.066 < 2.28); V_s is undefined, not merely small',
        },
        {
          q: 'Explain why the sodium and cesium lines of the V_s–f graph are exactly parallel, and what distinguishes them.',
          solution: [
            'Sol. Split the line law into its universal and local parts.',
            'Take the slope: h/e contains only the photon-electron exchange rate — no surface property enters, so every metal\u2019s slope is the same 4.1357×10⁻¹⁵ V·s.',
            'Take the intercept: −φ/e carries the metal\u2019s own toll — sodium\u2019s line sits at −2.280 V, cesium\u2019s at −1.900 V.',
            'Now, the shift: a smaller toll slides the whole line up and left, moving the f-intercept to 4.594×10¹⁴ Hz for cesium against 5.513×10¹⁴ Hz for sodium.',
            'Hence parallel lines with different crossings: the universal slope is Einstein\u2019s photon term; the offset is the surface\u2019s fingerprint.',
          ],
          answer: 'the slope h/e is universal (no surface property), so the lines are parallel; the intercepts −φ/e and the thresholds f₀ = φ/h differ by the metal',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'An unknown photocathode gives V_s = 1.200 V at 400 nm and V_s = 0.580 V at 500 nm. Identify the metal and weigh h from the data.',
          solution: [
            'Sol. Split the two data points into slope and intercept.',
            'Take the frequencies: f(400 nm) = 7.4948×10¹⁴ Hz and f(500 nm) = 5.9958×10¹⁴ Hz, so Δf = 1.4990×10¹⁴ Hz.',
            'Take the slope: ΔV_s = 1.200 − 0.580 = 0.620 V, so slope = 0.620/1.4990×10¹⁴ = 4.136×10⁻¹⁵ V·s.',
            'Now, weigh h: slope × e = 4.136×10⁻¹⁵ × 1.602176634×10⁻¹⁹ = 6.626×10⁻³⁴ J·s — Planck\u2019s constant from two dial readings.',
            'Now, the intercept: (h/e)·f at 400 nm is 3.0996 V, so φ = 3.0996 − 1.200 = 1.8996 ≈ 1.90 eV.',
            'Hence the metal is cesium (φ = 1.90 eV) — and the data were, in truth, the register\u2019s cesium rows.',
          ],
          answer: 'slope 4.136×10⁻¹⁵ V·s → h = 6.626×10⁻³⁴ J·s; φ = 1.90 eV — the metal is cesium',
        },
        {
          q: 'State the intensity-independence law, and justify it from the one-photon-one-electron mechanism in at most five sentences.',
          figures: [{ svg: mod2BSol2(), caption: 'The intensity-independence panel: doubling the lamp buys twice the census and never the stopping point.' }],
          solution: [
            'Sol. Split the law from its mechanism.',
            'Take the law: at fixed frequency the stopping potential is the same at every intensity; brightness moves only the photocurrent.',
            'Take the mechanism: emission is a one-to-one event — one photon absorbed, one electron freed, in a time too short for any second photon to matter.',
            'Now, the census: more photons per second free more electrons per second, so the current (and its saturation value) scales with intensity.',
            'Now, the energy: the fastest electron\u2019s budget K_max = h·f − φ never mentions the arrival rate, so the stopping dial cannot move.',
            'Hence the two dials answer two different questions — the lamp can bribe the census but never the energy.',
          ],
          answer: 'V_s is intensity-independent because K_max = h·f − φ is set per photon event; intensity scales the electron RATE, not the fastest electron\u2019s energy',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A metal\u2019s V_s–f line crosses zero at f₀ = 4.5942×10¹⁴ Hz with slope 4.1357×10⁻¹⁵ V·s. Derive BOTH the metal\u2019s work function and Planck\u2019s constant from these two graph facts alone.',
          solution: [
            'Sol. Split the crossing from the slope.',
            'Take the crossing: at f₀ the photon carries exactly the toll, so φ = h·f₀.',
            'Take the slope: h = slope × e = 4.1357×10⁻¹⁵ × 1.602176634×10⁻¹⁹ = 6.626×10⁻³⁴ J·s.',
            'Now, the toll: φ = 6.62607015×10⁻³⁴ × 4.5942×10¹⁴ = 3.044×10⁻¹⁹ J = 3.044×10⁻¹⁹/1.602176634×10⁻¹⁹ = 1.900 eV.',
            'Check: 1.90 eV is cesium\u2019s pinned register — the graph\u2019s two facts identify the metal and weigh the constant in one pass.',
            'Hence h = 6.626×10⁻³⁴ J·s and φ = 1.900 eV (cesium).',
          ],
          answer: 'h = 6.626×10⁻³⁴ J·s; φ = h·f₀ = 1.900 eV (cesium)',
        },
        {
          q: 'A student\u2019s rounded register gives V_s(Na, 400 nm) = 0.820 V and V_s(Na, 500 nm) = 0.200 V. Re-derive the slope and intercept from these ROUNDED values, compare with the exact h/e = 4.135667697×10⁻¹⁵ V·s and φ = 2.28 eV, and pass judgement on the rounding.',
          solution: [
            'Sol. Split the rounded read from the exact register.',
            'Take the frequencies: f(400) = 7.49481×10¹⁴ Hz, f(500) = 5.99585×10¹⁴ Hz, Δf = 1.49896×10¹⁴ Hz.',
            'Take the slope: ΔV_s = 0.620 V, so slope = 0.620/1.49896×10¹⁴ = 4.1362×10⁻¹⁵ V·s — about 0.013 percent above the exact h/e.',
            'Now, the intercept: (h/e)·f at 400 nm is 3.0996 V, so φ = 3.0996 − 0.820 = 2.2796 eV against the exact 2.2800.',
            'Now, the judgement: the student\u2019s numbers are self-consistent with sodium to within the rounding they were given — the recoveries land within 0.02 percent of the pinned constants.',
            'Hence the read stands, PROVIDED the rounding is owned: quote four decimals when the data give four, and say so.',
          ],
          answer: 'slope 4.1362×10⁻¹⁵ V·s (0.013% high), intercept 2.2796 eV (0.0004 low) — consistent with sodium within rounding',
        },
      ] },
    ] },
  ],
}


