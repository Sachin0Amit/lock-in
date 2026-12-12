import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE EXAM-CRAFT PLATE: the unit’s three          */
/* question shapes with their standing traps and strategies.           */
/* ------------------------------------------------------------------ */

function jav4RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk the chain rung by',
      s2: 'rung — never guess a line',
      t1: 'super order + the static counter',
      t2: 'dispatch via a parent variable',
      t3: 'the default method: 100 / 50'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: 'the override typo, no @Override',
      t2: 'the missing diamond override',
      t3: 'the raw type and its warning'
    },
    {
      title: 'Recognition trivia',
      s1: 'recite the census, then',
      s2: 'match the shape to its law',
      t1: 'override vs overload — signature',
      t2: 'PECS — extends reads, super writes',
      t3: 'sealed permits Guide, Trekker'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 216" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk the chain rung by rung, never guess a line; the standing traps are super order with the static counter, dispatch through a parent variable, and the default method’s 100 or 50. Find the bug — name the law each line relies on, then check it; the standing traps are the override typo without @Override, the missing diamond override, and the raw type with its warning. Recognition trivia — recite the census, then match the shape to its law; the standing traps are override versus overload on the signature, PECS extends reads and super writes, and the sealed permits list.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="158" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="168" font-size="12" fill="#d97706">${p.t2}</text>`
    s += `<text x="${x + 16}" y="184" font-size="12" fill="#d97706">${p.t3}</text>`
  })
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE PREDICT-THE-OUTPUT TRACE: the                */
/* constructor-order chain with the static counter walked to its        */
/* verdict — six printed lines, in order.                              */
/* ------------------------------------------------------------------ */

function jav4RTraceSvg(): string {
  const rows = [
    { moment: 'class load — the static block', ann: 'once per class', print: 'roster boot' },
    { moment: 'birth one — super(...) runs first', ann: 'count 0 → 1', print: 'Asha G' },
    { moment: 'birth one — the Guide body second', ann: 'after super returns', print: 'guide 1' },
    { moment: 'birth two — super(...) runs first', ann: 'count 1 → 2', print: 'Esha G' },
    { moment: 'birth two — the Guide body second', ann: 'after super returns', print: 'guide 2' },
    { moment: 'the final print — Member.count', ann: 'one shared counter', print: '2' }
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 1012 340" role="img" aria-label="The predict-the-output trace: the constructor-order chain with the static counter walked to its verdict. Class load runs the static block once per class, printing roster boot. Birth one: super(...) runs first, the counter climbs 0 to 1, printing Asha G; then the Guide body runs second, printing guide 1. Birth two: super(...) runs first again, the counter climbs 1 to 2, printing Esha G; the Guide body prints guide 2. The final print reads the one shared counter: 2. The law strip: the static rung runs once per class, super’s body runs to completion before the child’s, and one counter is shared by every object.">`)
  parts.push(`<defs><marker id="jav4RTraceArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  parts.push(`<text x="36" y="36" font-size="13" fill="#64748b">the constructor-order trace — six printed lines, walked to the verdict</text>`)
  parts.push(`<text x="36" y="58" font-size="12" fill="#94a3b8">the program’s moment</text>`)
  parts.push(`<text x="636" y="58" font-size="12" fill="#94a3b8">the printed line</text>`)
  rows.forEach((r, i) => {
    const y = 66 + i * 36
    parts.push(`<rect x="36" y="${y}" width="320" height="26" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="48" y="${y + 18}" font-size="12" fill="#1e293b">${r.moment}</text>`)
    parts.push(`<line x1="364" y1="${y + 13}" x2="500" y2="${y + 13}" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RTraceArr)"/>`)
    parts.push(`<text x="572" y="${y + 17}" font-size="12" fill="#64748b" text-anchor="middle">${r.ann}</text>`)
    parts.push(`<rect x="636" y="${y}" width="340" height="26" rx="5" fill="#1e293b" stroke="#1e293b" stroke-width="1.0"/>`)
    parts.push(`<text x="648" y="${y + 18}" font-size="12" fill="#ffffff">${r.print}</text>`)
  })
  parts.push(`<rect x="36" y="288" width="940" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="506" y="306" font-size="12" fill="#ffffff" text-anchor="middle">the static rung runs once per class — and super’s body runs to completion before the child’s</text>`)
  parts.push(`<text x="506" y="324" font-size="12" fill="#ffffff" text-anchor="middle">one counter, shared by every object — after the two guide births it reads 2</text>`)
  parts.push(`</g></svg>`)
  return parts.join('')
}

export const blocks4Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep — Chapter 5 on the Other Side',
  },
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 5 is “Exceptions, IO and Annotations”, and its first item is the checked/unchecked debate priced both ways — the ch.1 bet’s verdict. The bet, recited: chapter 1 claimed the compiler could be trusted with a promise, and every program would be checked before it ran. This unit kept cashing that bet — the override typo refused, the diamond refused, the wrong add refused, the surprise subclass refused at the sealed gate. Chapter 5 prices the same question for FAILURE: a checked exception is part of a method’s contract, and the compiler forces the choice — catch it or declare it — while an unchecked exception is left to the runtime, the programmer’s call. Both prices are paid daily, and the debate is honest precisely because neither side is free: the compiler’s enforcement buys safety at the cost of ceremony, and the runtime’s freedom buys brevity at the cost of surprise.',
  },
  {
    kind: 'para',
    text: 'The second item is try-with-resources — the constructor chain’s honesty applied to closing: a resource declares itself in the try header and closes itself however the block exits, the failure path included, so the resource’s close is as guaranteed as the parent’s constructor run. The third is the modern IO census — the stream and path layer that will carry the club’s ledgers, the records and shelves of this chapter gaining a persistence layer. And the fourth is the annotation wiring layer: the club has already used @Override to ask the compiler to verify an override and @FunctionalInterface to verify the one-abstract-method census — chapter 5 opens that whole layer and lets the club write its own wiring. Three items pinned, with the IO census as the chapter’s middle name — and every one of them grows from a root this unit planted.',
  },
  {
    kind: 'para',
    text: 'Crossing the doorstep has an order, and the week plan’s fifth day already sketches it. Read the debate first — the checked/unchecked question priced both ways — because it is the chapter’s spine and the ch.1 bet’s verdict, and every later item answers to it. Then read the wiring layer, the annotations — @Override and @FunctionalInterface will be waiting there, old friends promoted from tricks to a system. Then the modern IO census, the streams and paths that carry the ledgers. And read try-with-resources last, because it reads best once the chain’s honesty is fresh: a birth, a work block, and a close that always happens — the constructor’s promise, kept against failure too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The type machinery is closed',
    text: 'Unit 4 answered the question chapter 1 asked: how do types relate? One bloodline (extends, the chain), many contracts (implements, the interfaces), and compiler-checked type parameters the runtime honestly forgets. Chapter 5 does not add a new relation — it asks what happens when things FAIL: which failures the compiler may force you to face, and which stay runtime surprises. The primitives never moved, the roster never changed — only the machinery around them grew.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in eight lines — a taste of chapter 5',
    lines: [
      { code: 'void renew(Member m) throws IOException {', note: 'Door one: DECLARE — the checked failure named in the signature, and the compiler satisfied that a caller will face it.' },
      { code: '  try {', note: 'The guarded block opens.' },
      { code: '    club.save(m);', note: 'The club’s own save — it declares the checked failure, so every caller must choose a door.' },
      { code: '  } catch (IOException e) {', note: 'Door two: CATCH — the failure met at the site instead.' },
      { code: '    System.err.println("renewal failed: " + e.getMessage());', note: 'The honest report — the failure priced, not swallowed.' },
      { code: '  }', note: 'The catch closes; with the failure met, the throws clause could even be dropped — one door is enough.' },
      { code: '}', note: 'The method closes — and chapter 5 adds the third form: try-with-resources, where the resource closes itself.' },
    ],
    note: 'This is the shape of the debate: the checked failure is part of the contract the way MAX_SEATS is part of the contract — declared, and enforced at compile time. Whether that enforcement is a fair price is the debate chapter 5 runs both ways, and the club’s rosters, files and annotations wait behind it.',
  },
  {
    kind: 'table',
    caption: 'The doorstep census — chapter 5’s items, each matched to the unit root it grows from.',
    head: ['The ch.5 item', 'What it asks', 'The unit root it grows from'],
    rows: [
      ['the checked/unchecked debate, priced both ways', 'which failures the compiler may force you to handle — catch it, or declare it', 'the compiler’s refusals this unit kept meeting: the typo, the diamond, the wrong add, the unlisted subclass'],
      ['try-with-resources', 'a resource that closes itself however the block exits', 'the constructor chain’s honesty — birth, work, and a close that always happens'],
      ['the modern IO census', 'the stream and path layer that will carry the club’s ledgers', 'the record carriers and the parameterized shelves that hold them'],
      ['the annotation wiring layer', 'annotations that ask the compiler to verify a claim', '@Override and @FunctionalInterface, already met — the layer formalized'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — three stations on one trail with their laws and witnesses, redrawn from memory on day 4.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output — this unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — the override typo without @Override, the missing diamond override, the raw type — and asks for the name and the repair.' },
      { term: 'recognition trivia', def: 'The exam shape that asks you to classify a given line — override versus overload on the signature, extends versus super on the direction — from a recited census.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — chapter 5’s census: the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.' },
    ],
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time — the chain, the contracts, the type parameters — and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues into chapter 5.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club constructs both of its guides — Asha and Esha, the 2 of 5 — through the Guide door, and each Guide overrides annualFee() with the tier’s 20 percent discount. What is the honest report of the two calls and their sum?',
        options: [
          'Each override returns 2,400 × 0.8 = 1,920, and the two discounted fees together sum to 3,840.',
          'Each guide still pays the parent’s 2,400, because super(...) ran first — the sum is 4,800.',
          'The discount applies once, to whichever guide was constructed first, so the sum is 2,400 + 1,920 = 4,320.',
          'Each override returns 1,920, but the sum is 1,920, because both guides share one fee field on the class.',
          'Asha’s override returns 1,920 while Esha’s returns 2,400, because Esha logged fewer kilometres — the sum is 4,320.',
        ],
        answer: 0,
        explain: 'The pinned arithmetic: the override re-prices each guide’s OWN fee — 2,400 × 0.8 = 1,920 — and the discount sum for the two guides is 1,920 + 1,920 = 3,840, which is option 0. Option 1 confuses construction order with pricing: super(...) first sets the parent fields, but the call runs the Guide override — the override is the whole point. Option 2 invents a one-time discount: the override is a method, and it runs on every guide object, on every call. Option 3 invents a class-level fee — fees are instance fields, one per object, which is the ch.3 blueprint law. Option 4 invents a kilometres condition — the discount is the tier’s 20 percent and nothing else; km never enters the override.',
      },
      {
        q: 'The club’s Refundable interface offers the default refundPercent: it returns 100 when the cancellation comes more than seven days before the trek, and 50 otherwise. Three members cancel — one 8 days before, one exactly 7 days before, one 3 days before. What are the three verdicts?',
        options: [
          '100, 100, 50 — the boundary day itself clears the window, so a cancellation seven days out earns the full refund.',
          '50, 50, 100 — the test runs inverted: the later you cancel, the more you are refunded, so three days out earns the full refund.',
          '100, 50, 50 — eight days clears the seven-day window; exactly seven does not, because seven is not more than seven; three does not either.',
          '50, 50, 50 — a default method’s body never runs until a class overrides it, and half is the placeholder verdict until then.',
          '100, 100, 100 — the club’s hierarchy overrides the default to refund in full everywhere, so the window never mattered.',
        ],
        answer: 2,
        explain: 'The pinned verdicts are refundPercent(8) = 100 and refundPercent(3) = 50, and the boundary day is one step from the pin: the window is MORE than seven days, so 7 > 7 is false and day seven answers 50 — option 2 is the honest report. Option 0 treats the boundary as inclusive, the strict inequality’s classic trap. Option 1 inverts the policy’s direction — later cancellations earn less, not more. Option 3 kills the default body, which is exactly backwards: the body runs for every implementor that does not override it, the Java 8 evolution win itself. Option 4 invents an override the question never stated — a default needs no override to run.',
      },
      {
        q: 'The club builds its two shelves — an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members — and each shelf is asked, at runtime, for its class. What is the honest report, and where did each shelf’s type safety live?',
        options: [
          'The two runtime classes differ — the trail shelf remembers Trail and the member shelf remembers Member, because the JVM keeps the type argument as long as the list lives.',
          'Both print java.lang.Object — erasure collapses the class itself down to the bound, and an unbounded shelf erases its whole class to Object.',
          'Both print java.util.ArrayList, and the safety lived in the JVM, which refuses the wrong add at the door with a runtime exception.',
          'Both print java.util.ArrayList of Object — the erased parameter survives inside the class name, printed after it in angle brackets.',
          'Both print java.util.ArrayList — the type argument is erased — and the safety lived entirely in the compiler, which checked every add and inserted the casts; the JVM forgets the parameter and carries Object.',
        ],
        answer: 4,
        explain: 'The erasure verdict is pinned: at runtime both shelves print the same class, java.util.ArrayList, and the two-sided honesty assigns the work — the COMPILER adds the checks and inserts the casts, while the JVM forgets the parameter — which is option 4. Option 0 claims the runtime keeps the type argument, the exact opposite of the verdict. Option 1 erases too much: the list’s CLASS survives, and it is the element parameter that drops to Object. Option 2 moves the safety to the JVM — but a wrong add on a parameterized shelf never even compiles, so the runtime never gets the chance to refuse it. Option 3 invents a printed parameter — the runtime class name carries no type argument after it.',
      },
      {
        q: 'The club walks its dispatch verdict: a Member variable m holds a newly constructed Guide — the pinned Asha walk — and the Guide class overrides annualFee() at the tier’s 20 percent discount. What does the annualFee call through m return, and why?',
        options: [
          '2,400 — the variable’s declared type, Member, decides which method body answers the call.',
          '1,920 — dynamic dispatch consults the actual object on the heap: it is a Guide, so the Guide override answers, whatever the variable’s declared type.',
          '3,840 — one call through one Member variable prices both guides at once, because the override belongs to the class, not to any object.',
          'The call does not compile — a Member variable cannot name a method body that belongs to the Guide subclass.',
          '2,400, with a compiler warning — the parent body runs through the parent variable, and the override is consulted only after an explicit cast to Guide.',
        ],
        answer: 1,
        explain: 'The dispatch verdict is pinned: a Member variable holding a Guide answers the annualFee call with 1,920 — the Guide override — because dynamic dispatch consults the ACTUAL object, never the variable’s declared type; that is option 1. Option 0 hands the decision to the declared type, the trap the verdict exists to refute. Option 2 prices both guides through one call — the override runs on ONE object, and the discount sum 3,840 needs two calls. Option 3 invents a compile error: annualFee is declared in the parent, so the call through a Member variable compiles exactly as written — it would fail only for a Guide-only member such as a leadCount accessor. Option 4 inverts the override rule: no cast is needed for a parent-declared method, and no such warning exists.',
      },
      {
        q: 'This review closes the unit at a doorstep. Which census names chapter 5’s items — what waits on the other side of the trail?',
        options: [
          'Collections in full — the List of Trail handed over to a broader census of maps, sets and the collections framework.',
          'Exceptions, IO and Annotations — but only the checked half: the unchecked debate was settled for good before this book began.',
          'Lambda expressions and inner classes — the functional census extended from one abstract method into behavior carried as data.',
          'Concurrency — the shared static counter made parallel, with threads walking the roster at once.',
          'Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
        ],
        answer: 4,
        explain: 'The doorstep census is pinned: chapter 5 is “Exceptions, IO and Annotations”, and its items are the checked/unchecked debate priced both ways, try-with-resources, the modern IO census and the annotation wiring layer — option 4. Option 0 names chapter 6’s ground — the collections that receive this unit’s generics — a real door, but the second one down the trail. Option 2 names the functional-census extensions, which this unit’s interfaces opened but which are not this doorstep’s census. Option 3 invents a concurrency chapter the book has not announced. Option 1 keeps the title but erases the debate — pricing the checked half while deleting the unchecked half is exactly the one-sided reading chapter 5 exists to refuse.',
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
            q: 'The club constructs its two guides through the Guide door. Recite the pinned chain walk for Asha — the call taking name Asha, age 34, city Pune, fee 2,400 and km 412 — naming what super receives, what the Guide body adds, and the order the two bodies run.',
            solution: [
              'Take the door as the census reads it: the Guide constructor takes the five facts — name Asha, age 34, city Pune, fee 2,400, km 412 — and its FIRST move is the handoff up the bloodline.',
              'So, super receives all six parent facts with the tier letter inserted by the door itself: name Asha, age 34, city Pune, tier letter G, fee 2,400 and km 412 — the parent fields are set before anything else happens.',
              'Now, the parent body finishes first — the ch.3 ladder walked inside the parent — and only then does the Guide body run, adding its own field: leadCount 3.',
              'Check the order against the law: super first, child second — the parent’s fields are set before the child body runs, which is exactly why the child body can rely on them.',
              'Hence the chain in one breath: the Guide door hands five facts up, super inserts the letter G and sets the six parent fields, and the Guide body then adds leadCount 3 — the pinned walk.',
            ],
            answer: 'super first — the six parent facts, tier G included — then the Guide body adds leadCount 3.',
          },
          {
            q: 'Name the club’s two interfaces and the promise each carries, state the implicit modifiers every interface field carries, and give the club’s own witness constant.',
            solution: [
              'Take the census: the club wrote TWO contracts — Permitted and Refundable.',
              'So, Permitted carries the leadership promise — the single abstract method canLead(), returning a boolean — and Refundable carries the refund policy as a default method.',
              'Now, the constant law: interface fields are implicitly public static final — a contract can describe promises but never carry state, so what looks like a field is a constant.',
              'Check the witness: the club’s MAX_SEATS = 24, declared in the contract, is public static final whether or not the words are written.',
              'Hence two interfaces — one abstract promise, one default policy — and every field a constant: MAX_SEATS 24 the pinned witness.',
            ],
            answer: 'Permitted — canLead(); Refundable — the refund policy with its default; fields implicitly public static final — MAX_SEATS = 24.',
          },
          {
            q: 'The club builds an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members. State what the compiler knows about each, what happens when a Member is added to the trail shelf, and what each shelf prints when asked at runtime for its class.',
            solution: [
              'Take the two shelves as the compiler sees them: one carries Trail objects — 3 of them, Kalsubai, Harishchandragad and Rajgad — and the other carries Member objects, all 5 of the roster.',
              'So, the compiler knows the difference, and the wrong add never compiles: adding a Member to the trail shelf is refused at the line, the error naming the type.',
              'Now, the runtime question: asked for its class, EACH shelf answers java.util.ArrayList — the type argument is erased, and the JVM never sees the Trail-ness or the Member-ness.',
              'Check the two-sided honesty: the COMPILER added the checks and inserts the cast at each read boundary; the JVM forgot the parameter — the erased class carries Object.',
              'Hence the census: two distinct types at compile time, one erased class at runtime — java.util.ArrayList both — and the safety lived entirely in the compiler.',
            ],
            answer: 'The compiler knows Trail from Member; the wrong add is a compile-time refusal; both shelves print java.util.ArrayList at runtime.',
          },
          {
            q: 'Both guides renew through the overridden annualFee. State the discount, the fee each guide pays, and the discount sum for the two — then say what the same call returns for Bala, an ordinary trekker, through a Member variable.',
            solution: [
              'Take the override: the Guide re-prices the parent contract at a 20 percent discount — the tier’s privilege.',
              'So, each guide’s parent fee is 2,400 — the tier-G roster price — and the discount computes 2,400 × 0.8 = 1,920 for each, Asha and Esha both.',
              'Now, the sum: 1,920 + 1,920 = 3,840 — the pinned discount census for the club’s two guides.',
              'Check Bala: he is an ordinary trekker — no Guide override applies to his object — so through a Member variable his annualFee answers the parent’s body, his own fee of 1,800.',
              'Hence the dispatch census in one line: guides at 1,920 each for the sum 3,840, the trekker at his roster fee — Bala 1,800 — the actual object deciding every call.',
            ],
            answer: '20 percent off: 1,920 each, sum 3,840 — while Bala’s call answers 1,800, the trekker fee.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The diamond: a class implements two interfaces that BOTH offer a default refundPercent. State what the compiler refuses, why, and the two honest resolutions — then price the resolved policy at 8 days and at 3 days.',
            solution: [
              'Take the shape: two interfaces, both carrying a default refundPercent — the implementing class sits at the bottom vertex of a diamond, inheriting two bodies for one signature.',
              'So, the compiler refuses the ambiguity outright: the class MUST override the method itself, or the program does not compile — a diamond of defaults is never resolved silently.',
              'Now, resolution one: the class writes its own body, picking whichever policy it wants — the class decides.',
              'Check resolution two: the class delegates to one parent explicitly — Refundable.super.refundPercent — naming the interface whose default it wants.',
              'Hence the pricing on the club’s policy either way: at 8 days the verdict is 100 — the full refund — and at 3 days it is 50 — the half: the pinned windows ride through the resolution unchanged.',
            ],
            answer: 'The compiler refuses the ambiguity — the class must override, either picking a body or delegating through the interface’s own name; the policy answers 100 at 8 days, 50 at 3.',
          },
          {
            q: 'A trainee shelves trails the 2004 way — List raw = new ArrayList(); — and adds a trail and, by accident, a member. State what the compiler says, what each add does, and what every read now needs — then name the repair.',
            solution: [
              'Take the declaration as the compiler sees it: the raw form uses the pre-generics spelling, so the shelf carries Object and the compiler has lost the Trail story.',
              'So, the compiler speaks a WARNING, not an error — the raw form compiles, flagged: the pre-generics 2004 form kept alive for the old world’s code.',
              'Now, every add is accepted: the trail goes in, and the accidental member goes in too — the door is unguarded, because there is no type argument to check against.',
              'Check every read: the erased get returns Object, so each read needs a hand-written cast — and the member-shaped element surfaces its ClassCastException only when THAT element is read, far from the crime.',
              'Hence the repair: the parameterized form — a List of Trail — which hands the whole burden back to the compiler: the wrong add refused at the line, the reads cast-free.',
            ],
            answer: 'Compiles with a warning; every add accepted; every read needs a cast — repair: the parameterized List of Trail.',
          },
          {
            q: 'The abstract Trip census: state what abstract class Trip declares, what each subclass computes, and the census total — then say why Trip itself can never be born.',
            solution: [
              'Take the declaration: abstract class Trip declares an abstract cost — a shape without a body — alongside whatever state every trip shares.',
              'So, DayTrip fills the shape with fee × seats: the Kalsubai day trip computes 500 × 12 = 6,000.',
              'Now, Expedition fills it with fee × seats plus the 2,500 base: the Harishchandragad expedition computes 450 × 10 + 2,500 = 7,000.',
              'Check the census: 6,000 + 7,000 = 13,000 — the two trips the unit priced.',
              'Hence why Trip cannot be born: abstract means shape without body — instantiation is refused at the door, and only the filled children, DayTrip and Expedition, exist.',
            ],
            answer: 'The abstract cost; DayTrip 500 × 12 = 6,000; Expedition 450 × 10 + 2,500 = 7,000; the census 13,000; Trip itself refuses instantiation.',
          },
          {
            q: 'The functional and sealed censuses together. What makes an interface functional, what does the verifying annotation do, and what are the standing examples — then what does the sealed gate refuse, and when?',
            solution: [
              'Take the functional census first: an interface is functional when it carries exactly ONE abstract method — one promise, ready to be carried as behavior.',
              'So, the standing examples are Runnable, Comparator and the club’s own Permitted — each one abstract method and no more.',
              'Now, the verifying annotation: @FunctionalInterface asks the compiler to check the census — a second abstract method becomes a compile error, caught rather than discovered.',
              'Check the sealed gate: sealed interface Permitted permits Guide, Trekker — the subtypes enumerated at the declaration, Java 17’s census of subtypes.',
              'Hence what it refuses, and when: any implementor outside the permits list — the surprise subclass is a COMPILE-time error, never a runtime surprise.',
            ],
            answer: 'Functional: exactly one abstract method — Runnable, Comparator, Permitted — verified by @FunctionalInterface. Sealed: permits Guide, Trekker; the unlisted subclass is a compile-time refusal.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk: a Member class declares a static block that prints roster boot, a static counter at 0, and a constructor that increments the counter and prints the member’s name and tier; a Guide subclass calls super first and then prints guide followed by the counter; the main method constructs the two guides — Asha and Esha, the pinned facts — and then prints the counter. Write every printed line in order.',
            solution: [
              'Take the static rung first: the class loads before any birth, so the static block prints roster boot — once, and never again.',
              'So, birth one walks the parent’s body first: super(...) runs to completion, the counter climbs 0 → 1, and the parent prints Asha G.',
              'Now, the Guide body runs second — only after super has returned — so the counter already includes this birth: it prints guide 1.',
              'Check birth two on the same rails: the static block does NOT run again — once per class — the counter climbs 1 → 2, and the lines are Esha G, then guide 2.',
              'Now, the final print: the counter is class-level and shared, so it prints 2.',
              'Hence six lines in order: roster boot, Asha G, guide 1, Esha G, guide 2, 2 — the chain order and the shared counter audited in one program, walked below.',
            ],
            answer: 'roster boot · Asha G · guide 1 · Esha G · guide 2 · 2 — six lines, every number pinned.',
            figures: [
              {
                caption: 'The predict-the-output trace: the constructor-order chain with the static counter walked to its verdict — class load printing roster boot once; each birth running super’s body first (Asha G, Esha G) and the Guide body second (guide 1, guide 2); the final print reading the one shared counter, 2.',
                svg: jav4RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit: a Guide override whose name is mistyped — annualfee with a lowercase f — and written without @Override; a class implementing two interfaces that both default refundPercent, overriding neither; a raw shelf of trails. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the typo first: the mistyped name does not match the parent’s signature, so it is NOT an override — it is a silent new method.',
              'So, the symptom: without @Override the compiler says nothing, and the dispatch verdict breaks — a Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920.',
              'Now, the repair: add @Override, and the typo becomes a compile error — the annotation asks the compiler to verify, and verification is exactly what the typo survived.',
              'Check the diamond bug: two defaults for one signature and no override — the compiler refuses the ambiguity outright, so nothing runs; the repair is the class overriding refundPercent, picking a body or delegating through the interface’s own name.',
              'Now, the raw bug: the 2004 form compiles with a warning, accepts every add, and needs a hand-written cast on every read — the ClassCastException deferred to the read; the repair is the parameterized List of Trail.',
              'Hence three bugs, three repairs: @Override to verify the override; the override — or the delegation — to resolve the diamond; the type argument to re-arm the compiler.',
            ],
            answer: 'The typo: a silent new method, dispatch answers 2,400 — repair @Override. The diamond: refused at compile — repair the override or the delegation. The raw type: warning, unguarded adds, cast reads — repair the parameterized form.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it — then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-output, find-the-bug and recognition trivia — the plate below carries all three.',
              'So, predict-the-output is won by walking every line: the standing traps are the constructor order with super and a static counter (roster boot once, then Asha G, guide 1, Esha G, guide 2, then 2), the dispatch through a parent variable (1,920, not 2,400), and the default method’s verdict (100 at eight days, 50 at three).',
              'Now, find-the-bug is won by naming the law each line relies on and then checking it: this unit’s plants are the override typo without @Override, the missing diamond override, and the raw type with its warning.',
              'Check recognition trivia, won by reciting the census and then matching: override versus overload turns on the signature — the same signature re-prices, a different one adds a door — and PECS turns on direction — extends reads, super writes.',
              'Hence the audit: three shapes, three strategies — walk every line; name the law; recite then match — every trap pinned to a number the unit already printed.',
            ],
            answer: 'Predict: walk every line · find-the-bug: name the law · trivia: recite then match — witnessed by the counter 2, the dispatch 1,920, and the refunds 100 and 50.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk the chain rung by rung), find the bug (name the law each line relies on), and recognition trivia (recite the census, then match) — each with this unit’s standing traps.',
                svg: jav4RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 5’s census, match each item to a unit root it grows from, and trace the shape of the first item on one club example.',
            solution: [
              'Take the census as pinned: chapter 5 is Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
              'So, the debate grows from the compiler’s refusals this unit kept meeting: the override typo refused, the diamond refused, the wrong add refused, the unlisted subclass refused at the sealed gate — chapter 5 prices the SAME question for failure, catch it or declare it.',
              'Now, try-with-resources grows from the constructor chain’s honesty: birth, work, and a close that must happen however the block exits — the resource declares itself in the try header and closes itself at the end.',
              'Check the annotation layer: the club already asked the compiler to verify with @Override and @FunctionalInterface — chapter 5 opens the wiring behind both, letting the club write its own.',
              'Hence the handover: the chain (4.1) → the contracts (4.2) → the type parameters (4.3) → failure, files and wiring (chapter 5) — the trail continues with the ch.1 bet’s verdict waiting at the first door.',
            ],
            answer: 'Exceptions, IO and Annotations — the debate, try-with-resources, the IO census, the annotation layer — grown from the compiler’s refusals, the chain’s honesty, the ledgers’ carriers and the annotations already met.',
          },
        ],
      },
    ],
  },
]
