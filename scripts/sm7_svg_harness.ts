/* scripts/sm7_svg_harness.ts — ENG RUN 30 amendment-16 SVG audit for
 * strength-of-materials ch.7 'Transformation of Stress and Strain' (32
 * figures: 6 body + 2 solution per seat x 4 seats som701..som704).
 *
 * PRE-ASSEMBLY: ch-07.ts does not exist yet, so the harness rides the FOUR
 * WIP PART FILES (docs/research/sm-ch07-wip/part-som701..704.ts), reaching
 * the figures exactly the way sm6_svg_harness.ts reaches ch.6's (lesson
 * blocks: kind 'figure' = body figures; `figures` fields on example/exercise
 * question blocks = solution figures). Each part is loaded defensively: a
 * seat still in flight is reported as a harness issue instead of crashing
 * the audit, so round-1 findings for the landed seats still reach the
 * orchestrator (who owns all at-source fixes).
 *
 * Two passes in one script:
 *   1. THE STATIC ROUND-1 AUDIT (this run, exit nonzero on issues) — per SVG
 *      string: viewBox present with role="img" + aria-label; every <text>
 *      font-size >= 9.5; badge circles r >= 10.5 with dark-on-light contrast;
 *      angle brackets NOT raw inside <text> content (&lt;/&gt; = PASS, the
 *      injected-svg law); text-overflow estimate chars x font-size x 0.62
 *      checked against the viewBox with the page detector's zone logic
 *      (audit-svg-overlaps.page.js: CLIP tolerance 1.5px, intentional
 *      rect-plate/ring containment, geometry CLIP for rect/circle/line/
 *      polygon/polyline — the same zone model, carried to static strings);
 *      the DLD palette census (same allowed-colors list the sm6 verifier
 *      enforces, zero strays).
 *   2. THE GLYPH-ACCURATE SECOND PASS (kept from the sm6 harness): the
 *      collected figures are rendered into /tmp/sm7-svg-page.html for the
 *      agent-browser ride of scripts/audit-svg-overlaps.page.js — the REAL
 *      bbox detector (TEXT/TEXT, TEXT/PATH, TEXT/LINE, TEXT/CIRCLE,
 *      TEXT/RECT, SMUDGE/SELF-HALO, TINY/BADGE, TINY/PILL) that needs live
 *      layout.
 *
 * Run: bun scripts/sm7_svg_harness.ts
 * Then (second pass): agent-browser open file:///tmp/sm7-svg-page.html
 *                     agent-browser eval "$(cat scripts/audit-svg-overlaps.page.js)" > /tmp/sm7-svg-audit.json
 */
import { writeFileSync, readFileSync } from 'fs'

type ExQ = { q?: string; solution?: unknown; figures?: { svg?: string; caption?: string }[] }
type AnyBlock = { kind?: string; svg?: string; figures?: { svg?: string; caption?: string }[]; sets?: { questions?: ExQ[] }[] }
type Fig = { seat: string; num: string; tag: string; cap: string; svg: string }
type Issue = { seat: string; tag: string; type: string; detail: string }

const PARTS = [
  { seat: 'som701', num: '7.1', file: 'part-som701', exp: 'lessonSom701' },
  { seat: 'som702', num: '7.2', file: 'part-som702', exp: 'lessonSom702' },
  { seat: 'som703', num: '7.3', file: 'part-som703', exp: 'lessonSom703' },
  { seat: 'som704', num: '7.4', file: 'part-som704', exp: 'lessonSom704' },
]

// the DLD slate census — the same allowed-colors list the sm6 verifier enforces
const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
  '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']

// zone constants carried EXACTLY from scripts/audit-svg-overlaps.page.js
const CLIP = 1.5        // viewBox overflow tolerance (px)
const TEXT_FLOOR = 9.5  // house floor for any svg <text>
const BADGE_FLOOR = 10.5 // min r for a circled number badge (amendment 16)
const LIGHT = 0.5       // luminance split for the dark-on-light badge law

const lum = (c: string | null | undefined): number | null => {
  if (!c) return null
  const s = c.trim().toLowerCase()
  if (s === 'none' || s === 'transparent') return null
  let m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(s)
  if (m) return (0.2126 * parseInt(m[1] + m[1], 16) + 0.7152 * parseInt(m[2] + m[2], 16) + 0.0722 * parseInt(m[3] + m[3], 16)) / 255
  m = /^#([0-9a-f]{6})$/.exec(s)
  if (m) return (0.2126 * parseInt(m[1].slice(0, 2), 16) + 0.7152 * parseInt(m[1].slice(2, 4), 16) + 0.0722 * parseInt(m[1].slice(4, 6), 16)) / 255
  m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(s)
  if (m) return (0.2126 * +m[1] + 0.7152 * +m[2] + 0.0722 * +m[3]) / 255
  return null
}
const attrNum = (t: string, name: string): number => {
  const m = new RegExp(`${name}\\s*=\\s*"([\\d.eE+-]+)"`).exec(t)
  return m ? parseFloat(m[1]) : NaN
}
const attrStr = (t: string, name: string): string | null => {
  const m = new RegExp(`${name}\\s*=\\s*"([^"]*)"`).exec(t)
  return m ? m[1] : null
}
const short = (s: string, n = 44) => s.replace(/\s+/g, ' ').trim().slice(0, n)

// ---- figure collection: the sm6_svg_harness reach, with F#/S# tags ----
const collect = (seat: string, num: string, blocks: AnyBlock[], figs: Fig[]) => {
  let f = 0
  let s = 0
  for (const b of blocks) {
    if (b.kind === 'figure' && b.svg) { f++; figs.push({ seat, num, tag: `F${f}`, cap: '', svg: b.svg }) }
    if (b.figures) for (const g of b.figures) if (g.svg) { s++; figs.push({ seat, num, tag: `S${s}`, cap: g.caption || '', svg: g.svg }) }
    if (b.sets) for (const st of b.sets) for (const q of st.questions ?? [])
      if (q.figures) for (const g of q.figures) if (g.svg) { s++; figs.push({ seat, num, tag: `S${s}`, cap: g.caption || '', svg: g.svg }) }
  }
}

// ---- the static audit of one svg string ----
const auditSvg = (fig: Fig, issues: Issue[]) => {
  const svg = fig.svg
  const open = /<svg\b([^>]*)>/.exec(svg)
  if (!open) { issues.push({ seat: fig.seat, tag: fig.tag, type: 'NO-SVG', detail: 'no <svg> open tag found' }); return }
  const head = open[1]
  const vb = attrStr(head, 'viewBox')
  if (!vb) issues.push({ seat: fig.seat, tag: fig.tag, type: 'NO-VIEWBOX', detail: 'viewBox attribute missing' })
  if (!/\brole\s*=\s*"img"/.test(head)) issues.push({ seat: fig.seat, tag: fig.tag, type: 'NO-ROLE', detail: 'role="img" missing on <svg>' })
  const aria = attrStr(head, 'aria-label')
  if (!aria || !aria.trim()) issues.push({ seat: fig.seat, tag: fig.tag, type: 'NO-ARIA', detail: 'aria-label missing or empty on <svg>' })
  const dims = vb ? vb.split(/[\s,]+/).map(Number) : []
  const minX = dims.length === 4 ? dims[0] : 0
  const minY = dims.length === 4 ? dims[1] : 0
  const W = dims.length === 4 ? dims[2] : NaN
  const H = dims.length === 4 ? dims[3] : NaN
  if (vb && dims.length === 4 && !(W > 0 && H > 0)) issues.push({ seat: fig.seat, tag: fig.tag, type: 'BAD-VIEWBOX', detail: `viewBox "${vb}" has non-positive width/height` })

  // circles first (badge zone model): circle census of this svg
  const circles: { cx: number; cy: number; r: number; fill: string | null }[] = []
  for (const m of svg.matchAll(/<circle\b([^>]*)\/?>/g)) {
    const cx = attrNum(m[1], 'cx'), cy = attrNum(m[1], 'cy'), r = attrNum(m[1], 'r')
    if (!Number.isNaN(cx) && !Number.isNaN(cy) && !Number.isNaN(r)) circles.push({ cx, cy, r, fill: attrStr(m[1], 'fill') })
  }
  const rects: { x: number; y: number; w: number; h: number }[] = []
  for (const m of svg.matchAll(/<rect\b([^>]*)\/?>/g)) {
    const x = attrNum(m[1], 'x'), y = attrNum(m[1], 'y'), w = attrNum(m[1], 'width'), h = attrNum(m[1], 'height')
    if (!Number.isNaN(x) && !Number.isNaN(y) && !Number.isNaN(w) && !Number.isNaN(h)) rects.push({ x, y, w, h })
  }

  // per-<text> checks
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const t = m[1]
    const raw = m[2]
    const s = raw.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    const fs = attrNum(t, 'font-size')
    const x = attrNum(t, 'x') || 0
    const y = attrNum(t, 'y') || 0
    const anchor = attrStr(t, 'anchor') ?? attrStr(t, 'text-anchor') ?? 'start'
    const fill = attrStr(t, 'fill')
    if (Number.isNaN(fs) || fs <= 0) {
      issues.push({ seat: fig.seat, tag: fig.tag, type: 'TEXT/fs', detail: `'${short(s)}' has no parseable font-size attribute (floor ${TEXT_FLOOR})` })
    } else if (fs < TEXT_FLOOR - 1e-9) {
      issues.push({ seat: fig.seat, tag: fig.tag, type: 'TEXT/fs', detail: `font-size ${fs} < ${TEXT_FLOOR} — '${short(s)}'` })
    }
    if (/[<>]/.test(raw)) {
      issues.push({ seat: fig.seat, tag: fig.tag, type: 'TEXT/raw-angle', detail: `'${short(s)}' carries a raw < or > inside <text> — escape as &lt;/&gt; (the injected-svg law)` })
    }
    // the 0.62-em overflow estimate vs the viewBox zone (CLIP 1.5 tolerance,
    // the audit-svg-overlaps.page.js zone logic carried to static strings)
    if (!Number.isNaN(fs) && fs > 0 && !Number.isNaN(W)) {
      const w = s.length * fs * 0.62
      const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
      const x1 = x0 + w
      const inRect = rects.some((rc) => x0 >= rc.x - 1 && x1 <= rc.x + rc.w + 1 && y - fs * 0.8 >= rc.y - 1 && y + fs * 0.25 <= rc.y + rc.h + 1)
      if (!inRect && (x0 < minX - CLIP || x1 > minX + W + CLIP || y < minY - CLIP || y > minY + H + CLIP)) {
        issues.push({ seat: fig.seat, tag: fig.tag, type: 'CLIP/text', detail: `'${short(s)}' est box [${(Math.round(x0 * 10) / 10)}..${(Math.round(x1 * 10) / 10)}] baseline ${y} vs viewBox [${minX},${minY},${W},${H}] (chars x ${fs} x 0.62)` })
      }
      // badge zone: a circle enclosing this text is a numbered badge
      const top = y - fs * 0.8
      const bot = y + fs * 0.25
      for (const c of circles) {
        const enc = x0 >= c.cx - c.r + 1 && x1 <= c.cx + c.r - 1 && top >= c.cy - c.r + 1 && bot <= c.cy + c.r - 1
        if (!enc) continue
        if (c.r < BADGE_FLOOR - 1e-9) issues.push({ seat: fig.seat, tag: fig.tag, type: 'BADGE/r', detail: `badge circle r ${c.r} < ${BADGE_FLOOR} around '${short(s)}' at (${c.cx},${c.cy})` })
        const cl = lum(c.fill)
        const tl = lum(fill)
        if (cl !== null && tl !== null && !(cl >= LIGHT && tl <= LIGHT)) {
          issues.push({ seat: fig.seat, tag: fig.tag, type: 'BADGE/contrast', detail: `badge at (${c.cx},${c.cy}) fill ${c.fill} (lum ${Math.round(cl * 100) / 100}) vs text ${fill} (lum ${Math.round(tl * 100) / 100}) — the digit must sit dark-on-light` })
        }
        break
      }
    }
  }

  // geometry CLIP (the page detector's zone law for shapes; paths need live
  // layout and stay on the agent-browser second pass)
  if (!Number.isNaN(W)) {
    const R = minX + W, B = minY + H
    const out = (px: number, py: number) => px < minX - CLIP || py < minY - CLIP || px > R + CLIP || py > B + CLIP
    for (const rc of rects) {
      if (out(rc.x, rc.y) || out(rc.x + rc.w, rc.y + rc.h)) issues.push({ seat: fig.seat, tag: fig.tag, type: 'CLIP/rect', detail: `rect [${rc.x},${rc.y},${rc.w},${rc.h}] crosses the viewBox [${minX},${minY},${W},${H}]` })
    }
    for (const c of circles) {
      if (out(c.cx - c.r, c.cy) || out(c.cx + c.r, c.cy) || out(c.cx, c.cy - c.r) || out(c.cx, c.cy + c.r)) issues.push({ seat: fig.seat, tag: fig.tag, type: 'CLIP/circle', detail: `circle (${c.cx},${c.cy}) r ${c.r} crosses the viewBox [${minX},${minY},${W},${H}]` })
    }
    for (const m of svg.matchAll(/<line\b([^>]*)\/?>/g)) {
      const x1 = attrNum(m[1], 'x1'), y1 = attrNum(m[1], 'y1'), x2 = attrNum(m[1], 'x2'), y2 = attrNum(m[1], 'y2')
      if (!Number.isNaN(x1) && !Number.isNaN(y1) && !Number.isNaN(x2) && !Number.isNaN(y2) && (out(x1, y1) || out(x2, y2))) issues.push({ seat: fig.seat, tag: fig.tag, type: 'CLIP/line', detail: `line (${x1},${y1})-(${x2},${y2}) crosses the viewBox [${minX},${minY},${W},${H}]` })
    }
    for (const m of svg.matchAll(/<(polyline|polygon)\b[^>]*\bpoints\s*=\s*"([^"]*)"[^>]*\/?>/g)) {
      const pts = m[2].trim().split(/[\s,]+/).map(Number)
      for (let i = 0; i + 1 < pts.length; i += 2) {
        if (!Number.isNaN(pts[i]) && !Number.isNaN(pts[i + 1]) && out(pts[i], pts[i + 1])) {
          issues.push({ seat: fig.seat, tag: fig.tag, type: `CLIP/${m[1]}`, detail: `${m[1]} point (${pts[i]},${pts[i + 1]}) crosses the viewBox [${minX},${minY},${W},${H}]` })
          break
        }
      }
    }
  }

  // the DLD palette census — zero strays
  const hexes = [...new Set((svg.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
  for (const h of hexes) {
    if (!DLD.includes(h)) issues.push({ seat: fig.seat, tag: fig.tag, type: 'PALETTE/stray', detail: `color ${h} is outside the DLD slate (${(svg.match(new RegExp(h, 'gi')) ?? []).length} uses)` })
  }
}

// ---- load the four wip parts (defensively: a seat in flight is an issue,
// not a crash) and collect their figures the sm6 way ----
const figs: Fig[] = []
const missing: string[] = []
for (const p of PARTS) {
  try {
    const mod = (await import(`../docs/research/sm-ch07-wip/${p.file}`)) as Record<string, unknown>
    const lesson = mod[p.exp] as unknown as { blocks: AnyBlock[] } | undefined
    if (!lesson || !Array.isArray((lesson as { blocks?: unknown[] }).blocks)) throw new Error(`export ${p.exp} missing or has no blocks`)
    collect(p.seat, p.num, lesson.blocks, figs)
  } catch (e) {
    missing.push(`${p.seat} (${p.num}, ${p.file}.ts): ${(e as Error).message.split('\n')[0]}`)
  }
}

// ---- line-ish locations: anchor each figure to its part-file source line ----
const lineOf = (file: string, needle: string): number => {
  try {
    const lines = readFileSync(`docs/research/sm-ch07-wip/${file}.ts`, 'utf8').split('\n')
    const n = needle.replace(/\s+/g, ' ').trim().slice(0, 48)
    if (!n) return NaN
    for (let i = 0; i < lines.length; i++) if (lines[i].includes(n)) return i + 1
  } catch { /* part unreadable */ }
  return NaN
}

const issues: Issue[] = []
for (const p of PARTS) {
  if (missing.some((m) => m.startsWith(p.seat))) {
    issues.push({ seat: p.seat, tag: 'PART', type: 'PART/missing', detail: missing.find((m) => m.startsWith(p.seat))! })
    continue
  }
  for (const fig of figs.filter((f) => f.seat === p.seat)) auditSvg(fig, issues)
}

// ---- report, grouped by figure ----
console.log('== sm7_svg_harness: amendment-16 static audit — strength-of-materials ch.7 (32 figures) ==')
console.log('view: PRE-ASSEMBLY — rides docs/research/sm-ch07-wip/part-som701..704.ts')
for (const m of missing) console.log(`part MISSING: ${m}`)

let total = 0
for (const p of PARTS) {
  const seatFigs = figs.filter((f) => f.seat === p.seat)
  const seatIssues = issues.filter((i) => i.seat === p.seat)
  console.log(`\n--- ${p.seat} (lesson ${p.num}) — ${seatFigs.length} figures, ${seatIssues.length} issues ---`)
  if (!seatFigs.length && !seatIssues.length) console.log('  (no figures collected — check the part export)')
  for (const fig of seatFigs) {
    const fi = issues.filter((i) => i.seat === fig.seat && i.tag === fig.tag)
    const aria = attrStr(/<svg\b([^>]*)>/.exec(fig.svg)?.[1] ?? '', 'aria-label') ?? ''
    const file = `part-${fig.seat}`
    const ln = lineOf(file, aria) ?? NaN
    const cap = fig.cap ? ` cap '${short(fig.cap, 60)}'` : ''
    console.log(`  ${fig.tag} [${fig.tag.startsWith('F') ? 'body' : 'solution'}] ${file}.ts:${Number.isNaN(ln) ? '?' : 'L' + ln}${cap}`)
    if (!fig.cap && aria) console.log(`      aria '${short(aria, 72)}'`)
    for (const i of fi) { console.log(`      ISSUE ${i.type}: ${i.detail}`); total++ }
  }
  const partIssues = seatIssues.filter((i) => i.tag === 'PART')
  for (const i of partIssues) { console.log(`  ISSUE ${i.type}: ${i.detail}`); total++ }
}

// ---- the sm6 render-page step: the glyph-accurate agent-browser second pass ----
const page = `<!doctype html><html><head><meta charset="utf-8"><style>
body { margin: 0; padding: 20px; background: #fff; }
figure { margin: 0 0 30px 0; max-width: 740px; }
figure svg { width: 100%; height: auto; display: block; }
</style></head><body>
${figs.map((f) => `<figure data-lesson="${f.seat}" data-cap="${f.cap.replace(/"/g, '&quot;')}">${f.svg}</figure>`).join('\n')}
</body></html>`
writeFileSync('/tmp/sm7-svg-page.html', page)

console.log(`\nsummary: ${figs.length}/${PARTS.length * 8} figures collected, ${issues.length} figure-grouped issues (${total} counted), ${missing.length} part(s) missing`)
const perSeat = PARTS.map((p) => `${p.seat} ${issues.filter((i) => i.seat === p.seat).length}`).join(', ')
console.log(`per-seat: ${perSeat}`)
console.log(`wrote /tmp/sm7-svg-page.html with ${figs.length} svgs — glyph-accurate second pass:`)
console.log('  agent-browser open file:///tmp/sm7-svg-page.html')
console.log('  agent-browser eval "$(cat scripts/audit-svg-overlaps.page.js)" > /tmp/sm7-svg-audit.json')
if (issues.length) {
  console.log(`exit 1 — issues exist; the orchestrator owns the at-source fixes (re-run until 0)`)
  process.exit(1)
}
console.log('exit 0 — static audit clean')
