import type { Block, Lesson } from '../../src/data/library/types'
export const blocks43a: Block[] = [
  {
    kind: 'heading',
    text: 'The shelf of everything — what the old shelf costs',
  },
  {
    kind: 'para',
    text: 'The chapter has already grown the club’s world twice. In lesson 4.1 you met the family tree — Guide under Member, and the abstract Trip above DayTrip and Expedition — and we priced the dispatch verdict. In lesson 4.2 you pinned the contracts, from canLead to the sealed permits list. Now look at what the club still does not own. It has no container that grows. Remember the arrays of chapter 2? They served the club nobly. But their one rigid law was priced there honestly: the length is fixed at creation and never revisited. A trek club’s season does not stay one size. Trekkers join. Trails are added. So the 2026 committee wants shelves. One shelf of trails, holding exactly the three the club walks — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m. And one shelf of members, holding all five.',
  },
  {
    kind: 'para',
    text: 'The club needs a shelf that grows. Java ships one ready-made: the **ArrayList** class — the growable list that chapter 6 will make the backbone of the club’s collections. An ArrayList begins small. It grows by one each time an element is added. No capacity arithmetic by hand. No resizing loop from chapter 2. But growability is only half of what a shelf must decide. The other half is quieter: what is the shelf allowed to hold? Java has given two very different answers to that question in its lifetime. The old answer trusted the programmer completely. The modern answer checks at the door. This lesson walks both worlds. Why both? Because the modern answer cannot be understood honestly without the old one. And because the difference between them hides the single most surprising fact about how Java runs your code.',
  },
  {
    kind: 'para',
    text: 'The old answer rests on one type. Start with a club picture. One packing list that works for any trek is the club’s dream — one list, many treks. **Generic programming** means writing code that works for objects of many types. The pre-generics world achieved it with a shelf of **Object** — the ancestor at the very top of the class hierarchy that lesson 4.1’s diagram drew. Because every reference type descends from Object, a shelf that holds Object holds anything. A Trail, a Member, a String, whatever arrives at the door. That permissiveness is total. And it is priced in two currencies the club pays on every single read. The program below is the honest 2004 form — pinned in this chapter’s ledger as the pre-generics era — run against the club’s own objects.',
  },
  {
    kind: 'algorithm',
    title: 'The 2004 shelf — the pre-generics program',
    lines: [
      { code: 'import java.util.ArrayList;', note: 'the shelf class, brought in by name' },
      { code: '// the ch. 3 Trail objects and Member objects, constructed once', note: 'the standing world, carried forward — kalsubai, rajgad, asha' },
      { code: 'ArrayList shelf = new ArrayList();', note: 'no type argument — the 2004 form' },
      { code: 'shelf.add(kalsubai);', note: 'a Trail goes on the shelf — accepted' },
      { code: 'shelf.add(rajgad);', note: 'a Trail goes on the shelf — accepted' },
      { code: 'shelf.add(asha);', note: 'a MEMBER goes on the shelf — also accepted' },
      { code: 'Trail t = (Trail) shelf.get(0);', note: 'read 0 — the cast survives: a Trail lives there' },
      { code: 'Trail u = (Trail) shelf.get(2);', note: 'read 2 — the cast LIES: a Member lives there' },
    ],
    note: 'Walk the program line by line. It compiles without one complaint. Every add is legal, because everything is an Object. Both casts are legal too — a cast is a promise the compiler cannot verify. But one of those promises is false. When the refusal comes, it is the runtime’s, on the last line. And it lands on a reader who never made the mistake.',
  },
  {
    kind: 'table',
    caption: 'The 2004 shelf’s ledger — what the compiler does with each line, and what the runtime does instead. The trap is armed on one line, and it fires on another.',
    head: ['The line', 'The compiler', 'The runtime'],
    rows: [
      ['add the Kalsubai Trail', 'accepts — a Trail is an Object', 'the Trail sits in slot 0'],
      ['add the Rajgad Trail', 'accepts — a Trail is an Object', 'the Trail sits in slot 1'],
      ['add Asha, a Member', 'accepts — a Member is an Object too', 'the Member sits in slot 2 — the trap is armed'],
      ['read 0 with a cast to Trail', 'accepts — a cast cannot be checked here', 'survives — a Trail really lives there'],
      ['read 2 with a cast to Trail', 'accepts — a cast cannot be checked here', 'ClassCastException — a Member lives there'],
    ],
  },
  {
    kind: 'para',
    text: 'Price the crash before fixing the design, because its location is the real scandal. Where was the crime? At the third add — the line that let a Member onto a shelf of trails. Where was the sentence carried out? On the last line, by a cast written by somebody who merely assumed the shelf was honest. Nothing points back. The exception names the read line, not the add line. And in a real program the two can sit in different files, written months apart by different hands. The person who sees the crash may never meet the person who armed it.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Noise — every read of a shelf of Object must spell out a cast. So the honest reads pay the tax that the dishonest adds caused.',
      'Unchecked promises — the compiler accepts every cast. The shelf can promise only Object at a read, so the promise is yours to keep.',
      'Mislocated failure — the wrong object enters at an add. It detonates at a read, far from the line that armed it.',
    ],
  },
  {
    kind: 'para',
    text: 'Pause on why the old shelf accepted everything. The answer is this chapter’s theme in miniature. Lesson 4.1 drew the family tree with Object at the very top. Every Trail is an Object. Every Member is an Object. Every Guide is both a Member and an Object. So a shelf of Object speaks only the least common language. It can hold anything, because it promises nothing. Chapter 2’s arrays made the opposite trade: a Trail array holds trails only, and its length is fixed at birth. The 2004 shelf chose flexibility and paid in trust. The array chose rigidity and kept its type. The modern shelf, as the next section shows, buys both. But the purchase has a receipt — and the receipt is this lesson’s title.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The compatibility bet — why 2004 still lives in the bytecode',
    text: 'Generics arrived with Java 5 in 2004. The designers faced a hard promise they had to keep: programs already compiled had to keep running unchanged, side by side with new generic code. So they kept one virtual machine and one ArrayList class for everybody. The new type checks became a compile-time overlay — an extra checking layer at the compiler’s desk — rather than a runtime mechanism. That choice held the ecosystem together. It is also why this chapter pins THE ERASURE VERDICT, arriving in the next section: the shelf of trails and the shelf of members share one runtime class. Hold the two-sided fact now, and the rest of the lesson becomes consequence. The compiler adds the checks. The JVM forgets the parameter.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Generic programming',
        def: 'Writing code once that works for objects of many types — no rewriting for each type. The club’s one shelf class serves trails and members alike. That reuse is the whole point.',
      },
      {
        term: 'Object (the root type)',
        def: 'The class at the very top of Java’s type family. Every reference type descends from it, so a variable of type Object can name any object at all. The 2004 shelf used exactly that permissiveness.',
      },
      {
        term: 'Type argument',
        def: 'The specific type you supply to a generic type in a declaration — Trail for a shelf of Trail, Member for a shelf of Member. Code writes it between angle brackets; prose speaks it in words.',
      },
      {
        term: 'Parameterized type',
        def: 'A generic type plus its supplied type argument, taken as one single, checkable type. The shelf of Trail is a different parameterized type from the shelf of Member — even though both compile to one runtime class.',
      },
      {
        term: 'Cast',
        def: 'An explicit instruction to treat a value as a more specific type — the Trail cast in front of a read. In the pre-generics world the compiler accepted every such promise. The runtime was left to keep it or break it.',
      },
      {
        term: 'ClassCastException',
        def: 'The runtime’s refusal when a cast does not match the object’s real class — a Member read as a Trail. It lands at the cast line, not at the line that stored the wrong object.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two shelves, side by side. Left — the 2004 shelf of Object: the door checks nothing. A Trail and a Member sit side by side. Every read needs a cast. The wrong object off the shelf crashes at the read, far from the add that armed it. Right — the parameterized shelf of Trail: the compiler stands at the door. It accepts the trails, and it refuses a Member at the line, with no suitable method found for add(Member). Every read hands back a Trail with no cast written.',
    svg: jav43ShelvesSvg(),
  },
  {
    kind: 'para',
    text: 'So the old world must be left behind. The fix is famously small: one declaration. Since Java 5 the shelf declaration carries a type argument. That single addition turns the shelf from a container that trusts you into a container that checks you. The next two sections price that change — at the door, and at the read. Then they ask the uncomfortable question: where does the checking actually live? The club’s two shelves are the pinned census of this lesson. Three trails on one. Five members on the other. Never the twain.',
  },
  {
    kind: 'heading',
    text: 'The parameterized world — the compiler checks at the door',
  },
  {
    kind: 'para',
    text: 'Write the argument, and the shelf stops being a shelf of everything. A declaration of an ArrayList of Trail names the element type, the way a variable declaration names its own type. From that one fact the compiler polices both directions of the shelf. What goes in must be a Trail — or the door refuses it. What comes out is a Trail, so the read needs no cast. Now declare a second shelf as an ArrayList of Member. The same rule draws a different door. The two shelves of this lesson’s census — the 3-trail shelf and the 5-member shelf — are different types to the compiler. Checked separately. Mixed never.',
  },
  {
    kind: 'algorithm',
    title: 'The two shelves, declared with their type arguments',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'a shelf of Trail — the argument lives in the declaration' },
      { code: 'trails.add(kalsubai);', note: 'fine — a Trail onto the trail shelf' },
      { code: 'trails.add(harishchandragad);', note: 'fine — a Trail onto the trail shelf' },
      { code: 'trails.add(rajgad);', note: 'fine — three trails, the census pinned' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'a shelf of Member — a different type of shelf' },
      { code: 'members.add(asha);', note: 'fine — a Member onto the member shelf' },
      { code: '// then Bala, Chetan, Divya and Esha — five members in all', note: 'the roster completes the second census' },
      { code: 'trails.add(asha);', note: 'NEVER COMPILES — the door refuses a Member' },
    ],
    note: 'The bare angle brackets on the right-hand side are the diamond. javac infers the type argument from the variable’s declared type, so Trail is written once and once only. The last line is left in on purpose. It is the refusal this section prices.',
  },
  {
    kind: 'para',
    text: 'The read side improves by exactly as much as the write side did. The old shelf could promise only an Object, so every read opened with a cast. The new shelf promises a Trail, so a read of any slot arrives already typed. No cast written by you. No promise you have to keep. No gamble taken at the desk. Notice the economy of the trade. The declaration tells the compiler what every read returns — once. Then a season’s hundred reads cost nothing extra at the keyboard. One declaration replaces a hundred promises.',
  },
  {
    kind: 'para',
    text: 'The refusal at the door deserves to be read slowly. It is the pinned witness of the parameterized world. Try to add Asha to the trail shelf. She is a Member — and even a Guide — and the shelf is a shelf of Trail. The line never compiles. The compiler’s message names the crime at the line: no suitable method found for add(Member). It does not say maybe. It does not defer the question to the runtime. It does not require a test run. The wrong kind is caught at your desk, before a single trekker runs the program. Compare the 2004 shelf: the same line compiled silently there, and the failure surfaced chapters later, in somebody else’s cast.',
  },
  {
    kind: 'algorithm',
    title: 'The refusal — the compiler names the type at the line',
    lines: [
      { code: 'trails.add(kalsubai);', note: 'fine — a Trail through the trail door' },
      { code: 'trails.add(asha);', note: 'never compiles — Asha is a Member' },
      { code: '// javac answers, at this very line:', note: 'the refusal is attached to the add' },
      { code: '// error: no suitable method found for add(Member)', note: 'the pinned message — the type is named at the line' },
    ],
    note: 'This is the compile-time refusal of the chapter’s ledger. The parameterized world rejects the line before the program exists, and the message names the type that did not fit. The fix is found in seconds — delete the line, or move Asha to the member shelf. The person who wrote the bug fixes it, at the desk.',
  },
  {
    kind: 'table',
    caption: 'The shelf census under the two eras — what each shelf holds, what each door refuses, and what each read hands back.',
    head: ['Shelf', 'Holds', 'A Trail at the door', 'A Member at the door', 'A read hands back'],
    rows: [
      ['the 2004 shelf of Object', 'anything — trails and members mixed', 'accepted', 'accepted, silently', 'an Object — every read needs a cast'],
      ['the shelf of Trail', 'exactly the 3 trails', 'accepted', 'refused at the line', 'a Trail — no cast written'],
      ['the shelf of Member', 'exactly the 5 members', 'refused at the line', 'accepted', 'a Member — no cast written'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Three verdicts to keep apart — the standing trap',
    text: 'The exam registers are the OCA, the OCP, and the AP CS A multiple choice. They repeatedly test the three things a program can say when a type does not fit. Can you name all three? In the parameterized world, an add that does not fit is a compile error that names the type at the line. In the cast world, a mismatched read is the runtime’s ClassCastException. In the raw world of the next section, the program says neither: it accepts everything and pays with a warning. Learn to identify the verdict from where the failure lands — before the program runs, while it runs, or never at all. Then these questions stop being risky.',
  },
  {
    kind: 'para',
    text: 'So the checks are real — the door refuses, the read arrives typed. Now comes the natural next question, the one this lesson is named for. If the trail shelf and the member shelf are genuinely different types, policed at every door, then the running program must carry two different classes. One class per kind of shelf, the way the club keeps one ledger per kind of member. That feels right. Ask the JVM anyway. The answer is the most quoted verdict in this chapter. It rearranges everything you thought you just learned.',
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-jav43-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The checks are real — so real that you would swear the running program carries them somewhere. If the trail shelf and the member shelf are policed differently at their doors, the natural guess is that they are different classes at runtime. After all, a Trail array and a Member array from chapter 2 are different runtime creations. Java lets you ask any object what its class is. So the club’s program asks both shelves the question directly. Can you guess the answers? The two answers it gets back are the single most quoted fact about Java generics. They are also the reason this lesson carries the word honesty in its title.',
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
    note: 'The question is put to the objects themselves, after erasure has done its work — so the printout comes from the one class both shelves share. Read the two answers in the table below. Then read them again.',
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
    text: 'Read the verdict slowly, because it deserves it: at runtime, both shelves print the same class — java.util.ArrayList. The type argument is erased. **Type erasure** means the compiler throws the argument away when it writes the bytecode. So the shelf of trails and the shelf of members are two types to the compiler and one class to the JVM. The runtime never sees the Trail-ness or the Member-ness. It cannot tell the two shelves apart — not even in principle. Ask any shelf, in any program, what its element type is. You get the same non-answer every time: the argument is gone. This is THE ERASURE VERDICT of this chapter’s ledger. Everything else in the lesson is its consequence.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Ask both shelves their class and say what each side knows',
    steps: [
      'Take the two declarations of the pinned census: a trail shelf built for the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m. And a member shelf built for the 5 members of the roster.',
      'So, ask each shelf its class at runtime. Both questions reach the same object machinery, because the type argument never left the compiler’s desk.',
      'Now, read the verdict off the printout: both lines say class java.util.ArrayList. The two runtime classes are one class — not two, not similar, but the same.',
      'Check what each side therefore knows: the compiler knows the difference — it refused the Member at the trail door, refused the Trail at the member door, and typed every read. The JVM knows only java.util.ArrayList; the Trail-ness and the Member-ness are absent from the running program.',
      'Hence the two-sided honesty of the ledger: the checks are real but compile-time only. The type argument is a label on the declaration, not a fact of the machine. The JVM never sees it.',
    ],
    answer: 'Both prints read class java.util.ArrayList — the type argument is erased. The compiler knows the difference between the shelves; the runtime does not, and cannot.',
  },
  {
    kind: 'figure',
    caption: 'The erasure plate. At compile time there are two distinct, checked types — the shelf of Trail and the shelf of Member. Each has its own door rules and its own cast-free reads. Erasure strikes the type argument through. At runtime a single plate remains: the one class java.util.ArrayList, whose elements are plain Object references. The getClass question cannot tell the two shelves apart.',
    svg: jav43ErasureSvg(),
  },
  {
    kind: 'para',
    text: 'Erasure has two sides, and honesty means holding both at once. On the compiler’s side, the checks are added — real refusals at real doors. The Member is turned away from the trail shelf before any program exists. On the JVM’s side, the parameter is forgotten. The compiled shelf class carries its elements as plain Object — exactly the 2004 shelf, because it IS the 2004 shelf. The generic information is a **compile-time overlay**: the declaration you write is checked against the argument, and the bytecode the compiler emits is honest old pre-generics bytecode. A programmer who knows only the first half is shocked by the verdict above. A programmer who knows only the second half writes raw lists and calls the warnings noise. Both halves, held together, are the truth.',
  },
  {
    kind: 'para',
    text: 'The economy of the design is worth admiring before its costs. Because erasure throws the argument away, the whole family of shelves — trails, members, strings, anything — compiles to one class, one library file, one copy of every method. The C++ template makes the opposite trade: each instantiation there stamps a fresh class. Its folklore calls that template bloat. Java’s bet keeps the runtime small and the compatibility complete. The price is real. No program, ever, can ask a shelf at runtime what it holds. The type argument is a label on the declaration, not a fact of the machine.',
  },
  {
    kind: 'para',
    text: 'Then where did the casts go? Nowhere — that is the second surprise. A read from the trail shelf arrives at your desk as a Trail with no cast written. But the erased read returns an Object. Who reconciles the two? The compiler inserts a cast for you at the **boundary** — the crossing where the value steps from the erased world into your declared type. Your source got cleaner; the bytecode kept every cast it ever had. And the inserted cast is a real, checked cast. If a wrong element ever sits on a shelf that claims trails, the inserted cast fails at the read, exactly as a hand-written 2004 cast would. Hold that fact. It is the engine of the heap pollution waiting at the end of this lesson.',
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
    text: 'Pause for the contrast with chapter 2’s arrays, because the two containers make opposite bets. An array remembers its component type at runtime. The runtime itself refuses a wrong store, with the ArrayStoreException, because the type genuinely lives in the array object. A generic shelf remembers nothing. The runtime store check cannot exist, because there is no argument left to check against. That is why the compiler polices the parameterized world so hard at the doors. Every check the runtime cannot perform must happen before the program runs, or not at all. The array pays for its runtime knowledge with a fixed length. The shelf buys its growth with erasure.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Type erasure',
        def: 'The rule that the compiler removes the type argument when it writes the bytecode. A shelf of Trail and a shelf of Member both become the one class java.util.ArrayList, whose elements are Object references. The JVM never sees the argument.',
      },
      {
        term: 'Raw type',
        def: 'A generic type used with its type argument simply left off — List without its element type. The pre-generics form: legal, warned about, open at every door, and Object at every read.',
      },
      {
        term: 'Unchecked warning',
        def: 'The compiler’s testimony that it is washing its hands. The line will compile, but the type safety the parameterized world would have given you is now yours to guarantee by hand. It is named unchecked because the runtime check cannot exist after erasure.',
      },
      {
        term: 'Boundary cast',
        def: 'The cast the compiler inserts where a value crosses from the erased world of Object into your declared type. The price of a cast-free read is a compiler-written cast in the bytecode.',
      },
      {
        term: 'Compile-time overlay',
        def: 'What generics really are: an extra layer of checking, applied by the compiler on top of pre-generics bytecode. The overlay explains both halves of the honesty — the checks are real, and the machine underneath is unchanged.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before 2004, the whole language looked like the 2004 shelf. The modern name for that old shape is the **raw type** — the generic shelf with its argument simply left off. The raw form compiles. The compiler recognizes the shelf, reopens the old permissive door, and says its piece in a warning. Every add is accepted, exactly as in the old program. Every read hands back an Object, so every read needs a cast. The raw type is not an error, and it is not a museum piece. It is the compatibility mechanism itself — the shape in which pre-generics code keeps running today. When you meet one, the message is the pinned verdict of the raw world: the 2004 form, accepted with a warning, unsafe by design.',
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
    note: 'The warning is the compiler’s only complaint, and its family name is unchecked: the code is the 2004 shelf wearing a modern badge. At runtime it behaves exactly like the pre-generics program of the first section — byte for byte, it is one.',
  },
  {
    kind: 'para',
    text: 'The craft answer, when raw code is forced on you, is narrow — and it is worth learning early. First, eliminate the warning if you honestly can. Most raw uses are fixable by supplying the argument the declaration was missing. Second, when the raw form is forced on you by old code you cannot change, confine it. Let the rawness live at the boundary, in one small place, and hand the rest of the program a parameterized shelf. Third, if a warning truly cannot be removed and you can prove the line safe, silence it on the narrowest scope that covers the proof. The annotation for the job exists. But a suppressed warning you cannot prove is a lie with the alarm unplugged.',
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
    text: 'THE COMPILER ADDS THE CHECKS; THE JVM FORGETS THE PARAMETER. Both halves are load-bearing. The erased class carries Object, and the compiler inserts the cast at the boundary. So a cast-free read at the desk is a checked cast in the machine. A programmer who believes only the first half is surprised by the erasure verdict. A programmer who believes only the second half treats warnings as noise. Hold both, and every strange generics fact still to come stops being trivia. It becomes consequence: invariance, the wildcard doors, the generic method, the heap pollution. In five-year-old words: a helper checks your bag at the door and writes down your rule. Then the helper forgets the rule, and the box just holds stuff. The checking came first; the forgetting came after. Both are true at once.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The erasure exam lens',
    text: 'Three standing questions ride this section through the OCA and OCP registers. First: what does a shelf print at runtime? Class java.util.ArrayList — argument gone, for every shelf alike, whatever it holds. Second: what does the raw type earn? A warning, never an error, because it is the compatibility door. Third: which failures are found by whom? The parameterized refusal at the desk, the ClassCastException at the read, the raw warning cashed by nobody until a reader pays it. The exam phrasings rotate; those three verdicts do not.',
  },
  {
    kind: 'para',
    text: 'Erasure also explains the two puzzles that close the lesson. Puzzle one: why can a method that totals shelves of trips not simply accept the day-trip shelf? Because the compiler refuses the subtyping that would let an Expedition ride onto a day-trip shelf through the back door. And with erasure there is no runtime net to catch it. Puzzle two: how can one method serve every shelf the club owns? Through the **generic method**, which brings its own type parameter to the door. Both answers live in the producer-consumer board of the next section. The board is easier to read than its reputation suggests.',
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-jav43-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE PECS BOARD: the producer door (a List of        */
/* ? extends Trip) accepting the DayTrip and Expedition shelves,     */
/* reads safe and writes refused; the consumer door (a List of        */
/* ? super DayTrip) accepting the DayTrip, Trip and Object shelves,  */
/* writes safe and reads yielding Object — the PECS mnemonic strip.   */
/* ------------------------------------------------------------------ */

function jav43PecsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 470" role="img" aria-label="The PECS board. Left, the producer door declared with a List of ? extends Trip: a List of DayTrip and a List of Expedition are both accepted, a List of Trail is refused because a Trail is not a Trip; reading a Trip is safe, writing anything is refused. Right, the consumer door declared with a List of ? super DayTrip: a List of DayTrip, a List of Trip and a List of Object are all accepted; writing a DayTrip is safe, and reading yields only Object. The mnemonic strip reads PECS — Producer Extends, Consumer Super.">`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the PECS board — producer extends · consumer super</text>`)
  // LEFT PANEL — the producer door
  parts.push(`<rect x="22" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="219" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">PRODUCER — extends</text>`)
  parts.push(`<text x="219" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a door declared with a List&lt;? extends Trip&gt;</text>`)
  parts.push(`<rect x="52" y="104" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;DayTrip&gt; — accepted</text>`)
  parts.push(`<rect x="52" y="140" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;Expedition&gt; — accepted</text>`)
  parts.push(`<rect x="52" y="176" width="334" height="30" rx="8" fill="none" stroke="#dc2626" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">a List&lt;Trail&gt; — refused: a Trail is not a Trip</text>`)
  parts.push(`<text x="219" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">READ a Trip — safe: every element is at least a Trip</text>`)
  parts.push(`<text x="219" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">WRITE anything — refused: which shelf arrived?</text>`)
  parts.push(`<rect x="52" y="266" width="334" height="64" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">total(List&lt;? extends Trip&gt; shelf)</text>`)
  parts.push(`<text x="219" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">DayTrip shelf 6,000 · Expedition shelf 7,000</text>`)
  // RIGHT PANEL — the consumer door
  parts.push(`<rect x="424" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="621" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">CONSUMER — super</text>`)
  parts.push(`<text x="621" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a door declared with a List&lt;? super DayTrip&gt;</text>`)
  parts.push(`<rect x="454" y="104" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;DayTrip&gt; — accepted</text>`)
  parts.push(`<rect x="454" y="140" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;Trip&gt; — accepted</text>`)
  parts.push(`<rect x="454" y="176" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;Object&gt; — accepted</text>`)
  parts.push(`<text x="621" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">WRITE a DayTrip — safe: the bound is at least DayTrip</text>`)
  parts.push(`<text x="621" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">READ — only Object comes back</text>`)
  parts.push(`<rect x="454" y="266" width="334" height="64" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">dropInto(List&lt;? super DayTrip&gt; shelf)</text>`)
  parts.push(`<text x="621" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the Kalsubai day trip lands on a shelf of Trip</text>`)
  // the mnemonic strip
  parts.push(`<rect x="22" y="396" width="796" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">PECS — Producer Extends · Consumer Super</text>`)
  parts.push(`<text x="420" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the parameter that hands you elements is a producer — the one that takes them is a consumer</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE HEAP-POLLUTION TIMELINE: five lines of the  */
/* program left to right; the crime at station 2, the crash at          */
/* station 5 — the ClassCastException lands at the read, away from     */
/* the add that armed it.                                              */
/* ------------------------------------------------------------------ */

function jav43PollutionSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 380" role="img" aria-label="The heap-pollution timeline. Five lines of the program, left to right: the raw shelf accepts the Kalsubai Trail — honest; the raw shelf accepts Asha the Member — the crime; the lying cast claims a shelf of Trail and earns only an unchecked warning; read 0 survives because the cast meets a Trail; read 1 detonates — the ClassCastException, where the inserted cast meets the Member. The failure lands at the read, lines away from the add that armed it.">`)
  parts.push(`<defs><marker id="jav43cArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav43cArrR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="440" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the heap-pollution timeline — where the lie detonates</text>`)
  parts.push(`<text x="440" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">five lines of the program, left to right — the crime at station 2, the crash at station 5</text>`)
  const stations = [
    { cx: 96, top: 'add Kalsubai', mid: 'a Trail goes on', bot: 'accepted', tone: '#64748b', col: '#059669' },
    { cx: 268, top: 'add Asha', mid: 'a Member goes on', bot: 'accepted — the crime', tone: '#dc2626', col: '#dc2626' },
    { cx: 440, top: 'the lying cast', mid: 'claims a Trail shelf', bot: 'warning — unchecked', tone: '#d97706', col: '#d97706' },
    { cx: 612, top: 'read 0', mid: 'the cast meets a Trail', bot: 'survives — by luck', tone: '#64748b', col: '#059669' },
    { cx: 784, top: 'read 1', mid: 'the cast meets Asha', bot: 'ClassCastException', tone: '#dc2626', col: '#dc2626' },
  ]
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i]
    parts.push(`<rect x="${s.cx - 74}" y="110" width="148" height="84" rx="8" fill="none" stroke="${s.tone}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s.cx}" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${s.top}</text>`)
    parts.push(`<text x="${s.cx}" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.mid}</text>`)
    parts.push(`<text x="${s.cx}" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${s.col}">${s.bot}</text>`)
    if (i < stations.length - 1) {
      const x1 = s.cx + 76
      const x2 = s.cx + 96
      parts.push(`<line x1="${x1}" y1="152" x2="${x2}" y2="152" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav43cArr)"/>`)
    }
  }
  parts.push(`<line x1="268" y1="232" x2="784" y2="232" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-start="url(#jav43cArrR)" marker-end="url(#jav43cArrR)"/>`)
  parts.push(`<text x="526" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the crash lands at the read — the crime sits two lines and one cast earlier</text>`)
  parts.push(`<rect x="22" y="284" width="836" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="440" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the warning is the only complaint — the runtime check cannot exist</text>`)
  parts.push(`<text x="440" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">heap pollution: the lie that compiles, and detonates on an innocent reader</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE GENERIC-METHOD WALK: one declaration with    */
/* its type parameter before the return type; the call with the       */
/* 3-trail shelf infers Trail, the call with the 5-member shelf        */
/* infers Member — boundary casts inserted at the call sites; under   */
/* erasure there is one method reading an Object.                      */
/* ------------------------------------------------------------------ */

function jav43FirstOfSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 430" role="img" aria-label="The generic-method walk. One declaration — the type parameter declared before the return type — serves both shelves: the call with the 3-trail shelf infers the type parameter as Trail, the call with the 5-member shelf infers Member, and each call site carries the compiler-inserted boundary cast, so a Trail comes back at one call and a Member at the other with no cast written. Under erasure the compiled method is one: it reads an Object and returns an Object; the family of methods is a compile-time fiction.">`)
  parts.push(`<defs><marker id="jav43cArrP" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the generic-method walk — one declaration, every shelf</text>`)
  parts.push(`<rect x="250" y="46" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">static &lt;T&gt; T firstOf(List&lt;T&gt;)</text>`)
  parts.push(`<text x="420" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the type parameter is declared before the return type</text>`)
  parts.push(`<line x1="330" y1="110" x2="240" y2="146" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav43cArrP)"/>`)
  parts.push(`<line x1="510" y1="110" x2="600" y2="146" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav43cArrP)"/>`)
  parts.push(`<rect x="70" y="150" width="330" height="104" rx="8" fill="none" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="235" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the call with the 3-trail shelf</text>`)
  parts.push(`<text x="235" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">inference: T := Trail</text>`)
  parts.push(`<text x="235" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">boundary cast inserted for you</text>`)
  parts.push(`<text x="235" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">a Trail comes back — no cast written</text>`)
  parts.push(`<rect x="440" y="150" width="330" height="104" rx="8" fill="none" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="605" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the call with the 5-member shelf</text>`)
  parts.push(`<text x="605" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">inference: T := Member</text>`)
  parts.push(`<text x="605" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">boundary cast inserted for you</text>`)
  parts.push(`<text x="605" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">a Member comes back — no cast written</text>`)
  parts.push(`<rect x="70" y="272" width="700" height="64" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="420" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">under erasure the compiled method is one — it reads an Object and returns an Object</text>`)
  parts.push(`<text x="420" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the family of methods is a compile-time fiction; the casts live at the call sites</text>`)
  parts.push(`<rect x="22" y="356" width="796" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one declaration serves every shelf — the type is inferred at each call, never written</text>`)
  parts.push(`<text x="420" y="398" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cast is not gone — it moved to the boundary, written by the compiler</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks43c: Block[] = [
  {
    kind: 'heading',
    text: 'Wildcards and the generic method — one door, many lists',
  },
  {
    kind: 'para',
    text: 'Close the chapter’s first two acts, and the club’s paperwork is complete. Every DayTrip is a Trip. Every Expedition is a Trip. The costs are pinned too. The Kalsubai day trip costs 500 a seat for 12 seats. The Harishchandragad expedition costs 450 a seat for 10 seats, plus the 2,500 base. Now the committee asks the obvious question. Can one method total any shelf of trips, whatever flavor of Trip it holds? And here the parameterized world delivers its first disappointment. Declare the method for a shelf of Trip, and it accepts neither caller. Not the day-trip shelf. Not the expedition shelf. Even though every element on both shelves is a Trip. Strange? The next paragraph explains why.',
  },
  {
    kind: 'para',
    text: 'The refusal has a name, and it needs the name early, because it is not a bug: **invariance**. A shelf of DayTrip is not a shelf of Trip, even though every DayTrip is a Trip. Why? The door again, plus erasure. Imagine the compiler treated the day-trip shelf as a shelf of Trip. Then through that view an Expedition — also a Trip — could ride onto a shelf that promised day trips only. And because the runtime is erased, no runtime check would catch it. Exactly the 2004 world again. Chapter 2’s arrays allowed the subtyping. There, an array of a subtype stands where an array of the supertype is wanted — that is **covariance** — and it paid with the runtime store check. The parameterized shelf cannot pay that way, so it refuses the subtyping outright. The rule is harsh but honest: the same element type at the door, or no deal.',
  },
  {
    kind: 'para',
    text: 'The fix is to weaken the door’s claim — on purpose. A **wildcard** is a question mark standing for some specific type. The caller knows which type; the method does not. Bounded with extends, it means some type that is at least a Trip. A door declared with a List of ? extends Trip therefore accepts a shelf of DayTrip and a shelf of Expedition alike. Both are the two callers from lesson 4.1’s census, and both element types clear the at-least-a-Trip bar. What the door buys on the read side, it pays for on the write side. The compiler cannot know which specific shelf arrived, so it refuses every write through the wildcard. It will not risk putting an Expedition onto a shelf that might hold day trips. The door is a read-only window.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Route a DayTrip shelf and an Expedition shelf through one method with a wildcard',
    steps: [
      'Take the two shelves from lesson 4.1’s trip census: a shelf of DayTrip holding the Kalsubai day trip — 500 a seat, 12 seats. And a shelf of Expedition holding the Harishchandragad expedition — 450 a seat, 10 seats, plus the 2,500 base.',
      'So, write the method once against the producer door: a parameter declared as a List of ? extends Trip. The method reads each element as a Trip and totals the cost. It never needs to know which flavor arrived.',
      'Now, route both shelves through the one method: the day-trip shelf is accepted, because DayTrip is at least a Trip; the expedition shelf is accepted, because Expedition is too. One declaration, both callers, no overloading.',
      'Check the arithmetic: the day-trip shelf totals $500 \\times 12 = 6000$ rupees and the expedition shelf totals $450 \\times 10 + 2500 = 7000$ rupees — the two pinned costs, unchanged by the packaging.',
      'Hence the producer verdict: the wildcard door accepts every producer of trips. It pays for the read side with the write side — nothing can be added through it, not even a Trail, which is not a Trip at all.',
    ],
    answer: 'Both shelves pass the one door: 6,000 rupees from the day-trip shelf, 7,000 from the expedition shelf, 13,000 across the two — with every write through the door refused.',
  },
  {
    kind: 'equation',
    latex: '6000 + 7000 = 13000',
    note: 'The trip-cost census through the wildcard door: the Kalsubai day trip at 500 × 12 and the Harishchandragad expedition at 450 × 10 + 2,500. The same two costs lesson 4.1 pinned, now routed through one parameter.',
  },
  {
    kind: 'figure',
    caption: 'The PECS board. Left — the producer door, declared with a List of ? extends Trip: the shelf of DayTrip and the shelf of Expedition are both accepted. Reading is safe, because every element is at least a Trip. Every write is refused — including a Trail, which is not a Trip at all. Right — the consumer door, declared with a List of ? super DayTrip: the shelf of DayTrip, the shelf of Trip and the shelf of Object are accepted. Writing a DayTrip is safe. Reading yields only Object. The mnemonic strip carries the pinned PECS.',
    svg: jav43PecsSvg(),
  },
  {
    kind: 'para',
    text: 'Flip the bound, and the door flips its trade. A List of ? super DayTrip means some type that is at most DayTrip — a supertype. So the door accepts a shelf of DayTrip, a shelf of Trip, even a shelf of Object. Through this view, a write of a DayTrip is always safe. Whatever the shelf really holds, a day trip qualifies — a DayTrip is a Trip and an Object, so it fits any slot the door could hide. But the read side now pays. The compiler cannot promise more than Object for what comes out. The super door is a write-only chute. The extends door is a read-only window. Each is safe in exactly one direction, and useless in the other.',
  },
  {
    kind: 'para',
    text: 'The two doors earn their mnemonic: **PECS** — Producer Extends, Consumer Super. Say a parameter hands elements to your method. You read from it; it produces for you. Declare it with extends. Say a parameter receives elements from your method. You write into it; it consumes what you make. Declare it with super. The mnemonic is a compression of everything erasure forces: each door keeps only the direction it can prove. And when a parameter must work in both directions — read and write — no wildcard helps at all. The honest tool is a type parameter, which is exactly what the generic method brings to the door.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Wildcard',
        def: 'The question mark standing in a type argument — a door that accepts a whole family of shelves instead of one. Bounded above with extends, or below with super. Left unbounded, it accepts everything and allows nothing.',
      },
      {
        term: 'Bounded wildcard',
        def: 'A wildcard with a bound attached. A List of ? extends Trip admits every shelf whose element type is a subtype of Trip. A List of ? super DayTrip admits every shelf whose element type is a supertype of DayTrip.',
      },
      {
        term: 'Producer (PECS)',
        def: 'A parameter your method reads from — it hands you elements. Its door is extends, because everything that comes out is at least the bound.',
      },
      {
        term: 'Consumer (PECS)',
        def: 'A parameter your method writes into — it takes the elements you make. Its door is super, because the bound is at least what you write.',
      },
      {
        term: 'Invariance',
        def: 'The rule that a shelf of DayTrip is not a shelf of Trip, even though every DayTrip is a Trip. Parameterized types do not inherit their element subtyping. Chapter 2’s arrays were covariant; generic shelves are invariant.',
      },
      {
        term: 'Generic method',
        def: 'A method that declares its own type parameter, written before the return type. The compiler infers it from the call’s argument, so one declaration serves the trail shelf, the member shelf and every shelf besides — in both directions.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The generic method is the honest answer when one method must work for every type, reading and writing alike. The declaration is small. The type parameter is written before the return type, and the body is written once against it. The club’s own witness is **firstOf** — a method that returns element 0 of whatever shelf it is handed. Call it with the trail shelf, and it hands back a Trail. Call it with the member shelf, and it hands back a Member. At neither call is a cast written, because the compiler infers the type parameter from the argument and inserts the boundary cast itself. The family of firstOf methods is a compile-time fiction. After erasure there is one method, reading an Object and returning an Object, with the casts living at the call sites.',
  },
  {
    kind: 'algorithm',
    title: 'The generic method — one declaration, every shelf',
    lines: [
      { code: 'static <T> T firstOf(List<T> list) {', note: 'the angle-bracket T declares the type parameter, before the return type' },
      { code: '  return list.get(0);', note: 'whatever T is, element 0 is one of them' },
      { code: '}', note: 'written once — against T, not against any one type' },
      { code: 'Trail k = firstOf(trails);', note: 'T is inferred as Trail — no cast written at the desk' },
      { code: 'Member a = firstOf(members);', note: 'T is inferred as Member — same declaration, second family member' },
    ],
    note: 'javac picks T from the argument at each call — Trail at the first, Member at the second — and inserts the boundary cast at each call site. Unlike a wildcard door, a generic method may read and write both. Why? Because T names one specific type for the whole call; the door argument and the boundary cast ride on that one fact.',
  },
  {
    kind: 'para',
    text: 'A type parameter can carry bounds of its own. The declaration can say: this type must be a Member and a Permitted signatory. Then the body may call the contract’s method on it. The bounds matter twice. At the desk, they widen what the body may call. After erasure, they decide what the compiled parameter becomes — a census with its own pinned verdict, taken in the closing section. But before that census, the lesson owes you one last trap. It is the lie a cast can tell, and how long the program takes to notice.',
  },
  {
    kind: 'heading',
    text: 'The honesty close — pollution, bounds and the bridge',
  },
  {
    kind: 'para',
    text: 'Picture the club office after closing. One more danger is waiting there — and this one comes from putting the type argument back on, with a cast. Java will let you cast a raw shelf to a parameterized type. The compiler marks the cast unchecked, prints its warning, and emits the cast anyway, because the runtime has no argument to verify against. The cast is a claim the machine cannot check, so the compiler passes the claim through with a note attached. When the claim is false, the falsehood does not surface at the cast. It surfaces later, at an unrelated read, when the compiler’s own inserted boundary cast meets a foreign element. The literature calls the state **heap pollution**, and the name is exact: the shelf is polluted long before anyone falls ill.',
  },
  {
    kind: 'algorithm',
    title: 'The lying cast — heap pollution, step by step',
    lines: [
      { code: 'List raw = new ArrayList();', note: 'the raw shelf — no argument, the 2004 door' },
      { code: 'raw.add(kalsubai);', note: 'a Trail goes on — honest' },
      { code: 'raw.add(asha);', note: 'a Member goes on — the raw door accepts it: the crime' },
      { code: 'List<Trail> trails = (List<Trail>) raw;', note: 'the LYING cast — a warning, never a runtime check' },
      { code: 'Trail t = trails.get(0);', note: 'survives — by luck: slot 0 holds a Trail' },
      { code: 'Trail u = trails.get(1);', note: 'ClassCastException — HERE, at the read, away from the crime' },
    ],
    note: 'The variable now claims a shelf of Trail, while the object underneath is the polluted raw shelf holding a Trail and a Member. The cast line compiles with an unchecked warning — that is the whole complaint. The failure waits two more lines: the boundary cast inserted at the read meets Asha the Member and refuses, exactly as the 2004 cast did. The crash is at the read, chapters away from the add.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Heap pollution, defined',
    text: 'A variable of a parameterized type naming an object that is not of that type. The lying cast is the usual cause. The compiler’s warning says unchecked for exactly this reason: no runtime check can exist, because the type argument is erased. The failure, when it comes, is a ClassCastException at an unrelated read: the inserted boundary cast refusing a foreign element. The warning is not noise; it is the only testimony the lie will ever give. In five-year-old words: the box says it holds only red balls. A blue ball sneaks in through a door that checks nothing. It sits quietly for a while. Much later, someone reaches in for a red ball — and out comes the blue one, and everything stops. The door that lied is far away by then.',
  },
  {
    kind: 'para',
    text: 'The closing census has two rows, both pinned. Row one: erasure keeps the first bound. The club’s witness is a method that asks whether a member may lead. Its type parameter is bounded as a Member first and a Permitted signatory second. And it is called with Asha the Guide, who is both. After erasure the parameter is a Member — the first bound, the one the compiler keeps. The contract’s method is reached across by an inserted cast. The craft rule follows directly: order the bounds so the type you need most comes first. Every later bound is crossed to, never stored.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure census, row one — the first bound wins',
    lines: [
      { code: 'static <T extends Member & Permitted> boolean mayLead(T m) {', note: 'two bounds: the class first, the contract second' },
      { code: '  return m.canLead();', note: 'canLead is Permitted’s method — the SECOND bound' },
      { code: '}', note: 'the body is written once, against both bounds' },
      { code: 'boolean ok = mayLead(asha);', note: 'Asha the Guide — a Member, and Permitted: both bounds hold' },
      { code: '// after erasure the parameter is Member — the FIRST bound —', note: 'the contract is not in the compiled signature' },
      { code: '// and the call to canLead() crosses to Permitted by an inserted cast', note: 'same mechanism as the boundary cast at a read' },
    ],
    note: 'Asha is the standing witness of 4.1 and 4.2: a Guide — hence a Member — and a signatory of the Permitted contract. Both bounds hold at the call. The erased signature keeps only Member. The crossing to the contract is a cast the compiler writes for you.',
  },
  {
    kind: 'formula',
    name: 'The erasure census — the first bound wins',
    latex: 'T \\text{ extends Member and Permitted} \\;\\longrightarrow\\; \\text{erasure}(T) = \\text{Member}',
    note: 'A type variable with several bounds erases to its FIRST bound — the one the compiled signature keeps. Order the bounds so the type you need most comes first. Every later bound is reached across by an inserted cast. In five-year-old words: the machine remembers only your first promise, and the second promise is kept by a hidden helper.',
  },
  {
    kind: 'para',
    text: 'Row two of the census repairs a break you cannot see. Say a subclass overrides a method whose parameter came from a parameterized supertype. After erasure, the two signatures disagree. Your override takes a Trail. The erased supertype method takes an Object. On paper the override is no longer an override — polymorphism is broken. The compiler repairs its own mess silently. It emits an extra method with the erased signature, forwarding to your override, cast in hand. The generated method is named a **bridge method**. It is the reason the dispatch verdict of lesson 4.1 still holds inside generic code. A call through the parameterized view crosses the bridge, and it reaches your override every time.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure census, row two — the bridge method',
    lines: [
      { code: 'class Shelf<T> {', note: 'the club’s own generic shelf, one class for every element type' },
      { code: '  void add(T item) { /* the shelf’s own add */ }', note: 'erases to a method taking an Object' },
      { code: '}', note: '' },
      { code: 'class TrailShelf extends Shelf<Trail> {', note: 'the subclass fixes the type argument to Trail' },
      { code: '  @Override void add(Trail t) { /* log the trail, then add */ }', note: 'your override — parameter Trail' },
      { code: '  // the compiler silently emits the bridge:', note: 'an extra method you never wrote' },
      { code: '  //   void add(Object item) { add((Trail) item); }', note: 'the erased signature, forwarding with a cast' },
      { code: '}', note: '' },
      { code: 'Shelf<Trail> shelf = new TrailShelf();', note: 'the parameterized view over the subclass object' },
      { code: 'shelf.add(kalsubai);', note: 'dispatches to the TrailShelf override — THROUGH the bridge' },
    ],
    note: 'The declared override and the erased supertype method have different signatures, so erasure broke the override. The bridge restores it. You never call the bridge by name, and you will never see it in your source. But every polymorphic call through the parameterized view crosses it, cast in hand. This is the bridge method named in the chapter’s census.',
  },
  {
    kind: 'para',
    text: 'The ground is now laid for chapter 6, which receives it directly. The collections the club will use every day — the lists, the sets, the maps — are parameterized types. Every one of them is checked at the door and erased at the machine. The PECS board is how their libraries talk. The generic method is how the club will write its own helpers over them. And the crash this lesson kept meeting — the ClassCastException at the read — is chapter 5’s first exhibit in the exceptions debate. It is an unchecked failure: the compiler neither requires you to catch it nor promises to warn about it. Priced honestly, both ways. One lesson ends; its facts travel.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honesty, stated plainly',
    text: 'A type argument is a promise between you and the compiler — a promise the runtime never hears. That is not an apology; it is the recorded cost of the 2004 compatibility bet. Once you hold it, every rule stops being trivia and becomes consequence. Invariance, because there is no runtime net. The wildcard doors, because each direction must be provable at the desk. The generic method, because a type parameter names what a wildcard can only bound. The inserted casts, because the bytecode is still 2004 bytecode. The compiler checks; the JVM forgets. Say it in one breath, and generics is yours. In five-year-old words: you make a promise to the checker at the door, and the checker keeps it for you. The box itself never heard the promise. It just holds whatever is inside.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds the pinned shelves — the trail shelf with its 3 trails and the member shelf with its 5 members. At runtime, the program asks each shelf what its class is. What does the program print for the two shelves?',
        options: [
          'Two different classes — each shelf’s runtime class names its own type argument',
          'The same class for both — java.util.ArrayList — because the type argument is erased',
          'The class Object for both — erasure erases the whole shelf down to the root type',
          'Trail for one and Member for the other — the runtime asks the elements what they are',
          'Nothing — the program refuses to run when two parameterized shelves are printed',
        ],
        answer: 1,
        explain: 'The pinned ERASURE VERDICT: both prints read class java.util.ArrayList. The compiler checked two different types, but the JVM never sees the type argument. So both shelves share one erased runtime class. Option 0 fails because no runtime class ever carries the argument; the argument is a compile-time label. Option 2 fails because erasure removes the type argument, not the shelf class — the ArrayList survives, and only its slots carry Object. Option 3 fails because the runtime never asks the elements; a shelf with nothing on it still prints java.util.ArrayList. Option 4 fails because two parameterized shelves coexist without complaint; the shared class is the surprise, not a refusal.',
      },
      {
        q: 'A programmer writes one line. It adds Asha — a Member — to the trail shelf, which is declared as an ArrayList of Trail. What verdict does the toolchain deliver?',
        options: [
          'It compiles and runs; the ClassCastException arrives later, at the read',
          'It compiles, but only with an unchecked warning, like the raw type',
          'It compiles and silently stores Asha as if she were a Trail',
          'It never compiles — the refusal message names the type at the line',
          'It compiles and throws at the add line, when the shelf runs out of room',
        ],
        answer: 3,
        explain: 'The pinned refusal: an add of a Member to a shelf of Trail never compiles. The message reads no suitable method found for add(Member), naming the type at the line — so the bug dies at the desk. Option 0 describes the 2004 shelf of Object, where the add was accepted and a reader’s cast paid the price. Option 1 describes the raw type, which accepts every add and pays only a warning. Option 2 fails because no conversion happens. A Member is never a Trail. The club’s trails and members are unrelated families, and a Trail is not even a Trip. Option 4 fails twice over: shelves grow instead of refusing, and this refusal happens at compile time anyway.',
      },
      {
        q: 'The raw type is the pre-generics form, kept alive inside the modern compiler. It is a List declared with no type argument at all. Which sentence states its pinned verdict honestly?',
        options: [
          'It is illegal since Java 5 — the compiler refuses raw declarations outright',
          'It compiles and is fully type-safe — the compiler still checks every add',
          'It compiles cleanly with no message at all — the compiler simply ignores it',
          'It compiles with a warning — every add is accepted, but reads need no cast',
          'It compiles with a warning — every add is accepted, and every read needs a cast',
        ],
        answer: 4,
        explain: 'The pinned verdict of the raw world: it compiles with a WARNING — the 2004 deal under a modern compiler. The raw door checks nothing, so every add is accepted, Trail or Member alike. And because the raw shelf can promise only Object, every read needs a cast. Option 0 fails because raw types are legal — they are how pre-2004 code keeps running. Option 1 fails because the warning exists precisely because the checks are gone. Option 2 fails because the compiler does speak — the unchecked warning is its testimony. Option 3 is half right and wholly wrong: the read side of the raw shelf hands back Object, so the cast is yours to write.',
      },
      {
        q: 'The club wants one method that accepts BOTH the shelf of DayTrip and the shelf of Expedition — the two Trip subtypes from lesson 4.1. Which parameter declaration does the job under PECS?',
        options: [
          'A List of ? extends Trip — the producer door: both subtypes accepted, reads safe, writes refused',
          'A List of ? super DayTrip — the consumer door: it takes the DayTrip shelf but refuses the Expedition shelf',
          'A List of Trip — the honest element type: any Trip shelf fits, so the subtypes fit too',
          'A raw List with no argument — it accepts everything, including both shelves',
          'A List of ? extends DayTrip — it accepts the DayTrip shelf and every subtype of DayTrip',
        ],
        answer: 0,
        explain: 'The pinned wildcard census: a List of ? extends Trip accepts a List of DayTrip AND a List of Expedition — the producer side. Both element types are at least Trip, so reads are safe and writes are refused. Option 1 is the consumer door: it accepts shelves whose element type is a supertype of DayTrip. That means the DayTrip shelf itself, a Trip shelf, an Object shelf. So the Expedition shelf is refused. Option 2 fails because parameterized types are invariant: a shelf of DayTrip is not a shelf of Trip, so the honest-sounding parameter refuses both callers. Option 3 is true but is the wrong answer: a raw List accepts everything, paying with the warning and the casts — the door this lesson retired. Option 4 fails because the Expedition shelf holds a sibling of DayTrip, not a subtype — only DayTrip’s own family fits that door.',
      },
      {
        q: 'Here is the heap-pollution program. A raw shelf takes a Trail, then a Member. A lying cast then claims the raw shelf as a shelf of Trail. Where does the failure finally surface?',
        options: [
          'At the cast — the runtime checks the claim and refuses it there',
          'Later, at an unrelated read — the compiler’s inserted boundary cast meets the Member and throws',
          'Never — the erased shelf carries Object, so every read succeeds',
          'At the second add — the raw shelf refuses a Member once a Trail is aboard',
          'At compile time — the compiler refuses the lying cast outright',
        ],
        answer: 1,
        explain: 'The pinned pollution verdict: the cast to a parameterized type is unchecked — the runtime has no type argument to verify. So the lie compiles with a warning, and it detonates later, when the boundary cast inserted at a read meets the Member in that slot. The verdict is a ClassCastException at the read, away from the crime. Option 0 fails because that runtime check cannot exist after erasure. Option 2 fails because the inserted cast at the read is real, and it fails on the foreign element. Option 3 fails because the raw door checks nothing — the Member goes on without complaint. Option 4 fails because the compiler’s only answer to the lying cast is the warning; the cast is legal bytecode, and that is the whole problem.',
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
            q: 'The club runs the erasure-verdict program. The 3-trail shelf and the 5-member shelf are each asked, at runtime, what class they are. Predict both printouts. Then say what the compiler knows that the runtime does not.',
            solution: [
              'Take the two declarations of the pinned census: a trail shelf built for the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m. And a member shelf built for the 5 members of the roster.',
              'So, ask each shelf its class at runtime. Both questions reach the same erased machinery, because the type argument never left the compiler’s desk.',
              'Now, read the verdict: both printouts say class java.util.ArrayList — one runtime class for two differently checked shelves.',
              'Check the split of knowledge: the compiler refused the Member at the trail door and typed every read. The runtime knows only the erased class, and the Trail-ness is nowhere in the bytecode.',
              'Hence the two-sided honesty: the checks are real but compile-time only — the JVM never sees the type argument.',
            ],
            answer: 'Both shelves print class java.util.ArrayList — the type argument is erased. The compiler knows the difference; the runtime does not, and cannot.',
          },
          {
            q: 'A new volunteer writes a line that adds Bala — a Member — to the trail shelf. What verdict does the toolchain deliver, and in what words? And how does that verdict compare with the same line on a 2004 shelf of Object?',
            solution: [
              'Take the door in question: the trail shelf is declared with the Trail type argument. Its add accepts trails, and trails only.',
              'So, the compiler refuses the line before any program runs, and the pinned message names the type at the line: no suitable method found for add(Member).',
              'Now, compare the eras: on the 2004 shelf of Object the same line compiled without a murmur — a Member is an Object. The failure waited for a reader’s cast: a ClassCastException at the read.',
              'Check the location of each failure: the modern verdict lands at the desk, attached to the exact line; the old verdict landed at runtime, in somebody else’s code.',
              'Hence the trade this lesson keeps pricing: the parameterized door converts a runtime crash into a compile-time refusal.',
            ],
            answer: 'A compile error — no suitable method found for add(Member), the type named at the line. The 2004 shelf would have compiled it and crashed a reader instead.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the boundary cast. The trail shelf holds the 3 trails in order — Kalsubai, Harishchandragad, Rajgad. What does a read of slot 0 hand back? What does the erased class actually return? And who writes the cast that reconciles the two?',
            solution: [
              'Take the shelf as declared: a shelf of Trail, so a read of slot 0 arrives at the desk as a Trail — no cast written by you.',
              'So, look underneath: after erasure the shelf class is java.util.ArrayList, and its read returns Object — the Trail-ness is not in the bytecode.',
              'Now, reconcile the two: the compiler inserts the boundary cast for you, so the read compiles to a checked cast to Trail on the Object that comes back.',
              'Check the census while reading: slot 0 is Kalsubai at 1,646 m, slot 1 is Harishchandragad at 1,422 m, slot 2 is Rajgad at 1,318 m — three trails, each readable without a written cast.',
              'Hence the pinned boundary verdict: the cast never disappeared from the program — it moved from your source into the compiler’s output.',
            ],
            answer: 'The read hands back a Trail at the desk; the erased class returns Object; the compiler writes the checked cast at the boundary.',
          },
          {
            q: 'Route the trip shelves. The club owns the Kalsubai day trip — 500 a seat, 12 seats — and the Harishchandragad expedition — 450 a seat, 10 seats, plus the 2,500 base. Write one method that totals any shelf of trips, and compute both totals.',
            solution: [
              'Take the two trips from lesson 4.1’s census: the day trip costs 500 × 12 = 6,000 and the expedition costs 450 × 10 + 2,500 = 7,000.',
              'So, declare the method against the producer door — a List of ? extends Trip. It accepts the shelf of DayTrip and the shelf of Expedition alike, reading each element as a Trip.',
              'Now, route both shelves through it: the day-trip shelf totals 6,000 rupees and the expedition shelf totals 7,000 rupees — one method, both callers, no overloading.',
              'Check the census across both shelves: 6,000 + 7,000 = 13,000 — the two trip costs lesson 4.1 pinned, unchanged by the packaging.',
              'Hence the PECS verdict: the producer door buys every Trip-producing shelf and pays for the read side with the write side — no adds are possible through it.',
            ],
            answer: '6,000 rupees from the day-trip shelf, 7,000 from the expedition shelf, 13,000 across both — through one producer door, with every write through the door refused.',
          },
          {
            q: 'The generic-method walk. The club declares a static generic method with its own type parameter — the firstOf method, which returns element 0 of whatever shelf it is given. Walk the two calls: the 3-trail shelf and the 5-member shelf. Who infers the type, and where is the cast?',
            solution: [
              'Take the declaration: the type parameter is written before the return type, so the method is one declaration for a whole family of calls, not one per shelf.',
              'So, call it with the 3-trail shelf: the compiler infers Trail from the argument, because the shelf is a shelf of Trail. The call site hands back a Trail with no cast written.',
              'Now, call it with the 5-member shelf: the same declaration serves, the compiler infers Member, and again no cast is written at the desk.',
              'Check the erasure beneath: the compiled method is the single erased form, and it reads an Object. Each call site carries the compiler-inserted boundary cast — Trail at one, Member at the other.',
              'Hence the census: inference at the call, the cast at the boundary, and one declaration serving every shelf the club owns.',
            ],
            answer: 'The compiler infers the type from the argument — Trail for the trail shelf, Member for the member shelf — and the cast lives at the boundary, inserted by the compiler at each call site.',
            figures: [
              {
                caption: 'The generic-method walk. One declaration — the type parameter written before the return type — serves both shelves. The call with the 3-trail shelf infers Trail; the call with the 5-member shelf infers Member; each call site carries the compiler-inserted boundary cast. Under erasure the method is a single erased form that reads an Object; the family of methods is a compile-time fiction.',
                svg: jav43FirstOfSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The heap-pollution trace. A raw shelf takes the Kalsubai Trail, and then Asha the Member. A lying cast then claims the raw shelf as a shelf of Trail. Trace every verdict — each add, the cast, and both reads. Then say exactly where the failure surfaces, and why.',
            solution: [
              'Take the raw shelf first: the raw door checks nothing, so the add of the Kalsubai Trail and the add of Asha the Member are both accepted without complaint — the second add is the crime.',
              'So, the lying cast compiles — but only with a warning. The cast to a parameterized type is unchecked, because the runtime has no type argument to verify against.',
              'Now, read slot 0: the compiler’s inserted boundary cast to Trail runs against the Kalsubai Trail and survives — by luck, not by check.',
              'Check the read of slot 1: the same inserted cast meets Asha the Member and refuses — the ClassCastException surfaces here, at the read, lines away from the add that armed it.',
              'Hence the pinned pollution verdict: the lie that compiles — the warning is the only complaint, and the crash lands on an innocent reader.',
            ],
            answer: 'Both adds accepted; the cast compiles with an unchecked warning; read 0 survives by luck; read 1 throws the ClassCastException — at the read, far from the crime, because the inserted boundary cast meets the Member.',
            figures: [
              {
                caption: 'The heap-pollution timeline. Five lines of the program, left to right: the raw shelf accepts the Kalsubai Trail (honest), and then Asha the Member (the crime). The lying cast claims a shelf of Trail and earns only an unchecked warning. Read 0 survives by luck. Read 1 detonates, where the inserted cast meets the Member. The failure lands at the read, two lines and one cast away from the add that armed it.',
                svg: jav43PollutionSvg(),
              },
            ],
          },
          {
            q: 'The erasure census, both rows. First: a generic method declares its type parameter with two bounds — the Member class first, then the Permitted contract. It is called with Asha the Guide. Which bound survives erasure, and how is the contract’s method reached? Second: a TrailShelf subclass overrides the add of its parameterized Shelf superclass. What does the compiler emit to repair the override, and what is it called?',
            solution: [
              'Take the bounded declaration: the type parameter carries Member first and Permitted second, and Asha the Guide satisfies both — a Guide is a Member, and the Guide of lesson 4.2 is a Permitted signatory.',
              'So, apply the census: erasure keeps the FIRST bound — the erased parameter is a Member, not a Permitted and not an Object.',
              'Now, reach for the contract’s method: canLead is declared by Permitted, not Member, so the compiler inserts a cast to Permitted at the call — the second bound is crossed to, never stored.',
              'Check the second row: the subclass override takes a Trail parameter while the erased superclass method takes an Object — the signatures no longer match, and polymorphism is broken on paper.',
              'Hence the bridge: the compiler silently emits a compiler-generated bridge method with the erased signature that forwards, cast in hand, to your override — and every dispatch through the parameterized view crosses it.',
            ],
            answer: 'Erasure keeps the first bound — Member — and crosses to Permitted by an inserted cast; the broken override is repaired by a compiler-generated bridge method with the erased signature, forwarding with a cast.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 4R part part-jav4R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three seats as stations   */
/* on one trail (the chain → the contracts → the type parameters),     */
/* with the dispatch arrow and the erasure plate drawn as the unit’s   */
/* two emblems.                                                        */
/* ------------------------------------------------------------------ */

function jav4RMapSvg(): string {
  const stations = [
    {
      chip: '4.1', title: 'The Chain',
      law1: 'super first — the parent rungs run', law2: 'the Guide discount: 20 percent',
      w1: '2 of 5 guides · 1,920 each · sum 3,840', w2: 'Trip census 6,000 + 7,000 = 13,000'
    },
    {
      chip: '4.2', title: 'The Contracts',
      law1: 'one bloodline, many contracts', law2: 'the diamond must be overridden',
      w1: '2 interfaces · refund 100 / 50', w2: 'MAX_SEATS 24 · permits Guide, Trekker'
    },
    {
      chip: '4.3', title: 'The Type Parameters',
      law1: 'the compiler checks, the JVM forgets', law2: 'PECS — extends reads, super writes',
      w1: '3 trails · 5 members · both ArrayList', w2: 'the raw warning · the generic method'
    }
  ]
  const xs = [36, 368, 700]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 1092 336" role="img" aria-label="Unit 4 concept map: three stations on one trail. Station 4.1 The Chain: super first, the parent rungs run; the Guide discount 20 percent; witnesses 2 of 5 guides, 1,920 each, discount sum 3,840; the trip census 6,000 plus 7,000 equals 13,000. Station 4.2 The Contracts: one bloodline, many contracts; the diamond must be overridden; witnesses 2 interfaces, refund 100 or 50; MAX_SEATS 24, permits Guide and Trekker. Station 4.3 The Type Parameters: the compiler checks, the JVM forgets; PECS, extends reads, super writes; witnesses 3 trails, 5 members, both ArrayList; the raw warning and the generic method. Below the trail, the unit's two emblems: the dispatch arrow — the variable says Member, the object is a Guide, annualFee answers 1,920, not the parent 2,400; and the erasure plate — compile time, two types checked, Trail versus Member; runtime, one erased class java.util.ArrayList; the compiler inserts the casts while the JVM forgets.">`)
  parts.push(`<defs><marker id="jav4RMapArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  parts.push(`<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the roster grows its type machinery</text>`)
  parts.push(`<text x="986" y="118" font-size="12" fill="#64748b">to ch.5</text>`)
  parts.push(`<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<circle cx="24" cy="130" r="3" fill="#94a3b8"/>`)
  parts.push(`<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    parts.push(`<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    parts.push(`<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`)
    parts.push(`<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`)
    parts.push(`<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`)
    parts.push(`<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`)
    parts.push(`<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`)
    parts.push(`<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`)
    parts.push(`<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`)
    parts.push(`<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`)
  })
  // dashed connectors: station 1 down to the dispatch emblem, station 3 down to the erasure emblem
  parts.push(`<line x1="168" y1="182" x2="292" y2="216" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="4 3"/>`)
  parts.push(`<line x1="832" y1="182" x2="814" y2="216" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="4 3"/>`)
  // emblem 1 — the dispatch arrow
  parts.push(`<rect x="36" y="216" width="512" height="112" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="56" y="240" font-size="13" fill="#2563eb" font-weight="700">emblem 1 — the dispatch arrow</text>`)
  parts.push(`<rect x="56" y="254" width="156" height="26" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="134" y="271" font-size="12" fill="#1e293b" text-anchor="middle">the variable: Member m</text>`)
  parts.push(`<line x1="216" y1="267" x2="252" y2="267" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  parts.push(`<rect x="260" y="254" width="172" height="26" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="346" y="271" font-size="12" fill="#1e293b" text-anchor="middle">the object: a Guide</text>`)
  parts.push(`<text x="56" y="300" font-size="12" fill="#334155">annualFee() answers 1,920 — the Guide override</text>`)
  parts.push(`<text x="56" y="318" font-size="12" fill="#334155">not the parent 2,400 — the actual object decides</text>`)
  // emblem 2 — the erasure plate
  parts.push(`<rect x="572" y="216" width="484" height="112" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="592" y="240" font-size="13" fill="#7c3aed" font-weight="700">emblem 2 — the erasure plate</text>`)
  parts.push(`<text x="592" y="264" font-size="12" fill="#334155">compile time — two types checked: Trail vs Member</text>`)
  parts.push(`<text x="592" y="284" font-size="12" fill="#dc2626">runtime — one erased class: java.util.ArrayList</text>`)
  parts.push(`<text x="592" y="304" font-size="12" fill="#334155">the compiler inserts the casts · the JVM forgets</text>`)
  parts.push(`</g></svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 4.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson43: Lesson = {
  id: 'jav-generics-type-erasure',
  number: '4.3',
  title: 'Generics: the Type-Erasure Honesty',
  concepts: [
    'the club wants a shelf of trails: an ArrayList of Trail holding 3 trails, an ArrayList of Member holding 5 — the pre-generics world (a shelf of Object, every read a cast, the runtime ClassCastException) priced honestly',
    'the parameterized world: the compiler knows the difference — adding a Member to the List of Trail is a compile error naming the type at the line; the reads need no cast (Trail t = trails.get(0))',
    'THE ERASURE VERDICT: at runtime both lists print the same class — java.util.ArrayList — the type argument erased; the two-sided honesty (the COMPILER adds the checks, the JVM forgets the parameter; the erased class carries Object, the compiler inserts the cast at the boundary); the raw type’s warning (the pre-generics 2004 form)',
    'wildcards + the generic method: List of ? extends Trip accepts a List of DayTrip AND a List of Expedition (the producer side); List of ? super DayTrip writes (the consumer side) — the PECS mnemonic; <T> T firstOf(List of T) returns a Trail without a cast',
    'the honesty close: the heap pollution (a lying cast on a raw list surfaces LATER at an unrelated read); erasure keeps the FIRST bound; the bridge method named; ch.6’s collections receive this ground',
  ],
  objectives: [
    'price the pre-generics shelf against the parameterized shelf, with a program for each',
    'state the erasure verdict, and explain the two-sided honesty — the compiler checks, the JVM forgets',
    'predict which adds compile and which ones only warn, on the raw type',
    'route DayTrip and Expedition lists through one wildcard method, using PECS',
    'trace a heap-pollution crime to where it surfaces, far from the cast',
  ],
  prerequisites: [
    'jav-constructor-chain-traced',
    'jav-interfaces-default-methods',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks43a, ...blocks43b, ...blocks43c],
}

