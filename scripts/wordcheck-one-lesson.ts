#!/usr/bin/env bun
/**
 * wordcheck-one-lesson.ts — the ELI5 retrofit seats' word counter.
 * Prints the counted words of the FIRST Lesson export in the given
 * part file (countLessonWords from the repo's own types — the same
 * counter the census gate uses; quiz explanations and exercise
 * solutions included, $math$ excluded).
 *
 *   bun run scripts/wordcheck-one-lesson.ts <part-file.ts>
 */
import * as fs from 'fs'
import { pathToFileURL } from 'url'
const p = process.argv[2]
if (!p) { console.error('usage: bun run scripts/wordcheck-one-lesson.ts <part.ts>'); process.exit(1) }
const mod = await import(pathToFileURL(fs.realpathSync(p)).href)
const lesson = Object.values(mod).find((v: unknown) => !!v && typeof v === 'object' && 'blocks' in (v as Record<string, unknown>) && Array.isArray((v as { blocks: unknown }).blocks)) as import('../src/data/library/types').Lesson
if (!lesson) { console.error('no Lesson export found in ' + p); process.exit(1) }
const { countLessonWords } = await import('../src/data/library/types')
console.log(countLessonWords(lesson))
