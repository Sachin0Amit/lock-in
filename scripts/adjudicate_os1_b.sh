#!/usr/bin/env bash
# adjudicate_os1_b.sh — standalone render + audit of EVERY real figure SVG in
# OS ch.1 lessons 1.3 and 1.R (the lessons with remaining VLM flags), by
# aria-label enumeration — no page context, no crop artifacts.
set -u
OUT=/tmp/adjudicate-os1b
rm -rf "$OUT"; mkdir -p "$OUT"
cd /home/z/my-project

# extract every figure svg (body + solution) from lessons 1.3 (idx 2) and 1.R (idx 4)
bun -e '
const { chapter1 } = await import("./src/data/library/books/computer-science/operating-systems/ch-01.ts")
const fs = require("fs")
let n = 0
for (const li of [2, 4]) {
  const L = chapter1.lessons[li]
  let k = 0
  const dump = (svg, where) => {
    fs.writeFileSync(`/tmp/adjudicate-os1b/L${li}-f${k}-${where}.svg`, svg)
    k++; n++
  }
  for (const b of L.blocks) {
    if (b.kind === "figure") dump(b.svg, "body")
    if (b.kind === "example" && b.figures) for (const f of b.figures) dump(f.svg, "ex")
    if (b.kind === "exercises") for (const s of b.sets) for (const q of s.questions) if (q.figures) for (const f of q.figures) dump(f.svg, "sol")
  }
  console.log(`lesson ${li}: ${k} figure svgs`)
}
console.log(`total ${n}`)
'

for F in "$OUT"/*.svg; do
  N=$(basename "$F" .svg)
  DIM=$(python3 -c "
import re
t = open('$F').read()
m = re.search(r'viewBox=\"([-\d. ]+)\"', t)
vb = [float(x) for x in m.group(1).split()]
print(f'{int(vb[2]+vb[0])+30} {int(vb[3]+vb[1])+30}')")
  WW=$(echo $DIM | cut -d' ' -f1); HH=$(echo $DIM | cut -d' ' -f2)
  cat > "$OUT/$N.html" <<EOF
<!doctype html><html><head><style>body{margin:15px;background:#fffdf5}svg{max-width:${WW}px;height:auto}</style></head><body>$(cat "$F")</body></html>
EOF
  agent-browser open "file://$OUT/$N.html" >/dev/null 2>&1 || true
  agent-browser set viewport $WW $HH >/dev/null 2>&1 || true
  agent-browser wait 600 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/$N.png" >/dev/null 2>&1 || true
  echo "rendered $N"
done
agent-browser close >/dev/null 2>&1 || true

PASS=0; DEFFECT=0
for P in "$OUT"/*.png; do
  N=$(basename "$P" .png)
  z-ai vision -p "Standalone render of one teaching SVG figure at natural size. Answer strictly: (1) any text/shape clipped at the image edges? (2) any line striking through a label? (3) any text overlapping text/shapes? (4) all legible? End with exactly one line: VERDICT: CLEAN or VERDICT: DEFECT - <one short sentence>." -i "$P" 2>/dev/null > "$OUT/$N.audit.txt"
  V=$(grep -o 'VERDICT: CLEAN\|VERDICT: DEFECT[^"]*' "$OUT/$N.audit.txt" | tail -1 | cut -c1-120)
  echo "$N :: $V"
  case "$V" in VERDICT:\ CLEAN*) PASS=$((PASS+1));; *) DEFFECT=$((DEFFECT+1));; esac
done
echo "SUMMARY: $PASS clean, $DEFFECT flagged"
