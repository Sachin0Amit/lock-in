#!/usr/bin/env python3
"""census_pf7.py — extract the real values from the six green ch.7 parts
so assemble_pf7.py's Z census asserts reality (orchestrator pre-flight)."""
import re, json, subprocess, os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pf-ch07-wip")

# quick JS census via bun: word counts, quiz keys, prereqs, sources, figures
JS = r"""
import { countLessonWords } from '../../../src/data/library/types'
const mods = await Promise.all([1,2,3,4,5,6].map(async (n) => (await import(`./part-pf70${n}`))[`lessonPf70${n}`]))
for (const l of mods) {
  const quiz = l.blocks.find((b) => b.kind === 'quiz')
  const ex = l.blocks.find((b) => b.kind === 'exercises')
  const body = l.blocks.filter((b) => b.kind === 'figure').length
  let sol = 0
  for (const b of l.blocks) if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
  const qcount = ex ? ex.sets.reduce((a, s) => a + s.questions.length, 0) : 0
  const levels = ex ? ex.sets.map((s) => s.level).join(',') : ''
  console.log(JSON.stringify({ id: l.id, number: l.number, title: l.title, words: countLessonWords(l), quizKey: quiz ? quiz.items.map((i) => i.answer) : [], body, sol, qcount, levels, prereqs: l.prerequisites ?? [], sources: l.sources, concepts: l.concepts.length }))
}
"""
open(os.path.join(WIP, "_census.mjs"), "w").write(JS)
out = subprocess.run(["bun", "run", os.path.join(WIP, "_census.mjs")], capture_output=True, text=True, cwd=ROOT)
print(out.stdout)
if out.returncode != 0:
    print(out.stderr[-2000:])
total = 0
for line in out.stdout.strip().splitlines():
    d = json.loads(line)
    total += d["words"]
print(f"CHAPTER WORDS TOTAL: {total}")
os.remove(os.path.join(WIP, "_census.mjs"))
