import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONTRACT PLATE: the five equals laws plus the  */
/* hashCode law as a six-line ledger, each with its Trail witness.    */
/* ------------------------------------------------------------------ */

function jav32ContractSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The contract plate — six laws, one Trail witness each. Row one, reflexive: x.equals(x) is true; witness: t.equals(t) returns true, and a set finds its own entry. Row two, symmetric: x.equals(y) exactly when y.equals(x); witness: two Kalsubai copies agree both ways. Row three, transitive: x equal to u and u equal to v force x equal to v; witness: three copies, every pair true. Row four, consistent: equal stays equal while the fields stand still; witness: contains answers the same on every call. Row five, non-nullity: x.equals(null) is false, never a throw; witness: t.equals(null) answers false, quietly. Row six, highlighted in emerald, the hash code law: equal objects have equal hash codes; witness: the same fields hashed, the codes agree. The bottom strip states: the five equals laws hold the door — the hash code law decides which door; the pair is inseparable — always override hashCode when you override equals.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the contract plate — six laws, one Trail witness each</text>`)
  parts.push(`<rect x="24" y="44" width="752" height="26" fill="#334155"/>`)
  parts.push(`<text x="107" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">LAW</text>`)
  parts.push(`<text x="365" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">THE DEMAND</text>`)
  parts.push(`<text x="658" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">TRAIL WITNESS</text>`)
  // row 1 — reflexive
  parts.push(`<rect x="24" y="72" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">REFLEXIVE</text>`)
  parts.push(`<text x="365" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(x) is true</text>`)
  parts.push(`<text x="658" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">t.equals(t) → true</text>`)
  parts.push(`<text x="658" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a set finds its own entry</text>`)
  // row 2 — symmetric
  parts.push(`<rect x="24" y="124" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">SYMMETRIC</text>`)
  parts.push(`<text x="365" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(y) exactly when y.equals(x)</text>`)
  parts.push(`<text x="658" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">two Kalsubai copies</text>`)
  parts.push(`<text x="658" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">agree both ways</text>`)
  // row 3 — transitive
  parts.push(`<rect x="24" y="176" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">TRANSITIVE</text>`)
  parts.push(`<text x="365" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x~u and u~v force x~v</text>`)
  parts.push(`<text x="658" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">three copies:</text>`)
  parts.push(`<text x="658" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">every pair true</text>`)
  // row 4 — consistent
  parts.push(`<rect x="24" y="228" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">CONSISTENT</text>`)
  parts.push(`<text x="365" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">equal stays equal while fields stand still</text>`)
  parts.push(`<text x="658" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">contains answers the same</text>`)
  parts.push(`<text x="658" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">on every call</text>`)
  // row 5 — non-nullity
  parts.push(`<rect x="24" y="280" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">NON-NULLITY</text>`)
  parts.push(`<text x="365" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(null) is false — never a throw</text>`)
  parts.push(`<text x="658" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">t.equals(null) → false,</text>`)
  parts.push(`<text x="658" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">quietly</text>`)
  // row 6 — the hash code law (the inseparable star)
  parts.push(`<rect x="24" y="332" width="752" height="48" fill="#059669"/>`)
  parts.push(`<text x="107" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE HASH CODE LAW</text>`)
  parts.push(`<text x="365" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">equal objects have equal hash codes</text>`)
  parts.push(`<text x="658" y="356" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same fields hashed —</text>`)
  parts.push(`<text x="658" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the codes agree</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the five equals laws hold the door — the hash code law decides which door</text>`)
  parts.push(`<text x="400" y="438" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the pair is inseparable — always override hashCode when you override equals</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE CONTAINS() LIE: the broken set answers     */
/* false to a present member because the hash is consulted first.    */
/* ------------------------------------------------------------------ */

function jav32ContainsLieSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The contains lie. A broken HashSet — equals overridden, hashCode not — holds t1 in bucket 3 and t2 in bucket 9. A third content-identical probe, t3, carries its own identity hash, which names bucket 6; the set walks there, finds the room empty, never asks equals, and answers contains false — even though t1.equals(t3) is true. The bottom strip states: t1.equals(t3) is true, yet the set answers contains false — the hash is consulted first, and equals never is.">`)
  parts.push(`<defs><marker id="jav32cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the contains() lie — present but not found</text>`)
  parts.push(`<rect x="80" y="48" width="200" height="44" rx="6" fill="#7c3aed"/>`)
  parts.push(`<text x="180" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t3 · Kalsubai 1,646 — the probe</text>`)
  parts.push(`<rect x="560" y="48" width="200" height="44" rx="6" fill="#059669"/>`)
  parts.push(`<text x="660" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1.equals(t3) → true</text>`)
  parts.push(`<text x="660" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same fields, says equals</text>`)
  parts.push(`<text x="388" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">t3’s identity hash names bucket 6</text>`)
  parts.push(`<path d="M 280 70 L 496 70 L 496 252" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav32cArrow)"/>`)
  parts.push(`<text x="304" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t1 — equal to t3</text>`)
  parts.push(`<text x="496" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the probe looks here</text>`)
  parts.push(`<text x="688" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t2 — equal to t3</text>`)
  for (let i = 0; i < 10; i++) {
    const x = 80 + 64 * i
    const cx = x + 32
    if (i === 3 || i === 9) {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#334155" stroke="#334155" stroke-width="1"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${i}</text>`)
      parts.push(`<text x="${cx}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${i === 3 ? 't1' : 't2'}</text>`)
    } else if (i === 6) {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">6</text>`)
      parts.push(`<text x="${cx}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">empty</text>`)
    } else {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
    }
  }
  parts.push(`<rect x="24" y="350" width="752" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">t1.equals(t3) is true — yet contains(t3) answers false: the hash is consulted first, and equals never is</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE MUTABLE-KEY STRANDING: the stored trail    */
/* sits in the room its OLD hash named; its NEW hash points at the   */
/* wrong room; no probe can reach it.                                 */
/* ------------------------------------------------------------------ */

function jav32StrandSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The mutable-key stranding. Top panel, insertion day with fee 450: the trail Harishchandragad at 1,422 metres with fee 450 is hashed from name, altitude and fee, and filed in bucket B; size reports 1 and contains finds it. Bottom panel, after setFee to 400: the stored trail still sits in bucket B, but its hash is now computed from fee 400 and names a different bucket, B prime. A probe with fee 400 hashes to B prime and finds it empty; a probe with fee 450 reaches B but equals compares 450 with 400 and answers false. The bottom strip states: stranded — size still counts it and iteration still lists it, but no probe can reach it.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32sB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32sR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the mutable-key hazard — the trail outgrows its room</text>`)
  // top panel — insertion day
  parts.push(`<rect x="24" y="44" width="752" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="68" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">INSERTION DAY — fee 450</text>`)
  parts.push(`<rect x="60" y="86" width="200" height="40" rx="6" fill="#334155"/>`)
  parts.push(`<text x="160" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Harishchandragad · 1,422 · 450</text>`)
  parts.push(`<line x1="260" y1="106" x2="396" y2="106" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32sB)"/>`)
  parts.push(`<rect x="400" y="86" width="170" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="485" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket B</text>`)
  parts.push(`<text x="485" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">filed and stored</text>`)
  parts.push(`<text x="640" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">size() → 1</text>`)
  parts.push(`<text x="640" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">contains finds it</text>`)
  parts.push(`<text x="400" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the code was computed from (name, altitude, fee 450) — and the trail filed accordingly</text>`)
  // bottom panel — after the revision
  parts.push(`<rect x="24" y="196" width="752" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="220" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">AFTER setFee(400) — the mid-season revision</text>`)
  parts.push(`<rect x="60" y="236" width="200" height="40" rx="6" fill="#334155"/>`)
  parts.push(`<text x="160" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same object — fee now 400</text>`)
  parts.push(`<rect x="400" y="236" width="170" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="485" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket B</text>`)
  parts.push(`<text x="485" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the trail still sits here</text>`)
  parts.push(`<text x="633" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">its hash now names B′</text>`)
  parts.push(`<line x1="570" y1="260" x2="696" y2="260" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav32sR)"/>`)
  parts.push(`<rect x="700" y="236" width="64" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="732" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">B′</text>`)
  parts.push(`<text x="400" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">probe with fee 400 hashes to B′ — that room is empty — not found</text>`)
  parts.push(`<text x="400" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">probe with fee 450 reaches B — equals compares 450 with 400 — still not found</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="352" width="752" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stranded: size() still counts it and iteration still lists it — no probe can reach it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks32c: Block[] = [
  {
    kind: 'para',
    text: 'The cheapest legal hashCode is a constant. return 2026 — the season year — satisfies every provision of the contract: it is consistent within the run, and equal objects trivially share it, because every object shares it. It is also a small disaster. With one code for everything, the board has one occupied bucket and the set degenerates into a line: every add files into the same room, every contains walks the whole room asking equals of each resident, and a set built to answer in one step answers in n — the O(n) set, priced. The club’s three trails would never notice the difference; a national registry of thousands would crawl. The contract permits the constant; performance prices it; the craft refuses it.',
  },
  {
    kind: 'algorithm',
    title: 'The constant hashCode — legal, and legally awful',
    lines: [
      { code: '@Override' },
      { code: 'public int hashCode() {', note: 'provisions 1 and 2 hold trivially…' },
      { code: '    return 2026;', note: '…because every object shares the code — one bucket, one line, every lookup walks it' },
      { code: '}' },
    ],
  },
  {
    kind: 'table',
    caption: 'Four candidate hashCode methods for a Trail whose equals reads name and altitude — one correct, one broken, one legal but slow, one legal but weak.',
    head: ['Candidate', 'The contract', 'The price'],
    rows: [
      ['Objects.hash(name, altitude)', 'holds — equal trails hash alike', 'the discipline: the same field list equals reads, well spread'],
      ['Objects.hash(name, altitude, fee)', 'broken — fee is not in equals', 'equal trails with fees 500 and 450 hash differently; the set keeps both — the census bug returns'],
      ['return 2026;', 'holds, trivially', 'every object in one bucket; contains walks the line — the O(n) set'],
      ['Objects.hash(name)', 'holds — a subset can never disagree', 'weak spread: same-named trails collide in one bucket; equals sorts them out, but every lookup pays'],
    ],
  },
  {
    kind: 'para',
    text: 'The recipe’s third line hides a debate the ground books argue in full: getClass or instanceof? The getClass rule compares classes exactly — a Trail is equal only to a Trail, never to a subclass — which keeps transitivity safe when subclasses add fields equality can see, at the price of refusing a subclass entry the right to be equal to anything at all. The instanceof rule is more generous — a GuidedTrail can equal a plain Trail — and it is the right choice only when equality is fixed once in the superclass and equals is declared final there, so no subclass can contradict it. The standard library carries the cautionary tale: java.sql.Timestamp extends java.util.Date and adds a nanoseconds value, and the two equals implementations cannot both be honest — a museum exhibit of symmetry broken by a value component. Effective Java item 10 prices both sides and lands where the club lands: for a value class, make the subclassing question disappear.',
  },
  {
    kind: 'para',
    text: 'For Trail, the committee writes the verdict into the class itself: the equality of a trail is fixed at the peak — name and altitude — and no subclass may add a value component to it. The honest enforcements are three. Declare the class final, so no subclass exists to disagree. Compose instead of inherit, so a guided walk has a Trail rather than is one. Or make the carrier a record, where the question cannot arise — which is where this lesson is heading. Any of the three dissolves the debate; none of them is optional, because the colour-blind GuidedTrail of the first section is what an unresolved debate looks like at run time.',
  },
  {
    kind: 'para',
    text: 'One hazard remains, and it is the club’s own first draft that teaches it. The draft Trail put fee inside both methods — equals compared name, altitude and fee; hashCode drank from the same three fields — and offered setFee, because the committee revises permit fees mid-season. In March the committee inserts Harishchandragad with its fee of 450; the set computes the code from the name, the altitude 1,422 and the fee 450, and files the trail in the room that code names. In June the permit is renegotiated and the fee becomes 400. The stored object is still in the set — but it now sits in a room its current code no longer names.',
  },
  {
    kind: 'para',
    text: 'Ask the set anything. A probe built with the new fee 400 hashes to the new code, walks to the new room, and finds it empty — the stored trail is elsewhere. A probe built with the old fee 450 hashes to the old room, finds the stored trail, and asks equals — which now compares the probe’s 450 against the stored trail’s current 400 and answers false. Both probes miss; size() still counts the trail; iteration still lists it; remove() fails exactly as contains() did, so the entry cannot even be cleaned out. The trail is stranded — present, counted, and unreachable. The cure is structural: whatever equals and hashCode read must never change while the object lives in a hash-based collection. Keep the key fields immutable, and let mutable facts like fees live outside the pair — which is exactly what the club’s final decision, fee out of both methods, already did.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The mutable-key hazard',
    text: 'Never mutate a field that equals or hashCode reads while the object sits in a hash-based collection. The set filed the entry under the code it had at insertion; change the code and the entry becomes a ghost — counted by size(), visible to iteration, unreachable by contains() and remove(). The safe sets key on immutable data; the club’s final Trail keys on name and altitude, which a mountain does not change, and lets the fee be a mutable, non-key fact.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Break each equals law on a Trail and name what breaks',
    steps: [
      'Take the five laws one at a time and write, for each, the smallest override that breaks it on a Trail.',
      'So, reflexivity: an equals that refuses any trail whose fee is 500 — a placeholder guard — makes t.equals(t) false for Kalsubai, and a set that just added the trail can deny containing it: the collection’s bookkeeping lies about its own shelves.',
      'Now, symmetry: GuidedTrail.equals accepting any Trail by instanceof while Trail.equals demands the exact class — g.equals(t) is true, t.equals(g) is false, and contains answers differently depending on which side speaks first.',
      'Check transitivity: the colour-blind repair — GuidedTrail ignoring its guide against plain trails — gives g1.equals(t) true and t.equals(g2) true but g1.equals(g2) false when the guides differ: two trues forcing a false.',
      'Then consistency: an equals reading the fee from a live permit portal answers true on Monday and false on Tuesday while the object stands still — the set holds a contradiction no error message names; and non-nullity: an equals that casts before it checks throws NullPointerException on t.equals(null) where the contract demands a quiet false.',
      'Hence the ledger: five laws, five breaks, five names — and every hash-based collection assumes all five at once; one break, and contains, remove and size all become weather reports.',
    ],
    answer: 'Reflexivity breaks on the self-refusing guard; symmetry on the instanceof pair; transitivity on the colour-blind subclass; consistency on the outside-reading comparison; non-nullity on the cast-before-check override.',
  },
  {
    kind: 'heading',
    text: 'The record verdict — equality for free',
  },
  {
    kind: 'para',
    text: 'And now the cure that needs no discipline at all. Java’s record declares a data carrier in one line — the components in parentheses, nothing else. From that one line the compiler generates six artifacts: the private final fields, the canonical constructor, the accessors name(), altitude() and fee() — accessors, not getters, note the spelling — equals, hashCode and toString. The pair this lesson proved inseparable arrives generated from one component list, always in agreement. The bug class of the whole lesson — equals without hashCode, hash fields that equals ignores, a key that drifts after insertion — cannot be written on a record, because none of those lines is yours to write wrong.',
  },
  {
    kind: 'algorithm',
    title: 'The record Trail — one line, the whole data carrier',
    lines: [
      { code: 'public record Trail(String name, int altitude, int fee) { }', note: 'the components in parentheses — six artifacts generated from this one line' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The census on records — the pair, generated',
    lines: [
      { code: 'Trail r1 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'Trail r2 = new Trail("Kalsubai", 1646, 500);' },
      { code: '' },
      { code: 'System.out.println(r1.equals(r2));                  // true', note: 'the generated equals compared all three components' },
      { code: 'System.out.println(r1.hashCode() == r2.hashCode()); // true', note: 'the generated hashCode derives from the same components' },
      { code: '' },
      { code: 'HashSet<Trail> catalog = new HashSet<>();' },
      { code: 'catalog.add(r1);', note: 'filed under the component code' },
      { code: 'catalog.add(r2);', note: 'same code, same room, equals confirms — refused' },
      { code: 'System.out.println(catalog.size());               // 1', note: 'the census, free and correct' },
    ],
  },
  {
    kind: 'table',
    caption: 'The record census — the two numbers of the proof, returned by the generated pair.',
    head: ['The question', 'The answer', 'Why'],
    rows: [
      ['r1.equals(r2)', 'true', 'the generated equals compared all three components'],
      ['r1.hashCode() == r2.hashCode()', 'true', 'the generated hashCode derives from the same components'],
      ['catalog.size() after both adds', '1', 'same code, same room, equals confirms — one entry'],
    ],
  },
  {
    kind: 'para',
    text: 'Run the census on the record and the two numbers of the proof appear in their honest order. Two records built with ("Kalsubai", 1646, 500) are equals-true — the generated equals compared every component. Their hash codes match — the generated hashCode derives from the same components. A HashSet holding both reports exactly 1 entry: same code, same room, equals confirms, the second add refused. Free and correct is not an accident: the compiler writes both methods from one list, so the one-way law holds by construction, and the components are implicitly final, so no setFee can ever exist and the mutable-key hazard is structurally extinct. A record cannot even express the bugs this lesson priced.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Record',
        def: 'A data carrier declared in one line — record Trail(String name, int altitude, int fee) — for which the compiler generates the fields, the canonical constructor, the accessors, equals, hashCode and toString.',
      },
      {
        term: 'Component',
        def: 'One named value in a record’s header — name, altitude, fee. The components are implicitly final, and they are the one field list both generated equals and generated hashCode read.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The record verdict',
    text: 'Every bug this lesson priced — the forgotten hashCode, the extra field in the hash, the drifting key — is a handwriting bug. Records remove the handwriting. When the carrier is a plain, immutable bundle of values, the honest default is a record, and the equality question answers itself. The next lesson declares them properly: the component list, the compact constructor that validates it, and the packages that ship it.',
  },
  {
    kind: 'para',
    text: 'Close the ledger. Two content-identical constructions build two objects, and identity — == and the default equals — answers false; the club defined content equality on name and altitude, obeyed the five laws, and paid the one inseparable companion: hashCode from the same fields, or every hash-based collection lies. The contract plate below gathers the six laws one last time. The exam questions write themselves from here: which law a given override breaks, the cardinality of a set built with and without hashCode — the two numbers to memorise, 1 and 2 — and the contains() lie. And the trail itself is now ready to become what it always wanted to be: a one-line record, declared properly in lesson 3.3 alongside the packages and the jar the club ships.',
  },
  {
    kind: 'figure',
    caption: 'The contract plate. Five equals laws and the hashCode law as a six-line ledger, each with its Trail witness: reflexive, symmetric, transitive, consistent, non-null — and beneath them, highlighted, the one-way law that unlocks the hash-based collections: equal objects must have equal hash codes.',
    svg: jav32ContractSvg(),
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). What does t1 == t2 evaluate to, and why?',
        options: [
          'false — == on references compares addresses, and two new expressions built two objects at two different addresses.',
          'true — the fields match in all three components, so == approves the comparison.',
          'The comparison does not compile — == is not defined for reference types.',
          'true — the compiler recognises identical constructor arguments and reuses one object.',
          'It throws — comparing two distinct objects with == must be guarded by an equals call.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned verdict: each new expression built its own object on the heap, the two references hold two different addresses, and == compares exactly those addresses — so the answer is false. Option 1 confuses content with identity: == never reads the fields; reading them is equals’ business. Option 2 fails because == is defined on every reference type — it is the one comparison that cannot fail to compile. Option 3 invents a caching the language does not do for ordinary constructors — only string literals are pooled, and even there it is the pool, not the compiler’s argument-checking. Option 4 fails because == is the safest operation on references — it never throws, not even on null.',
      },
      {
        q: 'GuidedTrail extends Trail with a guide field. Trail’s equals uses getClass and rejects GuidedTrail; GuidedTrail’s equals uses instanceof Trail and compares name and altitude. For t = new Trail("Kalsubai", 1646, 500) and g = new GuidedTrail("Kalsubai", 1646, 500, "Asha"), t.equals(g) is false and g.equals(t) is true. Which law is broken?',
        options: [
          'Reflexive — g.equals(g) might now return false.',
          'Transitive — a third trail would complete a broken chain.',
          'Consistent — the two calls answer differently on repeated runs.',
          'Non-nullity — one of the two calls must have received null.',
          'Symmetric — x.equals(y) and y.equals(x) must agree, and these two calls disagree.',
        ],
        answer: 4,
        explain: 'Option 4 is the verdict: symmetry demands x.equals(y) exactly when y.equals(x), and here GuidedTrail’s instanceof accepts the plain trail while Trail’s getClass rejects the guided one — the two directions disagree because each side asks a different question. Option 0 fails because both classes still return true when compared with themselves — reflexivity is untouched. Option 1 names the law the colour-blind repair would break next, but this pair of calls shows no third object. Option 2 fails because both calls are perfectly stable — repeat them a hundred times and the answers stay false and true; the problem is contradiction, not drift. Option 3 fails because neither call involved null — non-nullity is about x.equals(null) returning false, and both overrides handle that.',
      },
      {
        q: 'The club overrides equals on Trail to compare name and altitude, forgets hashCode, and adds two content-identical Kalsubai entries to a HashSet of Trail. What does size() report, and why?',
        options: [
          '1 — the set consults equals before storing, and the two trails are equal.',
          '0 — a HashSet refuses objects whose equals is overridden but whose hashCode is not.',
          '2 — a HashSet can never store two objects that a custom equals calls equal.',
          '2 — the default hash codes differ, the two trails file into different buckets, and equals is never asked: the set keeps both.',
          '1 — the set re-examines its buckets after every insert and merges entries that equals now calls equal.',
        ],
        answer: 3,
        explain: 'Option 3 is the pinned proof: with hashCode left inherited, the two objects carry two different identity codes, so the set files them in different buckets, never consults equals, and stores both — 2 entries, the silent bug. Option 0 fails because the hash is consulted first: equals is only asked inside one bucket, and different buckets mean it is never asked at all. Option 1 fails because the set stores such objects gladly — it just counts them separately, which is worse than refusing. Option 2 inverts the truth: a HashSet can store whatever it is handed; it is the set’s own bookkeeping that goes wrong, not the store. Option 4 invents a re-merge pass that no hash-based collection performs — entries are filed once, at insertion, by the code they carry that day.',
      },
      {
        q: 'The committee’s final Trail equals compares name and altitude only — the fee is a season’s price and may change without changing the trail. Which hashCode is correct?',
        options: [
          'Objects.hash(name, altitude, fee) — hash every field, so the code can never disagree with equals.',
          'Objects.hash(name, altitude) — exactly the fields equals reads, so equal trails always hash alike.',
          'return 2026; — a constant code is trivially consistent, and buckets never matter.',
          'Objects.hash(name) — one field is enough for any code the club needs.',
          'Leave hashCode unoverridden — Object’s default is always safe because it is the default.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned discipline: the good hashCode uses the same fields equals uses — here Objects.hash(name, altitude) — so any two trails equals calls equal hash alike, and the one-way law holds. Option 0 does disagree with equals, in the dangerous direction: two equal trails carrying fees 500 and 450 would hash differently — equal objects, unequal codes — and the census bug returns by the back door. Option 2 is legal but collapses every object into one bucket, degrading contains to a linear walk — the O(n) set. Option 3 is legal — a subset of the equals fields can never produce disagreeing codes — but it wastes the altitude’s spread, piling same-named trails into one bucket where every lookup pays a comparison. Option 4 is the very bug this lesson proved: the identity default hands two equal-but-distinct trails two different codes, and the set holds both.',
      },
      {
        q: 'The club rewrites the carrier as a record: record Trail(String name, int altitude, int fee) { }. Two instances are built with ("Kalsubai", 1646, 500) and added to a HashSet. Which statement is true?',
        options: [
          'equals returns true and the two hash codes match — both generated from the components — so the set holds exactly 1 entry.',
          'equals returns true but the generated hash codes differ, so the set holds 2 entries.',
          'equals returns false — a record compares references, exactly like Object’s default.',
          'The record cannot join a HashSet, because the compiler generates no hashCode for records.',
          'equals returns true only after the club hand-writes a matching hashCode.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned record census: the generated equals compares all three components — true; the generated hashCode derives from the same components — the codes match; and the set, asked the same two questions in the same order, refuses the second add and holds exactly 1 entry. Option 1 describes the handwritten bug: the generated pair reads one component list, so it cannot disagree with itself. Option 2 fails because records compare component values, not references — reference equality is what records exist to move beyond. Option 3 fails because hashCode is one of the six artifacts the compiler generates from the record’s one line. Option 4 fails because nothing needs handwriting — that is the whole verdict: the bug class cannot be written on a record.',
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
            q: 'On a Trail with no overrides at all, the club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). Predict t1 == t2, t1.equals(t2), t1.equals(t1), t1.equals(null), and say how many objects exist.',
            solution: [
              'Take the two declarations first: two new expressions, so the constructor runs twice and the heap gains two Trail objects — identical fields, two addresses.',
              'So, t1 == t2 compares the two references, address against address: two different addresses, so the answer is false.',
              'Now, the inherited equals: Object’s default compares references exactly as == does, so t1.equals(t2) is false as well — while t1.equals(t1) is true (one reference, one address) and t1.equals(null) is false, quietly, with no exception.',
              'Check the count: exactly 2 objects exist, each new expression having built one, and they are named by exactly 2 references.',
              'Hence the four answers — false, false, true, false — on 2 objects: identity is not content, and the inherited pair never asks about content.',
            ],
            answer: 't1 == t2 false; t1.equals(t2) false; t1.equals(t1) true; t1.equals(null) false — 2 objects on the heap.',
          },
          {
            q: 'With equals overridden to compare name and altitude and hashCode written as Objects.hash(name, altitude), the club adds t1 and t2 — both ("Kalsubai", 1646, 500) — to a HashSet, then asks contains(t3) for a third content-identical trail. Give size() and contains(t3) for this version, then the same two answers for the version with hashCode forgotten.',
            solution: [
              'Take the WITH version first: add(t1) computes the code from name and altitude and files the entry; add(t2) computes the identical code — identical fields, identical mix — and walks to the identical bucket.',
              'So, inside that one bucket the set asks its second question, t1.equals(t2): name matches name and altitude matches altitude, so the answer is true and the duplicate is refused — size() is 1.',
              'Now, contains(t3): the probe hashes to the same bucket and equals confirms it — the answer is true, and the set is honest both ways.',
              'Check the WITHOUT version: the two identity codes differ, so t1 files into one bucket and t2 into another; neither room holds anyone equal, equals is never asked, and both adds succeed — size() is 2.',
              'Hence contains(t3) in the broken set: the probe’s identity code names yet another room, neither stored trail sits there, and the answer is false — present but not found, the silent lie.',
            ],
            answer: 'WITH hashCode: size() 1, contains(t3) true. WITHOUT hashCode: size() 2, contains(t3) false — the two numbers of the proof.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'State precisely why the broken set — equals overridden, hashCode not — answers false to contains(t3) even though t1.equals(t3) is true. Walk the two questions the set asks, in the order it asks them.',
            solution: [
              'Take the set’s discipline as the ruler: the hash is consulted first and picks the bucket; equals is consulted second, and only inside that bucket.',
              'So, t3 is a third new expression: its identity hash code differs from t1’s and from t2’s — three objects, three storage codes.',
              'Now, the set walks to the room t3’s code names; it is empty — t1 sits in the room its own code named and t2 in another, and neither shares a room with the probe.',
              'Check the consequence: the confirmation question is only ever asked of the residents of the chosen room, so equals never runs at all.',
              'Hence the answer is false while the trail is plainly present: t1 and t2, both equal to t3 by the club’s correct equals, sit in the set — size() stays 2 — and contains(t3) says no: present but not found.',
            ],
            answer: 'The hash is consulted first: t3’s identity code names an empty bucket, so equals is never asked — contains(t3) is false although t1.equals(t3) is true.',
            figures: [
              {
                caption: 'The contains() lie on the broken board: t1 sits in bucket 3, t2 in bucket 9, and the probe t3 — equal to both by equals — hashes to bucket 6, an empty room; the set never asks its second question.',
                svg: jav32ContainsLieSvg(),
              },
            ],
          },
          {
            q: 'The committee drafts four candidate hashCode methods for a Trail whose equals compares name and altitude only: (a) Objects.hash(name, altitude); (b) Objects.hash(name, altitude, fee); (c) return 2026; (d) Objects.hash(name). Price each against the contract and name the correct one.',
            solution: [
              'Take the contract as the ruler: equal objects must have equal hash codes — and equals calls two trails equal when name and altitude agree, whatever the fee says.',
              'So, (a) hashes exactly the fields equals reads: any two equal trails produce identical codes — the contract holds, and the spread is good.',
              'Now, (b) drinks from a field equals ignores: two equal trails — same name, same altitude — carrying fees 500 and 450 hash differently; equal objects, unequal codes, the one-way law broken, and a HashSet would file them apart and hold both.',
              'Check (c): the constant returns the same code for every object, so equal objects trivially agree — legal — but every trail lands in one bucket and contains walks the whole line: the O(n) set.',
              'Hence (d) is legal but weak: hashing a subset of the equals fields can never disagree with equals, but it throws away the altitude’s spread — any two same-named trails collide in one bucket, and every lookup pays the comparison; the discipline is (a), the same field list, no more, no fewer.',
            ],
            answer: '(a) is correct. (b) breaks the contract — equal trails with fees 500 and 450 hash differently. (c) is legal but collapses all objects into one bucket — the O(n) set. (d) is legal but weak — same-named trails collide.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club’s first draft puts fee inside equals and hashCode — Objects.hash(name, altitude, fee) — and offers setFee. In March, Harishchandragad is inserted with fee 450; in June the fee is revised to 400. Predict size(), what iteration shows, and what contains() answers for a probe built with fee 400 and for a probe built with fee 450. Name the hazard.',
            solution: [
              'Take insertion day: the set computes the code from (Harishchandragad, 1,422, 450) and files the trail in the room that code names — size() is 1, contains finds it, all honest.',
              'So, the June revision to 400 changes what the stored object’s hashCode computes: the object still sits in the old room, but its current code now names a different one.',
              'Now, the probe built with fee 400: it hashes with the new code, walks to the new room, and finds it empty — the stored trail is not there — not found.',
              'Check the probe built with fee 450: it hashes to the old room, finds the stored trail, and asks equals — which compares the probe’s 450 against the stored trail’s current 400 and answers false — not found either way.',
              'Hence the full stranding: size() still counts the trail, iteration still lists it, remove() fails exactly as contains() did, and no probe can reach it — the mutable-key hazard; the cure is immutable key fields, with fee kept out of the pair entirely.',
            ],
            answer: 'size() stays 1 and iteration still shows the trail, but contains() answers false for both probes — present, counted, unreachable: the mutable-key hazard.',
            figures: [
              {
                caption: 'The stranding: filed under the code its fee 450 produced, the stored trail still sits in bucket B after setFee(400) — but its current hash names B′; the 400-probe finds an empty room, and the 450-probe fails equals’ 450-with-400 comparison.',
                svg: jav32StrandSvg(),
              },
            ],
          },
          {
            q: 'The club rewrites the carrier as a record: record Trail(String name, int altitude, int fee) { }. (a) Name the artifacts the compiler generates. (b) Predict equals, the agreement of the two hash codes, and the HashSet size for two instances built with ("Kalsubai", 1646, 500). (c) Explain why the stranding hazard met above cannot happen on this record.',
            solution: [
              'Take the one line and read what the compiler writes from it: the private final fields, the canonical constructor, the accessors name(), altitude() and fee(), equals, hashCode and toString — six artifacts, none of them the club’s to write wrong.',
              'So, for (b): the generated equals compares all three components of the two instances — true; the generated hashCode derives from the same components, so the two codes match; and the HashSet files both under one code, asks equals inside one room, refuses the second add — size() is 1.',
              'Now, for (a)’s consequence: the generated pair reads one component list, so the one-way law — equal objects, equal codes — holds by construction, not by diligence.',
              'Check (c): the components are implicitly final — no setFee exists, no field a hashCode reads can ever change after construction, so an entry’s code can never drift from the room it was filed in.',
              'Hence the record’s verdict on the whole lesson: the forgotten hashCode, the mismatched field list and the drifting key are all handwriting bugs, and a record has no handwriting — the bug class is extinct by construction.',
            ],
            answer: '(a) The final fields, the canonical constructor, the accessors, equals, hashCode and toString. (b) equals true, hash codes match, size 1. (c) The final components cannot change, so the code can never drift from its bucket — no stranding.',
          },
        ],
      },
    ],
  },
]
