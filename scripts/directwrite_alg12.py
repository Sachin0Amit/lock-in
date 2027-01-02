#!/usr/bin/env python3
"""Orchestrator direct-write for seat alg12 (three empty agent deaths).
Field-targeted ELI5 re-voice: each reader-facing string field is located by
its unique opening characters and replaced wholesale. Never-touch surfaces
(SVG bodies, comments, declarations, quiz options/answers, exercise answer
VALUE strings, table shapes, $math$, code lines) are not touched.
"""
import re
import sys

PATH = 'docs/research/eli5-alg-ch01-wip/part-eli5-alg12.ts'
content = open(PATH).read()

# (locator-prefix, new_value) — the field whose value starts with the locator
# is replaced. Locators are unique in this file.
REPL = [
# ---------- blocks12a ----------
("Lesson 1.1 asked what an algorithm owes",
 "The last lesson asked a big question. What does an algorithm owe you? The answer came in two halves. First, it must halt — on every input, with the correct output. Second, it must cost something worth paying. Lesson 1.1 priced that cost with its technology argument: a fast machine turns a hundred million steps into a tenth of a second, so the method you pick matters more than the machine you own. Are the two halves equal partners? No. A fast wrong answer is still a wrong answer. An algorithm that hangs on some inputs is a liability, not a tool. This lesson writes the receipt for the first half. That receipt is called the **proof**."),
("A proof is a demonstration that a claim follows",
 "Try a tiny game. A friend says: the sum of the first eight positive integers is 36. You check it — 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36. Done. Now a bigger claim: this sorting recipe works on every array, ever. You cannot check that with one try. You need a **proof**. A proof is a demonstration that a claim follows from facts you have agreed to accept. The claim may be small — the sum of the first eight positive integers is 36 — or large — insertion sort returns a sorted array on every input — but the receipt has the same slots every time. First, a precise statement of what is being proven: a vague claim cannot be proven, only felt. Second, a set of assumptions taken as true, which the argument may use freely. Third, a chain of reasoning that carries the assumptions to the statement, one justified step at a time. Fourth, a completion marker that tells the reader the demonstration is finished and the debt is paid."),
("Four parts, always: (1) a precise statement",
 "Four parts, always: (1) a precise statement of what is being proven; (2) a set of assumptions taken as true; (3) a chain of reasoning from the assumptions to the statement; and (4) the tombstone or QED marker that closes the argument. A proof is useful only when it is an honest, crisp argument — and correctness is a property that must be carefully demonstrated, because reasonable-looking algorithms can easily be incorrect. In five-year-old words: a proof is a receipt with four boxes. Box one: write exactly what you promise. Box two: list what you may borrow. Box three: show every little step from the borrowings to the promise. Box four: stamp it done."),
("The statement — the precise claim, written before",
 "The statement — the claim you must prove, written down first: what exactly is being proven, and over which inputs."),
("The assumptions — the facts taken as true: the problem",
 "The assumptions — the facts taken as true: the problem’s input rules and the meaning of each step."),
("The chain of reasoning — the sequence of small, justified",
 "The chain of reasoning — small, justified moves, one after another, carrying the assumptions to the statement."),
("The QED marker — the tombstone that declares",
 "The QED marker — the tombstone that says: the demonstration is complete, and the claim is discharged."),
("It is worth being equally clear about what a proof is not",
 "Now be equally clear about what a proof is NOT. A hundred passing tests are not a proof — the next input may be the one that breaks the method. A trace table, the audit tool of seat 1.5, records one run of one instance. A proof must cover every instance at once. Confident prose is not a proof either. An argument that cannot say which fact it used at each step is a hope, not a receipt. Lesson 1.1 made one honest exception explicit — an incorrect algorithm with a controlled error rate can still be useful, as the primality preview there conceded. But you must first KNOW that the algorithm is incorrect. Knowing is exactly what this lesson’s tools deliver."),
("The little square at the end of a proof is called",
 "The little square at the end of a proof is called the tombstone, and the initials QED stand for the Latin quod erat demonstrandum — ‘thus it is demonstrated’. Both mark the same quiet fact: the writer claims the chain of reasoning is complete, and the reader may now check every link of it, from assumption to statement. In five-year-old words: QED is the sticker at the bottom of the receipt. It says: I am done. Now you may check my work."),
("The anatomy of a proof — four slots on one receipt: the precise statement",
 "The anatomy of a proof — four slots on one receipt: the precise statement, the assumptions taken as true, the chain of reasoning that connects them, and the QED marker. Watch the insertion-sort claim of the next section fill each slot in turn."),
("Sorting is this book’s running example because",
 "Sorting is this book’s running example. Many programs sort things first, so the skill pays rent everywhere. The full sorting census belongs to chapter 4; here we need only its gentlest member. Insertion sort works the way a librarian shelves a cart of returns. The front of the shelf already holds a sorted run. Each new return is compared with the run from right to left. Larger titles slide one slot over. Then the return drops into its place. Our own witness array is the six-key shelf [47, 33, 91, 28, 55, 12]. The values being sorted are called keys. Every number printed in this lesson’s walk comes from this exact array."),
("Read the loop the way the machine does.",
 "Read the loop the way the machine does. The for header visits the keys $j = 2, 3, 4, 5, 6$ of our six-key array. At the top of each pass, A[1 .. j−1] is the sorted run. A[j .. 6] is the unsorted cart. The while loop compares the key with the run’s right end. Every larger element shifts one slot to the right, in place — no second array is ever needed. When the while stops — it met a run element no larger than the key, or the index ran off the run’s left edge — line 8 drops the key into the gap the shifts opened."),
("At the start of each iteration of the for loop, the subarray",
 "At the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order. The sentence carries two claims at once: the run holds exactly the original front elements — a permutation, nothing lost, nothing duplicated — and those elements are in sorted order. Prove that both claims survive every iteration, and correctness follows the moment the loop ends. In five-year-old words: at the top of every pass, the front of the shelf is a neatly sorted little row — the very same books that started there — and we prove it stays true after every single pass."),
("Why bother writing such a sentence at all?",
 "Why write such a sentence at all? Because a loop has no memory. It runs the same lines with different values. The program’s text alone cannot tell you what is true ‘so far’. The invariant is the honest answer — a property true at one fixed point of EVERY iteration, the top of the for loop. It is the bridge between testing and proving. A test run says: the run was sorted on Thursday’s input. The invariant, once proved, says: the run is sorted on every input, every day. The discipline for proving it has exactly three steps, and the GATE examination asks for them by name."),
("**Initialization — the invariant holds before the first iteration.**",
 "**Initialization — the invariant holds before the first iteration.** The first pass begins with $j = 2$, so the run A[1 .. 1] holds a single element, the original 47. A one-element array is sorted — trivially. There is no pair inside it that could be out of order. And it certainly consists of the original first element. So the invariant is true before the loop ever runs. This tiny step is the foundation of the whole argument. Skipping it is how incorrect proofs begin."),
("**Maintenance — each iteration preserves the invariant.**",
 "**Maintenance — each iteration preserves the invariant.** Suppose the invariant holds at the top of a pass: the front run is the original front elements, sorted. The pass lifts the key A[j]. The while loop slides every run element larger than the key one slot to the right. Those shifts move run elements within A[1 .. j] only — nothing is lost. When line 8 drops the key into the gap, the enlarged run A[1 .. j] is sorted: the key sits after every smaller element and before every larger one. Incrementing $j$ for the next pass restores the invariant’s exact wording."),
("**Termination — the loop ends, and the invariant becomes the claim.**",
 "**Termination — the loop ends, and the invariant becomes the claim.** The for header runs $j = 2$ to A.length, so when the loop ends, $j = n + 1$ — for our six keys, $j = 7$. Substitute $n + 1$ for $j$ in the invariant. It reads: the subarray A[1 .. n] consists of the elements originally in A[1 .. n], in sorted order. That subarray is the ENTIRE array. A fully sorted permutation of the input is exactly what the sorting problem asked for. The invariant plus the termination condition yields correctness. This is the step that turns a loop-time fact into an output-time guarantee."),
("A fully formal proof would state and prove a second invariant",
 "A fully formal proof would state and prove a second invariant for the while loop of lines 5–7 — something like: the elements above position i are the key’s larger run-mates, already shifted right, and everything below position i is untouched. At this stage the book argues that inner loop informally, but the honest bookkeeping is worth stating now. Each iteration of the while loop costs one comparison and one shift together. An insertion that stops in the interior of the run ends on one failing comparison with no shift. An insertion that runs off the left edge of the run adds no failing comparison at all. The census table below prices the whole walk with exactly this rule."),
("The engine that generated this lesson’s pins also counted",
 "The engine that generated this lesson’s pins also counted the walk’s costs, and the honest totals are 12 comparisons and 10 element shifts. The bookkeeping is worth learning by heart — it is the seed of chapter 2’s analysis. Each while-loop iteration costs one comparison and one shift together, and there were exactly 10 such iterations. Two insertions stopped in the interior of the run — the key 91 on its very first test, the key 55 on its second. Each interior stop ends on one failing comparison with no accompanying shift. Those two failing tests are the missing comparisons that bring the count to 12. The other three insertions — the keys 33, 28 and 12 — ran the index off the left edge and stopped on the edge itself, adding no failing comparison."),
("Two lessons ride this table.",
 "Two lessons ride this table. The first looks forward. Chapter 2 will grow such counted steps into full running-time analysis. Chapter 4 returns to this very algorithm with the whole sorting census. And the trace tables of seat 1.5 record exactly such per-pass numbers by hand — which is why that seat calls its audit trail the food of invariant proofs. The second lesson is structural. The argument that produced the table has a shape: a trivial start, a step that repeats with a justification, and a close that cashes the accumulation out. That shape is older than computers by centuries. It has a name. It is the subject of the next section."),
# ---------- blocks12b ----------
("Strip the labels off the three-step discipline",
 "Strip the labels off the three-step discipline and a very old shape appears. Initialization proved the invariant for the smallest case — the very first iteration. Maintenance proved that any one case implies the next. Termination observed that the loop stops, so the accumulated cases cover the whole computation. That is precisely mathematical induction on the iteration count. The basis case is initialization. The inductive step is maintenance. The loop bound is what stops the climbing. Once you see the identity, you can read every invariant proof as an induction proof wearing work clothes — and every induction proof as an invariant argument at rest."),
("Stated for a property P of the positive integers,",
 "Stated for a property P of the positive integers, induction asks exactly two things. First, the basis case: P holds at 1, or wherever the counting honestly starts. Second, the inductive step: for every $k$, if P holds at $k$, then P holds at $k + 1$. The ‘if’ clause is called the inductive hypothesis. You are granted it — you did not earn it. Your only job is to convert one rung into the next. Nobody proves the infinite directly. You prove the first rung and the shape of every hop. The infinite follows as a consequence."),
("The same closed form prices the worst-case scan",
 "The same closed form prices the worst-case scan of n items. An insertion key may have to compare its way down the entire sorted run before it. The run grows by one on every pass. So a worst-case insertion walk climbs exactly this staircase — one rung per key. Chapter 2 grows such counted steps into full asymptotic pricing. Chapter 3 meets the counting pattern again from the halving side of divide-and-conquer. Chapter 4 audits the complete sorting census with the walk of this lesson as its warm-up. Keep the staircase in mind as a reflex. Whenever a cost grows by 1, then 2, then 3, the closed form $n(n+1)/2$ is the receipt to reach for."),
("Recursion is induction turned inward —",
 "**Recursion** is induction turned inward — the same skeleton with the direction reversed. A recursive algorithm solves a large instance by calling itself on smaller instances of the same problem. It needs exactly two ingredients. Decomposition rules: they break a big case into strictly smaller cases. Basis cases: they are answered outright, because they are too small to decompose. The general condition shrinks the problem. The boundary condition stops the world from spinning for ever. An induction proof climbs UP from the small to the large. A recursive program climbs DOWN from the large to the small. Both stand on the same two legs. Understand either one, and you unlock the other."),
("Every recursive description you will meet in this book",
 "Every recursive description you will meet in this book — and in the Data Structures book that rides alongside it — carries its own smallest cases. The census is worth memorizing once:"),
("Miss a basis case and the decomposition rules",
 "Miss a basis case and the decomposition rules chase their own tail for ever. That violates the finiteness property of 1.1’s five-property census — a procedure that never halts is not an algorithm at all, only an ambition. This is why experienced designers write the basis cases FIRST, before the elegant recursion that consumes them. The stopping conditions are the load-bearing walls of the whole structure."),
("Boundary errors: an insertion-sort argument",
 "Boundary errors: an insertion-sort argument that boldly says ‘the key has a unique spot between two neighbours’ has quietly forgotten the single-element basis, where inserting a new minimum or maximum has no left or right neighbour at all — the edges need their own care. Cavalier extension claims: adding one more item to an instance can change the entire optimal solution, not merely extend it, so ‘the optimum for k items easily becomes the optimum for k + 1 items’ is a claim that must be proved, never assumed. Chapter 8 lives on exactly this cliff."),
("Induction proves that something is true everywhere.",
 "**Induction** proves that something is true everywhere. **Contradiction** proves that something is false somewhere, by assuming the opposite and wrecking it. The scheme has three moves. Move one: assume the hypothesis — the statement you actually want — is FALSE. Move two: derive consequences of that assumption. Move three: exhibit one consequence that is demonstrably false. The assumption cannot stand, so the hypothesis holds. Two conditions make a contradiction argument convincing: the final consequence must be clearly, ridiculously false — muddy outcomes persuade nobody — and it must genuinely follow from the assumption, not from some side remark smuggled in along the way."),
("The classic engine is Euclid’s proof",
 "The classic engine is Euclid’s proof that the primes are unbounded. A **prime** is an integer greater than 1 whose only factors are 1 and itself — 2, 3, 5, 7, 11, 13, and so on. Suppose, for contradiction, that the primes are bounded: there are exactly $m$ of them, completely listed as $p_1, p_2, \\ldots, p_m$. Build the integer N as the product of the entire list. N is divisible by every listed prime — that is how it was built. Now consider $N + 1$. Dividing $N + 1$ by any listed prime leaves remainder 1. Why? Its predecessor N already took that prime out exactly. So no prime on the list divides $N + 1$."),
("Here is where generations of students overreach.",
 "Here is where generations of students overreach. The careless sentence says: ‘so $N + 1$ is itself prime’ — nothing on the list divides it, so it must have no factors at all. The engine was built to audit exactly that sentence. The audit says: false in general. The integer $N + 1$ certainly has some prime factor — every integer greater than 1 does. And that factor cannot be on the list. Whether $N + 1$ itself is prime or composite depends on the example. The honest conclusion promises only: a prime factor outside the list. Our own six-prime list makes the lesson concrete enough to check by hand."),
("Both branches of the fork break the assumption.",
 "Both branches of the fork break the assumption. If $N + 1$ were prime, it would itself be a prime missing from the supposedly complete list. As things actually stand here, 30,031 = 59 × 509, and both factors are primes missing from the list. Either way the list was incomplete. The assumption that produced it is demolished. And the negation — the primes are unbounded — follows: contradiction, QED. Notice what the proof never needed: no bound on where the next prime hides, no search for it, no factorization of a general $N + 1$. Only the one-step observation that a remainder of 1 forbids division."),
# ---------- blocks12c ----------
("Proofs build correctness up; counterexamples",
 "Proofs build correctness up. Counterexamples knock pretenders down — and knocking is often faster. A **counterexample** is a single input instance on which the algorithm in question gives a demonstrably wrong answer. It is the best tool there is for proving an algorithm incorrect: no rational person defends a method after one has been exhibited. The craft pairs two properties. **Verifiability**: you must be able to compute what the pretender returns on your instance and display a better answer — the failure is checkable, not asserted. **Simplicity**: every detail that does not force the failure is stripped away. The witness has to sit in the reader’s head at a single glance."),
("Hunting counterexamples is a skill with named moves,",
 "Hunting counterexamples is a skill with named moves. The moves are worth rehearsing before you need them under examination pressure:"),
("Here is the pretender. A courier van",
 "Here is the pretender. A courier van leaves its depot, must visit five stops around a grid city and return home. The city charges Manhattan road distance — the blocks travelled east or west plus the blocks travelled north or south. That is what a vehicle can actually drive. The proposed rule sounds thrifty: always drive to the nearest unvisited stop. Our own map pins the depot T1 at (0, 0); the top row holds T2 at (8, 0) and T3 at (16, 0); the bottom row holds B1 at (4, 3), B2 at (12, 3) and B3 at (20, 3). Six stops in all — small enough to hold in the head, which is exactly the point."),
("Why does the plausible rule fail here, exactly?",
 "Why does the plausible rule fail here, exactly? Hop by hop, the zigzag feels thrifty: every diagonal costs 7 blocks, a bargain next to any 8-block run along a row. But five bargains in a row leave the van at the far corner B3. The city charges 23 blocks to come home — more than three diagonals’ worth of thrift. The optimal tour spends only two diagonals, at the two ends where the rows must be exchanged. In between it runs the cheap 8-block horizontal edges: sweep the top row, drop down once, sweep the bottom row home. Local thrift assembled a global disaster. No amount of per-hop prudence repairs it after the fact. That is the signature of a **greedy** pretender. It is why chapter 8 proves its honest greedy cousins with exchange arguments instead of trusting them."),
("The map also previews the modelling seat.",
 "The map also previews the modelling seat. Six stops from a fixed depot give $5! = 120$ orderings. The engine walked every one of them to certify the 46-block optimum. But the count of orderings grows violently with the number of stops, and at fifty stops no brute force will save you. Lesson 1.4 prices such answer spaces before any algorithm is chosen, and names this one the travelling-salesman problem. Its full census belongs to later books. The counterexample lesson survives the scale-up untouched. Whatever algorithm you eventually trust on such a map, you will want either a proof like this seat’s or a decisive witness like the 23-block return."),
("This seat earned four tools, each on our own pinned data.",
 "This seat earned four tools, each on our own pinned data. **Induction**: the staircase sum closed by basis plus step, $1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$. The **invariant**: insertion sort’s front run stayed sorted through every pass over [47, 33, 91, 28, 55, 12] and was cashed out at $j = n + 1$ into a fully sorted array — an honest census of 12 comparisons and 10 shifts. **Contradiction**: Euclid’s product-plus-one demolished the complete-list assumption, with the 30,031 = 59 × 509 audit policing the wording. The **counterexample**: the grid-city map broke the nearest-stop rule by 12 blocks — 58 against 46."),
("Every later chapter assumes you can wield all four.",
 "Every later chapter assumes you can wield all four. Chapter 2 grows counted steps into asymptotics — the 12-and-10 census becomes a whole pricing theory. Chapter 3’s divide-and-conquer algorithms are the decomposition rules of this lesson running in earnest, with the basis cases doing the stopping. Chapter 4 returns to this very walk with the full sorting census. Chapter 8 proves greedy algorithms correct with exchange arguments — the nearest-neighbour failure you just priced is exactly why that chapter refuses to trust thrift without proof. The Data Structures book proves its structure theorems with these same four tools. And the Theory of Computation book will turn contradiction loose on the limits of computation itself."),
("Keep the receipts. When you meet a new algorithm,",
 "Keep the receipts. When you meet a new algorithm, ask the four questions this lesson has taught you to ask. What exactly is claimed, over which inputs? What sentence is true at the top of every iteration? What would the opposite of correctness assume — and where does that assumption crack? And what is the smallest instance on which the plausible version fails? An algorithm you can defend with those four answers is an algorithm you own. And an algorithm you own is one you can safely hand to a machine."),
]

missed = []
for prefix, new in REPL:
    esc = re.escape(prefix[:48])
    pat = re.compile(r"((?:text|note|caption|q|explain|answer|title|def): ')" + esc)
    m = pat.search(content)
    if not m:
        pat2 = re.compile(r"(\n\s*')" + esc)
        m2 = pat2.search(content)
        if not m2:
            missed.append(prefix[:60])
            continue
        start = m2.end(1)  # value start: right after the opening quote
        end = content.index("'", start)
        content = content[:start] + new + content[end:]
        continue
    start = m.end(1)  # value start: right after the opening quote
    end = content.index("'", start)
    content = content[:start] + new + content[end:]

if missed:
    print('MISSED LOCATORS:')
    for m_ in missed:
        print('  ', m_)
    sys.exit(1)

open(PATH, 'w').write(content)
print(f'direct-write applied: {len(REPL)} fields re-voiced')
