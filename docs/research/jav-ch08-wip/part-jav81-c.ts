import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE BUILDER WALK: the named call sites chaining    */
/* to the immutable itinerary, with the 8,400 ledger strip.           */
/* ------------------------------------------------------------------ */

function jav81BuilderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 480" role="img" aria-label="The builder walk. The chain: new TripItinerary.Builder with Kalsubai — the required fact at the door; .seats(12) — the number 12 named at its call site; .guide(Asha) — the guide named; .build() — the one birth, the immutable object. The itinerary born: trail Kalsubai, seats 12, guide Asha, every field final, no setters ever. The ledger strip: the trail fee 500 times 12 seats = 6,000, plus the guide fee 2,400 = 8,400, the honest itinerary total. The strip below: every parameter named at its call site — the reader never counts positions.">`)
  parts.push(`<defs><marker id="jav81wArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the builder walk — every parameter named, the result immutable</text>`)
  // the chain nodes
  parts.push(`<rect x="24" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="109" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the required fact</text>`)
  parts.push(`<text x="109" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new TripItinerary</text>`)
  parts.push(`<text x="109" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.Builder("Kalsubai")</text>`)
  parts.push(`<line x1="194" y1="92" x2="214" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="218" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="303" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the number named</text>`)
  parts.push(`<text x="303" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.seats(12)</text>`)
  parts.push(`<text x="303" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">12 IS the seats — said</text>`)
  parts.push(`<line x1="388" y1="92" x2="408" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="412" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="497" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the guide named</text>`)
  parts.push(`<text x="497" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.guide("Asha")</text>`)
  parts.push(`<text x="497" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Asha IS the guide — said</text>`)
  parts.push(`<line x1="582" y1="92" x2="602" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="606" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="691" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the one birth</text>`)
  parts.push(`<text x="691" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.build()</text>`)
  parts.push(`<text x="691" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">immutable at the end</text>`)
  // down to the itinerary plate
  parts.push(`<line x1="400" y1="136" x2="400" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="150" y="166" width="500" height="92" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the TripItinerary — born once, born complete</text>`)
  parts.push(`<text x="400" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">trail Kalsubai · seats 12 · guide Asha</text>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every field final — no setters, ever</text>`)
  // the ledger strip
  parts.push(`<text x="400" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the honest itinerary total — the ledger strip</text>`)
  parts.push(`<rect x="24" y="302" width="537" height="44" fill="#2563eb"/>`)
  parts.push(`<rect x="561" y="302" width="215" height="44" fill="#7c3aed"/>`)
  parts.push(`<text x="292" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">trail fee 500 × 12 = 6,000</text>`)
  parts.push(`<text x="668" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">guide 2,400</text>`)
  parts.push(`<text x="400" y="376" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the honest total: 6,000 + 2,400 = 8,400 rupees</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="752" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every parameter named at its call site — the reader never counts positions</text>`)
  parts.push(`<text x="400" y="442" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the invalid states unrepresentable — honest defaults, one build() door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE INTEGER CACHE PLATE: the −128 … 127 cache,   */
/* 100 inside (one shared box, true), 200 outside (fresh, false).    */
/* ------------------------------------------------------------------ */

function jav81CachePlateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 380" role="img" aria-label="The Integer cache plate. A number line with the valueOf cache zone from −128 to 127: inside, one shared box per value — the dot at 100; outside, every call mints a fresh box — the dot at 200. Two comparisons: Integer a = 100 and b = 100 — a == b prints true, both name the one cached box; Integer c = 200 and d = 200 — c == d prints false, two fresh boxes. The strip: == compares references, the cache makes 100 true and 200 false; the honest doors are == for primitives and equals for boxes.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the Integer cache — one box per value, −128 to 127</text>`)
  parts.push(`<text x="360" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the valueOf cache</text>`)
  parts.push(`<rect x="140" y="126" width="440" height="48" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<line x1="60" y1="150" x2="740" y2="150" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<line x1="140" y1="142" x2="140" y2="158" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="140" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">−128</text>`)
  parts.push(`<line x1="360" y1="142" x2="360" y2="158" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="360" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">0</text>`)
  parts.push(`<line x1="580" y1="142" x2="580" y2="158" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="580" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">127</text>`)
  parts.push(`<circle cx="533" cy="150" r="8" fill="#059669"/>`)
  parts.push(`<text x="533" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">100</text>`)
  parts.push(`<circle cx="680" cy="150" r="8" fill="#dc2626"/>`)
  parts.push(`<text x="680" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">200</text>`)
  parts.push(`<text x="360" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">inside — one shared box per value</text>`)
  parts.push(`<text x="650" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">outside — a fresh box every call</text>`)
  parts.push(`<rect x="60" y="216" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="230" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Integer a = 100, b = 100</text>`)
  parts.push(`<text x="230" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">a == b prints true — the one cached box</text>`)
  parts.push(`<rect x="400" y="216" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="570" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Integer c = 200, d = 200</text>`)
  parts.push(`<text x="570" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">c == d prints false — two fresh boxes</text>`)
  parts.push(`<rect x="24" y="300" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">== compares references — the cache makes 100 true and 200 false</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the honest doors: == for primitives, equals for boxes</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DI BENCH: the tool handed the ledger vs      */
/* building its own.                                                  */
/* ------------------------------------------------------------------ */

function jav81DiBenchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 420" role="img" aria-label="The DI bench. Left, the hardwired tool: the class reaches out — a private field initialised with new Ledger() — the dependency is welded in; a test must touch the real ledger, and a second ledger means editing the class. Right, the injected tool: the ledger — any ledger — arrives by arrow through the constructor door, TripLedgerTool with a Ledger parameter; the tool owns its work, not its dependencies; a test hands in a fake at the door, and the 2026 ledger and the test ledger both fit. The strip: pass the resource in — the constructor parameter is the door.">`)
  parts.push(`<defs><marker id="jav81bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the DI bench — the tool handed the ledger, not building its own</text>`)
  parts.push(`<rect x="24" y="48" width="368" height="280" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="208" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the hardwired tool</text>`)
  parts.push(`<text x="208" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the tool reaches out and builds its own</text>`)
  parts.push(`<text x="208" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">private Ledger ledger</text>`)
  parts.push(`<text x="208" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">= new Ledger();</text>`)
  parts.push(`<line x1="44" y1="168" x2="372" y2="168" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="208" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the dependency is welded in</text>`)
  parts.push(`<text x="208" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a test must touch the real ledger</text>`)
  parts.push(`<text x="208" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a second ledger means editing the class</text>`)
  parts.push(`<text x="208" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one ledger, chosen at write time</text>`)
  parts.push(`<rect x="408" y="48" width="368" height="280" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="592" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the injected tool</text>`)
  parts.push(`<rect x="470" y="88" width="244" height="32" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`)
  parts.push(`<text x="592" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">the ledger — any ledger</text>`)
  parts.push(`<line x1="592" y1="120" x2="592" y2="146" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav81bArrow)"/>`)
  parts.push(`<text x="592" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">TripLedgerTool(Ledger ledger)</text>`)
  parts.push(`<text x="592" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">this.ledger = ledger;</text>`)
  parts.push(`<text x="592" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the tool owns its work, not its dependencies</text>`)
  parts.push(`<text x="592" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a test hands in a fake at the door</text>`)
  parts.push(`<text x="592" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2026 ledger and the test ledger both fit</text>`)
  parts.push(`<rect x="24" y="348" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="370" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">pass the resource in — the constructor parameter is the door</text>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the weld answers "which ledger?"; the door asks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TRIP QUEUE LEAK: popped cells still naming   */
/* their trips before the fix, nulled after it.                       */
/* ------------------------------------------------------------------ */

function jav81QueueLeakSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The trip queue, before and after the fix. Before: six cells — the three live ones name Kalsubai, Rajgad, Kalsubai, with size = 3; the three cells beyond size still name popped trips — Rajgad, Kalsubai, Harish — drawn dashed in red, because the array references them and the collector retains them. After: the three cells beyond size hold null, and the collector reclaims the popped trips. The idiom: Trip result = elements minus minus size, then elements size = null. The strip: a reference kept past its use is a leak the GC cannot see.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the trip queue — a leak the collector cannot see</text>`)
  parts.push(`<text x="60" y="52" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">before the fix — pop() hands the trip back and keeps the reference</text>`)
  const live = ['Kalsubai', 'Rajgad', 'Kalsubai']
  const stale = ['Rajgad', 'Kalsubai', 'Harish…']
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 112
    if (i < 3) {
      parts.push(`<rect x="${x}" y="64" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 50}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${live[i]}</text>`)
    } else {
      parts.push(`<rect x="${x}" y="64" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
      parts.push(`<text x="${x + 50}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">${stale[i - 3]}</text>`)
    }
  }
  parts.push(`<text x="216" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">size = 3 — the live portion</text>`)
  parts.push(`<text x="588" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">beyond size — popped, still named</text>`)
  parts.push(`<text x="60" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">after the fix — pop() nulls the cell at the moment it dies</text>`)
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 112
    if (i < 3) {
      parts.push(`<rect x="${x}" y="196" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 50}" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${live[i]}</text>`)
    } else {
      parts.push(`<rect x="${x}" y="196" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 50}" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#94a3b8">null</text>`)
    }
  }
  parts.push(`<text x="400" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the collector reclaims the popped trips — the queue stays honest</text>`)
  parts.push(`<text x="400" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip result = elements[--size];  elements[size] = null;</text>`)
  parts.push(`<text x="400" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the pop-from-the-stack idiom — null the cell the moment it dies</text>`)
  parts.push(`<rect x="24" y="344" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a reference kept past its use is a leak the GC cannot see</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks81c: Block[] = [
  {
    kind: 'para',
    text: 'The walk deserves one long look as a picture before the census moves to its verdicts. The chain below is the December itinerary end to end: the required fact at the staging door, two named call sites, the one birth, and the ledger strip the club actually bills — 500 × 12 = 6,000 for the trail, 2,400 for the guide, 8,400 the honest total. Every box in the chain is a method call the reader can quote; no box requires counting.',
  },
  {
    kind: 'figure',
    caption: 'The builder walk, end to end. The chain — new TripItinerary.Builder("Kalsubai"), then .seats(12), then .guide("Asha"), then .build() — names every parameter at its call site and produces the immutable itinerary (trail Kalsubai, seats 12, guide Asha); the ledger strip prices it: the trail fee 500 × 12 = 6,000 plus the guide fee 2,400 = 8,400 rupees, the honest total.',
    svg: jav81BuilderSvg(),
  },
  {
    kind: 'heading',
    text: 'The craft close: verdicts at the door',
  },
  {
    kind: 'para',
    text: 'The creation census closes with a handful of verdicts — short, structural rulings a professional issues without pausing, because each was priced long ago on somebody else’s bugs. Five follow, and then the pinned trap. Each verdict names the wrong door, names the right one, and moves on: the utility class, the injected dependency, the unnecessary object, the obsolete reference, the finalizer — and the Integer cache, which is not a verdict at all but a fact of the platform that every examination rides.',
  },
  {
    kind: 'para',
    text: 'The first verdict: a class that is only static methods gets a private constructor. The club’s RosterMath is the case — totalFees and totalKm are pure roster arithmetic, holding no state, needing no object, and an instance of RosterMath would name nothing. The danger is that Java hands every class with no explicit constructor a free public no-arg one, so new RosterMath() compiles and produces a nonsense object. Documentation cannot refuse a constructor, and abstract cannot either — an abstract class invites subclassing, and a subclass instantiates happily. The refusal has to be structural: a private constructor at the top of the class, throwing if it is ever called.',
  },
  {
    kind: 'algorithm',
    title: 'RosterMath — the utility class with the refusing door',
    lines: [
      { code: 'public final class RosterMath {', note: 'static methods only — nothing to instantiate' },
      { code: '  private RosterMath() {', note: 'the door itself refuses' },
      { code: '    throw new AssertionError("RosterMath is a tool, not an object");', note: 'insurance — even a call inside the class fails loudly' },
      { code: '  }', note: '' },
      { code: '  public static int totalFees(List<Member> roster) { /* the ch. 2 loop */ }', note: 'the work — callable, never instantiable' },
      { code: '  public static int totalKm(List<Member> roster) { /* the ch. 2 loop */ }', note: 'the same — methods, not objects' },
      { code: '}', note: 'the side effect: no subclass can reach this constructor either' },
    ],
    note: 'The idiom is mildly counter-intuitive — a constructor written so that it can never run — and that is exactly why it earns a comment. The AssertionError is insurance, not the mechanism; privacy is the mechanism. And the side effect is a bonus rather than a bug: because every subclass constructor must reach a superclass constructor and the only one is private, the class is sealed against subclassing too — lesson 8.2’s recipe will use that same seal on purpose.',
  },
  {
    kind: 'para',
    text: 'The second verdict: when a class depends on an underlying resource, the resource comes IN through the constructor — the class never reaches out and builds its own. The club’s roster tool is the case. A TripLedgerTool that totals itineraries against the club’s ledger could weld its ledger in place as a field initialiser — new Ledger() inside the class — and the weld looks convenient until the first test: the test wants a small fake ledger, but the tool already chose, at write time, the one ledger it will ever see. The static-utility version of the weld (one hardwired static ledger) and the singleton version (one INSTANCE handed to everyone) fail identically — both answer the question "which ledger?" with "the one I decided on". The verdict: pass it in.',
  },
  {
    kind: 'algorithm',
    title: 'TripLedgerTool — the ledger handed in at the door',
    lines: [
      { code: 'public final class TripLedgerTool {', note: 'a working object — it may be instantiated' },
      { code: '  private final Ledger ledger;', note: 'the dependency, final — set exactly once' },
      { code: '  public TripLedgerTool(Ledger ledger) {', note: 'the door: the resource arrives' },
      { code: '    this.ledger = Objects.requireNonNull(ledger);', note: 'refuse the null at the door — not later' },
      { code: '  }', note: '' },
      { code: '  public int total(TripItinerary it) {', note: 'the work — the tool owns it' },
      { code: '    /* the rate-card arithmetic from Illustration 2 */', note: 'the 8,400 arithmetic, owned here' },
      { code: '  }', note: '' },
      { code: '}', note: 'flexible, reusable, testable — the three arrive together' },
    ],
    note: 'Objects.requireNonNull is the platform’s one-line door check. The injected tool takes the 2026 ledger in production and a three-line fake in a test, with the class unchanged — and the pattern composes with every creation door in this lesson: the ledger can arrive through a constructor here, through a static factory, or through a builder’s own constructor parameter.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The weld and the door',
    text: 'Say it as a picture: the hardwired tool has a ledger welded inside it, and every question about "which ledger?" must be answered by editing the class; the injected tool has a door, and the answer is whoever walks in. Dependency injection is the pattern’s formal name, and the name is bigger than the idea — the idea is one constructor parameter. The frameworks that manage thousands of such doors at scale are chapter 9’s doorstep; the idiom itself stays this small, and it is the reason a professional’s test suites run without touching a real file.',
  },
  {
    kind: 'para',
    text: 'The third verdict is a census of waste: objects created that the program never needed. Honesty first: object creation in Java is cheap, and the modern collector makes small-object churn nearly free — the verdict is not "avoid objects". But a loop multiplies anything, and three shapes of multiplication recur. The first is the duplicated literal: new String("Kalsubai") mints a fresh copy of a string that already exists, because the literal itself is the shared object. The second is the rebuild-per-call: a value computed once — the club’s rate card, or the regular expression the ground book compiles into a matcher — gets rebuilt on every call when a single static final field would hold it forever. The third is the autoboxing tax, and it deserves the algorithm.',
  },
  {
    kind: 'algorithm',
    title: 'The autoboxing tax — one capital letter, five wasted boxes',
    lines: [
      { code: 'static long totalFees(List<Member> roster) {', note: 'the fee census — the answer will be 10,400' },
      { code: '  Long total = 0L;', note: 'Long — boxed. The tax begins' },
      { code: '  for (Member m : roster) {', note: 'five members, five passes' },
      { code: '    total += m.fee();', note: 'unbox, add, rebox — a fresh Long on every pass' },
      { code: '  }', note: '' },
      { code: '  return total;', note: '10,400 — the right answer, the wrong cost' },
      { code: '}', note: 'the cure: long total = 0L — one letter, zero boxes' },
    ],
    note: 'One capital letter — Long for long — and every pass through the loop unboxes, adds, and reboxes: five fresh boxes for the five members, where the primitive version mints none. The ground book’s own version of this loop — summing every positive int with a Long accumulator — mints roughly $2^{31}$ boxes before it finishes. Prefer primitives to boxes, and watch the seams where autoboxing blurs them.',
  },
  {
    kind: 'para',
    text: 'The census names a fourth shape and hands its full pricing to lesson 8.3: string concatenation inside a loop, where each + copies the whole growing buffer into another fresh object — quadratic work, with the StringBuilder as the linear answer. And the verdict needs its counterweight read aloud, because the point is never "avoid creating objects". Objects are cheap; clarity is dear; and a defensive copy — lesson 8.2’s fix for the exposure bug — is the cheapest object the club will ever make. The asymmetry is the real teaching: creating an unnecessary object costs style and a little speed, while reusing an object that should have been copied costs correctness. When the two verdicts collide, correctness wins.',
  },
  {
    kind: 'para',
    text: 'The fourth verdict: a reference kept past its use is a memory leak the collector cannot see. The club’s TripQueue is the case — trips queue for the season’s vans inside an array, and the queue pops by decrementing its size. The popped trip’s name, though, is still sitting in its cell: the array still references it, the collector treats every cell as equally live, and the program will never read that cell again. The reference is obsolete — and an obsolete reference retains not just its own object but every object that object names. A queue that grows through a busy season and drains by December keeps every trip it ever held alive by accident.',
  },
  {
    kind: 'algorithm',
    title: 'TripQueue.pop — the pop-from-the-stack idiom',
    lines: [
      { code: 'public Trip pop() {', note: 'hand back the oldest trip' },
      { code: '  if (size == 0) {', note: 'the honest refusal' },
      { code: '    throw new IllegalStateException("the queue is empty");', note: 'loud, at the door' },
      { code: '  }', note: '' },
      { code: '  Trip result = elements[--size];', note: 'the trip leaves the live portion' },
      { code: '  elements[size] = null;', note: 'the obsolete reference — eliminated at the moment it dies' },
      { code: '  return result;', note: 'the caller gets the trip, the collector gets the cell' },
      { code: '}', note: 'the idiom, whole' },
    ],
    note: 'This is the exception, not the norm: the professional does not null every variable the moment it is used up, because that clutters a program for no gain. The rule is narrower and sharper — whenever a CLASS MANAGES ITS OWN MEMORY, the programmer nulls the cells it frees. The broader fix is scope: a variable declared in the narrowest block dies on time by itself. And the bonus is that a future bug reading a nulled cell fails fast with a NullPointerException, at the line that erred, instead of quietly reading a popped trip.',
  },
  {
    kind: 'para',
    text: 'The fifth verdict is the platform’s own lesson, learned the hard way: finalizers and cleaners — the "code that runs when I die" machinery — are dangerous and slow, and they were never the resource door. The catalogue of failure is long. There is no guarantee they run promptly, and none that they run at all before the program exits; an uncaught exception inside one vanishes without a trace, possibly leaving other objects corrupted; every object that carries one pays a severe performance penalty — the ground book’s own measurement prices the finalizer route at roughly fifty times the cost of the honest door; and there is a security hole, the finalizer attack, in which a malformed subclass runs its finalizer on an object whose constructor threw, resurrecting a half-built thing that should never have existed. The answer was already standing in lesson 5.2: try-with-resources. The class implements AutoCloseable, the caller closes it at the door, and the resource never waits on the collector’s mood.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cleaner verdict — 5.2 was always the answer',
    text: 'The rule the examinations quote: never depend on a finalizer or cleaner for anything time-critical or state-changing — closing a file, releasing a lock, updating a ledger. The try-with-resources door from lesson 5.2 does deterministically what the finalizer promises speculatively: the resource closes at the end of the block, exception or no exception. If a safety net is genuinely wanted behind a close() that a caller might forget, the ground book prices even that honestly — the net costs performance and buys a chance, not a guarantee. The club’s rule is the short one: the door, not the net.',
  },
  {
    kind: 'para',
    text: 'And so to the pinned trap — not a verdict but a fact of the platform, standing in examinations since boxed types existed. Integer.valueOf, which the compiler quietly writes for every Integer a = 100 assignment, keeps a cache: one box per value, from −128 to 127. Inside the range, two boxes are one object; outside it, every boxing mints a fresh one. The comparison operator == compares references, not values — and the cache makes its behaviour depend on the VALUE. A program that compares boxed 100s with == works; the same program comparing boxed 200s quietly does not.',
  },
  {
    kind: 'algorithm',
    title: 'The Integer cache, pinned — 100 true, 200 false',
    lines: [
      { code: 'Integer a = 100;', note: 'the compiler writes Integer.valueOf(100) — inside the cache' },
      { code: 'Integer b = 100;', note: 'the SAME box, handed out twice' },
      { code: 'Integer c = 200;', note: '200 sits outside the cache — a fresh box' },
      { code: 'Integer d = 200;', note: 'another fresh box — two objects, one value' },
      { code: 'System.out.println(a == b);', note: 'prints true — one shared reference' },
      { code: 'System.out.println(c == d);', note: 'prints false — two references, two boxes' },
      { code: 'System.out.println(c.equals(d));', note: 'prints true — equals compares values' },
    ],
    note: 'The output every reader should be able to write cold: a == b is true, c == d is false, and both equals calls are true. The range −128 to 127 is specified behaviour — deterministic, examinable, and exactly the wrong thing to lean on: code that happens to compare 100s with == works until the first 200 arrives, which is the meanest possible way to fail.',
  },
  {
    kind: 'table',
    caption: 'The Integer cache plate — the comparisons, and why each prints what it prints.',
    head: ['Comparison', 'Prints', 'Why'],
    rows: [
      ['a == b (both 100)', 'true', 'both name the one cached box — the same reference'],
      ['c == d (both 200)', 'false', 'both 200s sit outside the cache — two fresh boxes'],
      ['a.equals(b)', 'true', 'equals compares values — 100 is 100'],
      ['c.equals(d)', 'true', 'the honest door for boxes: 200 is 200'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing trap — and the honest rule',
    text: 'The OCA/OCP shape: predict the output of == and equals on two boxed values. The honest rule is one line — == for primitives, equals for boxes — and the boundary is where the examination lives: 127 == 127 is true (the cache’s last shelf, 127 inside) and 128 == 128 is false (the first value outside). The trap’s cruelty is that the buggy code works in testing, where the small numbers live, and fails in production, where the big ones do. Any question mixing ==, boxes and a value near the boundary is this pin in costume.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens on the whole lesson',
    text: 'Three recognitions carry this lesson’s exam weight. The telescoping recognition: a ladder of delegating constructors, the danger of same-typed adjacent parameters, the swapped call that compiles cleanly. The builder choice: given a many-parameter construction with optional or identically typed parameters, the answer is the builder — named call sites, immutable result, invalid states unrepresentable. And the Integer-cache trap: the == on boxes, the −128 to 127 range, the equals rule. All three appear as standing multiple-choice material, and none requires a line of memorised syntax — only the verdicts, which is why they are verdicts.',
  },
  {
    kind: 'para',
    text: 'The corridor continues. The object the builder handed over — trail Kalsubai, seats 12, guide Asha, total 8,400 — is immutable by construction, but immutability is a whole playbook rather than a single final: lesson 8.2 takes this very itinerary through the exposure bug (a mutable list of three trails leaking through a getter, a caller’s fourth trail silently corrupting the census), the defensive-copy fix at both doors, the equals and hashCode craft lesson 3.2 proved, and the with-pattern — the 14-seat December variant at 500 × 14 + 2,400 = 9,400, a fresh itinerary with the old one untouched. Lesson 3.3’s records will close that playbook in a single line. Lesson 8.3 then prices the professional pitfalls — the null return against the Optional door, the boxed comparison met again, the quadratic concatenation, the float exactness, the hidden varargs array — and the unit review recites the chapter as one craft census.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A fellow author lists the wins a static factory has over a constructor. Which line of the list is WRONG — the claim that is NOT one of the five wins?',
        options: [
          'A well-chosen name — Trail.of says what it builds, where a constructor’s name is only the class name',
          'A static factory must allocate a fresh object on every call — exactly like a constructor does',
          'The return type may be an interface, hiding the implementing class from the client',
          'Instance control — the class can guarantee which instances exist, the singleton included',
          'The provider door — the returned object’s class need not exist when the factory is written',
        ],
        answer: 1,
        explain: 'Line 1 is backwards, and that is the trap: the second win is the opposite — a static factory carries no new-object obligation at all. It may return a cached instance (Boolean.valueOf hands back the same constant on every call), and that freedom is what makes instance control possible, which is line 3’s win. Line 0 is the first win (a name), line 2 is the third (any return type), line 4 is the fifth (the provider door). Every other line is a real win; only line 1 states a constructor’s limitation as if it were the factory’s privilege.',
      },
      {
        q: 'The club’s Trip class has grown to the 4-parameter constructor Trip(String trail, int fee, int seats, String guide). The call Trip("Kalsubai", 500, 12, "Asha") compiles. What is the standing danger the compiler cannot catch?',
        options: [
          'The call fails to compile, because two int arguments cannot appear in one parameter list',
          'The call throws an ArithmeticException the moment the itinerary total is computed',
          'The guide argument is silently replaced by null, because it comes last in the list',
          'The trail fee is rounded to the nearest hundred before the total is computed',
          'The two int values may be swapped — a 12-rupee fee and 500 seats reads legal everywhere',
        ],
        answer: 4,
        explain: 'Both numbers are int, so either order satisfies the type check — the compiler checks types, not meanings — and the swapped call, Trip("Kalsubai", 12, 500, "Asha"), compiles just as cleanly. The horror is quiet: a 12-rupee fee and 500 seats, and because 12 × 500 = 6,000 = 500 × 12, even the itinerary total looks honest — a wrong number, not an error, the 7.1 lesson echoed at the construction door. Option 0 is backwards (the call compiles); option 1 names an exception that never arrives; option 2 invents a silent null that nothing produces; option 3 is the float-exactness trap of lesson 8.3, irrelevant to int rupees.',
      },
      {
        q: 'Which construction of the Kalsubai itinerary — 12 seats, the guide Asha — reads honestly at a glance AND leaves the object immutable once built?',
        options: [
          'Trip("Kalsubai", 500, 12, "Asha") — the 4-argument telescoping call',
          'A no-arg constructor followed by setSeats(12) and setGuide("Asha") — the JavaBeans escape',
          'The builder walk — Builder("Kalsubai"), then .seats(12), then .guide("Asha"), then .build()',
          'A single everything() method taking all the facts positionally in one call',
          'Trail.of("Kalsubai", 1646) — the factory door from lesson 3.1',
        ],
        answer: 2,
        explain: 'Option 2 is the builder walk: the required fact at the Builder’s door, every optional parameter named at its call site, and build() returning an object whose fields are final — the invalid states unrepresentable. Option 0 is the telescoping call the whole section priced: positional, ambiguous, the two ints swappable. Option 1 is the JavaBeans escape — named, yes, but the object is mutable and a half-built itinerary is representable mid-construction. Option 3 is a constructor in disguise: positional again, with a longer name. Option 4 builds a Trail, not an itinerary — the right door for the roster, the wrong one for the trip.',
      },
      {
        q: 'Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200; — what do (a == b) and (c == d) print?',
        options: [
          'true and true — == on boxes compares the values inside them',
          'false and false — == on boxes never coincides for two variables',
          'true and false — the cache shares one box for 100 and mints two for 200',
          'false and true — the cache holds the large numbers, not the small ones',
          'it cannot be predicted — the heap decides at run time',
        ],
        answer: 2,
        explain: 'Integer.valueOf keeps one cached box for every value from −128 to 127, so the two 100s are the SAME box and == compares that one reference to itself — true. Both 200s sit outside the cache, so each assignment mints a fresh box, and == compares two different references — false. Option 0 forgets that == on boxes compares references, never contents; option 1 overcorrects (inside the cache the references coincide); option 3 inverts the cache’s range; option 4 invents unpredictability — the −128 to 127 range is specified behaviour, which is exactly why the examination loves it. The honest doors: == for primitives, equals for boxes.',
      },
      {
        q: 'RosterMath is the club’s class of static methods — totalFees() and totalKm(). What does the professional’s version of RosterMath declare, and why?',
        options: [
          'A private constructor — the instantiation refusal happens at the door, not in the documentation',
          'An abstract class — abstract classes cannot be instantiated, which solves it',
          'A public no-arg constructor, so callers can create one and call through the instance',
          'A finalizer that closes the class when the last caller is finished with it',
          'A static INSTANCE field handing out the one shared RosterMath object',
        ],
        answer: 0,
        explain: 'A class of only static methods wants ZERO instances, and the private constructor delivers exactly that — the refusal is structural, at the door, not a plea in the documentation. Option 1 fails twice over: an abstract class can be subclassed and the subclass instantiated, and the abstract keyword misleads readers into thinking the class was designed for inheritance. Option 2 hands out nonsense instances — there is nothing in a RosterMath object to own. Option 3 is the cleaner verdict’s warning: finalizers are dangerous and slow, and no resource is even open here to close. Option 4 is the singleton — the answer for classes wanting exactly ONE instance, not zero; the static methods need no instance at all.',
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
            q: 'Build the club’s trail roster through the factory door and total the census. The three calls are Trail.of("Kalsubai", 1646), Trail.of("Harishchandragad", 1422) and Trail.of("Rajgad", 1318) — predict the roster’s total altitude before any program runs.',
            solution: [
              'Take the roster door by door: each trail enters through the factory, and the word of names the aggregation at every call site — Trail.of("Kalsubai", 1646) for Kalsubai, Trail.of("Harishchandragad", 1422) for Harishchandragad, Trail.of("Rajgad", 1318) for Rajgad.',
              'So, the census arithmetic begins with the first two trails: 1,646 + 1,422 = 3,068 metres for Kalsubai and Harishchandragad.',
              'Now, add the third: 3,068 + 1,318 = 4,386 metres — the 4,386-metre census again, this time built entirely through named factory calls.',
              'Check the door choice: through constructors the same three objects would be born — new Trail("Kalsubai", 1646) and its sisters — with the same total; the factory changed the READING of the roster, not its arithmetic.',
              'Hence the roster totals 4,386 metres, and every line of its construction names what it builds.',
            ],
            answer: 'The 3-trail roster totals 1,646 + 1,422 + 1,318 = 4,386 metres — the census pin, riding the factory door unchanged.',
          },
          {
            q: 'Price the honest itinerary. The Kalsubai rate is 500 rupees a seat, the December walk carries 12 seats, and the G-tier guide rate — Asha’s — is 2,400. Compute the honest itinerary total, then give the one-sentence verdict on why the builder walk reads more honestly than the 33-character telescoping call.',
            solution: [
              'Take the two costs separately: the trail side is the rate times the seats — 500 × 12 — and the guide side is the G-tier rate, 2,400.',
              'So, the trail side: $500 \\times 12 = 6{,}000$ rupees for twelve seats on Kalsubai.',
              'Now, add the guide: $6{,}000 + 2{,}400 = 8{,}400$ rupees — the honest itinerary total, hidden nowhere.',
              'Check it against the pinned walk — new TripItinerary.Builder("Kalsubai"), then .seats(12), then .guide("Asha"), then .build(): the seats are named, the guide is named, and the total is computed from named facts rather than counted positions.',
              'Hence 8,400 rupees — and the verdict in one sentence: the builder names every number at its call site, where Trip("Kalsubai", 500, 12, "Asha") leaves the reader counting.',
            ],
            answer: 'The honest total is 500 × 12 + 2,400 = 8,400 rupees.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The telescoping trap, priced twice. The 4-parameter constructor is Trip(String trail, int fee, int seats, String guide). Consider the two calls Trip("Kalsubai", 500, 12, "Asha") and Trip("Kalsubai", 12, 500, "Asha") — both compile. Say what each books, total each, and explain why the club’s ledger check cannot tell them apart.',
            solution: [
              'Take the first call as intended: the trail Kalsubai, the fee 500 rupees a seat, 12 seats, the guide Asha — the December walk the committee actually voted for.',
              'So, its total: the trail side is 500 × 12 = 6,000, and with the guide rate 2,400 the itinerary totals 6,000 + 2,400 = 8,400 rupees.',
              'Now, the second call: the types still line up — a String, an int, an int, a String — but the meanings have swapped: a 12-rupee fee and 500 seats, and the trail side reads 12 × 500 = 6,000, so the total is again 6,000 + 2,400 = 8,400 rupees.',
              'Check the danger precisely: the two totals are identical because multiplication commutes — 12 × 500 = 500 × 12 = 6,000 — so the ledger cannot flag the swap; only the manifest looks absurd, with five hundred trekkers booked on one Kalsubai dawn.',
              'Hence the verdict: the compiler checks types, not meanings — a wrong number, not an error — and the cure is not a better checker but a named call site, because .seats(12) cannot be read any other way.',
            ],
            answer: 'Both calls total 8,400 rupees — 500 × 12 = 12 × 500 = 6,000, plus 2,400 — which is exactly why the money check cannot catch the swap; only named parameters can.',
          },
          {
            q: 'Walk a second builder. Write the builder chain for a Rajgad itinerary — 12 seats, the guide Esha — and predict its total before it runs. Then, as a check, do the same for a Harishchandragad itinerary with 12 seats and Asha guiding.',
            solution: [
              'Take the required fact to the Builder’s door: new TripItinerary.Builder("Rajgad") — the trail is the one fact no itinerary can exist without.',
              'So, name the rest — .seats(12).guide("Esha").build() — every number and every guide visible at its call site, the object immutable at the end.',
              'Now, the rate card: Rajgad’s fee is 400 a seat and the G-tier guide rate is 2,400, so the trail side is 400 × 12 = 4,800 and the total is 4,800 + 2,400 = 7,200 rupees.',
              'Check with the second walk: Harishchandragad’s fee is 450 a seat, so 450 × 12 = 5,400, plus Asha’s guide rate 2,400 — 7,800 rupees, and again every parameter named.',
              'Hence the two totals — Rajgad 7,200, Harishchandragad 7,800 — and no reader ever counted a position to learn which number was which.',
            ],
            answer: 'Rajgad: 400 × 12 + 2,400 = 7,200 rupees; Harishchandragad: 450 × 12 + 2,400 = 7,800 rupees.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The Integer cache, pinned. A program declares Integer a = 100, b = 100, c = 200, d = 200, e = 127, f = 127. Predict the output of the three == comparisons, state what each equals call would print, and give the boundary the examinations love.',
            solution: [
              'Take the cache’s range first: Integer.valueOf keeps exactly one box for each value from −128 to 127 — every value inside is shared, and every value outside is minted fresh on each call.',
              'So, the 100s: both land inside the cache and receive the SAME box, and a == b compares that one reference to itself — it prints true.',
              'Now, the 200s: both sit outside the cache, so c and d name two different fresh boxes, and c == d compares two references — it prints false. And the 127s: 127 is the cache’s last shelf, so e == f prints true, boundary included.',
              'Check the honest door: a.equals(b), c.equals(d) and e.equals(f) all print true, because equals compares the VALUES, and 200 equals 200 no matter how many boxes hold it.',
              'Hence the standing rule — == for primitives, equals for boxes — and the boundary pair the examinations quote: 127 == 127 is true and 128 == 128 is false, the first value outside the cache.',
            ],
            answer: 'a == b is true; c == d is false; e == f is true — the cache spans −128 to 127, and equals is the honest door for boxes.',
            figures: [
              {
                caption: 'The Integer cache plate: the valueOf cache spans −128 to 127 — one shared box per value inside (the 100 dot compares true), a fresh box per call outside (the 200 dot compares false).',
                svg: jav81CachePlateSvg(),
              },
            ],
          },
          {
            q: 'The DI verdict, on the bench. The club wants a TripLedgerTool that totals itineraries against the club’s ledger. Describe the hardwired version — the tool building its own ledger at field initialisation — and the injected version, and price the difference in one test sentence.',
            solution: [
              'Take the hardwired door: the tool reaches out, its field initialiser saying new Ledger() — and from that line on, one ledger is welded inside every TripLedgerTool that can ever exist.',
              'So, the welded tool’s cost: a test that wants to total three small itineraries must go through the REAL ledger, because the test cannot hand one in — and a second ledger means editing the class, not the call.',
              'Now, the injected door: the constructor takes a Ledger parameter and stores it in the final field — the resource arrives at the door, and the tool owns its work, not its dependencies.',
              'Check the test sentence: with injection, the test builds the tool around a small fake ledger handed in at the constructor door — no real ledger touched, no class edited.',
              'Hence the verdict: pass the resource in — flexibility, reusability and testability arrive together, and the pattern composes with all three creation doors: constructor, factory and builder.',
            ],
            answer: 'The hardwired tool answers "which ledger?" with a weld; the injected tool asks — the constructor parameter is the door, and tests walk through it.',
            figures: [
              {
                caption: 'The DI bench: the hardwired tool builds its own ledger inside (welded, untestable); the injected tool receives the ledger at the constructor door — any ledger, including a test’s fake.',
                svg: jav81DiBenchSvg(),
              },
            ],
          },
          {
            q: 'The obsolete reference, on the trip queue. The club’s TripQueue keeps its trips in an array and pops by decrementing size. Explain why the popped trips survive the collector, and describe the fixed pop — the pop-from-the-stack idiom.',
            solution: [
              'Take the queue’s design: the trips live in an array named elements, and the live count lives in size — the cells beyond size are dead to the program but invisible to the collector, which sees every cell as equally live.',
              'So, the leak: the plain pop returns the trip at the decremented index and leaves the popped trip’s name in its cell — the reference is obsolete, never read again, but the collector cannot know that, and the popped trips and everything they name stay retained.',
              'Now, the fix, the idiom in two moves: take the trip out of the live portion, null the cell it left — elements[size] = null — and return the trip.',
              'Check the bonus: a future bug that reads the nulled cell fails fast with a NullPointerException at the line that erred, instead of quietly reading a popped trip — the loud failure is the kinder one.',
              'Hence the rule: whenever a class manages its own memory, the programmer nulls the cells it frees — the exception, not the norm; the best fix is the narrowest scope, letting variables die on time by themselves.',
            ],
            answer: 'The popped trips survive because the array keeps referencing them after size moves past them; nulling the cell at pop — elements[size] = null — turns a leak the GC cannot see into a cell the GC can collect.',
            figures: [
              {
                caption: 'The trip queue: before the fix, the cells beyond size still name popped trips (dashed, retained); after, those cells hold null and the collector reclaims the popped trips.',
                svg: jav81QueueLeakSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
