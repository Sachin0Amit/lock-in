/**
 * gen_geo8_audit_page.ts — render every ch-08 SVG from source into a standalone
 * page (exact file bytes, no dev-server staleness) for the real-render overlap
 * detector. Output: /tmp/geo11-audit.html — figures tagged with their DOM order
 * and lesson, exactly the order the VLM sweep shoots.
 */
import { chapter11 } from '/home/z/my-project/src/data/library/books/mathematics/geometry/ch-11'

type Fig = { lesson: string; idx: number; cap: string; svg: string }

const figs: Fig[] = []
for (const lesson of chapter11.lessons) {
  let idx = 0
  for (const b of lesson.blocks as any[]) {
    if (b.kind === 'figure') figs.push({ lesson: lesson.id, idx: idx++, cap: (b.caption || '').slice(0, 60), svg: b.svg })
    if (b.kind === 'example') for (const f of b.figures ?? []) figs.push({ lesson: lesson.id, idx: idx++, cap: (f.caption || '').slice(0, 60), svg: f.svg })
    if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) figs.push({ lesson: lesson.id, idx: idx++, cap: (f.caption || '').slice(0, 60), svg: f.svg })
  }
}

const html = `<!doctype html><html><head><meta charset="utf-8">
<style>body{margin:0;background:#fff}figure{margin:8px;max-width:640px}svg{width:640px;height:auto;display:block}</style>
</head><body>
${figs.map((f) => `<figure data-cap="${f.lesson}#${f.idx} ${f.cap.replace(/"/g, '')}">${f.svg}</figure>`).join('\n')}
</body></html>`

await Bun.write('/tmp/geo11-audit.html', html)
console.log(`wrote /tmp/geo11-audit.html with ${figs.length} figures`)
for (const f of figs) console.log(`  ${f.lesson}#${f.idx}  ${f.cap}`)
