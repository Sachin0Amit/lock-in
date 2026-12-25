/* ==================================================================
 * v-db6B.ts — the seat-B engine for lesson 6.2 'B+ Trees: the
 * Structure Disk Wants' (EXAM-GAP LANE RUN 51; orchestrator
 * direct-write fallback per the RUN 41/42 law)
 *
 * SIMULATES the pinned teaching tree (leaf max 3, interior max 4
 * pointers, min 2/2, root exempt; leaf split 50/50 with copy-up of
 * the first right key; interior split with the middle key MOVED up;
 * delete: borrow from a sibling holding > min else merge, separators
 * updated, root contracted at 1 child):
 *   - inserts 1..10 ascending -> root [7], interiors [3,5]/[9],
 *     leaves [1,2][3,4][5,6][7,8][9,10], height 3, 4 leaf splits +
 *     1 interior split + 2 root events;
 *   - inserts 0 and 11 -> leaves [0,1,2] and [9,10,11], no split;
 *   - deletes 1 (silent), 2 (merge), 5 (borrow), 6 (merge + interior
 *     merge + contraction) -> root [7,9], leaves [0,3,4][7,8][9,10,11],
 *     height 2.
 * Recomputes the archive/federation arithmetic (fanout 509, heights,
 * capacities, bulk-load 79 vs 120).
 * Section G reads part-db6B.ts when it exists — PENDS until then.
 * Run: bun run docs/research/dbms-ch06-wip/v-db6B.ts
 * ================================================================== */

import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const OK: string[] = []
const FAIL: string[] = []
const PEND: string[] = []
const chk = (name: string, ok: boolean, detail = '') => {
  ;(ok ? OK : FAIL).push(`${name}${detail ? ' — ' + detail : ''}`)
}
const near = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps

/* ---------------- the teaching tree ---------------- */
const MAXC = 4, MAXL = 3, MINC = 2, MINL = 2

class Leaf { keys: number[] = []; next: Leaf | null = null }
class INode { keys: number[] = []; children: (INode | Leaf)[] = [] }
type Node = INode | Leaf

const isINode = (n: Node): n is INode => (n as INode).children !== undefined

function insert(node: Node, k: number): { sep: number; right: Node } | null {
  if (!isINode(node)) {
    node.keys.push(k)
    node.keys.sort((a, b) => a - b)
    if (node.keys.length <= MAXL) return null
    const right = new Leaf()
    const m = Math.floor(node.keys.length / 2)
    right.keys = node.keys.slice(m)
    node.keys = node.keys.slice(0, m)
    right.next = node.next
    node.next = right
    SPLITS.leaf++
    return { sep: right.keys[0], right }   // copy-up
  }
  let i = 0
  while (i < node.keys.length && k >= node.keys[i]) i++
  const r = insert(node.children[i], k)
  if (r === null) return null
  node.keys.splice(i, 0, r.sep)
  node.children.splice(i + 1, 0, r.right)
  if (node.children.length <= MAXC) return null
  const m = Math.floor(node.keys.length / 2)
  const up = node.keys[m]
  const rn = new INode()
  rn.keys = node.keys.slice(m + 1)
  rn.children = node.children.slice(m + 1)
  node.keys = node.keys.slice(0, m)
  node.children = node.children.slice(0, m + 1)
  SPLITS.interior++
  return { sep: up, right: rn }            // move-up
}

const SPLITS = { leaf: 0, interior: 0, root: 0 }

function buildTree(keys: number[]): { root: Node; rootEvents: number[] } {
  let root: Node = new Leaf()
  const rootEvents: number[] = []
  for (const k of keys) {
    const r = insert(root, k)
    if (r !== null) {
      const nr = new INode()
      nr.keys = [r.sep]
      nr.children = [root, r.right]
      root = nr
      SPLITS.root++
      rootEvents.push(k)
    }
  }
  return { root, rootEvents }
}

function height(root: Node): number {
  let h = 1, n: Node = root
  while (isINode(n)) { h++; n = n.children[0] }
  return h
}

function leafChain(root: Node): number[][] {
  let n: Node = root
  while (isINode(n)) n = n.children[0]
  const out: number[][] = []
  let l = n as Leaf
  while (l !== null) { out.push(l.keys); l = l.next as Leaf }
  return out
}

function deleteKey(rootHolder: Node[], k: number): string[] {
  const events: string[] = []
  function rec(node: Node, key: number, parent: INode | null, idx: number): void {
    if (!isINode(node)) { node.keys = node.keys.filter((x) => x !== key); return }
    let i = 0
    while (i < node.keys.length && key >= node.keys[i]) i++
    const child = node.children[i]
    rec(child, key, node, i)
    if (!isINode(child)) {
      if (child.keys.length >= MINL) return
      const sibIdx = i > 0 ? i - 1 : i + 1
      const sib = node.children[sibIdx] as Leaf
      const leftFirst = sibIdx < i
      if (sib.keys.length > MINL) {
        let mov: number
        if (leftFirst) {
          mov = sib.keys.pop() as number
          child.keys.unshift(mov)
          node.keys[sibIdx] = sib.keys[sib.keys.length - 1]
        } else {
          mov = sib.keys.shift() as number
          child.keys.push(mov)
          node.keys[i] = sib.keys[0]
        }
        events.push(`borrow: leaf ${mov} moves; separators updated`)
      } else {
        if (leftFirst) {
          sib.keys.push(...child.keys)
          sib.next = child.next
          node.keys.splice(sibIdx, 1)
          node.children.splice(i, 1)
          events.push(`leaf merge: sibling absorbs -> [${sib.keys}]`)
        } else {
          child.keys.push(...sib.keys)
          child.next = sib.next
          node.keys.splice(i, 1)
          node.children.splice(i + 1, 1)
          events.push(`leaf merge: child absorbs -> [${child.keys}]`)
        }
      }
    } else {
      if (child.children.length >= MINC) return
      const sibIdx = i > 0 ? i - 1 : i + 1
      const sib = node.children[sibIdx] as INode
      const leftFirst = sibIdx < i
      if (sib.children.length > MINC) {
        let mov: number
        if (leftFirst) {
          mov = sib.keys.pop() as number
          child.keys.unshift(node.keys[sibIdx])
          child.children.unshift(sib.children.pop() as Node)
          node.keys[sibIdx] = mov
        } else {
          mov = sib.keys.shift() as number
          child.keys.push(node.keys[i])
          child.children.push(sib.children.shift() as Node)
          node.keys[i] = mov
        }
        events.push(`interior borrow (rotation) of key ${mov}`)
      } else {
        if (leftFirst) {
          sib.keys.push(node.keys[sibIdx])
          sib.keys.push(...child.keys)
          sib.children.push(...child.children)
          node.keys.splice(sibIdx, 1)
          node.children.splice(i, 1)
          events.push('interior merge: separator comes down, siblings join')
        } else {
          child.keys.push(node.keys[i])
          child.keys.push(...sib.keys)
          child.children.push(...sib.children)
          node.keys.splice(i, 1)
          node.children.splice(i + 1, 1)
          events.push('interior merge: separator comes down, siblings join')
        }
      }
    }
    if (parent === null && isINode(node) && node.children.length === 1) {
      rootHolder[0] = node.children[0]
      events.push('root contracted (height -1)')
    }
  }
  rec(rootHolder[0], k, null, -1)
  return events
}

/* ---------------- A. the insert walk 1..10 ---------------- */
SPLITS.leaf = 0; SPLITS.interior = 0; SPLITS.root = 0
const t1 = buildTree([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
const root1 = t1.root as INode
chk('A01 inserts 1..10: height 3', height(t1.root) === 3)
chk('A02 final leaves [1,2][3,4][5,6][7,8][9,10]', JSON.stringify(leafChain(t1.root)) === '[[1,2],[3,4],[5,6],[7,8],[9,10]]', JSON.stringify(leafChain(t1.root)))
chk('A03 root separators [7]', JSON.stringify(root1.keys) === '[7]', JSON.stringify(root1.keys))
chk('A04 interiors [3,5] and [9]', JSON.stringify(root1.children.map((c) => (c as INode).keys)) === '[[3,5],[9]]')
chk('A05 splits: 4 leaf + 1 interior + 2 root events', SPLITS.leaf === 4 && SPLITS.interior === 1 && SPLITS.root === 2, JSON.stringify(SPLITS))
chk('A06 the height-3 event is the insert-10 interior split (7 moves up)', t1.rootEvents.length === 2 && t1.rootEvents[1] === 10, JSON.stringify(t1.rootEvents))

/* ---------------- B. slack inserts + the delete walk ---------------- */
chk('B01 insert 0: no split (leaf [0,1,2])', insert(t1.root, 0) === null)
chk('B02 insert 11: no split (leaf [9,10,11])', insert(t1.root, 11) === null)
chk('B03 leaves after slack: [0,1,2][3,4][5,6][7,8][9,10,11]', JSON.stringify(leafChain(t1.root)) === '[[0,1,2],[3,4],[5,6],[7,8],[9,10,11]]')
const holder: Node[] = [t1.root]
const e1 = deleteKey(holder, 1)
chk('B04 delete 1 SILENT ([0,1,2] -> [0,2] holds at min)', e1.length === 0, JSON.stringify(e1))
const e2 = deleteKey(holder, 2)
chk('B05 delete 2: leaf merge [0,3,4], IL drops to [5]', e2.some((x) => x.startsWith('leaf merge')), JSON.stringify(e2))
const e5 = deleteKey(holder, 5)
chk('B06 delete 5: leaf BORROW of 4, separator 5 -> 3', e5.some((x) => x.startsWith('borrow')), JSON.stringify(e5))
const e6 = deleteKey(holder, 6)
chk('B07 delete 6: merge + interior merge + contraction', e6.some((x) => x.startsWith('leaf merge')) && e6.some((x) => x.startsWith('interior merge')) && e6.some((x) => x.startsWith('root contracted')), JSON.stringify(e6))
const rootF = holder[0] as INode
chk('B08 final height 2 (the tree shrank)', height(rootF) === 2)
chk('B09 final root [7,9], leaves [0,3,4][7,8][9,10,11]', JSON.stringify(rootF.keys) === '[7,9]' && JSON.stringify(leafChain(rootF)) === '[[0,3,4],[7,8],[9,10,11]]', JSON.stringify(leafChain(rootF)))
const walkEvents = [...e1, ...e2, ...e5, ...e6]
chk('B10 the walk: 1 silent, 1 leaf borrow, 2 leaf merges, 1 interior merge, 1 contraction', walkEvents.filter((x) => x.startsWith('borrow')).length === 1 && walkEvents.filter((x) => x.startsWith('leaf merge')).length === 2 && walkEvents.filter((x) => x.startsWith('interior merge')).length === 1 && walkEvents.filter((x) => x.startsWith('root contracted')).length === 1, `${walkEvents.length} events`)
chk('B11 walk inserts 1..8: root [3,5,7] (4 pointers, full), leaves [1,2][3,4][5,6][7,8], height 2', (() => {
  SPLITS.leaf = 0; SPLITS.interior = 0; SPLITS.root = 0
  const t8 = buildTree([1, 2, 3, 4, 5, 6, 7, 8])
  const r8 = t8.root as INode
  return height(t8.root) === 2 && JSON.stringify(r8.keys) === '[3,5,7]' && JSON.stringify(leafChain(t8.root)) === '[[1,2],[3,4],[5,6],[7,8]]'
})())

/* ---------------- C. fanout, heights, capacities ---------------- */
const USABLE = 4096 - 24
const KMAX = Math.floor((USABLE - 4) / 8)
chk('C01 interior keys floor((4072-4)/8) = 508', KMAX === 508, `${(USABLE - 4) / 8}`)
const FAN = KMAX + 1
chk('C02 fanout 509', FAN === 509)
const REC = 127
const SLIPS = 10000
chk('C03 archive leaves ceil(10000/127) = 79', Math.ceil(SLIPS / REC) === 79)
chk('C04 level-1 ceil(79/509) = 1 -> height 2', Math.ceil(79 / FAN) === 1)
const ROOTB = 78 * 4 + 79 * 4
chk('C05 root 78 keys + 79 ptrs = 628 B = 15.3%', ROOTB === 628 && near((ROOTB / 4096) * 100, 15.33, 0.02), `${((ROOTB / 4096) * 100).toFixed(1)}%`)
const FED = 200000
const FEDL = Math.ceil(FED / REC)
chk('C06 federation 1575 leaves', FEDL === 1575)
chk('C07 federation level-1 = 4 -> height 3', Math.ceil(FEDL / FAN) === 4, `${(FEDL / FAN).toFixed(3)}`)
chk('C08 3 reads vs scan 1575 = 525x', near(1575 / 3, 525))
chk('C09 height-3 capacity 509^2 x 127 = 32,903,287', FAN * FAN * REC === 32903287, `${FAN * FAN * REC}`)
chk('C10 height-4 capacity 509^3 x 127 = 16,747,773,083', FAN ** 3 * REC === 16747773083, `${FAN ** 3 * REC}`)
chk('C11 a 1-billion-row archive needs height 4', FAN * FAN * REC < 1e9 && FAN ** 3 * REC >= 1e9)
const FILL23 = Math.floor((REC * 2) / 3)
chk('C12 2/3-fill capacity floor(127x2/3) = 84', FILL23 === 84)
chk('C13 row-at-a-time leaves ceil(10000/84) = 120', Math.ceil(SLIPS / FILL23) === 120, `${(SLIPS / FILL23).toFixed(3)}`)
chk('C14 the fill tax +41 pages = +51.9%', Math.ceil(SLIPS / FILL23) - 79 === 41 && near((41 / 79) * 100, 51.9, 0.05), `${((41 / 79) * 100).toFixed(1)}%`)
chk('C15 lookup slip 3761 = 2 reads, 79/2 = 39.5x', near(79 / 2, 39.5))
chk('C16 height-2 capacity 509 x 127 = 64,643', FAN * REC === 64643)
chk('C17 a 1024 B page: 8k+4 <= 1000 -> k = 124, fanout 125', Math.floor((1000 - 4) / 8) === 124)
chk('C18 8 B keys + 8 B ptrs on the club page: (4072-8)/16 = 254 keys, fanout 255', Math.floor((USABLE - 8) / 16) === 254)
chk('C19 2/3-fill leaves for 20,000 rows = ceil(20000/84) = 239', Math.ceil(20000 / FILL23) === 239)
chk('C20 90%-fill bulk leaves = ceil(10000/114) = 88 (floor(127x0.9) = 114)', Math.floor(REC * 0.9) === 114 && Math.ceil(SLIPS / 114) === 88)

/* ---------------- G. format floors (PENDS until the part exists) ---------------- */
const PART = join(import.meta.dir, 'part-db6B.ts')
const KEY = [0, 1, 3, 0, 4]
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf-8')
  const quizSeg = src.split("kind: 'quiz'")[1]?.split('kind:')[0] ?? ''
  const ans = [...quizSeg.matchAll(/answer:\s*(\d)/g)].map((m) => Number(m[1]))
  chk('G01 quiz 5 items, key pinned [0,1,3,0,4]', ans.length === 5 && JSON.stringify(ans) === JSON.stringify(KEY), JSON.stringify(ans))
  const exSeg = src.split("kind: 'exercises'")[1] ?? ''
  const marks = [...exSeg.matchAll(/level:\s*'L(\d)'/g)]
  const census: Record<number, number> = {}
  for (let i = 0; i < marks.length; i++) {
    const segEnd = i + 1 < marks.length ? marks[i + 1].index : exSeg.length
    const seg = exSeg.slice((marks[i].index ?? 0), segEnd)
    const qs = [...seg.matchAll(/solution:\s*\[/g)].length
    const lv = Number(marks[i][1])
    census[lv] = (census[lv] ?? 0) + qs
  }
  const seq = [1, 2, 3, 4, 5, 6].map((l) => census[l] ?? 0).join('/')
  chk('G02 15 exercises census 2/3/3/3/2/2', seq === '2/3/3/3/2/2', seq)
  chk('G03 15 steps-array solutions', ([...exSeg.matchAll(/solution:\s*\[/g)].length) === 15)
  chk('G04 every solution opens Sol.', [...exSeg.matchAll(/'Sol\. /g)].length >= 15)
  const bodyFigs = (src.match(/kind: 'figure'/g) ?? []).length
  chk('G05 body figures >= 4', bodyFigs >= 4, `${bodyFigs}`)
  const qFig = (src.match(/figures:\s*\[/g) ?? []).length
  chk('G06 >= 3 questions carry figures arrays', qFig >= 3, `${qFig}`)
  {
    try {
      const cleaned = src.replace(/export \{[^}]*\}/, '')
      const js = new Bun.Transpiler({ loader: 'ts' }).transformSync(cleaned)
      const fn = new Function(`${js}; return lessonDb6B`)
      const lesson = fn() as Parameters<typeof countLessonWords>[0]
      chk('G07 word floor >= 6300', countLessonWords(lesson) >= 6300, `${countLessonWords(lesson)}`)
    } catch (err) {
      chk('G07 word floor >= 6300', false, `eval failed: ${err}`)
    }
  }
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((x) => x[0].toLowerCase())
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const bad = [...new Set(hexes.filter((h) => !slate.has(h)))]
  chk('G08 the DLD slate 11-hex census', bad.length === 0, bad.join(','))
  const svgArgs = [...src.matchAll(/db6BTxt\(([^)]*)\)/gs)].map((x) => x[1])
  chk('G09 no caret in SVG text args', svgArgs.every((s) => !s.includes('^')))
  chk('G10 no $ in SVG text args', svgArgs.every((s) => !s.includes('$')))
  chk('G11 U+2212 present', src.includes('\u2212'))
  const lone = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((x) => x[0]).filter((t) => !t.startsWith('\\n') && !t.startsWith('\\t'))
  chk('G12 no lone backslash-letter TeX escapes', lone.length === 0, lone.slice(0, 4).join(' '))
  const caps = [...src.matchAll(/caption:\s*'([^']+)'/g)].map((x) => x[1])
  chk('G13 no caption begins with Figure-N', caps.every((c) => !/^Figure\s*\d/.test(c)))
  chk('G14 ids + prereqs pinned', src.includes("'db-b-plus-trees'") && src.includes("'db-page-discipline'"))
  chk('G15 sources cite the ch.6 ground', src.includes('cs-db-sks7e-ch9-10') && src.includes('cs-db-gate-s9'))
} else {
  PEND.push('G part-db6B.ts not on disk yet — format floors PEND')
}

/* ---------------- report ---------------- */
console.log(`CENSUS v-db6B: ${OK.length} pass · ${PEND.length} pending · ${FAIL.length} fail of ${OK.length + FAIL.length} checked`)
for (const f of FAIL) console.log('  FAIL ' + f)
for (const p of PEND) console.log('  PEND ' + p)
if (FAIL.length > 0) process.exit(1)
