import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FINDFIRST WALK: the roster in insertion order   */
/* with the first guide (Asha) and the first Delhi member (Divya)      */
/* marked, and the tier-Z search landing in the empty box.              */
/* ------------------------------------------------------------------ */

function jav63FindFirstSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 576" role="img" aria-label="The findFirst walks. The roster in insertion order: Asha, Pune, tier G, fee 2,400; Bala, Nashik, tier T, fee 1,800; Chetan, Pune, tier M, fee 2,000; Divya, Delhi, tier T, fee 1,800; Esha, Delhi, tier G, fee 2,400. Search 1 filters tier G and stops at Asha, the first of the two guides. Search 2 filters city Delhi, refuses Asha, Bala and Chetan, and stops at Divya — the fourth member is the first from Delhi. Search 3 filters tier Z, matches nobody, and hands back Optional.empty — not null, not an exception.">`)
  parts.push(`<defs><marker id="jav63bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the findFirst walks — three searches, three boxes</text>`)
  // the roster, insertion order
  const roster = [
    { name: 'Asha', l1: 'Pune', l2: 'G · fee 2,400' },
    { name: 'Bala', l1: 'Nashik', l2: 'T · fee 1,800' },
    { name: 'Chetan', l1: 'Pune', l2: 'M · fee 2,000' },
    { name: 'Divya', l1: 'Delhi', l2: 'T · fee 1,800' },
    { name: 'Esha', l1: 'Delhi', l2: 'G · fee 2,400' },
  ]
  for (let i = 0; i < roster.length; i++) {
    const x = 24 + i * 152
    const cx = x + 71
    parts.push(`<rect x="${x}" y="44" width="142" height="92" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${roster[i].name}</text>`)
    parts.push(`<text x="${cx}" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l1}</text>`)
    parts.push(`<text x="${cx}" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l2}</text>`)
  }
  // the search badges: 1 on Asha (first guide), 2 on Divya (first Delhi)
  parts.push(`<circle cx="152" cy="58" r="12" fill="#2563eb"/>`)
  parts.push(`<text x="152" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">1</text>`)
  parts.push(`<circle cx="608" cy="58" r="12" fill="#7c3aed"/>`)
  parts.push(`<text x="608" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2</text>`)
  parts.push(`<text x="410" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no member of the five carries tier Z — the third search matches nobody</text>`)
  // the three walk lanes
  const lanes = [
    {
      y: 170, dash: false,
      s1: 'search 1 — the guide tier', s2: 'the filter keeps tier G', s3: 'the terminal: findFirst',
      r1: 'the box: present', r2: 'holds Asha — the first guide', r3: 'Pune · G · fee 2,400',
      v1: 'the roster order holds —', v2: 'Asha walks out first; Esha', v3: 'waits behind, also a guide',
    },
    {
      y: 280, dash: false,
      s1: 'search 2 — home city Delhi', s2: 'the filter keeps Delhi', s3: 'the terminal: findFirst',
      r1: 'the box: present', r2: 'holds Divya — first from Delhi', r3: 'Pune · Nashik · Pune · Delhi',
      v1: 'the fourth is first —', v2: 'Asha, Bala and Chetan precede;', v3: 'none of the three is Delhi',
    },
    {
      y: 390, dash: true,
      s1: 'search 3 — the tier-Z hunt', s2: 'the filter keeps nobody', s3: 'the terminal: findFirst',
      r1: 'the box: empty', r2: 'Optional.empty — no match', r3: 'not null, not an exception',
      v1: 'the empty verdict —', v2: 'the count of matches is 0,', v3: 'and the box says so honestly',
    },
  ]
  for (const lane of lanes) {
    parts.push(`<rect x="24" y="${lane.y}" width="250" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="149" y="${lane.y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">${lane.s1}</text>`)
    parts.push(`<text x="149" y="${lane.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.s2}</text>`)
    parts.push(`<text x="149" y="${lane.y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.s3}</text>`)
    parts.push(`<line x1="274" y1="${lane.y + 44}" x2="318" y2="${lane.y + 44}" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63bArrow)"/>`)
    const rStroke = lane.dash ? '#94a3b8' : '#059669'
    const rDash = lane.dash ? ' stroke-dasharray="6 4"' : ''
    parts.push(`<rect x="322" y="${lane.y}" width="250" height="88" rx="8" fill="#e2e8f0" stroke="${rStroke}" stroke-width="2.0"${rDash}/>`)
    const rTitle = lane.dash ? '#64748b' : '#059669'
    parts.push(`<text x="447" y="${lane.y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${rTitle}">${lane.r1}</text>`)
    parts.push(`<text x="447" y="${lane.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.r2}</text>`)
    parts.push(`<text x="447" y="${lane.y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.r3}</text>`)
    parts.push(`<text x="698" y="${lane.y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${lane.v1}</text>`)
    parts.push(`<text x="698" y="${lane.y + 50}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.v2}</text>`)
    parts.push(`<text x="698" y="${lane.y + 70}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.v3}</text>`)
  }
  // the law strip
  parts.push(`<rect x="24" y="496" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="518" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">findFirst never hands back a bare reference — it hands back a box</text>`)
  parts.push(`<text x="410" y="540" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a present box for the first match, the empty box when nothing matches</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63b: Block[] = [
  {
    kind: 'heading',
    text: 'The findFirst walks — three searches, three boxes',
  },
  {
    kind: 'para',
    text: 'Lesson 6.2’s census sorted the terminals into two shelves: the ones that always have an answer — count, which answered 5 on the whole roster — and the ones that can come back empty-handed. The search-shaped terminal is findFirst, and it lives on the second shelf by design: it returns an Optional of whatever the stream carries. The laziness verdict still governs underneath — the pipeline is a recipe, not a computation, and nothing runs until the terminal — and findFirst is the switch that runs the recipe only as far as the first match, then stops. So the club’s searches now have an honest ending: not a bare reference, not a null, but a box whose state is the answer’s honesty.',
  },
  {
    kind: 'algorithm',
    title: 'The first-guide search — 6.2’s door, 6.3’s box',
    lines: [
      { code: 'Optional<Member> firstGuide =', note: 'the terminal’s answer is a box, not a bare reference' },
      { code: '    roster.stream()', note: 'the ArrayList of 5 becomes the source' },
      { code: "        .filter(m -> m.tier() == 'G')", note: 'keeps the two guides — Asha and Esha' },
      { code: '        .findFirst();', note: 'the search terminal — stops at the first match' },
    ],
    note: 'The box comes back present, holding Asha — 34, Pune, tier G, fee 2,400 — and it is the roster order, not luck, that decides which guide walks out first. Esha, the other guide with the same 2,400-rupee year, is never even visited: the walk stops at the first match the encounter order offers.',
  },
  {
    kind: 'para',
    text: 'Walk the first search slowly, because every later walk repeats its shape. The roster is an ArrayList, and 6.1’s List law holds: insertion order survives every walk — Asha, Bala, Chetan, Divya, Esha, forever. The filter keeps the two members whose tier letter is G, the same guides filter 6.2 priced at 2 of 5 with fees 4,800. The terminal walks that filtered stream in encounter order and stops at the first element: Asha. The box comes back present, holding the guide Asha — her fee 2,400 and her city Pune ride inside — and the honest sentence reads: the first tier-G guide is Asha, because the roster order says so.',
  },
  {
    kind: 'para',
    text: 'The second search looks for the first member from Delhi, and its walk is longer — that is the lesson inside it. The encounter order offers Asha: Pune — refused. Bala: Nashik — refused. Chetan: Pune — refused. Then Divya: Delhi — matched, and the walk stops. The box comes back present, holding Divya, 25, Delhi, tier T, fee 1,800 — the fourth member is the first from Delhi. Esha is also from Delhi, and she never gets a turn: findFirst answers "first in the encounter order", never "the only one". A reader who forgets that will write code that assumes Divya is the club’s only Delhi member — the box never claimed it, and neither should the caller.',
  },
  {
    kind: 'para',
    text: 'The third search hunts a tier-Z member — a tier the club invented for the search, because no member of 2026 carries it. The filter keeps nobody; the count of the same filtered stream is 0; and findFirst, faced with an empty filtered stream, does the honest thing: it returns Optional.empty. Not null — the terminal never returns the null reference. Not an exception — nothing failed; the search worked perfectly and found nothing, which is a normal, expected, typed outcome. This is the empty pipeline verdict, and it is worth saying twice because the old world offered only two shapes here (null or crash): the empty box is a third shape, a value of a type, a box the caller can hold, pass along, and question. And findFirst is not alone — the max and average terminals return boxes too, which is why 6.2’s honest mean 2,080 lived inside an OptionalDouble all along, waiting for this lesson to name it.',
  },
  {
    kind: 'figure',
    caption: 'The findFirst walks. The roster holds its insertion order — Asha, Bala, Chetan, Divya, Esha. Search 1 (tier G) stops at Asha, the first of the two guides, fee 2,400. Search 2 (city Delhi) refuses Asha, Bala and Chetan — Pune, Nashik, Pune — and stops at Divya: the fourth is first. Search 3 (tier Z) matches nobody, and the terminal hands back Optional.empty — not null, not an exception.',
    svg: jav63FindFirstSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Route three searches through findFirst and predict the box each returns',
    steps: [
      'Take the roster in the order the ArrayList keeps — Asha, Bala, Chetan, Divya, Esha — and route the first search through 6.2’s door: the stream filtered on the guide tier, ended in findFirst. The filter keeps two of the five, Asha and Esha, and the walk meets Asha first, so the box comes back present, holding Asha: 34, Pune, tier G, fee 2,400.',
      'So, predict before running anything: the box is present and its single value is the guide Asha — her 2,400-rupee year and her Pune membership ride inside the box — while Esha, the other guide with the other 2,400-rupee year, is never visited, because findFirst stops at the first match the encounter order offers.',
      'Now, route the Delhi search: the filter keeps members from Delhi, and the walk refuses three in a row — Asha from Pune, Bala from Nashik, Chetan from Pune — before it meets Divya, the fourth member, from Delhi. The box comes back present, holding Divya: 25, Delhi, tier T, fee 1,800 — the fourth is first, and Esha’s Delhi membership never gets its turn.',
      'Check the remaining two hunts: the tier-M search refuses Asha and Bala, then meets Chetan, 41, Pune, tier M, fee 2,000 — a present box holding the first maintenance-tier member; and the tier-Z search meets nobody at all — the filter keeps nothing, the count of the same filtered stream is 0, and findFirst hands back the empty box.',
      'Hence the three verdicts in one shape: present holding Asha, present holding Divya, and empty — no null anywhere, no exception anywhere, and every caller of every one of the searches faces the same honest question: which door out of the box?',
    ],
    answer: 'The guide search returns a present box holding Asha (Pune, fee 2,400); the Delhi search returns a present box holding Divya (Delhi, fee 1,800) — the fourth member is the first from Delhi; the tier-M hunt holds Chetan (Pune, fee 2,000); and the tier-Z hunt returns Optional.empty — the empty verdict, not null and not an exception.',
  },
  {
    kind: 'table',
    caption: 'The four walks of the season — the filter, the walk in roster order, and the box each returns. Every box is predictable before the program runs.',
    head: ['Search', 'The filter keeps', 'The walk, in roster order', 'The box comes back'],
    rows: [
      ['the first guide', 'tier G — Asha and Esha', 'Asha matches; the walk stops', 'present — holds Asha (Pune, fee 2,400)'],
      ['the first Delhi member', 'city Delhi — Divya and Esha', 'Asha Pune, Bala Nashik, Chetan Pune refused; Divya matches', 'present — holds Divya (Delhi, fee 1,800)'],
      ['the first tier-M member', 'tier M — Chetan alone', 'Asha and Bala refused; Chetan matches', 'present — holds Chetan (Pune, fee 2,000)'],
      ['the first tier-Z member', 'nobody — no member carries tier Z', 'five refusals, no match anywhere', 'empty — Optional.empty, not null'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The early stop — laziness priced on the guide search',
    text: 'The laziness census of 6.2 said intermediates do nothing until the terminal runs; findFirst sharpens the verdict at the far end. Once the walk meets Asha, the terminal stops pulling — Esha is never offered to the filter, never tested, never visited. On a five-member roster the saving is nothing; on the club’s full ten-season archive it is the difference between reading one ledger page and reading the whole cabinet. The shape to remember: a short-circuiting terminal asks the source for exactly as many elements as it needs, and the encounter order decides which ones.',
  },
  {
    kind: 'para',
    text: 'Why did the stream library choose boxes for these terminals at all? Because the alternatives were the two old doors, and 6.2’s terminals would have had to pick one. count always answers — an empty stream has a count, 0 — so count returns a long. sum always answers on numbers — 0 for an empty numeric stream — so sum returns a number. But findFirst on an empty stream has no honest member to return, max has no honest maximum, and average has no honest mean of nothing. Those terminals return boxes, so the empty case is typed, carried, and impossible to mistake for an answer. The design split is itself a lesson: box exactly where absence is possible, plain value exactly where it is not.',
  },
  {
    kind: 'heading',
    text: 'The consumption census — the doors out of the box',
  },
  {
    kind: 'para',
    text: 'A box in hand is a question with a census for an answer. Java’s Optional offers a small, stable set of doors, and the club prices them the way it prices everything: by what each door does with a present box, and what the same door does with an empty one. The asking doors are isPresent and isEmpty — boolean answers, one for each way of asking, with isEmpty the newer spelling that arrived with Java 11. The consumer door is ifPresent — a lambda that rides the presence and is skipped by the empty box. The fallback doors are orElse and orElseGet. The exception door is orElseThrow. And the riding doors — map and flatMap — carry the value through a transform without ever leaving the box world. The next lesson section walks each door on the pinned walks; the figure overleaf draws the whole board at once.',
  },
  {
    kind: 'algorithm',
    title: 'The asking doors and the consumer door',
    lines: [
      { code: 'Optional<Member> m = findGuide(roster);', note: 'a box in hand — the census question begins' },
      { code: 'if (m.isPresent()) {', note: 'the asking door — true when the box holds a value' },
      { code: '  board.assign(m.get());', note: 'the unwrap — legal only after the ask' },
      { code: '}', note: undefined },
      { code: 'if (m.isEmpty()) {', note: 'the Java 11 asking door — the same fact from below' },
      { code: '  board.callStandby();', note: 'the empty branch, spelled honestly' },
      { code: '}', note: undefined },
      { code: 'm.ifPresent(g -> board.assign(g));', note: 'the consumer door — no ask, no unwrap, no leak' },
    ],
    note: 'The third spelling is the craft answer: ifPresent takes 4.2’s Consumer — a lambda handed the value, returning nothing — runs it when the box is present, and skips it silently when the box is empty. The null check has vanished because there is no null to check; the box itself carries the branch.',
  },
  {
    kind: 'para',
    text: 'Price the asking doors honestly, because they are the ones every beginner reaches for first. isPresent answers true when the box holds a value; isEmpty answers true when it holds nothing — the two spellings partition the states, and Java 11 brought the second so the empty case could be asked about directly instead of as a negation. They work. But the ground texts add a counsel the club adopts: the asking doors are a safety valve, not a residence. Many isPresent-and-get pairs are better written as ifPresent, orElse, orElseThrow — the specialized doors — because the specialized door names the intent, shortens the code, and cannot forget the empty branch. When you find yourself writing the third isPresent in one method, stop and ask which door you were actually trying to open.',
  },
  {
    kind: 'para',
    text: 'The fallback doors deserve the census’s closest look, because they differ by one letter and by a whole price. orElse takes a value — a ready fallback, built before the call runs. orElseGet takes 4.2’s Supplier — a recipe with no arguments that produces a value when asked, and it is asked only when the box is empty. Both doors hand back the box’s value when the box is present; both hand back a fallback when it is empty. The difference is when the fallback gets built, and on the club’s two pinned walks — Chetan found, tier-Z not found — the difference becomes a ledger the next section prices to the rupee.',
  },
  {
    kind: 'algorithm',
    title: 'The fallback doors — the one-letter, whole-price split',
    lines: [
      { code: 'Member leadA = m.orElse(standbyMember);', note: 'a ready value — built before the call, every call' },
      { code: 'Member leadB = m.orElseGet(() -> desk.standby());', note: 'a supplier — run only when the box is empty' },
    ],
    note: 'Both lines hand back Chetan when the tier-M box is present, and both hand back the standby when the tier-Z box is empty. The difference is not the answer; it is the building of it. The illustration that opens the next section runs the full four-case ledger on exactly these two doors.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'findFirst',
        def: 'The search-shaped terminal of 6.2: ends a pipeline with a box — present, holding the first match in encounter order, or empty when the filter matched nobody.',
      },
      {
        term: 'Encounter order',
        def: 'The order a stream walks its source. The roster’s ArrayList keeps insertion order — Asha, Bala, Chetan, Divya, Esha — so the first match is the first in roster order.',
      },
      {
        term: 'ifPresent',
        def: 'The consumer door: hands the box’s value to a lambda when present, and skips the lambda entirely when the box is empty — the null check rewritten as a branch the box carries.',
      },
      {
        term: 'orElse',
        def: 'The fallback door that takes a value: the caller’s ready answer for the empty case, built before the call regardless of the box’s state — the eager price.',
      },
      {
        term: 'orElseGet',
        def: 'The fallback door that takes 4.2’s Supplier — a deferred recipe the box runs only when it is empty. Same answers as orElse; different price for the present box.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two doors of the census remain, and both belong to the next section. The exception door, orElseThrow, reopens 5.1’s exception classes in a new role — not the crash of a forgotten check, but a chosen refusal the caller names in advance. And the riding doors, map and flatMap, answer the question the club has not yet dared ask: what happens when a search’s answer must itself go through another search? The board overleaf draws all the doors on one panel; then the lesson walks them in earnest.',
  },
]
