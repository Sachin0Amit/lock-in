#!/usr/bin/env bash
# e2e-enhancements.sh — the four 2026-11-30 feature upgrades:
#  1. My Books: search + sort + stats strip
#  2. Book detail: New library content (rematch) button + dialog
#  3. Focus: daily-goal setting + goal card
#  4. Revision: cram sweeps (Weakest 10 + book sweep buttons)
set -u
OUT=/tmp/e2e-enh
mkdir -p "$OUT"

click_el () { # $1 = JS element expression
  agent-browser eval "var el=($1); if(el){el.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){el.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'ok'}else 'missing'" >/dev/null 2>&1
}

# ---------- 1. My Books shelf tools ----------
agent-browser open "http://localhost:3000/my-books" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2000 >/dev/null 2>&1 || true
MYBOOKS=$(agent-browser eval "JSON.stringify({
  cards: document.querySelectorAll('a[href^=\"/my-books/\"] img, a[href^=\"/my-books/\"]').length,
  searchBox: !!document.querySelector('input[aria-label=\"Search your books\"]'),
  sortTrigger: !!document.querySelector('button[aria-label=\"Sort books\"]'),
  statsStrip: !!document.querySelector('[aria-label=\"Shelf overview\"]'),
  statsText: (document.querySelector('[aria-label=\"Shelf overview\"]')||{textContent:''}).textContent.replace(/\\s+/g,' ').slice(0,120)
})" 2>/dev/null)
echo "MYBOOKS: $MYBOOKS"

# search filters live
agent-browser eval "var i=document.querySelector('input[aria-label=\"Search your books\"]'); if(i){var s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(i,'zzz-no-match');i.dispatchEvent(new Event('input',{bubbles:true}));'typed'}" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1 || true
SEARCH=$(agent-browser eval "JSON.stringify({noMatchMsg: document.body.textContent.indexOf('No book matches')>=0})" 2>/dev/null)
echo "SEARCH-EMPTY: $SEARCH"
agent-browser eval "var i=document.querySelector('input[aria-label=\"Search your books\"]'); if(i){var s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(i,'');i.dispatchEvent(new Event('input',{bubbles:true}));'cleared'}" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1 || true

# ---------- 2. Book detail rematch ----------
BOOK_URL=$(agent-browser eval "var a=Array.from(document.querySelectorAll('a[href^=\"/my-books/\"]')).find(function(x){return /E2E Counting/.test(x.textContent)||/lesson|chapter/.test(x.getAttribute('href'))}); a?a.getAttribute('href'):null" 2>/dev/null | tr -d '"')
echo "BOOK-URL: $BOOK_URL"
agent-browser open "http://localhost:3000$BOOK_URL" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2000 >/dev/null 2>&1 || true
GROWTH_BTN=$(agent-browser eval "JSON.stringify({btn: !!Array.from(document.querySelectorAll('button')).find(function(b){return b.textContent.trim().indexOf('New library content')>=0})})" 2>/dev/null)
echo "GROWTH-BTN: $GROWTH_BTN"
click_el "Array.from(document.querySelectorAll('button')).find(function(b){return b.textContent.trim().indexOf('New library content')>=0})"
agent-browser wait 2500 >/dev/null 2>&1 || true
REMATCH=$(agent-browser eval "JSON.stringify({
  dialogOpen: !!document.querySelector('[role=dialog]'),
  title: (document.querySelector('[role=dialog] h2')||{textContent:''}).textContent,
  checkboxes: document.querySelectorAll('[role=dialog] input[type=checkbox]').length,
  addBtn: (Array.from(document.querySelectorAll('[role=dialog] button')).find(function(b){return /Add \\d+ lesson/.test(b.textContent)})||{textContent:''}).textContent.trim()
})" 2>/dev/null)
echo "REMATCH-DIALOG: $REMATCH"
# add the lessons, check the growth chapter + dirty state
click_el "Array.from(document.querySelectorAll('[role=dialog] button')).find(function(b){return /Add \\d+ lesson/.test(b.textContent)})"
agent-browser wait 1200 >/dev/null 2>&1 || true
ADDED=$(agent-browser eval "JSON.stringify({growthChapter: document.body.textContent.indexOf('Library growth —')>=0, unsaved: document.body.textContent.indexOf('Unsaved changes')>=0})" 2>/dev/null)
echo "ADDED: $ADDED"
# save structure then verify growth chapter persisted
click_el "Array.from(document.querySelectorAll('button')).find(function(b){return b.textContent.trim()==='Save structure'})"
agent-browser wait 2000 >/dev/null 2>&1 || true
SAVED=$(agent-browser eval "JSON.stringify({savedToast: document.body.textContent.indexOf('Structure saved')>=0, growthChapter: document.body.textContent.indexOf('Library growth —')>=0})" 2>/dev/null)
echo "SAVED: $SAVED"

# ---------- 3. Focus daily goal ----------
agent-browser open "http://localhost:3000/focus" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2000 >/dev/null 2>&1 || true
click_el "document.querySelector('button[aria-label=\"Pomodoro settings\"]')"
agent-browser wait 800 >/dev/null 2>&1 || true
GOAL_SET=$(agent-browser eval "JSON.stringify({popover: !!document.querySelector('[role=dialog],[data-radix-popper-content-wrapper]'), goalLabel: document.body.textContent.indexOf('Daily focus goal')>=0, goalChips: Array.from(document.querySelectorAll('button')).filter(function(b){return /^(Off|30m|60m|90m|120m|180m)$/.test(b.textContent.trim())}).length})" 2>/dev/null)
echo "GOAL-POPOVER: $GOAL_SET"
click_el "Array.from(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim()==='60m'})[0]"
agent-browser wait 1000 >/dev/null 2>&1 || true
agent-browser eval "document.body.click()" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true
GOAL_CARD=$(agent-browser eval "JSON.stringify({goalCard: !!document.querySelector('[aria-label=\"Daily goal\"]'), goalText: (document.querySelector('[aria-label=\"Daily goal\"]')||{textContent:''}).textContent.replace(/\\s+/g,' ').slice(0,100)})" 2>/dev/null)
echo "GOAL-CARD: $GOAL_CARD"

# ---------- 4. Revision cram sweeps ----------
agent-browser open "http://localhost:3000/revision" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
CRAM=$(agent-browser eval "JSON.stringify({
  cramRow: document.body.textContent.indexOf('Cram')>=0,
  weakestBtn: !!Array.from(document.querySelectorAll('button')).find(function(b){return b.textContent.trim().indexOf('Weakest 10')>=0}),
  bookSweeps: Array.from(document.querySelectorAll('button')).filter(function(b){return /^(.+?· \\d+)$/.test(b.textContent.trim()) && b.closest('div').textContent.indexOf('Cram')>=0}).length
})" 2>/dev/null)
echo "CRAM: $CRAM"
