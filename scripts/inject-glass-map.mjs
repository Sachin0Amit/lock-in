#!/usr/bin/env node
/**
 * Inject the generated liquid-glass displacement map (base64 PNG) into
 * src/components/library/glass.tsx, replacing the __DISPLACEMENT_MAP__
 * placeholder. Run once after regenerating the map; idempotent.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const MAP_PATH = process.argv[2] ?? '/tmp/lg-displacement.b64'
const TARGET = new URL('../src/components/library/glass.tsx', import.meta.url).pathname

const b64 = readFileSync(MAP_PATH, 'utf8').trim()
let src = readFileSync(TARGET, 'utf8')

if (!src.includes('__DISPLACEMENT_MAP__')) {
  // already injected — swap the existing data URI for the fresh one
  src = src.replace(
    /const DISPLACEMENT_MAP = 'data:image\/png;base64,[^']+'/,
    `const DISPLACEMENT_MAP = 'data:image/png;base64,${b64}'`,
  )
} else {
  src = src.replace('__DISPLACEMENT_MAP__', b64)
}
writeFileSync(TARGET, src)
console.log('injected', b64.length, 'chars into', TARGET)
