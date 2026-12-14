import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat B palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c3B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f3B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3B = (v: number): number => Math.round(v * 10) / 10

const pol3BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3B(x)}" y="${r3B(y)}" font-family="${f3B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(x2)}" y2="${r3B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol3BDot = (x: number, y: number, color = c3B.ink, r = 4): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${color}"/>`

const pol3BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3BBar = pol3BRect

const pol3BArrow = (x1: number, y1: number, x2: number, y2: number, color = c3B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol3BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3B(x2)},${r3B(y2)} ${r3B(bx + px * 4.5)},${r3B(by + py * 4.5)} ${r3B(bx - px * 4.5)},${r3B(by - py * 4.5)}" fill="${color}"/>`
}

const pol3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the socialist timeline: one trunk, two forks, two heirs */
const pol3BFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 418, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the socialist timeline: one trunk, two forks, two heirs', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 48, '1813 to 1995 — the blueprint years, the engine, the fork, and the two heirs\u2019 landing points', 9.5, c3B.mid, 'middle'))
  p.push(pol3BLine(70, 170, 635, 170, c3B.ink, 2.6))
  const nodes: Array<[number, number, string, string]> = [
    [70, 1813, c3B.teal, c3B.ink],
    [125, 1821, c3B.teal, c3B.ink],
    [180, 1848, c3B.teal, c3B.ink],
    [238, 1867, c3B.teal, c3B.ink],
    [295, 1875, c3B.teal, c3B.ink],
    [352, 1884, c3B.teal, c3B.ink],
    [409, 1889, c3B.teal, c3B.ink],
    [466, 1899, c3B.amber, c3B.amber],
    [523, 1917, c3B.red, c3B.red],
    [580, 1959, c3B.amber, c3B.amber],
    [635, 1995, c3B.amber, c3B.amber],
  ]
  nodes.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="170" r="13" fill="${c3B.paper}" stroke="${n[2]}" stroke-width="2.2"/>`)
    p.push(pol3BTxt(n[0], 173.5, String(n[1]), 10.5, n[3], 'middle', '700'))
  })
  const labels: Array<[number, number, string, string]> = [
    [70, 122, 'A New View', c3B.ink],
    [70, 136, 'of Society', c3B.ink],
    [125, 212, 'the Industrial', c3B.ink],
    [125, 226, 'System', c3B.ink],
    [180, 122, 'the Manifesto', c3B.ink],
    [238, 212, 'Capital, vol. I', c3B.ink],
    [295, 122, 'the Gotha', c3B.ink],
    [295, 136, 'Programme', c3B.ink],
    [352, 212, 'the Fabian', c3B.ink],
    [352, 226, 'Society', c3B.ink],
    [409, 122, 'the Second', c3B.ink],
    [409, 136, 'International', c3B.ink],
    [466, 92, 'Evolutionary', c3B.amber],
    [466, 106, 'Socialism', c3B.amber],
    [523, 122, 'the October', c3B.red],
    [523, 136, 'Revolution', c3B.red],
    [580, 92, 'Bad Godesberg', c3B.amber],
    [635, 212, 'Clause IV', c3B.ink],
    [635, 226, 'revised', c3B.ink],
  ]
  labels.forEach((lb) => {
    p.push(pol3BTxt(lb[0], lb[1], lb[2], 9.5, lb[3], 'middle'))
  })
  p.push(pol3BArrow(466, 184, 330, 294, c3B.amber, 2.4))
  p.push(pol3BArrow(523, 184, 560, 294, c3B.red, 2.4))
  p.push(pol3BTxt(400, 272, 'the revisionist fork', 9.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(520, 272, 'the vanguard fork', 9.5, c3B.red, 'middle', '700'))
  p.push(pol3BRrect(240, 298, 180, 40, 8, c3B.panel, c3B.amber, 1.8))
  p.push(pol3BTxt(330, 314, 'social democracy', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(330, 330, 'the electoral road', 9, c3B.mid, 'middle'))
  p.push(pol3BRrect(470, 298, 180, 40, 8, c3B.panel, c3B.red, 1.8))
  p.push(pol3BTxt(560, 314, 'communism', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(560, 330, 'the vanguard road', 9, c3B.mid, 'middle'))
  p.push(pol3BRect(36, 352, 628, 64, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 370, '1848 → 1867: 19 years from the trumpet to the engine — 1899: 51 years to the revisionist fork', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 388, '1891 → 1959: 68 years from Erfurt to Bad Godesberg — 1918 → 1995: 77 years of Clause IV', 10, c3B.tealInk, 'middle'))
  p.push(pol3BTxt(350, 406, '1848 → 2026: 178 years; 1867 → 2026: 159 years — the pinned arithmetic of this lesson', 10, c3B.amber, 'middle'))
  return pol3BSvg(700, 430, aria, p.join(''))
}

/* F2 — the surplus-value machine */
const pol3BFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 388, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the surplus-value machine: where profit comes from', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 48, 'one working day, eight hours — the wage pays for four of them', 9.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(450, 76, 'the working day: 8 hours', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BRrect(24, 88, 160, 64, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(104, 110, 'labour-power', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(104, 126, 'the one commodity whose', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(104, 140, 'use creates new value', 8.5, c3B.mid, 'middle'))
  p.push(pol3BArrow(188, 120, 238, 120, c3B.teal, 2.4))
  p.push(pol3BRect(240, 88, 210, 64, c3B.panel, c3B.teal, 2.2))
  p.push(pol3BRect(450, 88, 210, 64, c3B.panel, c3B.red, 2.2))
  p.push(pol3BLine(460, 148, 515, 92, c3B.red, 1.4))
  p.push(pol3BLine(530, 148, 585, 92, c3B.red, 1.4))
  p.push(pol3BLine(600, 148, 655, 92, c3B.red, 1.4))
  p.push(pol3BTxt(345, 110, '4 hours: necessary labour', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(345, 126, 'the wage buys this part', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(345, 140, 'pays the worker\u2019s keep', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(555, 110, '4 hours: surplus labour', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(555, 126, 'unpaid — the worker works', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(555, 140, 'beyond the wage\u2019s worth', 9, c3B.mid, 'middle'))
  p.push(pol3BArrow(300, 156, 240, 192, c3B.teal, 2.2))
  p.push(pol3BArrow(530, 156, 470, 192, c3B.red, 2.2))
  p.push(pol3BRrect(120, 196, 220, 64, 8, c3B.paper, c3B.teal, 2.2))
  p.push(pol3BTxt(230, 216, 'the wage', 10.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(230, 232, 'the value of labour-power:', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(230, 246, 'what 4 hours of product sells for', 9, c3B.mid, 'middle'))
  p.push(pol3BRrect(360, 196, 220, 64, 8, c3B.paper, c3B.red, 2.2))
  p.push(pol3BTxt(470, 216, 'the surplus', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(470, 232, 'the value the 8 hours add', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(470, 246, 'beyond the wage — free labour-time', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(350, 290, 'the unpaid share of the day: 4/8 = 0.5 — half the working day goes unpaid', 12, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 308, '8 − 4 = 4 surplus hours; 4/8 = 50% of the day', 10.5, c3B.amber, 'middle', '700'))
  p.push(pol3BRect(36, 326, 628, 52, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 344, 'Capital, vol. I (1867): the wage can be a fair day\u2019s pay and the day still yield surplus —', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 360, 'exploitation here is a bookkeeping fact, not a slander: the arithmetic is the argument', 10, c3B.tealInk, 'middle'))
  return pol3BSvg(700, 400, aria, p.join(''))
}

/* F3 — the base and the superstructure */
const pol3BFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 408, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the base and the superstructure', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 48, 'the economic base carries the superstructure — determination rises, feedback descends', 9.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(350, 66, 'the superstructure: law, state, ideology', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BRrect(60, 78, 190, 84, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(155, 98, 'the legal form', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(155, 114, 'property law, contract', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(155, 128, 'the rules ownership runs on', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRrect(255, 78, 190, 84, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 98, 'the political form', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 114, 'the state, the parties', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(350, 128, 'the apparatus of class rule', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRrect(450, 78, 190, 84, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(545, 98, 'the ideological forms', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(545, 114, 'religion, school, press', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(545, 128, 'the ruling ideas of the age', 8.5, c3B.mid, 'middle'))
  p.push(pol3BArrow(320, 222, 320, 172, c3B.ink, 2.6))
  p.push(pol3BTxt(308, 196, 'determination in the last instance', 9.5, c3B.ink, 'end', '700'))
  p.push(pol3BArrow(410, 172, 410, 222, c3B.mid, 2.6, '5 4'))
  p.push(pol3BTxt(422, 196, 'feedback: legitimacy, law, ideology', 9.5, c3B.mid, 'start', '600'))
  p.push(pol3BRrect(60, 232, 580, 100, 10, c3B.panel, c3B.ink, 2.2))
  p.push(pol3BTxt(350, 250, 'the economic base', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BRrect(80, 258, 260, 56, 8, c3B.paper, c3B.teal, 2))
  p.push(pol3BTxt(210, 276, 'the productive forces', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(210, 292, 'tools, technique, labour-power', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(210, 304, 'what a society can make', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRrect(360, 258, 260, 56, 8, c3B.paper, c3B.amber, 2))
  p.push(pol3BTxt(490, 276, 'the relations of production', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(490, 292, 'who owns, who works, who commands', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(490, 304, 'the property line the law enforces', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRect(36, 344, 628, 60, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 362, 'the stage ladder of historical materialism', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 378, 'primitive communal → ancient → feudal → capitalist → the socialist prospect', 10, c3B.tealInk, 'middle'))
  p.push(pol3BTxt(350, 394, 'each stage breaks when the relations become fetters on the forces', 9.5, c3B.mid, 'middle'))
  return pol3BSvg(700, 420, aria, p.join(''))
}

/* F4 — the variants compass */
const pol3BFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 388, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the variants compass: ownership against route', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 46, 'two axes sort the family — the fifth variant steps off both', 9.5, c3B.mid, 'middle'))
  p.push(pol3BLine(350, 66, 350, 296, c3B.ink, 2.6))
  p.push(pol3BLine(90, 210, 610, 210, c3B.ink, 2.6))
  p.push(pol3BTxt(350, 62, 'social ownership', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 312, 'private / mixed ownership', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(86, 226, 'electoral', 9.5, c3B.ink, 'start', '700'))
  p.push(pol3BTxt(614, 226, 'revolutionary', 9.5, c3B.ink, 'end', '700'))
  const chips: Array<[number, number, string, string]> = [
    [150, 84, 'utopian socialism', c3B.teal],
    [555, 84, 'Leninism (vanguard)', c3B.red],
    [215, 130, 'social democracy', c3B.teal],
    [490, 130, 'Marxian communism', c3B.amber],
  ]
  chips.forEach((ch) => {
    const w = Math.round(ch[2].length * 6.0 + 22)
    p.push(pol3BRrect(ch[0] - w / 2, ch[1] - 13, w, 26, 13, c3B.paper, ch[3], 1.8))
    p.push(pol3BTxt(ch[0], ch[1] + 3.5, ch[2], 9.5, c3B.ink, 'middle', '700'))
  })
  p.push(`<rect x="411" y="197" width="118" height="26" rx="13" fill="${c3B.paper}" stroke="${c3B.amber}" stroke-width="1.8" stroke-dasharray="6 4"/>`)
  p.push(pol3BTxt(470, 213.5, 'market socialism', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(382, 244, 'cooperative ownership through markets — off both axes', 9, c3B.mid, 'start'))
  p.push(pol3BRect(36, 324, 628, 58, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 342, 'read the compass: the whole family shares social ownership; the argument is the route', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 358, 'utopian — exhortation; Marxian — rupture; social democracy — the ballot; Leninism — the vanguard', 10, c3B.tealInk, 'middle'))
  p.push(pol3BTxt(350, 374, 'market socialism splits the question: ownership social, allocation market, route undecided', 9.5, c3B.mid, 'middle'))
  return pol3BSvg(700, 400, aria, p.join(''))
}

/* S1 — the Manifesto to Capital 19-year gap ruler */
const pol3BSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 368, 138, 10, c3B.paper, c3B.teal, 1.6))
  p.push(pol3BTxt(190, 26, 'the trumpet and the engine: 19 years apart', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BLine(60, 80, 320, 80, c3B.ink, 2.4))
  p.push(`<circle cx="120" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.teal}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(120, 83.5, '1848', 10.5, c3B.ink, 'middle', '700'))
  p.push(`<circle cx="260" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.red}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(260, 83.5, '1867', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(120, 56, 'the Manifesto', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(260, 56, 'Capital, vol. I', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(195, 83.5, '19 years', 9.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(120, 102, 'February 1848', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(260, 102, 'the machinery of value', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(190, 124, '1867 − 1848 = 19 years', 10.5, c3B.amber, 'middle', '700'))
  return pol3BSvg(380, 150, aria, p.join(''))
}

/* S2 — the 10-hour day recomputed at the same 4-hour wage */
const pol3BSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 368, 138, 10, c3B.paper, c3B.teal, 1.6))
  p.push(pol3BTxt(190, 26, 'the same wage, a longer day: the rate moves', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(190, 50, 'the working day: 10 hours — the wage still buys 4', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BRect(40, 60, 120, 32, c3B.panel, c3B.teal, 2))
  p.push(pol3BRect(160, 60, 180, 32, c3B.panel, c3B.red, 2))
  p.push(pol3BLine(175, 92, 215, 60, c3B.red, 1.3))
  p.push(pol3BLine(245, 92, 285, 60, c3B.red, 1.3))
  p.push(pol3BTxt(100, 80, '4 paid', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(250, 80, '6 surplus', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(100, 104, 'wage: 4 hours of product', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(250, 104, 'surplus: 6 hours unpaid', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(190, 124, '10 − 4 = 6; 6/10 = 60% — the rate rose from 50%', 10.5, c3B.amber, 'middle', '700'))
  return pol3BSvg(380, 150, aria, p.join(''))
}

/* S3 — Clause IV 1918 to 1995 on a 77-year line */
const pol3BSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 368, 138, 10, c3B.paper, c3B.teal, 1.6))
  p.push(pol3BTxt(190, 26, 'Clause IV: one sentence, two texts, 77 years', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BLine(50, 80, 330, 80, c3B.ink, 2.4))
  p.push(`<circle cx="110" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.teal}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(110, 83.5, '1918', 10.5, c3B.ink, 'middle', '700'))
  p.push(`<circle cx="280" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.amber}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(280, 83.5, '1995', 10.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(110, 56, 'Clause IV written', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(280, 56, 'Clause IV revised', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(195, 83.5, '77 years', 9.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(110, 102, 'public ownership, 1918 text', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(280, 102, 'the market economy, 1995 text', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(190, 124, '1995 − 1918 = 77 years between the two texts', 10.5, c3B.amber, 'middle', '700'))
  return pol3BSvg(380, 150, aria, p.join(''))
}

/* ------------------------------------------------------------------ */
/* staged block assembly (seat law: written and saved in stages)       */
/* ------------------------------------------------------------------ */
const pol3BBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'Socialism is said to be the ideology of social ownership and substantive equality: the position that the decisive instruments of production — the land, the mills, the railways, in our own decade the platforms and data centres — should be owned and governed by the community that works them, and that a distributive order letting a minority own the means of every other person\u2019s livelihood is a form of domination no formal liberty can excuse. Where liberalism begins from the individual and asks the state to keep out of the way, socialism begins from the class relation and asks who owns the machinery the individual must enter in order to live. That single re-ordering of the primary question — from interference to ownership — generates every variant this lesson follows: the blueprints of the utopians, the engine of Marx, the ballot road of social democracy, the vanguard road of Leninism, and the cooperative markets of the fifth variant.' },
  { kind: 'para', text: 'The lineage has three hinge dates, and the lesson walks them all. In 1813 Robert Owen published A New View of Society and the blueprint decade opens; in February 1848 the Communist Manifesto gave the family its trumpet; in 1917 the vanguard gave it a state. Against liberalism\u2019s freedom-from — the open door whose economics chapter 3.1 priced — socialism presses the freedom-requires-means argument: a door is only freedom to the person with the legs, the schooling and the standing to walk through it, and the person without property has none of the three. Chapter 2\u2019s two readings of freedom (pol-freedom-negative-positive) reach a different verdict here than Hobhouse\u2019s: where the social liberal builds ramps and leaves ownership private, the socialist answers that ramps are never enough while the ground itself is owned. Hold that difference — it is the whole distance between the social wing of liberalism and this family.' },
  { kind: 'callout', tone: 'definition', title: 'Socialism — the working definition', text: 'An ideology is said to be socialist if it holds (i) that the productive property of a society — not its consumer goods — is the decisive political question; (ii) that social ownership of that property, by the community, the state or the cooperatives that work it, is the remedy for class domination; (iii) that equality is a substantive condition rather than a formal one, so equal rights before the law mean little where the means of life are privately held; and (iv) that the route to social ownership — exhortation, ballot or rupture — is each variant\u2019s defining choice. Every family member keeps (i)-(iii); the variants part company on (iv).' },
  { kind: 'para', text: 'The chronology is best carried as one picture before any detail. The blueprint years (1813, 1821, 1848) run along the left of the spine to the engine (1867) and the programme (1875); the organising decades (1884, 1889) follow; and then the fork — the revisionist arrow at 1899 and the vanguard arrow at 1917 — splits the trunk into the two heirs, social democracy and communism, whose landing points at 1959 and 1995 the middle sections price. Every date on that spine is pinned and every gap computed: 1848 to 1867 is 19 years, 1884 to 1889 is 5, 1891 to 1959 is 68, 1918 to 1995 is 77. Read the picture once now and the sections become labels on what you already hold.' },
  { kind: 'figure', caption: 'The socialist timeline on one spine: the blueprint years to the 1848 trumpet, the 1867 engine, the 1875 programme, the organising decades, and the two forks — the 1899 revisionist arrow and the 1917 vanguard arrow — landing as social democracy and communism.', svg: pol3BFig1({ aria: 'Socialist timeline 1813 to 1995 with fork arrows at 1899 revisionism and 1917 vanguardism landing at social democracy and communism chips' }) },
  { kind: 'heading', text: 'The Utopian Trio: the Blueprint Decades' },
  { kind: 'para', text: 'Henri de Saint-Simon (1760-1825) — courtier\u2019s son, soldier, ruined speculator, and in his last years the first theorist of the industrial age — drew the family\u2019s founding inference: the French Revolution had abolished feudal rule only to leave society governed by those who contributed nothing to production, so the future belonged to the producers, the industrialists, the engineers and the scientists, organised rationally for the improvement of everyone\u2019s condition. His charter, the Industrial System of 1821, proposed that the administration of things should replace the government of persons: politics becomes a planning problem, credit and public works the instruments, poverty the anomaly to be engineered away. Charles Fourier (1772-1837) approached from the opposite pole — not planning but desire. His Theory of the Four Movements of 1808 read human passions as a divine social code which, correctly arranged, would make labour attractive; the arrangement was the phalanstery, a self-contained cooperative community of some sixteen hundred people where cultivation, craft and cuisine rotate so that no one does one thing all day. Neither man built a party; both built plans and waited for patrons.' },
  { kind: 'para', text: 'Robert Owen (1771-1858) was the trio\u2019s practitioner, and the only one who owned the machinery he criticised. A New View of Society of 1813 argued that character is made by circumstances, so make the circumstances: at New Lanark, the Scottish mill village he managed and part-owned, he built decent housing, schooling for the children, the ten-hour day when fourteen was the norm, a company store at fair prices — and showed profits that did not fall. New Lanark worked; New Harmony, the full cooperative village he attempted in America from 1825, did not, and the failure taught the family its first hard lesson: a model community inside a market society either spreads or starves. Marx\u2019s later verdict on all three — utopian — is a technical charge, not a sneer: the trio diagnosed the evil and drew the destination, but located no engine inside the system itself, no class whose interest drives the change and no mechanism that makes it happen; they asked the rich and the rulers to be reasonable. The engine is the next section\u2019s subject.' },
  { kind: 'callout', tone: 'historical', title: 'The trio\u2019s afterlife', text: 'The blueprints outlived their patrons. Saint-Simon\u2019s secretaries built the first socialist school in Europe and measured their decade in railway and canal schemes; Fourier\u2019s phalansteries were attempted in dozens across Europe and America, most expiring within a few years of their founders\u2019 enthusiasm; Owen\u2019s union-building of 1834 and the cooperative shops raised in his tradition — the Rochdale Pioneers of 1844 are the standard date — fed British labourism directly. Utopianism failed as a mechanism and survived as a vocabulary: every later variant still argues in its nouns — association, planning, the attractive life.' },
  { kind: 'terms', items: [
    { term: 'Utopian socialism', def: 'the pre-1848 wing — Saint-Simon, Fourier, Owen: diagnosis plus blueprint, change by exhortation and example, no mechanism; a census of three names.' },
    { term: 'The phalanstery', def: 'Fourier\u2019s cooperative dwelling of some sixteen hundred people, designed so passion and labour rotate and work stays attractive.' },
    { term: 'New Lanark', def: 'Owen\u2019s demonstration mill village: reformed circumstances, reformed character, and profits that did not fall — the 1813 argument built in brick.' },
    { term: 'The Industrial System', def: 'Saint-Simon\u2019s 1821 charter: the administration of things replacing the government of persons — politics as engineering.' },
    { term: 'The blueprint without the engine', def: 'Marx\u2019s technical charge against the trio: a destination drawn and a mechanism missing — no class interest, no process, only appeals to reason.' },
  ] },
  { kind: 'heading', text: 'Marx\u2019s Machinery: the Engine and the Formula' },
  { kind: 'para', text: 'The engine arrives in February 1848 — 178 years before the year this page is dated — in a pamphlet written at speed by Karl Marx (1818-1883) and Friedrich Engels (1820-1895) for the Communist League: the Communist Manifesto. Its opening makes class struggle the motor of all recorded history — \u201CThe history of all hitherto existing society is the history of class struggles\u201D — and its portrait of the bourgeoisie describes, with something like admiration, a class that cannot exist without constantly revolutionising the instruments of production. A decade earlier the family\u2019s first print quarrel had set its register: Pierre-Joseph Proudhon (1809-1865), whose What Is Property? of 1840 answered \u201CProperty is theft!\u201D and who first claimed the word anarchist, proposed mutual credit and small holding as the remedy; Marx\u2019s reply, the Poverty of Philosophy of 1847, insisted that property is a relation, not a pile, and that relations are changed by power, not by banks. 1848 put the family in the streets; the next twenty years put it in the library.' },
  { kind: 'para', text: 'The machinery under the trumpet is historical materialism, and its load-bearing picture is the base and the superstructure. The base is economic — the productive forces (tools, technique, labour-power) plus the relations of production (who owns, who works, who commands); the superstructure is everything built on it — law, the state, religion, school, press — and in the last instance it is the base that determines what the superstructure can stably be. Engels spent his last decades correcting the mechanical reading: determination operates in the last instance, and the superstructure reacts back, with its own inertia and its own history. The stage ladder rides on that base: primitive communal, ancient slave, feudal, capitalist — each stage breaks when the relations of production become fetters on the forces, which is why capitalism, on Marx\u2019s ledger, is itself transitional: the engine that created the world market has also created, in the proletariat, the class whose interest lies in taking the engine over.' },
  { kind: 'figure', caption: 'The base and the superstructure: productive forces plus relations of production carrying the legal, political and ideological forms — determination rising from the base, feedback descending from above — with the stage ladder of historical materialism underneath.', svg: pol3BFig3({ aria: 'Base and superstructure diagram with determination arrow rising from the economic base to the legal political ideological forms and feedback arrow descending' }) },
  { kind: 'para', text: 'Twenty years later the library produced the engine\u2019s full blueprint. Das Kapital, volume one, 1867 — 19 years after the Manifesto and 159 years before the year this page is dated — opens from the labour theory of value: commodities exchange according to the socially necessary labour-time embodied in them, and among the commodities stands one with the odd property of creating more value than it costs. That commodity is labour-power, the worker\u2019s capacity to work, bought by the day and used by the hour; the wage is the price of reproducing the worker, the day is the time the buyer owns, and the difference between what the day produces and what the worker costs is the whole mechanism. Where Ricardo priced and Smith praised, Marx bookkeeps — and the bookkeeping converts a moral complaint into a measurable one.' },
  { kind: 'callout', tone: 'definition', title: 'Surplus value — the formal definition', text: 'The surplus value of a working day is said to be the difference between the new value the worker\u2019s labour-power creates during that day and the value of the labour-power itself — the wage that reproduces the worker. If the day is 8 hours and the wage covers the product of 4, the surplus is the remaining 4 hours: read as a share of the day, 4/8 = 0.5 — half the working day is unpaid labour-time — and Marx\u2019s rate of surplus value, surplus over paid, is 4/4 = 100%, the ratio his shorthand calls the rate of exploitation. Profit, rent and interest are the forms the surplus takes once it leaves the workshop; the workshop is where it is made.' },
  { kind: 'derivation', title: 'Deriving surplus value in four moves', statement: 'From the pinned day — 8 hours worked, 4 paid — the machine derives the surplus, its share and its rate.', steps: [
    { label: 'Start', explanation: 'Start: by the labour theory of value, commodities exchange according to the socially necessary labour-time embodied in them — and labour-power is itself a commodity.' },
    { label: 'Observe', explanation: 'Observe: the value of labour-power is the labour-time needed to reproduce the worker — food, shelter, skill — call it 4 hours of product a day; the wage pays for exactly that.' },
    { label: 'Re-read', explanation: 'Re-read: the buyer of labour-power purchases the whole day — 8 hours — and every hour the worker runs creates new value, whether the wage covers it or not.' },
    { label: 'Conclude', explanation: 'Conclude: the gap is the surplus — 8 − 4 = 4 unpaid hours — a 4/8 = 0.5 share of the day (50%); Marx\u2019s rate of surplus value, surplus over paid, is 4/4 = 100%, and unpaid labour-time has been made measurable.' },
  ], result: 'Surplus value is the value created minus the value of labour-power; on the pinned numbers 8 − 4 = 4 hours — a 4/8 = 0.5 share of the day, a 4/4 = 100% rate of surplus value — the bookkeeping fact the whole family stands on.' },
  { kind: 'example', title: 'One worker, one day, two levers', steps: [
    'Take the pinned numbers: the working day is 8 hours and the wage covers the product of 4; nothing else about the worker, the mill or the market changes.',
    'Compute the surplus hours: 8 − 4 = 4 — the unpaid portion of the day.',
    'Price it two ways: as a share of the day, 4/8 = 0.5 — half the day unpaid, 50%; as Marx\u2019s rate of surplus value, surplus over paid, 4/4 = 100% — the measure of exploitation.',
    'Now pull the first lever, absolute surplus value: hold the wage at 4 and stretch the day to 10 — the surplus is 6, the unpaid share 6/10 = 60% and the rate 6/4 = 150%. This is what the fourteen-hour day was, and why the factory acts fought it hour by hour.',
    'Then the second lever, relative surplus value: hold the day at 8 and cheapen subsistence until the wage covers only 3 — the surplus is 5, the unpaid share 5/8 = 62.5% and the rate 5/3, about 167%. This is what productivity gains do when they reach the wage-basket.',
    'Hence the two levers price the century: lengthen the day or cheapen the basket — and the history of trade unions, factory acts and real wages is the record of those levers being pulled and pushed back.',
  ] },
  { kind: 'figure', caption: 'The surplus-value machine: labour-power enters, the 8-hour day splits into 4 paid hours and 4 surplus with the 50% band hatched, the wage block and the surplus block below, and the unpaid share 4/8 = 0.5 stated.', svg: pol3BFig2({ aria: 'Surplus value machine with eight hour bar split into four paid and four surplus hours, wage and surplus blocks below, rate line' }) },
  { kind: 'para', text: 'The family\u2019s distributive formula arrives with its first united party. In 1875 the German workers\u2019 movement — Marx\u2019s faction and Lassalle\u2019s — merged at Gotha and adopted a programme mixing both schools\u2019 language; Marx answered in the same year with the Critique of the Gotha Programme, whose final pages carry the two-phase account every exam still quotes. In the first, lower phase of socialism — fresh from capitalism and still marked by it — each producer receives back, after the social deductions, according to his work: contribution is the measure, and unequal workers are rewarded unequally. In the higher phase, when labour has become life\u2019s first need and the springs of common wealth flow fuller, the formula widens: From each according to his ability, to each according to his needs. The census counts two phases; the sentence that crowns the second is the most quoted line in the family\u2019s literature, and it is a distribution rule, not a production rule — the engine must run before it can be shared.' },
  { kind: 'heading', text: 'The Revisionist Fork: the Ballot against the Rupture' },
  { kind: 'para', text: 'The fork\u2019s blade was forged by Eduard Bernstein (1850-1932) — Engels\u2019s literary executor, the German Social Democrats\u2019 resident theorist, exiled in London where he could watch British unionism and the widening franchise at work. Evolutionary Socialism of 1899 — 51 years after the Manifesto — priced the evidence against the script: capitalism was not collapsing, it was adapting. Cartels managed the crises, credit stretched them, the middle strata multiplied instead of vanishing, and each extension of the vote moved power without a barricade. Bernstein\u2019s conclusion inverts the orthodox priority: the movement is everything, the final aim is nothing — meaning not that the destination was abandoned but that a promised society postponed to a distant rupture empties the present of politics, and the reforms themselves are the socialism.' },
  { kind: 'para', text: 'The fork has a landing track, and the track is dated. The SPD\u2019s Erfurt Programme of 1891 kept a Marxist theoretical part bolted to a practice of electoral and trade-union work; forty-one years of holding that tension — through war, republic and defeat — ended at Bad Godesberg in 1959, a 68-year run from Erfurt, when the party dropped the class-struggle charter, accepted the market economy as given, and re-committed to the social state: revisionism landing in the party\u2019s own constitution. Britain ran the same arc in gentler time signatures. The Fabian Society, founded in 1884, researched socialism by permeation — briefs for ministers, not barricades; the Second International, founded in 1889 — 5 years after the Fabians — coordinated the family across borders until 1914 broke it. And the Labour Party\u2019s Clause IV, written into its constitution in 1918 with Webb\u2019s draft promising common ownership of the means of production, was rewritten in 1995 — 77 years between the texts — into a dynamic market economy with strong public services: the longest revision in the family\u2019s literature, measured from public ownership to the market itself.' },
  { kind: 'list', marker: 'roman', items: [
    'Claim one — the economy adapts rather than collapses: cartels manage the crises, credit stretches them and the middle strata grow, so the breakdown script fails and the route must change.',
    'Claim two — democracy is double-edged: unions, cooperatives, councils and elections are both the means and part of the end; socialism that prices democracy as a mere instrument has already lost the argument.',
    'Claim three — the movement is everything, the final aim nothing: the reforms are the socialism, and the promised society may never need the rupture the orthodoxy scheduled.',
    'Claim four — the heirs divide exactly here: the ballot road names itself social democracy, the vanguard road names the ballot road betrayal, and the 1899 fork widens at 1917.',
  ] },
  { kind: 'example', title: 'Price the fork: Bernstein\u2019s case run in four moves', steps: [
    'Take the premise both sides shared: capitalism generates the class that will end it, and the destination is social ownership.',
    'Observe the ledger Bernstein kept from London: no collapse — cartels manage the crises, credit stretches them, the middle strata multiply, and the franchise keeps widening.',
    'Re-read the mechanism: if the breakdown does not arrive, the rupture has nothing to rupture into; the transition must be built from the reforms already in hand — unions, councils, the ballot.',
    'Conclude: socialism becomes democracy\u2019s completion, achieved gradually — the position the German party practised from Erfurt 1891 and wrote into charter at Bad Godesberg 1959, a 68-year landing, with Britain\u2019s Clause IV revision of 1995 the same arc run over 77 years.',
  ] },
  { kind: 'heading', text: 'The Leninist Register: the Vanguard against the Wait' },
  { kind: 'para', text: 'The other arrow leaves at 1917. Vladimir Lenin (1870-1924) wrote State and Revolution in the months between Russia\u2019s February and October revolutions of that year — 50 years after Capital — and its argument is the state itself: the state is not a neutral instrument above classes but the organised power of the class that owns, so the working class cannot simply take the machinery over and drive it; it must smash the old machinery and build a new one. The model is the Paris Commune of 1871 — the brief Parisian council-republic Marx had praised — working, paid officials, recallable at any time; the instrument is the dictatorship of the proletariat, Marx\u2019s own phrase, which Lenin reads as the transitional rule between capital\u2019s state and the free association of the Gotha higher phase. Where the revisionist stretches the timeline into generations, the Leninist compresses it into months — the window is open only while it is open.' },
  { kind: 'para', text: 'The instrument that waits inside that window is the vanguard party, sketched in What Is To Be Done? of 1902: left to itself, the working class arrives at trade-union consciousness — wages, hours, the shop floor — and not at the theory of the whole system, so the party must carry the theory to the class as a disciplined core of professional revolutionaries. Its internal rule is democratic centralism: free discussion inside the congress, iron unity of action outside it — debate at the top, one fist at the bottom. That rule carried the October Revolution, dated 25 October Old Style and 7 November New Style 1917 — Russia still ran the Julian calendar, thirteen days behind the Gregorian West, so the revolution\u2019s anniversary is a two-date fact and the 13-day slip is examinable arithmetic. And the question the revolution forced — can the family rule through the ballot or only through the vanguard? — split it permanently: social democracy and communism are not wings of one party any more; they are the two heirs of the fork, and each spent the century calling the other the betrayal.' },
  { kind: 'callout', tone: 'warn', title: 'Pricing the ledger honestly', text: 'This lesson prices the THEORY — the arguments, the formulas, the dated forks. The twentieth century\u2019s human ledger under the one-party states — the famines, the purges, the camps, the lives — belongs to the history books, and it is not priced here because it cannot be priced in a paragraph. Keep the two ledgers apart without letting either erase the other: a theory must be judged both by what it promised and by what was done in its name, and an exam answer that quotes the Gotha formula as if the ledger did not exist is as dishonest as one that reduces the theory to the ledger. The honest position is the harder one: know the engine, and know what ran on it.' },
  { kind: 'para', text: 'Five variants now stand on the table, and one picture sorts them. The compass plots the family on two axes — ownership (social against private and mixed) and route (electoral against revolutionary) — and every member lives above the private pole, because social ownership is the family\u2019s entry fee; the arguments are about the route, and the fifth variant walks off both axes entirely, running cooperative ownership through markets with the route left open. Read the compass once, then let the table fix each cell in prose: the census\u2019s three working questions are who owns, by what route, and with what state — and every examinable placement follows mechanically from them.' },
  { kind: 'figure', caption: 'The variants compass: ownership against route, the four quadrants occupied by utopian socialism, social democracy, Marxian communism and Leninism, and market socialism straddling the route axis off both poles with the dashed chip.', svg: pol3BFig4({ aria: 'Variants compass with ownership axis and route axis, chips for utopian socialism, social democracy, Marxian communism, Leninism and market socialism off-axis' }) },
  { kind: 'table', caption: 'The five variants on the three working questions — ownership, route, state; each cell the variant\u2019s central tendency, not its every member.', head: ['Variant', 'Ownership', 'The route', 'The state'], rows: [
    ['Utopian', 'model communities first — the mill village, the phalanstery', 'exhortation and demonstration; no mechanism', 'none designed: the plan waits on the patron'],
    ['Marxian', 'social ownership of the means, founded on the class relation', 'revolution when the relations become fetters on the forces', 'the dictatorship of the proletariat, transitional'],
    ['Revisionist / social-democratic', 'socialisation by degrees; ownership pluralises', 'the ballot, unions, cooperatives — the Erfurt-to-Godesberg road', 'the parliamentary social state'],
    ['Leninist', 'state ownership under the vanguard\u2019s plan', 'the vanguard party and the seizure — 25 October Old Style', 'the one-party state under democratic centralism'],
    ['Market socialism', 'cooperative ownership run through markets', 'open: reform, charter or revolution by preference', 'the regulatory state with a cooperative sector'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam register: the family\u2019s dates and forks', text: 'UPSC CSE GS-II prices the ideologies register directly — socialism\u2019s variants, the democratic-socialism versus Marxism distinction, and the welfare-state design lines — and the PSIR optional repeats it at depth: surplus value, revisionism and Lenin\u2019s theory of the state are standard 10/15-mark items. UGC-NET Political Science unit 2 lists political ideologies with socialism\u2019s internal history — utopian against scientific, the Gotha two phases, the October calendar slip — as direct two-mark certainties. CUET political science wants the Manifesto\u2019s date and the two-phase formula; A-level Politics paper 2 wants the family tree with dates and the Clause IV story. Write the dates: 1813, 1848, 1867, 1875, 1884, 1891, 1899, 1917, 1918, 1959, 1995 — examiners pay for them.' },
  { kind: 'example', title: 'The census walk: classify three programme lines', steps: [
    'Take the table\u2019s three questions in order: who owns, by what route, with what state.',
    'Line one — a universal basic income paid from general taxation: ownership stays largely private, the route is electoral, the state is redistributive. The table prices it social-democratic in mechanism and closer to the social-liberal wing than to any variant\u2019s charter — a floor under the worker, not a takeover of the mill.',
    'Line two — a cooperative buyout, with the state lending the workers the capital to purchase the plant that employs them: ownership turns social in the cooperative\u2019s hands, the route is electoral and gradual, the state is regulatory and enabling. The table prices it market socialism — the variant that splits the question.',
    'Line three — a one-party plan that nationalises the banks and the mills by decree: ownership turns state-social, the route is the vanguard\u2019s, the state is the centralised one. The table prices it Leninist — and the warn callout\u2019s ledger rides with the placement.',
    'Hence the walk\u2019s discipline: name the variant by the charter — ownership, route, state — and never by the label the programme pins on itself; labels are cheap, charters are checkable.',
  ] },
  { kind: 'heading', text: 'The Census and the Borders' },
  { kind: 'callout', tone: 'insight', title: 'Why the census matters', text: 'Variants are not costumes parties wear; they are constraint sets that predict what a government will do when a trade-off arrives. A social-democratic government facing a deficit raises taxes on the top bracket before it cuts the cooperative sector; a Leninist one plans before it borrows; a market-socialist municipality buys the plant for the workers before it courts the multinational. Run the three questions on any programme line — ownership, route, state — and the placement arrives before the speech does. That predictive discipline is what this chapter\u2019s register exists to train, and the census walk above is its working form.' },
  { kind: 'para', text: 'Border discipline earns cheap marks, and the exam grader will test every edge. Is the welfare state socialist? No — its charter keeps production private and the individual the moral unit; it re-prices the state\u2019s job, not ownership\u2019s, which is why it belongs to the social-liberal wing of chapter 3.1 and not to this family. Is every nationalisation socialist? Not automatically — a capitalist state also nationalises, for rescue or for strategy, and the variant is fixed by the route and the end-state charter, not by one decree. Is market socialism socialism? Yes, by charter: ownership is social — the cooperative\u2019s — whatever the allocation mechanism happens to be. And is the utopian label an insult? On this lesson\u2019s reading it is a mechanism verdict, not a moral one: the trio\u2019s diagnosis stands, and only the missing engine convicts them. Name every case by its charter — ownership, route, state.' },
  { kind: 'para', text: 'One staging event between the fork\u2019s arrow and 1917 deserves its own line. In August 1914 the Second International — the family\u2019s coordinating parliament since 1889 — collapsed when its German section voted for the war credits: the class international broke on the nation, and every member learned at once that the solidarity clause was weaker than the national party. Lenin\u2019s whole register — the vanguard, the small disciplined core, the compressible window — is written against that collapse: a movement that votes for its own rulers\u2019 war is, on his ledger, a movement the ballot has already captured. The two heirs\u2019 dispute is therefore not merely about means; it is about what the 1914 vote proved about means.' },
  { kind: 'para', text: 'The Indian register prices the family\u2019s export, and the crossing is examinable clause by clause. The Preamble\u2019s word socialist arrived by the 42nd Amendment in 1976 — democratic socialism, not the vanguard\u2019s: the Constituent Assembly had debated and declined the label in 1947, preferring to build the settlement rather than declare it. The settlement\u2019s fingerprints are the mixed economy (private consumer goods beside state heavy industry), the planning machinery (the Planning Commission, 1950), the cooperative sector\u2019s pride of place in the directive principles, and the land reforms the states ran — a hybrid the variants table prices exactly: the cooperative charter and the ballot route with the regulatory state, nationalisation as an instrument, never a common-ownership charter. Know which cell each finger of the settlement falls in, and the India question becomes a census walk.' },
  { kind: 'para', text: 'The century\u2019s end re-priced both heirs. The Godesberg arc completed across European social democracy — parties of the market economy with strong public services, competing for the centre with the managerial right. The vanguard states fell between 1989 and 1991, and the planned economies they ran returned to the market with the ownership question reopened rather than settled; the parties that survived regrouped as parliamentary socialists of one kind or another. What revived was the fifth variant: cooperatives — Mondrag\u00F3n\u2019s federation in the Basque country, founded in 1956, is the standard exhibit — returned to the syllabus as market socialism\u2019s living case. The lesson\u2019s census holds across the re-pricing because the census prices charters, not regimes.' },
  { kind: 'para', text: 'The lesson\u2019s audit trail, because honesty is a house rule: every date here — 1808, 1813, 1821, 1840, 1848, 1867, 1875, 1884, 1889, 1891, 1899, 1917, 1918, 1959, 1995 — was pinned by the chapter\u2019s verify-first engine before any prose was written, and the gap arithmetic — 19 years, 5 years, 51 years, 68 years, 77 years, the 13-day calendar slip, the 4/8 = 0.5 share — is computed, not asserted. The lifespans — Marx 1818-1883, Engels 1820-1895, Saint-Simon 1760-1825, Fourier 1772-1837, Owen 1771-1858, Proudhon 1809-1865, Bernstein 1850-1932, Lenin 1870-1924 — are roster facts the engine holds to the year. Trust the machine\u2019s census first and read the prose second: that order is the whole method.' },
  { kind: 'para', text: 'The census walk closes the lesson because it is the method the papers themselves run. A universal basic income, a cooperative buyout, a one-party decree, the Preamble\u2019s own word — each is one three-question run away from a placement, and the placement predicts the coalition that will carry the line and the coalition that will fight it. Socialism is not a mood; it is a family of charters with dates and engines — 1848 the trumpet, 1867 the engine, 1899 and 1917 the fork, 1959 and 1995 the revisions — and the reader who can run ownership-route-state on the day\u2019s programme line has learned the register this book exists to teach.' },
  { kind: 'list', marker: 'roman', items: [
    'Summary line one — the trio: 1813 opens the blueprint decade; Saint-Simon\u2019s 1821 system, Fourier\u2019s 1808 passions and Owen\u2019s 1813 practice draw the destination; a census of three names carries no engine, and that is Marx\u2019s charge.',
    'Summary line two — the engine: 1848 the trumpet, 1867 the machinery — labour-power the commodity, surplus the gap, 8 − 4 = 4 — a 4/8 = 0.5 share of the day — and 1875 the Gotha two phases, from work to needs.',
    'Summary line three — the fork: Bernstein\u2019s 1899 evolution against the rupture; Erfurt 1891 to Bad Godesberg 1959, a 68-year landing; Fabians 1884, Second International 1889, Clause IV 1918 to 1995, 77 years.',
    'Summary line four — the vanguard: 1902 the party, 1917 State and Revolution and the October dated twice — 25 October Old Style, 7 November New Style, 13 days apart — democratic centralism the rule, the two heirs the result.',
    'Summary line five — the census: five variants on ownership, route, state; the compass and the table one machine; the placement follows the charter, not the label.',
  ] },
  { kind: 'terms', items: [
    { term: 'Scientific socialism', def: 'the Marxian variant\u2019s self-description: a mechanism — surplus value, class struggle, the fetters thesis — instead of the blueprint; socialism claiming to be a science of the transition.' },
    { term: 'Surplus value', def: 'the value the working day adds beyond the value of labour-power: 8 − 4 = 4 on the pinned numbers, a 4/8 = 0.5 share of the day — the family\u2019s central quantity.' },
    { term: 'Class struggle', def: 'the Manifesto\u2019s motor: the history of all hitherto existing society is the history of struggles between owning and working classes.' },
    { term: 'Historical materialism', def: 'the base — productive forces plus relations of production — determines the superstructure in the last instance, and the stage ladder runs on it.' },
    { term: 'The Gotha formula', def: 'the Critique\u2019s two-phase distribution: to each according to his work in the lower phase; From each according to his ability, to each according to his needs in the higher.' },
    { term: 'Revisionism', def: 'Bernstein\u2019s 1899 verdict that capitalism adapts and the rupture is unnecessary — the movement everything, the final aim nothing; the ballot road\u2019s charter.' },
    { term: 'Social democracy', def: 'the fork\u2019s first heir: socialism through unions, cooperatives and elections inside the parliamentary state; the Erfurt-to-Godesberg arc is its biography.' },
    { term: 'Democratic centralism', def: 'the vanguard party\u2019s rule: free discussion at the congress, iron unity of action outside it — the discipline that carried the October seizure.' },
    { term: 'The vanguard party', def: 'Lenin\u2019s 1902 instrument: professional revolutionaries carrying the theory to a class otherwise stuck at trade-union consciousness.' },
    { term: 'Market socialism', def: 'the fifth variant: cooperative ownership run through markets with the route open — Mondrag\u00F3n, founded 1956, the standard exhibit.' },
  ] },
  { kind: 'quiz', title: 'Socialism and Its Variants — five questions', items: [
    {
      q: 'The Critique of the Gotha Programme (1875) crowns the higher phase of socialism with the sentence',
      options: [
        'From each according to his work, to each according to his needs',
        'To each according to his ability, from each according to his needs',
        'The movement is everything, the final aim nothing',
        'Property is theft!',
        'From each according to his ability, to each according to his needs',
      ],
      answer: 4,
      explain: 'The higher phase widens the measure from contribution to need: the exact sentence pairs ability on the giving side with needs on the taking side (4). Option (0) mispairs the LOWER phase\u2019s rule — according to work — with need; (1) reverses the two clauses; (2) is Bernstein\u2019s 1899 slogan from the revisionist fork, not the Critique\u2019s; (3) is Proudhon\u2019s 1840 answer, written thirty-five years before Gotha and owned by a different wing of the family.',
    },
    {
      q: 'A working day is 8 hours and the wage covers the product of 4 of them. As a share of the day, the surplus — unpaid — portion is',
      options: [
        '4/8 = 0.5 — half the day, 50%',
        '4/4 = 1 — the surplus equals the whole day',
        '8/4 = 2 — the day is twice the wage',
        '4/12 — the surplus over an extended day',
        '0% — the wage covers everything the worker produces',
      ],
      answer: 0,
      explain: 'The surplus hours are 8 − 4 = 4, and as a share of the DAY that is 4/8 = 0.5, or 50% (0). Option (1) is Marx\u2019s rate of surplus value — surplus over PAID, 4/4 — a different ratio, not the day-share; (2) inverts the share the question asks for; (3) invents a 12-hour day the numbers never gave; (4) is the paid-labour illusion the whole machinery was built to dispel — the wage buys labour-power\u2019s reproduction, not the day\u2019s product.',
    },
    {
      q: 'The German party wrote a Marxist theoretical charter into practice at Erfurt in 1891 and dropped it in its own constitution at',
      options: [
        'the Gotha congress of 1875',
        'the Second International\u2019s founding of 1889',
        'Bad Godesberg in 1959 — 68 years after Erfurt',
        'Evolutionary Socialism of 1899',
        'the Labour Party\u2019s Clause IV of 1918',
      ],
      answer: 2,
      explain: 'Erfurt 1891 to Bad Godesberg 1959 is the pinned 68-year run (2): the revisionist fork landing in the party\u2019s charter — the market economy accepted, the class-struggle clause dropped. Option (0) is the merger congress whose programme Marx critiqued the same year, not the landing; (1) is the family\u2019s coordinating body, founded 5 years after the Fabians and broken in 1914; (3) is Bernstein\u2019s book — the argument, not the landing; (4) is Britain\u2019s charter line, revised in 1995 after 77 years, not the SPD\u2019s.',
    },
    {
      q: 'The October Revolution is dated 25 October Old Style and 7 November New Style 1917 because',
      options: [
        'the revolution took thirteen days to spread from Petrograd to the provinces',
        'Russia ran the Julian calendar, 13 days behind the Gregorian West',
        'the provisional government had reformed the calendar in October',
        'the Old Style counts from the February revolution of the same year',
        'the Soviet Union renamed the months after 1917',
      ],
      answer: 1,
      explain: 'The two dates are one event read on two calendars (1): Russia\u2019s Julian reckoning ran 13 days behind the Gregorian West, so 25 October Old Style lands on 7 November New Style — a calendar slip, examinable as arithmetic. Option (0) confuses the calendar gap with a spreading delay; (2) invents a reform that did not happen; (3) invents a February-anchored count the dates never use; (4) mistakes the calendar for the nomenclature — the months were not renamed.',
    },
    {
      q: 'Marx\u2019s charge of utopianism against Saint-Simon, Fourier and Owen is best read as',
      options: [
        'a dismissal of their diagnoses of industrial poverty',
        'the claim that their communities failed because workers were irrational',
        'a moral objection to the scale of their blueprints',
        'the accusation that they refused to build anything at all',
        'a mechanism verdict: the trio drew the destination but located no class and no engine',
      ],
      answer: 4,
      explain: 'The charge is technical (4): a census of three names whose diagnosis stands and whose blueprint lacks an engine — no class whose interest drives the change, no mechanism that makes it happen, only appeals to reason. Option (0) is wrong because Marx kept the diagnosis; (1) is false — Owen\u2019s whole 1813 thesis is that circumstances, not nature, make character; (2) mistakes scale for mechanism; (3) is refuted by New Lanark itself, which worked and paid.',
    },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Define surplus value in one sentence and compute it on the pinned numbers.', solution: [
        'State the definition: surplus value is the new value the working day creates beyond the value of labour-power — the wage that reproduces the worker.',
        'Compute: the day is 8 hours and the wage covers 4, so 8 − 4 = 4 surplus hours — a 4/8 = 0.5 share of the day (50%), and Marx\u2019s rate of surplus value, surplus over paid, 4/4 = 100%.',
        'Check: profit, rent and interest are downstream forms; the workshop is where the surplus is made.',
      ], answer: 'Value created minus the value of labour-power: 8 − 4 = 4 hours — a 4/8 = 0.5 share of the day, a 4/4 = 100% rate.' },
      { q: 'Define revisionism and name its charter book with its year and its gap from the Manifesto.', solution: [
        'State the definition: revisionism is Bernstein\u2019s verdict that capitalism adapts rather than collapses, so socialism should be built by reform — democracy\u2019s completion — not by rupture.',
        'Name the charter: Evolutionary Socialism, 1899 — 51 years after the Manifesto of 1848.',
        'Check: the movement is everything, the final aim nothing — the slogan prices a priority, not an abandonment.',
      ], answer: 'Capitalism adapts; build by reform — Bernstein, Evolutionary Socialism, 1899, 51 years after 1848.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Place each on the variants table: (a) a phalanstery subscribed by patrons; (b) a one-party plan nationalising the mills by decree; (c) a party charter promising a dynamic market economy with strong public services.', solution: [
        'Sort each by the three questions: ownership, route, state.',
        '(a) model community, patron route, no state design — utopian: the census of three carries no engine by definition.',
        '(b) state ownership, vanguard route, centralised one-party state — Leninist.',
        '(c) plural ownership, ballot route, parliamentary social state — social democracy at its Godesberg landing, 68 years after Erfurt.',
      ], answer: '(a) utopian; (b) Leninist; (c) social-democratic.' },
      { q: 'Compute the three gap pins on the timeline: 1848 to 1867, 1848 to 1899, 1891 to 1959.', solution: [
        'Now subtract each pair in turn.',
        '1867 − 1848 = 19 years — the trumpet to the engine.',
        '1899 − 1848 = 51 years — the Manifesto to Evolutionary Socialism.',
        '1959 − 1891 = 68 years — Erfurt to Bad Godesberg, the revisionist landing.',
      ], figures: [{ caption: 'The trumpet and the engine on one ruler: the Manifesto of 1848 to Capital of 1867, 19 years apart.', svg: pol3BSol1({ aria: 'Small ruler of the 1848 Manifesto and the 1867 Capital nineteen years apart' }) }], answer: '19 years, 51 years, 68 years.' },
      { q: 'A municipal programme lends workers\u2019 cooperatives the capital to buy the plant that employs them and leaves the rest of the market untouched. Place it and defend the placement.', solution: [
        'Ask the three questions: ownership, route, state.',
        'Ownership turns social where the programme bites — the cooperative\u2019s; the route is electoral and gradual; the state is regulatory and enabling, the market itself untouched.',
        'Hence the table prices it market socialism — the fifth variant that splits the question, off both axes of the compass.',
      ], answer: 'Market socialism: cooperative ownership through markets, route open.' },
    ] },
    { level: 'L3', questions: [
      { q: 'A mill holds the wage-basket constant and stretches the day from 8 to 10 hours; the wage still covers 4 hours of product. Compute the surplus, the unpaid share and Marx\u2019s rate, and name the lever.', solution: [
        'Compute the surplus: 10 − 4 = 6 unpaid hours.',
        'Price the share: 6/10 = 0.6 — 60% of the day unpaid; price Marx\u2019s rate: surplus over paid, 6/4 = 150%.',
        'Name the lever: absolute surplus value — the day lengthened while the wage-basket stood still.',
      ], figures: [{ caption: 'The 10-hour day recomputed at the same 4-hour wage: 6 surplus hours, a 60% unpaid share — the rate rose from 50%.', svg: pol3BSol2({ aria: 'Ten hour day split into four paid and six surplus hours with sixty percent unpaid share' }) }], answer: '6 surplus hours; 6/10 = 60% share; 6/4 = 150% rate — absolute surplus value.' },
      { q: 'Productivity gains cheapen subsistence until the 8-hour wage covers only 3 hours of product. Compute and name the lever, and say which lever the factory acts answer.', solution: [
        'Compute: 8 − 3 = 5 surplus hours; share 5/8 = 0.625, that is 62.5%; rate 5/3, about 167%.',
        'Name the lever: relative surplus value — the day held, the wage-basket cheapened.',
        'The factory acts cap the DAY — the first lever\u2019s target; a basket cheapened through the whole economy\u2019s productivity needs unions and the social state instead.',
      ], answer: '5 surplus hours; 5/8 = 62.5% share; 5/3, about 167% rate — relative surplus value.' },
      { q: 'A party\u2019s draft programme says every worker is to receive the full product of his or her labour, with no deduction. Price the draft against the Critique of the Gotha Programme.', solution: [
        'Rule by the Critique\u2019s census: it counts two phases, and even the lower one — fresh from capitalism — already makes deductions.',
        'Name the deductions: replacement of the means of production used up, reserve funds, administration, schools and health, funds for those unable to work — the full product is never distributable as such.',
        'Hence the draft confuses the labour of the individual with the labour of society: the lower phase pays according to work after deductions, and only the higher phase crowns the formula with needs.',
      ], answer: 'The draft fails on the deductions: even the lower phase pays according to work after social deductions; the full product is a category error.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Reconstruct Bernstein\u2019s case against Marx\u2019s rupture in three moves and give the date pair the case stands on.', solution: [
        'State Marx\u2019s script: the relations become fetters on the forces, the breakdown arrives, the class takes the engine — rupture.',
        'Observe Bernstein\u2019s ledger: cartels manage the crises, credit stretches them, the middle strata grow, the franchise widens — 1899 prices the evidence, 51 years after 1848.',
        'Conclude: the movement is everything, the final aim nothing — the reforms are the socialism, and the Erfurt-to-Godesberg arc of 1891 to 1959 is the case landing in charter.',
      ], answer: 'No collapse, no rupture needed: Evolutionary Socialism, 1899 — 51 years on — landing 68 years after Erfurt.' },
      { q: 'Clause IV exists in two texts. State what each promises and compute the years between.', solution: [
        'Take text one, 1918: common ownership of the means of production, drafted by Webb into Labour\u2019s new constitution — the family\u2019s charter language inside a party\u2019s constitution.',
        'Take text two, 1995: a dynamic market economy with strong public services — the Godesberg arc written into Britain\u2019s charter.',
        'Compute: 1995 − 1918 = 77 years — the longest revision in the family\u2019s literature, measured from public ownership to the market itself.',
      ], figures: [{ caption: 'Clause IV on one line: written 1918, revised 1995 — 77 years between the two texts.', svg: pol3BSol3({ aria: 'Clause IV line from 1918 written to 1995 revised seventy seven years apart' }) }], answer: '1918 common ownership; 1995 the market economy; 77 years between the texts.' },
      { q: 'What does Bad Godesberg mean on this lesson\u2019s census — and why is it revisionism landing rather than revisionism beginning?', solution: [
        'Read the 1959 text: the class-struggle charter dropped, the market economy accepted, the social state re-committed — the census\u2019s three questions answered at charter level.',
        'Price the beginning: the practice was revisionist from Erfurt 1891 — ballots, unions, the incremental demands bolted to the Marxist theory part.',
        'Hence Godesberg is the landing: 1959 − 1891 = 68 years of holding the tension before the charter caught up with the practice.',
      ], answer: 'Revisionism landing: the 1959 charter wrote the 1891 practice into the constitution, 68 years on.' },
    ] },
    { level: 'L5', questions: [
      { q: 'A parliament passes a media law that licenses newspapers to a state board. Read the law on the base/superstructure diagram: which side does it harden, and what does the reading predict?', solution: [
        'Place the law: licensing belongs to the superstructure\u2019s political-legal forms; the base question — who owns the presses, the paper and the distribution — is what the law hardens or loosens.',
        'Read the direction: a licensing board concentrates command of publicity, reinforcing the relations of production — the feedback arrow working downward, the superstructure reinforcing the base.',
        'Predict: on the Marxian ledger the law is class rule\u2019s machinery; on the liberal ledger it is a speech question — the two readings disagree exactly because the diagram puts ownership under law, not beside it.',
      ], answer: 'A superstructure move hardening base command of publicity: Marxian machinery, liberal speech question — the diagram decides the reading.' },
      { q: 'Do the calendar arithmetic the exam asks: the revolution is dated 25 October Old Style and 7 November New Style. Show the 13-day slip and say which date the West\u2019s anniversary keeps.', solution: [
        'Compute the slip: October has 31 days, so 31 − 25 = 6 days remain in October; 6 + 7 = 13 days from 25 October to 7 November.',
        'State the cause: Russia ran the Julian calendar, thirteen days behind the Gregorian West, until 1918 — one event, two dates.',
        'Check: the West\u2019s anniversary keeps the New Style date, 7 November; 25 October is the same day on Russia\u2019s calendar.',
      ], answer: '31 − 25 = 6; 6 + 7 = 13 days — one event, two calendars; the West keeps 7 November.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a market-socialism hybrid for one industry: fix ownership, route and state, and defend the design against both the Leninist and the social-democratic objection.', solution: [
        'Design: a machine-parts sector of worker cooperatives owning their plants, a public development bank lending the capital, the state regulating safety and competition but not planning output — ownership social at firm level, allocation by market, route by charter and election.',
        'Answer the Leninist objection: firm-level social ownership leaves capital markets standing, so the class relation survives between firms — the vanguard answer is planning, and the design prices that cost as one the century\u2019s ledger already paid.',
        'Answer the social-democratic objection: cooperative capital is thin and risk-averse, so the design needs the public bank and the directive-style support — the ballot road\u2019s machinery is what makes the fifth variant viable at all.',
        'Hence the hybrid\u2019s honest census: market socialism with social-democratic scaffolding — off both axes of the compass, and saying so.',
      ], answer: 'Cooperative ownership, market allocation, charter route, public bank: market socialism carrying social-democratic scaffolding.' },
      { q: 'Price the utopian/scientific distinction\u2019s fairness: what does the Marxian charge legitimately price, and what does it unfairly refuse?', solution: [
        'Price the legitimate half: the trio had no mechanism — no class interest and no process that turns a model village into a system — and Owen\u2019s New Harmony priced that truth in its own failure: a model inside a market society either spreads or starves.',
        'Price the unfair half: the charge refuses what the trio KNEW — the attractive life (Fourier), character made by circumstances (Owen\u2019s 1813), the producers\u2019 administration (Saint-Simon\u2019s 1821) — knowledge the scientific wing itself re-uses.',
        'Together: the distinction is fair as bookkeeping — destination versus mechanism — and unfair as history, because the blueprint decade built the vocabulary the engine ran on; a full answer keeps both halves.',
      ], answer: 'Fair on mechanism, unfair on inheritance: the trio lacked the engine but built the vocabulary the engine ran on.' },
    ] },
  ] },
]

export const lessonPol3B: Lesson = {
  id: 'pol-socialism-and-its-variants',
  number: '3.2',
  title: 'Socialism and Its Variants',
  concepts: [
    'utopian socialism',
    'scientific socialism',
    'surplus value',
    'class struggle',
    'revisionism',
    'social democracy',
    'democratic centralism',
    'the Gotha formula',
  ],
  objectives: [
    'reconstruct the socialist lineage from the 1813 blueprint decade to the 1917 rupture and the 1959/1995 revisions',
    'derive surplus value from the labour theory of value and compute the rate on fresh numbers',
    'state the Gotha two-phase formula and price the distance between the Manifesto and Capital',
    'run the revisionist fork: Bernstein against rupture, Erfurt to Bad Godesberg, Clause IV 1918 to 1995',
    'classify any programme line by the five-variant table of ownership, route and state',
  ],
  prerequisites: ['pol-equality-social-justice', 'pol-state-and-sovereignty'],
  sources: ['pol-ch03-ground'],
  blocks: pol3BBlocks,
}
