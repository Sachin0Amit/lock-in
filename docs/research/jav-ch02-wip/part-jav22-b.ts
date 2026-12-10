import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE LOOP CENSUS PLATE: four loop shapes side by   */
/* side (while / do-while / for / for-each), each with its one-line   */
/* honesty and a small flow glyph.                                    */
/* ------------------------------------------------------------------ */

function jav22LoopsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 372" role="img" aria-label="The loop census plate: four loop shapes side by side. While — the test diamond at the top gates the body, which may run zero times. Do-while — the body runs first, the test sits at the bottom, so the body runs at least once. For — init, test and update gathered into one header, the counted walk. For-each — no index, the five km values 412, 265, 388, 154, 301 each visited once.">`)
  parts.push(`<defs><marker id="jav22loGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22loGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="440" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the loop census — four shapes of repetition, one honesty each</text>`)
  const panels: { x: number; name: string; shape: string }[] = [
    { x: 24, name: 'while', shape: 'while (test) body' },
    { x: 236, name: 'do-while', shape: 'do body while (test);' },
    { x: 448, name: 'for', shape: 'for (init; test; update)' },
    { x: 660, name: 'for-each', shape: 'for (type v : array)' },
  ]
  for (const p of panels) {
    parts.push(`<rect x="${p.x}" y="44" width="196" height="272" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${p.x + 98}" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">${p.name}</text>`)
    parts.push(`<text x="${p.x + 98}" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${p.shape}</text>`)
  }
  parts.push(`<polygon points="122,112 168,136 122,160 76,136" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="122" y="141" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">test</text>`)
  parts.push(`<line x1="122" y1="160" x2="122" y2="184" stroke="#059669" stroke-width="2" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="136" y="178" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="87" y="190" width="70" height="26" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="122" y="207" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">body</text>`)
  parts.push(`<path d="M 122,216 V 232 H 46 V 136 H 74" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="84" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">repeat</text>`)
  parts.push(`<line x1="168" y1="136" x2="192" y2="136" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<text x="181" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">false</text>`)
  parts.push(`<rect x="299" y="106" width="70" height="26" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="334" y="123" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">body</text>`)
  parts.push(`<line x1="334" y1="132" x2="334" y2="152" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<polygon points="334,156 380,180 334,204 288,180" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="334" y="185" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">test</text>`)
  parts.push(`<path d="M 288,180 H 270 V 119 H 297" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="334" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true — the body repeats</text>`)
  parts.push(`<line x1="380" y1="180" x2="404" y2="180" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<text x="392" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">false</text>`)
  parts.push(`<text x="334" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the body ran BEFORE any test</text>`)
  parts.push(`<text x="477" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">once</text>`)
  parts.push(`<rect x="507" y="104" width="74" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="544" y="121" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">init</text>`)
  parts.push(`<line x1="544" y1="128" x2="544" y2="148" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<polygon points="544,152 586,174 544,196 502,174" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="544" y="179" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">test</text>`)
  parts.push(`<line x1="544" y1="196" x2="544" y2="214" stroke="#059669" stroke-width="2" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="558" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="509" y="218" width="70" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="544" y="235" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">body</text>`)
  parts.push(`<line x1="544" y1="242" x2="544" y2="256" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<rect x="507" y="260" width="74" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="544" y="277" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">update</text>`)
  parts.push(`<path d="M 507,272 H 472 V 174 H 500" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="472" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">repeat</text>`)
  parts.push(`<line x1="586" y1="174" x2="610" y2="174" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22loGrey)"/>`)
  parts.push(`<text x="598" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">false</text>`)
  parts.push(`<text x="544" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">update runs after each pass</text>`)
  parts.push(`<text x="758" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km ledger — 5 values</text>`)
  const cells: { x: number; v: string }[] = [
    { x: 675, v: '412' },
    { x: 709, v: '265' },
    { x: 743, v: '388' },
    { x: 777, v: '154' },
    { x: 811, v: '301' },
  ]
  for (const c of cells) {
    parts.push(`<rect x="${c.x}" y="140" width="30" height="24" rx="3" fill="#1e293b"/>`)
    parts.push(`<text x="${c.x + 15}" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.v}</text>`)
  }
  parts.push(`<line x1="675" y1="184" x2="839" y2="184" stroke="#059669" stroke-width="2" marker-end="url(#jav22loGreen)"/>`)
  parts.push(`<text x="758" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the walk — one pass per value</text>`)
  parts.push(`<text x="758" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no index, no update slot</text>`)
  const honesty: { x: number; a: string; b: string }[] = [
    { x: 122, a: 'test at the top', b: 'the body may run zero times' },
    { x: 334, a: 'test at the bottom', b: 'the body runs at least once' },
    { x: 544, a: 'init · test · update', b: 'the counted walk' },
    { x: 758, a: 'no index at all', b: 'every element, once' },
  ]
  for (const h of honesty) {
    parts.push(`<text x="${h.x}" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${h.a}</text>`)
    parts.push(`<text x="${h.x}" y="356" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${h.b}</text>`)
  }
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'The boolean craft: the condition as a value',
  },
  {
    kind: 'para',
    text: 'Every one of the five selection forms turned on a condition, and the condition deserves to be opened. A condition is not syntax sugar — it is an expression of type boolean, and boolean is a full citizen of the type system: it has literals (true, false), it has operators, and it can be stored. The comparison age >= 30 is itself an expression whose value is true or false, which means it can sit on the right side of an assignment. Carrying a condition in a named boolean variable is the first craft move of this section, because a well-named condition reads like the question the club actually asks.',
  },
  {
    kind: 'algorithm',
    title: 'the condition carried by a variable — the honest form',
    lines: [
      { code: 'boolean isSenior = age >= 30;', note: 'the condition is a value — of type boolean — and a variable can carry it' },
      { code: `boolean isGuide = (tier == 'G');`, note: 'the same craft: the comparison’s result, stored under a name that says what it means' },
      { code: 'if (isSenior) {', note: 'honest — the parentheses already hold a boolean, exactly what if demands' },
      { code: '    seniors = seniors + 1;', note: 'the arm runs when the variable is true — same walk, better named' },
      { code: '}', note: 'the statement ends' },
    ],
    note: 'never write if (isSenior == true) — comparing a boolean to true produces exactly the boolean you already had',
  },
  {
    kind: 'para',
    text: 'Two operators combine conditions, and one negates them. The logical and, written &&, is true only when both sides are true; the logical or, written ||, is false only when both sides are false; the negation, written !, flips true to false and back. The truth table is small enough to hold in one look, and the club uses it constantly — a lead walk needs a guide AND a fit guide; a season meeting happens for Pune members OR any guide. Notice that these operators work on boolean values only; the arithmetic world of lesson 2.1 is a different country, and Java will not let you mix them by accident.',
  },
  {
    kind: 'table',
    caption: 'the truth table — && and || over every combination of two booleans',
    head: ['a', 'b', 'a && b', 'a || b'],
    rows: [
      ['true', 'true', 'true', 'true'],
      ['true', 'false', 'false', 'true'],
      ['false', 'true', 'false', 'true'],
      ['false', 'false', 'false', 'false'],
    ],
  },
  {
    kind: 'para',
    text: 'The table shows values; the language adds an evaluation order, and that order is the section’s load-bearing fact. The && and || operators are short-circuit operators: && stops the moment its left side is false — the whole is already decided false, so the right side is never evaluated; || stops the moment its left side is true — the whole is already true, so the right side is never evaluated. This is not an optimisation you may ignore; it is a guarantee you can build on. The classic guard pattern exploits it directly: a test like index != length && fees[index] > 2000 can never crash, because when index equals length the left side is false and the right side — the one that would read past the array — never runs.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the short-circuit on the guides census',
    steps: [
      'Take the club’s leader test — a lead walk needs a guide who is fit: tier == ’G’ && km > 350 — and walk it over all five members, evaluating the left side first, always, because that is what && promises.',
      'So, Asha first: her tier is G, so the left side is true and the right side must be evaluated — 412 > 350 is true. Both sides true: the whole && is true. Asha leads.',
      'Now, the middle three. Bala’s tier is T — the left side is false, so the whole is already false and the km side is never even evaluated; his 265 sits unread. Chetan (M) and Divya (T) fall the same way, their kilometres never consulted.',
      'Check Esha, the interesting case: her tier is G — the left side is true — so the right side does run, and 301 > 350 is false. The whole && is false: she passed the gate and failed the fitness, and both sides were honestly evaluated.',
      'Hence the census: the whole condition is true for exactly one member — Asha — and the right-hand test actually ran exactly twice, for Asha and for Esha. Three members of this roster never have their kilometres read at all.',
    ],
    answer: 'True for Asha alone — 1 of 5; the right-hand side runs exactly twice (Asha, Esha) and never at all for Bala, Chetan or Divya.',
  },
  {
    kind: 'table',
    caption: 'the short-circuit walk — who evaluates what, member by member',
    head: ['Member', 'Tier', 'tier == ’G’ ?', 'km > 350 evaluated?', 'the whole &&'],
    rows: [
      ['Asha', 'G', 'true', 'yes — 412 > 350 is true', 'true'],
      ['Bala', 'T', 'false', 'never — the gate closed', 'false'],
      ['Chetan', 'M', 'false', 'never — the gate closed', 'false'],
      ['Divya', 'T', 'false', 'never — the gate closed', 'false'],
      ['Esha', 'G', 'true', 'yes — 301 > 350 is false', 'false'],
    ],
  },
  {
    kind: 'para',
    text: 'The || side of the census walks the same way with the mirror rule: stop at the first true. The season-meeting invitation — a member attends if they live in Pune or hold the guide tier — evaluates city first, and any Pune member’s tier is never consulted. Walk it: Asha is Pune, so the left side is true and her tier is unread; Chetan is Pune, same; Bala is Nashik and tier T — false, false; Divya is Delhi and T — false, false; Esha is Delhi but tier G — the left side fails and the right side saves her. The union: Asha, Chetan and Esha, 3 of 5. An unlabelled union would count Asha twice — once per test — and the short-circuit, stopping at the first true, is exactly what makes the union honest.',
  },
  {
    kind: 'algorithm',
    title: 'the invitation test — the || census',
    lines: [
      { code: 'if (city.equals("Pune") || tier == \'G\') {', note: 'the honest string test on the left, the char test on the right — remember the == bridge' },
      { code: '    invite = name;', note: 'the union: Asha, Chetan, Esha — 3 of 5, no member counted twice' },
      { code: '}', note: 'the statement ends' },
    ],
    note: '|| stops at the first true: Asha is Pune, so her tier is never even asked — the census counts her once',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA register: side effects on the un-evaluated side',
    text: 'The certification question-writers’ favourite short-circuit trick hides a side effect on the right-hand side: a method call that increments a counter, or a comparison that would crash. The program’s output then depends on how many times the right side actually ran — which the short-circuit decides. The defence is to walk the condition as Illustration 2 did: list each member, mark the left side’s value, and only then ask whether the right side ran at all. The AP exam leans on the same craft from the other side — given the condition, predict which evaluations happen — and the answer is always the pinned order: left first, right only if the left did not decide.',
  },
  {
    kind: 'para',
    text: 'The negation operator ! completes the craft, and it comes with a readability law. Negating a condition is always legal: !(km >= 300) is true exactly for the members in training. But the direct comparison says the same thing without the negation — km < 300 — and the direct form is easier to read and harder to mis-type. The house rule: when a negated comparison has a direct twin, write the twin. De Morgan’s law lets you push negations through compound conditions — not (a and b) becomes (not a) or (not b) — and it is occasionally the honest way to simplify a condition; but the exam craft remains the same in every dress: evaluate the left, ask whether the right runs, and only then combine values.',
  },
  {
    kind: 'para',
    text: 'One bridge closes the section. A boolean variable carries a condition; a condition powers a selection; and the same condition, asked again and again, powers the loop. That is the next census: four shapes of repetition, every one of which is a boolean question asked many times — asked before each pass in three of the shapes, and asked after each pass in the fourth, which changes everything.',
  },
  {
    kind: 'heading',
    text: 'The loop census: four shapes of repetition',
  },
  {
    kind: 'para',
    text: 'A loop repeats a body while a condition holds, and one full execution of that body is called a pass — or an iteration, the word the exam boards prefer. The first shape is the while loop: while (condition) body, with the test at the top, before every pass including the first. The test’s position is the whole personality of the form: if the condition is false at the outset, the body runs zero times, and that is sometimes exactly right. The while also manages nothing for you — the index variable, if you use one, is initialised before the loop and updated inside the body, by hand, and the fee-sum walk shows the three jobs separated in space.',
  },
  {
    kind: 'algorithm',
    title: 'the fee sum as a while — three jobs, three places',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, declared before the loop — it must survive past the loop’s end' },
      { code: 'int i = 0;', note: 'the index, initialised by hand — the while header manages nothing for you' },
      { code: 'while (i < 5) {', note: 'the gate — checked BEFORE every pass, including the first' },
      { code: '    total = total + fees[i];', note: 'visit member i: 2,400, then 1,800, then 2,000, then 1,800, then 2,400' },
      { code: '    i++;', note: 'the update — by hand, inside the body; forget this line and the loop never ends' },
      { code: '}', note: 'when i reaches 5 the gate refuses entry — the loop leaves with total at 10,400' },
    ],
    note: 'the while’s honesty: init, test and update are three jobs you perform yourself, written in three different places',
  },
  {
    kind: 'para',
    text: 'The second shape moves the test to the bottom, and the move changes the form’s guarantee. The do-while loop — do body while (condition); — runs the body first and only then asks the question, repeating while the answer is true. Because the first pass happens before any test, the do-while guarantees the body runs at least once, always. The club’s standing picture is the trek that starts before the weather check: the group sets out at dawn, walks one segment, and only at the checkpoint reads the sky — by then the segment is walked, whatever the sky says. Had the same dawn been checked at the top, a bad sky would have meant zero segments; the do-while walks one before it asks. Choose it exactly when the body must happen at least once — ask the user once, then re-ask while the answer is bad — and choose the while when zero passes is a legitimate outcome.',
  },
  {
    kind: 'algorithm',
    title: 'the weather trek — the body-first honesty of do-while',
    lines: [
      { code: 'int segments = 0;', note: 'the segment count, before anything' },
      { code: 'boolean skyClear = true;', note: 'the weather flag — the checkpoint will set it' },
      { code: 'do {', note: 'the body begins — no test has been consulted yet' },
      { code: '    segments = segments + 1;', note: 'one trail segment walked — this line runs no matter what the sky holds' },
      { code: '    skyClear = readTheSky();', note: 'the weather is read AFTER the segment, at the checkpoint — readTheSky() stands for the field reading, a helper method' },
      { code: '} while (skyClear && segments < 3);', note: 'the bottom test: continue only while the sky holds and the route is unfinished' },
    ],
    note: 'the pinned honesty: even a dawn that is already bad leaves one segment walked — the test at the bottom cannot un-walk the body',
  },
  {
    kind: 'para',
    text: 'The third shape gathers the while’s three jobs into one header. The classic for loop — for (init; test; update) body — runs the init once, before anything; tests before every pass; and runs the update after every pass. Read the header as three labelled slots and the loop stops being mysterious: it is the while of the fee sum with the bookkeeping gathered where the eye finds it. The fee sum in for dress traces to the identical 10,400 — the same five additions, the same accumulator — and the declared index has a bonus honesty: a variable declared in the header lives only inside the loop, so two consecutive loops may each declare their own i without a word of complaint from the compiler.',
  },
  {
    kind: 'algorithm',
    title: 'the fee sum as a for — three slots, one header',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator — still declared outside, because the loop must leave it behind' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'three slots: init once · test before each pass · update after each pass' },
      { code: '    total = total + fees[i];', note: 'the body — the visit: i walks 0, 1, 2, 3, 4' },
      { code: '}', note: 'i dies here — declared in the header, scoped to the loop; a second for may declare its own i' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the while’s walk, collapsed into one header' },
    ],
    note: 'the for is the while with the bookkeeping in one place — the counted walk, and the form every exam trace uses',
  },
  {
    kind: 'figure',
    caption: 'The loop census plate: the four loop shapes side by side. The while tests at the top — the gate is checked before every pass, so the body may run zero times. The do-while runs its body before its bottom test — at least once, always. The classic for gathers init, test and update into one header — the counted walk. The for-each drops the index entirely and visits each of the five km values (412 · 265 · 388 · 154 · 301) once. Each panel carries the syntax shape above its flow glyph and its one-line honesty below.',
    svg: jav22LoopsSvg(),
  },
  {
    kind: 'para',
    text: 'The fourth shape owns the walking so you can own the visiting. The for-each loop — for (type v : array) body — walks every element of an array in order, handing each to the body as v, with no index anywhere: no init, no test, no update, no off-by-one to commit. It is the natural reader of the club’s columns, and the km walk is its census: the loop visits 412, then 265, then 388, then 154, then 301 — five passes, one value per pass, and not a counter in sight. Lesson 2.4 owns arrays whole, including the two-dimensional trips matrix this form cannot reach; the census here needs only the promise that when you have no index-work to do, the form without the index is the honest choice.',
  },
  {
    kind: 'algorithm',
    title: 'the km walk — the for-each, no index in sight',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the km column — the distances walked in the 2026 season' },
      { code: 'for (int k : km) {', note: 'read it aloud: for each int k in km — no counter, no test, no update' },
      { code: '    System.out.println(k);', note: 'prints 412, then 265, then 388, then 154, then 301 — five passes' },
      { code: '}', note: 'the loop ends when the elements run out' },
    ],
    note: 'the for-each owns the walking, you own the visiting — when you need the index or want to change the element, fall back to the classic for',
  },
  {
    kind: 'table',
    caption: 'the loop census — the four forms compared on the honest axes',
    head: ['Form', 'Test position', 'Minimum runs', 'Index', 'The honest use'],
    rows: [
      ['while', 'top — before each pass', '0', 'you manage it, by hand', 'repeat while some state holds'],
      ['do-while', 'bottom — after each pass', '1', 'you manage it, by hand', 'the body must happen once — ask, then re-ask'],
      ['for', 'top — before each pass', '0', 'the header manages it', 'the counted walk'],
      ['for-each', 'before each element', '0', 'none — no index at all', 'every element of an array, once'],
    ],
  },
  {
    kind: 'para',
    text: 'Two statements interrupt a loop from inside, and both are exam favourites. The break statement exits the loop entirely — control lands on the first statement after the loop, mid-pass, no questions asked. The continue statement skips the rest of the current pass: in a while it jumps straight back to the test, and in a for it jumps to the update slot first — a small difference that changes every trace. The club’s early find shows break at work: walk the km column looking for the first member past the fitness line, and the loop stops after one test, because Asha’s 412 is first. The guides count shows continue: skip every member who is not a guide, and count the rest.',
  },
  {
    kind: 'algorithm',
    title: 'break — exit the loop at the first hit',
    lines: [
      { code: 'int found = -1;', note: 'the not-found sentinel — an index that cannot be honest' },
      { code: 'for (int i = 0; i < km.length; i++) {', note: 'the counted walk over the km column — km.length is 5' },
      { code: '    if (km[i] > 350) {', note: 'the first member past the fitness line' },
      { code: '        found = i;', note: 'Asha — index 0, km 412' },
      { code: '        break;', note: 'exit NOW — the remaining members are never visited' },
      { code: '    }', note: 'the if closes' },
      { code: '}', note: 'one test, one pass — found is 0' },
    ],
    note: 'break leaves the loop entirely; the search stops at the first hit — the Algorithms shelf owns the searching theory, this chapter owns the Java of it',
  },
  {
    kind: 'algorithm',
    title: 'continue — skip the pass, not the loop',
    lines: [
      { code: 'int guides = 0;', note: 'the counting accumulator' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the counted walk over the roster' },
      { code: `    if (tier[i] != 'G') {`, note: 'not a guide — this member’s pass is over' },
      { code: '        continue;', note: 'jump to the update (i++), then the next pass — the rest of this body is skipped' },
      { code: '    }', note: 'the if closes' },
      { code: '    guides = guides + 1;', note: 'reached only by guides — Asha and Esha' },
      { code: '}', note: 'guides is 2 — the pinned census' },
    ],
    note: 'continue leaves the pass, break leaves the loop — one word of difference, an entire trace of difference',
  },
  {
    kind: 'para',
    text: 'Inside a nest, an unlabelled break leaves only the innermost loop, and sometimes that is not enough. Java’s answer is the labeled break: name an outer loop with an identifier and a colon, then write break with that label to leave both loops at once. The club’s pair walk — every member against every trail, the walk section 5 traces — is the standing case: the moment some pair is impossible, say a storm has closed a trail for a member, the walk is over entirely, not merely the inner pass. Chapter 1 priced the design bet behind this: goto is reserved in the grammar and never used — no jumps into blocks, ever — and the labeled break is the one sanctioned door out of a nest, one that can only jump forward and only out, never in.',
  },
  {
    kind: 'algorithm',
    title: 'the labeled break — the nested escape',
    lines: [
      { code: 'outer:', note: 'the label — a name for the whole nested structure, followed by a colon' },
      { code: 'for (int m = 0; m < 5; m++) {', note: 'the members walk — the outer loop, named' },
      { code: '    for (int t = 0; t < 3; t++) {', note: 'the trails walk — the inner loop, unnamed' },
      { code: '        if (blocked(m, t)) {', note: 'this pair is impossible — blocked() stands for the trail-closure check, a helper method' },
      { code: '            break outer;', note: 'leave BOTH loops — an unlabelled break would only leave the inner' },
      { code: '        }', note: 'the if closes' },
      { code: '        System.out.println(name[m] + " - " + trail[t]);', note: 'the pair prints — until the block, if one comes' },
      { code: '    }', note: 'the inner loop closes' },
      { code: '}', note: 'control lands HERE after break outer — the nested escape' },
    ],
    note: 'the one sanctioned multi-loop exit — the no-goto bet of chapter 1, kept, with one honest door',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The infinite loop, and the floating-point test that feeds it',
    text: 'An infinite loop is a loop whose condition never turns false, and the commonest cause is the smallest: a forgotten update, or an update that moves the wrong variable. The second cause is subtler and pinned by lesson 2.1: testing doubles with ==. A loop written for (double x = 0; x != 10; x += 0.1) may never end, because 0.1 has no exact binary representation — the arithmetic drifts, and x never equals 10 exactly. The binary honesty is pinned: 0.1 + 0.2 evaluates to 0.30000000000000004, not 0.3 — so never test doubles with == in a loop condition. Count with ints; when you must walk with doubles, test with < or <= against a bound, and even then expect the last step to be approximate.',
  },
  {
    kind: 'para',
    text: 'The census is counted: four loop forms, two interruption statements, one labeled escape — and every form walked on the club’s own numbers. What remains is to run the whole spine end to end: the fee ledger traced variable by variable, the city census that puts a selection inside a loop, the pair walk that nests two loops into fifteen lines, and the two traps — off-by-one and the crash after a correct sum — that an honest chapter has to price.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Short-circuit evaluation',
        def: 'The guarantee that && stops at its first false operand and || stops at its first true operand — the remaining side is never evaluated. A promise to build guards on, not an optimisation to ignore.',
      },
      {
        term: 'Guard',
        def: 'A condition placed on the left of && so that the unsafe test on the right runs only when it is safe — the pattern that keeps bounds checks and null checks honest.',
      },
      {
        term: 'Negation (!)',
        def: 'The boolean operator that flips true to false and back. Readability law: when a negated comparison has a direct twin (km < 300 for !(km >= 300)), write the twin.',
      },
      {
        term: 'Pass (iteration)',
        def: 'One full execution of a loop’s body. The exam traces of this chapter count passes; the loop table of Illustration 1 is one row per pass.',
      },
      {
        term: 'Index variable',
        def: 'The counter a loop uses to address array slots. In a while you manage it by hand; in a for the header manages it; in a for-each it does not exist.',
      },
      {
        term: 'Infinite loop',
        def: 'A loop whose condition never turns false — the commonest causes are a forgotten update and an == test on doubles, whose binary arithmetic never lands exactly.',
      },
      {
        term: 'Labeled break',
        def: 'break prefixed with the label of an enclosing loop, leaving all the loops the label names — the one sanctioned multi-loop exit in a language with no goto.',
      },
    ],
  },
]
