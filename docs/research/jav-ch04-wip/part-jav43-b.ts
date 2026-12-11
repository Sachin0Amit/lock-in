import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE ERASURE PLATE: at compile time, two distinct   */
/* checked types (the shelf of Trail, the shelf of Member); erasure   */
/* strikes the type argument through, and at runtime one plate        */
/* remains — the single class java.util.ArrayList carrying Object.    */
/* ------------------------------------------------------------------ */

function jav43ErasureSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 470" role="img" aria-label="The erasure plate. At compile time the compiler knows two different types: the shelf of Trail with three trails admitted and a Member refused at the line, and the shelf of Member with five members admitted and a Trail refused at the line. Erasure strikes the type argument through. At runtime one plate remains: the single class java.util.ArrayList, whose elements are plain Object references — the getClass call cannot tell the two shelves apart.">`)
  parts.push(`<defs><marker id="jav43bArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker><marker id="jav43bArrA" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">one compile time, two checked types — one runtime, one erased class</text>`)
  // COMPILE-TIME PANEL
  parts.push(`<rect x="22" y="44" width="796" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">COMPILE TIME — the compiler knows two different types</text>`)
  parts.push(`<rect x="62" y="88" width="320" height="100" rx="8" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the shelf of Trail</text>`)
  parts.push(`<text x="222" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">ArrayList&lt;Trail&gt; — 3 trails admitted</text>`)
  parts.push(`<text x="222" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">add a Member — refused at the line</text>`)
  parts.push(`<text x="222" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">reads arrive as Trail — no cast written</text>`)
  parts.push(`<rect x="458" y="88" width="320" height="100" rx="8" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the shelf of Member</text>`)
  parts.push(`<text x="618" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">ArrayList&lt;Member&gt; — 5 members admitted</text>`)
  parts.push(`<text x="618" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">add a Trail — refused at the line</text>`)
  parts.push(`<text x="618" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">reads arrive as Member — no cast written</text>`)
  // arrows into the erasure band
  parts.push(`<line x1="222" y1="190" x2="222" y2="207" stroke="#334155" stroke-width="1.5" marker-end="url(#jav43bArr)"/>`)
  parts.push(`<line x1="618" y1="190" x2="618" y2="207" stroke="#334155" stroke-width="1.5" marker-end="url(#jav43bArr)"/>`)
  // ERASURE BAND
  parts.push(`<rect x="22" y="210" width="796" height="44" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">ERASURE — the type argument is struck through</text>`)
  parts.push(`<text x="420" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the checks happened at compile time — none of them reaches the runtime</text>`)
  // arrow into the runtime plate
  parts.push(`<line x1="420" y1="254" x2="420" y2="267" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav43bArrA)"/>`)
  // RUNTIME PLATE
  parts.push(`<rect x="180" y="270" width="480" height="112" rx="8" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">RUNTIME — one class, no arguments</text>`)
  parts.push(`<text x="420" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class java.util.ArrayList — printed by BOTH shelves</text>`)
  parts.push(`<text x="420" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the elements are plain Object — the Trail-ness is gone</text>`)
  parts.push(`<text x="420" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">getClass cannot tell the two shelves apart</text>`)
  // the law strip
  parts.push(`<rect x="22" y="396" width="796" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the compiler knows the difference — the JVM sees only java.util.ArrayList</text>`)
  parts.push(`<text x="420" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the type argument is a compile-time label, not a runtime fact</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks43b: Block[] = [
  {
    kind: 'heading',
    text: 'The erasure verdict — the JVM forgets',
  },
  {
    kind: 'para',
    text: 'The checks are real — so real that you would swear the running program must carry them somewhere. If the trail shelf and the member shelf are policed differently at their doors, the natural guess is that they are different classes at runtime, the way a Trail array and a Member array from ch. 2 are different runtime creations. Java lets you ask any object what its class is, and the club’s program asks both shelves the question directly. The two answers it gets back are the single most quoted fact about Java generics, and the reason this lesson carries the word honesty in its title.',
  },
  {
    kind: 'algorithm',
    title: 'Ask the JVM — the erasure-verdict program',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'the 3-trail shelf of the pinned census' },
      { code: 'trails.add(kalsubai);', note: 'Kalsubai, 1,646 m' },
      { code: 'trails.add(harishchandragad);', note: 'Harishchandragad, 1,422 m' },
      { code: 'trails.add(rajgad);', note: 'Rajgad, 1,318 m — three trails aboard' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'the 5-member shelf of the same census' },
      { code: 'members.add(asha);', note: 'then Bala, Chetan, Divya and Esha — five aboard' },
      { code: 'System.out.println(trails.getClass());', note: 'ask the trail shelf its class at runtime' },
      { code: 'System.out.println(members.getClass());', note: 'ask the member shelf the same question' },
    ],
    note: 'The question is put to the objects themselves, after erasure has done its work — so the printout comes from the one class both shelves share. Read the two answers in the table below, then read them again.',
  },
  {
    kind: 'table',
    caption: 'The erasure verdict, printed — both shelves, asked at runtime, name the same class.',
    head: ['The shelf', 'The question asked at runtime', 'What the runtime prints'],
    rows: [
      ['the shelf of Trail — 3 trails', 'what is your class?', 'class java.util.ArrayList'],
      ['the shelf of Member — 5 members', 'what is your class?', 'class java.util.ArrayList'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the verdict slowly, because it deserves it: at runtime, both shelves print the same class — java.util.ArrayList. The type argument is erased. The shelf of trails and the shelf of members are two types to the compiler and one class to the JVM; the runtime never sees the Trail-ness or the Member-ness, and cannot, even in principle, tell the two shelves apart. Any question you put to a shelf about its element type gets the same non-answer for every shelf in every program: the argument is gone. This is THE ERASURE VERDICT of this chapter’s ledger, and everything else in the lesson is its consequence.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the erasure verdict on both shelves and say what each side knows',
    steps: [
      'Take the two declarations of the pinned census: the trail shelf built to hold the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — and the member shelf built to hold the 5 members of the roster.',
      'So, ask each shelf its class at runtime. Both questions reach the same object machinery, because the type argument never left the compiler’s desk in the first place.',
      'Now, read the verdict off the printout: both lines say class java.util.ArrayList. The runtime class of the trail shelf and the runtime class of the member shelf are one class — not two, not similar, but the same.',
      'Check what each side therefore knows: the compiler knows the difference — it refused the Member at the trail door, refused the Trail at the member door, and typed every read — while the JVM knows only java.util.ArrayList, and the Trail-ness and the Member-ness are absent from the running program.',
      'Hence the two-sided honesty of the ledger: the checks are real but compile-time only. The type argument is a label on the declaration, not a fact of the machine — the JVM never sees it.',
    ],
    answer: 'Both prints read class java.util.ArrayList — the type argument is erased. The compiler knows the difference between the shelves; the runtime does not, and cannot.',
  },
  {
    kind: 'figure',
    caption: 'The erasure plate. At compile time there are two distinct, checked types — the shelf of Trail and the shelf of Member, each with its own door rules and its own cast-free reads. Erasure strikes the type argument through, and at runtime a single plate remains: the one class java.util.ArrayList, whose elements are plain Object references. The getClass question cannot tell the two shelves apart.',
    svg: jav43ErasureSvg(),
  },
  {
    kind: 'para',
    text: 'Erasure has two sides, and honesty means holding both at once. On the compiler’s side, the checks are added — real refusals at real doors, the Member turned away from the trail shelf before any program exists. On the JVM’s side, the parameter is forgotten — the compiled shelf class carries its elements as plain Object, exactly the 2004 shelf, because it is the 2004 shelf. The generic information is a compile-time overlay: the declaration you write is checked against the argument, and the bytecode the compiler emits is honest old pre-generics bytecode. A programmer who knows only the first half is shocked by the verdict above; a programmer who knows only the second half writes raw lists and calls the warnings noise. Both halves, held together, are the truth.',
  },
  {
    kind: 'para',
    text: 'The economy of the design is worth admiring before its costs. Because erasure throws the argument away, the whole family of shelves — trails, members, strings, anything — compiles to one class, one library file, one copy of every method. The C++ template makes the opposite trade: each instantiation there stamps a fresh class, a phenomenon its folklore calls template bloat. Java’s bet keeps the runtime small and the compatibility complete. The price is that no program, ever, can ask a shelf at runtime what it holds — the type argument is a label on the declaration, not a fact of the machine.',
  },
  {
    kind: 'para',
    text: 'Then where did the casts go? Nowhere — that is the second surprise. A read from the trail shelf arrives at your desk as a Trail with no cast written, but the erased read returns an Object; the reconciliation is a cast the compiler inserts for you at the boundary, where the value crosses from the erased world into your declared type. Your source got cleaner; the bytecode kept every cast it ever had. And the inserted cast is a real, checked cast: if a wrong element ever sits on a shelf that claims trails, the inserted cast fails at the read, exactly as a hand-written 2004 cast would. That fact is the engine of the heap pollution waiting at the end of this lesson.',
  },
  {
    kind: 'algorithm',
    title: 'The cast at the boundary — what a cast-free read compiles to',
    lines: [
      { code: '// what you write at the desk:', note: 'the parameterized read — no cast in sight' },
      { code: 'Trail t = trails.get(0);', note: 'a Trail comes back, as far as the desk can tell' },
      { code: '// what the erased class offers:', note: 'the type argument is not in the bytecode' },
      { code: '//   Object get(int i)', note: 'the one read the runtime class actually has' },
      { code: '// so the compiler inserts the boundary cast:', note: 'the cast moved — it did not vanish' },
      { code: '//   Trail t = (Trail) trails.get(0);', note: 'checked at runtime, written by javac' },
    ],
    note: 'The cast is still in the program — written by the compiler instead of by you, and checked at runtime exactly like a hand-written cast. This is the pinned boundary verdict: the erased read returns Object, and the compiler inserts the cast for you at the crossing.',
  },
  {
    kind: 'para',
    text: 'Pause for the contrast with ch. 2’s arrays, because the two containers make opposite bets. An array remembers its component type at runtime: the runtime itself refuses a wrong store, with the ArrayStoreException, because the type genuinely lives in the array object. A generic shelf remembers nothing — the runtime store check cannot exist, because there is no argument left to check against. That is why the compiler polices the parameterized world so hard at the doors: every check the runtime cannot perform must happen before the program runs, or not at all. The array pays for its runtime knowledge with fixed length; the shelf buys its growth with erasure.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Type erasure',
        def: 'The rule that the compiler removes the type argument when it emits bytecode: a shelf of Trail and a shelf of Member both become the one class java.util.ArrayList, whose elements are Object references. The JVM never sees the argument.',
      },
      {
        term: 'Raw type',
        def: 'A generic type used with its type argument simply left off — List without its element type. The pre-generics form: legal, warned about, permissive at every door, and Object at every read.',
      },
      {
        term: 'Unchecked warning',
        def: 'The compiler’s testimony that it is washing its hands: the line will compile, but the type safety the parameterized world would have given you is now yours to guarantee by hand. Named unchecked because the runtime check cannot exist after erasure.',
      },
      {
        term: 'Boundary cast',
        def: 'The cast the compiler inserts where a value crosses from the erased world of Object into your declared type. The price of a cast-free read is a compiler-written cast in the bytecode.',
      },
      {
        term: 'Compile-time overlay',
        def: 'What generics really are: an extra layer of checking applied by the compiler on top of pre-generics bytecode. The overlay explains both halves of the honesty — the checks are real, and the machine underneath is unchanged.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Now meet the raw type — the generic shelf with its argument simply left off, which is how the whole language looked before 2004. The raw form compiles: the compiler recognizes the shelf, reopens the old permissive door, and says its piece in a warning. Every add is accepted, exactly as in the old program; every read hands back an Object, so every read needs a cast. The raw type is not an error and not a museum piece — it is the compatibility mechanism itself, the shape in which pre-generics code keeps running today. When you meet one, the message is the pinned verdict of the raw world: the 2004 form, accepted with a warning, unsafe by design.',
  },
  {
    kind: 'algorithm',
    title: 'The raw type — the 2004 form under the modern compiler',
    lines: [
      { code: 'List raw = new ArrayList();', note: 'the raw type — no type argument anywhere' },
      { code: 'raw.add(kalsubai);', note: 'accepted — the raw door checks nothing' },
      { code: 'raw.add(asha);', note: 'accepted — the 2004 deal, reopened' },
      { code: 'Trail t = (Trail) raw.get(0);', note: 'every read needs a cast — the shelf promises only Object' },
      { code: '// javac answers the adds with the raw verdict:', note: 'a warning — never an error' },
      { code: '// warning: [unchecked] unchecked call to add(E)', note: 'as a member of the raw type java.util.List — one message, two lines' },
    ],
    note: 'The warning is the compiler’s only complaint, and its family name is unchecked: the code is the 2004 shelf wearing a modern badge. At runtime it behaves exactly like the pre-generics program of the first section, because byte for byte it is one.',
  },
  {
    kind: 'para',
    text: 'The craft answer when raw code is forced on you is narrow, and it is worth internalizing early. First, eliminate the warning if you honestly can — most raw uses are fixable by supplying the argument the declaration was missing. Second, when the raw form is forced on you by old code you cannot change, confine it: let the rawness live at the boundary, in one small place, and hand the rest of the program a parameterized shelf. Third, if a warning truly cannot be removed and you can prove the line safe, silence it on the narrowest scope that covers the proof — the annotation for the job exists, and a suppressed warning you cannot prove is a lie with the alarm unplugged.',
  },
  {
    kind: 'table',
    caption: 'The three verdicts of this chapter, side by side — where each failure is found, and by whom.',
    head: ['The world', 'The line that does not fit', 'The verdict', 'Found by'],
    rows: [
      ['the parameterized world', 'a Member added to a shelf of Trail', 'a compile error — no suitable method found for add(Member), the type named at the line', 'the compiler, at your desk'],
      ['the 2004 and raw world', 'a Member added to a raw shelf', 'accepted — only an unchecked warning', 'nobody — until a reader pays'],
      ['the cast world', 'a Member read as a Trail', 'ClassCastException at the read', 'the runtime, far from the crime'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two-sided honesty — say it in one breath',
    text: 'THE COMPILER ADDS THE CHECKS; THE JVM FORGETS THE PARAMETER. Both halves are load-bearing. The erased class carries Object, and the compiler inserts the cast at the boundary — so a cast-free read at the desk is a checked cast in the machine. A programmer who believes only the first half is surprised by the erasure verdict; a programmer who believes only the second half treats warnings as noise. Hold both, and every strange generics fact still to come — invariance, the wildcard doors, the generic method, the heap pollution — stops being trivia and becomes consequence.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The erasure exam lens',
    text: 'Three standing questions ride this section through the OCA and OCP registers. What does a shelf print at runtime — class java.util.ArrayList, argument gone, for every shelf alike, whatever it holds. What does the raw type earn — a warning, never an error, because it is the compatibility door. And which failures are found by whom — the parameterized refusal at the desk, the ClassCastException at the read, the raw warning cashed by nobody until a reader pays it. The exam phrasings rotate; those three verdicts do not.',
  },
  {
    kind: 'para',
    text: 'Erasure also explains the two puzzles that close the lesson. Why can a method that totals shelves of trips not simply accept the day-trip shelf — because the compiler refuses the subtyping that would let an Expedition ride onto a day-trip shelf through the back door, and with erasure there is no runtime net to catch it. And how can one method serve every shelf the club owns — through the generic method, which brings its own type parameter to the door. Both answers live in the producer-consumer board of the next section, and the board is easier to read than its reputation suggests.',
  },
]
