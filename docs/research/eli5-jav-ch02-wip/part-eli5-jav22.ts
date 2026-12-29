import type { Block, Lesson } from '../../src/data/library/types'
export const blocks22a: Block[] = [
  {
    kind: 'heading',
    text: 'The ledger asks new questions',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club closed its 2026 books. The data was all in place. Lesson 2.1 turned that data into Java: five members, each carried by an int age, a String home city, a char tier — G for guide, M for maintenance, T for trekker — an int annual fee, and an int of kilometres walked in the season. Now look closely. The roster is honest. But as a set of nouns it is also very passive. It stores. It does not decide. The new season asks exactly the questions storage cannot answer. Who is senior enough to lead a walk? Who needs a training winter? What does the fee column sum to when the treasurer files the season report? None of these is a declaration. Each is a verb. And the verbs of a program are decisions and repetitions. This lesson teaches you both verbs, one small step at a time.',
  },
  {
    kind: 'para',
    text: 'Control flow is the answer to both verbs, and it deserves a definition at first use. Control flow is the order in which a program’s statements execute. In five-year-old words: control flow is who goes first, who goes next, and who waits. Left alone, Java runs a method top to bottom, one statement at a time. That is the default flow — the straight line. **Control statements** bend the line. A **selection statement** chooses between paths, skipping some statements entirely. An **iteration statement** — a loop — walks a path again and again while a condition holds. This lesson is the control-flow census of the club: five selection forms and four loop forms. Each is walked on the five-member roster. And every count is pinned before it is printed. By the end, you will have counted them all yourself.',
  },
  {
    kind: 'para',
    text: 'The census sits exactly between two neighbours. Behind us, lesson 2.1 built the nouns — the eight primitive types, the two worlds of values and references, the operators that compare them. Ahead, lesson 2.3 makes strings the material the machine moves. And lesson 2.4 hands the loops a whole array to walk, two dimensions included. The control-flow census is also the examination spine of the book. The AP Computer Science A course numbers this ground as Unit 3 — Boolean expressions and if statements — and Unit 4 — iteration. The OCA register’s predict-the-output questions live almost entirely on these constructs. So here is a promise. Learn to walk a loop on paper, one variable at a time. Then you can walk any question an exam sets about one.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a census, and not a tour',
    text: 'A tour shows you a few sights and skips the rest. A census counts every house and visits every single one. Counting is how we stay honest about coverage. Five selection forms — if, if/else, the else-if chain, the switch, and the ternary. Four loop forms — while, do-while, the classic for, and the for-each. When this census ends, nothing in the language’s control flow has been left unvisited. Each of the nine forms has been run on the club’s own roster, and each output was counted. That is what a census promises: complete, counted, witnessed. And you can check every count yourself.',
  },
  {
    kind: 'table',
    caption: 'the standing roster — the trek club’s 2026 census; every example in this lesson walks these five rows',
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
        def: 'The order in which a program’s statements execute. The default flow is the straight line — top to bottom, one statement at a time. Control statements bend that line, by choosing and by repeating.',
      },
      {
        term: 'Selection statement',
        def: 'A control statement that chooses between paths — it picks one road and skips the others. Java’s census: if, if/else, the else-if chain, the switch, and the ternary operator — five forms.',
      },
      {
        term: 'Iteration statement (loop)',
        def: 'A control statement that repeats a body while a condition allows it — again and again. Java’s census: while, do-while, the classic for, and the for-each — four forms.',
      },
      {
        term: 'Condition',
        def: 'A boolean expression — an expression whose type is boolean, exactly true or false — placed in parentheses where a decision is made. In Java a number can never stand in for the condition. The question must be asked out loud.',
      },
      {
        term: 'Block (compound statement)',
        def: 'A group of statements between braces, treated as one single statement by any control form. A block is also a small world of its own — a variable declared inside it lives only until its closing brace.',
      },
      {
        term: 'Accumulator',
        def: 'A variable that starts at zero (or empty) and grows by absorbing one value per pass of a loop. After the last pass it holds the aggregate of everything the loop walked — the whole season in one number.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Start with the question that ends the season: what does the fee column sum to? The treasurer’s five fees are pinned in roster order — Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400. The sum can be written out by hand, one line per member. That program is correct. But it is already wrong in shape. It states the same pattern five times. And it grows one line for every new member the club admits. The fix is repetition stated once — a **loop**. Here is the whole idea in one trace, before the census explains any part of it.',
  },
  {
    kind: 'algorithm',
    title: 'the fee ledger summed by hand — correct, but already the wrong shape',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator — a variable that grows by absorbing one fee per line' },
      { code: 'total = total + 2400;   // Asha', note: 'after the line, total holds the first fee: 2,400' },
      { code: 'total = total + 1800;   // Bala', note: '2,400 + 1,800 = 4,200' },
      { code: 'total = total + 2000;   // Chetan', note: '4,200 + 2,000 = 6,200' },
      { code: 'total = total + 1800;   // Divya', note: '6,200 + 1,800 = 8,000' },
      { code: 'total = total + 2400;   // Esha', note: '8,000 + 2,400 = 10,400 — the season total' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the honest number, no decoration' },
    ],
    note: 'five additions written out by hand. The pattern is stated five times, once per member. Correct — and already too long',
  },
  {
    kind: 'algorithm',
    title: 'the same sum, stated once — the loop (a first preview of section 4)',
    lines: [
      { code: 'int[] fees = {2400, 1800, 2000, 1800, 2400};', note: 'the fee column as one array — arrays are lesson 2.4’s census, borrowed here because the ledger is a list of five' },
      { code: 'int total = 0;', note: 'the accumulator starts at zero, before any member is visited' },
      { code: 'for (int fee : fees) {', note: 'for each fee in the fee ledger — the for-each shape, censused properly in section 4' },
      { code: '    total = total + fee;', note: 'the body — the ONE statement of the pattern, stated just once' },
      { code: '}', note: 'the loop closes; control continues past it' },
      { code: 'System.out.println(total);', note: 'prints 10400 — the same total, from five lines of pattern collapsed to one' },
    ],
    note: 'the loop states the pattern once and lets the machine do the repeating. At 5 members or 500, this program is the same six lines',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the fee-sum loop, one variable at a time',
    steps: [
      'Take the ledger’s fee column in roster order — 2,400 · 1,800 · 2,000 · 1,800 · 2,400 — and the accumulator total, which is 0 before any member is visited. Each pass of the loop reads exactly one fee and adds it. Nothing else happens anywhere in the program. Really, that is all.',
      'So, pass 1 reads Asha’s 2,400: total becomes $0 + 2{,}400 = 2{,}400$. After one pass, total holds the first fee. That is the smallest honest summary of the walk so far.',
      'Now, pass 2 reads Bala’s 1,800: total becomes $2{,}400 + 1{,}800 = 4{,}200$. Pass 3 reads Chetan’s 2,000: $4{,}200 + 2{,}000 = 6{,}200$. Pass 4 reads Divya’s 1,800: $6{,}200 + 1{,}800 = 8{,}000$.',
      'Check pass 5, the last: it reads Esha’s 2,400, and total becomes $8{,}000 + 2{,}400 = 10{,}400$. The ledger is now exhausted. The loop’s condition finds no sixth member. And the loop leaves.',
      'Hence the printed line is 10,400. The invariant held at every boundary: after pass k, total carried exactly the sum of the first k fees. That invariant, stated once, is worth more than any list of intermediate numbers.',
    ],
    answer: 'The loop prints 10,400 — five passes, five additions, one accumulator, and the invariant held at every single pass boundary.',
  },
  {
    kind: 'table',
    caption: 'the loop table — the fee-sum trace, one row for every pass (the table the treasurer files)',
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
    text: 'Hold the two programs side by side. The lesson’s economy is already visible. The by-hand version repeats its pattern once per member. So its length is the roster’s length. The loop version states the pattern once and hands the repetition to the machine. Whether the club admits five members or five hundred, the loop body stays one line. Did the arithmetic change? Not at all. The trace reaches the same 10,400 through the same five additions. Only the shape of the stating changed. That trade — pattern stated once, repeated by machine — is the entire subject of the loop census later in this lesson. That is the whole trick. Really.',
  },
  {
    kind: 'para',
    text: 'The fee question needed repetition. The season’s other questions need decisions. Decisions are where the census begins. Why? Because every loop above already hid one decision inside itself — the loop’s own condition. Before any of that, though, the club must be able to ask a single question and branch on the answer. Who leads? Who trains? Who is senior? That is the selection census, and it has five forms. We will meet them one by one, each on the club’s own roster.',
  },
  {
    kind: 'heading',
    text: 'The selection census: five ways to pick a path',
  },
  {
    kind: 'para',
    text: 'The smallest selection form is the **if statement**: the keyword if, a condition in parentheses, and a statement — usually a block — that runs only when the condition is true. Think of a door with a guard. The guard asks one question. Yes, and you may pass. No, and the door stays shut. The condition must be a **boolean expression**: an expression whose type is boolean, exactly true or false. This is a Java honesty that programmers arriving from C must relearn. Lesson 2.1 pinned it: the boolean world admits no 1/0 aliases. Writing if (age) does not compile, because age is an int and if demands a boolean. The honest form asks the question out loud — if (age >= 30). And it is the comparison operator >= that produces the boolean the if needs.',
  },
  {
    kind: 'para',
    text: 'Picture the clerk with the ledger open, asking each member one small question. Walk the threshold test age >= 30 down the roster. Count as you go. Asha is 34, so 34 >= 30 is true — the if arm runs for her. Bala is 28, so the test is false — the arm is skipped. Chetan is 41 — true. Divya is 25 — false. Esha is 31 — true, because >= includes the boundary. Now the census of the walk: three members pass, two do not. The count is 3 of 5. In code, the same walk uses a counting accumulator — the fee trace’s idea, counting ones instead of adding fees. And notice something. A loop has already crept in to carry the walk. Selection and iteration are rarely apart for long.',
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
    caption: 'The decision tree of the threshold walk. The roster plate carries all five members with their ages. A single diamond asks one boolean question — age >= 30 — and the two labelled arrows are its only answers. The true arm collects the senior cohort (Asha 34, Chetan 41, Esha 31 — 3 of 5). The false arm collects the rest (Bala 28, Divya 25 — 2 of 5). Every member lands in exactly one arm. Nobody is left over, and nobody is counted twice.',
    svg: jav22TreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the tree once more as a rule about counting. One boolean question splits any roster into exactly two groups. The two sizes must sum to the roster — here 3 and 2 summing to 5. Why? Every member answers the question, and nobody answers it twice. That is why a census of a branch is checkable. Count both arms. Add them. Demand the roster’s size. The two-worlds honesty of lesson 2.1 rides along: the ages are ints in the value world, compared by value. So the tree sorts on data, never on addresses.',
  },
  {
    kind: 'para',
    text: 'The if alone can only include or skip. Sometimes the club needs the other outcome written down too — a label for those who fail, as well as for those who pass. The **if/else** form gives the second arm a home: if (condition) block else block. Exactly one of the two arms runs. Never both. Never neither. The club’s fitness line is the standing example: a member is fit for a lead walk when the season’s km column reads 300 or more. Walk it down the roster. Asha’s 412 passes. Bala’s 265 fails. Chetan’s 388 passes. Divya’s 154 fails. Esha’s 301 passes — one single kilometre over the line. Three fit, two in training. Can you see the two labels? One line of code chose each.',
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
    note: 'the two-arm census: 3 fit, 2 training — the ternary, later in this section, collapses this exact shape into an expression',
  },
  {
    kind: 'para',
    text: 'What happens when a decision has more than two outcomes? Chain if/else into the **else-if** form: a ladder of conditions read top to bottom. The first true test claims the member. The rest of the ladder is never consulted. Think of a row of gates. You walk down the row, and the first gate that opens is your gate. The club’s training groups are the standing example. Age 40 and over joins the veteran group. Age 30 to 39 joins the core group. Everyone else joins the newcomer group. Walk it. Chetan’s 41 passes the first test — 1 veteran. Asha’s 34 and Esha’s 31 fail the first, pass the second — 2 core. Bala’s 28 and Divya’s 25 fall to the else — 2 newcomers. One plus two plus two is five. The ladder claims every member exactly once, and that is the checkable law of the chain.',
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
    note: 'the chain reads top-down and stops at the first true test. Flip the first two tests and Chetan lands in core — because 41 >= 30 never bothers to ask about 40.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The else sticks to the nearest if — so brace everything',
    text: 'A chain that mixes braced and unbraced arms invites the **dangling-else** trap: an else always groups with the closest if above it — not with the one your indentation suggests. Here is the old exam line: if (a) if (b) x = 1; else x = 2;. It puts the else with the inner if, no matter how the line is spaced. The cure is the block discipline this chapter uses everywhere. Give every arm braces, even one-line arms. Then the grouping is visible in the text, not merely legal in the grammar. Braces cost two lines. They buy back the entire class of misreading.',
  },
  {
    kind: 'para',
    text: 'When many outcomes hang on one expression, the **switch** form reads better than any ladder. Picture a mail sorter. One letter goes in. Many labelled slots wait. The letter drops into its slot, and only that slot. The club’s tier field is the standing case: one char, three values in use, and a duty for each. A switch takes the expression in parentheses — switch (tier) — and offers **case labels** for the values it knows. case ’G’ for the guides. case ’M’ for maintenance. case ’T’ for the trekkers. And a **default** for everything else — the honest else, present even when the roster promises it will never be needed, because rosters change. Since Java 14, the arrow form is the preferred dress. Each arm writes case label -> statement. No break needed. No fall-through possible. One arm runs, and the switch ends.',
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
    caption: 'the switch census — who lands in which arm, every member placed',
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
    text: 'The classic form of the switch — colon labels, legal since Java 1.0 and inherited from C — behaves differently. The difference is priced honestly here, because the OCA examiners love it. In the classic form, execution starts at the matching case label. Then it continues downward, arm after arm, until a break or the end of the switch. Not just through the matched arm — through every arm below it. Each arm must therefore end in break. Omit one, and execution **falls through** into the next arm, re-assigning the variable and moving on. Think of a staircase with no landings: once you start down, only a wall stops you. The compiler can warn about it. Compile with the -Xlint:fallthrough flag, and it reports every arm that does not end in a break. That warning is worth switching on, because fall-through errors are silent at run time.',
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
    note: 'with every break present, the classic form prints exactly what the arrow form prints. The table below prices the breaks you forget.',
  },
  {
    kind: 'table',
    caption: 'the fall-through census — the classic switch, priced one missing break at a time',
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
    text: 'The fifth form is the **ternary operator** — the conditional operator. It differs from the other four in one load-bearing way: it is an expression, not a statement. Where an if/else chooses which statement to run, the ternary chooses which value an expression has. condition ? first : second evaluates to first when the condition is true, and to second when it is false. Think of a tiny vending machine: one coin in, one item out. Because it yields a value, the ternary can sit on the right side of an assignment. Inside a println. Anywhere an expression is legal. The club’s fitness test collapses into it exactly. The two-arm if/else walked above and the one-line ternary below are the same decision in two dresses.',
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
    caption: 'the ternary census — the fitness label walked over all five members, one row each',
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
    text: 'Every condition so far compared ints and chars. Those live in the value world, and == compares values there honestly: tier == ’G’ compares two char code units — 71 against 71 — and the answer is sound. Strings do not live in that world. A String variable is a reference. And == on references asks "same object?" — never "same letters?". Lesson 2.1 pinned the demonstration: new String("Kalsubai") == "Kalsubai" is false. Two objects, equal letters. So a condition like city == "Pune" is the wrong question wearing the right syntax. The honest form is "Pune".equals(city) — compare the letters, and put the literal first, so a null city cannot crash the test. Lesson 2.3 owns the full string census. The condition census needs only this bridge, and it is walked again in the city count of section 5.',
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
    text: 'The selection census is now complete: if, if/else, the else-if chain, the switch in two dresses, and the ternary. Five forms, every one walked on the roster, every count checked. But notice what every one of them turned on. A condition — a boolean expression sitting in the parentheses. So far the census has treated that expression as a given. The next section opens it up. The condition is not merely the fuel of selection. It is a value, with its own type and its own operators. And it has one behaviour — the **short-circuit** — that decides what your program even evaluates.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'if statement',
        def: 'The one-arm selection form: if (condition) statement — the statement runs only when the condition is true. Otherwise it is skipped entirely.',
      },
      {
        term: 'if/else',
        def: 'The two-arm form: exactly one of the two arms runs — never both, never neither. The else is optional in the language and usually wise in the prose.',
      },
      {
        term: 'else-if chain',
        def: 'A ladder of if/else forms, read top to bottom. The first true test claims the value, and the rest of the ladder is never consulted. The arms must partition the roster — their counts sum to the whole.',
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

// ---------------------------------------------------------------------------
// seat 22 part part-jav22-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The boolean craft: a condition is a value',
  },
  {
    kind: 'para',
    text: 'Every one of the five selection forms turned on a condition. Now the condition deserves to be opened. A condition is not syntax sugar. It is an expression of type boolean, and boolean is a full citizen of the type system. It has literals (true, false). It has operators. It can be stored. Think of a light switch: on or off, never both, never in between. The comparison age >= 30 is itself an expression whose value is true or false. That means it can sit on the right side of an assignment. Carrying a condition in a named boolean variable is the first craft move of this section. Why? Because a well-named condition reads like the question the club actually asks. A good name is half the explanation.',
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
    note: 'never write if (isSenior == true) — comparing a boolean to true gives you exactly the boolean you already had.',
  },
  {
    kind: 'para',
    text: 'Two operators combine conditions, and one negates them. The **logical and**, written &&, is true only when both sides are true. The **logical or**, written ||, is false only when both sides are false. The **negation**, written !, flips true to false and back. The truth table is small enough to hold in one look. And the club uses it constantly. A lead walk needs a guide AND a fit guide. A season meeting happens for Pune members OR any guide. Notice that these operators work on boolean values only. The arithmetic world of lesson 2.1 is a different country, and Java will not let you mix them by accident.',
  },
  {
    kind: 'table',
    caption: 'the truth table — && and || over every mix of two booleans',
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
    text: 'The table shows values. The language adds an evaluation order, and that order is the section’s load-bearing fact. The && and || operators are **short-circuit operators**. Here is the rule. && stops the moment its left side is false — the whole is already decided false, so the right side is never evaluated. And || stops the moment its left side is true — the whole is already true, so the right side is never evaluated. Is this an optimisation you may ignore? No. It is a guarantee you can build on. The classic **guard** pattern exploits it directly: a test like index != length && fees[index] > 2000 can never crash. Why? When index equals length, the left side is false, and the right side — the one that would read past the array — never runs.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the short-circuit on the guides census',
    steps: [
      'Take the club’s leader test — a lead walk needs a guide who is fit: tier == ’G’ && km > 350. Walk it over all five members. Evaluate the left side first. Always. That is what && promises.',
      'So, Asha first: her tier is G, so the left side is true and the right side must be evaluated — 412 > 350 is true. Both sides true. The whole && is true. Asha leads.',
      'Now, the middle three. Bala’s tier is T — the left side is false, so the whole is already false. The km side is never even evaluated, and his 265 sits unread. Chetan (M) and Divya (T) fall the same way, their kilometres never consulted.',
      'Check Esha, the interesting case. Her tier is G — the left side is true — so the right side does run. And 301 > 350 is false. The whole && is false. She passed the gate and failed the fitness, and both sides were honestly evaluated.',
      'Hence the census: the whole condition is true for exactly one member — Asha. The right-hand test actually ran exactly twice, for Asha and for Esha. Three members of this roster never have their kilometres read at all.',
    ],
    answer: 'True for Asha alone — 1 of 5; the right-hand side runs exactly twice (Asha, Esha) and never at all for Bala, Chetan or Divya.',
  },
  {
    kind: 'table',
    caption: 'the short-circuit walk — who evaluates what, one member at a time',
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
    text: 'The || side of the census walks the same way, with the mirror rule: stop at the first true. The season-meeting invitation is the standing case — a member attends if they live in Pune or hold the guide tier. The condition evaluates city first, so any Pune member’s tier is never consulted. Walk it. Asha is Pune — the left side is true, and her tier is unread. Chetan is Pune — same. Bala is Nashik and tier T — false, false. Divya is Delhi and T — false, false. Esha is Delhi but tier G — the left side fails, and the right side saves her. The union: Asha, Chetan and Esha, 3 of 5. An unlabelled union would count Asha twice — once per test. The short-circuit, stopping at the first true, is exactly what makes the union honest.',
  },
  {
    kind: 'algorithm',
    title: 'the invitation test — the || census',
    lines: [
      { code: 'if (city.equals("Pune") || tier == \'G\') {', note: 'the honest string test on the left, the char test on the right — remember the == bridge' },
      { code: '    invite = name;', note: 'the union: Asha, Chetan, Esha — 3 of 5, no member counted twice' },
      { code: '}', note: 'the statement ends' },
    ],
    note: '|| stops at the first true. Asha is Pune, so her tier is never even asked — and the census counts her once.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA register: side effects on the un-evaluated side',
    text: 'The certification question-writers’ favourite short-circuit trick hides a side effect on the right-hand side. A method call that increments a counter. Or a comparison that would crash. The program’s output then depends on how many times the right side actually ran — and the short-circuit decides that. The defence is to walk the condition exactly as Illustration 2 did. List each member. Mark the left side’s value. Only then ask whether the right side ran at all. The AP exam leans on the same craft from the other side: given the condition, predict which evaluations happen. And the answer is always the pinned order. Left first. Right only if the left did not decide.',
  },
  {
    kind: 'para',
    text: 'The negation operator ! completes the craft. It comes with a readability law. Negating a condition is always legal: !(km >= 300) is true exactly for the members in training. But the direct comparison says the same thing without the negation — km < 300. And the direct form is easier to read and harder to mis-type. So here is the house rule: when a negated comparison has a direct twin, write the twin. **De Morgan’s law** lets you push negations through compound conditions — not (a and b) becomes (not a) or (not b). That is occasionally the honest way to simplify a condition. But the exam craft stays the same in every dress. Evaluate the left. Ask whether the right runs. Only then combine the values.',
  },
  {
    kind: 'para',
    text: 'One bridge closes the section. A boolean variable carries a condition. A condition powers a selection. And the same condition, asked again and again, powers the loop. That is the next census: four shapes of repetition. Each one is a boolean question asked many times. In three of the shapes, the question is asked before each pass. In the fourth, it is asked after each pass — and that changes everything.',
  },
  {
    kind: 'heading',
    text: 'The loop census: four ways to repeat',
  },
  {
    kind: 'para',
    text: 'A loop repeats a body while a condition holds. One full run of that body is called a **pass** — or an **iteration**, the word the exam boards prefer. The first shape is the **while** loop: while (condition) body, with the test at the top, before every pass including the first. The test’s position is the whole personality of the form. If the condition is false at the outset, the body runs zero times. And that is sometimes exactly right. The while also manages nothing for you. The **index variable**, if you use one, is initialised before the loop and updated inside the body, by hand. The fee-sum walk shows the three jobs separated in space.',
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
    text: 'The second shape moves the test to the bottom. That move changes the form’s guarantee. The **do-while** loop — do body while (condition); — runs the body first. Only then does it ask the question. And it repeats while the answer is true. Because the first pass happens before any test, the do-while guarantees the body runs at least once. Always. The club’s standing picture is the trek that starts before the weather check. The group sets out at dawn. It walks one segment. Only at the checkpoint does it read the sky. By then the segment is walked, whatever the sky says. Had the same dawn been checked at the top, a bad sky would have meant zero segments. The do-while walks one before it asks. So choose it exactly when the body must happen at least once — ask the user once, then re-ask while the answer is bad. And choose the while when zero passes is a legitimate outcome. One question, one walk — the whole difference is where the question sits.',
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
    text: 'The third shape gathers the while’s three jobs into one header. The classic **for** loop — for (init; test; update) body — runs the init once, before anything. It tests before every pass. And it runs the update after every pass. Read the header as three labelled slots, and the loop stops being mysterious. It is the while of the fee sum, with the bookkeeping gathered where the eye finds it. The fee sum in for dress traces to the identical 10,400 — the same five additions, the same accumulator. And the declared index has a bonus honesty. A variable declared in the header lives only inside the loop. So two consecutive loops may each declare their own i, without a word of complaint from the compiler.',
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
    caption: 'The loop census plate: the four loop shapes, side by side. The while tests at the top — the gate is checked before every pass, so the body may run zero times. The do-while runs its body before its bottom test — at least once, always. The classic for gathers init, test and update into one header — the counted walk. The for-each drops the index entirely and visits each of the five km values (412 · 265 · 388 · 154 · 301) once. Each panel shows its syntax shape, its flow glyph, and its one-line honesty below.',
    svg: jav22LoopsSvg(),
  },
  {
    kind: 'para',
    text: 'The fourth shape owns the walking, so you can own the visiting. The **for-each** loop — for (type v : array) body — walks every element of an array in order. It hands each one to the body as v. And there is no index anywhere. No init. No test. No update. No off-by-one to commit. It is the natural reader of the club’s columns, and the km walk is its census. The loop visits 412, then 265, then 388, then 154, then 301. Five passes, one value per pass, and not a counter in sight. Lesson 2.4 owns arrays whole, including the two-dimensional trips matrix this form cannot reach. The census here needs only the promise: when you have no index-work to do, the form without the index is the honest choice.',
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
    caption: 'the loop census — the four forms compared on their honest axes',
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
    text: 'Two statements interrupt a loop from inside. Both are exam favourites. The **break** statement exits the loop entirely — control lands on the first statement after the loop, mid-pass, no questions asked. The **continue** statement skips the rest of the current pass. In a while, it jumps straight back to the test. In a for, it jumps to the update slot first. A small difference, and it changes every trace. The club’s early find shows break at work. Walk the km column looking for the first member past the fitness line. The loop stops after one test, because Asha’s 412 is first. The guides count shows continue. Skip every member who is not a guide, and count the rest.',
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
    text: 'Inside a nest, an unlabelled break leaves only the innermost loop. Sometimes that is not enough. Java’s answer is the **labeled break**. Name an outer loop with an identifier and a colon. Then write break with that label, and you leave both loops at once. The club’s pair walk — every member against every trail, the walk section 5 traces — is the standing case. The moment some pair is impossible, say a storm has closed a trail for a member, the walk is over entirely. Not merely the inner pass. Chapter 1 priced the design bet behind this: goto is reserved in the grammar and never used. No jumps into blocks, ever. The labeled break is the one sanctioned door out of a nest. It can only jump forward, and only out — never in.',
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
    title: 'The infinite loop — and the floating-point test that feeds it',
    text: 'An **infinite loop** is a loop whose condition never turns false. The commonest cause is the smallest one: a forgotten update. Or an update that moves the wrong variable. The second cause is subtler, and lesson 2.1 pinned it: testing doubles with ==. A loop written for (double x = 0; x != 10; x += 0.1) may never end. Why? 0.1 has no exact binary representation — the arithmetic drifts, and x never equals 10 exactly. The binary honesty is pinned: 0.1 + 0.2 evaluates to 0.30000000000000004, not 0.3. So never test doubles with == in a loop condition. Count with ints. When you must walk with doubles, test with < or <= against a bound. And even then, expect the last step to be approximate.',
  },
  {
    kind: 'para',
    text: 'The census is counted. Four loop forms. Two interruption statements. One labeled escape. And every form walked on the club’s own numbers. What remains is to run the whole spine end to end. The fee ledger, traced variable by variable. The city census, which puts a selection inside a loop. The pair walk, which nests two loops into fifteen lines. And the two traps — off-by-one, and the crash after a correct sum — that an honest chapter has to price. Take a breath. You have now met every shape of repetition.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Short-circuit evaluation',
        def: 'The guarantee that && stops at its first false operand and || stops at its first true operand — the remaining side is never evaluated. In simple words: a promise to build guards on, not an optimisation to ignore.',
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

// ---------------------------------------------------------------------------
// seat 22 part part-jav22-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE FEE-SUM LOOP TABLE: the accumulator traced    */
/* pass by pass (0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400).        */
/* ------------------------------------------------------------------ */

function jav22TraceSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 328" role="img" aria-label="The fee-sum loop traced pass by pass. A start plate shows total at 0 before pass 1. Five columns follow, one per pass: pass 1 Asha adds 2,400, total 2,400; pass 2 Bala adds 1,800, total 4,200; pass 3 Chetan adds 2,000, total 6,200; pass 4 Divya adds 1,800, total 8,000; pass 5 Esha adds 2,400, total 10,400 — the last box highlighted in green. The invariant: after pass k, total holds the sum of the first k fees.">`)
  parts.push(`<defs><marker id="jav22feGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22feGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="440" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the fee-sum loop — one accumulator, five passes, five additions</text>`)
  parts.push(`<rect x="24" y="56" width="88" height="96" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="68" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">total</text>`)
  parts.push(`<text x="68" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">0</text>`)
  parts.push(`<text x="68" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the start</text>`)
  parts.push(`<line x1="112" y1="104" x2="126" y2="104" stroke="#64748b" stroke-width="2" marker-end="url(#jav22feGrey)"/>`)
  const passes: { x: number; n: string; m: string; fee: string; tot: string }[] = [
    { x: 128, n: 'pass 1', m: 'Asha', fee: '+ 2,400', tot: '2,400' },
    { x: 272, n: 'pass 2', m: 'Bala', fee: '+ 1,800', tot: '4,200' },
    { x: 416, n: 'pass 3', m: 'Chetan', fee: '+ 2,000', tot: '6,200' },
    { x: 560, n: 'pass 4', m: 'Divya', fee: '+ 1,800', tot: '8,000' },
    { x: 704, n: 'pass 5', m: 'Esha', fee: '+ 2,400', tot: '10,400' },
  ]
  for (let i = 0; i < passes.length; i++) {
    const p = passes[i]
    const cx = p.x + 66
    parts.push(`<text x="${cx}" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${p.n}</text>`)
    parts.push(`<text x="${cx}" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${p.m}</text>`)
    parts.push(`<rect x="${p.x}" y="88" width="132" height="28" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="107" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${p.fee}</text>`)
    parts.push(`<line x1="${cx}" y1="116" x2="${cx}" y2="132" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22feGrey)"/>`)
    const last = i === passes.length - 1
    parts.push(`<rect x="${p.x}" y="136" width="132" height="44" rx="6" fill="${last ? '#059669' : '#1e293b'}"/>`)
    parts.push(`<text x="${cx}" y="155" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">total after</text>`)
    parts.push(`<text x="${cx}" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">${p.tot}</text>`)
    if (i < passes.length - 1) {
      parts.push(`<line x1="${p.x + 132}" y1="158" x2="${p.x + 143}" y2="158" stroke="#059669" stroke-width="2" marker-end="url(#jav22feGreen)"/>`)
    }
  }
  parts.push(`<text x="440" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the invariant — after pass k, total holds the sum of the first k fees</text>`)
  parts.push(`<text x="440" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400</text>`)
  parts.push(`<text x="440" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">five passes, five additions, one variable — the loop leaves when the roster is exhausted</text>`)
  parts.push(`<text x="440" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the printed line: 10,400 — the fee ledger summed</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SHORT-CIRCUIT GATE: the && as a gate that   */
/* closes early; the right side runs only when the left is true.      */
/* ------------------------------------------------------------------ */

function jav22GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 330" role="img" aria-label="The and-gate on the guides census. Every member enters on a track from the left. Gate 1 asks tier equals G: Bala, Chetan and Divya fall here — their km test never runs. Gate 2 asks km greater than 350: Esha passed gate 1 but falls here, because 301 is not above 350. Only Asha passes both gates — 412 km — so the whole condition is true for exactly one member, and the right-hand test ran exactly twice.">`)
  parts.push(`<defs><marker id="jav22gaAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="jav22gaGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="430" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the &amp;&amp; gate — the right-hand side runs only when the left is true</text>`)
  parts.push(`<line x1="90" y1="120" x2="688" y2="120" stroke="#94a3b8" stroke-width="2" marker-end="url(#jav22gaGreen)"/>`)
  parts.push(`<text x="90" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">each member enters</text>`)
  parts.push(`<text x="395" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true — continue</text>`)
  parts.push(`<text x="648" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="250" y="86" width="16" height="68" fill="#2563eb"/>`)
  parts.push(`<text x="258" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#2563eb">gate 1 — tier == 'G' ?</text>`)
  parts.push(`<rect x="520" y="86" width="16" height="68" fill="#2563eb"/>`)
  parts.push(`<text x="528" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#2563eb">gate 2 — km &gt; 350 ?</text>`)
  parts.push(`<rect x="694" y="94" width="150" height="52" rx="8" fill="#059669"/>`)
  parts.push(`<text x="769" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the whole &amp;&amp; is true</text>`)
  parts.push(`<text x="769" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Asha · 412 km</text>`)
  parts.push(`<line x1="258" y1="154" x2="258" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#jav22gaAmber)"/>`)
  parts.push(`<text x="272" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">false</text>`)
  parts.push(`<line x1="528" y1="154" x2="528" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#jav22gaAmber)"/>`)
  parts.push(`<text x="542" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">false</text>`)
  parts.push(`<text x="258" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">fell at gate 1 — the whole is false</text>`)
  parts.push(`<text x="258" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Bala (T) · Chetan (M) · Divya (T)</text>`)
  parts.push(`<text x="258" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km test never runs for these three</text>`)
  parts.push(`<text x="528" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">passed gate 1, fell at gate 2</text>`)
  parts.push(`<text x="528" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Esha (G) · 301 km</text>`)
  parts.push(`<text x="528" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km test did run — 301 is not above 350</text>`)
  parts.push(`<text x="430" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the census: the right-hand side runs exactly twice — Asha and Esha; the whole is true exactly once — Asha</text>`)
  parts.push(`<text x="430" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">short-circuit honesty — &amp;&amp; stops at the first false; || stops at the first true</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE NESTED-LOOP GRID: 5 rows × 3 columns = 15    */
/* cells walked row-major.                                             */
/* ------------------------------------------------------------------ */

function jav22GridSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 424" role="img" aria-label="The nested pair walk as a grid: 5 member rows by 3 trail columns, 15 cells numbered in the order the nested loops print them — row-major. The highlighted cell is Bala times Rajgad, the 6th line: Asha’s 3 lines finish first, then Rajgad is Bala’s third trail, 3 plus 3 equals 6.">`)
  parts.push(`<text x="390" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the nested walk — 5 members × 3 trails = 15 lines, row-major</text>`)
  const members = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']
  const trails = ['Kalsubai', 'Harishchandragad', 'Rajgad']
  const colX = [120, 328, 536]
  const rowY = [62, 114, 166, 218, 270]
  for (let c = 0; c < 3; c++) {
    parts.push(`<text x="${colX[c] + 100}" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${trails[c]}</text>`)
  }
  for (let r = 0; r < 5; r++) {
    parts.push(`<text x="68" y="${rowY[r] + 27}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${members[r]}</text>`)
    for (let c = 0; c < 3; c++) {
      const n = 3 * r + c + 1
      const hot = r === 1 && c === 2
      if (hot) {
        parts.push(`<rect x="${colX[c]}" y="${rowY[r]}" width="200" height="44" rx="6" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="2"/>`)
      } else {
        parts.push(`<rect x="${colX[c]}" y="${rowY[r]}" width="200" height="44" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
      }
      parts.push(`<text x="${colX[c] + 100}" y="${rowY[r] + 19}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="${hot ? '#1e293b' : '#2563eb'}">${n}</text>`)
      parts.push(`<text x="${colX[c] + 100}" y="${rowY[r] + 37}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${members[r]} × ${trails[c]}</text>`)
    }
  }
  parts.push(`<text x="390" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the outer loop fixes the member (the row), the inner loop walks its 3 trails</text>`)
  parts.push(`<text x="390" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">5 rows × 3 columns = 15 lines — the inner body runs 15 times</text>`)
  parts.push(`<text x="390" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the highlighted cell is line 6 — Asha’s 3 lines finish first, then Rajgad is Bala’s 3rd: 3 + 3 = 6</text>`)
  parts.push(`<text x="390" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2D census preview — lesson 2.4 walks the trips matrix exactly this way</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'The worked spine: the census, end to end',
  },
  {
    kind: 'para',
    text: 'A census counted in pieces still has to run as one program. This section runs the club’s whole spine end to end. The fee ledger, traced variable by variable. The city census, which puts a selection inside a loop. And the pair walk, which nests two loops into fifteen printed lines. Each walk is small. But each is the full grammar of the lesson in motion. A loop carrying a condition. A selection inside a repetition. A repetition inside a repetition. The chapter’s standing rule applies with full force here: every number below is pinned, and every count can be checked by adding the arms. Ready? We will walk slowly, one program at a time.',
  },
  {
    kind: 'figure',
    caption: 'The fee-sum loop traced pass by pass. The accumulator total starts at 0 before the first pass. Each pass reads one fee — 2,400 · 1,800 · 2,000 · 1,800 · 2,400 — and the running total climbs 2,400 → 4,200 → 6,200 → 8,000 → 10,400, with the final box highlighted. The invariant holds at every pass boundary: after pass k, total carries the sum of the first k fees.',
    svg: jav22TraceSvg(),
  },
  {
    kind: 'para',
    text: 'The trace deserves one more reading, because it is the same walk in three costumes. The for-each version of the opening — traced in Illustration 1 — states the pattern once and lets the loop manage the walking. The while version of the loop census manages the index by hand, across three separate places. The for version gathers the same three jobs into one header. All three reach the identical 10,400 through the identical five additions. Why? The accumulator’s invariant belongs to the walk, not to the costume: after pass k, total holds the sum of the first k fees. So when an exam hands you a loop in any of the three dresses, here is the tool. The loop table — one row per pass, total before and after — is the trace that answers it.',
  },
  {
    kind: 'para',
    text: 'The city census is the spine’s next vertebra. It is the shape that runs every honest count in the book: a selection inside an iteration. For each member, ask which city. Then add one to that city’s counter. The condition carries the lesson’s bridge law — cities are strings, so the test is equals, never ==. And the chain carries the else-if law: exactly one arm per member. Walk it and count. Asha is Pune and Chetan is Pune — two. Divya is Delhi and Esha is Delhi — two. Bala is Nashik — one. Now check the census: the three counters sum to five, the roster’s size. That is the checkable law of any census.',
  },
  {
    kind: 'algorithm',
    title: 'the city census — selection inside iteration',
    lines: [
      { code: 'int pune = 0, delhi = 0, nashik = 0;', note: 'three counting accumulators — the census in three variables' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the counted walk over the roster — five passes, one per member' },
      { code: '    if (city[i].equals("Pune")) { pune++; }', note: 'the honest string test — equals, never == (the 2.1 bridge)' },
      { code: '    else if (city[i].equals("Delhi")) { delhi++; }', note: 'the chain — reached only when the first test failed' },
      { code: '    else { nashik++; }', note: 'the honest remainder — Bala alone' },
      { code: '}', note: 'the loop leaves: pune 2 · delhi 2 · nashik 1' },
    ],
    note: 'the census: Pune 2 (Asha, Chetan) · Delhi 2 (Divya, Esha) · Nashik 1 (Bala) — 2 + 2 + 1 = 5',
  },
  {
    kind: 'table',
    caption: 'the city census — the program’s output, as filed by the roster keeper',
    head: ['City', 'Members', 'Count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The pair walk nests one loop inside another. The census it produces is the chapter’s bridge to two dimensions. The club plans a season survey: every member rates every trail. So the program must print every member–trail pair. The outer loop fixes the member. The inner loop walks all three trails. The body prints one pair. The order is row-major — the inner loop runs to completion for each outer pass. And the count is the multiplication the census loves: 5 members × 3 trails = 15 pairs, 15 lines. The inner body runs 15 times while the outer runs 5. Lesson 2.4 walks the trips matrix — three trails by two years, the 23-trip census of chapter 1 — in exactly this shape. Here the walk is earned on names first.',
  },
  {
    kind: 'algorithm',
    title: 'the pair walk — two loops nested, fifteen lines',
    lines: [
      { code: 'String[] name = {"Asha", "Bala", "Chetan", "Divya", "Esha"};', note: 'the member column' },
      { code: 'String[] trail = {"Kalsubai", "Harishchandragad", "Rajgad"};', note: 'the trail column — the club’s three, carried from chapter 1' },
      { code: 'for (int m = 0; m < 5; m++) {', note: 'the outer loop picks the member — the row' },
      { code: '    for (int t = 0; t < 3; t++) {', note: 'the inner loop walks the trails — the columns' },
      { code: '        System.out.println(name[m] + " - " + trail[t]);', note: 'one pair per line — 15 lines in all' },
      { code: '    }', note: 'the inner loop closes — the outer advances' },
      { code: '}', note: '5 × 3 = 15 — the 2D census that lesson 2.4 walks on the trips matrix' },
    ],
    note: 'the inner loop runs to completion for EACH outer pass — 3 lines per member, row-major, the order the grid numbers show',
  },
  {
    kind: 'table',
    caption: 'the pair walk’s output — all 15 lines, in row-major order',
    head: ['Line', 'Pair', 'Line', 'Pair'],
    rows: [
      ['1', 'Asha — Kalsubai', '9', 'Chetan — Rajgad'],
      ['2', 'Asha — Harishchandragad', '10', 'Divya — Kalsubai'],
      ['3', 'Asha — Rajgad', '11', 'Divya — Harishchandragad'],
      ['4', 'Bala — Kalsubai', '12', 'Divya — Rajgad'],
      ['5', 'Bala — Harishchandragad', '13', 'Esha — Kalsubai'],
      ['6', 'Bala — Rajgad', '14', 'Esha — Harishchandragad'],
      ['7', 'Chetan — Kalsubai', '15', 'Esha — Rajgad'],
      ['8', 'Chetan — Harishchandragad', '—', '—'],
    ],
  },
  {
    kind: 'para',
    text: 'Every census must price its traps. The loop census owns two, and the exams never tire of either. The first is the **off-by-one**. A 5-slot ledger offers exactly the indices 0 through 4. A loop that lets the index reach 5 reads one slot past the end. Java does not guess at the sixth fee. It throws **ArrayIndexOutOfBoundsException** — the run-time honesty that polices the index law. And lesson 2.1’s two-worlds lecture is worth one more recitation here: the array knows its own length, and the honest loop asks it. The second trap is quieter. A semicolon placed immediately after a for header gives the loop an empty body. The header runs its full count doing nothing. Then the intended body executes exactly once, after the loop is over. The compiler accepts both traps. Only the reading catches them. So read slowly. That is the whole defence.',
  },
  {
    kind: 'algorithm',
    title: 'the off-by-one, priced — one character of difference',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, honest as ever' },
      { code: 'for (int i = 0; i <= 5; i++) {', note: 'THE TRAP: i <= 5 on a 5-slot ledger — the index runs one too far' },
      { code: '    total = total + fees[i];', note: 'passes 0 to 4 are honest — 10,400 is already reached; pass 5 reads fees[5]' },
      { code: '}', note: 'fees[5] throws ArrayIndexOutOfBoundsException — after the sum was already correct' },
    ],
    note: 'the fix is one character: i < 5 — or better, i < fees.length, the form lesson 2.4 owns',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The trap census: catch the off-by-one before the machine does',
    text: 'Walk the boundary by hand before you run the loop. Ask three tiny questions. What is the first index? What is the last index the test admits? Does the array offer that last one? On five slots, i < 5 admits 0 through 4 — honest. i <= 5 admits 0 through 5 — one too many. And the crash comes after the sum is already correct. That is the trap’s cruelty. The semicolon trap yields to the same discipline. Read the for header aloud, and ask what its body is. If the answer is "the empty statement", the brace you meant to open is being eaten by a semicolon. Both traps are invisible to the compiler and obvious on paper. That is why the exam boards love them.',
  },
  {
    kind: 'para',
    text: 'The spine closes. The club’s ledger can now do everything the season asked. It decides who guides (the switch), who trains (the ternary), and who leads (the short-circuit). It sums the fees (the loop, traced), counts the cities (the census), and prints the survey pairs (the nest). Next, lesson 2.3 takes the machine’s favourite material in hand: strings. The immutability law. equals against ==. The literal pool. substring and indexOf. And the builder that spares the loop its discarded temporaries. The door is already visible from here. Every loop this lesson printed used string concatenation inside a println. Lesson 2.3 will show exactly what that line costs, and how the builder makes the pair walk honest. You are ready for it.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP and OCA lens, recited for this seat',
    text: 'AP Computer Science A rides this seat as Unit 3 — Boolean expressions and if statements — and Unit 4 — iteration. That means the if/else chains, the compound conditions with their short-circuit, the while and for traces, and the 2D array walks that Unit 4 hands to this chapter’s lesson 2.4. The OCA register’s predict-the-output set lives on three constructions from this lesson. The loop with the off-by-one boundary. The switch with a missing break. And the compound condition whose right-hand side never runs. The standing craft is the same for all three. Draw the loop table — one row per pass, total before and after. List the case arms in order, and mark which breaks exist. Evaluate the left side, then ask whether the right side even runs. The census took the trouble to pin every one of those numbers. The exam simply asks you to walk them. And you have already walked every one of them in this lesson.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The clerk walks the threshold test if (age >= 30) over the roster ages 34 · 28 · 41 · 25 · 31. Which members does the if arm count? How many are they?',
        options: [
          'Asha (34), Chetan (41) and Esha (31) — 3 of 5.',
          'Asha (34) and Chetan (41) — 2 of 5, because the test reads age > 30 strictly and Esha’s 31 misses it.',
          'All five — every member is 25 or older, so every test is true.',
          'Chetan alone — 1 of 5, because only he is past 40.',
          'Bala (28) and Divya (25) — 2 of 5, because these are the members the condition claims.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned census: >= includes the boundary, so 34, 41 and 31 all pass. The if arm counts exactly 3 of 5. Option 1 misreads the operator. The test is >=, not >, so Esha’s 31 is included, not excluded. Option 2 changes the threshold. Being 25 or older is not being 30 or older; Bala and Divya fail the actual test. Option 3 swaps in a different census. Past 40 is the veteran band of the else-if ladder, not this condition — and Asha and Esha pass the threshold too. Option 4 counts the complement. Bala and Divya are the members the test rejects — the else arm’s population, not the if arm’s.',
      },
      {
        q: 'Bala’s km is 265. What does the line String status = (km >= 300) ? "fit" : "training"; place in status? And why?',
        options: [
          'It places "fit", because the ternary tests km > 0 and every walker is above 0.',
          'It places "training", because 265 >= 300 is false, and a false condition yields the ternary’s second arm.',
          'It places "fit", because the ternary rounds 265 up to 300 before comparing.',
          'It places neither — a ternary is a statement here, not an expression, so it cannot assign a value.',
          'The line does not compile, because a ternary must sit inside an else-if chain.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned pair: 265 fails the test, and the false arm "training" becomes the value — Bala is the pinned training member. Option 0 invents a different condition. The test is km >= 300, and only that test decides. Option 2 invents rounding. Comparisons never round, and 265 stays 35 short of the line. Option 3 confuses the forms. The ternary is the fifth selection form precisely because it IS an expression — it yields a value, and that is exactly why the assignment works. Option 4 inverts the truth. The ternary stands alone wherever an expression is legal, and it needs no else-if chain around it.',
      },
      {
        q: 'The compound condition tier == ’G’ && km > 350 is evaluated for Bala (tier T, km 265). What does Java actually do?',
        options: [
          'Both sides are evaluated, left then right, and the whole is false.',
          'Both sides are evaluated, and the whole is true, because 265 is greater than 0.',
          'The left side is true, so the right side is evaluated, and the whole is false.',
          'The comparison tier == ’G’ throws an error, because a char cannot be compared with ==.',
          'The left side is false, so the right side is never evaluated — the whole is false, and the 265 is never even read.',
        ],
        answer: 4,
        explain: 'Option 4 is the short-circuit guarantee: tier == ’G’ is false for Bala. So && stops at the first false, and the km side never runs — the pinned walk of the guides census. Option 0 gets the value but misses the mechanism. Both sides do NOT run. Evaluation stops at the left, which is the entire point the examiners test. Option 1 doubles the error by inventing a comparison with 0 that appears nowhere in the condition. Option 2 misstates the left side. Bala’s tier is T, not G, so the left is false and the right side has nothing to save. Option 3 invents a rule. char is a primitive that holds its value — code 84 against 71 — and == compares it honestly.',
      },
      {
        q: 'Which loop form guarantees that its body runs at least once? And why?',
        options: [
          'while — the test sits at the top and opens the gate for the body each time.',
          'for — the init slot runs before anything, and the body follows it.',
          'do-while — the test sits at the bottom, so the body has already run before any test is consulted.',
          'for-each — every array has at least one element, so there is always one pass.',
          'All four — every Java loop runs its body at least once by law.',
        ],
        answer: 2,
        explain: 'Option 2 is the body-first honesty: do runs the body, then while asks. One pass is guaranteed before the first question — the trek that starts before the weather check. Option 0 names the form whose honesty is the opposite. while tests first, so a false condition at the outset means zero passes. Option 1 confuses the init with the body. The init slot runs once, but the test still gates the body, which may run zero times. Option 3 invents a guarantee arrays do not make. An array can be empty, and a for-each over it runs zero passes. Option 4 contradicts the census: while, for and for-each can all run zero passes. Only do-while cannot.',
      },
      {
        q: 'The clerk traces the fee-sum loop over the ledger 2,400 · 1,800 · 2,000 · 1,800 · 2,400, starting the accumulator at 0. What is printed?',
        options: [
          '8,000 — the total after only four passes, the off-by-one walk that robs the last fee.',
          '10,000 — the rounded total, because the accumulator rounds to the nearest thousand.',
          '12,000 — five fees of 2,400 each.',
          '1,520 — the sum of the km column.',
          '10,400 — 2,400 + 1,800 + 2,000 + 1,800 + 2,400, the five passes of the loop table.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned sum: the accumulator absorbs all five fees in order — 2,400, then 4,200, then 6,200, then 8,000, then 10,400 — and the loop prints 10,400. Option 0 is the honest price of stopping one pass early. The first four fees sum to 8,000, robbing Esha — but the loop walks all five. Option 1 invents rounding. Integer addition is exact, and no accumulator rounds anything. Option 2 assumes an even ledger. Only Asha and Esha pay 2,400; the other three pay 1,800, 2,000 and 1,800. Option 3 reads the wrong column. 1,520 is the km column’s famous sum — the fee column is the one being walked here.',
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
            q: 'Write the threshold test that decides the senior cohort (age >= 30). Walk it over the roster ages 34 · 28 · 41 · 25 · 31. Then give the census: who is counted, who is not, and how many of each.',
            solution: [
              'Take the five pinned ages in roster order — Asha 34, Bala 28, Chetan 41, Divya 25, Esha 31 — with the condition a >= 30 asked once per member.',
              'So, Asha: 34 >= 30 is true — counted. Bala: 28 >= 30 is false — skipped.',
              'Now, Chetan: 41 >= 30 is true — counted. Divya: 25 >= 30 is false — skipped. Esha: 31 >= 30 is true, because >= includes the boundary — counted.',
              'Check the two arms against each other. The if arm holds Asha, Chetan and Esha — 3 of 5. The members the test rejects, Bala and Divya, are the else arm’s population — 2 of 5.',
              'Hence the census: 3 of 5 senior and 2 of 5 under thirty, and 3 + 2 = 5. Every member answers the question exactly once — the checkable law of a branch.',
            ],
            answer: 'The senior cohort: Asha (34), Chetan (41), Esha (31) — 3 of 5; under 30: Bala (28), Divya (25) — 2 of 5.',
          },
          {
            q: 'The clerk labels every member with String status = (km >= 300) ? "fit" : "training";. Walk the km column 412 · 265 · 388 · 154 · 301. Give each member’s label. Then give the census of the two labels.',
            solution: [
              'Take the condition first: km >= 300 — a boolean expression, so the ternary yields its first arm ("fit") when it is true and its second arm ("training") when it is false.',
              'So, Asha: 412 >= 300 is true — "fit". Bala: 265 >= 300 is false — "training", the pinned pair.',
              'Now, Chetan: 388 >= 300 is true — "fit". Divya: 154 >= 300 is false — "training".',
              'Check Esha, the boundary case: 301 >= 300 is true — "fit", by a single kilometre over the line.',
              'Hence the census: fit — Asha, Chetan, Esha (3 of 5); training — Bala, Divya (2 of 5); and 3 + 2 = 5. The ternary chose an arm for every member in one expression.',
            ],
            answer: 'Asha fit · Bala training · Chetan fit · Divya training · Esha fit — 3 fit, 2 training.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the compound condition tier == ’G’ && km > 350 over all five members. For each member, say whether the right-hand side is evaluated at all. Then give the census: how many members make the whole condition true, and how many times does the right-hand test actually run?',
            solution: [
              'Take the left side first, always: tier == ’G’ — a char comparison, honest for primitives — because && evaluates its left side before anything else can happen.',
              'So, Asha (G): the left side is true, so the right side RUNS — 412 > 350 is true, and the whole && is true.',
              'Now, Bala (T), Chetan (M) and Divya (T): the left side is false for each — the gate closes, the whole is already false, and their kilometres are never read: three members, zero right-hand evaluations.',
              'Check Esha (G): the left side is true, so the right side RUNS — 301 > 350 is false, and the whole is false: she passed the gate and failed the fitness.',
              'Hence the census: the whole is true for exactly one member — Asha — and the right-hand test ran exactly twice, for Asha and Esha, never at all for the other three.',
            ],
            answer: 'True for Asha alone (1 of 5); the right-hand side runs exactly twice — for Asha and Esha.',
            figures: [
              {
                caption: 'The && gate on the guides census: every member enters on the track; Bala, Chetan and Divya fall at gate 1 (tier is not G) and their km test never runs; Esha passes gate 1 but falls at gate 2 (301 is not above 350); only Asha (412) passes both gates.',
                svg: jav22GateSvg(),
              },
            ],
          },
          {
            q: 'The Rajgad walk comes in two dresses. The while version checks the sky before setting out. The do-while version sets out before checking. The dawn sky is already bad — the condition is false at the start. How many trail segments does each version walk? And what does the difference teach about the two forms?',
            solution: [
              'Take the two shapes honestly: the while tests at the top — the gate is checked before every pass including the first; the do-while runs the body first and tests at the bottom.',
              'So, the while version: the condition is false before the first pass, the gate never opens, and the body runs zero times — 0 segments walked.',
              'Now, the do-while version: the body runs BEFORE any test — the club sets out — so one segment is walked; only then does the bottom test see the bad sky and end the loop.',
              'Check the guarantee: the do-while’s minimum is one execution of the body, by construction — the pinned body-first honesty — while the while’s minimum is zero.',
              'Hence: while walks 0 segments, do-while walks exactly 1. And the lesson is the choice rule: use do-when the body must happen at least once (ask once, then re-ask), and while when zero passes is a legitimate outcome.',
            ],
            answer: 'The while walks 0 segments; the do-while walks exactly 1 — the test’s position decides, and that is each form’s guarantee.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The pair walk nests two classic for loops. The outer runs over the 5 members (Asha, Bala, Chetan, Divya, Esha). The inner runs over the 3 trails (Kalsubai, Harishchandragad, Rajgad). One line prints per pair. How many lines print, in what order, and which line number is Bala × Rajgad?',
            solution: [
              'Take the shape: for each member the inner loop walks all 3 trails before the outer loop advances — the row-major order, rows by members, columns by trails.',
              'So, the count: 5 members × 3 trails = 15 pairs = 15 lines — the inner body runs 15 times, the outer 5.',
              'Now, the order into Bala’s row: Asha’s three lines print first — Kalsubai (line 1), Harishchandragad (line 2), Rajgad (line 3) — then Bala × Kalsubai prints as line 4 and Bala × Harishchandragad as line 5.',
              'Check Bala × Rajgad: 3 lines complete Asha’s row, and Rajgad is Bala’s third trail — 3 + 3 = 6 — the 6th line printed.',
              'Hence: 15 lines in row-major order, and the highlighted pair sits at line 6. The same nested shape will carry lesson 2.4’s trips matrix, 3 trails by 2 years.',
            ],
            answer: '15 lines, row-major; Bala × Rajgad is line 6 — 3 + 3 = 6.',
            figures: [
              {
                caption: 'The nested walk as a grid: 5 member rows × 3 trail columns = 15 cells numbered in print order, row-major; the highlighted cell is Bala × Rajgad — line 6, because Asha’s 3 lines finish first and Rajgad is Bala’s 3rd trail.',
                svg: jav22GridSvg(),
              },
            ],
          },
          {
            q: 'A clerk sums the fee ledger with for (int i = 0; i <= 5; i++) { total = total + fees[i]; } over the 5-slot fee array (2,400 · 1,800 · 2,000 · 1,800 · 2,400), starting total at 0. What happens on the sixth pass? What is the honest fix? And what would the fixed loop print?',
            solution: [
              'Take the loop’s test honestly: i <= 5 lets the index reach 5 — but a 5-slot array offers exactly the indices 0 through 4, and index 5 is one past the end.',
              'So, the five honest passes run first: i = 0 through 4 read 2,400, 1,800, 2,000, 1,800, 2,400 — the total reaches 10,400 with all five fees absorbed.',
              'Now, the sixth pass: i = 5 still satisfies 5 <= 5, so the loop does not leave — it reads fees[5], and the array throws ArrayIndexOutOfBoundsException.',
              'Check the fix: stop at the last honest index — i < 5 — or, better, i < fees.length, the form that asks the array for its own size, which lesson 2.4 owns.',
              'Hence the fixed loop prints 10,400 — the pinned sum. And the trap’s price is now named: an off-by-one is not a wrong total, it is a crash that arrives after the total is already correct.',
            ],
            answer: 'The sixth pass reads fees[5] and throws ArrayIndexOutOfBoundsException; the fix is i < 5 (or i < fees.length); the fixed loop prints 10,400.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-jav23-a.ts
// ---------------------------------------------------------------------------

function jav23ChainSvg(): string {
  const stations = [
    { x: 70, w: 190, label: '.substring(0, 5)' },
    { x: 320, w: 190, label: '"Kalsu" + "bai"' },
    { x: 570, w: 200, label: '.toUpperCase()' },
  ]
  const outputs = [
    { x: 85, w: 160, label: 'Kalsu' },
    { x: 335, w: 160, label: 'Kalsubai' },
    { x: 585, w: 170, label: 'KALSUBAI' },
  ]
  const stationBoxes = stations
    .map(
      (s) =>
        `<rect x="${s.x}" y="190" width="${s.w}" height="38" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${s.x + s.w / 2}" y="213" text-anchor="middle" fill="#1e293b">${s.label}</text>`
    )
    .join('')
  const outputPlates = outputs
    .map(
      (o) =>
        `<rect x="${o.x}" y="280" width="${o.w}" height="36" rx="8" fill="#2563eb"/>` +
        `<text x="${o.x + o.w / 2}" y="303" text-anchor="middle" fill="#ffffff" font-size="14">${o.label}</text>`
    )
    .join('')
  const dropArrows = outputs
    .map(
      (o) =>
        `<line x1="${o.x + o.w / 2}" y1="230" x2="${o.x + o.w / 2}" y2="276" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>`
    )
    .join('')
  const flowArrows = [
    { x1: 260, x2: 316 },
    { x1: 510, x2: 566 },
  ]
    .map(
      (a) =>
        `<line x1="${a.x1}" y1="209" x2="${a.x2}" y2="209" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>`
    )
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 400" role="img" aria-label="The immutable chain: the original string Kalsubai passes through substring, concatenation and toUpperCase stations; each station returns a new string object; the original object never changes.">
  <defs>
    <marker id="jav23cArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="148" y="24" text-anchor="middle" fill="#64748b">the original object</text>
    <rect x="48" y="38" width="200" height="46" rx="8" fill="#1e293b"/>
    <text x="148" y="67" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <rect x="110" y="96" width="76" height="22" rx="6" fill="#d97706"/>
    <text x="148" y="112" text-anchor="middle" fill="#ffffff" font-size="12">immutable</text>
    <path d="M 238 88 C 290 130, 230 160, 180 186" fill="none" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>
    ${stationBoxes}
    ${flowArrows}
    ${dropArrows}
    ${outputPlates}
    <text x="415" y="334" text-anchor="middle" fill="#dc2626" font-size="12">same characters as the original — a different object</text>
    <line x1="60" y1="344" x2="790" y2="344" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="425" y="366" text-anchor="middle" fill="#64748b" font-size="12">each call returns a NEW String object — the original plate never changes</text>
  </g>
</svg>`
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson22: Lesson = {
  id: 'jav-selection-iteration-census',
  number: '2.2',
  title: 'Selection and Iteration: the Control-Flow Census',
  concepts: [
    'the selection census: if, if/else, the else-if ladder, switch (statement + arrow form), the ternary — the threshold walk age >= 30 giving Asha, Chetan, Esha (3 of 5)',
    'the boolean craft: && and || short-circuit (tier G && km > 350 → Asha only, Esha’s 301 fails the second test), ! negation, boolean variables carrying conditions honestly',
    'the loop census: while, do-while (the body-first honesty — runs at least once), the classic for (init/test/update as three slots), for-each (no index)',
    'break and continue; the labeled break named; the infinite-loop and off-by-one traps priced',
    'the worked spine: the fee-sum loop 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 traced variable by variable; the city census Pune 2 / Delhi 2 / Nashik 1; the nested 5 × 3 pair walk (15 lines)',
    'the switch fall-through trap in the old form and the default as the honest else',
  ],
  objectives: [
    'you can walk the roster through the age-30 branch and name both arms',
    'you can trace a fee-sum loop in a variable table, one pass at a time',
    'you can predict when the right side of && never runs',
    'you can choose the loop shape for the trek-before-weather check and the gate-checked climb',
    'you can read a nested loop and count its printed lines before running it',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

