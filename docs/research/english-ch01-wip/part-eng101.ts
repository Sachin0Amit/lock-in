import type { Lesson } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const eng1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const eng1ATxt = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng1ALine = (x1: number, y1: number, x2: number, y2: number, color = c11.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const eng1ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1ADot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const eng1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const eng1ABar = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`

export const lessonEng101: Lesson = {
  id: 'eng-cefr-six-rungs',
  number: '1.1',
  title: 'The CEFR\u2019s Six Rungs',
  concepts: ['CEFR', 'can-do descriptors', 'Basic User', 'Independent User', 'Proficient User', 'Companion Volume 2020', 'IELTS band scale', 'guided learning hours'],
  objectives: [
    'State what the CEFR is, when it was published (2001) and extended (Companion Volume 2020)',
    'Name the six levels A1-C2 and the three broad bands',
    'Read a can-do descriptor as a claim about what a learner can DO, not what they have studied',
    'Place IELTS, TOEFL and the Cambridge exams on the ladder',
    'Compute an IELTS overall band from four skill scores',
  ],
  sources: ['cefr-coe-table1', 'cefr-companion-2020', 'ielts-scoring', 'ielts-cefr', 'toefl-2026-scale', 'cambridge-glh', 'murphy-egu-5e'],
  blocks: [
    /* APPEND-BLOCKS-HERE */
  ],
}
