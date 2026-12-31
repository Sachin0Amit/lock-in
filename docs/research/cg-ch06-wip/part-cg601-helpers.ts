/* SEAT 6.1 helpers — RUN 162 orchestrator direct-write (two gateway waves died
 * empty 8x; the ladder law's final rung). House palette + halo law. */

const cg601C = {
  ink: '#1e293b',
  mid: '#334155',
  sec: '#64748b',
  light: '#94a3b8',
  panel: '#e2e8f0',
  blue: '#2563eb',
  green: '#059669',
  violet: '#7c3aed',
  amber: '#d97706',
  teal: '#0d9488',
  white: '#ffffff',
}
const cg601Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg601Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg601C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg601Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg601Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg601C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg601Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg601C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg601Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg601C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg601Dot = (x: number, y: number, color = cg601C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg601Rect = (x: number, y: number, w: number, h: number, fill: string, rx = 4, op = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}" opacity="${op}"/>`

const cg601Axes = (x0: number, y0: number, wL: number, wR: number, hU: number, hD: number, color = cg601C.mid): string =>
  `<path d="M ${x0 - wL} ${y0} L ${x0 + wR} ${y0}" stroke="${color}" stroke-width="2"/>` +
  `<path d="M ${x0} ${y0 + hD} L ${x0} ${y0 - hU}" stroke="${color}" stroke-width="2"/>` +
  `<path d="M ${x0 + wR} ${y0} l -7 -3.5 l 0 7 z" fill="${color}"/>` +
  `<path d="M ${x0} ${y0 - hU} l -3.5 7 l 7 0 z" fill="${color}"/>`

const cg601Ellipse = (cx: number, cy: number, rx: number, ry: number, color: string, w = 3, dash = '', fill = 'none', op = 1): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${op}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg601Plate = (x: number, y: number, s: string, size = 11, pad = 5): string => {
  const w = s.length * size * 0.56 + 2 * pad
  const h = size + 2 * pad
  return cg601Rect(x - w / 2, y - h + size * 0.28, w, h, cg601C.panel, 3, 0.92)
}

const cg601Svg = (w: number, h: number, aria: string, desc: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><title>${aria}</title><desc>${desc}</desc>${body}</svg>`

/* ---------- Figure 6.1-1: the anatomy of the workhorse ---------- */
export const cg601AnatomySvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 560, 460, cg601C.white) +
    cg601Axes(280, 240, 210, 210, 180, 180) +
    cg601Ellipse(280, 240, 130, 78, cg601C.blue, 3) +
    cg601Line(117.5, 60, 117.5, 420, cg601C.amber, 2, '7 5') +
    cg601Line(442.5, 60, 442.5, 420, cg601C.amber, 2, '7 5') +
    cg601Line(176, 193.2, 176, 286.8, cg601C.teal, 3) +
    cg601Line(384, 193.2, 384, 286.8, cg601C.teal, 3) +
    cg601Dot(176, 240, cg601C.teal, 5) +
    cg601Dot(384, 240, cg601C.teal, 5) +
    cg601Dot(150, 240, cg601C.violet, 5) +
    cg601Dot(410, 240, cg601C.violet, 5) +
    cg601Dot(280, 162, cg601C.green, 5) +
    cg601Dot(280, 318, cg601C.green, 5) +
    cg601Halo(168, 224, 'F₁ (−4, 0)', 11, cg601C.teal, 'end') +
    cg601Halo(392, 224, 'F₂ (4, 0)', 11, cg601C.teal, 'start') +
    cg601Halo(144, 258, 'A (−5, 0)', 10.5, cg601C.violet, 'end') +
    cg601Halo(416, 258, 'A′ (5, 0)', 10.5, cg601C.violet, 'start') +
    cg601Halo(280, 150, 'B (0, 3)', 10.5, cg601C.green, 'middle') +
    cg601Halo(280, 334, 'B′ (0, −3)', 10.5, cg601C.green, 'middle') +
    cg601Halo(117, 52, 'directrix x = −25/4', 10.5, cg601C.amber, 'middle') +
    cg601Halo(442, 52, 'directrix x = 25/4', 10.5, cg601C.amber, 'middle') +
    cg601Halo(398, 276, 'LR = 18/5', 10.5, cg601C.teal, 'start') +
    cg601Txt(280, 444, 'x²/25 + y²/9 = 1 — a = 5, b = 3, c = 4, e = 4/5', 12, cg601C.ink, 'middle', '700')
  return cg601Svg(560, 460, ariaLabel, description, body)
}

/* ---------- Figure 6.1-2: the focal-sum witness ---------- */
export const cg601FocalSumSvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 560, 430, cg601C.white) +
    cg601Axes(280, 230, 220, 220, 170, 150) +
    cg601Ellipse(280, 230, 130, 78, cg601C.blue, 3) +
    cg601Line(358, 167.6, 176, 230, cg601C.amber, 2.4) +
    cg601Line(358, 167.6, 384, 230, cg601C.amber, 2.4) +
    cg601Dot(176, 230, cg601C.teal, 5) +
    cg601Dot(384, 230, cg601C.teal, 5) +
    cg601Dot(358, 167.6, cg601C.violet, 5.5) +
    cg601Halo(364, 156, 'P(3, 12/5)', 10.5, cg601C.violet, 'start') +
    cg601Halo(168, 218, 'F₁', 11, cg601C.teal, 'end') +
    cg601Halo(392, 218, 'F₂', 11, cg601C.teal, 'start') +
    cg601Halo(383, 186, 'SP₁ = 13/5', 10, cg601C.amber, 'start') +
    cg601Halo(257, 184, 'SP₂ = 37/5', 10, cg601C.amber, 'end') +
    cg601Halo(280, 396, 'SP₁ + SP₂ = 10 = 2a', 11.5, cg601C.amber, 'middle', '700')
  return cg601Svg(560, 430, ariaLabel, description, body)
}

/* ---------- Figure 6.1-3: the eccentricity ruler ---------- */
export const cg601EccentricSvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 560, 430, cg601C.white) +
    cg601Axes(280, 235, 220, 220, 170, 150) +
    cg601Ellipse(280, 235, 130, 78, cg601C.blue, 3) +
    cg601Line(442.5, 75, 442.5, 395, cg601C.amber, 2, '7 5') +
    cg601Line(358, 172.6, 358, 313, cg601C.green, 2.6) +
    cg601Line(358, 172.6, 442.5, 172.6, cg601C.green, 2.6) +
    cg601Line(358, 172.6, 384, 235, cg601C.teal, 3) +
    cg601Dot(384, 235, cg601C.teal, 5) +
    cg601Dot(358, 172.6, cg601C.violet, 5.5) +
    cg601Halo(364, 300, 'PM = 13/4', 10, cg601C.green, 'start') +
    cg601Halo(400, 164, 'to directrix = 13/4', 10, cg601C.green, 'middle') +
    cg601Halo(365, 220, 'SP = 13/5', 10, cg601C.teal, 'end') +
    cg601Halo(280, 402, 'SP = e·PM : (4/5)(13/4) = 13/5', 11.5, cg601C.amber, 'middle', '700')
  return cg601Svg(560, 430, ariaLabel, description, body)
}

/* ---------- solution figures ---------- */
export const cg601SolASvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 480, 320, cg601C.white) +
    cg601Axes(250, 170, 160, 160, 120, 110) +
    cg601Ellipse(250, 170, 78, 46.8, cg601C.blue, 3) +
    cg601Line(312.4, 198.1, 312.4, 170, cg601C.teal, 2.6) +
    cg601Dot(312.4, 170, cg601C.teal, 4.5) +
    cg601Halo(250, 108, 'centre (2, −1)', 10, cg601C.ink, 'middle') +
    cg601Halo(320, 214, 'focus (6, −1)', 10, cg601C.teal, 'start') +
    cg601Halo(328, 108, 'witness (5, 7/5)', 10, cg601C.violet, 'start') +
    cg601Dot(328, 107.6, cg601C.violet, 4.5) +
    cg601Txt(250, 300, 'the shifted ellipse (x−2)²/25 + (y+1)²/9 = 1', 11.5, cg601C.ink, 'middle', '700')
  return cg601Svg(480, 320, ariaLabel, description, body)
}

export const cg601SolBSvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 480, 320, cg601C.white) +
    cg601Axes(240, 160, 150, 150, 110, 100) +
    cg601Ellipse(240, 160, 100, 60, cg601C.blue, 3) +
    cg601Dot(160, 160, cg601C.teal, 4.5) +
    cg601Dot(320, 160, cg601C.teal, 4.5) +
    cg601Dot(300, 122.6, cg601C.violet, 4.5) +
    cg601Line(300, 122.6, 320, 160, cg601C.amber, 2.2) +
    cg601Line(300, 122.6, 160, 160, cg601C.amber, 2.2) +
    cg601Halo(152, 148, 'F₁', 10.5, cg601C.teal, 'end') +
    cg601Halo(328, 148, 'F₂', 10.5, cg601C.teal, 'start') +
    cg601Halo(306, 116, 'P', 10.5, cg601C.violet, 'start') +
    cg601Halo(240, 292, 'SP₁ + SP₂ = 2a: the string never changes length', 11, cg601C.amber, 'middle', '700')
  return cg601Svg(480, 320, ariaLabel, description, body)
}
