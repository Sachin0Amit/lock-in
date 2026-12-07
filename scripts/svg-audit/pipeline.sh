#!/usr/bin/env bash
# svg-audit/pipeline.sh — the full deep-audit cycle, phase-per-invocation
# (resumable; the audit is chunked because a single call is time-boxed).
#
#   PHASES:  pull  →  audit (chunked; exit 3 = re-invoke me)  →  fix  →
#            report →  gates → commit → push                    →  COMPLETE
#
# FIRST-SHIPPED-STANDS: pull is fast-forward-only; a rejected push resets
# to origin/main and schedules a fresh re-audit pass — never force-push.
# Never echoes the PAT; push auth rides the origin remote credential.
set -u
cd /home/z/my-project
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
STATE="$HERE/state"
mkdir -p "$STATE"
PF="$STATE/pipeline-state.json"

phase="pull"
[ -f "$PF" ] && phase=$(bun -e 'console.log(require(process.argv[1]).phase || "pull")' "$PF" 2>/dev/null || echo pull)
set_phase() { printf '{"phase":"%s","ts":"%s"}\n' "$1" "$(date -Iseconds)" > "$PF"; }

say() { echo "[pipeline] $*"; }

if [ "${phase}" = "pull" ]; then
  set_phase "audit"
  phase="audit"
fi

# ALWAYS re-check upstream first (FIRST-SHIPPED-STANDS, fast when current)
say "STEP 1a: git pull (fast-forward-only)"
git fetch origin main || { say "FETCH FAILED"; exit 1; }
LOCAL=$(git rev-parse HEAD); REMOTE=$(git rev-parse origin/main)
if [ "$LOCAL" != "$REMOTE" ]; then
  if git merge-base --is-ancestor "$LOCAL" "$REMOTE"; then
    git merge --ff-only origin/main || { say "FF MERGE FAILED"; exit 1; }
    say "fast-forwarded $LOCAL -> $REMOTE"
    bun x prisma generate >/dev/null 2>&1 || true
    bun run db:push >/dev/null 2>&1 || true
    bun run lib:pack | tail -2
    bun scripts/svg-audit/dump-registry.ts
  else
    say "local and origin diverged — FIRST-SHIPPED-STANDS: origin wins"
    git fetch origin main
    git stash -u >/dev/null 2>&1 || true
    git reset --hard origin/main
    say "reset to origin/main; fresh audit pass re-derives everything"
    bun scripts/svg-audit/dump-registry.ts
  fi
else
  say "already at origin/main $LOCAL"
fi

if [ "${phase}" = "audit" ]; then
  say "STEP 1b: in-browser audit (resumable chunk)"
  # fresh server per chunk: next dev caches grow into OOM on a 4GB sandbox
  pkill -f 'next-server' 2>/dev/null || true
  pkill -f 'next dev' 2>/dev/null || true
  sleep 1
  bash .zscripts/dev.sh || { say "dev server launch FAILED"; exit 1; }
  set +e
  bash "$HERE/run-audit.sh" --chunk 80
  rc=$?
  set -e
  if [ $rc -eq 3 ]; then
    REMAIN=$(bun -e '
      const fs = require("fs");
      const all = fs.readFileSync("'"$STATE"'/all.txt", "utf8").trim().split("\n").map(l => l.split(" ")[0]);
      const done = new Set(fs.readFileSync("'"$STATE"'/done.txt", "utf8").trim().split("\n").filter(Boolean));
      console.log(all.filter(id => !done.has(id)).length);
    ' 2>/dev/null || echo "?")
    say "audit chunk done, $REMAIN lessons remain — RE-INVOKE bash scripts/svg-audit/pipeline.sh"
    exit 3
  elif [ $rc -ne 0 ]; then
    say "AUDIT FAILED rc=$rc"; exit 1
  fi
  say "audit complete: $(grep -v '"navFail":true' "$STATE/audit-results.jsonl" | grep -c '"lessonId"') healthy lesson results"
  set_phase "fix"
  phase="fix"
fi

if [ "${phase}" = "fix" ]; then
  say "STEP 1c: safe autofix pass"
  python3 "$HERE/autofix.py"
  set_phase "gates"
  phase="gates"
fi

if [ "${phase}" = "gates" ]; then
  # only re-gate when the autofix touched sources
  TOUCHED=$(git status --porcelain -- src/data/library/books | rg -c '\.ts$' || true)
  if [ "${TOUCHED:-0}" -gt 0 ]; then
    say "STEP 1d: gates on $TOUCHED touched book files"
    mapfile -t FILES < <(git status --porcelain -- src/data/library/books | awk '{print $2}' | rg '\.ts$')
    TSC_OUT=$(bun x tsc --noEmit 2>&1 || true)
    BAD=0
    for f in "${FILES[@]}"; do
      HITS=$(printf '%s\n' "$TSC_OUT" | rg -c "$f" || true)
      if [ "${HITS:-0}" -gt 0 ]; then say "TSC ERRORS in $f:"; printf '%s\n' "$TSC_OUT" | rg "$f"; BAD=1; fi
    done
    [ $BAD -eq 1 ] && { say "GATE FAIL tsc"; exit 1; }
    bun run lint >/tmp/lint-out.txt 2>&1 || true
    # strip Babel's "deoptimised styling" perf notes — they name big files but
    # are NOT lint issues (they false-positived the filename grep on 500KB+ chapters)
    rg -v '\[BABEL\] Note:' /tmp/lint-out.txt > /tmp/lint-out.f.txt || true
    for f in "${FILES[@]}"; do
      HITS=$(rg -c "$f" /tmp/lint-out.f.txt || true)
      if [ "${HITS:-0}" -gt 0 ]; then say "ESLINT issues in $f:"; rg "$f" /tmp/lint-out.f.txt | head -6; BAD=1; fi
    done
    [ $BAD -eq 1 ] && { say "GATE FAIL eslint"; exit 1; }
    say "gates green on touched files; repacking library DB"
    bun run lib:pack >/dev/null || { say "GATE FAIL lib:pack"; exit 1; }
    bun run lib:check | tail -1
  else
    say "no book sources touched — gates skipped"
  fi
  set_phase "report"
  phase="report"
fi

if [ "${phase}" = "report" ]; then
  say "STEP 2: report"
  python3 "$HERE/report.py"
  set_phase "push"
  phase="push"
fi

if [ "${phase}" = "push" ]; then
  say "STEP 3: commit + push (LAST)"
  # toolkit scripts only — state/ holds raw dumps and is gitignored
  git add scripts/svg-audit/*.py scripts/svg-audit/*.sh scripts/svg-audit/*.js \
          scripts/svg-audit/*.ts scripts/svg-audit/state/.gitignore 2>/dev/null || true
  git add -f download/svg-audit-report.md 2>/dev/null || true
  # stage book sources FIRST, then commit whatever is staged under them
  git add src/data/library/books 2>/dev/null || true
  if git diff --cached --quiet -- src/data/library/books; then
    say "no book-source changes to commit"
  else
    DET=$(git diff --cached --numstat -- src/data/library/books | awk '{n+=$1} END {print n+0}')
    git commit -m "svg deep-audit run: safe autofix pass ($DET inserted lines) — root-space detector, house halo law, viewBox grow repairs; report download/svg-audit-report.md" || say "book-source commit FAILED"
  fi
  # the toolkit + report get their own commit if they changed
  if ! git diff --cached --quiet; then
    git commit -m "svg-audit: toolkit + report refresh (state/ gitignored)" || say "toolkit commit FAILED"
  fi
  set +e
  git push origin main 2>/tmp/push-err.txt
  rc=$?
  set -e
  if [ $rc -ne 0 ]; then
    if rg -qi 'fetch first|rejected|non-fast-forward' /tmp/push-err.txt; then
      say "PUSH REJECTED (upstream moved) — FIRST-SHIPPED-STANDS: resetting to origin/main, scheduling fresh re-audit"
      git fetch origin main
      git reset --hard origin/main
      rm -f "$STATE/audit-results.jsonl"
      set_phase "audit"
      say "re-invoke bash scripts/svg-audit/pipeline.sh for a fresh audit pass on the upstream tree"
      exit 3
    fi
    say "PUSH FAILED:"; tail -4 /tmp/push-err.txt
    exit 1
  fi
  say "pushed to origin/main"
  set_phase "done"
fi

say "PIPELINE COMPLETE"
python3 "$HERE/report.py" >/dev/null 2>&1 || true
exit 0
