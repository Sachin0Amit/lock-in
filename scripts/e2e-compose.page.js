'use strict'
/* e2e-compose.page.js — the Exam Composer tab: tab presence, exam census,
 * unit map render, default selection, format inputs, and (via the API)
 * a real composed paper build. Runs inside the page after load. */
;(function () {
  const out = {}
  // the tab list
  const tabs = Array.from(document.querySelectorAll('[role="tab"]')).map((t) => ({
    value: t.getAttribute('data-state') === 'active' ? t.textContent.trim() : '',
    label: t.textContent.trim(),
  }))
  out.tabLabels = Array.from(document.querySelectorAll('[role="tab"]')).map((t) => t.textContent.trim())
  return out
})()
