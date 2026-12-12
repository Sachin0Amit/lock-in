import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONSUMPTION BOARD: the two states of the box   */
/* (present holding Chetan, empty from the tier-Z walk) and the      */
/* doors out — ask, consume, fall back, throw, ride.                    */
/* ------------------------------------------------------------------ */

function jav63BoardSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 552" role="img" aria-label="The consumption board. Left, the two states of the box: present — the tier-M search holds Chetan, the first tier-M member — and empty — the tier-Z search holds nothing. Right, the doors out of the box: the asking doors isPresent and isEmpty; the consumer door ifPresent; the fallback doors orElse and orElseGet; the exception door orElseThrow; and the riding doors map and flatMap. Every door respects the emptiness; none hands back a bare reference unprompted.">`)
  parts.push(`<defs><marker id="jav63cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the consumption board — the doors out of the box</text>`)
  // left — the two states
  parts.push(`<rect x="24" y="60" width="226" height="110" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="137" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">present</text>`)
  parts.push(`<text x="137" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the value —</text>`)
  parts.push(`<text x="137" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the tier-M search</text>`)
  parts.push(`<text x="137" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hands back Chetan</text>`)
  parts.push(`<rect x="24" y="190" width="226" height="110" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="137" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">empty</text>`)
  parts.push(`<text x="137" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds nothing —</text>`)
  parts.push(`<text x="137" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the tier-Z search</text>`)
  parts.push(`<text x="137" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hands back the empty box</text>`)
  parts.push(`<text x="137" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller chooses a door —</text>`)
  parts.push(`<text x="137" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the emptiness is respected</text>`)
  // the board of doors
  parts.push(`<rect x="300" y="44" width="496" height="412" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="548" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the doors out of the box — the consumption census</text>`)
  const doors = [
    { y: 84, stroke: '#2563eb', title: 'isPresent · isEmpty', detail: 'the asking doors — boolean answers; isEmpty arrived with Java 11' },
    { y: 158, stroke: '#059669', title: 'ifPresent', detail: 'the consumer door — the lambda rides the presence; empty skips it' },
    { y: 232, stroke: '#d97706', title: 'orElse · orElseGet', detail: 'the fallback doors — a ready value, or a supplier run when empty' },
    { y: 306, stroke: '#dc2626', title: 'orElseThrow', detail: 'the exception door — your own exception, thrown only when empty' },
    { y: 380, stroke: '#7c3aed', title: 'map · flatMap', detail: 'the riding doors — a transform rides the presence; flatMap flattens' },
  ]
  for (const d of doors) {
    parts.push(`<rect x="324" y="${d.y}" width="448" height="62" rx="8" fill="#e2e8f0" stroke="${d.stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="344" y="${d.y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${d.stroke}">${d.title}</text>`)
    parts.push(`<text x="344" y="${d.y + 46}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${d.detail}</text>`)
  }
  parts.push(`<line x1="254" y1="115" x2="296" y2="115" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63cArrow)"/>`)
  parts.push(`<line x1="254" y1="245" x2="296" y2="245" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63cArrow)"/>`)
  // the law strip
  parts.push(`<rect x="24" y="472" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="494" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">ask, ride, fall back, or throw — every door out of the box respects the emptiness</text>`)
  parts.push(`<text x="410" y="516" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">no door hands back a bare reference unless the caller chose that door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE OR-ELSE FALLBACK LADDER: the tier-M walk      */
/* (present Chetan, fallback built anyway) versus the tier-Z walk     */
/* (empty, the fallback handed back).                                   */
/* ------------------------------------------------------------------ */

function jav63OrElseLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 452" role="img" aria-label="The orElse fallback ladder. Top lane, the tier-M search: the box comes back present, holding Chetan, yet the orElse fallback plate was built anyway — the eager price, paid on every call — and Chetan is handed back. Bottom lane, the tier-Z search: the box comes back empty, and the fallback is exactly what the door is for — the caller receives the fallback value, never null. The law strip: orElse pays for its fallback on every call, present or empty; orElseGet builds it only when the box is empty.">`)
  parts.push(`<defs><marker id="jav63dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the orElse fallback ladder — two walks, one door, two prices</text>`)
  // lane 1 — tier M, present
  parts.push(`<text x="410" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">the eager price — the fallback plate is built even though the box is full</text>`)
  parts.push(`<rect x="24" y="84" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="114" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search: tier M</text>`)
  parts.push(`<text x="114" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">filter + findFirst</text>`)
  parts.push(`<text x="114" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk meets Chetan</text>`)
  parts.push(`<line x1="204" y1="126" x2="228" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="232" y="84" width="170" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="317" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the box: present</text>`)
  parts.push(`<text x="317" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds Chetan —</text>`)
  parts.push(`<text x="317" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">M · fee 2,000</text>`)
  parts.push(`<line x1="402" y1="126" x2="426" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="430" y="84" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="520" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">orElse</text>`)
  parts.push(`<text x="520" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback door —</text>`)
  parts.push(`<text x="520" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a value, built already</text>`)
  parts.push(`<line x1="610" y1="126" x2="634" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="638" y="84" width="158" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="717" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">hands back Chetan</text>`)
  parts.push(`<text x="717" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback unused,</text>`)
  parts.push(`<text x="717" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">but built anyway</text>`)
  // lane 2 — tier Z, empty
  parts.push(`<text x="410" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the empty walk — the fallback is exactly what the door is for</text>`)
  parts.push(`<rect x="24" y="252" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="114" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search: tier Z</text>`)
  parts.push(`<text x="114" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">filter + findFirst</text>`)
  parts.push(`<text x="114" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk meets nobody</text>`)
  parts.push(`<line x1="204" y1="294" x2="228" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="232" y="252" width="170" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="317" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the box: empty</text>`)
  parts.push(`<text x="317" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Optional.empty —</text>`)
  parts.push(`<text x="317" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">nothing matched</text>`)
  parts.push(`<line x1="402" y1="294" x2="426" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="430" y="252" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="520" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">orElse</text>`)
  parts.push(`<text x="520" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback door —</text>`)
  parts.push(`<text x="520" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the plate is needed now</text>`)
  parts.push(`<line x1="610" y1="294" x2="634" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="638" y="252" width="158" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="2.0"/>`)
  parts.push(`<text x="717" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">hands back</text>`)
  parts.push(`<text x="717" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback value —</text>`)
  parts.push(`<text x="717" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">never null</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">orElse pays for its fallback on every call — present box or empty</text>`)
  parts.push(`<text x="410" y="416" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">orElseGet builds it only when the box is empty — the supplier is 4.2’s deferred door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FLATMAP COLLAPSE: map nests a box-returning   */
/* transform; flatMap collapses one level; the empty desk rides       */
/* through unchanged.                                                  */
/* ------------------------------------------------------------------ */

function jav63FlatMapCollapseSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 532" role="img" aria-label="The flatMap collapse. Top row, with map: the guide search box holds Asha; the trail desk answers with a box of its own; and map wraps that box in another — a box holding a box, the nest. Middle row, with flatMap: the same search, the same desk, but the box the desk returns becomes the box you hold — one level, collapsed. Bottom row, the empty desk: the desk answers empty, and the collapse carries the absence through — the caller holds one empty box, not a present box holding an empty one.">`)
  parts.push(`<defs><marker id="jav63eArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the flatMap collapse — the nested box flattened one level</text>`)
  // row 1 — the nest with map
  parts.push(`<text x="410" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">with map — the transform returns a box, and map wraps that box in another</text>`)
  parts.push(`<rect x="24" y="66" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Asha</text>`)
  parts.push(`<text x="124" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first guide</text>`)
  parts.push(`<line x1="224" y1="114" x2="276" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="66" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds</text>`)
  parts.push(`<text x="380" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the assigned trail</text>`)
  parts.push(`<line x1="480" y1="114" x2="532" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="62" width="260" height="108" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the nest — a box holding a box</text>`)
  parts.push(`<rect x="560" y="94" width="212" height="60" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="666" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the inner box —</text>`)
  parts.push(`<text x="666" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">holds the assigned trail</text>`)
  // row 2 — the collapse with flatMap
  parts.push(`<text x="410" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">with flatMap — the box the desk returns becomes the box you hold</text>`)
  parts.push(`<rect x="24" y="202" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Asha</text>`)
  parts.push(`<text x="124" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first guide</text>`)
  parts.push(`<line x1="224" y1="250" x2="276" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="202" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds</text>`)
  parts.push(`<text x="380" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the assigned trail</text>`)
  parts.push(`<line x1="480" y1="250" x2="532" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="202" width="260" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">one box</text>`)
  parts.push(`<text x="666" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the assigned trail</text>`)
  parts.push(`<text x="666" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the nest flattened away</text>`)
  // row 3 — the empty desk
  parts.push(`<text x="410" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the empty desk — the absence rides the collapse unchanged</text>`)
  parts.push(`<rect x="24" y="338" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Chetan</text>`)
  parts.push(`<text x="124" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first tier-M</text>`)
  parts.push(`<line x1="224" y1="386" x2="276" y2="386" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="338" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="380" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">empty — no assignment</text>`)
  parts.push(`<text x="380" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the desk found nothing</text>`)
  parts.push(`<line x1="480" y1="386" x2="532" y2="386" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="338" width="260" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="666" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">one empty box</text>`)
  parts.push(`<text x="666" y="386" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the desk’s absence rides</text>`)
  parts.push(`<text x="666" y="406" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">through, still empty</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="474" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">map wraps whatever the transform returns — a box-returning transform nests</text>`)
  parts.push(`<text x="410" y="496" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">flatMap collapses one level — the desk’s box becomes the box you hold</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63c: Block[] = [
  {
    kind: 'figure',
    caption: 'The consumption board. Left, the two states of the box — present (the tier-M search holds Chetan) and empty (the tier-Z search holds nothing). Right, the doors out: the asking doors isPresent and isEmpty, the consumer door ifPresent, the fallback doors orElse and orElseGet, the exception door orElseThrow, and the riding doors map and flatMap. Every door respects the emptiness; none hands back a bare reference unprompted.',
    svg: jav63BoardSvg(),
  },
  {
    kind: 'para',
    text: 'The exception door deserves its own walk, because it is where 5.1’s exception classes come back in a new role. orElseThrow says: the empty box is not acceptable here, and when it happens, refuse with an exception I name. The door takes a supplier — an exception factory, in the ground’s exact phrase — so the exception object is built only at the moment it is thrown, never on every call: the same deferral orElseGet uses for values, spent here on failures. Write it on the guide search and an empty roster refuses with the club’s own IllegalStateException; call the door with no argument at all and it throws the NoSuchElementException — which is the same exception a blind unwrap throws, and that kinship is the warning at the heart of the honesty close below.',
  },
  {
    kind: 'algorithm',
    title: 'The exception door — 5.1’s classes reborn',
    lines: [
      { code: 'Member lead = m.orElseThrow(', note: 'the exception door — the empty box refuses here' },
      { code: '    () -> new IllegalStateException("no guide on the roster"));', note: 'an exception factory — built only when thrown' },
    ],
    note: 'The supplier form is the craft: an actual exception passed as a value would be constructed on every call, stack trace and all, and discarded whenever the box was present — the eager price paid on a failure. The factory defers the cost to the only call that needs it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the orElse and orElseGet distinction on the tier-Z walk',
    steps: [
      'Take the tier-M search first: the roster order refuses Asha and Bala, then meets Chetan, the maintenance-tier member with the 2,000-rupee year — so the box arrives present, holding Chetan, and any fallback door is about to be tested against a full box.',
      'So, price orElse against it: the fallback is an argument — a roster report built plate by plate, or any value whatsoever — and Java evaluates arguments before the call runs. The report is built in full, the door looks inside the box, finds Chetan, hands back Chetan — and the report is discarded. That is the eager price: paid on every call, needed or not.',
      'Now, price orElseGet on the same full box: the fallback here is not a value but a supplier — 4.2’s deferred recipe, the same shape orElseThrow uses for its exception. The door looks inside the box, finds Chetan, and never runs the recipe: the report is not built, and the caller still receives Chetan.',
      'Check the tier-Z walk: nobody matches, the box is empty, and both doors need the fallback. orElse hands back the report it already built on the way in; orElseGet runs its supplier now and hands back the freshly built report. Either way the caller receives a value — never null, and never the old contract’s silent nothing.',
      'Hence the four-case ledger: of the four combinations, the only one that saves work is orElseGet on a present box — and that is exactly the case a cheap fallback makes irrelevant and an expensive fallback makes the whole point of the door.',
    ],
    answer: 'With the box holding Chetan, orElse builds the fallback anyway and hands back Chetan; orElseGet skips the build. With the empty tier-Z box, both build and both hand the fallback back. A cheap fallback reads fine on orElse; an expensive one belongs behind the supplier.',
  },
  {
    kind: 'para',
    text: 'The riding doors finish the census, and they answer a question the club has been circling: what happens when the answer to one search must go through another? The map door lets a transform ride the presence. An Optional of Member, mapped on the city, becomes an Optional of String: the present box holding Asha becomes a present box holding Pune, and the transform never runs on an empty box — the empty box rides through as the empty box. Nothing nests, because a city is a plain value. The nest arrives the moment the transform itself returns a box.',
  },
  {
    kind: 'para',
    text: 'Say the guide search hands back its box, and the next question is the guide’s assigned trail — asked of a trail desk that answers with a box of its own, because a trail can be unassigned. With map, the desk’s answer box gets wrapped in another box: the caller holds an Optional holding an Optional holding the trail, a nest that compiles and reads miserably. flatMap is the door built for exactly this: the transform returns a box, and flatMap collapses one level — the box the desk returns becomes the box you hold. And the empty desk is where the door proves its honesty: a desk box that is empty collapses into one empty box, so the absence rides through instead of hiding inside a present wrapper.',
  },
  {
    kind: 'algorithm',
    title: 'The riding doors — map rides the presence, flatMap collapses the nest',
    lines: [
      { code: 'Optional<String> guideCity = findGuide(roster)', note: 'the guide search — a box of Member' },
      { code: '    .map(g -> g.city());', note: 'a plain-value transform — a box of String, holding Pune' },
      { code: 'Optional<String> guideTrail = findGuide(roster)', note: 'the same search again' },
      { code: '    .flatMap(g -> trailDesk.assignedTrail(g));', note: 'the desk returns its own box — flatMap collapses it' },
    ],
    note: 'The first chain never nests: a city is a plain String, so map wraps it in one box. The second chain would nest under map — the desk’s box inside the search’s box — so it rides flatMap instead, and the box the desk returns becomes the box the caller holds.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two one-letter distinctions the registers ask cold',
    text: 'orElse versus orElseGet is the first: same answers, different build time — the value is eager, the supplier deferred, and the exam loves a code fragment where an expensive fallback gets built behind a present box. map versus flatMap is the second: a transform returning a plain value rides map; a transform returning a box rides flatMap, and swapping them either nests (map on a box-returning transform) or fails to compile (flatMap handed a plain value). Both distinctions are standing multiple-choice material, and both are priced in this lesson’s exercises.',
  },
  {
    kind: 'heading',
    text: 'The honesty close — judiciously',
  },
  {
    kind: 'para',
    text: 'Every door priced so far has been an honest use, so the close prices the dishonest ones — the anti-pattern census, three doors never to open. First, the blind unwrap: get on a box nobody has asked about. On a present box it quietly hands back the value, which is why the habit forms; on an empty box it throws the NoSuchElementException, a crash the caller chose at nobody’s desk. The blind unwrap is the null problem reborn under a new name — the check forgotten again, now with a longer exception name to show for it. Second, never a field: an Optional field inside a class stores a box where a reference belongs. Third, never a parameter: a method taking an Optional parameter forces every caller to wrap before calling, and the parameter list is not where absence lives.',
  },
  {
    kind: 'table',
    caption: 'The anti-pattern census — the three doors never to open, the trap each sets, and the honest form each hides.',
    head: ['The door never to open', 'The trap', 'The honest form'],
    rows: [
      ['the blind unwrap', 'get on a box nobody asked about — the NoSuchElementException on the empty box, the null problem reborn', 'ask first, or better, use a door that answers the emptiness — orElse, orElseThrow, ifPresent'],
      ['a field of Optional', 'the box is a return type, not storage — a field wrapped in a box pays for the wrapper on every read', 'keep the plain field; let a getter return a box when absence is a real outcome'],
      ['a parameter of Optional', 'every caller is forced to wrap before calling — the parameter list is not where absence lives', 'take the plain reference; wrap on the way out, at the return, where the box belongs'],
    ],
  },
  {
    kind: 'para',
    text: 'The Effective Java item 55 verdict gathers the census into one sentence: return optionals judiciously. The box is a return type — the right shape exactly when a method might be unable to return a result and the callers must face that possibility every time. It is never a field, never a parameter, never a key or a value in a map: an empty box as a map key becomes a second way to say a key is absent, and the map already has an honest absent key. The verdict adds two refinements the club keeps on the wall. Never wrap a container type: a method that might return no members returns an empty List from 6.1’s census, not a box around one — the empty collection is already honest. And never return null from an Optional-returning method: that is the old contract hiding inside the new one, the one lie the type system still cannot see.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The item 55 verdict, on the club wall',
    text: 'Return an Optional exactly where absence is a normal, expected outcome — the search that can find nobody, the lookup that can miss. Never as a field: storage holds references; getters may box at the door. Never as a parameter: callers pass plain references, and the callee does its own wrapping on the way out. Never as a map key or value, and never as an element in a collection: absent keys and empty collections already say absence honestly. Never wrap a List, a Map, a stream or an array in a box — return the empty container instead. And never, never return null from a method whose signature promised a box.',
  },
  {
    kind: 'para',
    text: 'One honesty remains, and it is the oldest echo in the book: the two worlds of ch. 2 and 4.3. An Optional of Integer is a box holding a box — the int wears its Integer wrapper inside a container that itself lives on the heap, two levels of boxing where a primitive world needs none. So the primitive streams of 6.2 pair with their own containers: OptionalInt, OptionalLong and OptionalDouble, the primitive worlds’ own boxes, carrying most — not quite all — of the doors of the general box. The fee pipeline prices the shape: the roster stream mapped to the five fees, 2,400, 1,800, 2,000, 1,800 and 2,400, ends in findFirst as an OptionalInt holding 2,400 — Asha’s fee, first in roster order — and the same pipeline’s average terminal hands back an OptionalDouble holding the honest mean 2,080. Even the unwraps keep their own spellings — getAsInt and getAsDouble — because these are not Optional at all, and pretending otherwise is exactly the box-holding-a-box the primitive worlds exist to avoid.',
  },
  {
    kind: 'algorithm',
    title: 'The primitives honesty — the fee pipeline in the primitive worlds',
    lines: [
      { code: 'OptionalInt firstFee = roster.stream()', note: 'the primitive world’s own box' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the five fees — 2,400, 1,800, 2,000, 1,800, 2,400' },
      { code: '    .findFirst();', note: 'holds 2,400 — Asha’s fee, first in roster order' },
      { code: 'OptionalDouble meanFee = roster.stream()', note: 'the double world’s box' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the same primitive pipeline' },
      { code: '    .average();', note: 'holds the honest mean 2,080' },
    ],
    note: 'A general Optional of Integer here would box the fee twice — the 4.3 echo priced at the worst possible spot. The primitive containers keep the search shape honest: present holding the primitive, empty when the pipeline matched nothing.',
  },
  {
    kind: 'equation',
    latex: '\\frac{2400 + 1800 + 2000 + 1800 + 2400}{5} = \\frac{10400}{5} = 2080',
    note: 'The honest mean the box carries: the five fees total 10,400 rupees, and the average terminal hands back an OptionalDouble holding 2,080 — the same mean 6.2’s census computed, now riding inside the primitive world’s own container.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Blind unwrap',
        def: 'Calling get on a box nobody has asked about: quiet success on a present box, NoSuchElementException on an empty one — the null problem reborn under a new name.',
      },
      {
        term: 'orElseThrow',
        def: 'The exception door: refuses the empty box with a caller-named exception, built by a supplier only at the throw — 5.1’s classes reborn as a chosen refusal.',
      },
      {
        term: 'flatMap',
        def: 'The riding door for box-returning transforms: the box the transform returns becomes the box you hold — one level collapsed, the nest avoided.',
      },
      {
        term: 'OptionalInt · OptionalLong · OptionalDouble',
        def: 'The primitive worlds’ own boxes, paired with the primitive streams of 6.2 — an Optional of Integer would be a box holding a box, the 4.3 echo priced twice.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The doorstep next. Chapter 7 opens the concurrency season: atomicity and visibility priced on a broken counter, the memory model’s happens-before, immutability and safe publication, the executors, and the concurrent collections — this chapter’s census made thread-safe. The immutable box crosses that doorstep ahead of everything else: a container that never changes after construction is the easiest object in the language to share between threads, and the box the club learned to open honestly this season will need no new lessons to be handed to two threads at once. The shelves, the pipelines and the honesty box are the whole inheritance the next chapter spends.',
  },
  {
    kind: 'para',
    text: 'And so the unit’s three lessons stand together. Lesson 6.1 shelved the roster — the two-family split, the orders, the O-table, the fail-fast trap. Lesson 6.2 streamed it — the lazy pipeline, the guides filter, the terminals, the grouping census. This lesson gave the searches their honest ending: the null contract retired, the three factories, the findFirst walks, the doors out of the box, the anti-pattern census and the judicious verdict. The review lesson recites all three together; the club’s 2026 season closes with every search it can run answering in one honest shape — a box, present or empty, that no caller can forget to face.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The roster desk answers a name lookup with a reference that might be null — the name might be misspelled. Which factory call wraps that answer honestly?',
        options: [
          'Optional.of(ref) — the of factory accepts any reference, null included, and stores it in the box.',
          'Optional.empty() — the empty factory takes the reference and records what was absent.',
          'Optional.of(ref), with a manual null check written at every call site that receives the box.',
          'Optional.ofNullable(ref) — the honest factory — except when the reference is null, when it throws at the factory door.',
          'Optional.ofNullable(ref) — a non-null reference arrives in a present box, and null arrives as the empty box.',
        ],
        answer: 4,
        explain: 'Option 4 is the honest factory: ofNullable wraps a non-null reference as present and absorbs null into the empty box, so the desk’s maybe-null answer becomes an honest box with no caller-side check. Option 0 is the factory-door NPE — of refuses null on the spot, exactly the crash the strict factory exists to throw. Option 1 invents an argument empty does not take — the explicit-absence factory is a no-argument call that knows nothing about what was absent. Option 2 keeps the null check at every call site, which is the remembering burden the box was built to retire. Option 3 swaps the two factories — it describes of, not ofNullable; the honest one never throws on null.',
      },
      {
        q: 'The pipeline filters the roster on tier Z — a tier no member of 2026 carries — and ends in findFirst. What does the terminal hand back?',
        options: [
          'An empty Optional — the empty pipeline verdict: not null, not an exception, an honest empty box.',
          'null — the search found nothing, so the terminal hands back the null reference of ch. 3.',
          'A NoSuchElementException — the terminal refuses to answer when nothing matches the filter.',
          'An empty ArrayList of Member — the search-shaped terminal returns an empty collection instead.',
          'The box stays open and waiting — the pipeline is lazy, so findFirst blocks until a tier-Z member joins.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned verdict: the filter matches nobody, findFirst still runs to its end, and the terminal hands back Optional.empty — the count on the same filtered walk is 0, and the box says so without lying. Option 1 is the old world — findFirst never returns the null reference, and retiring that answer is the box’s whole purpose. Option 2 confuses the terminal with the blind unwrap: the NoSuchElementException comes from calling get on the empty box afterwards, never from the search itself. Option 3 invents a collection — a search terminal returns a box; an empty list is what a collection-returning method should return instead of wrapping one in a box. Option 4 misreads the laziness census — lazy means nothing runs until the terminal, not that the terminal waits on the future.',
      },
      {
        q: 'The tier-M search comes back present — the box holds Chetan — and the call ends in a fallback door whose fallback is expensive: a roster report built plate by plate. Which pricing is honest?',
        options: [
          'Both orElse and orElseGet build the report only when the box is empty — the fallback is always deferred.',
          'Neither ever builds it — the box is present, so the fallback argument is ignored and never constructed.',
          'orElseGet builds the report eagerly on every call, while orElse defers the building until the box is empty.',
          'orElse builds the report on every call — present box or empty — while orElseGet builds it only when the box is empty.',
          'orElse skips the report when the box holds Chetan, and orElseGet throws because the box is present.',
        ],
        answer: 3,
        explain: 'Option 3 is the priced split: orElse takes a value, and Java evaluates the argument before the call — so the report is built in full even though Chetan makes it useless, and the eager price is paid on every present box. orElseGet takes 4.2’s Supplier, a recipe the box runs only when it is empty, so the present box never builds anything. Option 0 lends orElse a laziness it does not have — only the supplier defers. Option 1 forgets eager argument evaluation — the orElse fallback is constructed before the door ever looks inside the box. Option 2 swaps the two doors entirely. Option 4 invents a crash — a present box makes orElseGet skip the supplier quietly; nothing throws.',
      },
      {
        q: 'Following the Effective Java verdict on optionals: which of these five uses is the honest one?',
        options: [
          'An Optional field inside the Member class, holding the member’s assigned trail whenever one exists.',
          'A search method declared with an Optional parameter, so every caller must wrap the candidate member first.',
          'A find-first-guide method that returns an Optional of Member — absence is a normal, expected outcome of the search.',
          'A TreeMap keyed on Optional of Member, so the empty box can stand for a missing roster row.',
          'An ArrayList of Optional of Member, one box per roster seat, so every slot can hold nothing.',
        ],
        answer: 2,
        explain: 'Option 2 is the item 55 verdict: the return type is where the box lives — a search whose failure is a normal outcome declares it in the signature, and every caller faces the emptiness because the compiler guarantees the facing. Option 0 puts the box in a field — storage holds references, and a getter may box at the door when absence is a real outcome. Option 1 puts it in a parameter — the parameter list is not where absence lives, and forcing every caller to wrap is a tax the verdict refuses. Option 3 makes the empty box a second way to say a key is absent — needless complexity, since the map already has an honest absent key. Option 4 nests boxes inside a collection — the empty list is the honest empty collection, and a list of boxes makes every reader unwrap every seat.',
      },
      {
        q: 'The fee census goes primitive: the roster stream maps each member to the fee int and ends in findFirst. What does the terminal hand back, and why?',
        options: [
          'An Optional of Integer — the box wraps the fee exactly as it would wrap any reference.',
          'A plain int — the primitive world cannot fail, so the terminal defaults to 0 when nothing matches.',
          'An OptionalInt — the primitive stream’s own box, because an Optional of Integer is a box holding a box.',
          'An OptionalDouble — every numeric terminal widens its answer into the double world.',
          'Nothing — the primitive streams refuse findFirst and offer only sum, count and average.',
        ],
        answer: 2,
        explain: 'Option 2 is the 4.3 two-worlds echo: the mapToInt pipeline is a primitive stream, so its search terminal returns the primitive world’s own container — an OptionalInt holding 2,400, Asha’s fee first in roster order, unwrapped through getAsInt rather than get. Option 0 is the double-box trap — an Optional of Integer boxes the fee twice, the exact cost OptionalInt exists to avoid. Option 1 invents a silent default — absence in the primitive world is still a box, and 0 is a fee-shaped lie a real member could actually pay. Option 3 confuses the terminals — average returns an OptionalDouble, but findFirst on an IntStream returns an OptionalInt. Option 4 is backwards — the primitive streams keep the search terminals and give them honest primitive boxes of their own.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The factory census, recited. Name the three factories, state what each takes, what each does with a non-null reference, and what each does with null — then say which one the roster desk’s name lookup belongs to, and why.',
            solution: [
              'Take the three factories as the pins hold them: Optional.of, Optional.ofNullable and Optional.empty — three ways to make a box, and three different verdicts on a null argument.',
              'So, Optional.of takes a reference and wraps it present — and refuses null at the factory door with the NullPointerException, because a present box must never hold nothing.',
              'Now, Optional.ofNullable is the honest one: a non-null reference arrives in a present box, and null arrives as the empty box — no exception, no caller-side check, no remembering.',
              'Check the third: Optional.empty takes no argument at all — the explicit absence, the box that holds nothing on purpose, made in one word.',
              'Hence the desk: a lookup by name can miss — the miss is a null answer under the old contract — so the honest wrap is ofNullable; the miss becomes the empty box, and no caller ever remembers to check again.',
            ],
            answer: 'of refuses null at the door; ofNullable absorbs null into the empty box; empty takes nothing and is the explicit absence — the desk’s maybe-null lookup belongs to ofNullable.',
          },
          {
            q: 'The findFirst walks, predicted. Before running anything, predict the box each search returns: the first tier-G guide; the first member from Delhi; the first tier-M member. Walk the roster order honestly each time, then say what the tier-Z hunt would return.',
            solution: [
              'Take the roster order the ArrayList keeps — Asha, Bala, Chetan, Divya, Esha — the 6.1 insertion-order law that survives every walk.',
              'So, the guide search: the filter keeps tier G, and the encounter order meets Asha first — the box is present, holding Asha, 34, Pune, fee 2,400; Esha, the other guide, waits behind and is never visited after the early stop.',
              'Now, the Delhi search: the walk refuses Asha from Pune, Bala from Nashik and Chetan from Pune, then meets Divya — the fourth is first, and the box is present, holding Divya, 25, Delhi, fee 1,800; Esha’s Delhi membership never gets its turn.',
              'Check the tier-M search: the walk refuses Asha and Bala, then meets Chetan — the box is present, holding Chetan, 41, Pune, fee 2,000, the first and only maintenance-tier member.',
              'Hence the tier-Z hunt: no member of the five carries tier Z, the filter keeps nobody, and findFirst hands back the empty box — Optional.empty, not null, not an exception — the empty pipeline verdict with a match count of 0.',
            ],
            answer: 'Present boxes holding Asha (guide, fee 2,400), Divya (Delhi, fee 1,800) and Chetan (tier M, fee 2,000) — and the tier-Z hunt returns the empty box, honestly.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The tier-Z box through every door. Route the empty box — the one the tier-Z search returns — through the asking doors, the consumer door, both fallback doors and the exception door. Predict what each door does, and say which doors leave a usable value in hand.',
            solution: [
              'Take the box the tier-Z search returns: the empty Optional — the filter matched nobody, and findFirst wrapped the nothing honestly.',
              'So, the asking doors: isPresent answers false, and isEmpty answers true — the Java 11 spelling saying the same fact from the other side, so an if statement can branch on the emptiness directly.',
              'Now, the consumer door: ifPresent takes the lambda — 4.2’s Consumer — and never runs it, because an empty box has no value to ride; the door returns quietly, having done nothing, with no null check anywhere.',
              'Check the fallback doors: orElse hands back its ready fallback value, and orElseGet runs its supplier now and hands back what the recipe builds — the empty box is exactly the case both doors were made for, and both leave a usable value in hand.',
              'Hence the exception door: orElseThrow runs its exception factory and throws the caller-named exception — 5.1’s classes reborn — while the no-argument form would throw the NoSuchElementException nobody chose; the door leaves no value in hand, by design.',
            ],
            answer: 'false and true on the asking doors; the consumer skipped; the fallback doors both hand back a value; the exception door throws the chosen refusal — the fallbacks are the doors that leave a usable value.',
          },
          {
            q: 'The orElse and orElseGet ledger. Price both doors on both walks: the tier-M search — the box holds Chetan — and the tier-Z search — the box is empty. The fallback is an expensive roster report built plate by plate. For each of the four cases, say whether the report gets built and what the caller receives.',
            solution: [
              'Take the tier-M walk first: the roster order refuses Asha and Bala, then meets Chetan, the maintenance-tier member with the 2,000-rupee year — the box arrives present, holding Chetan.',
              'So, price orElse on it: the report is an argument, and Java builds arguments before the call — the report is assembled in full, the door finds Chetan, hands back Chetan, and the report is discarded: the eager price, paid for nothing.',
              'Now, price orElseGet on the same full box: the supplier is a recipe, not a value, and the present box never runs it — the report is not built, and the caller still receives Chetan.',
              'Check the tier-Z walk: the box is empty, so both doors need the fallback — orElse hands back the report it already built on the way in, and orElseGet runs its supplier now and hands back the freshly built report; either way the caller receives a value, never null.',
              'Hence the four-case ledger: the report is built in three of the four cases, and the only saving is orElseGet on the present box — so a cheap fallback makes orElse read fine, and an expensive one makes the supplier the whole point of the door.',
            ],
            answer: 'Tier-M with orElse: report built and discarded, Chetan received. Tier-M with orElseGet: report never built, Chetan received. Tier-Z with either: report built and received. The saving is orElseGet on a present box — and nothing else.',
            figures: [
              {
                caption: 'The orElse fallback ladder. Top lane: the tier-M search comes back present — the box holds Chetan — yet the fallback plate was built anyway, the eager price of a value argument. Bottom lane: the tier-Z search comes back empty, and the fallback is exactly what the door is for. Either way the caller receives a value, never null.',
                svg: jav63OrElseLadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The collapse. The guide search returns a box; the trail desk takes a member and returns its own box — the assigned trail when the assignment book lists one, the empty box when it does not. Write both chains in words — the map chain and the flatMap chain — and predict each result for a present desk and for an empty desk.',
            solution: [
              'Take the search first: the guide pipeline ends in findFirst, and the encounter order hands back a present box holding Asha — the first guide, 34, Pune, fee 2,400.',
              'So, the map chain: map wraps whatever the transform returns, and the desk returns a box — so the caller holds a box holding a box, the inner one carrying the assigned trail; the nest compiles, and reads, miserably.',
              'Now, the flatMap chain: the same search, the same desk, but the collapse runs — the box the desk returns becomes the box you hold, one level flattened, a single present box carrying the trail.',
              'Check the empty desk: the assignment book lists nothing, so the desk’s own box is empty — and the collapse carries the absence through, leaving the caller holding one empty box, not a present box holding an empty one.',
              'Hence the rule: a transform that returns a plain value rides map; a transform that returns a box rides flatMap — and the empty desk is why the rule is honesty rather than style.',
            ],
            answer: 'map nests — a box holding the desk’s box; flatMap collapses one level — the desk’s box becomes the caller’s box; an empty desk rides through as one empty box either way.',
            figures: [
              {
                caption: 'The flatMap collapse. Top row: with map, the transform’s box gets wrapped again — a box holding a box, the nest. Middle row: with flatMap, the box the trail desk returns becomes the box you hold — one level, collapsed. Bottom row: the empty desk rides the collapse unchanged — one empty box, the absence carried through.',
                svg: jav63FlatMapCollapseSvg(),
              },
            ],
          },
          {
            q: 'The item 55 audit, then the primitive fix. A proposed design gives the Member class an Optional field for the assigned trail; declares a finder with an Optional parameter; and keys a roster map on Optional of Member. Refuse each with the verdict, then fix the numeric end: what container does the fee pipeline’s findFirst return, what does its average terminal hold, and why does the general box fail there?',
            solution: [
              'Take the field first: the proposal stores the trail desk’s answer inside the object — but the verdict confines the box to the return type; the honest field holds the reference privately, and a getter may return a box when absence is a real outcome.',
              'So, the parameter: a finder taking an Optional forces every caller to wrap before calling — the parameter list is not where absence lives, so the honest finder takes the plain reference and does its own wrapping on the way out.',
              'Now, the map key: an empty box as a key becomes a second way to say a row is absent — the map already has an honest absent key, and the needless second spelling is exactly the complexity the verdict refuses.',
              'Check the numeric end: the fee pipeline maps the roster to the five fees — 2,400, 1,800, 2,000, 1,800, 2,400 — and findFirst returns an OptionalInt holding 2,400, Asha’s fee first in roster order, unwrapped through getAsInt.',
              'Hence the average: the same pipeline’s average terminal returns an OptionalDouble holding the honest mean — $10{,}400 \\div 5 = 2{,}080$ — because a general Optional of Integer would be a box holding a box, the 4.3 two-worlds echo priced twice.',
            ],
            answer: 'Refused: the field, the parameter, the map key — the box belongs to the return type alone. The fee pipeline’s findFirst returns an OptionalInt holding 2,400, its average an OptionalDouble holding the mean 2,080.',
          },
        ],
      },
    ],
  },
]
