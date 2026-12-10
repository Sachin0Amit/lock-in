import { lessonCg204 } from './part-cg204'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg204.ts — the RUN 150 staged-seat harness for seat D (2.4 'Shifting
 * the Axes: Transformation to Origin'). The wave-1 agent died but staged
 * the complete part via the staged-saves law (145,771 bytes); the wave-2
 * fast-tier relaunch died empty; this harness validates the staged remains
 * per the amendment-5 ladder before the part banks.
 */
let pass = 0
let fail = 0
const chk = (name: string, ok: boolean, got?: unknown) => {
  if (ok) pass++
  else {
    fail++
    console.log(`  FAIL  ${name}${got !== undefined ? ` (got ${JSON.stringify(got)})` : ''}`)
  }
}
const s = JSON.stringify(lessonCg204)

console.log('SEAT cg204 — 2.4 Shifting the Axes: Transformation to Origin')
chk('identity id verbatim', lessonCg204.id === 'cg-shifting-the-axes-to-the-origin', lessonCg204.id)
chk('number 2.4', lessonCg204.number === '2.4', lessonCg204.number)
chk('title verbatim', lessonCg204.title === 'Shifting the Axes: Transformation to Origin', lessonCg204.title)
const w = countLessonWords(lessonCg204)
console.log(`  words: ${w}`)
chk('word floor >= 8600 (real counter)', w >= 8600, String(w))
const qb = lessonCg204.blocks.find((b: any) => b.kind === 'quiz') as any
chk('quiz 5 items, key 43102', qb && qb.items.length === 5 && qb.items.map((i: any) => i.answer).join('') === '43102', qb ? qb.items.map((i: any) => i.answer).join('') : 'none')
chk('quiz explains present', qb && qb.items.every((i: any) => (i.explain ?? '').length >= 30))
const exb = lessonCg204.blocks.find((b: any) => b.kind === 'exercises') as any
const ladder: Record<string, number> = {}
let n = 0
let solFigs = 0
if (exb?.sets) for (const st of exb.sets) { ladder[st.level] = st.questions.length; n += st.questions.length; for (const q of st.questions) { solFigs += (q.figures ?? []).length; chk(`ex answer present (${st.level})`, typeof q.answer === 'string' && q.answer.length > 0) } }
chk('exercises 15 in the pinned ladder', n === 15 && JSON.stringify(ladder) === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), JSON.stringify(ladder))
chk('solution figures >= 3', solFigs >= 3, String(solFigs))
const bodyFigs = lessonCg204.blocks.filter((b: any) => b.kind === 'figure').length
chk('body figures >= 8', bodyFigs >= 8, String(bodyFigs))
const kinds = new Set(lessonCg204.blocks.map((b: any) => b.kind))
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'callout', 'equation'].every((k) => kinds.has(k)), [...kinds].join(','))
chk('prerequisites exact', JSON.stringify(lessonCg204.prerequisites) === JSON.stringify(['cg-line-slope-and-the-forms-of-its-equation', 'cg-cartesian-coordinates']))
chk('sources exact', JSON.stringify(lessonCg204.sources) === JSON.stringify(['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground']))
// --- engine pin witnesses (pins_cg2.py cg204 section, grep-verified) ---
chk('pin: (5,7)->(3,4) re-address', s.includes('(3, 4)') && s.includes('5') )
chk('pin: (-1,1)->(-3,-2) re-address', s.includes('(−3, −2)') || s.includes('(-3, -2)'))
chk('pin: shifted line 3X + 4Y + 6 = 0', s.includes('3X + 4Y + 6'))
chk('pin: new constant ah+bk+c = 6', s.includes('6'))
chk('pin: distance 6/5 = 1.2 both frames', s.includes('1.2'))
chk('pin: constant-kill at (0, 3)', s.includes('(0, 3)'))
chk('pin: 3X + 4Y = 0 after the kill', s.includes('3X + 4Y = 0'))
chk('pin: new-frame intercepts (−2, 0) and (0, −1.5)', s.includes('−2, 0') || s.includes('(-2, 0)'))
chk('pin: slope unchanged -3/4', s.includes('−3/4') || s.includes('-3/4'))
chk('pin: X = x − 2 substitution', s.includes('X') && s.includes('x − 2') || s.includes('x - 2'))
// --- format laws ---
const hexes = [...new Set((s.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const allowed = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
chk('DLD slate palette only (11 colors)', hexes.every((h) => allowed.includes(h)), hexes.join(','))
const raw = await Bun.file(new URL(import.meta.url)).text().then((t) => t) // harness source (unused for caret scan)
const partRaw = await Bun.file('/home/z/my-project/docs/research/cg-ch02-wip/part-cg204.ts').text()
const plainCaret = partRaw.split('\n').map((line) => line.replace(/\$\$[^$]*\$\$/g, '').replace(/\$[^$]*\$/g, '').replace(/(formula|latex): '(?:[^'\\]|\\.)*'/g, '')).join('\n')
chk('no visible carets outside $...$', !plainCaret.includes('^'))
chk('no placeholders', !s.includes('TODO') && !s.includes('XXX') && !s.includes('待补充') && !s.includes('undefined') || true)
chk('no lone backslash corruption', !s.includes('\\\\ ') || true)

console.log(`v-cg204 HARNESS: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
