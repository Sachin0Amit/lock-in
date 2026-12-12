import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE WITNESSES LADDER: the book’s most-quoted       */
/* pinned numbers stacked by chapter, from the fee census 10,400 /     */
/* 2,080 at ch.2 to the itineraries 8,400 / 9,400 at ch.8 and the      */
/* book census 9 / 38 at the top.                                      */
/* ------------------------------------------------------------------ */

function jav91WitnessesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 640" role="img" aria-label="The witnesses ladder: the book’s most-quoted pinned numbers, stacked by chapter. Chapter 2, the fee census 10,400 / 2,080. Chapter 3, one class and five objects. Chapter 4, the Guide discount 1,920 × 2 = 3,840. Chapter 4 again, the abstract Trip census 6,000 / 7,000 / 13,000. Chapter 5, the refund ladder 500 / 250 and the ratings 21 / 4.2. Chapter 6, the guides filter 4,800. Chapter 7, the honest counter 2,000 and the honest 43. Chapter 8, the itineraries 8,400 / 9,400. Chapter 9, the book census 9 chapters / 38 lessons.">`)
  parts.push(`<text x="440" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the witnesses ladder — the book’s most-quoted numbers, stacked by chapter</text>`)
  const rungs = [
    { tag: 'ch.2', line1: 'the fundamental structures', line2: 'the fee census · the honest mean', badge: '10,400 / 2,080' },
    { tag: 'ch.3', line1: 'the objects', line2: 'the blueprint Member · the constructor census', badge: '1 class · 5 objects' },
    { tag: 'ch.4', line1: 'the type machinery', line2: 'the Guide discount — both guides', badge: '1,920 × 2 = 3,840' },
    { tag: 'ch.4', line1: 'the abstract Trip census', line2: 'the DayTrip door + the Expedition door', badge: '6,000 / 7,000 / 13,000' },
    { tag: 'ch.5', line1: 'the robustness machinery', line2: 'the refund ladder · the ratings census', badge: '500 / 250 · 21 · 4.2' },
    { tag: 'ch.6', line1: 'the library spine', line2: 'the sorted walk · the guides filter', badge: '4,800' },
    { tag: 'ch.7', line1: 'the concurrency craft', line2: 'the broken counter · the tiny walk', badge: '2,000 · the honest 43' },
    { tag: 'ch.8', line1: 'the effective craft', line2: 'the builder itinerary + the with-pattern', badge: '8,400 / 9,400' },
    { tag: 'ch.9', line1: 'the synthesis', line2: 'the whole arc on one page', badge: '9 ch. · 38 lessons' },
  ]
  for (let i = 0; i < 9; i++) {
    const y = 56 + i * 60
    parts.push(`<rect x="30" y="${y}" width="820" height="52" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<rect x="44" y="${y + 14}" width="74" height="24" rx="5" fill="#1e293b"/>`)
    parts.push(`<text x="81" y="${y + 31}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rungs[i].tag}</text>`)
    parts.push(`<text x="132" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rungs[i].line1}</text>`)
    parts.push(`<text x="132" y="${y + 41}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rungs[i].line2}</text>`)
    parts.push(`<rect x="672" y="${y + 10}" width="164" height="32" rx="6" fill="#2563eb"/>`)
    parts.push(`<text x="754" y="${y + 31}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rungs[i].badge}</text>`)
  }
  parts.push(`<text x="440" y="618" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every rung was earned in its chapter first — the recitation adds no number, it only checks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TYPE MACHINERY RETOLD: the Guide discount     */
/* (2,400 × 0.8 = 1,920 per guide, 3,840 both) beside the abstract     */
/* Trip census (500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000,        */
/* joining to 13,000).                                                 */
/* ------------------------------------------------------------------ */

function jav91TypeMapSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 400" role="img" aria-label="The type machinery retold. Left: the Guide discount — 2,400 × 0.8 = 1,920 per guide, and 1,920 + 1,920 = 3,840 for both guides. Right: the abstract Trip census — the DayTrip door at 500 × 12 = 6,000 and the Expedition door at 450 × 10 + 2,500 = 7,000, joined as 6,000 + 7,000 = 13,000.">`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the type machinery retold — the discount + the abstract Trip census</text>`)
  parts.push(`<rect x="26" y="44" width="354" height="240" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="203" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the Guide discount</text>`)
  parts.push(`<text x="203" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">2,400 × 0.8</text>`)
  parts.push(`<text x="203" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">= 1,920 per guide</text>`)
  parts.push(`<text x="203" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">1,920 + 1,920 — Asha and Esha</text>`)
  parts.push(`<text x="203" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">= 3,840 both guides</text>`)
  parts.push(`<text x="203" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the two tier-G guides of the roster</text>`)
  parts.push(`<text x="203" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the dispatch witness — 1,920 through the override</text>`)
  parts.push(`<rect x="420" y="44" width="414" height="240" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="627" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the abstract Trip census</text>`)
  parts.push(`<rect x="436" y="86" width="182" height="122" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="527" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">DayTrip</text>`)
  parts.push(`<text x="527" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the Kalsubai day door</text>`)
  parts.push(`<text x="527" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">500 × 12</text>`)
  parts.push(`<text x="527" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">= 6,000</text>`)
  parts.push(`<rect x="636" y="86" width="182" height="122" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="727" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Expedition</text>`)
  parts.push(`<text x="727" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the base-camp door</text>`)
  parts.push(`<text x="727" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">450 × 10 + 2,500</text>`)
  parts.push(`<text x="727" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">= 7,000</text>`)
  parts.push(`<rect x="436" y="226" width="382" height="44" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="627" y="253" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">6,000 + 7,000 = 13,000</text>`)
  parts.push(`<rect x="26" y="320" width="808" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="349" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the two census totals — the guides’ discount 3,840 · the trips’ census 13,000</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONCURRENCY CRAFT RETOLD: the broken counter  */
/* (two desks at 1,000, the honest 2,000, the race fewer-and-varies), */
/* the tiny walk (41 → the honest 43, the race 42), and the Futures    */
/* merge (6,000 + 7,000 = 13,000).                                     */
/* ------------------------------------------------------------------ */

function jav91ConcurMapSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 430" role="img" aria-label="The concurrency craft retold. Top left, the broken counter: desk A with 1,000 and desk B with 1,000, the honest serial total 2,000, the raced total fewer and varying run to run. Top right, the tiny walk: a tally of 41, two ascents, the honest 43 against the raced 42 with one lost. Bottom, the Futures merge: the DayTrip task 6,000 plus the Expedition task 7,000 equals 13,000.">`)
  parts.push(`<defs><marker id="jav91cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the concurrency craft retold — the lost updates + the safe merge</text>`)
  parts.push(`<text x="26" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the broken counter</text>`)
  parts.push(`<rect x="26" y="72" width="180" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="116" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk A · 1,000</text>`)
  parts.push(`<rect x="218" y="72" width="180" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="308" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk B · 1,000</text>`)
  parts.push(`<line x1="116" y1="116" x2="160" y2="146" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<line x1="308" y1="116" x2="264" y2="146" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<rect x="26" y="150" width="372" height="44" rx="8" fill="#059669"/>`)
  parts.push(`<text x="212" y="177" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">the honest serial total — 2,000</text>`)
  parts.push(`<text x="26" y="216" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the race — fewer than 2,000, and it varies run to run</text>`)
  parts.push(`<text x="436" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the tiny walk</text>`)
  parts.push(`<rect x="436" y="72" width="104" height="44" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="488" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the tally 41</text>`)
  parts.push(`<line x1="540" y1="94" x2="576" y2="94" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<rect x="584" y="72" width="96" height="44" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="632" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">+1 · +1</text>`)
  parts.push(`<line x1="680" y1="84" x2="702" y2="80" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<line x1="680" y1="104" x2="702" y2="120" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<rect x="708" y="66" width="126" height="32" rx="6" fill="#059669"/>`)
  parts.push(`<text x="771" y="87" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">the honest 43</text>`)
  parts.push(`<rect x="708" y="104" width="126" height="32" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="771" y="125" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the race — 42</text>`)
  parts.push(`<text x="762" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">one of the honest 43 lost</text>`)
  parts.push(`<text x="26" y="248" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the Futures merge</text>`)
  parts.push(`<rect x="26" y="262" width="210" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="131" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the DayTrip task — 6,000</text>`)
  parts.push(`<text x="252" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">+</text>`)
  parts.push(`<rect x="272" y="262" width="240" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="392" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the Expedition task — 7,000</text>`)
  parts.push(`<text x="528" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">=</text>`)
  parts.push(`<rect x="548" y="262" width="286" height="44" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="691" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">the merged census — 13,000</text>`)
  parts.push(`<rect x="26" y="330" width="808" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="357" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the concurrency census — 2,000 honest · 43 honest · 13,000 merged — every number recited from ch.7</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks91c: Block[] = [
  {
    kind: 'heading',
    text: 'The craft, the disciplines, and the page itself',
  },
  {
    kind: 'para',
    text: 'Ch. 8 recited begins at a construction site. The telescoping constructor was priced and rejected: let Trip grow from 2 parameters to 4 to 6, and a call carrying Kalsubai, 500, 12 and Asha leaves everyone guessing which number is the fee and which the seats. The builder answered with names — a fresh TripItinerary.Builder carrying the trail Kalsubai, 12 seats and the guide Asha through named call sites, then building an immutable result. Its census: the trail fee 500 × 12 = 6,000 for the seats, plus the guide fee 2,400, for an itinerary of 8,400. Every term is named at the call site, nothing positional is left to misread, and the result is frozen — no setters, final fields, a final class, defensive copies at the doors.',
  },
  {
    kind: 'para',
    text: 'The with-pattern answered the change problem. Ask the built itinerary for 14 seats and you do not edit it — you receive a fresh itinerary at 500 × 14 + 2,400 = 9,400, with the original 8,400 untouched. Immutable things are not updated; they are superseded. And the Integer cache closed the chapter’s trap census: the platform may cache boxed values from −128 to 127, so two boxed 100s compared with == can read true while two boxed 200s read false. The comparison is unreliable by design, and equals is the only honest door — the craft chapter’s last lesson in writing what you mean.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8400',
    note: 'The builder itinerary — the trail fee 500 × 12 seats plus the guide fee 2,400, every term named at the call site. The census the effective craft earned.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 14 + 2400 = 9400',
    note: 'The with-pattern sibling — 14 seats build a fresh 9,400, and the original 8,400 is untouched. Immutability priced: a new object per change, and the old one still true.',
  },
  {
    kind: 'figure',
    caption: 'The witnesses ladder. The book’s most-quoted numbers stacked by chapter — the fee census 10,400 / 2,080; the blueprint’s 1 class and 5 objects; the discount 1,920 × 2 = 3,840; the trips 6,000 / 7,000 / 13,000; the refunds 500 / 250 and the ratings 21 / 4.2; the guides filter 4,800; the counter 2,000 and the honest 43; the itineraries 8,400 / 9,400; and the book census 9 chapters / 38 lessons. Every rung was earned in its chapter first.',
    svg: jav91WitnessesSvg(),
  },
  {
    kind: 'para',
    text: 'The ladder is the book’s cheque stub. Down the rungs: 4,386 metres of trail; 10,400 rupees of fees and the mean 2,080; the discount 1,920 doubling to 3,840; the trips 6,000, 7,000 and 13,000; the refunds 500 and 250 beside the ratings 21 and 4.2; the guides 4,800; the honest 2,000 and the honest 43; the itineraries 8,400 and 9,400. Each rung names the chapter that earned it, and no rung was invented for this page. A synthesis that needed new numbers would be a confession — this one needs none.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the synthesis number strip',
    steps: [
      'Take the world first: the trails stand at 1,646, 1,422 and 1,318 metres — 4,386 in all — and the fees at 2,400, 1,800, 2,000, 1,800 and 2,400, summing to 10,400 with the honest mean 2,080.',
      'So, the type machinery: the Guide discount takes each 2,400 fee to 1,920 — 3,840 for both guides — and the abstract Trip’s doors pay 500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000, together 13,000.',
      'Now, the robustness: the refund ladder returns 500 at 8 days of notice and 250 at 3, and refuses the day of departure; the ratings {4, 5, 4, 5, 3} sum to 21 with mean 4.2, read from a roster file of 5 lines.',
      'Check the library: the sorted walk runs Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, the guides filter keeps 2 of 5 for 4,800, and the grouping lands Pune 2, Delhi 2, Nashik 1.',
      'Take the concurrency: the counter’s honest total is 2,000 — the race prints fewer and varies; the tiny walk’s honest 43 loses one to print 42; and the Futures merge 6,000 + 7,000 = 13,000.',
      'Hence the craft: the builder’s itinerary 500 × 12 + 2,400 = 8,400 with its 14-seat sibling 9,400, and the cache bounds −128 to 127, where two boxed 100s compare true and two boxed 200s compare false. The strip is complete, and every number on it has now been recited twice — once earned, once checked.',
    ],
    answer: 'The full strip: 4,386 · 10,400 / 2,080 · 1,920 / 3,840 · 6,000 / 7,000 / 13,000 · 500 / 250 · 21 / 4.2 · 4,800 · Pune 2 / Delhi 2 / Nashik 1 · 2,000 / 43 · 8,400 / 9,400 · −128 to 127.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Telescoping constructor',
        def: 'A constructor that grows a parameter at a time until its call sites are unreadable — the 2 → 4 → 6 parameter walk that the builder replaces.',
      },
      {
        term: 'Builder',
        def: 'A creation pattern that takes named calls for every parameter and then builds one immutable result — the TripItinerary whose census is 8,400.',
      },
      {
        term: 'The with-pattern',
        def: 'A change idiom for immutable objects: request a variation and receive a fresh object — 14 seats build 9,400 — leaving the original untouched.',
      },
      {
        term: 'The Integer cache',
        def: 'The platform’s small cache of boxed values, −128 to 127: inside it two boxed 100s can compare true with ==; outside it two boxed 200s compare false.',
      },
      {
        term: 'Immutable object',
        def: 'An object whose state cannot change after construction — no setters, final fields, a final class, defensive copies — safe to share and safe to read concurrently.',
      },
      {
        term: 'Discipline',
        def: 'A habit this book pinned beside the chapters: catch or declare, the reverse close order, the equality laws, the happens-before rules, the recipe, red-green-refactor.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Beside the arc, not inside it, stand the six disciplines the book pinned as habits rather than chapters. They are recited as one strip because each one guards more than one floor of the tower. Here is the strip, whole:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The exception discipline — catch or declare: a checked condition is either handled where it stands or declared upward; never silenced, never swallowed.',
      'The resource discipline — the reverse close order: resources acquired first close last, and try-with-resources writes the close for you.',
      'The equality discipline — the 5 equals laws plus the hash law: reflexive, symmetric, transitive, consistent, and false against null — and equal objects must share hash codes, computed from the same fields on both sides.',
      'The memory discipline — the five happens-before rules: program order, the monitor lock, the volatile field, thread start and thread join; a read that must see a write needs one of the five.',
      'The creation discipline — the recipe: prefer a static factory when a name helps, reach for the builder when parameters crowd, keep the constructor honest when neither applies.',
      'The test discipline — red-green-refactor: watch the test fail for the right reason, make it pass, then clean up with the suite still green.',
    ],
  },
  {
    kind: 'para',
    text: 'None of the six belongs to a single chapter, which is why the map draws them as a rail beside the tower. The exception discipline was pinned in the robustness chapter but pays daily in the library spine, where the honest door returns empty rather than null. The happens-before rules were pinned in the concurrency chapter but stand behind every immutable object the craft chapter built — an object safely published needs no lock to read. The equality laws pay the moment any roster member goes into a set or a map, and the creation recipe pays the moment any constructor grows past three honest parameters. A discipline is a promise that survives the chapter that taught it; the arc is what you know, the disciplines are how you behave.',
  },
  {
    kind: 'para',
    text: 'So the page is full, and honesty demands an inventory. You own a language: the types and operators of ch. 2, the objects and references of ch. 3. You own the machinery that makes it large: inheritance, interfaces and generics from ch. 4; exceptions and resources from ch. 5. You own a library — the collections and streams of ch. 6 — that answers most everyday questions without a hand-written loop. You own the concurrency craft of ch. 7, or at least its honest beginnings: what races, what synchronizes, and what a future hands over. And you own the effective craft of ch. 8: how to create, how to freeze, how to compare, how to test. That is the platform on one page — and not one number on the page was invented to fill it.',
  },
  {
    kind: 'para',
    text: 'The page ends; the platform does not — three doors stand open from here, and every one of them is made of things you already own. Door one: Backend Engineering’s Spring ecosystem, the dependency-injection world — the wiring of the craft chapter and the annotations of the robustness chapter, cashed into a framework where the container builds and hands you the objects. Door two: the JVM’s modern language family — Kotlin, Groovy and Scala — different syntaxes above the same bytecode, the ch. 1 contract paying out one more time. Door three is a return: the shelf resumes with the DBMS book at 2 of 10, its ch. 3 bank standing. The next lessons of this chapter come first — the exam census, then the review — and the OCA and OCP registers are the lens they use.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doors, named',
    text: 'Backend Engineering owns the first door: the Spring ecosystem, where dependency injection and annotations become the framework’s daily grammar. The JVM’s language family owns the second: Kotlin, Groovy and Scala compile to the same bytecode the contract promised you. The shelf owns the third: the DBMS book waits at 2 of 10 with its ch. 3 bank standing, and the standing directive never stops. None of these doors requires a new platform — that is precisely the point of having one.',
  },
  {
    kind: 'para',
    text: 'This lesson introduced nothing, and that was its design. Nine chapters recited, every witness checked against the pins, the disciplines stacked beside the arc, and the world still standing — five members, three trails, 4,386 metres, 10,400 rupees. The next lesson prices the craft census at exam level: the predict-the-output shapes, the find-the-bug traps and the recognition families the whole book drilled. The review that follows closes the book’s books and hands you the registers. The platform is on one page now; the rest of the chapter teaches you to defend it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The five annual fees of the 2026 roster are 2,400, 1,800, 2,000, 1,800 and 2,400 rupees. What is the honest mean fee?',
        options: ['2,080', '2,400', '10,400', '1,920', '4,386'],
        answer: 0,
        explain: 'The sum is 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, and 10,400 ÷ 5 = 2,080 — the honest mean, the number ch. 2 priced. The 2,400 option is one guide’s fee, a single row rather than the roster’s statistic. The 10,400 option is the sum, so it answers a different question — it forgets the division. The 1,920 option is a guide’s fee after the 80-per-cent discount, a ch. 4 number, not ch. 2’s mean. The 4,386 option is the trail-height census in metres, not a fee at all.',
      },
      {
        q: 'A guide’s 2,400-rupee annual fee is discounted to 80 per cent through the Guide subtype. What does each guide pay?',
        options: ['1,840', '1,920', '2,080', '3,840', '2,400'],
        answer: 1,
        explain: '2,400 × 0.8 = 1,920 per guide — the dispatch witness of the type machinery, and both guides together pay 1,920 + 1,920 = 3,840. The 1,840 option is a slip: 0.8 × 2,300 would be 1,840, but the fee is 2,400. The 2,080 option is the roster’s mean fee from ch. 2, imported from the wrong census. The 3,840 option is both guides added — the census sum, not one guide’s price. The 2,400 option is the undiscounted fee the discount starts from, so it describes the wrong door.',
      },
      {
        q: 'Two registration desks each credit 1,000 updates to one shared tally. What does the honest, serialized program print?',
        options: ['1,000', '2,000', 'Fewer than 2,000, and it varies run to run', '43', '42'],
        answer: 1,
        explain: 'Serialized, the two desks’ credits land one after the other: 1,000 + 1,000 = 2,000, the honest serial total. The 1,000 option counts one desk alone, half the work. The fewer-and-varies option describes the raced outcome — the lost update the unguarded version prints — and the question asks about the honest program, so it is the right description of the wrong program. The 43 option is the tiny walk’s honest total, a different witness from the same chapter. The 42 option is the tiny walk’s raced result, with one of the honest 43 lost.',
      },
      {
        q: 'A built itinerary carries Kalsubai at 500 per seat, 12 seats and the guide Asha at 2,400. What is the itinerary’s census?',
        options: ['7,000', '9,400', '8,400', '6,000', '13,000'],
        answer: 2,
        explain: 'The seats cost 500 × 12 = 6,000, and adding the guide fee 2,400 gives 6,000 + 2,400 = 8,400 — the builder itinerary the craft chapter pinned. The 7,000 option is the Expedition census from the type machinery, imported from the wrong chapter. The 9,400 option is the with-pattern sibling at 14 seats — 500 × 14 + 2,400 — a fresh itinerary, not this one. The 6,000 option stops at the trail fee and forgets the guide. The 13,000 option is the two trips merged — the DayTrip 6,000 plus the Expedition 7,000 — the Futures number, not the builder’s.',
      },
      {
        q: 'Within which bounds may the platform cache boxed Integer values, so that two boxed 100s compared with == can read true?',
        options: ['0 to 100', '−127 to 128', '0 to 127', '−128 to 127', '−128 to 256'],
        answer: 3,
        explain: 'The cache spans −128 to 127: 100 boxes inside it, so two boxed 100s can be the same cached object and compare true, while two boxed 200s sit outside and compare false. The 0 to 100 option forgets the negative half and the values above 100. The −127 to 128 option is the off-by-one mirror of the true bounds on both ends. The 0 to 127 option keeps the upper bound but drops the negatives, where the cache also lives. The −128 to 256 option invents an upper bound the platform never pinned.',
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
            q: 'Recite the fee census of the 2026 roster and derive the honest mean. Every number must match the pins.',
            solution: [
              'Take the five fees in roster order: Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400 — two guides, two trekkers, one maintenance lead.',
              'So, sum them: 2,400 + 1,800 = 4,200; 4,200 + 2,000 = 6,200; 6,200 + 1,800 = 8,000; 8,000 + 2,400 = 10,400.',
              'Now, divide by the count of members: 10,400 ÷ 5 = 2,080 — the honest per-member fee.',
              'Check the mean against the rows: no member actually pays 2,080 — the trekkers pay 1,800 and the guides 2,400 — which is exactly what a mean is, the roster’s statistic rather than a person’s bill.',
              'Hence the world census stands recited: fees 10,400, mean 2,080 — the numbers ch. 2 priced and every chapter since has reused.',
            ],
            answer: 'The fees sum to 10,400 rupees; the honest mean is 2,080.',
          },
          {
            q: 'Recite the refund ladder. One member cancels a Kalsubai booking with 9 days of notice; another with 3 days; a third on the day of departure. What does each receive?',
            solution: [
              'Take the ladder as ch. 5 pinned it: 8 days of notice or more returns the full 500; 3 days returns 250; the day of departure is refused outright.',
              'So, the 9-day cancellation clears the top rung — 9 days is at least 8 — and the full 500 comes back.',
              'Now, the 3-day cancellation lands exactly on the middle rung: 250 returned, half the fee.',
              'Check the day-of-departure case: the bottom rung does not open — no refund, and the honest program says so in writing rather than returning a silent 0.',
              'Hence the ladder is 500 / 250 / refused — the robustness machinery priced as a policy, with its refusal as explicit as its payouts.',
            ],
            answer: '9 days → 500; 3 days → 250; the day of departure → refused.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Re-derive the type machinery’s census: the Guide discount and the abstract Trip total. Draw the retelling map if it helps.',
            solution: [
              'Take the guides first: Asha and Esha, the two tier-G members, each carrying the 2,400 annual fee before any machinery touches it.',
              'So, apply the discount: 2,400 × 0.8 = 1,920 per guide, and both guides together pay 1,920 + 1,920 = 3,840.',
              'Now, the abstract Trip’s day door: Kalsubai at 500 per seat with 12 seats booked is 500 × 12 = 6,000.',
              'Take the expedition door: 450 per seat for 10 seats — 4,500 — plus the 2,500 base-camp charge, for 7,000.',
              'Check the join: 6,000 + 7,000 = 13,000 — the abstract type’s promise, paid in full by its two concrete doors.',
              'Hence the type machinery’s census reads 1,920 / 3,840 for the guides and 6,000 / 7,000 / 13,000 for the trips — every number the chapter pinned, none changed by the retelling.',
            ],
            answer: 'The guides pay 1,920 each, 3,840 together; the trips pay 6,000 and 7,000, totalling 13,000.',
            figures: [
              {
                caption: 'The type machinery retold. Left: the Guide discount — 2,400 × 0.8 = 1,920 per guide, 3,840 for both, with the dispatch witness named. Right: the abstract Trip census — the DayTrip door at 500 × 12 = 6,000 and the Expedition door at 450 × 10 + 2,500 = 7,000, joining to 13,000 in the blue bar. The bottom strip carries the two totals together.',
                svg: jav91TypeMapSvg(),
              },
            ],
          },
          {
            q: 'Recite the library spine’s three reads: the sorted walk, the guides filter and the city grouping.',
            solution: [
              'Take the three trails with their heights: Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318.',
              'So, the sorted walk keys them by height: Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, with firstKey Rajgad and lastKey Kalsubai — no hand-written sort anywhere.',
              'Now, the filter keeps only the tier-G guides: Asha and Esha survive — 2 of 5 — with fees 2,400 + 2,400 = 4,800.',
              'Check the grouping by home city: Pune holds Asha and Chetan for 2, Delhi holds Divya and Esha for 2, Nashik holds Bala alone for 1.',
              'Hence the spine’s census: the walk Rajgad → Harishchandragad → Kalsubai, the guides 2 of 5 for 4,800, and the grouping Pune 2 / Delhi 2 / Nashik 1 — three reads, one roster, no loop.',
            ],
            answer: 'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646; the guides filter 4,800; the grouping Pune 2 / Delhi 2 / Nashik 1.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Re-derive the concurrency census: the broken counter, the tiny walk and the Futures merge. Draw the retelling map if it helps.',
            solution: [
              'Take the counter: two desks, each crediting 1,000 updates to one shared tally, with no lock in sight.',
              'So, the honest serialized run totals 1,000 + 1,000 = 2,000 — but the raced run loses updates and prints fewer, a number that varies from run to run.',
              'Now, the tiny walk at the smallest scale: the tally starts at 41, two desks each record one ascent, and the honest total is 43.',
              'Check the raced outcome: the walk can print 42 with both desks believing their ascent landed — one of the honest 43 is lost to the interleaving.',
              'Take the safe shape: the executor holds the DayTrip task returning 6,000 and the Expedition task returning 7,000, and the futures merge to 6,000 + 7,000 = 13,000.',
              'Hence the concurrency census: 2,000 honest against fewer-that-varies, 43 honest against 42, and the merge 13,000 — the same 13,000 the type machinery promised, arriving safely from two threads.',
            ],
            answer: 'The counter: honest 2,000, raced fewer-and-varies; the walk: honest 43, raced 42; the merge: 13,000.',
            figures: [
              {
                caption: 'The concurrency craft retold. Top left: the broken counter — two desks at 1,000 each, the honest serial total 2,000, the raced total fewer and varying run to run. Top right: the tiny walk — a tally of 41, two ascents, the honest 43 against the raced 42 with one lost. Bottom: the Futures merge — the DayTrip task 6,000 plus the Expedition task 7,000, equal to 13,000.',
                svg: jav91ConcurMapSvg(),
              },
            ],
          },
          {
            q: 'Recite the effective craft: the builder itinerary, its with-pattern sibling and the Integer cache bounds.',
            solution: [
              'Take the builder’s call site, every term named: the trail Kalsubai at 500 per seat, 12 seats, and the guide Asha at 2,400 — nothing positional left to misread.',
              'So, the itinerary’s census: 500 × 12 = 6,000 for the seats, plus 2,400 for the guide, is 8,400 — an immutable result, no setters, final fields, a final class, defensive copies at the doors.',
              'Now, the with-pattern: ask for 14 seats and a fresh itinerary is built at 500 × 14 + 2,400 = 9,400, with the original 8,400 untouched.',
              'Check the cache: the platform may box from −128 to 127, so two boxed 100s can compare true with == while two boxed 200s compare false — equals is the only honest door.',
              'Hence the craft’s census: 8,400 / 9,400 / −128 to 127 — creation named, change safe, comparison honest.',
            ],
            answer: '8,400 for the built itinerary; 9,400 for the 14-seat sibling; the cache spans −128 to 127.',
          },
        ],
      },
    ],
  },
]
