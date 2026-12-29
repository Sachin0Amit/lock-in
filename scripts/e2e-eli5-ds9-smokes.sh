#!/usr/bin/env bash
# e2e-eli5-ds9-smokes.sh — the RUN-8 ch.9 route debt: 4 lesson routes, 200 +
# fresh-content proof (h1 title match + body volume + KaTeX asset), dev-server
# curl-only probes (the no-chrome smoke lane; quiz-play is the browser lane's).
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/data-structures/lesson
declare -A TITLES=(
  [ds-structure-map-costs]="The Structure Map with Costs"
  [ds-craft-census]="The Craft Census"
  [ds-the-doorstep-algorithms]="The Doorstep: Algorithms Rides the Structures"
  [ds-unit-9-completion-review]="Unit 9 Completion Review"
)
PASS=0; FAIL=0
for SLUG in ds-structure-map-costs ds-craft-census ds-the-doorstep-algorithms ds-unit-9-completion-review; do
  CODE=$(curl -s -o /tmp/ds9-$SLUG.html -w "%{http_code}" "$BASE/$SLUG" 2>/dev/null)
  if [ "$CODE" != "200" ]; then echo "$SLUG: FAIL http $CODE"; FAIL=$((FAIL+1)); continue; fi
  H1=$(rg -o "<h1[^>]*>[^<]{0,120}" /tmp/ds9-$SLUG.html | head -1 | sed 's/<h1[^>]*>//')
  BYTES=$(wc -c < /tmp/ds9-$SLUG.html)
  KATEX=$(rg -c 'katex' /tmp/ds9-$SLUG.html || true)
  if [ "$H1" = "${TITLES[$SLUG]}" ] && [ "$BYTES" -gt 200000 ] && [ "${KATEX:-0}" -ge 1 ]; then
    echo "$SLUG: PASS 200, h1='$H1', ${BYTES}b, katex $KATEX"
    PASS=$((PASS+1))
  else
    echo "$SLUG: FAIL (h1='$H1', ${BYTES}b, katex ${KATEX:-0})"
    FAIL=$((FAIL+1))
  fi
done
echo "== CH.9 ROUTE SMOKES: PASS=$PASS FAIL=$FAIL =="
