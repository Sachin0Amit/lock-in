import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Solution figure — THE PREDICT-THE-COMPILE GATE WALK: the five      */
/* unhandled calls, each with its verdict — two compile as unchecked,  */
/* three are refused as checked — and the gate’s one question.         */
/* ------------------------------------------------------------------ */

function jav5RGateSvg(): string {
  const rows = [
    {
      call: 'Files.readString(Path.of("roster.txt"));', verdict: 'REFUSED', ok: false,
      why: 'IOException — checked: catch or declare'
    },
    {
      call: 'trip.refund(3);', verdict: 'REFUSED', ok: false,
      why: 'RefundDeniedException — checked, advertised'
    },
    {
      call: 'int vote = ratings[5];', verdict: 'COMPILES', ok: true,
      why: 'unchecked — dies at run time, index 5'
    },
    {
      call: 'throw new RatingBugException("no votes");', verdict: 'COMPILES', ok: true,
      why: 'RuntimeException — unchecked'
    },
    {
      call: 'throw new RefundDeniedException("van full", cause);', verdict: 'REFUSED', ok: false,
      why: 'checked — the gate demands a plan'
    }
  ]
  let s = '<svg viewBox="0 0 1012 322" role="img" aria-label="The compiler gate walk: five unhandled calls, each alone in its own method with no try, no catch and no throws. Files readString of roster dot txt — refused, IOException is checked. trip dot refund of 3 — refused, RefundDeniedException is checked. Ratings index 5 — compiles, ArrayIndexOutOfBoundsException is unchecked and dies at run time. Throw new RatingBugException — compiles, RuntimeException is unchecked. Throw new RefundDeniedException — refused, checked. Two calls pass the gate and three are refused: catch or declare.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="13" fill="#1e293b" font-weight="700">the compiler gate — five unhandled calls, no try, no catch, no throws</text>'
  rows.forEach((r, i) => {
    const y = 64 + i * 40
    s += `<rect x="36" y="${y}" width="520" height="32" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="48" y="${y + 21}" font-size="12" fill="#1e293b">${r.call}</text>`
    s += `<rect x="568" y="${y}" width="140" height="32" rx="6" fill="${r.ok ? '#059669' : '#dc2626'}"/>`
    s += `<text x="638" y="${y + 21}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${r.verdict}</text>`
    s += `<text x="724" y="${y + 21}" font-size="12" fill="#334155">${r.why}</text>`
  })
  s += '<rect x="36" y="268" width="940" height="40" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="286" font-size="12" fill="#ffffff">the gate asks one question — is the thrown type checked?</text>'
  s += '<text x="56" y="302" font-size="12" fill="#ffffff">yes → catch or declare · no → the gate lets it pass, and the run time stands guard</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CLOSE-ORDER AND SUPPRESSED TIMELINE: two      */
/* resources opened A then B, the body throwing the primary, close B   */
/* throwing too (the suppressed rider), close A quiet, closed in       */
/* reverse before the handler sees anything.                          */
/* ------------------------------------------------------------------ */

function jav5RTimeSvg(): string {
  const nodes = [
    { x: 110, fill: '#2563eb', label: 'open A', cap1: 'the first resource', cap2: '', capColor: '#334155' },
    { x: 296, fill: '#2563eb', label: 'open B', cap1: 'the second resource', cap2: '', capColor: '#334155' },
    { x: 482, fill: '#dc2626', label: 'the body throws IOException', cap1: 'the PRIMARY exception', cap2: 'thrown first, stays first', capColor: '#dc2626' },
    { x: 668, fill: '#d97706', label: 'close B throws too', cap1: 'rides as SUPPRESSED', cap2: 'carried by getSuppressed()[0]', capColor: '#d97706' },
    { x: 854, fill: '#64748b', label: 'close A — quiet', cap1: 'no exception here', cap2: '', capColor: '#334155' }
  ]
  let s = '<svg viewBox="0 0 1012 264" role="img" aria-label="The two-resource timeline: open A, open B, the body throwing IOException as the primary exception, close B throwing too and riding as suppressed carried by getSuppressed index 0, and close A quiet. The closes run in the reverse of creation before the handler sees anything. The strip below: opened A then B — closed B then A, the reverse of creation; the handler catches the primary IOException and the rider rides alongside.">'
  s += '<defs><marker id="j5rTimeArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="13" fill="#1e293b" font-weight="700">the two-resource walk — the close order and the suppressed rider</text>'
  s += '<line x1="60" y1="126" x2="952" y2="126" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rTimeArr)"/>'
  nodes.forEach(n => {
    s += `<circle cx="${n.x}" cy="126" r="13" fill="${n.fill}"/>`
    s += `<text x="${n.x}" y="100" font-size="12" fill="#1e293b" text-anchor="middle">${n.label}</text>`
    s += `<text x="${n.x}" y="154" font-size="12" fill="${n.capColor}" text-anchor="middle">${n.cap1}</text>`
    if (n.cap2) {
      s += `<text x="${n.x}" y="170" font-size="12" fill="#334155" text-anchor="middle">${n.cap2}</text>`
    }
  })
  s += '<rect x="36" y="200" width="940" height="48" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="220" font-size="12" fill="#ffffff">opened A then B — closed B then A: the reverse of creation, the closes before the handler</text>'
  s += '<text x="56" y="238" font-size="12" fill="#ffffff">the handler catches the primary IOException · ex.getSuppressed()[0] carries the close’s rider</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE EXAM-CRAFT PLATE: the unit’s three question   */
/* shapes — predict the compile, find the bug, recognition trivia —    */
/* each with its standing traps from this unit.                        */
/* ------------------------------------------------------------------ */

function jav5RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the compile',
      s1: 'ask the gate its one question:', s2: 'is the thrown type checked?',
      t1: 'five calls: 2 by, 3 refused', t2: 'close order · retention'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line relies', s2: 'on — then check it',
      t1: 'the empty catch — EJ 77', t2: 'the forgotten close · the typo'
    },
    {
      title: 'Recognition trivia',
      s1: 'recite the census, then match', s2: 'the name to its door',
      t1: 'the five standard doors', t2: 'SOURCE vs RUNTIME · byte vs char'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 200" role="img" aria-label="The exam-craft plate: three question shapes. Predict the compile — ask the gate its one question, is the thrown type checked; the standing traps are the five calls, 2 passing and 3 refused, the close order and retention. Find the bug — name the law each line relies on; the standing traps are the empty catch, EJ item 77, the forgotten close and the typo. Recognition trivia — recite the census then match the name; the standing traps are the five standard doors, SOURCE versus RUNTIME, and byte versus character.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 16}" y="62" font-size="13" fill="#ffffff" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="90" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="108" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<line x1="${x + 16}" y1="122" x2="${x + 280}" y2="122" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 16}" y="142" font-size="12" fill="#2563eb">${p.t1}</text>`
    s += `<text x="${x + 16}" y="170" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

export const blocks5Rc: Block[] = [
  {
    kind: 'para',
    text: 'Day 5 stands on the doorstep and reads chapter 6’s census before crossing. Chapter 6 is titled "The Collections and Streams", and its census is three items. First, the List/Set/Map census with cost tables — which structure costs what at which operation, with the Data Structures volume on this shelf owning the underlying cost theory, cross-referenced rather than retold. Second, iterators and the fail-fast discipline — a collection modified under an active iterator refuses loudly instead of lying silently, the same never-fail-silently law this unit has been teaching all along. Third, streams as declarative pipelines — Files.lines already streaming the roster in 5.2 was the doorstep planted a lesson early, and chapter 6 generalises it: say what you want done, not how to loop it, with Optional naming the empty case honestly instead of returning null.',
  },
  {
    kind: 'para',
    text: 'The handover is honest about what chapter 5 already did. Files.readString read the whole roster as one String; Files.lines streams it lazily, one line on demand, and a stream is exactly the declarative pipeline chapter 6 teaches — the 5.2 doorstep pin, cashed on arrival. The typed carriers come along too: the roster is five Member objects with six fields each, Guide the subtype Asha and Esha carry, and chapter 6’s List, Set and Map are the shelves such objects live on — the leader-board question of 5.3 becomes a collection walk the moment there is a shelf to walk. And the failure doors stay open underneath all of it: a pipeline still throws, a collection walk still fails fast, and the try-with-resources header still closes what the pipeline opened. Chapter 6 is not a new world; it is the world this unit made safe.',
  },
  {
    kind: 'table',
    caption: 'The doorstep census of three, each item matched to the chapter 5 root it grows from.',
    head: ['The ch.6 doorstep item', 'The ch.5 root it grows from'],
    rows: [
      ['the List/Set/Map census, with cost tables', 'the roster’s typed carriers — five Member objects, fees 10,400 — with the Data Structures volume cross-referenced for the cost theory'],
      ['iterators and the fail-fast discipline', 'the loop walks of chapter 2 — the index walk that died at index 5 — and the unit’s never-fail-silently law'],
      ['streams as declarative pipelines, Optional named honestly', 'Files.lines streaming the roster lazily — the 5.2 doorstep pinned — and the null verdict among the five standard doors, which Optional answers by naming the empty case'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit is closed',
    text: 'Unit 5 asked what happens when the trip goes wrong and answered with three layers: name the failure (the exception), release the resource (the header), carry the intent (the annotation). Chapter 6 does not open a new world — it asks what the survivors are carried in: collections that hold them, iterators that walk them, and streams that declare what should happen to them. The van leaves either way; the difference is whether your program can say why.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in six lines — a taste of chapter 6',
    lines: [
      { code: 'try (var stream = Files.lines(Path.of("roster.txt"))) {', note: 'The 5.2 doorstep cashed: Files.lines streams the roster lazily, one line on demand — and the stream is itself a resource, so the header that opened it closes it.' },
      { code: '  stream.forEach(line -> System.out.println(line));', note: 'The first declarative pipeline: no loop counter, no index to walk past the end of — say what should happen, not how to loop it. The lambda is 4.2’s, cashed.' },
      { code: '}', note: 'The close already ran — even on exception — the unit’s resource discipline holding inside chapter 6’s opening example.' },
      { code: '// ch.6 census, item 1: the List/Set/Map census, with cost tables', note: 'Which structure costs what at which operation — the Data Structures volume owns the theory, cross-referenced.' },
      { code: '// ch.6 census, item 2: iterators and the fail-fast discipline', note: 'A collection modified under an active walk refuses loudly instead of lying silently.' },
      { code: '// ch.6 census, item 3: streams, with Optional named honestly', note: 'The empty case named rather than returned null — the declarative pipeline Files.lines began.' },
    ],
    note: 'Six lines carry the handover: the pipeline already runs on 5.2’s pinned short door, the resource law already guards it, and the three census items wait behind the comment marks. Chapter 6 opens with the shelves the survivors are carried in — and this unit closes with every door named.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine — one question per seat plus the doorstep — and the exercises walk every seat one more time: the failure doors of 5.1, the resource discipline of 5.2, the wiring layer of 5.3. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues into chapter 6.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s refund header reads public int refund(int daysBefore) throws RefundDeniedException, and RefundDeniedException extends Exception. A trainee’s main method calls trip.refund(0) with no try, no catch and no throws of its own. What is the honest verdict at the compile gate?',
        options: [
          'The call compiles and dies at run time with RefundDeniedException — the run time catches what the compiler missed.',
          'The call compiles, because main may throw undeclared exceptions freely.',
          'The call is refused, and the only legal repair is to redeclare RefundDeniedException as a RuntimeException subclass.',
          'The call is refused at the gate — the exception is checked, so catch or declare is the law: wrap the call in a handler or advertise the exception on main’s header.',
          'The call is refused, because a method that returns int may never throw a checked exception.',
        ],
        answer: 3,
        explain: 'RefundDeniedException extends Exception without touching RuntimeException, so it is checked — and the pinned rule is catch or declare: an unhandled checked exception is a compile error, repaired either by a try/catch arm or by a throws clause on the calling method, which is option 3. Option 0 describes the unchecked road — the index-5 walk compiles and dies at run time — and this exception does not live on that road. Option 1 invents a privilege main has never had: main is a method like any other, and the gate judges it identically. Option 2 mistakes a category change for a repair: moving the class onto RuntimeException’s branch would silence the very warning that protects the caller — the honest repairs keep the category and answer the gate. Option 4 invents a rule about return types that has never existed; the gate judges the thrown type, never the return type.',
      },
      {
        q: 'Walk the refund ladder on a Kalsubai seat priced 500: one member cancels 8 days before departure, another cancels 3 days out on a second 500-rupee seat, and a third asks on the day of departure itself. What are the three verdicts, and what is the total refunded across the two paying windows?',
        options: [
          '500, 250 and refused — a total of 250, because the refused window cancels the second payment.',
          '500, 250 and 500 — a total of 1,250, the day-of-departure cancellation still paying the full seat.',
          '500, 500 and refused — a total of 1,000, both paying windows refunding in full.',
          '250, 250 and refused — a total of 500, both paying windows refunding half.',
          '500, 250 and refused — a total of 750 across the two paying windows.',
        ],
        answer: 4,
        explain: 'The pinned walk: 8 days before departure returns 100 percent — 500 back; 3 days returns 50 percent — 250 back; 0 days is refused — RefundDeniedException, the van leaves, the seat released, no rupees back. The two paying windows together refund $500 + 250 = 750$, which is option 4. Option 0 states the three verdicts correctly and then adds them wrong, halving the total. Option 1 pays the day of departure in full — the one window the lesson refuses outright. Option 2 promotes the 3-day window to a full refund; the 50-percent window is pinned at 250. Option 3 halves the 8-day window — 100 percent is pinned at 500 — while accidentally keeping the refusal right.',
      },
      {
        q: 'A try-with-resources block opens two resources — A then B — the body throws an IOException on the read, the automatic close on B throws an exception of its own, and the close on A is quiet. What surfaces at the handler, and where does the other exception ride?',
        options: [
          'The close’s exception surfaces as the primary, and the body’s IOException is silently lost — exactly the bug try-with-resources was built to kill.',
          'Both exceptions surface together, merged into one combined IOException by the header.',
          'The body’s IOException surfaces as the primary, and the close’s exception rides alongside as suppressed — carried by getSuppressed()[0], not lost, not primary.',
          'Neither surfaces — the header swallows both exceptions so the program can carry on.',
          'The close’s exception surfaces as the primary because closes run after the body, and the body’s exception rides as suppressed.',
        ],
        answer: 2,
        explain: 'The pinned law: the primary is the exception already in flight — the body’s IOException — and the close’s later exception rides alongside as suppressed, read back through ex.getSuppressed()[0], with the rider count at 1 in this walk. That is option 2. Option 0 describes the old way’s masked exception, the exact failure try-with-resources exists to prevent. Option 1 invents a merge — no combined exception type is created; two distinct exceptions travel, one primary and one rider. Option 3 invents a swallow — the header guarantees the close, never the silence, and both exceptions reach a handler that catches the primary. Option 4 reverses the law: the first exception in flight stays primary, and a later close failure attaches as suppressed, even though the close runs after the body.',
      },
      {
        q: 'The retention census, cold: which pairing of annotation and retention level is the honest one?',
        options: [
          '@Override is RUNTIME-retained, which is why reflection tools can read it on any method.',
          '@Override is SOURCE-retained — the compiler checks it and throws it away — while @LedCapable must be RUNTIME-retained or the reflection read finds nothing at all.',
          'The default retention, when none is declared, is RUNTIME — every @interface is readable by reflection unless silenced.',
          'CLASS retention means readable by reflection, because the annotation rides inside the .class file.',
          'Retention only affects documentation generators — no run-time tool ever consults it.',
        ],
        answer: 1,
        explain: 'The census is three shelves: SOURCE, discarded after the compile — @Override lives here, checked by the compiler and gone before the .class file exists; CLASS, in the .class file but invisible to reflection — the rare default; RUNTIME, readable by the tools — where @LedCapable must live for isAnnotationPresent to answer true. That is option 1. Option 0 sends @Override to the wrong shelf — nothing of it rides into the .class file. Option 2 names the wrong default — it is CLASS, the rare level, which is exactly why forgetting the RUNTIME retention is the classic wiring bug. Option 3 confuses the two lower shelves: presence in the .class file is not readability by reflection. Option 4 denies the entire wiring layer the club just built — the reflection read is a run-time tool consulting retention directly.',
      },
      {
        q: 'This review hands the trail over at a doorstep. Which census names chapter 6’s three items — what the next lesson set opens with?',
        options: [
          'The List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams as declarative pipelines with Optional named honestly.',
          'The exception hierarchy, the checked and unchecked verdict, and the multi-catch bench.',
          'The byte and character doors, the reverse close order, and the suppressed rider.',
          'The four standing annotations, the @interface declaration, and the reflection read.',
          'The 8 primitive types, the two worlds, and the wrapper census.',
        ],
        answer: 0,
        explain: 'The doorstep census is pinned at three items: the List/Set/Map census with cost tables — the Data Structures volume cross-referenced for the cost theory; iterators and the fail-fast discipline; and streams as declarative pipelines, with Optional naming the empty case honestly — option 0, with Files.lines already streaming from 5.2 as the planted doorstep. Option 1 recites 5.1’s own census, the failure doors, which closes with this unit. Option 2 recites 5.2’s census, the resource discipline, already closed. Option 3 recites 5.3’s census, the wiring layer, likewise closed. Option 4 reaches back to chapter 2’s two-worlds census, which the object world absorbed chapters ago — the primitives have not moved since.',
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
            q: 'Recite the exception-tree census — the four names, one tree — and say where the club’s own RefundDeniedException and RatingBugException hang, with the checked or unchecked verdict each branch earns.',
            solution: [
              'Take the tree as pinned: Throwable is the root, splitting into Error and Exception; Exception splits again into RuntimeException and the checked rest — four names, one tree.',
              'So, the verdict follows the branch: Error and RuntimeException are unchecked — the compiler never demands a handler — while every other Exception is checked: catch or declare.',
              'Now, the club’s pair hangs on two different branches: RefundDeniedException extends Exception, outside RuntimeException, so it is checked — a recoverable condition, the member can rebook; RatingBugException extends RuntimeException, so it is unchecked — a programming error, and the fix is code, not a handler.',
              'Check the two emblems against the tree: the refund refusal travels the checked branch, so every caller answers the gate; the ratings bug travels the unchecked branch, where the compiler trusts and the run time does not.',
              'Hence the census: Throwable → Error + Exception; Exception → RuntimeException + the checked rest — RefundDeniedException checked, RatingBugException unchecked.',
            ],
            answer: 'Throwable → Error + Exception; Exception → RuntimeException + the checked rest — RefundDeniedException checked (catch or declare), RatingBugException unchecked (the compiler trusts, the run time does not).',
          },
          {
            q: 'The club prices a Kalsubai seat at 500. State the refund ladder’s three windows — 8 days, 3 days and the day of departure — with the rupees each returns, name the exception the third window throws and why it is the checked one, and give the total refunded across the two paying windows.',
            solution: [
              'Take the ladder window by window, exactly as the walk pinned it on the 500-rupee seat.',
              'So, 8 days before departure returns 100 percent — 500 back; 3 days returns 50 percent — 250 back.',
              'Now, the day of departure is refused: refund(0) throws RefundDeniedException — the van leaves, the seat is released, no rupees back.',
              'Check why the refusal is checked: RefundDeniedException extends Exception — a recoverable condition, the member can rebook — so the compiler forces every caller to catch it or declare it.',
              'Hence the total across the two paying windows: $500 + 250 = 750$ — the refusal window contributes nothing at all.',
            ],
            answer: '500 at 8 days · 250 at 3 days · refused at 0 days (RefundDeniedException, checked) · the paying windows total 750.',
          },
          {
            q: 'The roster graduates to a file. State what roster.txt carries, walk the read-back census — the fee sum and the honest mean — and name the checked exception every file door declares, with its subclass that catches a missing file first.',
            solution: [
              'Take the file as pinned: roster.txt carries 5 lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800, Esha 31 Delhi G 2400.',
              'So, the read-back census: the five fees sum to $2{,}400 + 1{,}800 + 2{,}000 + 1{,}800 + 2{,}400 = 10{,}400$ — the chapter 3 pin riding the file unchanged.',
              'Now, the honest mean: $10{,}400 / 5 = 2{,}080$ — five members, one file, the same arithmetic the roster always carried.',
              'Check the doors above the file: IOException is checked, so every file door declares it — and FileNotFoundException is its subclass, which is why a missing roster.txt is caught by its own arm first.',
              'Hence the census: 5 lines, fees 10,400, mean 2,080 — read through doors that all answer to the checked IOException, the missing file first.',
            ],
            answer: '5 lines · fees 10,400 · mean 2,080 · IOException checked on every door, FileNotFoundException its subclass catching the missing file first.',
          },
          {
            q: 'Name the three retention levels, state which level @Override keeps and which level @LedCapable must keep, and say what the reflection read would find if the club forgot the retention entirely.',
            solution: [
              'Take the census as pinned: three shelves — SOURCE, CLASS and RUNTIME.',
              'So, SOURCE is discarded after the compile: @Override lives here — the compiler checks it and throws it away, and nothing of it rides into the .class file.',
              'Now, RUNTIME is readable by the tools: @LedCapable must live here — it is the shelf reflection reads, and isAnnotationPresent answers true only from it.',
              'Check the forgotten case: with no retention declared at all, the default is CLASS — in the .class file but invisible to reflection — so Guide.class.isAnnotationPresent(LedCapable.class) would answer false, and the wiring would silently find nothing.',
              'Hence the census: SOURCE for the compiler’s own checks, CLASS the rare invisible default, RUNTIME for the tools — and the wiring layer lives or dies by the third shelf.',
            ],
            answer: 'SOURCE — @Override, discarded after the compile · CLASS — the invisible default · RUNTIME — @LedCapable, the shelf reflection reads; forgotten retention defaults to CLASS and the read finds nothing.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Effective Java item 72 says favor the standard exceptions. Name the five standard doors, and match each to a mistake from the club’s own world — one honest example per door.',
            solution: [
              'Take the census as pinned: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException and UnsupportedOperationException — the five doors to reach for before inventing.',
              'So, IllegalArgumentException answers a bad argument: a corrupted fee handed to the enrolment form — the value is wrong before anything ran.',
              'Now, IllegalStateException answers the right call at the wrong time: asking the roster tool for the leader board before the roster has loaded — the state, not the argument, is what is wrong.',
              'Check the other three: NullPointerException answers a method call on a reference that names no object — the unconstructed member of chapter 3; IndexOutOfBoundsException answers an index past the end — the family the index-5 walk belongs to, dying at run time in a length-5 array; UnsupportedOperationException answers a carrier refusing an operation it was never going to support.',
              'Hence the item 72 discipline: reach for the standard door that already names the failure, and invent a class of your own only when the condition is genuinely yours — as RefundDeniedException is.',
            ],
            answer: 'IllegalArgumentException — the bad argument · IllegalStateException — the wrong state · NullPointerException — the empty reference · IndexOutOfBoundsException — the past-the-end index · UnsupportedOperationException — the refused operation.',
          },
          {
            q: 'The IO door census, cold: name the two families and the four abstract roots, say which family roster.txt walks through and why, and place IOException and FileNotFoundException in the exception tree’s verdict.',
            solution: [
              'Take the census as pinned: two families — the byte doors and the character doors — and four abstract roots between them.',
              'So, the byte doors are InputStream and OutputStream: raw 8-bit streams, the binary world, no charset in sight.',
              'Now, the character doors are Reader and Writer: text, with the charset applied — the family a roster of names and cities belongs to.',
              'Check the verdict above the doors: IOException is checked — every file door declares it — and FileNotFoundException is its subclass, so a missing roster.txt is caught by its own arm first.',
              'Hence roster.txt walks the character road — new Scanner(Path.of("roster.txt")) reads text, the default delimiter whitespace — through doors that all answer to the checked IOException.',
            ],
            answer: 'Byte doors InputStream / OutputStream (raw 8-bit, binary) · character doors Reader / Writer (text, charset applied) · 2 families, 4 abstract roots · roster.txt reads text — IOException checked above them all, FileNotFoundException the missing-file arm.',
          },
          {
            q: 'A try-with-resources block opens two resources, A then B; the body throws an IOException on the read, the automatic close on B throws an exception of its own, and the close on A is quiet. Name the close order, the primary exception, and where the close’s exception rides — then say what the handler reads.',
            solution: [
              'Take the close-order law first: resources are closed in the reverse of creation — opened A then B, so closed B then A.',
              'So, the timeline: the body throws IOException on the read — the first exception in flight, and therefore the primary.',
              'Now, the header closes B, and B’s close throws too — a later exception while a primary is already in flight rides alongside, as suppressed: not lost, not the primary.',
              'Check the quiet close: A closes without incident — had it thrown as well, it would ride as the next suppressed entry in the array.',
              'Hence the handler catches the primary IOException and reads the rider through ex.getSuppressed()[0] — with the rider count at 1 in this walk — the timeline drawn below.',
            ],
            answer: 'Closed B then A (the reverse of creation) · the body’s IOException is the primary · the close’s exception rides suppressed in getSuppressed()[0] · the handler reads one primary and one rider.',
            figures: [
              {
                caption: 'The two-resource timeline: open A, open B, the body throwing IOException (the primary), close B throwing too (riding as suppressed, carried by getSuppressed()[0]), and close A quiet — the closes running in the reverse of creation before the handler sees anything.',
                svg: jav5RTimeSvg(),
              },
            ],
          },
          {
            q: 'The wiring walk, both halves. State what the reflection read returns for Guide and for the ordinary Trekker, what getAnnotation reads off Guide’s plate, and then price the naming-pattern lie the annotation replaced — the count, the spellings and the truth.',
            solution: [
              'Take the wiring as pinned: @LedCapable(maxSeats = 24) lands on class Guide — the subtype Asha and Esha carry — and nothing lands on the ordinary Trekker.',
              'So, the reflection read: Guide.class.isAnnotationPresent(LedCapable.class) answers true; the ordinary Trekker answers false.',
              'Now, the fetch: LedCapable led = Guide.class.getAnnotation(LedCapable.class); — and led.maxSeats() == 24, the wiring layer in one line.',
              'Check the lie it replaced: the old roster spelled 3 methods lead-something — leadKalsubai, leadRajgad, leadCleanup — but only 2 meant it, because leadCleanup is housekeeping, not leading; the convention reads spellings, not intent.',
              'Hence the price: a misspelled pattern fails silently — no error, no leader — while the annotation either compiles on the right class or does not: Effective Java item 39’s verdict, the wiring layer cashed.',
            ],
            answer: 'Guide true · Trekker false · maxSeats() reads 24 · the lie: 3 spelled lead-something, only 2 meant it — leadCleanup is housekeeping — and the annotation turns the silent failure into a compile-time event.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-compile, the full battery: five calls, each alone in its own method with no try, no catch and no throws — Files.readString(Path.of("roster.txt")); · trip.refund(3); · int vote = ratings[5]; · throw new RatingBugException("no votes"); · throw new RefundDeniedException("seat 500 lost: the van is full", cause);. Say which compile, which are refused at the gate, and why — then give the count each way.',
            solution: [
              'Take the gate’s one question, asked five times: is the thrown type checked?',
              'So, call 1 — Files.readString(Path.of("roster.txt")) — declares IOException, checked: refused at the gate, catch or declare.',
              'Now, call 2 — trip.refund(3) — advertises throws RefundDeniedException on its header, checked: refused again; and call 5 — throw new RefundDeniedException("seat 500 lost: the van is full", cause) — throws the same checked type directly: refused a third time.',
              'Check the other two: call 3 — int vote = ratings[5] — throws only at run time, ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5, and that family is unchecked: it compiles; call 4 — throw new RatingBugException("no votes") — extends RuntimeException, unchecked: it compiles, throwing only if executed.',
              'Hence the count: two calls compile — the gate trusts them, the run time stands guard — and three are refused, all for the one reason: a checked type with no handler and no declaration. The gate walk is drawn below.',
            ],
            answer: 'Calls 3 and 4 compile (unchecked — the index-5 walk and the RatingBugException throw); calls 1, 2 and 5 are refused (IOException and RefundDeniedException, checked — catch or declare).',
            figures: [
              {
                caption: 'The compiler gate walk: the five unhandled calls with their verdicts — the readString, refund and throw-checked calls refused, the index-5 access and the RatingBugException throw passing — and the gate’s one question beneath.',
                svg: jav5RGateSvg(),
              },
            ],
          },
          {
            q: 'Find-the-bug, three plants from this unit, one per seat: a catch block that is empty — catch (IOException e) { } — an old-way read that opens roster.txt with no finally at all, and a trainee’s method laedRajgad that was meant to carry the lead convention. Name each bug, the symptom it produces, and the repair it demands.',
            solution: [
              'Take the plants one at a time, and name the discipline each line breaks before touching the characters twice.',
              'So, the empty catch swallows the failure: the exception is caught and ignored — item 77’s verdict, never ignore — and the symptom is the read failing invisibly while the program carries on as if the roster had loaded; the repair is an honest response: log the failure-capture message (item 75’s discipline) or rethrow.',
              'Now, the forgotten close leaks the door: the old way’s try block opens the file and never shuts it — the symptom is the open door outliving the read, the handle never released; the repair is try-with-resources, whose header calls the close automatically, even on exception.',
              'Check the misspelled pattern: laedRajgad reads as just another method — the convention reads spellings, not intent, so the failure is silent: no error, no warning, no leader — exactly the naming-pattern lie priced at 3 spelled and 2 meant; the repair is @LedCapable plus the reflection read — the annotation either compiles on the right class or does not (item 39).',
              'Hence the three repairs in one breath: respond to what you catch, let the header close what you open, and declare intent in metadata the compiler checks — never in a spelling the eye must trust.',
            ],
            answer: 'The empty catch violates item 77 — log or rethrow · the forgotten close leaks the door — try-with-resources closes it automatically · the misspelled pattern lies silently — @LedCapable turns the failure into a compile-time event.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it — then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-compile, find-the-bug and recognition trivia — the plate below carries all three.',
              'So, predict-the-compile is won by asking the gate’s one question — is the thrown type checked? — on every call: this unit’s traps are the five-call battery (two compile, three refused), the two-resource close order (closed B then A, the rider suppressed) and the retention question (SOURCE discarded, RUNTIME readable).',
              'Now, find-the-bug is won by naming the discipline each line relies on and then checking it: the unit’s plants are the empty catch (item 77), the forgotten close of the old way, and the misspelled naming pattern that fails silently.',
              'Check recognition trivia, won by reciting the census first and matching the name second: the five standard doors, the retention levels SOURCE versus RUNTIME, and the byte-versus-character door families — each a census the unit pinned to numbers.',
              'Hence the audit: three shapes, three strategies — ask the gate’s question; name the discipline; recite the census — every trap in the unit pinned to a number you already own, from 500 / 250 / refused to 10,400 / 2,080 to maxSeats 24.',
            ],
            answer: 'Predict-the-compile: ask the gate’s one question, call by call · find-the-bug: name the discipline each line relies on · recognition trivia: recite the census, then match — witnessed by the battery’s two-and-three split, the reverse close order and the 3-spelled-2-meant lie.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the compile (the gate’s one question: is the thrown type checked?), find the bug (name the law each line relies on), and recognition trivia (recite the census, then match the name) — each with this unit’s standing traps.',
                svg: jav5RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 6’s census of three, match each item to the chapter 5 root it grows from, and trace the one file-door call that already planted the doorstep.',
            solution: [
              'Take the census as pinned: three items — the List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams as declarative pipelines with Optional named honestly.',
              'So, the collections item grows from the typed carriers: the roster is five Member objects with six fields each and fees summing 10,400 — and chapter 6’s List, Set and Map are the shelves such objects live on, with the cost tables cross-referencing the Data Structures volume for the theory.',
              'Now, the iterators item grows from the loop walks of chapter 2, cashed: the index walk that died at index 5 in a length-5 array was the undisciplined walk, and the fail-fast discipline is the collection’s answer — a modified-under-walk refuses loudly instead of lying silently.',
              'Check the streams item — the doorstep planted early: Files.lines(Path.of("roster.txt")) already streams the roster lazily, one line on demand, and it is itself a resource the 5.2 header discipline closes; chapter 6 generalises it into the declarative pipeline, with Optional naming the empty case honestly instead of returning null.',
              'Hence the handover: the failure doors → the resource discipline → the wiring layer → the collections and streams — the trail continues, and the van still leaves either way; the difference is that your program can say why.',
            ],
            answer: 'List/Set/Map with cost tables (from the typed carriers, Data Structures cross-referenced) · iterators and fail-fast (from the index-5 walk’s discipline) · streams with Optional honest (from Files.lines, the 5.2 doorstep already streaming).',
          },
        ],
      },
    ],
  },
]
