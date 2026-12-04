#!/usr/bin/env bash
# svg-audit/run-audit.sh — in-browser deep audit of every written lesson.
# Resumable: state/audit-results.jsonl holds one line per audited lesson;
# already-audited lessons are skipped unless --force.
# Usage:
#   bash scripts/svg-audit/run-audit.sh                # full pass, resumable
#   bash scripts/svg-audit/run-audit.sh --chunk 100    # at most N lessons this run
#   bash scripts/svg-audit/run-audit.sh --only <id>... # specific lessons
#   bash scripts/svg-audit/run-audit.sh --force        # re-audit everything
set -u
cd /home/z/my-project
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
STATE="$HERE/state"
mkdir -p "$STATE"
RESULTS="$STATE/audit-results.jsonl"
touch "$RESULTS"

CHUNK=1000000
ONLY=()
FORCE=0
while [ $# -gt 0 ]; do
  case "$1" in
    --chunk) CHUNK="$2"; shift 2 ;;
    --only) shift; while [ $# -gt 0 ] && [ "${1#-}" = "$1" ]; do ONLY+=("$1"); shift; done ;;
    --force) FORCE=1; shift ;;
    *) echo "unknown arg $1"; exit 2 ;;
  esac
done

# dev server up?
if ! curl -sf -o /dev/null --max-time 5 http://localhost:3000/; then
  echo "[run-audit] dev server down — launching via .zscripts/dev.sh"
  bash .zscripts/dev.sh || { echo "[run-audit] dev server launch FAILED"; exit 1; }
fi

PAGE_JS=$(cat "$HERE/audit.page.js")

# build the lesson list (lessonId bookId)
LIST="$STATE/queue.txt"
bun -e '
const reg = require("/home/z/my-project/scripts/svg-audit/state/registry.json");
const lines = reg.map(r => r.lessonId + " " + r.bookId);
require("fs").writeFileSync("/home/z/my-project/scripts/svg-audit/state/all.txt", lines.join("\n") + "\n");
'
cp "$STATE/all.txt" "$LIST"
if [ ${#ONLY[@]} -gt 0 ]; then
  : > "$LIST"
  for id in "${ONLY[@]}"; do
    grep "^$id " "$STATE/all.txt" >> "$LIST" || { echo "[run-audit] unknown lesson $id"; exit 2; }
  done
fi

DONE_COUNT=0
RUN_COUNT=0
INTERNAL=0   # lessons since the last controlled server recycle
RECYCLE_AT=30
# done-set: only healthy results count (nav/parse failures are re-audited)
grep -v '"navFail":true' "$RESULTS" | grep -v '"parseFail":true' | bun -e '
  const lines = require("fs").readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
  const ids = new Set();
  for (const l of lines) { try { ids.add(JSON.parse(l).lessonId); } catch (e) {} }
  require("fs").writeFileSync("/home/z/my-project/scripts/svg-audit/state/done.txt", [...ids].join("\n") + "\n");
'

total=$(wc -l < "$LIST")
while read -r LESSON BOOK; do
  [ -z "$LESSON" ] && continue
  if [ "$FORCE" -eq 0 ] && grep -Fxq "$LESSON" "$STATE/done.txt" 2>/dev/null; then
    DONE_COUNT=$((DONE_COUNT+1))
    continue
  fi
  if [ "$RUN_COUNT" -ge "$CHUNK" ]; then
    echo "[run-audit] chunk budget reached ($RUN_COUNT audited, $DONE_COUNT skipped-done) — $total in queue"
    exit 3
  fi
  # controlled recycle BEFORE the dev server's external memory drifts into OOM
  INTERNAL=$((INTERNAL+1))
  if [ "$INTERNAL" -gt "$RECYCLE_AT" ]; then
    echo "[run-audit] controlled server recycle at lesson $INTERNAL of this stretch"
    pkill -f 'next-server' 2>/dev/null || true
    pkill -f 'next dev' 2>/dev/null || true
    sleep 1
    bash .zscripts/dev.sh || { echo '[run-audit] recycle FAILED'; exit 1; }
    INTERNAL=1
  fi
  URL="http://localhost:3000/book/$BOOK/lesson/$LESSON"
  agent-browser open "$URL" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
  case "$LOC" in
    *"/$LESSON") ;;
    *)
      # self-heal: the dev server may have died mid-chunk (OOM) — restart once and retry
      if ! curl -sf -o /dev/null --max-time 5 http://localhost:3000/; then
        echo "NAVFAIL $LESSON (on $LOC) — server down, restarting and retrying"
        pkill -f 'next-server' 2>/dev/null || true
        pkill -f 'next dev' 2>/dev/null || true
        sleep 1
        bash .zscripts/dev.sh || true
        INTERNAL=1
        agent-browser open "$URL" >/dev/null 2>&1
        agent-browser wait --load networkidle >/dev/null 2>&1 || true
        agent-browser wait 1200 >/dev/null 2>&1 || true
        LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
        case "$LOC" in
          *"/$LESSON") ;;
          *) printf '{"lessonId":"%s","bookId":"%s","navFail":true,"figures":[],"ts":"%s"}\n' \
               "$LESSON" "$BOOK" "$(date -Iseconds)" >> "$RESULTS"
             RUN_COUNT=$((RUN_COUNT+1))
             continue ;;
        esac
      else
        echo "NAVFAIL $LESSON (on $LOC)"
        printf '{"lessonId":"%s","bookId":"%s","navFail":true,"figures":[],"ts":"%s"}\n' \
          "$LESSON" "$BOOK" "$(date -Iseconds)" >> "$RESULTS"
        RUN_COUNT=$((RUN_COUNT+1))
        continue
      fi ;;
  esac
  OUT=$(agent-browser eval "$PAGE_JS" 2>"$STATE/err-$LESSON.txt" || true)
  # agent-browser may wrap the JSON in quotes/logs — find the outermost JSON
  echo "$OUT" > "$STATE/raw-$LESSON.txt"
  PARSED=$(bun -e '
    const fs = require("fs");
    let raw = fs.readFileSync(process.argv[1], "utf8").trim();
    let d = null;
    try { d = JSON.parse(raw); } catch (e) {
      const s = raw.indexOf("{\"lessonId\"");
      const e2 = raw.lastIndexOf("}");
      if (s >= 0 && e2 > s) { try { d = JSON.parse(raw.slice(s, e2 + 1)); } catch (e3) { d = null; } }
    }
    let guard = 0;
    while (typeof d === "string" && guard++ < 4) { try { d = JSON.parse(d); } catch (e) { break; } }
    if (!d || !Array.isArray(d.figures)) { console.log("PARSEFAIL"); process.exit(0); }
    d.ts = new Date().toISOString();
    console.log(JSON.stringify(d));
  ' "$STATE/raw-$LESSON.txt")
  if [ "$PARSED" = "PARSEFAIL" ]; then
    echo "PARSEFAIL $LESSON"
    printf '{"lessonId":"%s","bookId":"%s","parseFail":true,"figures":[],"ts":"%s"}\n' \
      "$LESSON" "$BOOK" "$(date -Iseconds)" >> "$RESULTS"
  else
    printf '%s\n' "$PARSED" >> "$RESULTS"
    # compact digest
    bun -e '
      const d = JSON.parse(process.argv[1]);
      let errs = 0, figs = d.figures.length;
      for (const f of d.figures) if (f.issues.length) errs++;
      console.log(`OK ${d.lessonId} figs=${figs} error-figures=${errs}` +
        (errs ? "  <- FLAGS" : ""));
    ' "$PARSED"
  fi
  RUN_COUNT=$((RUN_COUNT+1))
done < "$LIST"

echo "[run-audit] pass done: $RUN_COUNT audited this run, $DONE_COUNT already done (queue $total)"
# rebuild the done-set so the pipeline's remaining-count is accurate
grep -v '"navFail":true' "$RESULTS" | grep -v '"parseFail":true' | bun -e '
  const lines = require("fs").readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
  const ids = new Set();
  for (const l of lines) { try { ids.add(JSON.parse(l).lessonId); } catch (e) {} }
  require("fs").writeFileSync("/home/z/my-project/scripts/svg-audit/state/done.txt", [...ids].join("\n") + "\n");
'
REMAIN=$(bun -e '
  const fs = require("fs");
  const all = fs.readFileSync("/home/z/my-project/scripts/svg-audit/state/all.txt", "utf8").trim().split("\n").map(l => l.split(" ")[0]);
  const done = new Set(fs.readFileSync("/home/z/my-project/scripts/svg-audit/state/done.txt", "utf8").trim().split("\n").filter(Boolean));
  console.log(all.filter(id => !done.has(id)).length);
')
echo "[run-audit] remaining: $REMAIN"
if [ "$REMAIN" -gt 0 ]; then exit 3; fi
exit 0
