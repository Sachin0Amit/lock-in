import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE DECISION TREE: the roster walking the          */
/* age >= 30 branch, both outcomes populated with names.              */
/* ------------------------------------------------------------------ */

function jav22TreeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 448" role="img" aria-label="The decision tree of the threshold walk. A roster plate carries the five members with their ages: Asha 34, Bala 28, Chetan 41, Divya 25, Esha 31. One arrow leads down to a single diamond that asks the boolean question age >= 30. The true arm leads right to the senior cohort box holding Asha 34, Chetan 41 and Esha 31 — 3 of 5. The false arm leads left to the under-30 box holding Bala 28 and Divya 25 — 2 of 5. Every member lands in exactly one arm.">`)
  parts.push(`<defs><marker id="jav22trGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22trGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the decision tree — the roster walks one branch, and both arms come back populated</text>`)
  parts.push(`<rect x="155" y="44" width="550" height="110" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="430" y="66" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the roster — 5 members, the age column</text>`)
  const chips: { x: number; label: string }[] = [
    { x: 170, label: 'Asha · 34' },
    { x: 274, label: 'Bala · 28' },
    { x: 378, label: 'Chetan · 41' },
    { x: 482, label: 'Divya · 25' },
    { x: 586, label: 'Esha · 31' },
  ]
  for (const c of chips) {
    parts.push(`<rect x="${c.x}" y="78" width="98" height="34" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="${c.x + 49}" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.label}</text>`)
  }
  parts.push(`<line x1="430" y1="154" x2="430" y2="198" stroke="#64748b" stroke-width="2" marker-end="url(#jav22trGrey)"/>`)
  parts.push(`<polygon points="430,204 558,242 430,280 302,242" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="430" y="247" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">age >= 30 ?</text>`)
  parts.push(`<text x="430" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one boolean question — exactly two honest answers, never 1 or 0</text>`)
  parts.push(`<line x1="558" y1="242" x2="650" y2="322" stroke="#059669" stroke-width="2" marker-end="url(#jav22trGreen)"/>`)
  parts.push(`<text x="616" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">true</text>`)
  parts.push(`<line x1="302" y1="242" x2="210" y2="322" stroke="#64748b" stroke-width="2" marker-end="url(#jav22trGrey)"/>`)
  parts.push(`<text x="248" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">false</text>`)
  parts.push(`<rect x="510" y="326" width="320" height="84" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="670" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the senior cohort — 3 of 5</text>`)
  parts.push(`<text x="670" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Asha 34 · Chetan 41 · Esha 31</text>`)
  parts.push(`<text x="670" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">count: 3 — the if arm</text>`)
  parts.push(`<rect x="30" y="326" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="190" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the under-30 group — 2 of 5</text>`)
  parts.push(`<text x="190" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Bala 28 · Divya 25</text>`)
  parts.push(`<text x="190" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">count: 2 — the else arm</text>`)
  parts.push(`<text x="430" y="436" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the census: 3 + 2 = 5 — every member lands in exactly one arm, nobody twice, nobody nowhere</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22a: Block[] = [
  {
    kind: 'heading',
    text: 'The ledger asks new questions',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club closed its 2026 books with the data in place, and lesson 2.1 turned that data into Java: five members, each carried by an int age, a String home city, a char tier — G for guide, M for maintenance, T for trekker — an int annual fee, and an int of kilometres walked in the season. The roster is honest, but as a set of nouns it is also passive: it stores, and it does not decide. The new season asks exactly the questions storage cannot answer. Who is senior enough to lead a walk? Who needs a training winter? What does the fee column sum to when the treasurer files the season report? None of these is a declaration; each is a verb, and the verbs of a program are decisions and repetitions.',
  },
  {
    kind: 'para',
    text: 'Control flow is the answer to both verbs, and it deserves a definition at first use. Control flow is the order in which a program’s statements execute. Left alone, Java runs a method top to bottom, one statement at a time — that is the default flow, the straight line. Control statements bend the line: a selection statement chooses between paths, skipping some statements entirely; an iteration statement — a loop — walks a path again and again while a condition holds. This lesson is the control-flow census of the club: five selection forms and four loop forms, each walked on the five-member roster, and every count pinned before it was printed.',
  },
  {
    kind: 'para',
    text: 'The census sits exactly between two neighbours. Behind us, lesson 2.1 built the nouns — the eight primitive types, the two worlds of values and references, the operators that compare them. Ahead, lesson 2.3 makes strings the material the machine moves, and lesson 2.4 hands the loops a whole array to walk, two dimensions included. The control-flow census is also the examination spine of the book: the AP Computer Science A course numbers this ground as Unit 3 — Boolean expressions and if statements — and Unit 4 — iteration; the OCA register’s predict-the-output questions live almost entirely on these constructs. Learn to walk a loop on paper, one variable at a time, and you can walk any question an exam sets about one.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a census, and not a tour',
    text: 'A tour shows you constructs; a census counts them and visits every one. The point of counting is honesty about coverage: five selection forms — if, if/else, the else-if chain, the switch, and the ternary — and four loop forms — while, do-while, the classic for, and the for-each. When this census ends, nothing in the language’s control flow has been left unvisited, and each of the nine forms has been run on the club’s own roster with its output counted. That is what a census promises: complete, counted, witnessed.',
  },
  {
    kind: 'table',
    caption: 'the standing roster — the trek club’s 2026 census, every example of this lesson walked on these five rows',
    head: ['Member', 'Age', 'City', 'Tier', 'Annual fee', 'km walked'],
    rows: [
      ['Asha', '34', 'Pune', 'G', '2,400', '412'],
      ['Bala', '28', 'Nashik', 'T', '1,800', '265'],
      ['Chetan', '41', 'Pune', 'M', '2,000', '388'],
      ['Divya', '25', 'Delhi', 'T', '1,800', '154'],
      ['Esha', '31', 'Delhi', 'G', '2,400', '301'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Control flow',
        def: 'The order in which a program’s statements execute. The default flow is the straight line — top to bottom, one statement at a time; control statements bend it by selecting and by repeating.',
      },
      {
        term: 'Selection statement',
        def: 'A control statement that chooses between paths. Java’s census: if, if/else, the else-if chain, the switch, and the ternary operator — five forms.',
      },
      {
        term: 'Iteration statement (loop)',
        def: 'A control statement that repeats a body while a condition governs it. Java’s census: while, do-while, the classic for, and the for-each — four forms.',
      },
      {
        term: 'Condition',
        def: 'A boolean expression — an expression whose type is boolean, exactly true or false — placed in parentheses where a decision is made. Numbers never stand in as conditions in Java.',
      },
      {
        term: 'Block (compound statement)',
        def: 'A group of statements between braces, treated as one statement by any control form. A block also defines scope: a variable declared inside it lives only to its closing brace.',
      },
      {
        term: 'Accumulator',
        def: 'A variable that starts at zero (or empty) and grows by absorbing one value per pass of a loop, so that after the last pass it holds the aggregate of everything walked.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Start with the question that ends the season: what does the fee column sum to? The treasurer’s five fees are pinned in roster order — Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400 — and the sum can be written out by hand, one line per member. That program is correct, and it is already wrong in shape: it states the same pattern five times, and it grows one line for every new member the club admits. The fix is repetition stated once — a loop — and here is the whole idea in one trace before the census explains any part of it.',
  },
  {
    kind: 'algorithm',
    title: 'the fee ledger summed by hand — correct, and already the wrong shape',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator — a variable that grows by absorbing one fee per line' },
      { code: 'total = total + 2400;   // Asha', note: 'after the line, total holds the first fee: 2,400' },
      { code: 'total = total + 1800;   // Bala', note: '2,400 + 1,800 = 4,200' },
      { code: 'total = total + 2000;   // Chetan', note: '4,200 + 2,000 = 6,200' },
      { code: 'total = total + 1800;   // Divya', note: '6,200 + 1,800 = 8,000' },
      { code: 'total = total + 2400;   // Esha', note: '8,000 + 2,400 = 10,400 — the season total' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the honest number, no decoration' },
    ],
    note: 'five additions written out by hand: the pattern is stated five times, once per member — correct, and already too long',
  },
  {
    kind: 'algorithm',
    title: 'the same sum stated once — the loop (the destination preview of section 4)',
    lines: [
      { code: 'int[] fees = {2400, 1800, 2000, 1800, 2400};', note: 'the fee column as one array — the array itself is lesson 2.4’s census, borrowed here because the ledger is a list of five' },
      { code: 'int total = 0;', note: 'the accumulator starts at zero, before any member is visited' },
      { code: 'for (int fee : fees) {', note: 'for each fee in the fee ledger — the for-each shape, censused properly in section 4' },
      { code: '    total = total + fee;', note: 'the body: the ONE statement of the pattern, stated once' },
      { code: '}', note: 'the loop closes; control continues past it' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the same total, from five lines of pattern collapsed to one' },
    ],
    note: 'the loop states the pattern once and lets the machine do the repeating — at 5 members or 500, this program is the same six lines',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the fee-sum loop, variable by variable',
    steps: [
      'Take the ledger’s fee column in roster order — 2,400 · 1,800 · 2,000 · 1,800 · 2,400 — and the accumulator total, which is 0 before any member is visited. Each pass of the loop reads exactly one fee and adds it; nothing else happens anywhere in the program.',
      'So, pass 1 reads Asha’s 2,400: total becomes $0 + 2{,}400 = 2{,}400$. After one pass, total holds the first fee — the smallest possible honest summary of what has been walked so far.',
      'Now, pass 2 reads Bala’s 1,800: total becomes $2{,}400 + 1{,}800 = 4{,}200$. Pass 3 reads Chetan’s 2,000: $4{,}200 + 2{,}000 = 6{,}200$. Pass 4 reads Divya’s 1,800: $6{,}200 + 1{,}800 = 8{,}000$.',
      'Check pass 5, the last: it reads Esha’s 2,400, and total becomes $8{,}000 + 2{,}400 = 10{,}400$. The ledger is now exhausted, the loop’s condition finds no sixth member, and the loop leaves.',
      'Hence the printed line is 10,400 — and the invariant held at every boundary: after pass k, total carried exactly the sum of the first k fees. That invariant, stated once, is worth more than any list of intermediate numbers.',
    ],
    answer: 'The loop prints 10,400 — five passes, five additions, one accumulator, and the invariant held at every pass boundary.',
  },
  {
    kind: 'table',
    caption: 'the loop table — the fee-sum trace, one row per pass (the table the treasurer files)',
    head: ['Pass', 'Member read', 'Fee added', 'total before', 'total after'],
    rows: [
      ['start', '—', '—', '—', '0'],
      ['1', 'Asha', '2,400', '0', '2,400'],
      ['2', 'Bala', '1,800', '2,400', '4,200'],
      ['3', 'Chetan', '2,000', '4,200', '6,200'],
      ['4', 'Divya', '1,800', '6,200', '8,000'],
      ['5', 'Esha', '2,400', '8,000', '10,400'],
    ],
  },
  {
    kind: 'para',
    text: 'Hold the two programs side by side and the lesson’s economy is already visible. The by-hand version repeats its pattern once per member, so its length is the roster’s length. The loop version states the pattern once and hands the repetition to the machine; whether the club admits five members or five hundred, the loop body stays one line. Nothing about the arithmetic changed — the trace reaches the same 10,400 through the same five additions — only the shape of the stating changed. That trade, pattern stated once and repeated by machine, is the entire subject of the loop census later in this lesson.',
  },
  {
    kind: 'para',
    text: 'The fee question needed repetition. The season’s other questions need decisions, and decisions are where the census begins, because every loop above already hid one decision inside itself — the loop’s own condition. Before any of that, though, the club must be able to ask a single question and branch on the answer: who leads, who trains, who is senior. That is the selection census, and it has five forms.',
  },
  {
    kind: 'heading',
    text: 'The selection census: five ways to choose',
  },
  {
    kind: 'para',
    text: 'The smallest selection form is the if statement: the keyword if, a condition in parentheses, and a statement — usually a block — that runs only when the condition is true. The condition must be a boolean expression: an expression whose type is boolean, exactly true or false. This is a Java honesty that programmers arriving from C must relearn, and lesson 2.1 pinned it: the boolean world admits no 1/0 aliases. Writing if (age) does not compile, because age is an int and if demands a boolean; the honest form asks the question out loud — if (age >= 30) — and it is the comparison operator >= that produces the boolean the if needs.',
  },
  {
    kind: 'para',
    text: 'Walk the threshold test age >= 30 down the roster and count. Asha is 34, so 34 >= 30 is true — the if arm runs for her. Bala is 28, so the test is false — the arm is skipped. Chetan is 41 — true. Divya is 25 — false. Esha is 31 — true, because >= includes the boundary. The census of the walk: three members pass, two do not, and the count is 3 of 5. In code the same walk uses a counting accumulator — the fee trace’s idea, counting ones instead of adding fees — and it is worth noticing that a loop has already crept in to carry the walk. Selection and iteration are rarely apart for long.',
  },
  {
    kind: 'algorithm',
    title: 'the threshold walk — if (age >= 30) over the roster',
    lines: [
      { code: 'int seniors = 0;', note: 'a counting accumulator — the fee trace’s idea, counting 1s instead of adding fees' },
      { code: 'int[] age = {34, 28, 41, 25, 31};', note: 'the age column of the roster, walked in roster order' },
      { code: 'for (int a : age) {', note: 'each member’s age arrives as a, one per pass — the array is 2.4’s ground, previewed' },
      { code: '    if (a >= 30) {', note: 'the condition in parentheses, boolean, comparing two ints' },
      { code: '        seniors = seniors + 1;', note: 'runs for 34, 41 and 31 — never for 28 or 25' },
      { code: '    }', note: 'the if arm closes' },
      { code: '}', note: 'the loop closes — seniors is 3' },
    ],
    note: 'the threshold census: 3 of 5 pass — the branch census’s pinned walk',
  },
  {
    kind: 'figure',
    caption: 'The decision tree of the threshold walk. The roster plate carries all five members with their ages; a single diamond asks one boolean question — age >= 30 — and the two labelled arrows are its only answers. The true arm collects the senior cohort (Asha 34, Chetan 41, Esha 31 — 3 of 5); the false arm collects the rest (Bala 28, Divya 25 — 2 of 5). Every member lands in exactly one arm.',
    svg: jav22TreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the tree once more as a rule about counting. One boolean question splits any roster into exactly two groups whose sizes must sum to the roster — here 3 and 2 summing to 5 — because every member answers the question and nobody answers it twice. That is why a census of a branch is checkable: count both arms, add, and demand the roster’s size. The two-worlds honesty of lesson 2.1 rides along: the ages are ints in the value world, compared by value, so the tree sorts on data, never on addresses.',
  },
  {
    kind: 'para',
    text: 'The if alone can only include or skip. When the club needs the other outcome written down — a label for those who fail as well as those who pass — the if/else form gives the second arm a home: if (condition) block else block, and exactly one of the two arms runs, never both and never neither. The club’s fitness line is the standing example: a member is fit for a lead walk when the season’s km column reads 300 or more. Walk it down the roster: Asha’s 412 passes, Bala’s 265 fails, Chetan’s 388 passes, Divya’s 154 fails, Esha’s 301 passes — three fit, two in training.',
  },
  {
    kind: 'algorithm',
    title: 'the fitness test — the two-arm form, if/else',
    lines: [
      { code: 'if (km >= 300) {', note: 'the gate: 300 km is the club’s fitness line for a lead walk' },
      { code: '    status = "fit";', note: 'the then arm — Asha (412), Chetan (388), Esha (301)' },
      { code: '} else {', note: 'the other arm — reached only when the condition is false' },
      { code: '    status = "training";', note: 'Bala (265) and Divya (154) land here' },
      { code: '}', note: 'exactly one arm ran — never both, never neither' },
    ],
    note: 'the two-arm census: 3 fit, 2 training — the ternary later in this section collapses this exact shape into an expression',
  },
  {
    kind: 'para',
    text: 'When a decision has more than two outcomes, chain if/else into the else-if form: a ladder of conditions read top to bottom, where the first true test claims the member and the rest of the ladder is never consulted. The club’s training groups are the standing example: age 40 and over joins the veteran group, 30 to 39 the core group, and everyone else the newcomer group. Walk it: Chetan’s 41 passes the first test — 1 veteran; Asha’s 34 and Esha’s 31 fail the first, pass the second — 2 core; Bala’s 28 and Divya’s 25 fall to the else — 2 newcomers. One plus two plus two is five: the ladder claims every member exactly once, which is the checkable law of the chain.',
  },
  {
    kind: 'algorithm',
    title: 'the training-group ladder — the else-if chain',
    lines: [
      { code: 'if (age >= 40) {', note: 'the first test — only Chetan (41) can pass it' },
      { code: '    group = "veteran";', note: 'Chetan alone — 1 of 5' },
      { code: '} else if (age >= 30) {', note: 'reached only when the first test already failed — Asha (34), Esha (31)' },
      { code: '    group = "core";', note: 'Asha and Esha — 2 of 5' },
      { code: '} else {', note: 'the honest remainder — nobody over 29 is left unclaimed' },
      { code: '    group = "newcomer";', note: 'Bala (28) and Divya (25) — 2 of 5' },
      { code: '}', note: 'the chain ends: 1 + 2 + 2 = 5' },
    ],
    note: 'the chain reads top-down and stops at the first true test — flip the first two tests and Chetan lands in core, because 41 >= 30 never bothers to ask about 40',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The else belongs to the nearest if — brace everything',
    text: 'A chain that mixes braced and unbraced arms invites the dangling-else trap: an else always groups with the closest if above it, not with the one your indentation suggests. The old exam line — if (a) if (b) x = 1; else x = 2; — puts the else with the inner if, no matter how the line is spaced. The cure is the block discipline this chapter uses everywhere: give every arm braces, even one-line arms, so the grouping is visible in the text and not merely legal in the grammar. Braces cost two lines and buy back the entire class of misreading.',
  },
  {
    kind: 'para',
    text: 'When many outcomes hang on one expression, the switch form reads better than any ladder. The club’s tier field is the standing case: one char, three values in use, and a duty for each. A switch takes the expression in parentheses — switch (tier) — and offers case labels for the values it knows: case ’G’ for the guides, case ’M’ for maintenance, case ’T’ for the trekkers, and a default for everything else — the honest else, present even when the roster promises it will never be needed, because rosters change. Since Java 14 the arrow form is the preferred dress: each arm writes case label -> statement, no break needed, no fall-through possible, one arm runs and the switch ends.',
  },
  {
    kind: 'algorithm',
    title: 'the duty roster — the switch in its arrow form',
    lines: [
      { code: `switch (tier) {`, note: 'one expression — the char tier — tested against many constant labels' },
      { code: `    case 'G' -> duty = "guide duty";`, note: 'Asha and Esha — the guides census, 2 of 5' },
      { code: `    case 'M' -> duty = "maintenance";`, note: 'Chetan — 1 of 5' },
      { code: `    case 'T' -> duty = "trekker";`, note: 'Bala and Divya — 2 of 5' },
      { code: `    default -> duty = "unassigned";`, note: 'the honest else — nobody in this roster lands here, and it is here anyway' },
      { code: `}`, note: 'the arrow form: no break to forget, no fall-through to price' },
    ],
    note: 'the duty census: G 2 · M 1 · T 2 · default 0 — every member placed, one line per arm',
  },
  {
    kind: 'table',
    caption: 'the switch census — who lands in which arm',
    head: ['Case', 'Duty', 'Members', 'Count'],
    rows: [
      ['G — the guide tier', 'guide duty', 'Asha, Esha', '2'],
      ['M — the maintenance tier', 'maintenance', 'Chetan', '1'],
      ['T — the trekker tier', 'trekker', 'Bala, Divya', '2'],
      ['default — the honest else', 'unassigned', 'nobody in this roster', '0'],
    ],
  },
  {
    kind: 'para',
    text: 'The classic form of the switch — colon labels, legal since Java 1.0 and inherited from C — behaves differently, and the difference is priced honestly here because the OCA examiners love it. In the classic form, execution starts at the matching case label and continues downward until a break or the end of the switch — not just through the matched arm. Each arm must therefore end in break; omit one and execution falls through into the next arm, re-assigning the variable and moving on. The compiler can warn about it — compile with the -Xlint:fallthrough flag and it reports every arm that does not end in a break — and the warning is worth switching on, because fall-through errors are silent at run time.',
  },
  {
    kind: 'algorithm',
    title: 'the classic switch — colon labels, every break present',
    lines: [
      { code: `switch (tier) {`, note: 'the classic form — C’s old switch, legal since Java 1.0' },
      { code: `    case 'G':`, note: 'execution STARTS at the matching label' },
      { code: `        duty = "guide duty";`, note: 'the guide’s assignment' },
      { code: `        break;`, note: 'the exit — without it, execution falls straight down into the next arm' },
      { code: `    case 'M':`, note: 'reached only by a matching M — or by a fall-through from above' },
      { code: `        duty = "maintenance";`, note: 'the maintainer’s assignment' },
      { code: `        break;`, note: 'the exit' },
      { code: `    case 'T':`, note: 'the trekker’s label' },
      { code: `        duty = "trekker";`, note: 'the trekker’s assignment' },
      { code: `        break;`, note: 'even the last arm gets its break — the default is not a wall' },
      { code: `    default:`, note: 'the honest else, in colon dress' },
      { code: `        duty = "unassigned";`, note: 'the unknown tier’s home' },
      { code: `}`, note: 'every arm exited — the switch behaves exactly like the arrow form above' },
    ],
    note: 'with every break present, the classic form prints what the arrow form prints — the table below prices the breaks you forget',
  },
  {
    kind: 'table',
    caption: 'the fall-through census — the classic switch priced, one break at a time',
    head: ['Walk', 'Arms entered', 'Final duty', 'The cost'],
    rows: [
      ['tier G, every break present', 'one arm — G', 'guide duty', 'the honest result'],
      ['tier G, the break after case G missing', 'three arms — G, then M, then T', 'trekker', 'three assignments, one honest — the guide silently re-labelled'],
      ['tier M, the break after case M missing', 'two arms — M, then T', 'trekker', 'the maintainer re-labelled by one missing word'],
      ['tier T, the break after case T missing', 'two arms — T, then default', 'unassigned', 'the trekker erased — the default is not a wall either'],
    ],
  },
  {
    kind: 'para',
    text: 'The fifth form is the ternary operator — the conditional operator — and it differs from the other four in one load-bearing way: it is an expression, not a statement. Where an if/else chooses which statement to run, the ternary chooses which value an expression has: condition ? first : second evaluates to first when the condition is true and to second when it is false. Because it yields a value, the ternary can sit on the right side of an assignment, inside a println, anywhere an expression is legal. The club’s fitness test collapses into it exactly: the two-arm if/else walked above and the one-line ternary below are the same decision in two dresses.',
  },
  {
    kind: 'algorithm',
    title: 'the fitness label as an expression — the ternary',
    lines: [
      { code: 'String status = (km >= 300) ? "fit" : "training";', note: 'the ternary: the condition, a question mark, the true arm, a colon, the false arm — the whole right side evaluates to one of the two strings' },
      { code: 'System.out.println(name + " - " + status);', note: 'prints, for example: Asha - fit, then Bala - training' },
    ],
    note: 'the pinned pair: Asha fit at 412, Bala training at 265 — the if/else above, collapsed into a value',
  },
  {
    kind: 'table',
    caption: 'the ternary census — the fitness label walked over all five members',
    head: ['Member', 'km', 'km >= 300', 'status'],
    rows: [
      ['Asha', '412', 'true', 'fit'],
      ['Bala', '265', 'false', 'training'],
      ['Chetan', '388', 'true', 'fit'],
      ['Divya', '154', 'false', 'training'],
      ['Esha', '301', 'true', 'fit'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The == inside a condition — the two-worlds bridge',
    text: 'Every condition so far compared ints and chars, which live in the value world, and == compares values there honestly: tier == ’G’ compares two char code units — 71 against 71 — and the answer is sound. Strings do not live in that world. A String variable is a reference, and == on references asks "same object?", never "same letters?". Lesson 2.1 pinned the demonstration: new String("Kalsubai") == "Kalsubai" is false — two objects, equal letters. So a condition like city == "Pune" is the wrong question wearing the right syntax, and the honest form is "Pune".equals(city) — compare the letters, and put the literal first so a null city cannot crash the test. Lesson 2.3 owns the full string census; the condition census needs only this bridge, walked again in the city count of section 5.',
  },
  {
    kind: 'algorithm',
    title: 'the trap priced — == against equals inside a condition',
    lines: [
      { code: 'String home = new String("Pune");', note: 'a NEW object — deliberately built, not lifted from the literal pool' },
      { code: 'if (home == "Pune") {', note: 'FALSE — == on references asks "same object?", and this is not the same object' },
      { code: '    // this arm never runs', note: 'the letters are equal; the references are not — the two worlds of lesson 2.1' },
      { code: '}', note: 'the block closes unread' },
      { code: 'if ("Pune".equals(home)) {', note: 'TRUE — equals asks "same letters?", which is the question the club meant' },
      { code: '    // this arm runs', note: 'the honest form: literal first, equals, and the letters compared' },
      { code: '}', note: 'the statement ends' },
    ],
    note: 'the pinned law: == compares references, equals compares letters — inside a condition or anywhere else',
  },
  {
    kind: 'para',
    text: 'The selection census is now complete: if, if/else, the else-if chain, the switch in two dresses, and the ternary — five forms, every one walked on the roster, every count checked. But notice what every one of them turned on: a condition, a boolean expression sitting in the parentheses. The census has treated that expression as a given. The next section opens it up — because the condition is not merely the fuel of selection; it is a value with its own type, its own operators, and one behaviour — the short-circuit — that decides what your program even evaluates.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'if statement',
        def: 'The one-arm selection form: if (condition) statement — the statement runs only when the condition is true; otherwise it is skipped entirely.',
      },
      {
        term: 'if/else',
        def: 'The two-arm form: exactly one of the two arms runs — never both, never neither. The else is optional in the language and usually wise in the prose.',
      },
      {
        term: 'else-if chain',
        def: 'A ladder of if/else forms read top to bottom; the first true test claims the value and the rest of the ladder is never consulted. The arms must partition the roster — their counts sum to the whole.',
      },
      {
        term: 'switch statement',
        def: 'A selection over one expression against many constant labels. The arrow form (case label -> statement, since Java 14) cannot fall through; the classic colon form can, and each arm must end in break.',
      },
      {
        term: 'Case label',
        def: 'A constant of type char, byte, short, int, an enum constant, or a String literal, against which the switch expression is compared. Several may share one arm when separated by commas.',
      },
      {
        term: 'Default clause',
        def: 'The switch’s honest else — the arm that runs when no case label matches. Present even when the current roster promises it will never be needed.',
      },
      {
        term: 'Fall-through',
        def: 'The classic switch’s behaviour of continuing from a matched label into the arms below until a break or the end — silent at run time, and the reason for the -Xlint:fallthrough flag.',
      },
      {
        term: 'Ternary operator',
        def: 'The conditional expression condition ? first : second — evaluates to first when the condition is true, to second otherwise. The fifth selection form, and the only one that is an expression rather than a statement.',
      },
    ],
  },
]
