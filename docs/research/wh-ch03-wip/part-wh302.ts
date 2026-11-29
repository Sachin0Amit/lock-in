import type { Lesson } from '../../../src/data/library/types'

const c32 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f32 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3BTxt = (x: number, y: number, s: string, size = 13, color = c32.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f32}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3BLine = (x1: number, y1: number, x2: number, y2: number, color = c32.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh3BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh3BDot = (x: number, y: number, color = c32.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh3BArrow = (x1: number, y1: number, x2: number, y2: number, color = c32.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh3B figure functions — body figures F1..F4, solution figures F5..F7 */

const wh3BF1 = (): string => {
  const fx = (yr: number): number => 60 + ((yr - 1340) / 590) * 540
  const b: string[] = []
  b.push(wh3BTxt(127, 22, 'Forbidden City built 1406–1420', 12, c32.ink))
  b.push(wh3BTxt(127, 38, '14 years of building', 11, c32.tealInk))
  b.push(wh3BLine(127, 44, 114, 92, c32.tealInk, 1.4))
  b.push(wh3BTxt(338, 22, 'April 1644 pivot', 12, c32.red))
  b.push(wh3BTxt(338, 52, 'Li Zicheng takes Beijing; the Qing claim the Mandate', 11, c32.red))
  b.push(wh3BLine(338, 58, 338, 92, c32.red, 1.6))
  b.push(wh3BBox(fx(1368), 96, fx(1644) - fx(1368), 30, c32.teal, c32.tealInk, 6))
  b.push(wh3BTxt((fx(1368) + fx(1644)) / 2, 115, 'MING 1368–1644', 12, c32.white))
  b.push(wh3BBox(fx(1644), 96, fx(1912) - fx(1644), 30, c32.green, c32.ink, 6))
  b.push(wh3BTxt((fx(1644) + fx(1912)) / 2, 115, 'QING 1644–1912', 12, c32.white))
  b.push(wh3BLine(60, 134, 600, 134, c32.ink, 2.4))
  for (const yr of [1368, 1644, 1912]) {
    b.push(wh3BLine(fx(yr), 134, fx(yr), 140, c32.ink, 1.6))
    b.push(wh3BTxt(fx(yr), 152, String(yr), 11.5, c32.ink))
  }
  b.push(wh3BBox(fx(1405), 158, fx(1433) - fx(1405), 18, c32.amber, c32.orange, 5))
  b.push(wh3BLine(fx(1433) + 2, 167, fx(1433) + 9, 167, c32.orange, 1.4))
  b.push(wh3BTxt(fx(1405) + 36, 171, 'Zheng He’s seven voyages 1405–1433 = 28 years', 11.5, c32.orange, 'start'))
  b.push(wh3BLine(fx(1420), 182, fx(1420), 196, c32.mid, 1.4))
  b.push(wh3BLine(fx(1644), 182, fx(1644), 196, c32.mid, 1.4))
  b.push(wh3BLine(fx(1420), 196, fx(1644), 196, c32.mid, 1.6))
  b.push(wh3BTxt((fx(1420) + fx(1644)) / 2, 210, 'Ming seat 1420–1644 = 224 years', 12, c32.mid))
  b.push(wh3BLine(fx(1368), 228, fx(1644), 228, c32.ink, 1.6))
  b.push(wh3BDot(fx(1368), 228, c32.ink, 3)); b.push(wh3BDot(fx(1644), 228, c32.ink, 3))
  b.push(wh3BTxt((fx(1368) + fx(1644)) / 2, 222, 'Ming = 276 years', 12, c32.ink))
  b.push(wh3BLine(fx(1644), 228, fx(1912), 228, c32.ink, 1.6))
  b.push(wh3BDot(fx(1912), 228, c32.ink, 3))
  b.push(wh3BTxt((fx(1644) + fx(1912)) / 2, 222, 'Qing = 268 years', 12, c32.ink))
  b.push(wh3BLine(fx(1368), 252, fx(1912), 252, c32.amber, 1.6))
  b.push(wh3BDot(fx(1368), 252, c32.amber, 3)); b.push(wh3BDot(fx(1912), 252, c32.amber, 3))
  b.push(wh3BTxt((fx(1368) + fx(1912)) / 2, 246, 'Ming + Qing = 276 + 268 = 544 years', 12, c32.amber))
  return wh3BSvg(640, 264, 'mingqing-timeline: the Ming 1368 to 1644 and the Qing 1644 to 1912, with the 1644 pivot, the seven voyages band and 276 plus 268 equals 544 years', b)
}

const wh3BF2 = (): string => {
  const b: string[] = []
  b.push(`<rect x="20" y="20" width="600" height="260" rx="10" fill="${c32.paper}" stroke="${c32.faint}" stroke-width="2"/>`)
  b.push(`<polyline points="120,74 150,120 230,150 300,110 380,150 470,120 560,88" fill="none" stroke="${c32.teal}" stroke-width="3"/>`)
  b.push(wh3BLine(540, 78, 160, 64, c32.mid, 2, '6 5'))
  b.push(wh3BDot(160, 64, c32.mid, 3.5))
  b.push(wh3BTxt(350, 52, 'the homeward legs', 11, c32.mid))
  b.push(wh3BBox(40, 30, 150, 34, c32.panel, c32.ink, 6))
  b.push(wh3BTxt(115, 51, 'Beijing — the court', 12, c32.ink))
  b.push(wh3BDot(120, 74, c32.ink, 5))
  b.push(wh3BTxt(30, 90, 'the yards, 1403 to 1405', 11, c32.ink, 'start'))
  b.push(wh3BDot(230, 150, c32.amber, 5))
  b.push(wh3BTxt(230, 172, 'Southeast Asia', 11, c32.ink))
  b.push(wh3BDot(300, 110, c32.amber, 5))
  b.push(wh3BTxt(300, 100, 'Calicut, India', 11, c32.ink))
  b.push(wh3BDot(380, 150, c32.amber, 5))
  b.push(wh3BTxt(380, 172, 'Hormuz, Arabia', 11, c32.ink))
  b.push(wh3BDot(470, 120, c32.amber, 5))
  b.push(wh3BTxt(470, 140, 'the African coast', 11, c32.ink))
  b.push(wh3BDot(560, 88, c32.amber, 5))
  b.push(wh3BBox(440, 26, 180, 40, c32.panel, c32.amber, 6))
  b.push(wh3BTxt(530, 44, 'first sailing 1405', 12, c32.amber))
  b.push(wh3BTxt(530, 58, 'last return 1433', 11.5, c32.amber))
  b.push(wh3BTxt(30, 302, 'ordered 1403 → first sailing 1405 = 2 years to fit out', 11.5, c32.ink, 'start'))
  b.push(wh3BTxt(610, 302, 'seven voyages = 28 years', 11.5, c32.amber, 'end'))
  return wh3BSvg(640, 314, 'treasure voyage route: from the yards to Southeast Asia, India, Arabia and the African coast, with the order in 1403 and seven voyages over 28 years', b)
}

const wh3BF3 = (): string => {
  const b: string[] = []
  b.push(`<circle cx="320" cy="158" r="150" fill="none" stroke="${c32.mid}" stroke-width="1.4" stroke-dasharray="5 6"/>`)
  b.push(`<circle cx="320" cy="158" r="64" fill="${c32.panel}" stroke="${c32.ink}" stroke-width="2.5"/>`)
  b.push(wh3BTxt(320, 150, 'The emperor', 13.5, c32.ink))
  b.push(wh3BTxt(320, 172, 'of the order', 11, c32.tealInk))
  b.push(wh3BArrow(180, 92, 268, 124, c32.amber, 2.2))
  b.push(wh3BTxt(196, 98, 'tribute in', 11, c32.amber, 'start'))
  b.push(wh3BArrow(180, 228, 268, 192, c32.tealInk, 2.2))
  b.push(wh3BTxt(250, 246, 'kowtow in', 11, c32.tealInk, 'start'))
  b.push(wh3BArrow(372, 124, 452, 92, c32.green, 2.2))
  b.push(wh3BTxt(398, 80, 'titles out', 11, c32.green, 'end'))
  b.push(wh3BArrow(372, 196, 452, 228, c32.orange, 2.2))
  b.push(wh3BTxt(458, 246, 'gifts out', 11, c32.orange, 'start'))
  b.push(wh3BBox(70, 40, 168, 46, c32.paper, c32.tealInk))
  b.push(wh3BTxt(154, 58, 'Envoy missions arrive', 12, c32.ink))
  b.push(wh3BTxt(154, 76, 'by land and by sea', 11, c32.tealInk))
  b.push(wh3BBox(402, 40, 168, 46, c32.paper, c32.green))
  b.push(wh3BTxt(486, 58, 'Enfeoffment conferred', 12, c32.ink))
  b.push(wh3BTxt(486, 76, 'rank from the throne', 11, c32.green))
  b.push(wh3BBox(70, 240, 168, 46, c32.paper, c32.ink))
  b.push(wh3BTxt(154, 258, 'The rites performed', 12, c32.ink))
  b.push(wh3BTxt(154, 276, 'kowtow at the capital', 11, c32.tealInk))
  b.push(wh3BBox(402, 240, 168, 46, c32.paper, c32.orange))
  b.push(wh3BTxt(486, 258, 'Gifts flow out', 12, c32.ink))
  b.push(wh3BTxt(486, 276, 'silk, coin, porcelain', 11, c32.orange))
  b.push(wh3BTxt(320, 322, 'A hierarchy priced in ritual: what circulates is legitimacy and honour,', 11.5, c32.amber))
  b.push(wh3BTxt(320, 338, 'settled by the rites — an order around the emperor, not a market.', 11.5, c32.amber))
  return wh3BSvg(640, 350, 'tribute-ring: the tribute system drawn as a ring around the emperor with tribute in, kowtow in, titles out and gifts out', b)
}

const wh3BF4 = (): string => {
  const b: string[] = []
  b.push(wh3BBox(30, 28, 190, 110, c32.panel, c32.amber))
  b.push(wh3BTxt(125, 50, 'The bagu wen skeleton', 12.5, c32.amber))
  b.push(wh3BTxt(125, 72, '1 break open · 2 carry on', 11, c32.ink))
  b.push(wh3BTxt(125, 88, '3 open discourse · 4 enter', 11, c32.ink))
  b.push(wh3BTxt(125, 104, '5–8 the four paired legs', 11, c32.ink))
  b.push(wh3BTxt(125, 122, 'near 700 characters', 11, c32.tealInk))
  b.push(wh3BLine(220, 88, 340, 150, c32.tealInk, 1.4, '5 5'))
  b.push(wh3BBox(30, 246, 150, 44, c32.paper, c32.ink))
  b.push(wh3BTxt(105, 264, 'County — shengyuan', 12, c32.ink))
  b.push(wh3BTxt(105, 282, 'the first gate', 11, c32.ink))
  b.push(wh3BArrow(182, 252, 202, 234, c32.ink, 2))
  b.push(wh3BBox(185, 188, 150, 44, c32.paper, c32.tealInk))
  b.push(wh3BTxt(260, 206, 'Province — juren', 12, c32.ink))
  b.push(wh3BTxt(260, 224, 'the provincial pass', 11, c32.tealInk))
  b.push(wh3BArrow(335, 194, 358, 172, c32.tealInk, 2))
  b.push(wh3BBox(340, 130, 150, 44, c32.paper, c32.mid))
  b.push(wh3BTxt(415, 148, 'Capital — gongshi', 12, c32.ink))
  b.push(wh3BTxt(415, 166, 'the capital pass', 11, c32.mid))
  b.push(wh3BArrow(492, 148, 505, 118, c32.mid, 2))
  b.push(wh3BBox(476, 72, 150, 44, c32.panel, c32.amber))
  b.push(wh3BTxt(551, 90, 'Palace — jinshi', 12, c32.amber))
  b.push(wh3BTxt(551, 108, 'the emperor’s list', 11, c32.amber))
  b.push(wh3BTxt(620, 50, 'the palace gate crowns the ladder', 11.5, c32.tealInk, 'end'))
  b.push(wh3BTxt(320, 312, 'One ladder, one canon: Confucian orthodoxy decided who could serve the state.', 12, c32.amber))
  return wh3BSvg(640, 324, 'exam-ladder: the four gates from county to palace with the bagu wen skeleton inset, its eight sections near 700 characters', b)
}

const wh3BF5 = (): string => {
  const b: string[] = []
  b.push(wh3BTxt(100, 100, '+', 14, c32.ink))
  b.push(wh3BBox(118, 52, 254, 36, c32.teal, c32.tealInk, 6))
  b.push(wh3BTxt(245, 74, 'Ming 1368–1644', 12.5, c32.white))
  b.push(wh3BTxt(380, 74, '276 years', 12.5, c32.ink, 'start'))
  b.push(wh3BBox(118, 104, 246.6, 36, c32.green, c32.ink, 6))
  b.push(wh3BTxt(241, 126, 'Qing 1644–1912', 12.5, c32.white))
  b.push(wh3BTxt(372, 126, '268 years', 12.5, c32.ink, 'start'))
  b.push(wh3BTxt(100, 182, '=', 14, c32.ink))
  b.push(wh3BBox(118, 158, 500.5, 36, c32.panel, c32.amber, 6))
  b.push(wh3BTxt(368, 180, 'Ming + Qing together = 544 years', 12.5, c32.ink))
  b.push(wh3BTxt(320, 222, 'true to scale: 268 sits beside 276, and 544 crowns both', 12, c32.amber))
  return wh3BSvg(640, 236, 'dynasty span chart drawn true to scale: the Ming bar of 276 years, the Qing bar of 268 years, and the combined 544 year bar', b)
}

const wh3BF6 = (): string => {
  const fx = (yr: number): number => 70 + (yr - 1400) * 11.8
  const b: string[] = []
  b.push(wh3BLine(60, 150, 590, 150, c32.ink, 2.4))
  for (const yr of [1400, 1405, 1410, 1420, 1430, 1433]) {
    const hot = yr === 1405 || yr === 1433
    b.push(wh3BLine(fx(yr), 150, fx(yr), 156, hot ? c32.amber : c32.ink, 1.4))
    b.push(wh3BTxt(fx(yr), 172, String(yr), hot ? 12.5 : 11.5, hot ? c32.amber : c32.ink))
  }
  b.push(wh3BDot(129, 110, c32.amber, 4)); b.push(wh3BDot(fx(1433), 110, c32.amber, 4))
  b.push(wh3BLine(129, 110, fx(1433), 110, c32.amber, 2))
  b.push(wh3BTxt(294, 96, 'seven voyages: 1405 → 1433 = 28 years', 12, c32.amber))
  b.push(wh3BLine(fx(1403), 60, fx(1403), 150, c32.ink, 1.4, '4 4'))
  b.push(wh3BDot(fx(1403), 150, c32.ink, 5))
  b.push(wh3BTxt(fx(1403), 48, 'fleet ordered 1403', 11, c32.ink))
  b.push(wh3BArrow(fx(1403), 122, fx(1405), 122, c32.orange, 2))
  b.push(wh3BTxt(135, 138, '2 years to fit out', 11, c32.orange, 'start'))
  b.push(wh3BBox(fx(1402), 190, fx(1424) - fx(1402), 16, c32.faint, c32.tealInk, 4))
  b.push(wh3BTxt(360, 202, 'six of the seven under Yongle 1402–1424', 11, c32.tealInk, 'start'))
  return wh3BSvg(640, 222, 'voyage window drawn to scale: the order in 1403, two years to fit out, then seven voyages from 1405 to 1433, six of them under Yongle', b)
}

const wh3BF7 = (): string => {
  const b: string[] = []
  b.push(wh3BLine(60, 230, 580, 230, c32.ink, 2.4))
  b.push(wh3BBox(120, 218.1, 90, 11.9, c32.amber, c32.orange, 4))
  b.push(wh3BTxt(165, 194, 'build', 11.5, c32.ink))
  b.push(wh3BTxt(165, 210, '14 years', 12.5, c32.orange))
  b.push(wh3BTxt(165, 252, '1406–1420', 11.5, c32.ink))
  b.push(wh3BBox(300, 39.6, 90, 190.4, c32.teal, c32.tealInk, 4))
  b.push(wh3BTxt(345, 60, '224 years', 12.5, c32.white))
  b.push(wh3BTxt(345, 80, 'Ming seat', 11.5, c32.white))
  b.push(wh3BTxt(345, 252, '1420–1644', 11.5, c32.ink))
  b.push(wh3BTxt(452, 118, '224 = 16 × 14', 12.5, c32.amber, 'start'))
  b.push(wh3BTxt(452, 138, 'the city served as seat', 11, c32.ink, 'start'))
  b.push(wh3BTxt(452, 156, 'sixteen times longer', 11, c32.ink, 'start'))
  b.push(wh3BTxt(452, 174, 'than its building', 11, c32.ink, 'start'))
  b.push(wh3BDot(120, 230, c32.ink, 4)); b.push(wh3BDot(300, 230, c32.ink, 4))
  b.push(wh3BTxt(320, 274, '14 to build; 224 to seat; 24 emperors in all.', 12, c32.amber))
  return wh3BSvg(640, 286, 'Forbidden City seat panel: a 14 year build bar beside a 224 year Ming seat bar, sixteen times longer, with 24 emperors in all', b)
}

export const lessonWh302: Lesson = {
  id: 'wh-ming-qing-tribute-world',
  number: '3.2',
  title: 'Ming-Qing China and the Tribute World',
  concepts: [
    'the Ming dynasty',
    'the Qing dynasty',
    'the tribute system',
    'Zheng He',
    'the Yongle Emperor',
    'the Forbidden City',
    'the imperial examination',
    'the eight-legged essay',
    'the Mandate of Heaven',
  ],
  objectives: [
    'Narrate the Ming restoration of 1368 and read the dynasty timeline through the April 1644 pivot',
    'Recount Zheng He’s seven voyages (1405–1433 = 28 years) and explain why the court stopped them',
    'Explain the tribute system as a diplomatic order — missions, kowtow, enfeoffment, gifts — not merely a trade scheme',
    'Describe the examination ladder from county to palace and the eight-legged bagu wen form of about 700 characters',
    'Do the CE-span arithmetic of the period: 276, 268, 544, 28, 2, 22, 14 and 224 years',
    'Read the 1644 pivot as a change of dynasty inside a continuing state and social order',
  ],
  prerequisites: ['wh-gunpowder-empires'],
  sources: ['wh-web-mingqing', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The empire that chose order' },
    { kind: 'para', text: 'In the era of the gunpowder empires, while sultans and shahs were carving their realms out of cavalry charges, the largest land empire on earth was restoring itself on the other side of the world. In 1368 a former monk and rebel leader expelled the Mongol Yuan dynasty from China and proclaimed the Ming. The state he founded would run, with one violent interruption, for the next five and a half centuries: the Ming from 1368 to 1644, the Qing from 1644 to 1912. Measure the two spans now, because every page of this lesson leans on them: 1644 − 1368 = 276 years of Ming, and 1912 − 1644 = 268 years of Qing, so the two dynasties together cover 276 + 268 = 544 years — more than half a millennium in which the same capital city, the same written classical language, the same examination ladder and the same ritual vocabulary of rule kept a civilisation-sized state coherent.' },
    { kind: 'para', text: 'The chapter’s question is not how big this state was but what it did with its strength. Around the year 1400 the Ming was, by most measures that mattered — population, tax capacity, administrative depth, naval reach — the most powerful polity on the planet. Its fleets could sail to the African coast; its armies could hold the steppe frontier; its bureaucracy could move grain across a continent. And yet after 1433 the treasure fleets stopped sailing, the state stopped reaching across the ocean, and the strongest power of its age chose to organise its neighbourhood through tribute rather than to conquer it. That choice — order over conquest, ritual priced above soldiers — is the thread of this lesson, and by the end you should be able to argue about it with evidence.' },
    { kind: 'para', text: 'The arithmetic spine of the lesson is a set of small, checkable numbers. The Ming dynasty lasted 1368 to 1644: 276 years. The Qing lasted 1644 to 1912: 268 years. Together they cover 544 years. Inside the Ming’s 276 sits the reign of the Yongle Emperor, 1402 to 1424 — 22 years — which ordered the treasure fleet in 1403 and saw it first sail in 1405, a gap of just 2 years. The voyages ran from 1405 to 1433: 28 years of ocean. The Forbidden City was built from 1406 to 1420 — 14 years — and then served as the Ming seat from 1420 to 1644: 224 years. These numbers are pinned, and the quiz and exercises will make you compute every one of them.' },
    { kind: 'para', text: 'The lesson walks one long argument in five moves. First, the Ming restoration: how a native dynasty rebuilt rule on the Mandate of Heaven and raised a capital whose palace would outlive the dynasty that built it. Second, Zheng He’s treasure fleet: the greatest projection of sea power of its century, and the deliberate decision to bring it home. Third, the tribute world: the diplomatic order the fleet and the frontier served, an order of missions, kowtow, enfeoffment and gifts rather than provinces and garrisons. Fourth, the examination state: the civil-service ladder and the eight-legged essay that reproduced the governing class for five centuries. Fifth, the pivot of 1644, when conquest changed the dynasty but preserved the order — and when 24 emperors of two dynasties ended up ruling from the same halls.' },
    { kind: 'heading', text: 'The Ming restoration' },
    { kind: 'callout', tone: 'definition', title: 'The Mandate of Heaven', text: 'The Mandate of Heaven is the Chinese doctrine of legitimate rule: heaven authorises a virtuous ruler to govern, and withdraws that authorisation when a dynasty misgoverns. It does two jobs at once. It explains success — a founder who wins is by that very fact shown to hold the Mandate — and it licenses replacement, because a dynasty that loses order, or is overcome, has demonstrably lost heaven’s favour. The doctrine made dynastic change thinkable without treating it as mere usurpation: the 1644 transfer from Ming to Qing was argued, by the Qing themselves, as the Mandate passing to a worthier claimant.' },
    { kind: 'para', text: 'The Ming dynasty was founded in 1368 by Zhu Yuanzhang, a man of the poorest origins of any major founder in this period — orphaned, a monastery dependent, a rebel commander — who took the reign title Hongwu, “vast martial power”. What he founded was a restoration: after barely a century of Mongol Yuan rule, the Ming claimed to be restoring native Chinese government, and they did it through institutions rather than slogans. A network of local registers tied every household to its tax and service obligations; land was surveyed; the classics were made the official content of office; and the imperial examination, inherited from earlier dynasties, was rebuilt into the standard road into the civil service. The restoration was conservative in form and radical in capacity: it took the machinery of a universal empire and ran it harder than it had ever been run.' },
    { kind: 'para', text: 'The second founder mattered more to this lesson. Zhu Di, the Prince of Yan, took the throne in 1402 by force — a civil war against his own nephew — and reigned as the Yongle Emperor, “perpetual joy”, from 1402 to 1424: a reign of just 22 years that reshaped the state. Yongle moved the effective capital north to Beijing, close to the steppe frontier he personally campaigned against; he commissioned the treasure fleet in 1403; he rebuilt the Grand Canal to move grain to his new capital; and he ordered a palace. His reign dates are worth memorising because they compress the whole story: 1402 usurpation, 1403 fleet order, 1405 first sailing, 1406 palace begun, 1424 reign ends. Six of the seven treasure voyages sailed under his reign.' },
    { kind: 'para', text: 'The palace was the Forbidden City, built on Beijing’s central axis between 1406 and 1420 — 14 years from foundation to completion, an astonishing pace for the largest palace complex on earth, achieved by mobilising labour and materials on a scale the state alone could command. From 1420 the Ming court sat in its new halls, and it sat there until the dynasty fell: the Ming seat ran 1420 to 1644, which is 224 years — sixteen times the build time, a proportion worth holding onto. Across the Ming and Qing together, the same palace housed 24 emperors. When people call the Forbidden City the political centre of late imperial China, the numbers are the proof: it was not one dynasty’s residence but the continuous seat of two.' },
    { kind: 'para', text: 'Figure 1 lays the whole period out on one axis, and the way to read it is to read it against the numbers. The Ming band (1368–1644) and the Qing band (1644–1912) are drawn true to scale, so you can see at a glance that the two dynasties were nearly equal in length and that the 1644 pivot falls almost exactly at the midpoint of the combined 544 years. Above the axis sit the Yongle-era events: the fleet order of 1403, the Forbidden City build of 1406–1420. Below the axis, the amber block marks the seven voyages compressed into their 28-year window, and the bracket marks the 224-year Ming seat in Beijing. Every number on this figure is one you will compute again in the exercises.' },
    { kind: 'figure', caption: 'Figure 1. The Ming-Qing timeline, true to scale. Ming 1368–1644 = 276 years; Qing 1644–1912 = 268 years; together 544. The April 1644 pivot — Li Zicheng takes Beijing and the Qing claim the Mandate — splits the combined span almost exactly in half. The voyages band (1405–1433 = 28 years) and the Ming seat bracket (1420–1644 = 224 years) show how much of the story clusters inside the first Ming century.', svg: wh3BF1() },
    { kind: 'para', text: 'What the timeline quietly proves is continuity of a particular kind. Dynasties rose and fell; the institutions between them barely moved. The Qing would conquer the Ming in 1644 and then govern with the Ming’s own tools — the same examination, the same boards and ministries, the same tribute protocol, the same palace. That is why this lesson treats the two dynasties as one system with two management changes rather than two separate stories. The 544-year combined span is not just arithmetic; it is the duration of an order, and the order had parts that outlasted every conquest.' },
    { kind: 'para', text: 'One caution before we sail. The restoration was not peaceful in its origins — the Yongle Emperor’s throne came through a civil war — and it was not gentle in its reach: the early Ming campaigned hard on the northern frontier and intervened in Korea and Vietnam. What made the Ming exceptional was not softness but range: the same state could garrison the steppe edge, rebuild a canal, launch a fleet of ocean-going treasure ships, and examine half a million candidates — in the same two decades. Keep that range in mind when you weigh the court’s later choice between sea and land.' },
    { kind: 'heading', text: 'Zheng He’s treasure fleet' },
    { kind: 'para', text: 'In 1403 the Yongle Emperor ordered an ocean fleet built. In 1405 it sailed — a gap of just 2 years between order and first departure, which tells you what the Ming state could do when it decided to. Between 1405 and 1433 the fleet made seven voyages: 1433 − 1405 = 28 years of expeditions, six of them under Yongle himself (whose reign, remember, lasted only 22 years — the fleet was that reign’s personal instrument). The commander was Zheng He, a Muslim eunuch admiral of the imperial household, and the ships — the great “treasure ships” at the head of scores of support vessels — were the largest ocean-going craft of their day. This was state theatre, state diplomacy and state logistics fused into a single instrument.' },
    { kind: 'para', text: 'The reach of the voyages is the second pinned fact. The fleet called at Southeast Asia, crossed the Indian Ocean to India, reached Arabia, and touched the African coast. Figure 2 sketches the route as a chain of landfalls: out from the yards and ports, down the Southeast Asian coast, across to India and the Persian Gulf mouth, and down to Africa. At each stop the pattern was the same in kind if not in size: announce the emperor, exchange gifts, escort envoys, take on provisions, and bring local rulers into the tribute orbit — sometimes returning with them to Beijing to perform the rites before the throne. The treasure in “treasure fleet” was cargo in both directions: silk, coin and porcelain going out; exotic goods, animals, envoys and prestige coming back.' },
    { kind: 'para', text: 'Note what the fleet did not do. It did not conquer ports, install colonies or garrison the ocean. Where the Portuguese would appear in the same waters a century later and start seizing the choke points, Zheng He’s squadrons fought when they had to — pirates, and one hostile port — but their normal weapon was size: a fleet so large, and gifts so rich, that submission was cheaper than resistance. The voyages were gunpowder-age power projection without conquest, which is exactly why they matter to the chapter’s argument. The strongest navy of its century was used to build an order, not an empire.' },
    { kind: 'figure', caption: 'Figure 2. The treasure voyages as a route. The fleet was ordered in 1403 and first sailed in 1405 — 2 years to fit out — then made seven voyages between 1405 and 1433 = 28 years, reaching Southeast Asia, India, Arabia and the African coast, with homeward legs escorting envoys to the Ming court.', svg: wh3BF2() },
    { kind: 'para', text: 'Then, after 1433, the voyages simply stop. No fleet like it sails again for the rest of the dynasty. The stop was a court decision, not a shipwreck or a defeat, and the standard explanation is the fiscal-military one: the Ming state faced an expensive, permanent land problem on its northern frontier — the steppe — and a bureaucracy that never stopped costing money. Ocean expeditions returned prestige and envoy-goods, but they drained the treasury and the granaries that the frontier armies needed. So the court redirected its strength to the land frontiers and let the ocean instrument lapse. Read the stop as a budget decision about which frontier mattered more, made by a state rich enough to have had a choice at all.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Ships and yards — the fixed capital: the treasure ships and their escort fleet, built in 2 years to the emperor’s order, needing state docks, timber and permanent shipyards to keep seaworthy.',
      '(ii) Crews and provisions — the running cost: tens of thousands of men at sea per expedition, fed from state granaries, salaried through the military system, timed to the monsoon calendar.',
      '(iii) Tribute cargo and gifts — the political freight: silk, coin and porcelain outbound as imperial gifts; envoy tribute, prestige goods and animals inbound; the whole circuit priced in legitimacy rather than profit.',
    ] },
    { kind: 'example', title: 'Costing a treasure voyage', steps: [
      'Sol. Treat one voyage as a ledger with three columns — what the state pays, what the state carries, what the state receives — and watch where the balance lands.',
      'Now, the pay side: the fleet ordered in 1403 took 2 years to fit out, so the capital cost (ships, yards, refits) came before any sailing; the running cost (crews, grain, guards, interpreters) recurred for all 28 years of the voyaging window.',
      'Then, the cargo side: outbound the ships carried imperial gifts — silk, coin, porcelain — goods produced by the state’s own industries and given away, not sold.',
      'So, the receive side was measured in allegiance, not bullion: rulers sent tribute missions to Beijing, envoys were escorted home, and the emperor’s prestige — the real return — accrued to the throne, not to a merchant class.',
      'Hence the ledger never balanced in money: the voyages were affordable only while a conquering, expansive emperor wanted them, and when the frontier armies’ costs pressed hardest, the stop of 1433 was the arithmetic answer — power redirected to the land.',
    ] },
    { kind: 'para', text: 'Hold the ledger example against the earlier chapter on the gunpowder empires. Those states ran their conquests as profit engines: tribute and land taxes funded the next campaign. The Ming voyages ran in reverse — state wealth was spent to purchase acknowledgment. That inversion is the first full appearance of the theme this chapter keeps returning to: in the tribute world, power is priced in ritual standing, and a state that misunderstands the pricing rule wastes its strength. The court of the 1430s, whatever else it got wrong, understood its own accounting.' },
    { kind: 'heading', text: 'The tribute world' },
    { kind: 'para', text: 'Around the emperor, the Ming and Qing organised their foreign relations as a hierarchy of ritual: the tribute system. Its moving parts are four, and the spec of each is worth fixing in mind. Neighbouring states sent tribute missions — embassies carrying local goods and a letter of submission, timed to the court’s calendar. The envoys performed the rites: the kowtow, the full ceremonial prostration before the throne, which enacted the hierarchy bodily. The emperor granted enfeoffment: a patent of title — a seal, an investiture — that recognised the neighbouring ruler as a king within the Chinese order. And the court returned gifts: silk, coin, coin-equivalents and privilege, deliberately more generous than what arrived, because the exchange was designed to make participation worth the trip. None of these parts was a market transaction; together they were a diplomacy.' },
    { kind: 'para', text: 'This is the point the vocabulary keeps hiding: the tribute system was an order, not a trade scheme. Trade certainly rode along with it — missions carried merchants, and frontier markets hummed — but the trade was embedded in the ritual framework, licensed by it, and subordinated to it. A merchant could not simply sail up and transact; he came as a member of a mission that performed the rites and accepted the hierarchy, or he traded in approved marts under supervision. The system priced the relationship in standing: acknowledgment at the centre was the scarce good, and goods, seals and sailing rights were the medium. Compare that with the contemporary European logic — factor, fort, monopoly — and you can see why the same Indian Ocean that drew Portuguese cannon drew only Chinese ceremony.' },
    { kind: 'para', text: 'Figure 3 draws the system as a ring, and the diagram’s value is the direction of its arrows. Tribute flows in from the northwest quarter and the rites flow in from the southwest: two streams converging on the centre, both of them performances of subordination and standing. Enfeoffment and gifts flow out to the eastern quarters: the emperor’s counter-moves, which convert subordination into obligation and honour. What circulates around the ring is not profit but legitimacy — and because legitimacy is produced only by performance, the system needed the missions to keep coming. The ring is stable exactly as long as every participant finds the centre’s gifts (in both senses) worth the journey.' },
    { kind: 'figure', caption: 'Figure 3. The tribute ring. Envoy missions arrive and perform the kowtow; the emperor returns enfeoffment and gifts. Four flows, one centre: what circulates is legitimacy and honour, priced by ritual — an order centred on the emperor, not a market.', svg: wh3BF3() },
    { kind: 'para', text: 'Read as a whole, the ring explains two things the voyages and the frontier were for. The treasure fleet was the ring extended by sea: Zheng He’s squadrons were mobile tribute ceremonies, conveying distant rulers into an orbit that protocol alone could not reach. The examination state was the ring domesticated: the same orthodoxy that ranked envoys ranked candidates. And the ring had a striking asymmetry at its edge: much of the ocean trade of the period was carried not by the tribute system but around it, by Chinese merchant diasporas settled in Southeast Asian ports, whose commerce flourished precisely because it did not need to perform the rites. The court’s formal order and the merchants’ informal network grew together, one priced in ritual, the other in silver — a tension the Qing would inherit along with everything else.' },
    { kind: 'table', head: ['Element', 'What the envoy or vassal did', 'What the emperor returned'], rows: [
      ['Tribute mission', 'Travelled to the capital on the court’s schedule, bearing local products and a document of submission', 'Reception at court, audiences, provisioning on the road — the stage on which the rest is performed'],
      ['The kowtow', 'Performed the full rites before the throne, bodily enacting the hierarchy between centre and vassal', 'Prestige and standing: acknowledgment as a legitimate ruler within the order'],
      ['Enfeoffment', 'Accepted a patent of investiture — title and seal — from the emperor', 'Recognition that stabilised the vassal’s own legitimacy at home and against rivals'],
      ['Gifts', 'Offered tribute goods as the ritual price of admission', 'Returned gifts deliberately exceeding the tribute’s value: silk, coin, trade privileges, escort'],
    ] },
    { kind: 'para', text: 'The table rewards a second reading, because every row pairs a costly act with a costly counter-act. That symmetry is deliberate: the system worked by making hierarchy profitable to both ends of it. The centre gave away more than it received in goods and received more than it gave in standing; the vassal gave standing and received goods, protection and title. Where the gunpowder empires priced hierarchy in soldiers and tax rolls, the tribute world priced it in performance — and the ledger, unlike the campaign ledger, stayed balanced by design.' },
    { kind: 'heading', text: 'The examination state' },
    { kind: 'para', text: 'Inside China, the order rested on a different ring: the imperial examination system, the keju — the civil-service ladder that selected officials by Confucian learning rather than birth. The ladder had gates, and the names of its passes became the names of degrees. Candidates climbed from the county examinations to the provincial, from the provincial to the capital, and from the capital to the palace examination, where the emperor’s own examiners ranked the top finishers. Each gate thinned the field brutally and each pass carried privilege: exemption from corvée, legal standing, eligibility for office. Figure 4 draws the staircase; the point to notice is that every gate examined the same canon, so the whole ladder was a single filter applied four times.' },
    { kind: 'para', text: 'In the Ming and Qing the ladder’s answer form hardened into the eight-legged essay, the bagu wen: a composition with eight required sections — an opening that breaks open the theme, a continuation, a preliminary discourse, an entry into the topic, and then four paired, parallel argumentative “legs” — held to a format of about 700 characters. The form looks exotic and is best understood as a machine for enforcing orthodoxy: the candidate argued strictly from the Confucian classics, in the voice of the sages, within a structure that left no room for novelty of either form or doctrine. Examiners could compare 700-character performances directly; the state got officials whose minds had been formatted by the same grid for centuries. That was the design, and for most of five centuries the design worked.' },
    { kind: 'para', text: 'The ladder included and excluded with the same stroke. It included, in principle, anyone who could master the canon — a peasant’s son who passed the county gate entered the gentry, and the system was famous for producing a governing class renewed by talent rather than closed by birth. It excluded, in practice, everyone without the years of leisure to memorise the classics: the poor, most women, the manual labouring majority. The result was a scholar-gentry that was open at its entry point and narrow in its culture — an elite unified by a shared textual training so complete that it survived the fall of the dynasty that ran it. When you weigh the system’s costs, weigh both facts: the openness was real, and so was the narrowing.' },
    { kind: 'figure', caption: 'Figure 4. The examination ladder with the bagu wen skeleton inset. Four gates — county, province, capital, palace — all examining one Confucian canon; the Ming-Qing answer form held eight required sections in about 700 characters. One ladder, one canon: the state’s personnel filter and its orthodoxy machine in the same diagram.', svg: wh3BF4() },
    { kind: 'para', text: 'Figure 4 repays one more look because it puts the two halves of the system side by side. The staircase is the ladder of degrees; the inset card is the ladder’s content — the bagu wen’s eight sections, near 700 characters, the grid every paper followed. The system’s genius and its trap were the same fact: such a well-specified filter measures exactly what it specifies. It produced officials superbly trained in the classics and, by the nineteenth century, critics blamed it for a governing class unprepared for a world that had stopped asking classical questions. The examination state built the Qing’s strength and, on some readings, signed its limits — which is why examiners love it and reformers abolish it, in 1905, with a stroke.' },
    { kind: 'derivation', title: 'The CE-span law, worked twice', statement: 'Given any span of years inside the Common Era, the length of the span is end minus start. Apply this to the Ming dynasty and then to the combined Ming-Qing order to generate every headline number of the lesson.', steps: [
      { label: 'One dynasty, one subtraction', explanation: 'The Ming ran from 1368 to 1644, so its length is 1644 − 1368 = 276 years. The Qing ran from 1644 to 1912, so its length is 1912 − 1644 = 268 years. Both spans share the year 1644, the pivot — one dynasty’s last year sits against the other’s first.' },
      { label: 'Combine the spans', explanation: 'Because the Qing begins where the Ming ends, the combined length is the sum: 276 + 268 = 544 years. Check it directly: 1912 − 1368 = 544. The two routes agree, which is the whole discipline of span arithmetic — compute twice, differently.' },
      { label: 'Nest the sub-spans', explanation: 'Every other pinned number is a subtraction inside these spans: the Yongle reign 1424 − 1402 = 22; the voyage window 1433 − 1405 = 28; the order-to-sailing gap 1405 − 1403 = 2; the build 1420 − 1406 = 14; the Ming seat 1644 − 1420 = 224. The timeline of Figure 1 is just this law drawn to scale.' },
    ], result: 'Ming 1644 − 1368 = 276 years; Qing 1912 − 1644 = 268 years; combined 276 + 268 = 544 years; and within them the Yongle-era figures 22, 28, 2, 14 and 224.' },
    { kind: 'heading', text: '1644: the Qing pivot' },
    { kind: 'para', text: 'In April 1644, Li Zicheng’s rebel army took Beijing. The last Ming emperor died as the city fell; the dynasty that had ruled for 276 years ended not by foreign conquest but by internal collapse — rebellion, famine, fiscal exhaustion. Then came the twist the month’s chaos produced: the Manchu Qing, already a organised state on the northeastern frontier, came through the passes, defeated Li Zicheng, and claimed the Mandate of Heaven in the same year. One April in one city, and the throne passed from a native dynasty to a conquest dynasty — which then ruled for 1912 − 1644 = 268 more years, completing the 544-year combined span of Figure 1.' },
    { kind: 'para', text: 'What changed at the pivot was the dynasty: the rulers, their origin, the style of the court, the military system, and — visibly — the dress and hair codes the conquerors imposed. What did not change was nearly everything this lesson has built up. The Qing kept the Forbidden City as the seat, so the palace that had held 224 years of Ming emperors went on housing the throne through the whole Qing span. They kept the examination ladder and the bagu wen, recruiting their scholar-officials from the same canon. They kept the tribute system, receiving missions under the same protocol. The conquest changed the management; the order — the thing the Ming had spent its first century building — continued, and the 24 emperors of the Ming and Qing together, ruling from the same halls, are the countable proof of it.' },
    { kind: 'para', text: 'That is why the pivot is best read as continuity, and the exercise below makes you argue exactly that. The Mandate doctrine did heavy explanatory lifting: a fallen dynasty has lost heaven’s favour, a victor who restores order has gained it, so the same spring’s events could be narrated, without absurdity, as heaven transferring the Mandate from a house that had failed to a house that could still hold the frontier. The doctrine’s flexibility is the point — it is a theory of legitimate change, not of legitimacy frozen — and the Qing, a conquest dynasty, needed precisely that flexibility and used it immediately.' },
    { kind: 'example', title: 'Reading the 1644 pivot as continuity', steps: [
      'Sol. Test the claim “1644 was a rupture” against each component of the late-imperial order, component by component, and score each as changed or continued.',
      'Now, the seat: the Forbidden City, built 1406–1420 and the Ming seat for 224 years (1420–1644), remains the throne’s residence — the Qing do not build a new capital; they inherit one, and 24 emperors across the two dynasties rule from the same halls.',
      'Then, the personnel machine: the examination ladder — county, province, capital, palace — continues, bagu wen form and all, so the scholar-gentry that staffs the state is reproduced across the pivot without interruption.',
      'So, the external order: tribute missions, kowtow, enfeoffment and gifts continue under the same protocol; the ring of Figure 3 simply acquires a new occupant at its centre.',
      'Hence the components of the order outlast the dynasty that built them: 1644 changes the rulers — 276 years of Ming become 268 years of Qing — while the examination state, the tribute world and the palace itself continue, which is why the combined 544-year span reads as one order with two houses.',
    ] },
    { kind: 'para', text: 'Set the pivot beside the other empires of this chapter block and its meaning sharpens. Where the gunpowder empires of the era each eventually broke — on succession, on frontier costs, on the very armies that made them — the Chinese order absorbed its own conquest and carried on for another two hundred and sixty-eight years. The lesson’s answer to the chapter question is now on the table: the strongest state on earth did not need to conquer its neighbourhood because its order made acknowledgment cheaper than conquest, and when it was conquered in turn, it was the order that survived. Ritual, in the end, outlasted gunpowder.' },
    { kind: 'callout', tone: 'insight', title: 'Two ways to price an empire', text: 'Put this lesson beside the gunpowder empires and watch the pricing systems differ. The gunpowder empires priced hierarchy in soldiers: tribute came from the threat of cavalry, revenue came from the land tax rolls of conquered provinces, and legitimacy was argued by conquest itself. The Ming-Qing order priced hierarchy in ritual: the tribute ring made standing the scarce good, the examination made orthodoxy the road to power, and the emperor’s central function was to perform and allocate honour. Both systems were stable for centuries; they failed differently too — the soldier-priced empires shattered when the soldiers stopped being paid, while the ritual-priced order outlived its own conquest. The comparison is the chapter’s deepest idea: an empire’s institutions are its accounting system, and you can read a civilisation’s future off what it chooses to make expensive.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'AP Unit 3 registers East Asia as the land-based empire of the era that did not fall to guns from outside — expect comparison items that ask why Ming-Qing stability contrasted with the fragmentation of the other land empires, and short-answer items on Zheng He’s voyages as state-sponsored projection. NCERT Themes class-11 carries the Ming-Qing state and the examination system in Theme 7, “Paths to Modernisation” — the examination ladder and the tribute missions are the anchor documents, and the theme invites exactly the continuity argument made in the worked example above. The UPSC GS-I register asks for the salient features of the Ming-Qing order — the tribute system as a diplomatic institution, the keju and the bagu wen, the 1644 transition — typically as 10–15 mark discuss-questions; always anchor an answer with the span arithmetic (276 + 268 = 544) and one structural comparison, ritual-priced versus soldier-priced.' },
    { kind: 'terms', items: [
      { term: 'Ming dynasty', def: 'The native Chinese dynasty of 1368–1644 (276 years) that restored rule after the Yuan, built the Forbidden City and sent the treasure fleet; fell in the April 1644 pivot.' },
      { term: 'Qing dynasty', def: 'The Manchu conquest dynasty of 1644–1912 (268 years) that claimed the Mandate in 1644 and ruled the same order from the same palace to 1912.' },
      { term: 'Mandate of Heaven', def: 'The doctrine that heaven authorises a virtuous ruler and withdraws its authorisation from a failing one — the theory that made dynastic change legitimate.' },
      { term: 'Yongle Emperor', def: 'Ming ruler 1402–1424 (22 years) who took the throne by civil war, moved the capital to Beijing, ordered the fleet in 1403 and the Forbidden City in 1406.' },
      { term: 'Zheng He', def: 'The admiral of the seven treasure voyages (1405–1433 = 28 years), reaching Southeast Asia, India, Arabia and the African coast.' },
      { term: 'Tribute system', def: 'The diplomatic order centred on the emperor: neighbouring states sent missions, performed the rites, and received enfeoffment and gifts — an order, not a trade scheme.' },
      { term: 'Kowtow', def: 'The full ceremonial prostration before the throne performed by envoys and vassals — the bodily enactment of the hierarchy the tribute system priced.' },
      { term: 'Enfeoffment', def: 'The emperor’s grant of title and seal recognising a neighbouring ruler within the order — the outward counter-flow to tribute and kowtow.' },
      { term: 'Keju', def: 'The imperial civil-service examination ladder — county, province, capital, palace — selecting officials by Confucian learning; the state’s personnel filter.' },
      { term: 'Bagu wen', def: 'The eight-legged essay: the Ming-Qing examination answer form with eight required sections in about 700 characters, enforcing one orthodoxy.' },
    ] },
    { kind: 'formula', name: 'The dynasty-span law', latex: '1644 - 1368 = 276', note: 'a dynasty’s length is end year minus start year — here the Ming, 1368 to 1644' },
    { kind: 'formula', name: 'The combined law', latex: '276 + 268 = 544', note: 'Ming 1368–1644 plus Qing 1644–1912: the two dynasties share the 1644 pivot, so the spans add' },
    { kind: 'formula', name: 'The voyage window', latex: '1433 - 1405 = 28', note: 'Zheng He’s seven voyages from first sailing to last return; the fleet itself was ordered in 1403, a 2-year gap to the first departure' },
    { kind: 'formula', name: 'The Ming seat', latex: '1644 - 1420 = 224', note: 'the Forbidden City as the Ming seat, completion to pivot — sixteen times its 14-year build (1406–1420)' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The year the treasure fleet first sailed — the year the seven voyages began — was …', options: ['1403, when the order went out', '1424, when Yongle died', '1433, when the last voyage returned', '1405 — the first of the seven sailings'], answer: 3, explain: 'The fleet was ordered in 1403 and first sailed in 1405 — a gap of 2 years — and the voyages ran until 1433 (28 years in all). Option (a) is the order year, not the sailing; (b) is Yongle’s death, which ended his personal fleet but not the voyages, since the seventh voyage still sailed in 1431–1433; (c) is the last return, the end of the window, not its beginning.' },
      { q: 'The tribute system of the Ming and Qing is best described as …', options: ['a diplomatic order centred on the emperor — tribute missions, rites, enfeoffment and gifts', 'a free-trade customs union of Asian ports', 'a colonial scheme of direct taxation abroad', 'a pilgrimage network run by monasteries'], answer: 0, explain: 'Tribute was an ORDER: neighbouring states sent missions, performed the kowtow, and received enfeoffment and gifts, with trade riding along under licence. Option (b) inverts the logic — trade was embedded in ritual, not the other way round; (c) describes what the system conspicuously avoided, since tribute vassals kept their thrones; (d) confuses the state cult with interstate diplomacy.' },
      { q: 'The examination answer form that defined the Ming-Qing keju — eight required sections, about 700 characters — was the …', options: ['five-clause chancery report', 'registry memorial of the censorate', 'eight-legged essay (bagu wen)', 'oral disputation before the throne'], answer: 2, explain: 'The bagu wen — the eight-legged essay — set eight sections in a format of about 700 characters, arguing strictly from the Confucian classics. Option (a) and (b) are administrative paperwork, not examination forms; (d) misplaces the test — the ladder’s gates (county, province, capital, palace) were written examinations, and the palace examination did not introduce a new form.' },
      { q: 'The pivot year in which Li Zicheng’s rebels took Beijing, the Ming fell, and the new dynasty claimed the Mandate in the same year was …', options: ['1368', '1644', '1420', '1912'], answer: 1, explain: 'April 1644: Li Zicheng took Beijing, the last Ming emperor died, and the Qing claimed the Mandate that same year — one pivot carrying 276 years of Ming into 268 years of Qing. Option (a) is the Ming founding; (c) is the year the Forbidden City was completed and the Ming seat began; (d) is the end of the Qing and of the imperial order altogether.' },
      { q: 'The dynasty that held the throne from 1644 to 1912 — adding 268 years to the Ming’s 276 for a combined 544 — was the …', options: ['Yuan', 'Song', 'Tang', 'Qing'], answer: 3, explain: 'The Qing, a Manchu conquest dynasty, ruled 1644 to 1912: 1912 − 1644 = 268 years, completing 276 + 268 = 544 for the two dynasties together. Option (a), the Yuan, was the Mongol dynasty the Ming expelled in 1368; (b) and (c) are Song and Tang, centuries earlier — none of them sits on the 1644 hinge.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Arrange these four years in order — 1644, 1368, 1912, 1403 — and compute the length of the Ming dynasty from its start year to its end year.', solution: [
          'Sol. Put the four years on one axis, oldest first.',
          'Now, the order is 1368, 1403, 1644, 1912: the Ming founding, the fleet order, the pivot, the Qing end.',
          'Then, the Ming runs from its start to the pivot: 1644 − 1368.',
          'So, 1644 − 1368 = 276.',
          'Hence the Ming dynasty lasted 276 years, with the fleet order of 1403 falling 35 years into the span.',
        ], answer: 'order 1368 → 1403 → 1644 → 1912; Ming span = 1644 − 1368 = 276 years' },
        { q: 'The Ming lasted 276 years and the Qing lasted 268 years. Which dynasty was longer, and by how many years?', solution: [
          'Sol. Compare the two spans directly.',
          'Now, 276 − 268 = 8.',
          'Then, check the sense of it: both dynasties sit either side of the 1644 pivot, Ming first, Qing second, nearly equal in length.',
          'So, the Ming was the longer house by 8 years — about 3 percent of the combined 544.',
          'Hence: Ming 276, Qing 268, Ming longer by 8 years.',
        ], answer: 'the Ming, by 276 − 268 = 8 years' },
        { q: 'The Forbidden City was begun in 1406 and completed in 1420. How many years did the build take?', solution: [
          'Sol. Both dates are CE, so the span law is end minus start.',
          'Now, 1420 − 1406 = 14.',
          'Then, place it: the build sits inside Yongle’s reign of 1402–1424, and the palace was done 4 years before that reign ended.',
          'So, 14 years from foundation to completion for the largest palace complex on earth.',
          'Hence the build took 14 years, with the Ming seat beginning in 1420.',
        ], answer: '1420 − 1406 = 14 years' },
      ] },
      { level: 'L2', questions: [
        { q: 'Zheng He’s fleet sailed on seven voyages between 1405 and 1433. Compute the length of the voyaging window, and show the fleet-order gap separately: the order went out in 1403.', solution: [
          'Sol. Two spans: the sailing window and the order-to-sailing gap.',
          'Now, the window: 1433 − 1405 = 28 years, seven voyages inside it.',
          'Then, the gap: 1405 − 1403 = 2 years between order and first sailing — the time the yards needed to fit the fleet out.',
          'So, the whole programme from order to last return was 1403 to 1433 = 30 years, of which only 2 were building.',
          'Hence the voyaging window was 28 years and the fleet-order gap 2 years — the diagram below shows both on one axis.',
        ], answer: 'window = 1433 − 1405 = 28 years; order-to-sailing gap = 1405 − 1403 = 2 years', figures: [
          { caption: 'The voyage window for this solution, drawn to scale: the fleet order at 1403, the 2-year fit-out gap, and the seven voyages filling 1405 to 1433 = 28 years, six of them under Yongle (r. 1402–1424).', svg: wh3BF6() },
        ] },
        { q: 'The Yongle Emperor reigned from 1402 to 1424, and six of the seven treasure voyages sailed under him. Compute the reign length, and state the last voyage’s relation to his reign.', solution: [
          'Sol. Reign span first: 1424 − 1402.',
          'Now, 1424 − 1402 = 22 years.',
          'Then, the voyages: the first six sailed between 1405 and 1422, all inside the reign; the seventh, 1431–1433, sailed after it.',
          'So, six of the seven voyages — six sevenths of the programme — were that one reign’s work, launched within its first 20 years.',
          'Hence Yongle reigned 22 years and personally carried six of the seven voyages; the stop of 1433 came 9 years after his death.',
        ], answer: 'reign = 1424 − 1402 = 22 years; six of seven voyages under Yongle, the seventh after his death' },
        { q: 'The Ming span is 276 years and the Qing span is 268 years, the two sharing the year 1644. Compute the combined span, and verify it by a second route.', solution: [
          'Sol. Route one: add the spans, since the Qing begins where the Ming ends.',
          'Now, 276 + 268 = 544.',
          'Then, route two: single subtraction across both dynasties, 1912 − 1368.',
          'So, 1912 − 1368 = 544 — the two routes agree.',
          'Hence the combined Ming-Qing span is 544 years, checked two ways: addition across the shared pivot equals one subtraction across the whole.',
        ], answer: '276 + 268 = 544 years, verified by 1912 − 1368 = 544' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Forbidden City was completed in 1420 and served as the Ming seat until 1644. Compute the length of the Ming seat, and compare it with the 14-year build.', solution: [
          'Sol. Seat span first: from completion to the pivot.',
          'Now, 1644 − 1420 = 224 years of Ming occupancy.',
          'Then, compare with the build: 224 ÷ 14 = 16.',
          'So, the city was seated sixteen times as long as it took to raise — a state’s monumental capital cost 14 years and then anchored the throne for 224.',
          'Hence the Ming seat ran 224 years, sixteen times the build; the panel below draws the two bars true to scale.',
        ], answer: 'seat = 1644 − 1420 = 224 years = 16 × the 14-year build', figures: [
          { caption: 'The Forbidden City seat panel for this solution: the 14-year build bar (1406–1420) against the 224-year Ming seat bar (1420–1644), drawn true to scale — 224 = 16 × 14.', svg: wh3BF7() },
        ] },
        { q: 'Draw (or compute) a true-to-scale bar chart of the two dynasties and their combined span, taking 1 unit = 20 years. Give the three bar lengths.', solution: [
          'Sol. Fix the scale: 1 unit = 20 years, so divide each span by 20.',
          'Now, the Ming bar: 276 ÷ 20 = 13.8 units.',
          'Then, the Qing bar: 268 ÷ 20 = 13.4 units.',
          'So, the combined bar: 544 ÷ 20 = 27.2 units — and note 13.8 + 13.4 = 27.2, the parts summing exactly to the whole.',
          'Hence the three bars are 13.8, 13.4 and 27.2 units; the chart below shows the same proportions drawn directly in years.',
        ], answer: 'Ming 13.8 units, Qing 13.4 units, combined 27.2 units (1 unit = 20 years)', figures: [
          { caption: 'The span chart for this solution, true to scale: the Ming bar of 276 years beside the Qing bar of 268, with the combined 544-year bar crowning both.', svg: wh3BF5() },
        ] },
        { q: 'Across the Ming and Qing, 24 emperors ruled from the Forbidden City over a combined span of 544 years. Compute the average reign length, and compare it with Yongle’s 22-year reign.', solution: [
          'Sol. Divide the combined span by the number of emperors.',
          'Now, 544 ÷ 24 = 22.666…, so about 22.7 years per emperor on average.',
          'Then, compare: Yongle’s reign of 22 years sat within a rounding error of that average.',
          'So, a typical emperor of the two dynasties reigned roughly two decades — and Yongle, in just such two decades, reordered the capital, the fleet and the canal.',
          'Hence the average reign was about 22.7 years, essentially Yongle’s 22 — one energetic reign-length is the unit in which the whole 544-year order was built.',
        ], answer: '544 ÷ 24 ≈ 22.7 years average reign; Yongle’s 22 years sits right at it' },
      ] },
      { level: 'L4', questions: [
        { q: 'Express the 28-year voyaging window as a fraction of the 276-year Ming span, as a percentage, and as a fraction of the combined 544-year span.', solution: [
          'Sol. Three quotients from the pinned numbers.',
          'Now, of the Ming: 28 ÷ 276 ≈ 0.101, so about one-tenth.',
          'Then, as a percentage: 0.101 × 100 ≈ 10.1 percent.',
          'So, of the combined span: 28 ÷ 544 ≈ 0.051, about 1 in 20 — and 10.1 percent of 276 plus a smaller share of 268 averages out, as expected.',
          'Hence the voyages filled about 10.1 percent of the Ming era and about 5.1 percent of the 544 combined years — one emperor’s generation, compressed.',
        ], answer: '28/276 ≈ 10.1 percent of the Ming; 28/544 ≈ 5.1 percent of the combined span' },
        { q: 'Verify twice that the Ming seat (224 years) equals sixteen build-times of 14 years, and give the seat as a percentage of the Ming span (276 years).', solution: [
          'Sol. Two checks on the ratio, then the percentage.',
          'Now, 224 ÷ 14 = 16, so 14 × 16 = 224 — the ratio holds both ways.',
          'Then, the second check: the build plus four seat-fifths? No — add directly: 14 + 224 = 238 years from foundation to the 1644 pivot.',
          'So, as a share of the Ming span: 224 ÷ 276 ≈ 0.812, about 81 percent.',
          'Hence 224 = 16 × 14 is exact, the palace’s working life from 1420 covered about 81 percent of the Ming era, and 14 of the remaining 19 percent was its construction.',
        ], answer: '224 ÷ 14 = 16 (exact); seat share = 224/276 ≈ 81 percent of the Ming span' },
        { q: 'A candidate climbs the keju ladder in the Ming-Qing order. Name the four gates in sequence, and state the form and length limit that governed the written answer in this era.', solution: [
          'Sol. The ladder, bottom to top, then the answer form.',
          'Now, the gates: county, province, capital, palace — each a written examination thinning the field.',
          'Then, the form: the bagu wen, the eight-legged essay, with eight required sections.',
          'So, the length: a format of about 700 characters, tight enough that candidates could be compared directly.',
          'Hence county → province → capital → palace, answered in the eight-legged bagu wen of about 700 characters — one ladder, one canon, one form.',
        ], answer: 'county, province, capital, palace; bagu wen, eight sections, about 700 characters' },
      ] },
      { level: 'L5', questions: [
        { q: 'Argue, in the voice of a Ming grand secretary of the 1430s, why the treasure voyages should be stopped. Use the ledger structure (fixed capital, running cost, political return) and land-sea priorities; classify each of your reasons as fiscal, military or administrative.', solution: [
          'Sol. Build the stop case as a ledger against the voyages, then classify it.',
          'Now, the fixed capital is stranded: ships and yards decay unless continually refitted, so the fleet’s cost is renewed every year it exists (fiscal).',
          'Then, the running cost recurs: crews and grain of expedition scale, drawn from the same granaries and salaried men the northern frontier needs (military).',
          'So, the return is political, not financial: tribute, prestige and envoy-goods accrue to the throne and cannot be redirected to frontier pay (administrative).',
          'Hence: stop the voyages and concentrate on the land frontiers — the reasons are one fiscal, one military, one administrative, and all three point the same way, which is how the court of 1433 actually ruled.',
        ], answer: 'stop case = stranded capital (fiscal) + recurring crews against frontier needs (military) + political-only return (administrative): power to the land' },
        { q: 'Compare the tribute order of the Ming-Qing with the tribute-taking of a gunpowder empire, assigning each of the six features below to the pricing system it fits: (i) tribute carried to the centre by force or by mission; (ii) legitimacy argued by conquest; (iii) legitimacy argued by ritual performance; (iv) revenue from conquered land-tax rolls; (v) standing as the scarce good; (vi) gifts exceeding tribute in value.', solution: [
          'Sol. Two pricing systems: soldier-priced and ritual-priced. Sort the six features.',
          'Now, soldier-priced: (i) tribute carried by force, (ii) legitimacy argued by conquest, (iv) revenue from conquered land-tax rolls.',
          'Then, ritual-priced: (iii) legitimacy argued by ritual performance, (v) standing as the scarce good, (vi) gifts exceeding tribute in value.',
          'So, the soldier-priced empire collects with the army and spends on the next campaign; the ritual-priced empire gives more than it takes and banks standing instead.',
          'Hence three features each: (i), (ii), (iv) gunpowder tribute-taking; (iii), (v), (vi) the Ming-Qing tribute order — two hierarchies, two accounting systems.',
        ], answer: 'gunpowder: (i), (ii), (iv); Ming-Qing tribute: (iii), (v), (vi)' },
      ] },
      { level: 'L6', questions: [
        { q: 'Evaluate the claim: “The 1644 pivot proves that the Ming-Qing order was stronger than any dynasty that ran it.” Assemble the continuity evidence (the seat, the examination state, the tribute world), the arithmetic that quantifies it (276, 268, 544, 224, 24), and give a verdict with one limitation of the claim.', solution: [
          'Sol. A continuity thesis: test whether the order’s components survived a change of dynasty.',
          'Now, the seat: the Forbidden City, 14 years to build, 224 years as the Ming seat, continues as the Qing seat — 24 emperors of the two houses rule from the same halls.',
          'Then, the machinery: the keju ladder with its bagu wen and the tribute ring with its missions, kowtow, enfeoffment and gifts both continue across April 1644.',
          'So, the arithmetic: 276 years of Ming plus 268 of Qing = 544, one continuous span across a violent hinge — the order measured 544 years while its longest house measured 276.',
          'Hence the claim stands in its strong form: the institutions outlasted the dynasty that built them, which is what “stronger than its dynasties” means; the limitation is that the claim covers institutions, not living standards — the seventeenth century’s collapse and conquest cost real lives the continuity arithmetic does not count.',
        ], answer: 'verdict: the claim holds for the institutions — seat (224, then Qing), keju, tribute ring — spanning 276 + 268 = 544 years across 24 emperors; limited in that institutional continuity is not human cost counted' },
      ] },
    ] },
  ],
}
