#!/usr/bin/env bash
# adjudicate_os1.sh — render the three VLM-flagged OS ch.1 figures STANDALONE
# (no page context, no scroll artifacts) and re-audit each with the vision
# model: 11 storage-ladder (Q1 solution fig), 12 mode-transition (body fig 1),
# 12 algorithm/code figure (flagged f3). Adjudication instrument per the RUN
# 22 precedent (crop artifacts vs real defects).
set -u
OUT=/tmp/adjudicate-os1
rm -rf "$OUT"; mkdir -p "$OUT"

cd /home/z/my-project

# extract the SVGs from the assembled ch-01.ts by builder name via bun eval
bun -e '
const { chapter1 } = await import("./src/data/library/books/computer-science/operating-systems/ch-01.ts")
const fs = require("fs")
const targets = [
  { file: "/tmp/adjudicate-os1/ladder.svg", match: (l, svg) => l === 0 && /storage ladder from KB to PB/.test(svg) },
  { file: "/tmp/adjudicate-os1/mode.svg",  match: (l, svg) => l === 1 && /mode bit|user.*kernel|kernel.*user/i.test(svg) },
  { file: "/tmp/adjudicate-os1/code.svg",  match: (l, svg) => l === 1 && (svg.includes("write(1") || svg.includes("code") || /algorithm/i.test(svg)) },
]
let found = { ladder: false, mode: false, code: false }
for (let li = 0; li < chapter1.lessons.length; li++) {
  const L = chapter1.lessons[li]
  const collect = (svg, where) => {
    for (const t of targets) {
      if (!found[t.file.split("/").pop().replace(".svg","")] && t.match(li, svg)) {
        fs.writeFileSync(t.file, svg)
        found[t.file.split("/").pop().replace(".svg","")] = true
        console.log("wrote", t.file, "from lesson", li, "at", where)
      }
    }
  }
  for (const b of L.blocks) {
    if (b.kind === "figure") collect(b.svg, "body")
    if (b.kind === "example" && b.figures) for (const f of b.figures) collect(f.svg, "example")
    if (b.kind === "exercises") for (const s of b.sets) for (const q of s.questions) if (q.figures) for (const f of q.figures) collect(f.svg, "exercise")
  }
}
console.log("found:", JSON.stringify(found))
'

# wrap each in a minimal page and screenshot it at natural size
for N in ladder mode code; do
  [ -f "$OUT/$N.svg" ] || { echo "MISSING $N"; continue; }
  W=$(python3 -c "
import re, sys
t = open('$OUT/$N.svg').read()
m = re.search(r'viewBox=\"([-\d. ]+)\"', t)
vb = [float(x) for x in m.group(1).split()]
w = int(vb[2] + vb[0]); h = int(vb[3] + vb[1])
print(f'{max(w+30, 420)} {h+30}')")
  WW=$(echo $W | cut -d' ' -f1); HH=$(echo $W | cut -d' ' -f2)
  cat > "$OUT/$N.html" <<EOF
<!doctype html><html><head><style>
body { margin: 15px; background: #fffdf5; }
svg { max-width: ${WW}px; height: auto; }
</style></head><body>
$(cat "$OUT/$N.svg")
</body></html>
EOF
  agent-browser open "file://$OUT/$N.html" >/dev/null 2>&1 || true
  agent-browser set viewport $WW $HH >/dev/null 2>&1 || true
  agent-browser wait 800 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/$N.png" >/dev/null 2>&1 || true
  echo "rendered $N ($WW x $HH)"
done
agent-browser close >/dev/null 2>&1 || true

# audit each standalone render
for N in ladder mode code; do
  [ -f "$OUT/$N.png" ] || continue
  echo "=== AUDIT $N ==="
  z-ai vision -p "This is a standalone render of one teaching SVG figure at natural size on a warm paper background. Answer strictly: (1) Is ANY text or shape clipped at the image edges? (2) Does any line strike through any label? (3) Is any text overlapping other text or shapes? (4) Is everything legible? End with exactly one line: VERDICT: CLEAN or VERDICT: DEFECT - <one short sentence>." -i "$OUT/$N.png" 2>/dev/null > "$OUT/$N.audit.txt"
  grep -o 'VERDICT: [^"]*' "$OUT/$N.audit.txt" | tail -1
  grep -o '"content": "[^"]*"' "$OUT/$N.audit.txt" | head -1 | cut -c1-600 || true
done
